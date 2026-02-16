
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Terminal, Briefcase, GraduationCap } from 'lucide-react';
import { ResumeData, TemplateType } from '../types';

interface Props {
  data: ResumeData;
  template: TemplateType;
}

const TemplateRenderer: React.FC<Props> = ({ data, template }) => {
  const { personalInfo, experience, education, skills, projects } = data;

  const renderContent = () => {
    // MODERN TEMPLATE (High-end Sidebar Layout)
    if (template === 'modern') {
      return (
        <div className="flex flex-col md:flex-row min-h-full text-slate-800 font-sans bg-white overflow-hidden rounded-sm">
          {/* Main Body */}
          <div className="flex-[2] md:p-10 p-6">
            <header className="mb-10">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3 uppercase">
                {personalInfo.fullName || 'FULL NAME'}
              </h1>
              <p className="inline-block bg-blue-600 text-white text-xs font-black tracking-[0.3em] uppercase px-4 py-1.5 rounded-full">
                {personalInfo.jobTitle || 'PROFESSIONAL'}
              </p>
            </header>

            <section className="mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span> SUMMARY
              </h2>
              <p className="text-xs md:text-sm leading-relaxed text-slate-600 font-medium italic">
                {personalInfo.summary}
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span> EXPERIENCE
              </h2>
              <div className="space-y-8">
                {experience.map(exp => (
                  <div key={exp.id} className="experience-item relative pl-6 border-l-2 border-slate-100">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-blue-600"></div>
                    <div className="mb-2">
                      <h3 className="text-sm font-black text-slate-900 uppercase">{exp.position}</h3>
                      <p className="text-xs font-bold text-blue-600">{exp.company}</p>
                    </div>
                    <p className="text-[9px] font-bold text-slate-400 mb-3 uppercase tracking-wider">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate} | {exp.location}
                    </p>
                    <ul className="text-[11px] text-slate-600 space-y-2 leading-relaxed list-none font-medium">
                      {exp.description.split('\n').filter(l => l.trim()).map((line, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-blue-500 shrink-0">•</span>
                          <span>{line.trim().startsWith('•') ? line.trim().substring(1).trim() : line.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {projects.length > 0 && (
              <section className="mb-10">
                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-6 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-blue-600"></span> PROJECTS
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map(p => (
                    <div key={p.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <h4 className="text-xs font-black text-slate-900 uppercase mb-1">{p.name}</h4>
                      <p className="text-[10px] text-slate-500 font-medium mb-2">{p.description}</p>
                      {p.link && <p className="text-[9px] font-bold text-blue-600">{p.link}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex-1 bg-slate-900 p-8 md:p-10 text-white min-h-full">
            <section className="mb-12">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400 mb-8 pb-3 border-b border-white/10">CONTACT</h2>
              <div className="space-y-6">
                {personalInfo.email && (
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/10 rounded-lg"><Mail className="w-3 h-3" /></div>
                    <div><p className="text-[8px] font-bold text-white/40 uppercase">Email</p><p className="text-[10px] font-bold truncate">{personalInfo.email}</p></div>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/10 rounded-lg"><Phone className="w-3 h-3" /></div>
                    <div><p className="text-[8px] font-bold text-white/40 uppercase">Phone</p><p className="text-[10px] font-bold">{personalInfo.phone}</p></div>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/10 rounded-lg"><Linkedin className="w-3 h-3" /></div>
                    <div><p className="text-[8px] font-bold text-white/40 uppercase">LinkedIn</p><p className="text-[10px] font-bold">{personalInfo.linkedin}</p></div>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/10 rounded-lg"><MapPin className="w-3 h-3" /></div>
                    <div><p className="text-[8px] font-bold text-white/40 uppercase">Location</p><p className="text-[10px] font-bold">{personalInfo.location}</p></div>
                  </div>
                )}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400 mb-6 pb-3 border-b border-white/10">EXPERT SKILLS</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <span key={i} className="bg-white/10 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-wider uppercase">
                    {s}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400 mb-6 pb-3 border-b border-white/10">EDUCATION</h2>
              <div className="space-y-6">
                {education.map(edu => (
                  <div key={edu.id}>
                    <p className="text-[10px] font-black uppercase leading-tight">{edu.degree}</p>
                    <p className="text-[9px] font-bold text-white/60 mt-1">{edu.school}</p>
                    <p className="text-[8px] font-black text-blue-400 mt-2 tracking-widest uppercase">{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      );
    }

    // TECHNICAL TEMPLATE (Left-aligned, Professional Grid)
    if (template === 'technical') {
      return (
        <div className="text-black font-sans leading-tight bg-white">
          <header className="mb-8 border-b-4 border-slate-900 pb-6">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 text-slate-900">
              {personalInfo.fullName || 'YOUR NAME'}
            </h1>
            <p className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-4">
              {personalInfo.jobTitle || 'QUALITY ANALYST'}
            </p>
            <div className="text-[10px] md:text-[11px] flex flex-wrap gap-x-6 gap-y-2 text-slate-600 font-bold uppercase">
              {personalInfo.email && <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> {personalInfo.email}</span>}
              {personalInfo.phone && <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> {personalInfo.phone}</span>}
              {personalInfo.linkedin && <span className="flex items-center gap-1.5"><Linkedin className="w-3 h-3" /> {personalInfo.linkedin}</span>}
              {personalInfo.location && <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {personalInfo.location}</span>}
            </div>
          </header>

          <section className="mb-8">
            <h2 className="text-[11px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-3 pb-1 border-b-2 border-slate-100">Summary</h2>
            <p className="text-[10px] md:text-[11px] text-slate-700 leading-relaxed font-medium">
              {personalInfo.summary}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-[11px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-4 pb-1 border-b-2 border-slate-100">Core Experience</h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id} className="experience-item">
                  <div className="flex justify-between items-baseline font-black text-slate-900 text-[11px] md:text-xs mb-1">
                    <span className="uppercase">{exp.position} // {exp.company}</span>
                    <span className="text-slate-400 font-bold tracking-widest">{exp.startDate} – {exp.current ? 'PRESENT' : exp.endDate}</span>
                  </div>
                  <ul className="list-disc ml-5 text-[10px] md:text-[11px] text-slate-700 space-y-1.5 font-medium leading-relaxed">
                    {exp.description.split('\n').filter(l => l.trim()).map((l, i) => <li key={i}>{l.replace('•', '').trim()}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h2 className="text-[11px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-4 pb-1 border-b-2 border-slate-100">Expertise</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="bg-slate-900 text-white px-3 py-1 rounded text-[9px] font-black uppercase tracking-wider">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-[11px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-4 pb-1 border-b-2 border-slate-100">Education</h2>
              {education.map(e => (
                <div key={e.id} className="mb-4">
                  <p className="font-black text-[10px] md:text-[11px] text-slate-900 uppercase">{e.degree}</p>
                  <p className="text-[10px] font-bold text-slate-500 mt-0.5">{e.school}</p>
                  <p className="text-[9px] font-black text-blue-600 mt-1 uppercase tracking-widest">{e.startDate} - {e.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Default Fallback
    return (
      <div className="p-10 bg-white">
        <h1 className="text-2xl font-black">{personalInfo.fullName}</h1>
        <p className="text-blue-600 font-bold">{personalInfo.jobTitle}</p>
        <p className="mt-4 text-sm text-slate-600">{personalInfo.summary}</p>
      </div>
    );
  };

  return (
    <div className="resume-page transition-all duration-300">
      {renderContent()}
    </div>
  );
};

export default TemplateRenderer;
