import type { ATSResult } from '../types'
import { useEffect, useMemo, useState } from 'react'

function Ring({value}:{value:number}){
	const [anim,setAnim]=useState(0)
	useEffect(()=>{setAnim(value)},[value])
	const color = useMemo(()=> value>=85? 'linear-gradient(90deg,#2dd4bf,var(--accent))' : value>=70? 'linear-gradient(90deg,#4ade80,var(--accent))' : value>=50? 'linear-gradient(90deg,#facc15,var(--accent))' : 'linear-gradient(90deg,#fb7185,var(--accent))',[value])
	return <div className="score-ring" style={{background:`conic-gradient(${color} ${anim}%, var(--track) 0)`,transition:'background 700ms ease'}}><div>{anim}<small>/100</small></div></div>
}

export default function ATSDashboard({result,visible,loading}:{result:ATSResult;visible:boolean;loading?:boolean}){
	const statusLabel = visible? (result.score>=85?'Excellent':result.score>=70?'Good':result.score>=50?'Average':'Needs Improvement') : 'Ready'
	return <section className="glass-card ats-card"><div className="ats-top">{loading? <div style={{width:100,height:100,display:'grid',placeItems:'center'}}><div className="loader" aria-hidden style={{width:36,height:36,border:'4px solid var(--track)',borderTop:'4px solid var(--accent)',borderRadius:'50%',animation:'spin 1s linear infinite'}}/></div> : <Ring value={visible?result.score:0}/>}<div><span className="eyebrow">ATS readiness</span><h2>{visible?statusLabel:'Ready when you are'}</h2><p>{visible?'Local analysis—your resume never leaves this browser.':'Run the check after adding your details or a job description.'}</p></div></div>{visible&&<><div className="metrics"><div><span>Completeness</span><strong>{result.completeness}%</strong></div><progress value={result.completeness} max="100"/><div><span>Keyword match</span><strong>{result.keywordScore}%</strong></div><progress value={result.keywordScore} max="100"/></div>{result.matched.length>0&&<div className="keyword-block matched"><strong>Matched keywords</strong><div>{result.matched.map(k=><span key={k}>{k}</span>)}</div></div>}{result.missing.length>0&&<div className="keyword-block missing"><strong>Missing keywords</strong><div>{result.missing.map(k=><span key={k}>{k}</span>)}</div></div>}<div className="suggestions"><strong>Suggestions</strong>{result.suggestions.length?<ul>{result.suggestions.map((s,i)=><li key={i}>{s}</li>)}</ul>:<p>Your resume covers all core checks. Keep tailoring achievements to each role.</p>}</div></>}</section>
}
