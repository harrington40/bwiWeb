import { IResume, WorkExperience } from '../db/models/Resume';

// ─── Prompt Templates for Resume AI ──────────────────────────────────────────

export const SYSTEM_PROMPT = `You are an expert resume writer and career coach with 15+ years of experience.
You specialize in crafting ATS-optimized, compelling resumes that get interviews.
Always:
- Use strong action verbs (Led, Built, Increased, Reduced, Delivered, etc.)
- Include quantifiable achievements with metrics where possible
- Tailor content to the target job description
- Follow modern resume best practices
- Return ONLY valid JSON when asked for structured output`;

// ── Summary Generation ────────────────────────────────────────────────────────

export function buildSummaryPrompt(
  resume: Partial<IResume>,
  targetJobTitle?: string
): string {
  const name = `${resume.personalInfo?.firstName ?? ''} ${resume.personalInfo?.lastName ?? ''}`.trim();
  const latestJob = resume.workExperience?.[0];
  const skills = resume.skills?.slice(0, 8).map((s) => s.name).join(', ');

  return `Generate a compelling 3-sentence professional summary for a resume.

Candidate: ${name}
Current/Recent Title: ${latestJob?.title ?? 'Not provided'} at ${latestJob?.company ?? 'Not provided'}
Target Role: ${targetJobTitle ?? latestJob?.title ?? 'Not specified'}
Top Skills: ${skills ?? 'Not provided'}
Years of Experience: ${resume.workExperience?.length ? 'Multiple' : 'Entry level'}

Return ONLY the summary text, no quotes, no labels.`;
}

// ── Bullet Point Enhancement ─────────────────────────────────────────────────

export function buildBulletEnhancementPrompt(
  bullets: string[],
  jobTitle: string,
  company: string,
  targetJobDescription?: string
): string {
  return `Enhance these resume bullet points for the role of "${jobTitle}" at "${company}".
${targetJobDescription ? `Target job description context: ${targetJobDescription.slice(0, 500)}` : ''}

Original bullets:
${bullets.map((b, i) => `${i + 1}. ${b}`).join('\n')}

Rules:
- Start each bullet with a strong action verb
- Add quantifiable metrics where plausible (e.g., "by 30%", "across 5 teams")
- Keep each bullet under 2 lines
- Make them ATS-friendly

Return a JSON array of enhanced bullet strings, e.g.: ["Enhanced bullet 1", "Enhanced bullet 2"]`;
}

// ── Full Resume Generation from Job Description ───────────────────────────────

export function buildGenerateFromJDPrompt(
  jobTitle: string,
  jobDescription: string,
  userBackground: string
): string {
  return `Generate a complete resume JSON for a candidate applying to this job.

Job Title: ${jobTitle}
Job Description: ${jobDescription.slice(0, 1500)}

Candidate Background:
${userBackground}

Return a JSON object with this exact structure:
{
  "personalInfo": { "summary": "..." },
  "skills": [{ "id": "uuid", "name": "skill", "level": "Advanced", "category": "category" }],
  "workExperience": [{
    "id": "uuid",
    "title": "...",
    "company": "...",
    "startDate": "YYYY-MM",
    "endDate": "YYYY-MM",
    "current": false,
    "bullets": ["...", "..."],
    "aiEnhanced": true
  }]
}

Generate 3-5 tailored skills categories and up to 3 work experience entries with strong bullets.`;
}

// ── ATS Score Analysis ────────────────────────────────────────────────────────

export function buildATSAnalysisPrompt(
  resume: Partial<IResume>,
  jobDescription: string
): string {
  const resumeText = [
    resume.personalInfo?.summary,
    resume.workExperience?.flatMap((w) => w.bullets).join(' '),
    resume.skills?.map((s) => s.name).join(', '),
  ]
    .filter(Boolean)
    .join('\n');

  return `Analyze this resume against the job description for ATS compatibility.

Job Description:
${jobDescription.slice(0, 1000)}

Resume Content:
${resumeText.slice(0, 2000)}

Return JSON with this exact structure:
{
  "score": 75,
  "missingKeywords": ["keyword1", "keyword2"],
  "presentKeywords": ["keyword3", "keyword4"],
  "suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3"],
  "strengths": ["Strength 1", "Strength 2"]
}`;
}

// ── Job Description Tailoring ─────────────────────────────────────────────────

export function buildTailorResumePrompt(
  experience: WorkExperience,
  jobDescription: string
): string {
  return `Rewrite these job bullets to better match the target job description.

Current Role: ${experience.title} at ${experience.company}
Current Bullets:
${experience.bullets.join('\n')}

Target Job Description (excerpt):
${jobDescription.slice(0, 800)}

Return a JSON array of rewritten bullets that:
1. Mirror the language used in the job description
2. Emphasise relevant accomplishments
3. Stay truthful to the original content

Format: ["bullet 1", "bullet 2", ...]`;
}

// ── Cover Letter Generation ───────────────────────────────────────────────────

export function buildCoverLetterPrompt(
  resume: Partial<IResume>,
  jobTitle: string,
  company: string,
  jobDescription?: string
): string {
  const name = `${resume.personalInfo?.firstName ?? ''} ${resume.personalInfo?.lastName ?? ''}`.trim();
  return `Write a professional cover letter for ${name} applying for ${jobTitle} at ${company}.

Summary: ${resume.personalInfo?.summary ?? 'N/A'}
Top Skills: ${resume.skills?.slice(0, 5).map((s) => s.name).join(', ') ?? 'N/A'}
${jobDescription ? `Job Description: ${jobDescription.slice(0, 600)}` : ''}

Write 3 short paragraphs:
1. Opening — why this role and company
2. What you bring — tie 2-3 skills to the role
3. Closing — call to action

Return ONLY the cover letter body text.`;
}

// ── Draft Bullets from Raw Job History ───────────────────────────────────────

export function buildDraftBulletsFromHistoryPrompt(
  rawHistory: string,
  jobTitle: string,
  company: string
): string {
  return `You are an expert resume writer. A candidate has provided a raw description of their work history for the role of "${jobTitle}" at "${company}". Convert it into 4–6 polished, ATS-friendly resume bullet points.

Raw job history:
${rawHistory.slice(0, 1500)}

Rules:
- Start each bullet with a strong past-tense action verb (Led, Built, Delivered, Reduced, etc.)
- Add quantifiable metrics where plausible (e.g. "by 30 %", "for 10 K users")
- Keep each bullet to one line (under 120 characters)
- Focus on achievements, not just duties

Return a JSON array of bullet strings only, e.g.:
["Developed...", "Led...", "Reduced..."]`;
}

// ── Rewrite Bullets for Clarity & Tone ───────────────────────────────────────

export function buildRewriteForClarityPrompt(
  bullets: string[],
  jobTitle: string,
  company: string
): string {
  return `Rewrite the following resume bullet points for the role of "${jobTitle}" at "${company}" to improve clarity, professional tone, and impact. Keep the meaning intact.

Current bullets:
${bullets.map((b, i) => `${i + 1}. ${b}`).join('\n')}

Rules:
- Use strong action verbs
- Remove filler words and passive voice
- Add metrics where they can be reasonably inferred
- Keep each bullet concise (one line, under 120 characters)

Return a JSON array of rewritten bullet strings, same count as input.
e.g.: ["Rewritten bullet 1", "Rewritten bullet 2"]`;
}

// ── Extract Structured Fields from Raw Text ───────────────────────────────────

export function buildExtractFieldsPrompt(rawText: string): string {
  return `Extract structured resume data from the following raw text. Identify the job title, company, location, start date, end date, whether the role is current, and key achievements/responsibilities to use as bullet points.

Raw text:
${rawText.slice(0, 2000)}

Return ONLY this JSON structure (use null for missing fields):
{
  "title": "Job Title",
  "company": "Company Name",
  "location": "City, Country",
  "startDate": "YYYY-MM or Month YYYY",
  "endDate": "YYYY-MM or Month YYYY or null",
  "current": false,
  "bullets": ["Achievement or responsibility 1", "Achievement or responsibility 2"]
}`;
}

// ── Full Resume Parse (paste & auto-fill) ─────────────────────────────────────

export function buildFullResumeParsePrompt(rawText: string): string {
  return `You are an expert resume parser. The user has pasted their complete resume as plain text. Parse it into structured JSON that matches the schema below EXACTLY. Rewrite all bullet points into strong, ATS-friendly, action-verb-led achievement statements. Do not invent data — only use what is in the text.

Resume text:
${rawText.slice(0, 6000)}

Return ONLY this JSON (no extra keys, no markdown fences):
{
  "personalInfo": {
    "firstName": "",
    "lastName": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "github": "",
    "summary": ""
  },
  "workExperience": [
    {
      "id": "uuid-placeholder",
      "title": "",
      "company": "",
      "location": "",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM",
      "current": false,
      "bullets": ["Rewrote action-verb bullet 1", "Rewrote action-verb bullet 2"],
      "aiEnhanced": true
    }
  ],
  "education": [
    {
      "id": "uuid-placeholder",
      "institution": "",
      "degree": "",
      "field": "",
      "location": "",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM",
      "gpa": "",
      "honors": ""
    }
  ],
  "skills": [
    { "id": "uuid-placeholder", "name": "", "level": "Intermediate", "category": "" }
  ],
  "projects": []
}

Rules:
- Use "YYYY-MM" for all dates. If only a year is given use "YYYY-01".
- If a field is unknown, use an empty string "", not null.
- Bullet points must start with a past-tense action verb and be under 160 characters each.
- Generate 3-6 bullets per role based on the text available.
- Omit projects array items unless the resume explicitly mentions projects.
- For skills, group by category if possible (e.g. "Programming", "Tools", "Soft Skills").`;
}

// ── Full-Resume Polish ────────────────────────────────────────────────────────

export function buildPolishResumePrompt(resume: Partial<IResume>): string {
  const snippet = JSON.stringify({
    personalInfo: resume.personalInfo,
    workExperience: resume.workExperience,
    education: resume.education,
    skills: resume.skills,
    projects: resume.projects,
  }, null, 0).slice(0, 8000);

  return `You are an expert resume editor. Polish the entire resume below: fix grammar, spelling, and sentence construction throughout. Strengthen every bullet point with a strong action verb and a quantifiable result where the original text implies one. Keep all facts, dates, company names, and personal information unchanged.

Current resume JSON:
${snippet}

Return ONLY the corrected JSON using the EXACT same schema and keys as the input. Do not add or remove keys. Do not add markdown fences.`;
}

// ── Resume Grammar + Formatting Review ───────────────────────────────────────

export function buildResumeReviewPrompt(resume: Partial<IResume>): string {
  const snippet = JSON.stringify({
    personalInfo: resume.personalInfo,
    workExperience: resume.workExperience,
    education: resume.education,
    skills: resume.skills,
    projects: resume.projects,
    certifications: resume.certifications,
  }, null, 0).slice(0, 9000);

  return `You are a strict resume editor. Review this resume for grammar, spelling, punctuation, consistency, and formatting quality.

Resume JSON:
${snippet}

Detect issues such as:
- grammar/spelling mistakes
- inconsistent tense (past vs present)
- punctuation inconsistencies
- weak or vague bullet phrasing
- formatting inconsistency across bullets/sections

Return ONLY valid JSON in this exact structure:
{
  "overallScore": 0,
  "summary": ["short finding 1", "short finding 2"],
  "issues": [
    {
      "severity": "high|medium|low",
      "section": "Personal Info|Work Experience|Education|Skills|Projects|Certifications",
      "field": "field name",
      "original": "text with issue",
      "problem": "why this is a problem",
      "suggestion": "improved version"
    }
  ]
}

Rules:
- overallScore is 0-100 where 100 means no notable issues.
- Keep issue count between 3 and 15.
- Suggestions must preserve facts; only improve wording/formatting.
- Do not include markdown fences or extra text.`;
}
