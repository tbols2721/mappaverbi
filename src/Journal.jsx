import { nativePlatform, shareAddress, copyText, canShare, shareText } from './mobile.js'
import { useState, useEffect, useRef } from 'react'
import { Bookmark, Check, Download, Share, Copy, BookMarked, CalendarDays, PenLine, RotateCcw, Settings, ScrollText, Brain } from 'lucide-react'
import { useApp, Sheet, Row, Source, Choice, Toggle } from './ui.jsx'
import { restore, download, dateKey } from './storage.js'
import { words } from './scripture.js'
import { interfaces } from './interface.js'
import { PrivacyInfo } from './PrivacyInfo.jsx'
import { WhatsNew } from './WhatsNew.jsx'
import './privacy-info.css'

function Note({start,edition}) {
  const {s,db,row,lang,back,update}=useApp()
  const v=start?db.get(start):row
  const old=s.notes[v.id], k=old?.lang||edition||lang
  const [text,edit]=useState(old?.text||''),[confirm,ask]=useState(false)
  function save(remove=false) {
    const notes={...s.notes}
    if(remove)delete notes[v.id]
    else notes[v.id]={text:text.trim(),at:Date.now(),lang:k}
    update({notes})
    back()
  }
  return <Sheet title={'Note · '+v.ref}>
    <p className="quote">{v[k]}</p>
    <textarea data-focus placeholder="What do you want to remember?" aria-label="Your note" value={text} onChange={e=>{ask(false);edit(e.target.value)}} maxLength={12000}/>
    <small>Saved in this browser. Closing without saving discards edits.</small>
    {confirm?<div className="bar">Delete this note?<button className="link" onClick={()=>ask(false)}>Cancel</button><button className="primary" onClick={()=>save(true)}>Confirm deletion</button></div>:
      <div className="bar"><button className="primary" disabled={!text.trim()} onClick={()=>save()}>Save note</button>
        {old&&<button className="link" onClick={()=>ask(true)}>Delete note</button>}</div>}
  </Sheet>
}
function Journal(){
  const {db,s,open,go}=useApp()
  const [tab,mode]=useState('saved'),[q,type]=useState('')
  const notes=Object.entries(s.notes).map(([id,v])=>({id,...v})).sort((a,b)=>b.at-a.at)
  const list=(tab==='notes'?notes:s[tab]).filter(x=>[db.get(x.id).ref,x.text,db.get(x.id)[x.lang]].join(' ').toLowerCase().includes(q.toLowerCase()))
  return <Sheet title="Journal">
    <div className="actions"><button className="pill" onClick={()=>open('paths')}><BookMarked/>Guided studies</button>
      <button className="pill" onClick={()=>open('plans')}><CalendarDays/>Reading plans</button>
      <button className="pill" disabled={!s.saved.length} onClick={()=>open('practice')}><Brain/>Practice</button>
      <button className="pill" onClick={()=>open('settings')}><Download/>Backup</button></div>
    <Choice label="Journal sections" value={tab} change={v=>{mode(v);type('')}} options={{saved:'Saved ('+s.saved.length+')',notes:'Notes ('+notes.length+')',history:'Recent'}}/>
    <input type="search" aria-label="Filter journal" placeholder="Find a reference, verse or note" value={q} onChange={e=>type(e.target.value)}/>
    {!list.length&&<p className="alert">{q?'No matches.':tab==='saved'?'Choose Save under a verse to keep it here and practice it from memory.':tab==='notes'?'Choose Note under a verse to record a thought.':'Recently read verses will appear here.'}</p>}
    {list.map(x=>{
      const v=db.get(x.id)
      return <div key={v.id}>
        <Row title={v.ref+' · '+x.lang.toUpperCase()} sub={x.text||v[x.lang]} icon={x.text?PenLine:BookMarked}
          onClick={()=>x.text?open('note',{start:v.id,edition:x.lang}):go(v,x.lang)}/>
        {x.text&&<div className="bar"><small>{new Date(x.at).toLocaleDateString()}</small><button className="link" onClick={()=>go(v,x.lang)}>Read verse</button></div>}
      </div>
    })}
  </Sheet>
}
function Practice(){
  const {s,db,update}=useApp()
  const [deck]=useState(()=>[...s.saved].sort((a,b)=>(s.practice[a.id]?.due||0)-(s.practice[b.id]?.due||0)))
  const [i,move]=useState(0),[stage,show]=useState('hidden'),[entry,write]=useState('')
  if(i>=deck.length)return <Sheet title="Practice complete"><p>You reviewed {deck.length} saved passages. The earliest review comes first next time.</p>
    <button className="primary" onClick={()=>move(0)}>Practice again</button></Sheet>
  const {id,lang}=deck[i],v=db.get(id), text=v[lang]
  const same=words(entry).join(' ')===words(text).join(' ')
  const previous=s.practice[id]
  function grade(good) {
    const level=good?Math.min((previous?.level||0)+1,6):0
    const due=Date.now()+[0,1,3,7,14,30,60][level]*86400000
    update({practice:{...s.practice,[id]:{level,due}}})
    show('hidden');write('');move(i+1)
  }
  return <Sheet title="Memory practice">
    <small>Verse {i+1} of {deck.length} · {previous?'Review '+new Date(previous.due).toLocaleDateString():'New'}</small>
    <h3>{v.ref} · {lang.toUpperCase()}</h3>
    <p>Say the passage from memory or type it below. The check ignores case and punctuation.</p>
    <textarea aria-label="Recall" placeholder="Type what you remember…" value={entry} onChange={e=>write(e.target.value)}/>
    {stage==='answer'?<>
      {entry&&<p className="alert">{same?'Every word matches.':'Compare your words with the passage.'}</p>}
      <p className="quote">{text}</p>
      <div className="actions"><button className="pill" onClick={()=>grade(false)}>Review soon</button>
      <button className="primary" onClick={()=>grade(true)}>Remembered</button></div></>:<>
      {stage==='hint'&&<p className="quote">{text.replace(/(\p{L})\p{L}+/gu,'$1…')}</p>}
      <div className="actions"><button className="pill" onClick={()=>show('hint')}>First letters</button>
        <button className="primary" onClick={()=>show('answer')}>Reveal verse</button></div></>}
  </Sheet>
}
function Appearance() {
  const {s,update,row,lang,interfaceMode,setInterfaceMode}=useApp()
  return <Sheet title="Reading appearance">
    <h3>Appearance palette</h3><Choice label="Interface" value={interfaceMode} change={setInterfaceMode} options={interfaces}/>
    <h3>Background</h3><Choice label="Background" value={s.theme} change={theme=>update({theme})} options={{valley:'Valley',paper:'Paper',night:'Night'}}/>
    <h3>Typeface</h3><Choice label="Typeface" value={s.face} change={face=>update({face})} options={{serif:'Garamond',sans:'Sans serif'}}/>
    <h3>Text size</h3><Choice label="Size" value={s.size} change={v=>update({size:+v})} options={{'0.85':'Small','1':'Regular','1.2':'Large','1.45':'Extra large'}}/>
    <h3>Book page animation</h3><Choice label="Book page animation" value={s.bookAnimation} change={bookAnimation=>update({bookAnimation})} options={{off:'Off',slide:'Slide / fade',turn:'Page turn'}}/>
    <p className="small">Applies only to Book page turns. Your device's reduced-motion preference always takes priority.</p>
    <p className="quote" style={{fontSize:26*s.size}}>{row[lang]}</p>
    <p className="small">Longer passages fit a smaller size or scroll within the reading area.</p>
    <button className="pill" onClick={()=>update({size:1,face:'serif',theme:'valley',bookAnimation:'off'})}><RotateCcw/>Reset appearance</button>
  </Sheet>
}
function SettingsPanel(){
  const {s,db,update,open,interfaceMode,setInterfaceMode}=useApp()
  const [pending,prepare]=useState(null),[msg,status]=useState(''),[offline,ready]=useState(nativePlatform)
  useEffect(()=>{
    if(!nativePlatform() && 'serviceWorker' in navigator)navigator.serviceWorker.ready.then(reg=>ready(!!reg.active))
  },[])
  async function read(e){
    const file=e.target.files?.[0]
    prepare(null);status('')
    if(!file)return
    e.target.value=''
    try{
      if (file.size>5000000)throw new Error()
      prepare(restore(await file.text(),db))
    } catch {status('Unable to open this backup. Check the file and try again.')}
  }
  async function backup(){
    const {temporary,...data}=s
    try {await download('mappaverbi-'+dateKey()+'.json',new Blob([JSON.stringify(data)],{type:'application/json'}))}
    catch {status('Could not export the backup. Try again.')}
  }
  return <Sheet title="Settings">
    <Row icon={CalendarDays} title="Today and reading plans" onClick={()=>open('today')}/>
    <Row icon={Settings} title="Reading appearance" onClick={()=>open('appearance')}/>
    <h3>Appearance palette</h3>
    <Choice label="Interface" value={interfaceMode} change={setInterfaceMode} options={interfaces}/>
    <h3>Listen</h3>
    <Choice label="Speech rate" options={{'0.75':'0.75×','1':'1×','1.25':'1.25×'}} value={s.rate} change={v=>update({rate:+v})}/>
    <Toggle checked={s.continuous} change={continuous=>update({continuous})}>Continue to the next verse</Toggle>
    <small>Listen uses the browser’s speech service. A compatible voice must be installed. Latin support varies by device.</small>
    <h3>Offline reading</h3>
    <p className="small">{nativePlatform()?'The library is built into this app and available offline.':(offline?'The offline library is ready.':'Offline library not yet confirmed. Stay connected for the first visit.')+' Use your browser’s Install or Add to Home Screen option where available.'}</p>
    <h3>Your data</h3>
    <p className="small">Your journal and settings are local to this device. Notes and exported backups are not encrypted by the app. Other users of this profile and pages on the same web origin may access them. Export before clearing browser data or moving to another device.</p>
    <PrivacyInfo/>
    <div className="actions"><button className="primary" onClick={backup}><Download/>Export backup</button>
      <label className="pill file">Import backup<input type="file" accept=".json,application/json" onChange={read}/></label></div>
    {pending&&<div className="alert">Replace the current journal, progress and settings with {pending.saved.length} saved verses and {Object.keys(pending.notes).length} notes?
      <div className="actions"><button className="pill" onClick={()=>prepare(null)}>Cancel</button><button className="primary" onClick={()=>{
        update({...pending,temporary:false});prepare(null);status('Backup restored.')
      }}>Replace data</button></div></div>}
    {msg&&<p role="status">{msg}</p>}
    <Row icon={ScrollText} title="What's new" sub="Version and recent updates" onClick={()=>open('whatsNew')}/>
    <h3>Using Mappa Verbi</h3><p className="small">Swipe left or up to advance. Swipe right or down to go back. You can also use the arrow keys. Press / to search and Escape to close. Select the sunrise to open Today.</p>
    <p className="small">A personal Bible reading, study and historical research companion. For Catholic liturgy, use the readings approved in your diocese.</p>
    <div className="sources"><Source href="./NOTICES.txt">Sources and licenses</Source><Source href="https://github.com/tbols2721/mappaverbi">GitHub</Source></div>
  </Sheet>
}

function SharePanel(){
  const {row,lang}=useApp()
  const canvas=useRef()
  const [msg,status]=useState(''),[shape,choose]=useState('square'),[ready,mark]=useState(false)
  const ref=row.ref+' · '+lang.toUpperCase()
  const message=row[lang]+' — '+ref
  const url=shareAddress('#'+row.id+'/'+lang)
  useEffect(()=>{
    let stale=false
    mark(false)
    const image=new Image()
    image.src='./portrait.webp'
    Promise.all([image.decode(),document.fonts.ready]).then(()=>{
      if(stale)return
      const el=canvas.current, width=1080, height=shape==='square'?1080:1920
      el.width=width;el.height=height
      const ctx=el.getContext('2d')
      ctx.drawImage(image,0,0,width,height)
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#122d24'
      let size=86,lines=[]
      for(;size>=24;size-=2) {
        ctx.font=size+'px Vale, Georgia, serif'
        lines=['']
        for(const word of row[lang].split(/\s+/)){
          const line=lines.at(-1), add=line?line+' '+word:word
          if(ctx.measureText(add).width>912)lines.push(word)
          else lines[lines.length-1]=add
        }
        if(lines.length*size*1.15<height*.41)break
      }
      const center=height*.232
      lines.forEach((line,i)=>ctx.fillText(line,540,center+(i-(lines.length-1)/2)*size*1.15,930))
      ctx.font='500 32px system-ui';ctx.fillText(ref,540,height*.488)
      ctx.fillStyle='#fff7df';ctx.font='44px Vale, Georgia, serif';ctx.fillText('Mappa Verbi',540,height*.94)
      mark(true)
    }).catch(()=>status('The image could not load. Copy the verse instead.'))
    return ()=>{stale=true}
  },[row,lang,ref,shape])
  async function copy(data){
    try{await copyText(data);status('Copied.')}
    catch{status('Select and copy the text below.')}
  }
  return <Sheet title="Share a verse">
    <Choice label="Image shape" options={{square:'Square',story:'Story'}} value={shape} change={choose}/>
    <canvas className="poster" ref={canvas} aria-label={message}/>
    <div className="actions">
      <button className="primary" disabled={!ready} onClick={()=>canvas.current.toBlob(async blob=>{
        if(blob) {try {await download('mappaverbi-'+row.id+'.png',blob)}catch{status('Image could not be exported.')}}
        else status('Image could not be created.')
      })}><Download/>Save PNG</button>
      <button className="pill" onClick={()=>copy(message)}><Copy/>Copy verse</button>
      <button className="pill" onClick={()=>copy(url)}>Copy link</button>
      {canShare()&&<button className="pill" onClick={async()=>{try{await shareText({title:ref,text:message,url})}catch(e){if(e.name!=='AbortError')status('Share unavailable. Use Copy link.')}}}><Share/>Share</button>}
    </div>
    <p className="small" role="status">{msg}</p>{msg.startsWith('Select')&&<textarea readOnly value={message+'\n'+url}/>}
  </Sheet>
}
export const journalPanels={note:Note,journal:Journal,appearance:Appearance,settings:SettingsPanel,whatsNew:WhatsNew,share:SharePanel,practice:Practice}
