'use client'
import {useEffect,useState} from 'react'
export default function ThemeToggle(){const[d,setD]=useState(true);useEffect(()=>{const s=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',s==='dark');setD(s==='dark')},[]);const t=()=>{const n=d?'light':'dark';localStorage.setItem('theme',n);document.documentElement.classList.toggle('dark',n==='dark');setD(n==='dark')};return <button onClick={t} className="rounded-2xl border px-3 py-1 text-sm hover:bg-neutral-800">{d?'☽ Dark':'☀ Light'}</button>}
