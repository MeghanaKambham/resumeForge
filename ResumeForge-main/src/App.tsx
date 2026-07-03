import { useEffect, useMemo, useRef, useState } from 'react'
import TemplateGallery from './components/TemplateGallery'
import ResumeBuilder from './components/ResumeBuilder'
import ATSDashboard from './components/ATSDashboard'
import ThemeCustomizer from './components/ThemeCustomizer'
import { emptyResume, sampleResumes, withIds } from './data/resume'
import { analyzeResume } from './utils/ats'
import type { ResumeData, TemplateId, ThemeState } from './types'
import ToastProvider from './components/Toasts'
import ScrollTop from './components/ScrollTop'
import ConfirmDialog from './components/ConfirmDialog'

const DATA_KEY='resumeforge:resume', TEMPLATE_KEY='resumeforge:template', THEME_KEY='resumeforge:theme', JD_KEY='resumeforge:jd'
const read=<T,>(key:string,fallback:T):T=>{ try { const raw=localStorage.getItem(key); return raw?JSON.parse(raw):fallback } catch { return fallback } }
const accentContrast=(hex:string)=>{
  const value=hex.replace('#','')
  const rgb=[0,2,4].map(index=>parseInt(value.slice(index,index+2),16)/255)
  const linear=rgb.map(channel=>channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4)
  return .2126*linear[0]+.7152*linear[1]+.0722*linear[2]>.42?'#08111f':'#ffffff'
}

export default function App(){
  const [data,setData]=useState<ResumeData>(()=>withIds(read(DATA_KEY,read('rf:resume:draft',emptyResume))))
  const [template,setTemplate]=useState<TemplateId>(()=>read(TEMPLATE_KEY,'classic-ats'))
  const [theme,setTheme]=useState<ThemeState>(()=>read(THEME_KEY,{accent:'#7c5cff',fontSize:16,mode:'dark'}))
  const [jd,setJd]=useState(()=>read(JD_KEY,'')); const [showJd,setShowJd]=useState(false); const [hasRun,setHasRun]=useState(false)
  const [atsLoading,setAtsLoading]=useState(false)
  const [confirmOpen,setConfirmOpen]=useState(false)
  const [lastSaved,setLastSaved]=useState<string|undefined>(()=>read('resumeforge:lastSaved',undefined))
  const editorRef=useRef<HTMLDivElement>(null); const result=useMemo(()=>analyzeResume(data,jd),[data,jd])
  useEffect(()=>{localStorage.setItem(DATA_KEY,JSON.stringify(data));const ts=new Date().toISOString();localStorage.setItem('resumeforge:lastSaved',ts);setLastSaved(ts)},[data])
  useEffect(()=>localStorage.setItem(TEMPLATE_KEY,JSON.stringify(template)),[template])
  useEffect(()=>localStorage.setItem(JD_KEY,JSON.stringify(jd)),[jd])
  useEffect(()=>{localStorage.setItem(THEME_KEY,JSON.stringify(theme));document.documentElement.dataset.theme=theme.mode;document.documentElement.style.setProperty('--accent',theme.accent);document.documentElement.style.setProperty('--accent-contrast',accentContrast(theme.accent));document.documentElement.style.setProperty('--base-font-size',`${theme.fontSize}px`)},[theme])
  const selectTemplate=(id:TemplateId)=>{setTemplate(id);setTimeout(()=>editorRef.current?.scrollIntoView({behavior:'smooth'}),0)}
  const loadSample=()=>{const populated=JSON.stringify(data)!==JSON.stringify(emptyResume);if(populated&&!confirm('Replace your current resume with realistic sample data?'))return;setData(sampleResumes[template])}
  const runAts=()=>{setAtsLoading(true);setShowJd(true);setTimeout(()=>{setAtsLoading(false);setHasRun(true)},700)}
  const clearAll=()=>{setConfirmOpen(true)}
  const confirmClear=()=>{setConfirmOpen(false);setData(withIds(emptyResume));setHasRun(false)}

  return <ToastProvider>
    <div className="app">
      <header className="topbar"><div><div className="logo">Resume<span>Forge</span></div><p>Build a resume that reads beautifully—to people and parsers.</p></div><ThemeCustomizer value={theme} onChange={setTheme}/></header>
      <TemplateGallery selected={template} onSelect={selectTemplate}/>
      <main className="workspace" ref={editorRef}>
        <ResumeBuilder data={data} onChange={setData} template={template} onLoadSample={loadSample} onClearAll={clearAll} />
        <aside className="ats-column">
          <ATSDashboard result={result} visible={hasRun} loading={atsLoading} />
          <section className="glass-card action-card"><div><h3>Job description match</h3><p>Paste a target role to compare its keywords with your resume.</p></div>
            <div className="button-row"><button className="btn ghost" onClick={()=>setShowJd(v=>!v)}>Import JD</button><button className="btn" onClick={runAts}>Run ATS Check</button></div>
            {showJd&&<textarea className="jd-input" value={jd} onChange={e=>setJd(e.target.value)} placeholder="Paste the complete job description here…"/>}
          </section>
        </aside>
      </main>
      <footer>
        <div style={{textAlign:'center',width:'100%'}}>
          <strong>Developed by</strong>
          <div style={{fontWeight:700,marginTop:4}}>Kambham Meghana</div>
          <a href="mailto:kambhammeghana3@gmail.com">kambhammeghana3@gmail.com</a>
          <div style={{fontSize:13,color:'var(--muted)',marginTop:8}}>{lastSaved?`Last saved ${new Date(lastSaved).toLocaleString()}`:'Not saved yet'}</div>
        </div>
      </footer>
      <ScrollTop />
      <ConfirmDialog open={confirmOpen} title="Clear all data" message="This will delete all fields and cannot be undone. Are you sure?" onCancel={()=>setConfirmOpen(false)} onConfirm={confirmClear} />
    </div>
  </ToastProvider>
}
