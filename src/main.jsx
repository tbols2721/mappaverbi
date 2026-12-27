import { createRoot } from 'react-dom/client'
import { useEffect, useState, useRef, useCallback } from 'react'
import { loadBible, versions } from './scripture.js'
import { defaults, key, restore, dateKey } from './storage.js'
import { AppContext } from './ui.jsx'
import { Reader } from './Reader.jsx'
import { libraryPanels } from './Library.jsx'
import { journalPanels } from './Journal.jsx'
import { studyPanels } from './Study.jsx'
import { Rosary } from './Rosary.jsx'
import { Atlas } from './Atlas.jsx'
import { Apostles } from './Apostles.jsx'
import { profileHash, profilePath, profiles } from './people/index.js'
import './style.css'
import './sheets.css'

const panels={...libraryPanels,...journalPanels,...studyPanels,rosary:Rosary,atlas:Atlas,apostles:Apostles}
function fromHash(db) {
  const [id,lang] = location.hash.slice(1).split('/')
  return Object.hasOwn(versions,lang) && db.get(id)?.[lang] ? {id,lang} : null
}
function loadState(db) {
  try {
    const raw=localStorage.getItem(key)
    return raw ? restore(raw,db) : defaults
  } catch { return {...defaults, temporary:true} }
}

function App({db}) {
  const [s,set] = useState(()=>({...loadState(db),...fromHash(db)}))
  const [stack,setStack]=useState(()=>[profileHash(location.hash)].filter(Boolean))
  const [toast,tell]=useState('')
  const [speaking,playing]=useState(false)
  const speech=useRef(null)
  const {id,lang}=s
  const row=db.get(id)
  const panel=stack.at(-1)
  const Panel=panels[panel?.name]
  const update=useCallback(patch=>set(prev=>({...prev,...(typeof patch==='function'?patch(prev):patch)})),[])
  const back=()=>setStack(old=>old.slice(0,-1))
  const dismiss=()=>setStack([])
  const amend=patch=>setStack(old=>[...old.slice(0,-1),{...old.at(-1),...patch}])
  const profile=stack.findLast(item=>item.name==='apostles')
  const address=profile?profilePath(profile):'#'+id+'/'+lang
  const stop=useCallback(()=>{
    if (speech.current) {
      speech.current=null
      window.speechSynthesis?.cancel()
    }
    playing(false)
  },[])
  const open=useCallback((name,args={})=>{
    stop()
    setStack(prev=>[...prev,{name,...args}])
  },[stop])
  const go=useCallback((target,edition=lang)=>{
    if (!target?.[edition]) return
    stop()
    setStack([])
    update({id:target.id,lang:edition})
  },[lang,stop,update])

  useEffect(()=>{
    if (!toast) return
    const t=setTimeout(()=>tell(''),3200)
    return ()=>clearTimeout(t)
  },[toast])
  useEffect(()=>{
    if (s.temporary) return
    try {localStorage.setItem(key, JSON.stringify(s))}
    catch { update({temporary:true}) }
  },[s,update])
  useEffect(()=>{
    if (location.hash!==address) history.replaceState(null,'',address)
    document.title=profile?profiles.get(profile.person||'peter').name+' · Apostles and witnesses | Versevale':row.ref+' · '+lang.toUpperCase()+' | Versevale'
  },[address,row,lang,profile])
  useEffect(()=>{
    const timer=setTimeout(()=>{
      const today=dateKey()
      update(prev=>({
        history:[{id,lang},...prev.history.filter(x=>x.id!==id)].slice(0,120),
        days:prev.days.includes(today)?prev.days:[...prev.days,today]
      }))
    },1600)
    return ()=>clearTimeout(timer)
  },[id,lang,row,update])
  useEffect(()=>{
    const follow=()=>{
      const person=profileHash(location.hash)
      if(person){stop();setStack([person]);return}
      const link=fromHash(db)
      if(link)go(db.get(link.id),link.lang)
      else setStack([])
    }
    window.addEventListener('hashchange',follow)
    window.addEventListener('pagehide',stop)
    return ()=>{window.removeEventListener('hashchange',follow);window.removeEventListener('pagehide',stop)}
  },[db,go,stop])
  useEffect(()=>{
    if (panel) return
    function keydown(e) {
      if (e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return
      if (e.key==='/') {e.preventDefault();open('search')}
      if (e.key==='Escape') stop()
      if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
        if (e.target.closest('.verse') && e.target.scrollHeight>e.target.clientHeight) return
        e.preventDefault()
        go(db.step(row,lang,['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))
      }
    }
    window.addEventListener('keydown',keydown)
    return ()=>window.removeEventListener('keydown',keydown)
  },[db,panel,row,lang,open,go,stop])
  function listen(at=row) {
    if (speaking) return stop()
    if (!window.speechSynthesis) return tell('Speech is unavailable in this browser.')
    const speak=current=>{
      const utterance=new SpeechSynthesisUtterance(current[lang])
      const language=lang==='vul'?'la':'en'
      const voices=speechSynthesis.getVoices()
      const voice=voices.find(v=>v.localService && v.lang.toLowerCase().startsWith(language))
      if (!voice && (voices.length || language==='la')) {
        stop()
        tell('Install a local '+(language==='la'?'Latin':'English')+' voice to listen.')
        return
      }
      if (voice) utterance.voice=voice
      utterance.lang=voice?.lang || 'en-US'
      utterance.rate=s.rate
      speech.current=utterance
      playing(true)
      utterance.onend=()=>{
        if (speech.current!==utterance) return
        const next=s.continuous && db.step(current,lang,1)
        if (!next) {speech.current=null;playing(false);return}
        update({id:next.id})
        speak(next)
      }
      utterance.onerror=()=>{
        if (speech.current===utterance) {
          stop()
          tell('Voice unavailable. Check the speech voices on this device.')
        }
      }
      speechSynthesis.speak(utterance)
    }
    speak(at)
  }
  const app={s,db,row,lang,open,amend,stack,panel,dismiss,back,go,update,tell,listen,speaking}
  return <AppContext.Provider value={app}>
    <div className={'app '+s.theme} data-face={s.face}>
      <Reader/>
      {Panel && <Panel key={stack.length+panel.name} {...panel}/>}
      {(toast||s.temporary) && <div role="status" className="toast">{toast||'Temporary session · Export before leaving'}</div>}
    </div>
  </AppContext.Provider>
}

const root=createRoot(document.getElementById('root'))
loadBible().then(db=>{
  root.render(<App db={db}/>)
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(()=>{})
  }
}).catch(()=>root.render(<main className="error">
  <h1>Versevale</h1><p>Scripture could not load. Use a recent browser and reconnect for the first visit.</p>
  <button className="primary" onClick={()=>location.reload()}>Try again</button></main>))
