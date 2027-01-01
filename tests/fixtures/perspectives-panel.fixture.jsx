import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {loadBible} from '../../src/scripture.js'
import PerspectivesPanel from '../../src/PerspectivesPanel.jsx'
import '../../src/style.css'
import '../../src/interface.css'
const corpus=await loadBible()
const errorDb={...corpus,get(){throw new Error('Synthetic fixture fault')}}
const driftDb={...corpus,parallel(row,from,to){return row.id==='Gen.1.27'&&to==='kjv'?corpus.get('Gen.1.28'):corpus.parallel(row,from,to)}}
const partialDb={...corpus,parallel(row,from,to){return row.id==='Gen.9.6'&&to==='kjv'?corpus.get('Gen.9.7'):corpus.parallel(row,from,to)}}
function Fixture(){
  const [open,setOpen]=useState(false),[verse,setVerse]=useState('Mark.2.23'),[edition,setEdition]=useState('drc'),[fixture,setFixture]=useState('normal'),[navigation,setNavigation]=useState(null)
  const db=fixture==='drift'?driftDb:fixture==='partial'?partialDb:fixture==='error'?errorDb:corpus
  const theme=new URLSearchParams(location.search).get('theme')??'classic'
  return <div className="app" data-interface={theme}><main style={{padding:'10px',maxWidth:1000,margin:'auto'}}>
    <div style={{display:'flex',flexWrap:'wrap',gap:'6px',alignItems:'center',marginBottom:'10px'}}>
    <label>Verse <select aria-label="Verse" value={verse} onChange={e=>{setVerse(e.target.value);setNavigation(null)}}>{['Mark.2.23','John.3.14','Gen.1.26','Exod.20.4','Exod.12.1','John.3.16','1Macc.1.1'].map(id=><option key={id}>{id}</option>)}</select></label>
    <label>Edition <select aria-label="Edition" value={edition} onChange={e=>setEdition(e.target.value)}>{['drc','vul','cpdv','kjv','web'].map(id=><option key={id}>{id}</option>)}</select></label>
    <label>Fixture <select aria-label="Fixture" value={fixture} onChange={e=>setFixture(e.target.value)}>{['normal','drift','partial','error'].map(id=><option key={id}>{id}</option>)}</select></label>
    <button onClick={()=>setOpen(!open)}>{open?'Close perspectives':'Open perspectives'}</button>
    {navigation&&<output aria-label="Navigation">{navigation.verseId+' '+navigation.edition}</output>}
    </div>
    {open&&<PerspectivesPanel key={fixture} db={db} verseId={verse} edition={edition} onNavigate={setNavigation}/>}
  </main></div>
}
createRoot(document.getElementById('root')).render(<Fixture/>)
