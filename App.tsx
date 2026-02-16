
import React, { useState, useEffect } from 'react';
import { 
  Plus, Trash2, FileText, Layout, Sparkles, 
  Download, Search, CheckCircle2,
  Briefcase, GraduationCap, User, Wrench,
  Eye, Target, RotateCcw, Eraser, Check,
  Rocket, Github, ExternalLink, X, Terminal,
  Linkedin, Globe, Mail, Phone, MapPin, AlertCircle
} from 'lucide-react';
import { ResumeData, TemplateType, ATSResult } from './types';
import TemplateRenderer from './components/TemplateRenderer';
import { geminiService } from './services/geminiService';

const initialData: ResumeData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: []
};

const exampleData: ResumeData = {
  personalInfo: {
    fullName: 'D Mithun Sharma',
    jobTitle: 'Quality Analyst',
    email: 'im.mithunsharma@gmail.com',
    phone: '(474) 315-1107',
    location: 'Bengaluru, India',
    website: 'mithunsharma.dev',
    linkedin: 'linkedin.com/in/mithun',
    summary: 'Seasoned Quality Analyst with over 4 years of experience in manual testing of web, SaaS, and consumer-facing applications. Strong expertise in functional, regression, system, integration, smoke, and sanity testing cycles with a focus on end-user workflows and business requirements.'
  },
  experience: [
    {
      id: '1',
      company: 'TERRA',
      position: 'Quality Analyst',
      location: 'Bengaluru, India',
      startDate: '08/2024',
      endDate: '04/2025',
      current: false,
      description: '• Performed end-to-end manual testing for web and SaaS-based applications.\n• Validated business workflows, user roles, permissions, and data integrity.\n• Identified, logged, and tracked defects using Jira and Trello.'
    }
  ],
  education: [
    {
      id: '2',
      school: 'Bangalore University',
      degree: 'BSc (EMCs)',
      field: '',
      location: 'Bangalore',
      startDate: '2020',
      endDate: '2023'
    }
  ],
  skills: ['Functional Testing', 'Regression Testing', 'Sanity Testing', 'Postman', 'Jira', 'Trello', 'Selenium', 'Automation'],
  projects: [
    {
      id: 'p1',
      name: 'Automated Bug Tracker',
      description: 'Built a central dashboard for tracking cross-platform application bugs with real-time analytics.',
      link: 'github.com/mithun/tracker'
    }
  ]
};

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(initialData);
  const [template, setTemplate] = useState<TemplateType>('technical');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [rightColumnView, setRightColumnView] = useState<'preview' | 'ats'>('preview');
  const [jobDescription, setJobDescription] = useState('');
  const [atsResult, setAtsResult] = useState<ATSResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('smart-resume-data-v3');
    if (saved) {
      try { setData(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('smart-resume-data-v3', JSON.stringify(data));
  }, [data]);

  const handlePersonalInfo = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  };

  const clearAllData = () => {
    if (window.confirm('Clear all resume data? This cannot be undone.')) {
      setData(initialData);
      setAtsResult(null);
    }
  };

  // Fixed missing function: loadExample
  // This function populates the resume data with example information and resets ATS results.
  const loadExample = () => {
    setData(exampleData);
    setAtsResult(null);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(id);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const addExperience = () => setData(prev => ({ ...prev, experience: [...prev.experience, { id: crypto.randomUUID(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' }] }));
  const updateExperience = (id: string, field: string, value: any) => setData(prev => ({ ...prev, experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp) }));
  const removeExperience = (id: string) => setData(prev => ({ ...prev, experience: prev.experience.filter(exp => exp.id !== id) }));

  const addEducation = () => setData(prev => ({ ...prev, education: [...prev.education, { id: crypto.randomUUID(), school: '', degree: '', field: '', location: '', startDate: '', endDate: '' }] }));
  const updateEducation = (id: string, field: string, value: string) => setData(prev => ({ ...prev, education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu) }));
  const removeEducation = (id: string) => setData(prev => ({ ...prev, education: prev.education.filter(edu => edu.id !== id) }));

  const addProject = () => setData(prev => ({ ...prev, projects: [...prev.projects, { id: crypto.randomUUID(), name: '', description: '', link: '' }] }));
  const updateProject = (id: string, field: string, value: string) => setData(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p) }));
  const removeProject = (id: string) => setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));

  const addSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (skillInput.trim() && !data.skills.includes(skillInput.trim())) {
      setData(prev => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => setData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));

  const generateAIsummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const summary = await geminiService.generateSummary(data);
      setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, summary } }));
    } catch (e) {
      alert("AI summary failed. Please check your network or API quota.");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const optimizeExperience = async (id: string) => {
    const exp = data.experience.find(e => e.id === id);
    if (!exp || !exp.description) return;
    try {
      const optimized = await geminiService.optimizeExperienceBullet(exp.description);
      updateExperience(id, 'description', optimized);
    } catch (e) { console.error(e); }
  };

  const runATSCheck = async () => {
    if (!jobDescription) return;
    setIsAnalyzing(true);
    try {
      const result = await geminiService.analyzeATS(data, jobDescription);
      setAtsResult(result);
    } finally { setIsAnalyzing(false); }
  };

  const templates: { id: TemplateType; name: string; icon: any }[] = [
    { id: 'technical', name: 'Technical', icon: Terminal },
    { id: 'modern', name: 'Modern', icon: Layout },
    { id: 'classic', name: 'Classic', icon: FileText },
    { id: 'minimal', name: 'Minimal', icon: Eye },
  ];

  return (
    <div className="min-h-screen flex flex-col h-screen overflow-hidden text-slate-900">
      {/* Deployment Modal */}
      {showDeployModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">Launch to GitHub</h3>
                  <p className="text-sm text-slate-500 font-medium">Connect your project board & deploy</p>
                </div>
              </div>
              <button onClick={() => setShowDeployModal(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-black uppercase tracking-widest text-blue-600">1. Git Integration</h4>
                  <p className="text-sm text-slate-600">Run these commands in your local folder to push to <b>Smart-Resume-builder_v2</b>.</p>
                  <div className="bg-slate-900 text-blue-400 p-4 rounded-2xl font-mono text-[11px] relative group">
                    <button 
                      onClick={() => copyToClipboard(`git remote add origin https://github.com/Mithun0824/Smart-Resume-builder_v2.git\ngit add .\ngit commit -m "feat: launch AI builder"\ngit push -u origin main`, 'git')}
                      className="absolute right-3 top-3 p-1.5 bg-slate-800 rounded-md hover:bg-slate-700"
                    >
                      {copyStatus === 'git' ? <Check className="w-3 h-3 text-green-400" /> : <Terminal className="w-3 h-3" />}
                    </button>
                    <p className="text-slate-500"># Connect & Push</p>
                    <p>git remote add origin https://github.com/Mithun0824/Smart-Resume-builder_v2.git</p>
                    <p>git add .</p>
                    <p>git commit -m "Launch ready"</p>
                    <p>git push origin main</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-black uppercase tracking-widest text-blue-600">2. Live Deployment</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-sm text-slate-600 items-start">
                      <div className="mt-1"><CheckCircle2 className="w-4 h-4 text-green-500" /></div>
                      <span>Import repo at <b>Vercel.com</b></span>
                    </li>
                    <li className="flex gap-3 text-sm text-slate-600 items-start">
                      <div className="mt-1"><CheckCircle2 className="w-4 h-4 text-green-500" /></div>
                      <span>Add Env Variable: <code className="bg-slate-100 px-1 rounded font-bold">VITE_API_KEY</code></span>
                    </li>
                    <li className="flex gap-3 text-sm text-slate-600 items-start">
                      <div className="mt-1"><CheckCircle2 className="w-4 h-4 text-green-500" /></div>
                      <span>Click Deploy & Share!</span>
                    </li>
                  </ul>
                  <a href="https://github.com/Mithun0824/Smart-Resume-builder_v2" target="_blank" className="flex items-center justify-center gap-2 w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all">
                    <Github className="w-4 h-4" /> Go to Project Board
                  </a>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-6 rounded-[1.5rem] flex gap-4">
                <AlertCircle className="w-6 h-6 text-blue-600 shrink-0" />
                <div className="text-sm text-blue-900 font-medium">
                  <b>Pro Tip:</b> Ensure your <code>metadata.json</code> is included in the commit to maintain the professional branding on your GitHub project board.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b px-8 py-4 flex justify-between items-center z-50 no-print flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-100">
            <FileText className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight leading-none">SmartResume <span className="text-blue-600">AI</span></h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">v2.0 Production</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowDeployModal(true)}
            className="flex items-center gap-2.5 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-100 transition-all border border-blue-100"
          >
            <Rocket className="w-4 h-4" />
            Deploy Now
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2.5 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-black transition-all shadow-xl shadow-slate-200"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row bg-slate-50 overflow-hidden">
        {/* Editor (Left) */}
        <div className={`flex-1 overflow-y-auto p-4 md:p-8 no-print ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
          <div className="max-w-3xl mx-auto space-y-8 pb-32">
            
            {/* Quick Actions */}
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Resume Editor</h2>
                <p className="text-slate-500 font-medium">Complete your professional profile</p>
              </div>
              <div className="flex gap-2">
                <button onClick={loadExample} className="text-[10px] font-black bg-white border px-4 py-2 rounded-xl shadow-sm hover:bg-slate-50 uppercase tracking-wider">Load Demo</button>
                <button onClick={clearAllData} className="text-[10px] font-black bg-red-50 text-red-600 border border-red-100 px-4 py-2 rounded-xl shadow-sm hover:bg-red-100 uppercase tracking-wider">Reset</button>
              </div>
            </div>

            {/* Template Chooser */}
            <section className="bg-white rounded-[2rem] shadow-sm border p-8">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <Layout className="w-4 h-4" /> Select Layout Style
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all group ${template === t.id ? 'border-blue-600 bg-blue-50/50 shadow-inner' : 'border-slate-50 bg-slate-50/50 hover:border-slate-200'}`}
                  >
                    <div className={`p-2 rounded-lg transition-colors ${template === t.id ? 'bg-blue-600 text-white' : 'bg-white text-slate-400 group-hover:text-slate-600'}`}>
                      <t.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-wider">{t.name}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Personal Info */}
            <section className="bg-white rounded-[2rem] shadow-sm border p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black flex items-center gap-3"><User className="w-6 h-6 text-blue-600" /> Identity</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Full Name</label>
                  <input name="fullName" value={data.personalInfo.fullName} onChange={handlePersonalInfo} placeholder="Mithun Sharma" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none ring-2 ring-transparent focus:ring-blue-500/20 transition-all font-medium" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Current Title</label>
                  <input name="jobTitle" value={data.personalInfo.jobTitle} onChange={handlePersonalInfo} placeholder="Quality Analyst" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none ring-2 ring-transparent focus:ring-blue-500/20 transition-all font-medium" />
                </div>
                <div className="relative">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email</label>
                   <div className="absolute left-4 top-[42px] text-slate-400"><Mail className="w-4 h-4" /></div>
                   <input name="email" value={data.personalInfo.email} onChange={handlePersonalInfo} className="w-full bg-slate-50 border-none p-4 pl-10 rounded-2xl outline-none" placeholder="example@mail.com" />
                </div>
                <div className="relative">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone</label>
                   <div className="absolute left-4 top-[42px] text-slate-400"><Phone className="w-4 h-4" /></div>
                   <input name="phone" value={data.personalInfo.phone} onChange={handlePersonalInfo} className="w-full bg-slate-50 border-none p-4 pl-10 rounded-2xl outline-none" placeholder="+91 0000 000" />
                </div>
                <div className="relative">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">LinkedIn</label>
                   <div className="absolute left-4 top-[42px] text-slate-400"><Linkedin className="w-4 h-4" /></div>
                   <input name="linkedin" value={data.personalInfo.linkedin} onChange={handlePersonalInfo} className="w-full bg-slate-50 border-none p-4 pl-10 rounded-2xl outline-none" placeholder="linkedin.com/in/user" />
                </div>
                <div className="relative">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Location</label>
                   <div className="absolute left-4 top-[42px] text-slate-400"><MapPin className="w-4 h-4" /></div>
                   <input name="location" value={data.personalInfo.location} onChange={handlePersonalInfo} className="w-full bg-slate-50 border-none p-4 pl-10 rounded-2xl outline-none" placeholder="City, Country" />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Professional Summary</label>
                  <button onClick={generateAIsummary} disabled={isGeneratingSummary} className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg flex items-center gap-2 hover:bg-blue-100 transition-colors">
                    <Sparkles className="w-3 h-3" /> {isGeneratingSummary ? 'Writing...' : 'AI Rewrite'}
                  </button>
                </div>
                <textarea name="summary" value={data.personalInfo.summary} onChange={handlePersonalInfo} rows={4} className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none text-sm leading-relaxed font-medium" placeholder="Describe your career highlights..." />
              </div>
            </section>

            {/* Experience */}
            <section className="bg-white rounded-[2rem] shadow-sm border p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black flex items-center gap-3"><Briefcase className="w-6 h-6 text-blue-600" /> Work History</h3>
                <button onClick={addExperience} className="p-2.5 bg-slate-900 text-white rounded-xl hover:bg-black transition-all shadow-lg shadow-slate-200"><Plus className="w-5 h-5" /></button>
              </div>
              <div className="space-y-6">
                {data.experience.map(exp => (
                  <div key={exp.id} className="p-6 border border-slate-100 rounded-[1.5rem] relative group bg-slate-50/30">
                    <button onClick={() => removeExperience(exp.id)} className="absolute -right-3 -top-3 bg-white border p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all text-red-500 shadow-xl hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input placeholder="Organization" value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} className="bg-white border-none p-3 rounded-xl text-sm font-bold outline-none ring-1 ring-slate-100 focus:ring-blue-500" />
                      <input placeholder="Job Role" value={exp.position} onChange={e => updateExperience(exp.id, 'position', e.target.value)} className="bg-white border-none p-3 rounded-xl text-sm font-bold outline-none ring-1 ring-slate-100 focus:ring-blue-500" />
                      <textarea placeholder="Achievements & Responsibilities..." value={exp.description} onChange={e => updateExperience(exp.id, 'description', e.target.value)} className="col-span-1 md:col-span-2 bg-white border-none p-3 rounded-xl text-sm outline-none ring-1 ring-slate-100 focus:ring-blue-500" rows={4} />
                      <button onClick={() => optimizeExperience(exp.id)} className="col-span-1 md:col-span-2 text-[10px] font-black text-blue-600 flex items-center gap-2 hover:underline uppercase tracking-widest"><Sparkles className="w-3 h-3" /> Optimize Bullets with AI</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="bg-white rounded-[2rem] shadow-sm border p-8 space-y-6">
               <h3 className="text-xl font-black flex items-center gap-3"><Wrench className="w-6 h-6 text-blue-600" /> Core Skills</h3>
               <form onSubmit={addSkill} className="flex gap-3">
                 <input value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="e.g. React, Manual Testing, SQL" className="flex-1 bg-slate-50 border-none p-4 rounded-2xl outline-none font-medium" />
                 <button type="submit" className="bg-slate-900 text-white px-8 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200">Add</button>
               </form>
               <div className="flex flex-wrap gap-2">
                 {data.skills.map((s, i) => (
                   <span key={i} className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-black border border-blue-100 group">
                     {s}
                     <button onClick={() => removeSkill(s)} className="text-blue-300 hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                   </span>
                 ))}
               </div>
            </section>
          </div>
        </div>

        {/* Live Preview (Right) */}
        <div className={`flex-1 flex flex-col bg-slate-200 border-l relative overflow-hidden ${activeTab === 'editor' ? 'hidden lg:flex' : 'flex'}`}>
          <div className="bg-white/50 backdrop-blur-md border-b px-8 py-4 flex items-center justify-between no-print shrink-0">
            <div className="flex bg-slate-200/50 p-1.5 rounded-2xl">
              <button onClick={() => setRightColumnView('preview')} className={`flex items-center gap-2 px-6 py-2 text-xs font-black rounded-xl transition-all ${rightColumnView === 'preview' ? 'bg-white shadow-xl text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}>
                <Eye className="w-4 h-4" /> Live Preview
              </button>
              <button onClick={() => setRightColumnView('ats')} className={`flex items-center gap-2 px-6 py-2 text-xs font-black rounded-xl transition-all ${rightColumnView === 'ats' ? 'bg-white shadow-xl text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}>
                <Target className="w-4 h-4" /> ATS Match
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-12 flex justify-center items-start scroll-smooth">
            {rightColumnView === 'preview' ? (
              <div className="relative">
                {/* Print Safe Indicator */}
                <div className="absolute -left-16 top-0 bottom-0 w-8 flex flex-col items-center justify-center opacity-20 pointer-events-none no-print">
                   <div className="h-full border-l-2 border-dashed border-slate-900"></div>
                   <span className="text-[10px] font-black uppercase rotate-90 text-slate-900 py-10 tracking-[0.5em] whitespace-nowrap">Print Boundary</span>
                   <div className="h-full border-l-2 border-dashed border-slate-900"></div>
                </div>
                <TemplateRenderer data={data} template={template} />
              </div>
            ) : (
              <div className="max-w-xl w-full bg-white rounded-[2.5rem] border p-12 shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-600 rounded-2xl">
                    <Target className="text-white w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">ATS Alignment</h3>
                    <p className="text-slate-500 font-medium italic">Simulate hiring software</p>
                  </div>
                </div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Job Description</label>
                <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Paste the job description from LinkedIn/Indeed here..." rows={8} className="w-full bg-slate-50 border-none p-6 rounded-[1.5rem] text-sm mb-6 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" />
                <button onClick={runATSCheck} disabled={isAnalyzing || !jobDescription} className="w-full bg-blue-600 text-white py-5 rounded-[1.5rem] font-black text-lg hover:bg-blue-700 disabled:opacity-50 shadow-xl shadow-blue-100 flex items-center justify-center gap-3">
                  {isAnalyzing ? (
                    <><RotateCcw className="w-5 h-5 animate-spin" /> Analyzing Resume...</>
                  ) : (
                    'Check Compatibility'
                  )}
                </button>
                
                {atsResult && (
                  <div className="mt-12 space-y-8 animate-in fade-in duration-1000">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-black uppercase tracking-widest text-slate-400">Match Score</span>
                      <span className="text-5xl font-black text-blue-600 leading-none">{atsResult.score}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-1000 ease-out rounded-full" style={{ width: `${atsResult.score}%` }} />
                    </div>
                    
                    {atsResult.missingKeywords.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Keywords to Add:</h4>
                        <div className="flex flex-wrap gap-2">
                          {atsResult.missingKeywords.map((k, i) => (
                            <span key={i} className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-black border border-red-100">+{k}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">AI Suggestions:</h4>
                      <ul className="space-y-3">
                        {atsResult.suggestions.map((s, i) => (
                          <li key={i} className="flex gap-3 text-sm text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="mt-1"><CheckCircle2 className="w-4 h-4 text-blue-500" /></div>
                            <span className="font-medium">{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Navigation Switch (Mobile) */}
      <div className="lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 flex bg-slate-900/95 backdrop-blur-xl text-white p-2 rounded-[2rem] shadow-2xl z-[100] no-print">
        <button onClick={() => setActiveTab('editor')} className={`px-10 py-3 rounded-[1.5rem] text-sm font-black transition-all ${activeTab === 'editor' ? 'bg-blue-600 shadow-lg' : 'text-slate-400'}`}>Editor</button>
        <button onClick={() => setActiveTab('preview')} className={`px-10 py-3 rounded-[1.5rem] text-sm font-black transition-all ${activeTab === 'preview' ? 'bg-blue-600 shadow-lg' : 'text-slate-400'}`}>Preview</button>
      </div>
    </div>
  );
};

export default App;
