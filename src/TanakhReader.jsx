import {useEffect,useLayoutEffect,useMemo,useRef,useState,useDeferredValue} from 'react'
import {Sheet,Source,useApp} from './ui.jsx'
import {firstTanakhId,tanakhGroups,tanakhBook,validTanakhId,nativeEdition} from './tanakhRoutes.js'
import {loadTanakh,tanakhParallel} from './tanakhData.js'
import {getTanakhStore,parseTanakhState} from './tanakhState.js'
import {tanakhNote,tanakhNoteCount} from './tanakhNotes.js'
import {download,dateKey} from './storage.js'
import './tanakh-reader.css'

function BookOptions(){return tanakhGroups.map(g=><optgroup key={g.name} label={g.name}>{g.books.flatMap(b=>b.components.map(code=><option key={code} value={code}>{b.components.length>1?`${b.name} · ${tanakhBook(code).name}`:b.name}</option>))}</optgroup>)}

export default function TanakhReader({tanakhEdition='jps1917',tanakhAnchor,tanakhInvalid=false}){
 const {db:legacyDb,s,amend,open,tanakhLeaveGuard}=useApp()
 const edition=nativeEdition(tanakhEdition)
 const [library,setLibrary]=useState(null),[loadError,setLoadError]=useState(false),[attempt,retry]=useState(0)
 const [journal,setJournal]=useState(null),[storageStatus,setStorageStatus]=useState('loading'),[message,notify]=useState(''),[busy,setBusy]=useState(false)
 const store=useRef(null),op=useRef(false),latest=useRef(null),initialized=useRef(false)
 const [draft,setDraft]=useState(''),[pendingImport,selectImport]=useState(null),[importReading,setImportReading]=useState(false)
 const importGeneration=useRef(0)
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[page,setPage]=useState(0),[searchOpen,setSearchOpen]=useState(false)
 const deferred=useDeferredValue(query)
 const matches=useMemo(()=>library?.search(deferred,filter,page*50)||{total:0,rows:[]},[library,deferred,filter,page])
 const row=library?.get(tanakhAnchor),note=row&&tanakhNote(row.id),edge=row&&tanakhParallel(row.id,'kjv',legacyDb)
 const chapter=row&&library.chapter(row.code,row.c),selected=useRef(null),studyPanel=useRef(null),notesPanel=useRef(null)
 const dirty=!!row&&draft!==(journal?.notes[row.id]||'')
 const dirtyRef=useRef(dirty);useLayoutEffect(()=>{dirtyRef.current=dirty},[dirty])
 useLayoutEffect(()=>()=>{importGeneration.current++},[])
 useEffect(()=>{let active=true;setLoadError(false);loadTanakh().then(data=>{if(active)setLibrary(data)},()=>{if(active)setLoadError(true)});return()=>{active=false}},[attempt])
 useEffect(()=>{let active=true;getTanakhStore().then(async service=>{store.current=service;const r=await service.read();if(!active)return;latest.current=r.state;setJournal(r.state);setStorageStatus(r.status)},()=>{if(active)setStorageStatus('blocked')});return()=>{active=false}},[])
 useEffect(()=>{
  if(!library||storageStatus==='loading'||initialized.current)return
  initialized.current=true
  if(!tanakhAnchor&&!tanakhInvalid)amend({tanakhAnchor:validTanakhId(latest.current?.position)?latest.current.position:firstTanakhId,tanakhInvalid:false})
 },[library,storageStatus,tanakhAnchor,tanakhInvalid])
 async function change(change){
  if(op.current||storageStatus!=='ready'||!store.current)return null
  op.current=true;setBusy(true)
  try{const next=await store.current.change(change);if(!next){setStorageStatus('blocked');notify('The journal could not be saved. Reopen it before making further changes. Existing data was not intentionally replaced.');return null}latest.current=next;setJournal(next);return next}
  finally{op.current=false;setBusy(false)}
 }
 // A native write is acknowledged only after exact read-back. A click during
 // that brief interval may still read another passage; the latest anchor is
 // saved after the current operation, never by changing the legacy journal.
 useEffect(()=>{if(row&&storageStatus==='ready'&&!busy&&!op.current&&latest.current?.position!==row.id)change({kind:'position',id:row.id})},[row?.id,storageStatus,busy])
 // Only a new anchor or completion of initial loading replaces the draft.
 // A failed save/status transition must not erase the user's typed text.
 const loading=storageStatus==='loading'
 useEffect(()=>{setDraft(latest.current?.notes[row?.id]||'')},[row?.id,loading])
 useLayoutEffect(()=>{
  if(!dirty)return
  const guard=()=>{notify('Unsaved Tanakh note retained. Export it, save it, or explicitly discard before leaving.');reveal(notesPanel);return true}
  tanakhLeaveGuard.current=guard
  const confirmUnload=event=>{event.preventDefault();event.returnValue=''}
  window.addEventListener('beforeunload',confirmUnload)
  return()=>{if(tanakhLeaveGuard.current===guard)tanakhLeaveGuard.current=null;window.removeEventListener('beforeunload',confirmUnload)}
 },[dirty,tanakhLeaveGuard])
 useLayoutEffect(()=>{selected.current?.scrollIntoView({block:'center',behavior:'instant'})},[row?.id])
 function navigate(id){
  if(!library?.get(id))return
  if(dirty){notify('Save or discard your note before selecting another passage.');return}
  setSearchOpen(false);notify('');amend({tanakhAnchor:id,tanakhInvalid:false})
 }
 function reveal(ref){const details=ref.current;if(!details)return;details.open=true;details.querySelector('summary')?.focus({preventScroll:true});details.scrollIntoView({block:'start',behavior:'instant'})}
 function chooseBook(code){const target=library?.chapter(code,1)?.[0];if(target)navigate(target.id)}
 async function saveNote(){if(!row)return;const result=await change({kind:'note',id:row.id,text:draft});if(result)notify('Tanakh note saved on this device.')}
 async function exportDraft(){if(!row||!dirty)return;try{await download('mappaverbi-tanakh-draft-'+row.id+'.txt',new Blob([draft],{type:'text/plain'}));notify('Unsaved draft exported. Save or explicitly discard it before leaving.')}catch{notify('Could not export the draft. You can still select and copy its text.')}}
 async function exportJournal(){if(!journal)return;try{await download('mappaverbi-tanakh-'+dateKey()+'.json',new Blob([JSON.stringify(journal)],{type:'application/json'}));notify('Tanakh backup exported separately.')}catch{notify('Could not export the Tanakh backup.')}}
 function cancelImport(){importGeneration.current++;selectImport(null);setImportReading(false)}
 async function importJournal(event){
  const file=event.target.files?.[0];event.target.value='';const generation=++importGeneration.current
  selectImport(null);setImportReading(false);if(!file||dirtyRef.current)return
  setImportReading(true)
  try{
   if(file.size>1024*1024)throw new Error()
   const incoming=parseTanakhState(await file.text())
   if(generation!==importGeneration.current)return
   if(dirtyRef.current){notify('Save or explicitly discard the unsaved note before importing.');return}
   selectImport({state:incoming,filename:file.name})
  }catch{if(generation===importGeneration.current)notify('This is not a valid JPS 1917 Tanakh backup.')}
  finally{if(generation===importGeneration.current)setImportReading(false)}
 }
 async function restoreJournal(){
  if(!pendingImport||dirtyRef.current||op.current){notify('Save or explicitly discard the unsaved note before replacing the journal.');return}
  const incoming=pendingImport.state;cancelImport()
  const result=await change({kind:'restore',state:incoming})
  if(result){setDraft(result.notes[result.position]||'');amend({tanakhAnchor:result.position,tanakhInvalid:false});notify('Tanakh backup restored. The other Bible editions were not changed.')}
 }
 const prev=row&&library.adjacentChapter(row.id,-1),next=row&&library.adjacentChapter(row.id,1)
 return <Sheet title="Jewish Bible · JPS 1917" wide>
  <section className="tanakh-reader" aria-label="Jewish Tanakh native reader" style={{'--tanakh-size':s.size}}>
   <p className="small">{edition?.label} · 24 traditional books, 39 named components · Native JPS numbering</p>
   {loadError?<div className="alert" role="alert">The verified Tanakh library could not be opened. <button className="pill" onClick={()=>retry(x=>x+1)}>Retry local library</button></div>:!library?<p role="status">Opening the local Jewish Bible…</p>:<>
    {tanakhInvalid&&<p className="alert" role="alert">That native Tanakh reference is not available. Choose a passage below. No other edition has been substituted.</p>}
    <div className="tanakh-selectors">
     <label>Book<select aria-label="Tanakh book" value={row?.code||''} onChange={e=>chooseBook(e.target.value)}><option value="" disabled>Choose a book</option><BookOptions/></select></label>
     <label>Chapter<select aria-label="Tanakh chapter" value={row?.c||''} disabled={!row} onChange={e=>navigate(library.chapter(row.code,+e.target.value)[0].id)}>{!row?<option value="">Choose book first</option>:tanakhBook(row.code).chapters.map((_,i)=><option key={i+1}>{i+1}</option>)}</select></label>
     <label>Verse<select aria-label="Tanakh verse" value={row?.n||''} disabled={!row} onChange={e=>navigate(chapter[+e.target.value-1].id)}>{!row?<option value="">Choose chapter first</option>:chapter.map(v=><option key={v.id}>{v.n}</option>)}</select></label>
    </div>
    <details open={searchOpen} onToggle={e=>setSearchOpen(e.currentTarget.open)} className="tanakh-disclosure"><summary>Search the Jewish Bible</summary><div className="tanakh-search">
     <label>Search words or phrase<input type="search" maxLength={120} value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>
     <label>Book<select aria-label="Search Tanakh book" value={filter} onChange={e=>{setFilter(e.target.value);setPage(0)}}><option value="all">All Tanakh books</option><BookOptions/></select></label>
     {deferred.trim()&&<><p role="status">{matches.total} matches in this edition</p><ul>{matches.rows.map(v=><li key={v.id}><button className="tanakh-result" onClick={()=>navigate(v.id)}><strong>{v.ref}</strong><span>{v.text.slice(0,180)}{v.text.length>180?'…':''}</span></button></li>)}</ul><div className="actions"><button className="pill" disabled={!page} onClick={()=>setPage(p=>p-1)}>Previous results</button><button className="pill" disabled={(page+1)*50>=matches.total} onClick={()=>setPage(p=>p+1)}>Next results</button></div></>}
    </div></details>
    {row&&<>
     <nav className="tanakh-navigation" aria-label="Tanakh chapter navigation"><button className="pill" disabled={!prev} onClick={()=>navigate(prev.id)}>Previous chapter</button><strong aria-live="polite">{row.ref}</strong><button className="pill" disabled={!next} onClick={()=>navigate(next.id)}>Next chapter</button></nav>
     <article className="tanakh-scripture" aria-label={row.book+' '+row.c+' · JPS 1917'}><h3>{row.book} {row.c}</h3>{chapter.map(v=><div className={'tanakh-line'+(v.id===row.id?' selected':'')} key={v.id} data-native-id={v.id}><button type="button" ref={v.id===row.id?selected:null} aria-current={v.id===row.id?'true':undefined} aria-label={'Select '+v.ref+' · JPS 1917'} onClick={()=>navigate(v.id)}>{v.n}</button><p>{v.text}{v.closingRepetition&&<span className="tanakh-repeat"><small>Closing reading repetition · not a separate numbered verse</small><span>{v.closingRepetition}</span></span>}</p>{v.id===row.id&&<div className="tanakh-selected-actions"><button className="pill" onClick={()=>reveal(studyPanel)}>Study selected verse</button><button className="pill" onClick={()=>reveal(notesPanel)}>My notes</button></div>}</div>)}</article>
     <details ref={studyPanel} className="tanakh-disclosure"><summary>Study this verse · JPS 1917</summary><h3>{row.ref}</h3>
      {note?<><h4>{note.title}</h4><p>{note.body}</p>{note.sources.map(source=><Source key={source.url} href={source.url}>{source.label}</Source>)}</>:<p>No reviewed Tanakh-specific note exists for this verse yet. The source text is available; no commentary is inferred from another edition.</p>}
      {edge?<><p className="small">Reviewed reference link: KJV {edge.label}. This opens the separate KJV study, not Jewish commentary.</p><button className="pill" onClick={()=>{if(tanakhLeaveGuard.current?.()!==true)open('study',{verse:edge.id,edition:edge.edition,linked:true})}}>Open KJV {edge.label}</button></>:<p className="small">No exact numbered cross-edition link is reviewed for this native verse.</p>}
     </details>
     <details ref={notesPanel} className="tanakh-disclosure"><summary>My Tanakh notes and bookmarks</summary>
      <p className="small">Local to this device and this edition. They are not encrypted by the app and are separate from your existing Bible journal. On native devices, a previous journal copy may retain a deleted note until overwritten; deletion is not secure erasure.</p>
      {storageStatus==='recovery'&&<div className="alert">One local journal copy could not be read. The last valid copy is displayed. Keep that copy to allow further saves.<button className="pill" onClick={()=>{if(store.current?.acknowledgeRecovery()){setStorageStatus('ready');notify('Recovered journal retained.')}}}>Keep recovered journal</button></div>}
      {storageStatus==='blocked'&&<p role="alert">The local Tanakh journal is unavailable. Existing records will not be intentionally overwritten. Reopen before making further changes.</p>}
      <button className="pill" disabled={storageStatus!=='ready'||busy} aria-pressed={!!journal?.saved.includes(row.id)} onClick={async()=>{if(await change({kind:'bookmark',id:row.id}))notify('Tanakh bookmark updated.')}}>{journal?.saved.includes(row.id)?'Remove bookmark':'Bookmark '+row.ref}</button>
      <label>Note for {row.ref} · JPS 1917<textarea maxLength={4000} readOnly={storageStatus!=='ready'||busy} value={draft} onChange={e=>setDraft(e.target.value)}/></label>
      {dirty&&<p className="small" role="status">Unsaved draft. Save, export or explicitly discard before changing passage or closing this reader.</p>}
      <div className="actions"><button className="primary" disabled={!dirty||busy||storageStatus!=='ready'} onClick={saveNote}>Save note</button><button className="pill" disabled={!dirty} onClick={exportDraft}>Export unsaved draft</button><button className="pill" disabled={!dirty||busy} onClick={()=>{setDraft(journal?.notes[row.id]||'');notify('Unsaved draft discarded.')}}>Discard draft</button></div>
      {journal?.saved.length>0&&<><h4>Saved passages</h4><ul>{journal.saved.map(id=><li key={id}><button className="pill" onClick={()=>navigate(id)}>{library.get(id)?.ref}</button></li>)}</ul></>}
      {journal&&<div className="actions"><button className="pill" onClick={exportJournal}>Export Tanakh backup</button><label className="pill file">Import Tanakh backup<input type="file" accept=".json,application/json" disabled={storageStatus!=='ready'||busy||dirty} onChange={importJournal}/></label></div>}
      {importReading&&<div className="alert" role="status">Opening selected Tanakh backup… <button className="pill" onClick={cancelImport}>Cancel</button></div>}
      {pendingImport&&<div className="alert"><p>Selected backup: <bdi>{pendingImport.filename}</bdi></p>Replace only the Tanakh journal with {pendingImport.state.saved.length} bookmarks and {Object.keys(pendingImport.state.notes).length} notes?<div className="actions"><button className="pill" onClick={cancelImport}>Cancel</button><button className="primary" disabled={busy||dirty||storageStatus!=='ready'} onClick={restoreJournal}>Replace Tanakh journal</button></div></div>}
     </details>
    </>}
    {message&&<p className="tanakh-message" role="status">{message}</p>}
   </>}
   <details className="tanakh-disclosure"><summary>Edition, sources and limits</summary><p>Jewish Publication Society of America, 1917. Public-domain historical English translation. This reader follows its native book group and reference system, with separate numbered components. Other Tanakh manuscript and print traditions may differ in order within the Prophets and Writings.</p><p>{tanakhNoteCount} selected sourced native notes are included. This is not complete rabbinic commentary or automatic alignment with the five other editions. Jewish commentary sources are named separately from the Scripture text.</p><Source href="https://jps.org/wp-content/uploads/2015/10/Tanakh1917.pdf">1917 edition title page and preface</Source><Source href="https://jps.org/wp-content/uploads/2015/04/JPSTanakh_CustomerGuide.pdf#page=12">JPS rights and edition guide</Source><Source href="https://www.sefaria.org/Genesis?tab=versions">Open Siddur / Sefaria version information</Source></details>
  </section>
 </Sheet>
}
