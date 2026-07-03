import React, {createContext, useContext, useEffect, useMemo, useState} from 'react'

type Toast = {id:string;message:string;variant?:'info'|'success'|'error'}
type ToastContextType = {push:(t:Omit<Toast,'id'>)=>void}

const ToastContext = createContext<ToastContextType|undefined>(undefined)

export function ToastProvider({children}:{children:React.ReactNode}){
  const [list,setList]=useState<Toast[]>([])
  const push = (t:Omit<Toast,'id'>)=>{ const id=String(Date.now())+Math.random().toString(36).slice(2); setList(s=>[...s,{id,...t}]); setTimeout(()=>setList(s=>s.filter(x=>x.id!==id)),3500) }
  const value = useMemo(()=>({push}),[])
  return <ToastContext.Provider value={value}>
    {children}
    <div aria-live="polite" style={{position:'fixed',right:18,top:18,zIndex:9999,display:'flex',flexDirection:'column',gap:10}}>
      {list.map(t=> <div key={t.id} role="status" style={{minWidth:180,background:t.variant==='error'? '#ffefef': t.variant==='success'?'#e9fbef':'#f4f7ff',color:'#032',padding:'10px 14px',borderRadius:10,boxShadow:'0 6px 18px rgba(2,7,18,.12)',border:'1px solid rgba(2,7,18,.06)'}}>{t.message}</div>)}
    </div>
  </ToastContext.Provider>
}

export function useToast(){ const ctx=useContext(ToastContext); if(!ctx)throw new Error('useToast must be used inside ToastProvider'); return ctx }

export default ToastProvider
