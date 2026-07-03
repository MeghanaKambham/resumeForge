import React from 'react'

export default function ConfirmDialog({open,title,message,onConfirm,onCancel}:{open:boolean;title:string;message:string;onConfirm:()=>void;onCancel:()=>void}){
  if(!open) return null
  return <div className="modal" role="dialog" aria-modal="true" aria-label={title}><div className="panel"><div className="modal-head"><h2>{title}</h2><button className="small-btn" onClick={onCancel}>Close</button></div><div style={{marginTop:12}}><p>{message}</p><div style={{marginTop:18,display:'flex',gap:8}}><button className="btn ghost" onClick={onCancel}>Cancel</button><button className="btn" onClick={onConfirm}>Confirm</button></div></div></div></div>
}
