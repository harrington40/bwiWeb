import { TEMPLATES } from '@/lib/templates/microsoftTemplates';

const TEMPLATE_MEMORY_KEY = 'resumeTemplateMemory.v1';
const LAST_TEMPLATE_KEY = 'lastSelectedTemplateId';

type TemplateMemoryMap = Record<string, string>;
export type TemplateResolutionSource = 'url' | 'resume-db' | 'resume-memory' | 'last-selected' | 'fallback-classic';

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function isValidTemplateId(templateId: string | null | undefined): templateId is string {
  if (!templateId) return false;
  return TEMPLATES.some((t) => t.id === templateId);
}

function readTemplateMap(): TemplateMemoryMap {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(TEMPLATE_MEMORY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as TemplateMemoryMap;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

function writeTemplateMap(map: TemplateMemoryMap): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(TEMPLATE_MEMORY_KEY, JSON.stringify(map));
}

export function rememberTemplateForResume(resumeId: string, templateId: string): void {
  if (!isBrowser() || !resumeId || !isValidTemplateId(templateId)) return;
  const map = readTemplateMap();
  map[resumeId] = templateId;
  writeTemplateMap(map);
  window.localStorage.setItem(LAST_TEMPLATE_KEY, templateId);
}

export function getRememberedTemplateForResume(resumeId: string): string | null {
  if (!isBrowser() || !resumeId) return null;
  const map = readTemplateMap();
  const remembered = map[resumeId];
  return isValidTemplateId(remembered) ? remembered : null;
}

export function getLastSelectedTemplateId(): string | null {
  if (!isBrowser()) return null;
  const last = window.localStorage.getItem(LAST_TEMPLATE_KEY);
  return isValidTemplateId(last) ? last : null;
}

export function rememberLastTemplate(templateId: string): void {
  if (!isBrowser() || !isValidTemplateId(templateId)) return;
  window.localStorage.setItem(LAST_TEMPLATE_KEY, templateId);
}

export function resolveTemplateForResume(opts: {
  resumeId: string;
  resumeTemplateId?: string | null;
  urlTemplateId?: string | null;
}): string {
  return resolveTemplateForResumeWithSource(opts).templateId;
}

export function resolveTemplateForResumeWithSource(opts: {
  resumeId: string;
  resumeTemplateId?: string | null;
  urlTemplateId?: string | null;
}): { templateId: string; source: TemplateResolutionSource } {
  const fromUrl = isValidTemplateId(opts.urlTemplateId) ? opts.urlTemplateId : null;
  if (fromUrl) return { templateId: fromUrl, source: 'url' };

  const fromResume = isValidTemplateId(opts.resumeTemplateId) ? opts.resumeTemplateId : null;
  if (fromResume) return { templateId: fromResume, source: 'resume-db' };

  const fromMemory = getRememberedTemplateForResume(opts.resumeId);
  if (fromMemory) return { templateId: fromMemory, source: 'resume-memory' };

  const fromLast = getLastSelectedTemplateId();
  if (fromLast) return { templateId: fromLast, source: 'last-selected' };

  return { templateId: 'classic', source: 'fallback-classic' };
}
