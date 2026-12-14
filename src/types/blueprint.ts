/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FunnelStage {
  step: string;
  title: string;
  description: string;
  metric: string;
}

export interface FollowUpStep {
  day: string;
  channel: 'DM' | 'Email';
  subjectOrTrigger: string;
  message: string;
}

export interface BlueprintReport {
  businessLabel: string;
  nicheCategory: string;
  summary: string;
  bottlenecks: string[];
  funnelStages: FunnelStage[];
  hookTitle: string;
  hookOrPromptScript: string;
  metrics: {
    hoursSavedPerMonth: string;
    leadCaptureLift: string;
    setupTime: string;
  };
  automationWorkflow: {
    platform: string;
    overview: string;
    steps: string[];
    systemPromptSnippet: string;
  };
  followUpSequence: FollowUpStep[];
  source: 'gemini' | 'fallback';
}
