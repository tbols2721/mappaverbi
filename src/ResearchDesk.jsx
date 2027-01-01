import MeaningEntry from './MeaningEntry.jsx'
import VerseMeaningEntry from './VerseMeaningEntry.jsx'
import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {BookOpen,ChevronLeft,ChevronRight,Search,MapPin,NotebookPen,Pin,Link2,Plus,X,Download,RotateCcw} from 'lucide-react'
import {AppContext,useApp} from './ui.jsx'
import {BibleStudy} from './BibleStudy.jsx'
import {AnnotatedVerse} from './AnnotatedVerse.jsx'
import {versions} from './scripture.js'
import {download} from './storage.js'
import {addResearchPane,initialResearch,paneTypes,readResearch,reference,removeResearchPane,resizeResearchPair,updateResearchPane,writeResearch} from './researchLayout.js'
import './research.css'

import {citationUrl,literalNote,sourceCitation} from './researchExport.js'
function actualRef(db,pane,anchor){
 const ref=pane.follow?anchor:pane.anchor||anchor
 const edition=pane.edition||ref.edition
 if(edition===ref.edition)return {ref,approx:false}
 const parallel=db.parallel(db.get(ref.id),ref.edition,edition)
 return {ref:parallel?.[edition]?{id:parallel.id,edition}:null,approx:true,source:ref}
}
function ReaderPane({pane,ref,choose,app}){
 const {db}=app
 const selectedRef=useRef(null)
 useLayoutEffect(()=>{const el=selectedRef.current,scroller=el?.closest('.research-scroll');if(el&&scroller){const a=el.getBoundingClientRect(),b=scroller.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)scroller.scrollTop+=a.top-b.top-scroller.clientHeight*.25}},[ref?.id,ref?.edition,app.s.size])
 if(!ref)return <p role="status">No suggested parallel in this edition. Pin this pane and choose a reference directly.</p>
 const row=db.get(ref.id),chapter=db.chapters[row.ci],lines=chapter.rows.filter(v=>v[ref.edition])
 function step(d){
  let i=row.ci+d
  while(db.chapters[i]&&!db.chapters[i].rows.some(v=>v[ref.edition]))i+=d
  return db.chapters[i]?.rows.find(v=>v[ref.edition])
 }
 const prev=step(-1),next=step(1)
 return <><div className="research-chapterbar"><button className="icon" aria-label="Previous chapter" disabled={!prev} onClick={()=>choose({id:prev.id,edition:ref.edition})}><ChevronLeft/></button><h3>{chapter.label}</h3><button className="icon" aria-label="Next chapter" disabled={!next} onClick={()=>choose({id:next.id,edition:ref.edition})}><ChevronRight/></button></div>
 <ol className="research-verses" aria-label={chapter.label+' in '+ref.edition.toUpperCase()}>{lines.map(v=><li key={v.id} ref={v.id===row.id?selectedRef:null} className={v.id===row.id?'selected':''}><button aria-label={'Select '+v.ref} aria-current={v.id===row.id?'true':undefined} onClick={()=>choose({id:v.id,edition:ref.edition})}>{v.n}</button><span lang={ref.edition==='vul'?'la':'en'}><AnnotatedVerse verseId={v.id} edition={ref.edition} text={v[ref.edition]} enabled={Math.abs(v.n-row.n)<=3}/></span></li>)}</ol>
 <p className="small">Names and places in the selected and nearby verses are interactive when verified. Text: {versions[ref.edition]}. See edition and numbering information in Bible settings.</p></>
}
function SearchPane({ref,choose,app}){
 const {db}=app
 const [query,set]=useState('')
 const [edition,setEdition]=useState(ref?.edition||'drc')
 const found=useMemo(()=>{const q=query.trim();if(!q)return [];const hit=db.lookup(q);return hit?(hit[edition]?[hit]:[]):db.search(q,edition,'all',false).slice(0,50)},[db,query,edition])
 return <><label className="research-label">Search Scripture<input type="search" value={query} maxLength={160} onChange={e=>set(e.target.value)} placeholder="Reference or text"/></label><label className="research-label">Search edition<select value={edition} onChange={e=>setEdition(e.target.value)}>{Object.keys(versions).map(k=><option key={k} value={k}>{k.toUpperCase()}</option>)}</select></label>
 {query.trim()&&<p className="small" role="status">{found.length}{found.length===50?'+':''} results displayed</p>}
 {found.map(v=><button key={v.id} className="flow-result" onClick={()=>choose({id:v.id,edition})}><span><strong>{v.ref} · {edition.toUpperCase()}</strong><small>{v[edition]}</small></span><ChevronRight size={16}/></button>)}
 <p className="small">Local exact reference or text search. No remote request.</p></>
}
function NotesPane({ref,app}){
 const {s,db,open}=app
 if(!ref)return null
 const note=s.notes[ref.id]
 return <><h3>{db.get(ref.id).ref}</h3><p className="small">Personal notes saved on this device, separate from source text.</p>{note?<p className="research-note">{note.text}</p>:<p>No note for this verse yet.</p>}
 <button className="pill" onClick={()=>open('note',{start:ref.id,edition:ref.edition})}><NotebookPen size={16}/>{note?'Edit note':'Write note'}</button><button className="pill" onClick={()=>open('journal')}>All Journal notes</button></>
}
function ReferenceControl({pane,result,choose,update,app}){
 const {db}=app
 const [query,set]=useState('')
 const current=result.ref,edition=pane.edition||current?.edition||result.source?.edition||'drc'
 const hit=query.trim()?db.lookup(query.trim()):null
 const valid=hit&&hit[edition]
 return <div className="research-reference">
 <label className="research-label">Edition<select value={edition} onChange={e=>update({edition:e.target.value})}>{Object.keys(versions).map(k=><option key={k} value={k}>{k.toUpperCase()}</option>)}</select></label>
 <label className="research-label">Go to reference<input aria-label={'Reference for pane '+pane.id} value={query} maxLength={100} onChange={e=>set(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&valid){choose({id:hit.id,edition});set('')}}} placeholder={current?db.get(current.id).ref:'Book chapter:verse'}/></label><button className="pill" disabled={!valid} onClick={()=>{choose({id:hit.id,edition});set('')}}>Go</button>
 {query.trim()&&hit&&!valid&&<small role="status">Unavailable in {edition.toUpperCase()}.</small>}
 {result.approx&&<small role="status">{current?'Suggested parallel; verify wording and verse numbering.':'No parallel is available in this edition.'}</small>}
 </div>
}
function ResearchPane({pane,anchor,patch,navigate,remove,app,otherEvidence=[]}){
 const result=actualRef(app.db,pane,anchor),ref=result.ref
 const [showReference,setShowReference]=useState(false)
 const choose=next=>{
   if(!reference(app.db,next.id,next.edition))return
   if(pane.follow){patch({edition:next.edition});navigate(next)}
   else patch({anchor:next,edition:next.edition})
 }
 function switchFollow(){
   if(pane.follow)patch({follow:false,anchor:ref||anchor,edition:pane.edition||ref?.edition||anchor.edition})
   else patch({follow:true,anchor:undefined,edition:pane.type==='compare'?pane.edition:undefined})
 }
 const localized=ref?{...app,row:app.db.get(ref.id),lang:ref.edition,panel:{name:'study',verse:ref.id,edition:ref.edition,from:ref.from,to:ref.to,view:pane.view||'texts',studyDisclosures:pane.studyDisclosures,meaningSelection:pane.meaningSelection},
   amend:value=>{const next=reference(app.db,value.verse||ref.id,value.edition||ref.edition);if(next&&(next.id!==ref.id||next.edition!==ref.edition))choose({...next,from:value.from,to:value.to});patch({view:value.view??pane.view,studyDisclosures:value.studyDisclosures??pane.studyDisclosures,meaningSelection:Object.hasOwn(value,'meaningSelection')?value.meaningSelection:pane.meaningSelection})},
   open:(name,args={})=>{if(name==='study'&&!args.overlay&&args.verse&&reference(app.db,args.verse,args.edition||ref.edition)){choose({id:args.verse,edition:args.edition||ref.edition,from:args.from,to:args.to});patch({view:args.view||'texts'});return}app.open(name,args)}
 }:app
 return <section className="research-pane" aria-label={paneTypes[pane.type]+' pane '+pane.id} data-pane-id={pane.id}>
 <header className="research-pane-head"><div><h2>{paneTypes[pane.type]}</h2><small>{ref?app.db.get(ref.id).ref+' · '+ref.edition.toUpperCase():'No parallel available'}</small></div>
 <button className="pill" aria-pressed={pane.follow} onClick={switchFollow}>{pane.follow?<Link2 size={14}/>:<Pin size={14}/>} {pane.follow?'Following':'Pinned'}</button>
 <button className="icon" aria-label={'Choose reference for pane '+pane.id} onClick={()=>setShowReference(!showReference)} aria-expanded={showReference}><BookOpen size={17}/></button>
 {remove&&<button className="icon" aria-label={'Close pane '+pane.id} onClick={remove}><X size={17}/></button>}</header>
 {showReference&&<ReferenceControl pane={pane} result={result} choose={choose} update={patch} app={app}/>}
 {result.approx&&<div className="research-parallel-warning">Suggested edition alignment · verify numbering.</div>}
 <div className="research-scroll" tabIndex={0} aria-label={'Content for pane '+pane.id}>
 {pane.type==='bible'||pane.type==='compare'?<ReaderPane pane={pane} ref={ref} choose={choose} app={app}/>:pane.type==='resource'&&ref?<AppContext.Provider value={localized}><BibleStudy key={ref.id+'-'+ref.edition} verse={ref.id} edition={ref.edition} from={ref.from} to={ref.to} view={pane.view||'texts'} meaningAllowed={!result.approx&&!otherEvidence.some(e=>e.id===ref.id&&e.edition===ref.edition)} embedded/></AppContext.Provider>:pane.type==='evidence'&&ref?<>{result.approx?<p role="status">Choose an exact reference in the selected edition to open an evidence trail. Suggested parallels are not evidence mappings.</p>:<><VerseMeaningEntry db={app.db} verse={ref.id} edition={ref.edition} research/><MeaningEntry db={app.db} verse={ref.id} edition={ref.edition} research scale={app.s.size} selection={pane.meaningSelection} onChange={meaningSelection=>patch({meaningSelection})} onPassage={args=>app.open('study',{...args,overlay:true})}/></>}</>:pane.type==='search'?<SearchPane ref={ref} choose={choose} app={app}/>:pane.type==='notes'?<NotesPane ref={ref} app={app}/>:<p role="status">No verified reading in this edition. Choose a reference or edition.</p>}
 </div></section>
}
function Splitter({layout,index,change,barRef}){
 const drag=useRef(null)
 const a=layout.panes[index],b=layout.panes[index+1]
 function apply(delta){change(old=>resizeResearchPair(old,index,delta))}
 return <div className="research-splitter" role="separator" aria-orientation="vertical" aria-label={'Resize panes '+a.id+' and '+b.id} aria-valuemin={15} aria-valuemax={85} aria-valuenow={Math.round(a.weight)} tabIndex={0}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();apply(e.key==='Home'?-85:e.key==='End'?85:e.key==='ArrowLeft'?-2:2)}}}
 onPointerDown={e=>{if(e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current=e.clientX}}
 onPointerMove={e=>{if(drag.current===null)return;const width=barRef.current?.clientWidth||1,dx=e.clientX-drag.current;drag.current=e.clientX;apply(dx/width*100)}}
 onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}/>
}
export default function ResearchDesk({anchor,navigate}){
 const app=useApp(),{db,open,s,tell}=app
 const [layout,setLayout]=useState(()=>{const saved=readResearch(db);return anchor.view?{panes:saved.panes.map(p=>p.type==='resource'&&p.follow?{...p,view:anchor.view}:p)}:saved})
 const [add,setAdd]=useState('compare')
 const paneRoot=useRef(null)
 useEffect(()=>{writeResearch(layout,db)},[layout,db])
 const patch=(id,value)=>setLayout(old=>updateResearchPane(old,id,value))
 const active=db.get(anchor.id)
 useEffect(()=>{
   function keys(event){
     if(document.querySelector('dialog[open]')||event.target instanceof Element&&event.target.closest('input,textarea,select,[contenteditable=true],[role=separator]'))return
     if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'||!event.altKey&&!event.ctrlKey&&!event.metaKey&&event.key==='/'){event.preventDefault();open('search')}
   }
   window.addEventListener('keydown',keys);return ()=>window.removeEventListener('keydown',keys)
 },[open])
 async function exportNotes(){
   const lines=['# Mappa Verbi research notes','','Passage: '+active.ref+' ('+versions[anchor.edition]+')','', '## Open pane references']
   for(const pane of layout.panes){const {ref,approx}=actualRef(db,pane,anchor);if(ref)lines.push('- '+paneTypes[pane.type]+': '+db.get(ref.id).ref+' ('+ref.edition.toUpperCase()+')'+(approx?' — suggested parallel':'')+(pane.follow?' — following':' — pinned'))}
   const refs=new Map()
   for(const a of paneRoot.current?.querySelectorAll('a.source[href]')||[]){if(!a.getClientRects().length)continue;const url=citationUrl(a.href);if(url&&refs.size<150)refs.set(url,a.textContent.trim().slice(0,240))}
   const evidence=new Map()
   for(const node of paneRoot.current?.querySelectorAll('[data-evidence-claim]')||[]){
     if(!node.getClientRects().length||evidence.size>=40)continue
     evidence.set(node.dataset.evidenceClaim+' · '+node.dataset.evidenceEdition,node.dataset.evidenceReceipt?.slice(0,12000)||node.innerText.slice(0,6000))
   }
   if(evidence.size)lines.push('','## Visible editorial evidence (review status and cited basis)','',...Array.from(evidence,([id,body])=>literalNote(id+'\n'+body)))
   lines.push('','## Visible source citations',...Array.from(refs,([url,title])=>sourceCitation(title,url)).filter(Boolean),'','## Personal note','',literalNote(s.notes[anchor.id]?.text||'No personal note for this passage.'),'','Source links are not a comprehensive bibliography. Suggested parallels are not verified alignments.')
   try{await download('mappaverbi-research-'+active.id+'.md',new Blob([lines.join('\n')+'\n'],{type:'text/markdown;charset=utf-8'}));tell('Research notes exported.')}catch{tell('Could not export research notes.')}
 }
 return <main className="research-desk" aria-label="Research workspace">
 <div className="research-toolbar"><div><span className="overline">Research desk</span><h1>{active.ref} · {anchor.edition.toUpperCase()}</h1><small>Follow the shared passage or pin a pane. Sources and suggestions are distinct.</small></div>
 <div className="actions"><label className="research-label">Add workspace pane<select value={add} onChange={e=>setAdd(e.target.value)}>{Object.entries(paneTypes).filter(([type])=>type!=='bible').map(([type,label])=><option key={type} value={type}>{label}</option>)}</select></label><button className="pill" disabled={layout.panes.length>=4} onClick={()=>setLayout(old=>addResearchPane(old,add))}><Plus size={16}/>Add pane</button>
 <button className="pill" onClick={()=>open('atlas',{layer:'overview'})}><MapPin size={16}/>Atlas</button><button className="pill" onClick={()=>open('paths',{relatedVerse:anchor.id,relatedEdition:anchor.edition})}>Related research</button><button className="pill" onClick={()=>open('church')}>Church sources</button><button className="pill" onClick={()=>open('historicalArchive')}>Historical documents</button><button className="pill" onClick={exportNotes}><Download size={16}/>Export research notes</button><button className="pill" onClick={()=>setLayout(initialResearch())}><RotateCcw size={16}/>Reset layout</button></div></div>
 <div className="research-grid" ref={paneRoot} style={{gridTemplateColumns:layout.panes.map((p,i)=>(i?'8px ':'')+'minmax(225px,'+p.weight+'fr)').join(' ')}}>
 {layout.panes.flatMap((pane,index)=>[index?<Splitter key={'split-'+pane.id} layout={layout} index={index-1} change={setLayout} barRef={paneRoot}/>:null,<ResearchPane key={pane.id} pane={pane} anchor={anchor} patch={value=>patch(pane.id,value)} navigate={navigate} remove={index>0&&layout.panes.length>2?()=>setLayout(old=>removeResearchPane(old,pane.id)):null} otherEvidence={layout.panes.filter(p=>p.type==='evidence').map(p=>actualRef(db,p,anchor)).filter(r=>r.ref&&!r.approx).map(r=>r.ref)} app={app}/>])}
 </div></main>
}
