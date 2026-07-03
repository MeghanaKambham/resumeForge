import React, {useEffect, useState} from 'react'

export default function ScrollTop(){
  const [visible,setVisible]=useState(false)
  useEffect(()=>{const onScroll=()=>setVisible(window.scrollY>300);window.addEventListener('scroll',onScroll);onScroll();return()=>window.removeEventListener('scroll',onScroll)},[])
  if(!visible) return null
  return <button aria-label="Scroll to top" className="small-btn" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} style={{position:'fixed',right:18,bottom:18,zIndex:999}}>↑ Top</button>
}
