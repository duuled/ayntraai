import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const blueprintSchema = {
  type: Type.OBJECT,
  properties: {
    businessLabel: {
      type: Type.STRING,
      description: 'Short label for the target business, URL, or handle.',
    },
    nicheCategory: {
      type: Type.STRING,
      description:
        'One of: Creator & Content Funnel, Local Service Business, E-Commerce / Digital Product, B2B Agency / SaaS.',
    },
    summary: {
      type: Type.STRING,
      description: 'One concise executive sentence summarizing the funnel opportunity.',
    },
    bottlenecks: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 3 razor-sharp bullets diagnosing lead, time, or revenue leaks.',
    },
    funnelStages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          step: {
            type: Type.STRING,
            description: 'Must be 01. Traffic Hook, 02. Free Value Asset, or 03. Automated Conversion.',
          },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          metric: { type: Type.STRING },
        },
        required: ['step', 'title', 'description', 'metric'],
      },
      description: 'Exactly 3 stages: 01. Traffic Hook, 02. Free Value Asset, 03. Automated Conversion.',
    },
    hookTitle: { type: Type.STRING },
    hookOrPromptScript: {
      type: Type.STRING,
      description: 'Bespoke copy-paste social hook or AI agent system prompt tailored to this exact business.',
    },
    metrics: {
      type: Type.OBJECT,
      properties: {
        hoursSavedPerMonth: { type: Type.STRING },
        leadCaptureLift: { type: Type.STRING },
        setupTime: { type: Type.STRING },
      },
      required: ['hoursSavedPerMonth', 'leadCaptureLift', 'setupTime'],
    },
    automationWorkflow: {
      type: Type.OBJECT,
      properties: {
        platform: { type: Type.STRING },
        overview: { type: Type.STRING },
        steps: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        systemPromptSnippet: { type: Type.STRING },
      },
      required: ['platform', 'overview', 'steps', 'systemPromptSnippet'],
    },
    followUpSequence: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING },
          channel: { type: Type.STRING },
          subjectOrTrigger: { type: Type.STRING },
          message: { type: Type.STRING },
        },
        required: ['day', 'channel', 'subjectOrTrigger', 'message'],
      },
      description: '5-day follow-up sequence (Day 1 to Day 5) mixing DM and Email.',
    },
  },
  required: [
    'businessLabel',
    'nicheCategory',
    'summary',
    'bottlenecks',
    'funnelStages',
    'hookTitle',
    'hookOrPromptScript',
    'metrics',
    'automationWorkflow',
    'followUpSequence',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/blueprint', async (req, res) => {
    const rawInput = typeof req.body?.input === 'string' ? req.body.input.trim() : '';
    if (!rawInput) {
      return res.status(400).json({ ok: false, reason: 'missing_input' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({ ok: false, reason: 'no_api_key' });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate an executive AI funnel & automation blueprint for this exact business/handle/niche: "${rawInput.slice(0, 500)}"`,
        config: {
          systemInstruction:
            'You are an elite AI growth & automation architect for Ayntra. Write sharp, concrete, practical diagnoses, hooks, n8n/Make workflows, and 5-day follow-up sequences tailored specifically to the user business input. Never use generic corporate buzzwords or filler. Keep bottlenecks to 3 items, funnelStages to 3 items (01. Traffic Hook, 02. Free Value Asset, 03. Automated Conversion), automationWorkflow steps to 5 concrete nodes, and followUpSequence to 5 days (channel strictly "DM" or "Email").',
          responseMimeType: 'application/json',
          responseSchema: blueprintSchema,
        },
      });

      const rawText = (response.text || '').trim();
      if (!rawText) {
        return res.json({ ok: false, reason: 'empty_response' });
      }

      const parsed = JSON.parse(rawText);
      return res.json({
        ok: true,
        report: {
          ...parsed,
          source: 'gemini',
        },
      });
    } catch {
      return res.json({ ok: false, reason: 'fallback_activated' });
    }
  });

  if (isProduction) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ayntra server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
