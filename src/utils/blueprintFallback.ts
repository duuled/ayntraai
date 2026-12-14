/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { BlueprintReport } from '../types/blueprint';

type NicheType = 'creator' | 'local' | 'ecommerce' | 'agency';

function detectNiche(rawInput: string): NicheType {
  const lower = rawInput.toLowerCase();
  if (
    /med\s*spa|clinic|dentist|dental|plumber|hvac|roof|salon|barber|gym|local|chiro|realtor|real estate|call|booking|appointment|front desk/.test(
      lower
    )
  ) {
    return 'local';
  }
  if (
    /shop|store|shopify|ecom|e-com|product|ebook|course|merch|brand|cart|checkout|dropship|digital/.test(
      lower
    )
  ) {
    return 'ecommerce';
  }
  if (
    /agency|saas|b2b|software|consult|retainer|pipeline|linkedin|outbound|cold email|startup|demo/.test(
      lower
    )
  ) {
    return 'agency';
  }
  if (
    lower.includes('@') ||
    /creator|instagram|tiktok|youtube|reel|content|music|podcast|newsletter|influencer/.test(
      lower
    )
  ) {
    return 'creator';
  }
  return 'agency';
}

function extractSubjectLabel(rawInput: string): string {
  const cleaned = rawInput.trim();
  const handleMatch = cleaned.match(/@[a-zA-Z0-9._-]+/);
  if (handleMatch) return handleMatch[0];

  const urlMatch = cleaned.match(/(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]+\.[a-zA-Z]{2,})/);
  if (urlMatch) return urlMatch[1];

  const beforeDash = cleaned.split(/\s[—-]\s/)[0]?.trim();
  if (beforeDash && beforeDash.length <= 42) return beforeDash;

  return cleaned.length > 42 ? `${cleaned.slice(0, 40).trim()}...` : cleaned;
}

export function generateFallbackBlueprint(rawInput: string): BlueprintReport {
  const cleanInput = rawInput.trim() || 'High-growth AI business';
  const subject = extractSubjectLabel(cleanInput);
  const niche = detectNiche(cleanInput);

  if (niche === 'creator') {
    return {
      businessLabel: subject,
      nicheCategory: 'Creator & Content Funnel',
      summary: `Custom 3-stage Comment-to-DM reciprocation engine designed for ${subject} to turn passive social views into captured leads and micro-offer buyers.`,
      bottlenecks: [
        `Link-in-bio friction is killing 70%+ of warm attention on ${subject}—viewers watch content, intend to check it out later, and never click.`,
        `Manual DM replies bottleneck peak post momentum; waiting even 2 hours after a Reel spikes drops DM conversion rates by over half.`,
        `No structured "free asset before pitch" bridge means cold followers see offers before experiencing an instant quick win.`,
      ],
      funnelStages: [
        {
          step: '01. Traffic Hook',
          title: 'Pattern-Interrupt Reel + Keyword Trigger',
          description: `Open short-form videos for ${subject} with a bold contrarian claim and end with "Comment BLUEPRINT and I’ll DM you the exact breakdown."`,
          metric: '3.4x comment velocity',
        },
        {
          step: '02. Free Value Asset',
          title: 'Zero-Gate Instant DM Delivery',
          description: `Trigger an automated DM within 15 seconds delivering an immediate 80%-complete checklist or resource page with zero login friction.`,
          metric: '82% DM open rate',
        },
        {
          step: '03. Automated Conversion',
          title: 'Reciprocation Follow-Up Bridge',
          description: `Once they consume the free resource, route warm replies into a low-friction digital product, newsletter, or high-ticket call.`,
          metric: '14–19% lead-to-buyer',
        },
      ],
      hookTitle: `Pattern-Interrupt Hook & AI DM Qualifier for ${subject}`,
      hookOrPromptScript: `HOOK (0–3s on camera):
"Stop telling people to click the link in your bio. That one habit is costing ${subject} 70% of its sales—here is the 3-step AI DM loop that fixes it."

AI AGENT SYSTEM PROMPT (for automated DM replies):
"You are the growth concierge for ${subject}. Whenever someone comments or DMs the keyword, immediately send the free asset link first with zero pitch. Ask one short diagnostic question: 'Quick check—are you trying to automate content, capture more leads, or launch your first offer?' Keep replies under 35 words, casual, lowercase-friendly, and helpful."`,
      metrics: {
        hoursSavedPerMonth: '38 hrs',
        leadCaptureLift: '+215%',
        setupTime: '45 mins',
      },
      automationWorkflow: {
        platform: 'n8n / Make',
        overview: `Zero-cost webhook workflow watching Instagram/TikTok comment keywords for ${subject}, delivering the free asset automatically, and logging warm replies to Google Sheets.`,
        steps: [
          'Trigger: Instagram / ManyChat Webhook fires when user comments keyword ("BLUEPRINT" or "KIT").',
          'Router Node: Check if user already received the free pack in the last 14 days via Google Sheets lookup.',
          'AI Personalizer Node: Send user bio + comment text to Gemini Flash / local LM Studio endpoint to tailor a 1-sentence opener.',
          'Action Node: Send immediate DM with direct blueprint link + single qualifying question.',
          'Follow-Up Timer: Wait 24 hours; if no click recorded, fire Day 2 value bump automatically.',
        ],
        systemPromptSnippet: `Classify the incoming DM reply from ${subject}'s prospect into [CONTENT], [LEAD_GEN], or [OFFER]. Return JSON: { "bucket": string, "reply": string (max 30 words, warm, zero hype) }.`,
      },
      followUpSequence: [
        {
          day: 'Day 1',
          channel: 'DM',
          subjectOrTrigger: 'Instant Keyword Delivery (0–15 sec)',
          message: `Got you—here is the exact free breakdown we mentioned on ${subject}: [LINK]. Quick question while you open it: what part are you setting up first?`,
        },
        {
          day: 'Day 2',
          channel: 'Email',
          subjectOrTrigger: `Quick shortcut for ${subject}`,
          message: `Hey — saw you grabbed the ${subject} blueprint yesterday.\n\nMost people stall on step 2 (connecting the trigger to follow-up). If you want the copy-paste workflow template we use, reply "WORKFLOW" and I will send it straight over.`,
        },
        {
          day: 'Day 3',
          channel: 'DM',
          subjectOrTrigger: 'Micro-Win Case Breakdown',
          message: `Just checking in—did you get a chance to test step 1 yet? Even changing just the CTA keyword usually bumps replies by 2–3x this week.`,
        },
        {
          day: 'Day 4',
          channel: 'Email',
          subjectOrTrigger: 'The 20% piece most creators skip',
          message: `The free guide gives you 80% of the strategy. The remaining 20% is consistency—having the 5-day follow-up run automatically while you focus on creating.\n\nIf you want to fast-track your setup or grab our full starter kit, check it here: [OFFER_LINK].`,
        },
        {
          day: 'Day 5',
          channel: 'DM',
          subjectOrTrigger: 'Low-Friction Close / Open Loop',
          message: `No pressure at all—just cleaning up my DMs before the weekend. Want me to keep sending the weekly AI playbooks, or are you all set for now?`,
        },
      ],
      source: 'fallback',
    };
  }

  if (niche === 'local') {
    return {
      businessLabel: subject,
      nicheCategory: 'Local Service Business',
      summary: `Custom missed-call text-back and AI booking blueprint built for ${subject} to recover after-hours leads and turn unanswered rings into confirmed calendar appointments.`,
      bottlenecks: [
        `Missed calls during peak service hours go straight to voicemail—over 78% of local buyers immediately dial the next competitor on Google.`,
        `Manual back-and-forth SMS scheduling between staff and prospects causes 30–40% drop-off before a deposit or time slot is locked in.`,
        `Cold past inquiries sitting untouched in your CRM represent thousands in already-paid-for demand that never gets revived.`,
      ],
      funnelStages: [
        {
          step: '01. Traffic Hook',
          title: 'Google Maps & Missed-Call Trigger',
          description: `Capture every inbound call, web quote form, or Instagram inquiry hitting ${subject}—especially after hours and during busy client sessions.`,
          metric: '0 missed leads',
        },
        {
          step: '02. Free Value Asset',
          title: 'Instant 8-Second Value SMS + Slot Check',
          description: `Send an automatic friendly text within 8 seconds offering a free instant quote range, prep guide, or priority consultation window.`,
          metric: '68% SMS reply rate',
        },
        {
          step: '03. Automated Conversion',
          title: 'Two-Way AI Calendar Booking',
          description: `Qualify service type, answer FAQs, lock in an open slot directly on Google Calendar / CRM, and trigger 24-hour + 2-hour no-show reminders.`,
          metric: '+42% booked jobs',
        },
      ],
      hookTitle: `Missed-Call Text-Back & AI Receptionist Prompt for ${subject}`,
      hookOrPromptScript: `INSTANT MISSED-CALL SMS (fires in 8 seconds):
"Hey! This is ${subject}—sorry we missed your call, we are helping a client right now. Were you looking to book an appointment or get pricing for a specific service?"

AI FRONT-DESK SYSTEM PROMPT:
"You are the friendly booking coordinator for ${subject}. Answer questions clearly in 1–2 short sentences. Always guide the prospect toward picking between two specific open calendar times (e.g., 'Tomorrow at 10:30 AM or 2:00 PM?'). Never sound robotic or use corporate filler. Once they pick a time, confirm their name and email for the calendar invite."`,
      metrics: {
        hoursSavedPerMonth: '52 hrs',
        leadCaptureLift: '+185%',
        setupTime: '60 mins',
      },
      automationWorkflow: {
        platform: 'n8n / Make',
        overview: `Twilio missed-call webhook + AI SMS booking agent built for ${subject} that responds in under 10 seconds and syncs confirmed slots straight into your calendar.`,
        steps: [
          'Trigger: Twilio Call Status Webhook detects "no-answer", "busy", or "completed < 5s".',
          'Delay + Check: Wait 8 seconds, verify caller number is not already in active conversation in CRM.',
          'Action Node 1: Send instant missed-call text via Twilio SMS offering quick booking help.',
          'AI Agent Loop: Incoming SMS replies route to AI node loaded with business hours, FAQs, and live Google Calendar availability.',
          'Booking Node: Create Google Calendar event + send automated 24h & 2h SMS confirmation reminders.',
        ],
        systemPromptSnippet: `You are ${subject}'s SMS booking agent. Check [AVAILABLE_SLOTS]. Propose 2 options max. If prospect confirms, output JSON { "booked": true, "slot": ISO_STRING, "service": string, "reply": string }.`,
      },
      followUpSequence: [
        {
          day: 'Day 1',
          channel: 'DM',
          subjectOrTrigger: 'Instant Missed-Call / Form Recovery',
          message: `Hey! Sorry we missed you at ${subject} earlier—are you still looking to grab a spot this week? I have an opening tomorrow afternoon if that helps.`,
        },
        {
          day: 'Day 2',
          channel: 'Email',
          subjectOrTrigger: `Quick pricing & availability for ${subject}`,
          message: `Hi there,\n\nThanks for reaching out to ${subject}. Before spots fill up for the week, here is our quick service breakdown and direct calendar link so you can pick a time in 30 seconds: [BOOKING_LINK].`,
        },
        {
          day: 'Day 3',
          channel: 'DM',
          subjectOrTrigger: 'Cancellation Slot Priority Offer',
          message: `Quick heads up from ${subject}—we just had a last-minute opening pop up for Thursday. Want me to hold it for you before we post it?`,
        },
        {
          day: 'Day 4',
          channel: 'Email',
          subjectOrTrigger: 'What to expect on your first visit',
          message: `Most new clients at ${subject} ask how fast results/turnaround happen and what is included upfront.\n\nReply with the service you are looking for and I will send a custom estimate + open slots today.`,
        },
        {
          day: 'Day 5',
          channel: 'DM',
          subjectOrTrigger: 'Polite File Close Check-In',
          message: `Hey! Just checking one last time from ${subject} before I close out your request for this week—still want help getting scheduled, or should I check back next month?`,
        },
      ],
      source: 'fallback',
    };
  }

  if (niche === 'ecommerce') {
    return {
      businessLabel: subject,
      nicheCategory: 'E-Commerce / Digital Product',
      summary: `Custom interactive pre-purchase finder and cart-recovery AI funnel built for ${subject} to lift average order value and convert hesitant browsers automatically.`,
      bottlenecks: [
        `Cold traffic lands directly on a product grid with zero guided recommendation—causing 65%+ bounce rates before adding to cart.`,
        `Generic "You forgot something" cart emails get ignored in Promotions tabs instead of handling the buyer's real objection.`,
        `Post-purchase buyers receive zero automated AI upsell or review loop during the 48-hour peak excitement window.`,
      ],
      funnelStages: [
        {
          step: '01. Traffic Hook',
          title: '60-Second Interactive Buyer Match',
          description: `Replace static popups on ${subject} with a 3-question "Find Your Exact Match / Starter Kit" quiz or DM trigger.`,
          metric: '3.1x opt-in rate',
        },
        {
          step: '02. Free Value Asset',
          title: 'Custom Plan + First-Order Bonus',
          description: `Deliver a tailored product stack recommendation and instant quick-start guide before asking for the checkout click.`,
          metric: '+34% AOV lift',
        },
        {
          step: '03. Automated Conversion',
          title: 'Objection-Handling Cart & SMS Recovery',
          description: `Deploy an AI concierge that answers sizing, shipping, or ROI questions inside abandoned-cart follow-ups to close hesitant buyers.`,
          metric: '22% cart recovery',
        },
      ],
      hookTitle: `AI Product Concierge & Cart Recovery Script for ${subject}`,
      hookOrPromptScript: `INTERACTIVE AD / BIO HOOK:
"Stop guessing which option fits you best. Answer 3 quick questions and our ${subject} matcher builds your custom setup in 15 seconds (free)."

AI CART-RECOVERY SYSTEM PROMPT:
"You are the product specialist for ${subject}. A shopper left items in their cart. Do NOT send a generic discount spam line first. Ask which of the 2 common questions held them back (compatibility/fit or delivery timing), answer clearly, and include a direct 1-click checkout link."`,
      metrics: {
        hoursSavedPerMonth: '44 hrs',
        leadCaptureLift: '+165%',
        setupTime: '50 mins',
      },
      automationWorkflow: {
        platform: 'n8n / Make',
        overview: `Event-driven storefront workflow connecting ${subject}'s quiz/cart webhooks to an AI personalization node and automated email + SMS recovery.`,
        steps: [
          'Trigger: Shopify / Gumroad / Checkout Webhook fires on "Quiz Completed" or "Checkout Abandoned (30 min)".',
          'Enrichment Node: Pull viewed items, cart total, and customer first name.',
          'AI Copywriter Node: Generate a tailored 2-sentence note addressing the #1 objection for that exact SKU.',
          'Dispatch Node: Send plain-text style email (bypasses Promotions tab) + optional SMS nudge.',
          'Post-Purchase Node: 5 days post-delivery, trigger automated check-in + review/referral reward prompt.',
        ],
        systemPromptSnippet: `Given cart items [ITEMS] for ${subject}, write a 45-word plain-text check-in email asking if they had any questions before the batch closes. Output JSON { "subject": string, "body": string }.`,
      },
      followUpSequence: [
        {
          day: 'Day 1',
          channel: 'Email',
          subjectOrTrigger: `Your custom ${subject} match + quick note`,
          message: `Hey — here is the tailored ${subject} setup based on what you picked: [LINK]. If you want help choosing between options, hit reply and I will point you straight to the right one.`,
        },
        {
          day: 'Day 2',
          channel: 'DM',
          subjectOrTrigger: 'Quick Objection Check (Social / SMS)',
          message: `Saw you were checking out ${subject} earlier—was it a question about how it works or timing? Happy to give you the honest rundown.`,
        },
        {
          day: 'Day 3',
          channel: 'Email',
          subjectOrTrigger: `Why most ${subject} buyers start here`,
          message: `Quick breakdown of how customers get a win in their first 48 hours with ${subject}—plus the 1 mistake to avoid so you don't waste money.`,
        },
        {
          day: 'Day 4',
          channel: 'Email',
          subjectOrTrigger: 'Bonus perk expires tonight',
          message: `Heads up—your saved ${subject} cart and starter bonus are still reserved here for the next 12 hours: [CHECKOUT_LINK].`,
        },
        {
          day: 'Day 5',
          channel: 'DM',
          subjectOrTrigger: 'Clean Close Check-In',
          message: `All good if now isn't the right week for ${subject}! Want me to archive your saved link or keep you on the drop list for next month?`,
        },
      ],
      source: 'fallback',
    };
  }

  // Default: B2B Agency / SaaS
  return {
    businessLabel: subject,
    nicheCategory: 'B2B Agency / SaaS',
    summary: `Custom Law-of-Reciprocation outbound & diagnostic audit funnel for ${subject} to replace cold "hop on a 15-min call" spam with high-trust inbound bookings.`,
    bottlenecks: [
      `Cold outreach asking for a discovery call before delivering proof gets <1.5% reply rates and burns domain reputation.`,
      `Prospects visiting ${subject} hit generic "Book a Demo" forms with zero personalized diagnosis, causing high-intent buyers to leave silently.`,
      `Sales reps waste 10+ hours/week researching leads manually and writing one-off follow-ups that stop after Day 2.`,
    ],
    funnelStages: [
      {
        step: '01. Traffic Hook',
        title: 'Custom-Audit Lead Magnet',
        description: `Offer prospects a bespoke 15-second teardown or ROI blueprint for their business before ever asking for a calendar slot with ${subject}.`,
        metric: '4.2x reply rate',
      },
      {
        step: '02. Free Value Asset',
        title: 'Instant 80% Diagnostic Report',
        description: `Deliver 3 specific bottlenecks, a mapped funnel diagram, and a ready-to-paste script upfront so prospects feel genuine reciprocity.`,
        metric: '76% report completion',
      },
      {
        step: '03. Automated Conversion',
        title: '20% Implementation Kit & Call Handoff',
        description: `Gate the downloadable SOPs/workflows behind an email opt-in, then automatically route qualified leads into a booked strategy call.`,
        metric: '18–26% booked calls',
      },
    ],
    hookTitle: `Reciprocation Cold Outreach & Qualification Prompt for ${subject}`,
    hookOrPromptScript: `COLD OUTREACH OPENER (replaces "can we hop on a quick call?"):
"Hey {{first_name}}, I noticed {{company}} is driving traffic to {{page}} without an instant lead-capture bridge. I built a custom 3-step AI blueprint showing how ${subject} would fix that leak—want me to send the doc over? Zero call needed."

AI LEAD RESEARCHER PROMPT:
"Analyze {{prospect_website}} for ${subject}. Output 3 concrete conversion leaks in plain English, 1 high-leverage automation workflow using n8n, and 1 personalized 2-sentence DM opener that leads with free value before any pitch."`,
    metrics: {
      hoursSavedPerMonth: '64 hrs',
      leadCaptureLift: '+240%',
      setupTime: '45 mins',
    },
    automationWorkflow: {
      platform: 'n8n / Make',
      overview: `Automated enrichment-to-blueprint pipeline for ${subject}: scrapes prospect domain, generates a custom audit via Gemini Flash, and syncs qualified leads to Slack + CRM.`,
      steps: [
        'Trigger: New email unlock or inbound domain submitted from funnel landing page.',
        'Enrichment Node: Fetch company metadata & scrape homepage copy via HTTP / Firecrawl node.',
        'AI Analyst Node: Pass scraped context + ${subject} offer rules to Gemini 2.5 Flash JSON endpoint.',
        'CRM + Alert Node: Upsert lead score into HubSpot/Pipedrive and post summary to Slack #hot-leads.',
        'Sequence Node: Trigger personalized 5-day email & LinkedIn DM follow-up cadence automatically.',
      ],
      systemPromptSnippet: `You are ${subject}'s senior solutions architect. Given [PROSPECT_DATA], score fit 1–10 and write a 40-word personalized follow-up pointing to their biggest bottleneck. Return strict JSON.`,
    },
    followUpSequence: [
      {
        day: 'Day 1',
        channel: 'Email',
        subjectOrTrigger: `Your custom ${subject} AI blueprint + .MD kit`,
        message: `Hey there — attached is the full execution blueprint you generated for your business.\n\nIf you want ${subject} to wire up the n8n workflow and handle testing so your team doesn't lose a weekend building it, just reply "BUILD" and I'll send two times.`,
      },
      {
        day: 'Day 2',
        channel: 'DM',
        subjectOrTrigger: 'Quick walkthrough check-in',
        message: `Hey! Just sent over your custom blueprint—curious which of the 3 bottlenecks stood out most for your pipeline right now?`,
      },
      {
        day: 'Day 3',
        channel: 'Email',
        subjectOrTrigger: 'How we cut setup down to 48 hours',
        message: `Quick follow-up from ${subject}: most teams love the blueprint strategy, then stall when connecting webhooks and edge-case prompts.\n\nHere is a 2-minute breakdown of how we deploy it end-to-end with zero disruption: [LINK].`,
      },
      {
        day: 'Day 4',
        channel: 'DM',
        subjectOrTrigger: 'Real numbers & ROI check',
        message: `If we saved your team 40+ hours a month and recovered even 15% of leaked leads, would deploying this be worth a 12-minute look this week?`,
      },
      {
        day: 'Day 5',
        channel: 'Email',
        subjectOrTrigger: 'Closing out your audit file',
        message: `Last note for now so I don't clutter your inbox—your blueprint file stays yours forever. Whenever you're ready for ${subject} to deploy the remaining 20% for you, just reply here.`,
      },
    ],
    source: 'fallback',
  };
}

export function buildMarkdownBlueprint(report: BlueprintReport, email: string): string {
  const lines: string[] = [
    `# AYNTRA — Custom AI Funnel & Automation Blueprint`,
    ``,
    `- **Target Business / Handle:** ${report.businessLabel}`,
    `- **Category:** ${report.nicheCategory}`,
    `- **Prepared For:** ${email}`,
    `- **Generated On:** ${new Date().toISOString()}`,
    ``,
    `## Executive Summary`,
    report.summary,
    ``,
    `## Projected Monthly Leverage`,
    `- **Est. Hours Saved / Mo:** ${report.metrics.hoursSavedPerMonth}`,
    `- **Lead Capture Lift:** ${report.metrics.leadCaptureLift}`,
    `- **Estimated Setup Time:** ${report.metrics.setupTime}`,
    ``,
    `## 1. Critical Bottleneck Diagnosis`,
    ...report.bottlenecks.map((b, i) => `${i + 1}. ${b}`),
    ``,
    `## 2. Custom 3-Stage Reciprocation Funnel`,
    ...report.funnelStages.map(
      (s) =>
        `### ${s.step}: ${s.title}\n- **Target Benchmark:** ${s.metric}\n- **Execution:** ${s.description}\n`
    ),
    `## 3. Ready-to-Deploy Hook & System Prompt`,
    `**${report.hookTitle}**`,
    '```text',
    report.hookOrPromptScript,
    '```',
    ``,
    `## 4. Plug-and-Play ${report.automationWorkflow.platform} Automation Logic`,
    report.automationWorkflow.overview,
    ``,
    `### Workflow Nodes`,
    ...report.automationWorkflow.steps.map((step, i) => `${i + 1}. ${step}`),
    ``,
    `### Automation Node System Prompt`,
    '```text',
    report.automationWorkflow.systemPromptSnippet,
    '```',
    ``,
    `## 5. 5-Day High-Converting DM & Email Follow-Up Sequence`,
    ...report.followUpSequence.map(
      (f) =>
        `### ${f.day} (${f.channel}) — ${f.subjectOrTrigger}\n${f.message}\n`
    ),
    `---`,
    `Generated by Ayntra Reciprocation Engine.`,
  ];

  return lines.join('\n');
}
