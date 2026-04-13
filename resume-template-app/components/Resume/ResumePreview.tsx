'use client';

import React from 'react';
import { IResume, ResumePersonalInfo, WorkExperience, Education, Skill, Project, Certification } from '@/lib/db/models/Resume';
import { getTemplate, TemplateDefinition } from '@/lib/templates/microsoftTemplates';

// ── Sample data shown in empty-state preview ──────────────────────────────────
const SAMPLE: Partial<IResume> = {
  personalInfo: {
    firstName: 'Alexandra',
    lastName: 'Johnson',
    email: 'alex.johnson@email.com',
    phone: '(555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    summary:
      'Results-driven software engineer with 6+ years building scalable web applications. Proven track record leading cross-functional teams and delivering high-impact products on time and under budget.',
  },
  workExperience: [
    {
      id: '1', title: 'Senior Software Engineer', company: 'Acme Corporation',
      location: 'San Francisco, CA', startDate: 'Jan 2021', current: true, aiEnhanced: false,
      bullets: [
        'Led migration to microservices architecture, reducing deployment time by 65%',
        'Mentored 4 junior engineers; introduced code-review culture cutting bug rate 40%',
      ],
    },
    {
      id: '2', title: 'Software Engineer', company: 'StartUp Inc.',
      location: 'Remote', startDate: 'Jun 2018', endDate: 'Dec 2020', current: false, aiEnhanced: false,
      bullets: [
        'Built React/Node.js dashboard serving 50 K daily active users with 99.9% uptime',
        'Optimised PostgreSQL queries, cutting p95 latency from 800 ms to 120 ms',
      ],
    },
  ],
  education: [
    {
      id: '1', institution: 'University of California, Berkeley',
      degree: 'B.S.', field: 'Computer Science',
      startDate: '2014', endDate: '2018', gpa: '3.8', honors: 'Magna Cum Laude',
    },
  ],
  skills: [
    { id: '1', name: 'TypeScript', level: 'Expert' },
    { id: '2', name: 'React', level: 'Expert' },
    { id: '3', name: 'Node.js', level: 'Expert' },
    { id: '4', name: 'PostgreSQL', level: 'Advanced' },
    { id: '5', name: 'AWS', level: 'Advanced' },
    { id: '6', name: 'Docker', level: 'Intermediate' },
    { id: '7', name: 'GraphQL', level: 'Intermediate' },
    { id: '8', name: 'Team Leadership', level: 'Expert' },
  ],
  projects: [
    {
      id: '1', name: 'OpenMetrics Dashboard',
      description: 'Real-time cloud-infrastructure monitoring with alerting and anomaly detection.',
      technologies: ['React', 'Python', 'Prometheus', 'Grafana'], url: '', bullets: [],
    },
  ],
  certifications: [
    { id: '1', name: 'AWS Solutions Architect – Associate', issuer: 'Amazon Web Services', date: 'Mar 2022' },
  ],
};

function withSample(resume: Partial<IResume>): Partial<IResume> {
  // Keep the selected template visual fully populated (avatar, lines, section
  // rhythm) even when user data is sparse, while still prioritizing real edits.
  return {
    ...SAMPLE,
    ...resume,
    templateId: resume.templateId ?? SAMPLE.templateId,
    personalInfo: {
      ...(SAMPLE.personalInfo ?? {}),
      ...(resume.personalInfo ?? {}),
    },
    workExperience:
      resume.workExperience && resume.workExperience.length > 0
        ? resume.workExperience
        : SAMPLE.workExperience,
    education:
      resume.education && resume.education.length > 0
        ? resume.education
        : SAMPLE.education,
    skills:
      resume.skills && resume.skills.length > 0
        ? resume.skills
        : SAMPLE.skills,
    projects:
      resume.projects && resume.projects.length > 0
        ? resume.projects
        : SAMPLE.projects,
    certifications:
      resume.certifications && resume.certifications.length > 0
        ? resume.certifications
        : SAMPLE.certifications,
  };
}

// ── Main export ───────────────────────────────────────────────────────────────
interface ResumePreviewProps {
  resume: Partial<IResume>;
  scale?: number;
}

export function ResumePreview({ resume, scale = 1 }: ResumePreviewProps) {
  const template = getTemplate(resume.templateId ?? 'classic');
  const r = withSample(resume);

  return (
    <div
      id="resume-preview"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        width: '794px',
        minHeight: '1123px',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 32px rgba(0,0,0,0.18)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {template.id === 'modern'    ? <ModernLayout    r={r} t={template} /> :
       template.id === 'executive' ? <ExecutiveLayout r={r} t={template} /> :
       template.id === 'creative'  ? <CreativeLayout  r={r} t={template} /> :
       template.id === 'minimalist'? <MinimalistLayout r={r} t={template} /> :
       template.id === 'swiss'     ? <SwissLayout     r={r} t={template} /> :
                                     <ClassicLayout   r={r} t={template} />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 1. CLASSIC  ·  Timeless (navy, serif, centered contact bar)
// ═══════════════════════════════════════════════════════════════════════════════
function ClassicLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const ff = 'Arial, "Helvetica Neue", sans-serif';
  const contacts = [info.email, info.phone, info.location,
    info.linkedin ? info.linkedin.replace(/.*\/in\//, 'linkedin.com/in/') : null,
  ].filter(Boolean) as string[];
  const hasSummary = Boolean(info.summary?.trim());
  const hasWork = (r.workExperience?.length ?? 0) > 0;
  const hasEdu = (r.education?.length ?? 0) > 0;
  const hasSkills = (r.skills?.length ?? 0) > 0;
  const hasProjects = (r.projects?.length ?? 0) > 0;
  const hasCerts = (r.certifications?.length ?? 0) > 0;

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, color: s.bodyText, display: 'flex', minHeight: '1123px' }}>
      <div style={{ width: '31%', background: '#eef0f6', padding: '34px 22px 28px', borderRight: `1px solid ${s.divider}` }}>
        <div style={{ width: 92, height: 92, borderRadius: '50%', background: '#b7c4d8', margin: '0 auto 14px', border: `3px solid ${s.accentBorder}` }} />
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1, color: s.sectionTitleColor, letterSpacing: 0.6 }}>
            {info.firstName || ''}
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1, color: s.sectionTitleColor, letterSpacing: 0.6 }}>
            {info.lastName || ''}
          </div>
          {r.targetJobTitle && (
            <div style={{ marginTop: 6, fontSize: 10, color: '#6b7280', letterSpacing: 1.2, textTransform: 'uppercase' }}>
              {r.targetJobTitle}
            </div>
          )}
        </div>

        <ClassicSectionTitle title="Contact" color={s.sectionTitleColor} />
        <div style={{ minHeight: 70, marginBottom: 10 }}>
          {contacts.map((c, i) => (
            <div key={i} style={{ fontSize: '10px', color: '#4b5563', marginBottom: 5, lineHeight: 1.4 }}>
              {c}
            </div>
          ))}
        </div>

        <ClassicSectionTitle title="Skills" color={s.sectionTitleColor} />
        <div style={{ minHeight: 130 }}>
          {(r.skills ?? []).slice(0, 8).map((sk) => (
            <div key={sk.id} style={{ marginBottom: 7 }}>
              <div style={{ fontSize: '10px', color: '#374151', marginBottom: 3 }}>{sk.name}</div>
              <div style={{ height: 4, borderRadius: 3, background: '#d7deea' }}>
                <div
                  style={{
                    height: 4,
                    borderRadius: 3,
                    background: s.accentBorder,
                    width:
                      sk.level === 'Expert' ? '95%' :
                      sk.level === 'Advanced' ? '78%' :
                      sk.level === 'Intermediate' ? '58%' : '38%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, padding: '34px 28px 34px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 44, height: 44, background: '#f5c430' }} />
        <ClassicSection title="Profile" s={s}>
          {hasSummary ? (
            <p style={{ margin: 0, lineHeight: 1.65 }}>{info.summary}</p>
          ) : (
            <div style={{ minHeight: 28 }} />
          )}
        </ClassicSection>

        <ClassicSection title="Work Experience" s={s}>
          {hasWork ? (
            r.workExperience!.map((exp) => (
              <ExpBlock key={exp.id} exp={exp} accentColor={s.sectionTitleColor} />
            ))
          ) : (
            <div style={{ minHeight: 42 }} />
          )}
        </ClassicSection>

        <ClassicSection title="Education" s={s}>
          {hasEdu ? (
            r.education!.map((edu) => <EduBlock key={edu.id} edu={edu} accentColor={s.sectionTitleColor} />)
          ) : (
            <div style={{ minHeight: 28 }} />
          )}
        </ClassicSection>

        <ClassicSection title="Projects" s={s}>
          {hasProjects ? (
            r.projects!.map((proj) => <ProjBlock key={proj.id} proj={proj} accentColor={s.sectionTitleColor} />)
          ) : (
            <div style={{ minHeight: 24 }} />
          )}
        </ClassicSection>

        <ClassicSection title="Certifications" s={s}>
          {hasCerts ? (
            r.certifications!.map((cert) => <CertBlock key={cert.id} cert={cert} />)
          ) : (
            <div style={{ minHeight: 20 }} />
          )}
        </ClassicSection>
      </div>
    </div>
  );
}

function ClassicSectionTitle({ title, color }: { title: string; color: string }) {
  return (
    <h3 style={{
      fontSize: '10px',
      fontWeight: 800,
      color,
      textTransform: 'uppercase',
      letterSpacing: '1.7px',
      margin: '0 0 8px',
      borderBottom: `1.5px solid ${color}`,
      paddingBottom: 3,
    }}>
      {title}
    </h3>
  );
}

function ClassicSection({ title, s, children }: { title: string; s: TemplateDefinition['styles']; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: '10px', fontWeight: 700, color: s.sectionTitleColor, textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 6px', borderBottom: `1.5px solid ${s.divider}`, paddingBottom: 3 }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 2. MODERN SIDEBAR  ·  dark navy column + white body
// ═══════════════════════════════════════════════════════════════════════════════
function ModernLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const sidebarBg = s.sidebarBg ?? '#1a3c5e';
  const sidebarText = s.sidebarText ?? '#ffffff';
  const ff = '"Segoe UI", Arial, sans-serif';

  const contactItems = [
    { icon: '✉', value: info.email },
    { icon: '☎', value: info.phone },
    { icon: '⌂', value: info.location },
    { icon: 'in', value: info.linkedin?.replace(/.*\/in\//, '') },
  ].filter((x) => x.value) as { icon: string; value: string }[];

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, display: 'flex', minHeight: '1123px' }}>
      {/* ── Sidebar ── */}
      <div style={{ width: s.sidebarWidth ?? '30%', backgroundColor: sidebarBg, color: sidebarText, padding: 0, flexShrink: 0 }}>
        <div style={{ backgroundColor: s.accentBorder, padding: '22px 16px 16px' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', border: '2px solid rgba(255,255,255,0.55)', margin: '0 auto 10px' }} />
          <div style={{ fontSize: '20px', fontWeight: 900, lineHeight: 1.1, textAlign: 'center' }}>{info.firstName}</div>
          <div style={{ fontSize: '20px', fontWeight: 900, lineHeight: 1.1, textAlign: 'center' }}>{info.lastName}</div>
          {r.targetJobTitle && (
            <div style={{ fontSize: '8px', opacity: 0.78, marginTop: 6, textTransform: 'uppercase', letterSpacing: '1.5px', textAlign: 'center' }}>
              {r.targetJobTitle}
            </div>
          )}
        </div>

        <div style={{ padding: '14px 16px 0' }}>
          <div style={{ marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ fontSize: '9px', fontWeight: 800, color: s.accentBorder, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 6 }}>
              Profile
            </div>
            {info.summary && (
              <p style={{ margin: 0, fontSize: '9px', color: 'rgba(255,255,255,0.82)', lineHeight: 1.45 }}>{info.summary}</p>
            )}
          </div>
        </div>

        <div style={{ padding: '0 16px' }}>
          <SbSection title="Contact" sidebarText={sidebarText}>
            {contactItems.map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 5, fontSize: '9px', alignItems: 'flex-start' }}>
                <span style={{ opacity: 0.55, width: 14, flexShrink: 0, paddingTop: 1 }}>{c.icon}</span>
                <span style={{ wordBreak: 'break-all', lineHeight: 1.4 }}>{c.value}</span>
              </div>
            ))}
          </SbSection>

          {(r.skills?.length ?? 0) > 0 && (
            <SbSection title="Skills" sidebarText={sidebarText}>
              {r.skills!.map((sk) => (
                <div key={sk.id} style={{ marginBottom: 7 }}>
                  <div style={{ fontSize: '9px', marginBottom: 3 }}>{sk.name}</div>
                  <div style={{ height: 3, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3 }}>
                    <div style={{ height: 3, borderRadius: 3, backgroundColor: s.accentBorder,
                      width: sk.level === 'Expert' ? '95%' : sk.level === 'Advanced' ? '78%' : sk.level === 'Intermediate' ? '58%' : '38%' }} />
                  </div>
                </div>
              ))}
            </SbSection>
          )}

          {(r.education?.length ?? 0) > 0 && (
            <SbSection title="Education" sidebarText={sidebarText}>
              {r.education!.map((edu) => (
                <div key={edu.id} style={{ marginBottom: 10, fontSize: '9px' }}>
                  <div style={{ fontWeight: 600 }}>{edu.degree} — {edu.field}</div>
                  <div style={{ opacity: 0.75, marginTop: 1 }}>{edu.institution}</div>
                  <div style={{ opacity: 0.5, marginTop: 1 }}>{edu.startDate}–{edu.endDate ?? 'Present'}</div>
                </div>
              ))}
            </SbSection>
          )}

          {(r.certifications?.length ?? 0) > 0 && (
            <SbSection title="Certifications" sidebarText={sidebarText}>
              {r.certifications!.map((cert) => (
                <div key={cert.id} style={{ fontSize: '9px', marginBottom: 8 }}>
                  <div style={{ fontWeight: 600, lineHeight: 1.4 }}>{cert.name}</div>
                  <div style={{ opacity: 0.65 }}>{cert.issuer}</div>
                  {cert.date && <div style={{ opacity: 0.45, marginTop: 1 }}>{cert.date}</div>}
                </div>
              ))}
            </SbSection>
          )}
        </div>
      </div>

      {/* ── Main body ── */}
      <div style={{ flex: 1, padding: '36px 30px', color: s.bodyText }}>
        {info.summary && (
          <MbSection title="Professional Summary" accentColor={s.sectionTitleColor} divider={s.divider}>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{info.summary}</p>
          </MbSection>
        )}
        {(r.workExperience?.length ?? 0) > 0 && (
          <MbSection title="Work Experience" accentColor={s.sectionTitleColor} divider={s.divider}>
            {r.workExperience!.map((exp) => (
              <ExpBlock key={exp.id} exp={exp} accentColor={s.sectionTitleColor} />
            ))}
          </MbSection>
        )}
        {(r.projects?.length ?? 0) > 0 && (
          <MbSection title="Projects" accentColor={s.sectionTitleColor} divider={s.divider}>
            {r.projects!.map((proj) => <ProjBlock key={proj.id} proj={proj} accentColor={s.sectionTitleColor} />)}
          </MbSection>
        )}
      </div>
    </div>
  );
}

function SbSection({ title, sidebarText, children }: { title: string; sidebarText: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h3 style={{ fontSize: '8.5px', fontWeight: 700, color: sidebarText, textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 8px', opacity: 0.65 }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function MbSection({ title, accentColor, divider, children }: { title: string; accentColor: string; divider: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: '10.5px', fontWeight: 700, color: accentColor, textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 8px', borderBottom: `2px solid ${divider}`, paddingBottom: 4 }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 3. EXECUTIVE  ·  full-width dark header, elegant serif
// ═══════════════════════════════════════════════════════════════════════════════
function ExecutiveLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const ff = 'Georgia, "Times New Roman", serif';
  const contacts = [info.email, info.phone, info.location, info.linkedin].filter(Boolean) as string[];

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, color: s.bodyText }}>
      {/* ── Full-width header ── */}
      <div style={{ backgroundColor: s.headerBg, color: s.headerText, padding: '30px 38px 24px', display: 'flex', gap: 18, alignItems: 'center' }}>
        <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', border: '2.5px solid rgba(255,255,255,0.52)', flexShrink: 0 }} />
        <div>
          <h1 style={{ fontSize: s.nameFontSize, fontWeight: 700, margin: 0, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
            {(info.firstName ?? '').toUpperCase()}
          </h1>
          <h1 style={{ fontSize: s.nameFontSize, fontWeight: 700, margin: 0, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
            {(info.lastName ?? '').toUpperCase()}
          </h1>
          {r.targetJobTitle && (
            <div style={{ fontSize: '11px', marginTop: 6, opacity: 0.8, letterSpacing: '1.8px', textTransform: 'uppercase' }}>
              {r.targetJobTitle}
            </div>
          )}
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          {contacts.slice(0, 4).map((c, i) => (
            <div key={i} style={{ fontSize: '10px', opacity: 0.82, marginBottom: 4 }}>{c}</div>
          ))}
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 3, padding: '24px 26px' }}>
          {info.summary && (
            <ExSection title="Pro Summary" s={s}>
              <p style={{ margin: 0, lineHeight: 1.7, fontStyle: 'italic', color: '#444' }}>{info.summary}</p>
            </ExSection>
          )}
          {(r.workExperience?.length ?? 0) > 0 && (
            <ExSection title="Job Experiences" s={s}>
              {r.workExperience!.map((exp) => (
                <div key={exp.id} style={{ borderLeft: `2.5px solid ${s.sectionTitleColor}`, paddingLeft: 9, marginBottom: 10 }}>
                  <ExpBlock exp={exp} accentColor={s.sectionTitleColor} />
                </div>
              ))}
            </ExSection>
          )}
          {(r.projects?.length ?? 0) > 0 && (
            <ExSection title="Achievements" s={s}>
              {r.projects!.map((proj) => <ProjBlock key={proj.id} proj={proj} accentColor={s.sectionTitleColor} />)}
            </ExSection>
          )}
        </div>
        <div style={{ flex: 2, padding: '24px 22px', borderLeft: `1px solid ${s.divider}` }}>
          {(r.certifications?.length ?? 0) > 0 && (
            <ExSection title="Certification" s={s}>
              {r.certifications!.map((cert) => <CertBlock key={cert.id} cert={cert} />)}
            </ExSection>
          )}
          {(r.skills?.length ?? 0) > 0 && (
            <ExSection title="Core Expertise" s={s}>
              {r.skills!.map((sk) => (
                <div key={sk.id} style={{ marginBottom: 7 }}>
                  <div style={{ fontSize: '10px', color: '#555', marginBottom: 2 }}>{sk.name}</div>
                  <div style={{ height: 5, background: '#f0edf4', borderRadius: 3 }}>
                    <div style={{
                      height: 5,
                      borderRadius: 3,
                      background: s.sectionTitleColor,
                      width:
                        sk.level === 'Expert' ? '95%' :
                        sk.level === 'Advanced' ? '78%' :
                        sk.level === 'Intermediate' ? '58%' : '38%',
                    }} />
                  </div>
                </div>
              ))}
            </ExSection>
          )}
          {(r.education?.length ?? 0) > 0 && (
            <ExSection title="References" s={s}>
              {r.education!.map((edu) => <EduBlock key={edu.id} edu={edu} accentColor={s.sectionTitleColor} />)}
            </ExSection>
          )}
        </div>
      </div>
    </div>
  );
}

function ExSection({ title, s, children }: { title: string; s: TemplateDefinition['styles']; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ width: 4, height: 18, backgroundColor: s.sectionTitleColor, borderRadius: 2, flexShrink: 0 }} />
        <h2 style={{ fontSize: '10.5px', fontWeight: 700, color: s.sectionTitleColor, textTransform: 'uppercase', letterSpacing: '1.5px', margin: 0 }}>
          {title}
        </h2>
        <div style={{ flex: 1, height: 1, backgroundColor: s.divider }} />
      </div>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 4. CREATIVE  ·  bold orange header + dark sidebar
// ═══════════════════════════════════════════════════════════════════════════════
function CreativeLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const sidebarBg = s.sidebarBg ?? '#264653';
  const sidebarText = s.sidebarText ?? '#ffffff';
  const ff = '"Segoe UI", Arial, sans-serif';

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, display: 'flex', minHeight: '1123px' }}>
      {/* Sidebar mirrors card: dark panel + diamond + about/contact/awards */}
      <div style={{ width: '30%', backgroundColor: sidebarBg, color: sidebarText, padding: '30px 18px' }}>
        <div style={{ width: 52, height: 52, background: s.accentBorder, transform: 'rotate(45deg)', borderRadius: 5, margin: '0 auto 18px' }} />
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1 }}>{(info.firstName ?? '').toUpperCase()}</div>
          <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1 }}>{(info.lastName ?? '').toUpperCase()}</div>
          {r.targetJobTitle && (
            <div style={{ fontSize: 8, color: s.accentBorder, marginTop: 6, letterSpacing: 1.6, textTransform: 'uppercase' }}>
              {r.targetJobTitle}
            </div>
          )}
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '4px 0 10px' }} />
        <div style={{ fontSize: 9, fontWeight: 800, color: s.accentBorder, letterSpacing: 1.5, marginBottom: 7 }}>ABOUT</div>
        <p style={{ margin: 0, fontSize: '9px', lineHeight: 1.55, color: 'rgba(255,255,255,0.78)' }}>{info.summary}</p>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '10px 0 9px' }} />
        <div style={{ fontSize: 9, fontWeight: 800, color: s.accentBorder, letterSpacing: 1.5, marginBottom: 7 }}>CONTACT</div>
        {[info.email, info.phone, info.location, info.linkedin].filter(Boolean).map((c, i) => (
          <div key={i} style={{ display: 'flex', gap: 7, marginBottom: 6, alignItems: 'center' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 5, height: 5, background: s.accentBorder, borderRadius: '50%' }} />
            </div>
            <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.82)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c}</div>
          </div>
        ))}

        {(r.certifications?.length ?? 0) > 0 && (
          <>
            <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '10px 0 9px' }} />
            <div style={{ fontSize: 9, fontWeight: 800, color: s.accentBorder, letterSpacing: 1.5, marginBottom: 7 }}>AWARDS</div>
            {r.certifications!.slice(0, 3).map((cert) => (
              <div key={cert.id} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: '9px', fontWeight: 700, color: '#fff' }}>{cert.name}</div>
                <div style={{ fontSize: '8px', opacity: 0.7 }}>{cert.issuer}</div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '24px 24px', color: s.bodyText }}>
        {(r.workExperience?.length ?? 0) > 0 && (
          <CrSection title="Work Experience" accentColor={s.sectionTitleColor}>
            {r.workExperience!.map((exp) => <ExpBlock key={exp.id} exp={exp} accentColor={s.sectionTitleColor} />)}
          </CrSection>
        )}
        {(r.education?.length ?? 0) > 0 && (
          <CrSection title="Education" accentColor={s.sectionTitleColor}>
            {r.education!.map((edu) => <EduBlock key={edu.id} edu={edu} accentColor={s.sectionTitleColor} />)}
          </CrSection>
        )}
        {(r.skills?.length ?? 0) > 0 && (
          <CrSection title="Proficiency & Skills" accentColor={s.sectionTitleColor}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 10px' }}>
              {r.skills!.map((sk) => (
                <div key={sk.id} style={{ width: '48%' }}>
                  <div style={{ fontSize: '9px', color: '#666', marginBottom: 2 }}>{sk.name}</div>
                  <div style={{ height: 4.5, background: '#f0f0f0', borderRadius: 3 }}>
                    <div style={{
                      height: 4.5,
                      borderRadius: 3,
                      background: s.sectionTitleColor,
                      width:
                        sk.level === 'Expert' ? '95%' :
                        sk.level === 'Advanced' ? '78%' :
                        sk.level === 'Intermediate' ? '58%' : '38%',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </CrSection>
        )}
        {(r.projects?.length ?? 0) > 0 && (
          <CrSection title="Portfolio" accentColor={s.sectionTitleColor}>
            {r.projects!.map((proj) => <ProjBlock key={proj.id} proj={proj} accentColor={s.sectionTitleColor} />)}
          </CrSection>
        )}
      </div>
    </div>
  );
}

function CrSection({ title, accentColor, children }: { title: string; accentColor: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ display: 'block', width: 24, height: 3, backgroundColor: accentColor, borderRadius: 2 }} />
        <h2 style={{ fontSize: '10px', fontWeight: 700, color: accentColor, textTransform: 'uppercase', letterSpacing: '1.5px', margin: 0 }}>
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 5. MINIMALIST  ·  pure black & white, typographic
// ═══════════════════════════════════════════════════════════════════════════════
function MinimalistLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const ff = '"Helvetica Neue", Arial, sans-serif';
  const contacts = [info.email, info.phone, info.location, info.linkedin].filter(Boolean) as string[];

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, color: s.bodyText, padding: '38px 40px 34px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div>
          <h1 style={{ fontSize: s.nameFontSize, fontWeight: 900, color: '#111', margin: 0, letterSpacing: '-0.8px', lineHeight: 1.08 }}>
            {(info.firstName ?? '').toUpperCase()}
          </h1>
          <h1 style={{ fontSize: s.nameFontSize, fontWeight: 900, color: '#111', margin: 0, letterSpacing: '-0.8px', lineHeight: 1.08 }}>
            {(info.lastName ?? '').toUpperCase()}
          </h1>
          {r.targetJobTitle && (
            <div style={{ fontSize: '9px', color: '#777', marginTop: 5, letterSpacing: '1px', textTransform: 'uppercase' }}>{r.targetJobTitle}</div>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          {contacts.slice(0, 4).map((c, i) => (
            <div key={i} style={{ fontSize: '9px', color: '#666', marginBottom: 4 }}>{c}</div>
          ))}
        </div>
      </div>
      <div style={{ height: 2, background: '#111', marginBottom: 14 }} />

      {/* Two-column minimalist body */}
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 210 }}>
          <MnSection title="Expertise" s={s}>
            {(r.skills ?? []).slice(0, 6).map((sk) => (
              <div key={sk.id} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                <span style={{ width: 4, height: 4, background: '#111', borderRadius: '50%', flexShrink: 0 }} />
                <span style={{ fontSize: '10px', color: '#555' }}>{sk.name}</span>
              </div>
            ))}
          </MnSection>

          <MnSection title="Skills" s={s}>
            {(r.skills ?? []).slice(0, 6).map((sk) => (
              <div key={sk.id} style={{ marginBottom: 7 }}>
                <div style={{ fontSize: '10px', color: '#666', marginBottom: 2 }}>{sk.name}</div>
                <div style={{ display: 'flex', gap: 2.5 }}>
                  {[0, 1, 2, 3, 4].map((dot) => {
                    const filled =
                      (sk.level === 'Expert' && dot <= 4) ||
                      (sk.level === 'Advanced' && dot <= 3) ||
                      (sk.level === 'Intermediate' && dot <= 2) ||
                      (sk.level === 'Beginner' && dot <= 1);
                    return (
                      <span
                        key={dot}
                        style={{ width: 9, height: 9, borderRadius: '50%', background: filled ? '#222' : '#e5e5e5', display: 'inline-block' }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </MnSection>

          {(r.certifications?.length ?? 0) > 0 && (
            <MnSection title="References" s={s}>
              {r.certifications!.slice(0, 2).map((cert) => (
                <div key={cert.id} style={{ marginBottom: 9 }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: '#333' }}>{cert.name}</div>
                  <div style={{ fontSize: '9px', color: '#777' }}>{cert.issuer}</div>
                </div>
              ))}
            </MnSection>
          )}
        </div>

        <div style={{ flex: 1 }}>
          {info.summary && (
            <MnSection title="Summary" s={s}>
              <p style={{ margin: 0, lineHeight: 1.65 }}>{info.summary}</p>
            </MnSection>
          )}
          {(r.workExperience?.length ?? 0) > 0 && (
            <MnSection title="Work Experience" s={s}>
              {r.workExperience!.map((exp) => <ExpBlock key={exp.id} exp={exp} accentColor="#555" />)}
            </MnSection>
          )}
          {(r.education?.length ?? 0) > 0 && (
            <MnSection title="Education" s={s}>
              {r.education!.map((edu) => <EduBlock key={edu.id} edu={edu} accentColor="#555" />)}
            </MnSection>
          )}
          {(r.projects?.length ?? 0) > 0 && (
            <MnSection title="Projects" s={s}>
              {r.projects!.map((proj) => <ProjBlock key={proj.id} proj={proj} accentColor="#555" />)}
            </MnSection>
          )}
        </div>
      </div>
    </div>
  );
}

function MnSection({ title, s, children }: { title: string; s: TemplateDefinition['styles']; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: '9px', fontWeight: 700, color: '#111', textTransform: 'uppercase', letterSpacing: '2.5px', margin: '0 0 7px', paddingBottom: 3, borderBottom: '1px solid #ccc' }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 6. SWISS / CONTEMPORARY  ·  bold red accent lines
// ═══════════════════════════════════════════════════════════════════════════════
function SwissLayout({ r, t }: { r: Partial<IResume>; t: TemplateDefinition }) {
  const info: ResumePersonalInfo = r.personalInfo ?? {} as ResumePersonalInfo;
  const s = t.styles;
  const accent = s.accentBorder;
  const ff = '"Helvetica Neue", Arial, sans-serif';
  const contacts = [info.email, info.phone, info.location, info.linkedin].filter(Boolean) as string[];

  return (
    <div style={{ fontFamily: ff, fontSize: s.bodyFontSize, color: s.bodyText }}>
      <div style={{ height: 7, background: accent }} />

      <div style={{ padding: '20px 24px 16px', display: 'flex', gap: 16, alignItems: 'center', borderBottom: '1px solid #eee' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#c8c8c8', border: `3px solid ${accent}`, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: s.nameFontSize, fontWeight: 900, color: '#111', lineHeight: 1.08, letterSpacing: -1 }}>
            {(info.firstName ?? '').toUpperCase()}
          </div>
          <div style={{ fontSize: s.nameFontSize, fontWeight: 900, color: '#111', lineHeight: 1.08, letterSpacing: -1 }}>
            {(info.lastName ?? '').toUpperCase()}
          </div>
          {r.targetJobTitle && (
            <div style={{ fontSize: '8px', color: accent, letterSpacing: 2.5, marginTop: 6, textTransform: 'uppercase' }}>
              {r.targetJobTitle}
            </div>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          {contacts.slice(0, 3).map((c, i) => (
            <div key={i} style={{ fontSize: '9px', color: '#666', marginBottom: 4 }}>{c}</div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex' }}>
        <div style={{ flex: 3, padding: '18px 20px', borderRight: '1px solid #f2f2f2' }}>
          {info.summary && (
            <SwSection title="Profile" accent={accent}>
              <p style={{ margin: 0, lineHeight: 1.65 }}>{info.summary}</p>
            </SwSection>
          )}
          {(r.workExperience?.length ?? 0) > 0 && (
            <SwSection title="Work Experience" accent={accent}>
              {r.workExperience!.map((exp) => <ExpBlock key={exp.id} exp={exp} accentColor={accent} />)}
            </SwSection>
          )}
        </div>

        <div style={{ flex: 2, padding: '18px 18px' }}>
          {(r.projects?.length ?? 0) > 0 && (
            <SwSection title="Honors" accent={accent}>
              {r.projects!.map((proj) => (
                <div key={proj.id} style={{ display: 'flex', gap: 7, alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, flexShrink: 0 }} />
                  <div style={{ fontSize: '10px', color: '#555' }}>{proj.name}</div>
                </div>
              ))}
            </SwSection>
          )}
          {(r.skills?.length ?? 0) > 0 && (
            <SwSection title="Skills" accent={accent}>
              {r.skills!.map((sk) => (
                <div key={sk.id} style={{ marginBottom: 6 }}>
                  <div style={{ fontSize: '10px', color: '#666', marginBottom: 2 }}>{sk.name}</div>
                  <div style={{ height: 4.5, background: '#f0f0f0', borderRadius: 2 }}>
                    <div style={{
                      height: 4.5,
                      borderRadius: 2,
                      background: accent,
                      width:
                        sk.level === 'Expert' ? '95%' :
                        sk.level === 'Advanced' ? '78%' :
                        sk.level === 'Intermediate' ? '58%' : '38%',
                    }} />
                  </div>
                </div>
              ))}
            </SwSection>
          )}
          {(r.education?.length ?? 0) > 0 && (
            <SwSection title="Education" accent={accent}>
              {r.education!.map((edu) => <EduBlock key={edu.id} edu={edu} accentColor={accent} />)}
            </SwSection>
          )}
        </div>
      </div>
    </div>
  );
}

function SwSection({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ display: 'block', width: 18, height: 2, backgroundColor: accent }} />
        <h2 style={{ fontSize: '9px', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '2.5px', margin: 0 }}>
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Shared sub-blocks
// ═══════════════════════════════════════════════════════════════════════════════
function ExpBlock({ exp, accentColor }: { exp: WorkExperience; accentColor: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 4 }}>
        <div>
          <span style={{ fontWeight: 700, fontSize: '11px', color: '#111' }}>{exp.title}</span>
          <span style={{ color: accentColor, marginLeft: 6, fontSize: '10.5px' }}>· {exp.company}</span>
          {exp.location && <span style={{ color: '#888', marginLeft: 6, fontSize: '9.5px' }}>· {exp.location}</span>}
        </div>
        <span style={{ color: '#999', fontSize: '9.5px', whiteSpace: 'nowrap' }}>
          {exp.startDate} – {exp.current ? 'Present' : (exp.endDate ?? '')}
        </span>
      </div>
      <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', listStyleType: 'disc' }}>
        {exp.bullets.map((b, i) => (
          <li key={i} style={{ marginBottom: 2.5, lineHeight: 1.55, paddingLeft: 2 }}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function EduBlock({ edu, accentColor }: { edu: Education; accentColor: string }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 4 }}>
        <div>
          <span style={{ fontWeight: 700, fontSize: '11px' }}>{edu.degree} in {edu.field}</span>
          <span style={{ color: accentColor, marginLeft: 6, fontSize: '10.5px' }}>· {edu.institution}</span>
        </div>
        <span style={{ color: '#999', fontSize: '9.5px', whiteSpace: 'nowrap' }}>
          {edu.startDate} – {edu.endDate ?? 'Present'}
        </span>
      </div>
      {(edu.honors || edu.gpa) && (
        <div style={{ fontSize: '9.5px', color: '#777', marginTop: 1 }}>
          {edu.honors && <span>{edu.honors}</span>}
          {edu.gpa && <span style={{ marginLeft: edu.honors ? 10 : 0 }}>GPA: {edu.gpa}</span>}
        </div>
      )}
    </div>
  );
}

function ProjBlock({ proj, accentColor }: { proj: Project; accentColor: string }) {
  return (
    <div style={{ marginBottom: 9 }}>
      <span style={{ fontWeight: 700, fontSize: '11px' }}>{proj.name}</span>
      {proj.technologies.length > 0 && (
        <span style={{ color: accentColor, marginLeft: 8, fontSize: '9.5px' }}>({proj.technologies.join(', ')})</span>
      )}
      <p style={{ margin: '2px 0', lineHeight: 1.5, fontSize: '10.5px' }}>{proj.description}</p>
    </div>
  );
}

function CertBlock({ cert }: { cert: Certification }) {
  return (
    <div style={{ marginBottom: 5, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
      <span>
        <span style={{ fontWeight: 700, fontSize: '11px' }}>{cert.name}</span>
        <span style={{ color: '#777', marginLeft: 6, fontSize: '10.5px' }}>· {cert.issuer}</span>
      </span>
      {cert.date && <span style={{ color: '#999', fontSize: '9.5px' }}>{cert.date}</span>}
    </div>
  );
}


