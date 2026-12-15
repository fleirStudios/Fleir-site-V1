'use client'
import { useState } from 'react'
// Renseigner les IDs YouTube UNIQUEMENT après validation des liens et des droits.
const works = [
  {title:'Crise requin à La Réunion', author:'Documentaire · Arnaud', id:'', url:'https://www.youtube.com/@arnaudcdk'},
  {title:'Reportage pour TF1', author:'Reportage · Thomas', id:'', url:'https://ginkio.com/thomas-chollet-lunot'},
  {title:'Les volcans de La Réunion', author:'Documentaire · Arnaud', id:'', url:'https://www.youtube.com/@arnaudcdk'},
]
export function WorkGallery() {
 const [active,setActive]=useState<number|null>(null)
 return <section id="realisations" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
  <div className="mb-10"><p className="mb-4 text-sm uppercase tracking-[.25em] text-primary">Sélection</p><h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Notre regard en images.</h2><p className="mt-5 max-w-2xl text-muted-foreground">Avant Fleir, nous racontions déjà des histoires. Une sélection de travaux journalistiques et documentaires, distincts des productions Fleir.</p></div>
  <div className="grid gap-6 md:grid-cols-2">{works.map((w,i)=><article key={w.title} className={`overflow-hidden rounded-2xl bg-white shadow-sm ${i===0?'md:col-span-2':''}`}>
   <div className={`relative flex items-center justify-center bg-[#17191b] ${i===0?'aspect-video max-h-[520px]':'aspect-video'}`}>
    {active===i && w.id ? <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${w.id}?autoplay=1`} title={w.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/> : <div className="px-6 text-center text-white"><span className="mb-4 block text-3xl text-primary">▶</span><span className="text-xl font-medium">{w.title}</span><p className="mt-2 text-sm text-white/55">Vidéo à intégrer après validation du lien</p></div>}
   </div><div className="flex flex-wrap items-center justify-between gap-4 p-6"><div><h3 className="font-semibold">{w.title}</h3><p className="text-sm text-muted-foreground">{w.author}</p></div>{w.id?<button type="button" onClick={()=>setActive(i)} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white">Voir la vidéo ↗</button>:<a href={w.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-foreground/20 px-5 py-2 text-sm hover:border-primary">Voir le portfolio ↗</a>}</div>
  </article>)}</div>
 </section>
}
