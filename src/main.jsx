import { createRoot } from 'react-dom/client'
import { useEffect, useLayoutEffect, useState, useRef, useCallback } from 'react'
import { loadBible, versions } from './scripture.js'
import { defaults, key, restore, dateKey } from './storage.js'
import { nativePlatform, handleAndroidBack } from './mobile.js'
import { AppContext } from './ui.jsx'
import { capturePanelView,restorePanelView } from './panelView.js'
import { Paths } from './Paths.jsx'
import { Reader } from './Reader.jsx'
import { libraryPanels } from './Library.jsx'
import { journalPanels } from './Journal.jsx'
import { studyPanels } from './Study.jsx'
import { Rosary } from './Rosary.jsx'
import { Atlas } from './Atlas.jsx'
import { Apostles } from './Apostles.jsx'
import { Church } from './Church.jsx'
import { BibleStudy } from './BibleStudy.jsx'
import { StudyAlong } from './StudyAlong.jsx'
import { HistoricalEvidence } from './HistoricalEvidence.jsx'
import { inPage, addressFor } from './routes.js'
import './style.css'
import './sheets.css'
import './additions.css'
import './rosary.css'
import './study.css'
import './paths.css'
import './interface.css'
import { readInterface, writeInterface, validInterface, getNativeInterfaceStore } from './interface.js'

const panels={paths:Paths,studyAlong:StudyAlong,historicalEvidence:HistoricalEvidence,...libraryPanels,...journalPanels,...studyPanels,rosary:Rosary,atlas:Atlas,apostles:Apostles,church:Church,study:BibleStudy}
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

function App({db,nativeStore,initialInterface,isNative}) {
  const [s,set] = useState(()=>({...loadState(db),...fromHash(db)}))
  const [interfaceMode,chooseInterface]=useState(initialInterface)
  const viewSequence=useRef(0)
  const views=useRef(new Map())
  const panelId=useCallback(panel=>({...panel,_viewId:++viewSequence.current}),[])
  const [stack,setStack]=useState(()=>{const initial=inPage(db,location.hash);return initial?[panelId(initial)]:[]})
  const [toast,tell]=useState('')
  const setInterfaceMode=useCallback(value=>{
    const mode=validInterface(value)
    if(!isNative){
      chooseInterface(mode);writeInterface(mode);return
    }
    if(!nativeStore){tell('Could not save interface preference. Try again.');return}
    nativeStore.save(mode).then(saved=>{
      if(saved)chooseInterface(mode)
      else tell('Could not save interface preference. Try again.')
    })
  },[isNative,nativeStore])
  const [speaking,playing]=useState(false)
  const speech=useRef(null)
  const {id,lang}=s
  const row=db.get(id)
  const panel=stack.at(-1)
  const Panel=panels[panel?.name]
  const update=useCallback(patch=>set(prev=>({...prev,...(typeof patch==='function'?patch(prev):patch)})),[])
  const back=()=>{if(panel)views.current.delete(panel._viewId);setStack(old=>old.slice(0,-1))}
  const dismiss=()=>{views.current.clear();setStack([])}
  useLayoutEffect(()=>{
    if(!panel)return
    const saved=views.current.get(panel._viewId)
    if(saved){restorePanelView(document,saved);views.current.delete(panel._viewId)}
  },[panel?._viewId])
  const amend=patch=>setStack(old=>[...old.slice(0,-1),{...old.at(-1),...patch}])
  const address=addressFor(stack,id,lang)
  const stop=useCallback(()=>{
    if (speech.current) {
      speech.current=null
      window.speechSynthesis?.cancel()
    }
    playing(false)
  },[])
  const open=useCallback((name,args={})=>{
    stop()
    const panel=name==='passage'?{name:'study',verse:args.id,edition:'drc',linked:true}:{name,...args}
    // Snapshot the departing panel before React unmounts it.
    const previous=stack.at(-1)
    if(previous){const state=capturePanelView(document);if(state)views.current.set(previous._viewId,state)}
    setStack(prev=>[...prev,panelId(panel)])
  },[stop,stack,panelId])
  const go=useCallback((target,edition=lang)=>{
    if (!target?.[edition]) return
    stop()
    views.current.clear();setStack([])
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
    const title={learn:'Guided studies',church:'Fathers, popes and councils',study:'Bible study',apostles:'Apostles and witnesses',rosary:'Holy Rosary'}[address.slice(1).split('/')[0]]
    document.title=(title||row.ref+' · '+lang.toUpperCase())+' | Mappa Verbi'
  },[address,row,lang])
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
      const person=inPage(db,location.hash)
      if(person){stop();views.current.clear();setStack([panelId(person)]);return}
      const link=fromHash(db)
      if(link)go(db.get(link.id),link.lang)
      else {views.current.clear();setStack([])}
    }
    window.addEventListener('hashchange',follow)
    window.addEventListener('pagehide',stop)
    return ()=>{window.removeEventListener('hashchange',follow);window.removeEventListener('pagehide',stop)}
  },[db,go,stop,panelId])
  useEffect(()=>{
    const inlineStudy=panel?.name==='study'&&interfaceMode!=='classic'
    if (panel&&!inlineStudy) return
    function keydown(e) {
      if(interfaceMode!=='classic'&&(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='k'){e.preventDefault();open('search');return}
      if (e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return
      if(e.target instanceof Element && e.target.closest('input,textarea,select,[contenteditable=true]'))return
      if (e.key==='/') {e.preventDefault();open('search')}
      if (e.key==='Escape') {if(inlineStudy)back();else stop();return}
      if(inlineStudy)return // The study workspace owns its verse navigation.
      if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
        if (e.target.closest('.verse') && e.target.scrollHeight>e.target.clientHeight) return
        e.preventDefault()
        go(db.step(row,lang,['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))
      }
    }
    window.addEventListener('keydown',keydown)
    return ()=>window.removeEventListener('keydown',keydown)
  },[db,panel,row,lang,open,go,stop,interfaceMode])
  useEffect(()=>handleAndroidBack(back,!panel),[panel])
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
  const app={s,db,row,lang,open,amend,stack,panel,dismiss,back,go,update,tell,listen,speaking,interfaceMode,setInterfaceMode}
  return <AppContext.Provider value={app}>
    <div className={'app '+s.theme} data-face={s.face} data-interface={interfaceMode}>
      <Reader/>
      {Panel && <Panel key={panel._viewId} {...panel}/>}
      {(toast||s.temporary) && <div role="status" className="toast">{toast||'Temporary session · Export before leaving'}</div>}
    </div>
  </AppContext.Provider>
}

const root=createRoot(document.getElementById('root'))
const isNative=nativePlatform()
Promise.all([loadBible(),isNative?getNativeInterfaceStore().catch(()=>null):null]).then(async ([db,nativeStore])=>{
  const initialInterface=nativeStore?await nativeStore.read():readInterface()
  root.render(<App db={db} nativeStore={nativeStore} initialInterface={initialInterface} isNative={isNative}/>)
  if (import.meta.env.PROD && !nativePlatform() && 'serviceWorker' in navigator) {
    const versionAtLoad=navigator.serviceWorker.controller
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(!versionAtLoad||versionAtLoad===navigator.serviceWorker.controller)return
      const button=document.createElement('button')
      button.className='release-banner'
      button.textContent='New edition ready · Reload'
      button.onclick=()=>location.reload()
      document.body.append(button)
    })
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
      window.addEventListener('pageshow',()=>reg.update().catch(()=>{}))
    }).catch(()=>{})
  }
}).catch(()=>root.render(<main className="error">
  <h1>Mappa Verbi</h1><p>Scripture could not load. Use a recent browser and reconnect for the first visit.</p>
  <button className="primary" onClick={()=>location.reload()}>Try again</button></main>))
