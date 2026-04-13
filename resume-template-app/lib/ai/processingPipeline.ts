import { v4 as uuidv4 } from 'uuid';
import { IResume, WorkExperience } from '../db/models/Resume';
import {
  sanitizeBullets,
  sanitizeSummary,
  sanitizeCoverLetter,
  sanitizeExtractedFields,
  orderResumeSections,
  ExtractedFields,
} from './qualityLayer';
import {
  SYSTEM_PROMPT,
  buildSummaryPrompt,
  buildBulletEnhancementPrompt,
  buildATSAnalysisPrompt,
  buildTailorResumePrompt,
  buildCoverLetterPrompt,
  buildGenerateFromJDPrompt,
  buildDraftBulletsFromHistoryPrompt,
  buildRewriteForClarityPrompt,
  buildExtractFieldsPrompt,
  buildFullResumeParsePrompt,
  buildPolishResumePrompt,
  buildResumeReviewPrompt,
} from './promptTemplates';
import { logger } from '../utils/logger';

// ─── Mistral API (primary for all resume tasks) ───────────────────────────────
const MISTRAL_API_URL    = 'https://api.mistral.ai/v1/chat/completions';
const MISTRAL_MODEL      = 'mistral-large-latest';
const INPUT_COST_PER_1K  = 0.002;   // $2 / 1M input tokens
const OUTPUT_COST_PER_1K = 0.006;   // $6 / 1M output tokens

// ─── Processing Pipeline ──────────────────────────────────────────────────────
// Matches the diagram: Text Analysis → Content Generation → Format Conversion → Quality Check

export interface PipelineResult<T> {
  data: T;
  tokensUsed: number;
  cost: number;
  model: string;
  processingSteps: string[];
}

export interface ResumeReviewIssue {
  severity: 'high' | 'medium' | 'low';
  section: string;
  field: string;
  original: string;
  problem: string;
  suggestion: string;
}

export interface ResumeReviewResult {
  overallScore: number;
  summary: string[];
  issues: ResumeReviewIssue[];
}

export class ResumePipeline {

  // ── Step 1: Text Analysis ─────────────────────────────────────────────────

  async analyzeJobDescription(jobDescription: string): Promise<{
    requiredSkills: string[];
    preferredSkills: string[];
    seniorityLevel: string;
    keyResponsibilities: string[];
  }> {
    const prompt = `Analyze this job description and extract key information.

Job Description:
${jobDescription.slice(0, 2000)}

Return JSON:
{
  "requiredSkills": ["skill1", "skill2"],
  "preferredSkills": ["skill3", "skill4"],
  "seniorityLevel": "Mid-Level",
  "keyResponsibilities": ["responsibility1", "responsibility2"]
}`;

    const response = await this.callAI(prompt, 'analysis');
    return this.parseJSON(response);
  }

  // ── Step 2: Content Generation ────────────────────────────────────────────

  async generateSummary(
    resume: Partial<IResume>,
    targetJobTitle?: string
  ): Promise<PipelineResult<string>> {
    const steps: string[] = [];

    // Text Analysis step
    steps.push('text-analysis: extracting profile context');
    const prompt = buildSummaryPrompt(resume, targetJobTitle);

    // Content Generation step
    steps.push('content-generation: generating professional summary');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    // Quality Check step — deterministic rules enforced here, not by the model
    steps.push('quality-check: enforcing length, stripping markdown, hallucination check');
    const cleaned = sanitizeSummary(content.trim().replace(/^["']|["']$/g, ''));

    return { data: cleaned, tokensUsed, cost, model, processingSteps: steps };
  }

  async enhanceBullets(
    experience: WorkExperience,
    targetJobDescription?: string
  ): Promise<PipelineResult<string[]>> {
    const steps: string[] = [];

    steps.push('text-analysis: analysing existing bullet points');
    const prompt = buildBulletEnhancementPrompt(
      experience.bullets,
      experience.title,
      experience.company,
      targetJobDescription
    );

    steps.push('content-generation: enhancing bullet points');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'code');

    steps.push('format-conversion: parsing JSON response');
    const bullets = this.parseJSON<string[]>(content);

    steps.push('quality-check: enforcing bullet formatting, length limits, dedup, hallucination strip');
    const safeList = sanitizeBullets(Array.isArray(bullets) ? bullets : experience.bullets);

    return { data: safeList, tokensUsed, cost, model, processingSteps: steps };
  }

  async scoreATS(
    resume: Partial<IResume>,
    jobDescription: string
  ): Promise<
    PipelineResult<{
      score: number;
      missingKeywords: string[];
      presentKeywords: string[];
      suggestions: string[];
      strengths: string[];
    }>
  > {
    const steps: string[] = [];
    steps.push('text-analysis: parsing resume and JD');
    const prompt = buildATSAnalysisPrompt(resume, jobDescription);

    steps.push('content-generation: running ATS analysis');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'analysis');

    steps.push('format-conversion: parsing ATS report');
    const report = this.parseJSON<{
      score: number;
      missingKeywords: string[];
      presentKeywords: string[];
      suggestions: string[];
      strengths: string[];
    }>(content);

    steps.push('quality-check: clamping score 0-100');
    if (typeof report.score === 'number') {
      report.score = Math.max(0, Math.min(100, report.score));
    }

    return { data: report, tokensUsed, cost, model, processingSteps: steps };
  }

  async tailorExperience(
    experience: WorkExperience,
    jobDescription: string
  ): Promise<PipelineResult<string[]>> {
    const steps: string[] = [];
    steps.push('text-analysis: comparing experience to JD keywords');
    const prompt = buildTailorResumePrompt(experience, jobDescription);

    steps.push('content-generation: tailoring bullet points');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    steps.push('format-conversion: parsing tailored bullets');
    const bullets = this.parseJSON<string[]>(content);

    steps.push('quality-check: enforcing bullet formatting, length limits, dedup, hallucination strip');
    const safeList = sanitizeBullets(Array.isArray(bullets) ? bullets : experience.bullets);

    return { data: safeList, tokensUsed, cost, model, processingSteps: steps };
  }

  async generateCoverLetter(
    resume: Partial<IResume>,
    jobTitle: string,
    company: string,
    jobDescription?: string
  ): Promise<PipelineResult<string>> {
    const steps: string[] = ['text-analysis: extracting resume highlights'];
    const prompt = buildCoverLetterPrompt(resume, jobTitle, company, jobDescription);

    steps.push('content-generation: writing cover letter');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    steps.push('quality-check: stripping markdown preamble and normalising whitespace');
    return {
      data: sanitizeCoverLetter(content),
      tokensUsed,
      cost,
      model,
      processingSteps: steps,
    };
  }

  async generateFromJobDescription(
    jobTitle: string,
    jobDescription: string,
    userBackground: string
  ): Promise<PipelineResult<Partial<IResume>>> {
    const steps: string[] = ['text-analysis: parsing job description'];
    const prompt = buildGenerateFromJDPrompt(jobTitle, jobDescription, userBackground);

    steps.push('content-generation: generating tailored resume content');
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'analysis');

    steps.push('format-conversion: parsing generated JSON');
    const resumeData = this.parseJSON<Partial<IResume>>(content);

    steps.push('quality-check: ordering sections and sanitizing AI-generated bullets/summary');
    const ordered = orderResumeSections(resumeData as Record<string, unknown>) as Partial<IResume>;
    if (ordered.workExperience) {
      ordered.workExperience = ordered.workExperience.map((exp) => ({
        ...exp,
        bullets: sanitizeBullets(exp.bullets ?? []),
      }));
    }
    if (ordered.personalInfo?.summary) {
      ordered.personalInfo.summary = sanitizeSummary(ordered.personalInfo.summary) ||
        ordered.personalInfo.summary;
    }

    return { data: ordered, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── New: Draft bullets from raw job history ──────────────────────────────

  async draftBulletsFromHistory(
    rawHistory: string,
    jobTitle: string,
    company: string
  ): Promise<PipelineResult<string[]>> {
    const steps = ['content-generation: drafting bullets from raw history'];
    const prompt = buildDraftBulletsFromHistoryPrompt(rawHistory, jobTitle, company);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    steps.push('format-conversion: parsing JSON bullet array');
    const bullets = this.parseJSON<string[]>(content);

    steps.push('quality-check: enforcing bullet formatting, length limits, dedup, hallucination strip');
    const safeList = sanitizeBullets(Array.isArray(bullets) ? bullets : [content]);

    return { data: safeList, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── New: Rewrite bullets for clarity & tone ───────────────────────────────

  async rewriteForClarity(
    bullets: string[],
    jobTitle: string,
    company: string
  ): Promise<PipelineResult<string[]>> {
    const steps = ['content-generation: rewriting bullets for clarity'];
    const prompt = buildRewriteForClarityPrompt(bullets, jobTitle, company);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    steps.push('format-conversion: parsing rewritten bullets');
    const rewritten = this.parseJSON<string[]>(content);

    steps.push('quality-check: enforcing bullet formatting, length limits, dedup, hallucination strip');
    const safeList = sanitizeBullets(Array.isArray(rewritten) ? rewritten : bullets);

    return { data: safeList, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── New: Extract structured fields from raw text ──────────────────────────

  async extractFields(rawText: string): Promise<PipelineResult<{
    title: string;
    company: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    current: boolean;
    bullets: string[];
  }>> {
    const steps = ['text-analysis: extracting structured fields from raw text'];
    const prompt = buildExtractFieldsPrompt(rawText);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'analysis');

    steps.push('format-conversion: parsing extracted fields');
    const raw = this.parseJSON<Partial<ExtractedFields>>(content);

    steps.push('quality-check: validating dates (YYYY/YYYY-MM), stripping markdown, sanitizing bullets');
    const extracted = sanitizeExtractedFields(raw);

    return { data: extracted, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── New: Parse a full pasted resume into structured data ─────────────────

  async parseFullResume(rawText: string): Promise<PipelineResult<Partial<IResume>>> {
    const steps = ['text-analysis: parsing full resume text'];
    const prompt = buildFullResumeParsePrompt(rawText);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'analysis');

    steps.push('format-conversion: parsing full resume JSON');
    const parsed = this.parseJSON<Partial<IResume> & {
      workExperience?: Array<{ bullets?: string[]; [k: string]: unknown }>;
      personalInfo?: { summary?: string; [k: string]: unknown };
    }>(content);

    steps.push('quality-check: sanitizing bullets, summary, section order, hallucination strip');

    // Sanitize each experience block's bullets and assign real UUIDs
    if (Array.isArray(parsed.workExperience)) {
      parsed.workExperience = parsed.workExperience.map((exp) => ({
        ...exp,
        id: (exp.id && exp.id !== 'uuid-placeholder') ? exp.id : uuidv4(),
        bullets: sanitizeBullets(Array.isArray(exp.bullets) ? (exp.bullets as string[]) : []),
      }));
    }

    // Assign real UUIDs to education, skills, projects
    if (Array.isArray(parsed.education)) {
      parsed.education = parsed.education.map((e) => ({
        ...e,
        id: (e.id && e.id !== 'uuid-placeholder') ? e.id : uuidv4(),
      }));
    }
    if (Array.isArray(parsed.skills)) {
      parsed.skills = parsed.skills.map((s) => ({
        ...s,
        id: (s.id && s.id !== 'uuid-placeholder') ? s.id : uuidv4(),
      }));
    }
    if (Array.isArray(parsed.projects)) {
      parsed.projects = parsed.projects.map((p) => ({
        ...p,
        id: (p.id && p.id !== 'uuid-placeholder') ? p.id : uuidv4(),
      }));
    }

    // Sanitize summary
    if (parsed.personalInfo?.summary) {
      parsed.personalInfo.summary =
        sanitizeSummary(parsed.personalInfo.summary) || parsed.personalInfo.summary;
    }

    const ordered = orderResumeSections(parsed as Record<string, unknown>) as Partial<IResume>;

    return { data: ordered, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── Full-Resume Polish ─────────────────────────────────────────────────

  async polishFullResume(resume: Partial<IResume>): Promise<PipelineResult<Partial<IResume>>> {
    const steps = ['text-analysis: reading full resume for grammar/formatting polish'];
    const prompt = buildPolishResumePrompt(resume);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'creative');

    steps.push('format-conversion: parsing polished resume JSON');
    const parsed = this.parseJSON<Partial<IResume> & {
      workExperience?: Array<{ bullets?: string[]; [k: string]: unknown }>;
      personalInfo?: { summary?: string; [k: string]: unknown };
    }>(content);

    steps.push('quality-check: sanitizing bullets and summary after polish');

    if (Array.isArray(parsed.workExperience)) {
      parsed.workExperience = parsed.workExperience.map((exp) => ({
        ...exp,
        bullets: sanitizeBullets(Array.isArray(exp.bullets) ? (exp.bullets as string[]) : []),
      }));
    }

    if (parsed.personalInfo?.summary) {
      parsed.personalInfo.summary =
        sanitizeSummary(parsed.personalInfo.summary) || parsed.personalInfo.summary;
    }

    const ordered = orderResumeSections(parsed as Record<string, unknown>) as Partial<IResume>;
    return { data: ordered, tokensUsed, cost, model, processingSteps: steps };
  }

  // ── New: Grammar + formatting review (no DB mutation) ───────────────────

  async reviewResumeQuality(resume: Partial<IResume>): Promise<PipelineResult<ResumeReviewResult>> {
    const steps = ['text-analysis: reviewing resume grammar and formatting'];
    const prompt = buildResumeReviewPrompt(resume);
    const { content, tokensUsed, cost, model } = await this.callAIWithMeta(prompt, 'analysis');

    steps.push('format-conversion: parsing review JSON');
    const parsed = this.parseJSON<{
      overallScore?: number;
      summary?: string[];
      issues?: Array<Partial<ResumeReviewIssue>>;
    }>(content);

    steps.push('quality-check: normalizing score, severity, and issue fields');
    const normalizedIssues: ResumeReviewIssue[] = (parsed.issues ?? [])
      .map((issue) => {
        const severity = issue.severity === 'high' || issue.severity === 'medium' || issue.severity === 'low'
          ? issue.severity
          : 'low';

        return {
          severity,
          section: String(issue.section ?? 'General'),
          field: String(issue.field ?? 'content'),
          original: String(issue.original ?? ''),
          problem: String(issue.problem ?? ''),
          suggestion: String(issue.suggestion ?? ''),
        };
      })
      .filter((issue) => issue.problem.trim().length > 0 && issue.suggestion.trim().length > 0)
      .slice(0, 20);

    const summary = Array.isArray(parsed.summary)
      ? parsed.summary.map((s) => String(s).trim()).filter(Boolean).slice(0, 6)
      : [];

    const scoreRaw = Number(parsed.overallScore ?? 0);
    const overallScore = Number.isFinite(scoreRaw) ? Math.max(0, Math.min(100, Math.round(scoreRaw))) : 0;

    return {
      data: {
        overallScore,
        summary,
        issues: normalizedIssues,
      },
      tokensUsed,
      cost,
      model,
      processingSteps: steps,
    };
  }

  // ── Internal Mistral caller ───────────────────────────────────────────────

  private async callAI(
    prompt: string,
    _type: 'chat' | 'analysis' | 'creative' | 'code'
  ): Promise<string> {
    const result = await this.callAIWithMeta(prompt, _type);
    return result.content;
  }

  private async callAIWithMeta(
    prompt: string,
    _type: 'chat' | 'analysis' | 'creative' | 'code'
  ): Promise<{ content: string; tokensUsed: number; cost: number; model: string }> {
    const apiKey = process.env.MISTRAL_API_KEY;
    if (!apiKey) throw new Error('MISTRAL_API_KEY is not configured');

    const response = await fetch(MISTRAL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user',   content: prompt },
        ],
        max_tokens: 2048,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({})) as { message?: string };
      throw new Error(`Mistral error: ${err?.message ?? response.statusText}`);
    }

    const json = await response.json() as {
      choices: Array<{ message: { content: string } }>;
      usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
      model: string;
    };

    const content    = json.choices[0]?.message.content ?? '';
    const tokensUsed = json.usage?.total_tokens ?? 0;
    const cost =
      (json.usage.prompt_tokens / 1000) * INPUT_COST_PER_1K +
      (json.usage.completion_tokens / 1000) * OUTPUT_COST_PER_1K;

    logger.debug(`Mistral ${json.model} — ${tokensUsed} tokens, $${cost.toFixed(6)}`);
    return { content, tokensUsed, cost, model: json.model ?? MISTRAL_MODEL };
  }

  // ── JSON parse helper ─────────────────────────────────────────────────────

  private parseJSON<T>(raw: string): T {
    // Strategy 1: strip markdown code fences
    let cleaned = raw
      .replace(/^```(?:json)?\s*/im, '')
      .replace(/\s*```\s*$/m, '')
      .trim();

    // Strategy 2: extract the outermost { } or [ ] block
    // This handles cases where the model prepends/appends prose
    const objStart = cleaned.indexOf('{');
    const arrStart = cleaned.indexOf('[');
    let start = -1;
    if (objStart !== -1 && (arrStart === -1 || objStart < arrStart)) start = objStart;
    else if (arrStart !== -1) start = arrStart;

    if (start !== -1) {
      const closer = cleaned[start] === '{' ? '}' : ']';
      const end = cleaned.lastIndexOf(closer);
      if (end > start) cleaned = cleaned.slice(start, end + 1);
    }

    try {
      return JSON.parse(cleaned) as T;
    } catch (e) {
      logger.warn('Failed to parse AI JSON — raw content: ' + cleaned.slice(0, 200));
      throw new Error('AI returned invalid JSON. Please try again.');
    }
  }
}

export const resumePipeline = new ResumePipeline();
