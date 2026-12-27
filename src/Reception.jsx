import {useEffect,useState,useRef} from 'react'
import {Landmark, ScrollText, ChevronRight, MapPin} from 'lucide-react'
import {useApp, Row, Source} from './ui.jsx'
import {entryByID} from './church.js'
import {loadWitnesses} from './verseStudy.js'

export function ChurchLink({study,onClick}){
  return <button className="church-link" onClick={onClick}>
    <Landmark size={25}/><span><small className="overline">Early Church · {study.author.name}</small>
      <strong>{study.title}</strong><small>{study.council.name} · {study.council.dates} · Roman history</small>
    </span><ChevronRight size={19}/>
  </button>
}
function Concordance({point,anchor,entry,version,choose}){
  const {db,open}=useApp()
  const [index,set]=useState()
  const [filter,select]=useState('all'),[limit,more]=useState(4)
  useEffect(()=>{
    let active=true
    loadWitnesses().then(data=>{if(active)set(data)}).catch(()=>{if(active)set(null)})
    return ()=>{active=false}
  },[])
  if(index===null)return <p role="alert">The reference index could not load. Reopen this study after reconnecting.</p>
  if(!index)return <p role="status">Looking up early Christian texts…</p>
  const row=point.modern||point.traditional
  const hits=index.refs[row.id]||[]
  const parallel=entry&&db.get(entry[1])
  const number=parallel&&(db.parallel(parallel,'drc','kjv')||parallel)
  const related=number&&number!==row?index.refs[number.id]:null
  function follow(v){
    const edition=point.modern&&v.kjv?'kjv':'drc'
    const target=edition===version?v:db.parallel(v,edition,version)
    if(target&&((edition===version)||db.parallel(target,version,edition)===v))choose(target,'fathers')
    else open('study',{verse:v.id,edition,view:'fathers'})
  }
  const others=db.chapters[row.ci].rows.filter(v=>v!==row&&index.refs[v.id]&&(point.modern?v.kjv:v.drc))
  const list=hits.map(i=>index.sections[i])
  const label=code=>code==='npnf214'?'Council records':code.startsWith('anf')?'Ante-Nicene':code.startsWith('npnf1')?'Nicene & later I':'Nicene & later II'
  const series=[...new Set(list.map(([code])=>label(code)))]
  const items=filter==='all'?list:list.filter(([code])=>label(code)===filter)
  return <section className="patristic-index">
    <span className="overline">Source index · {row.ref}</span>
    <h4>{hits.length?hits.length+' indexed section'+(hits.length===1?'':'s'):'No matching number in this edition'}</h4>
    <p className="small">These links follow Scripture numbers in the CCEL editions, including ranges and editors’ notes. Some point to allusions or disputed works. Compare the words before treating a match as a quotation.</p>
    {['Sir','Tob','Jdt','1Macc','2Macc','Bar','Dan','Ps','Esth'].includes(point.code)&&<p className="number-note">Numbering can differ substantially here. {point.code==='Sir'?'For example, the saying about water and fire is Sirach 3:33 in Douay–Rheims and 3:30 in the notes to Cyprian.':''}</p>}
    {series.length>1&&<label>Collection
      <select value={filter} onChange={e=>{select(e.target.value);more(4)}}>
        <option value="all">All collections ({list.length})</option>
        {series.map(s=><option key={s} value={s}>{s} ({list.filter(([code])=>label(code)===s).length})</option>)}
      </select>
    </label>}
    {items.slice(0,limit).map(([code,section,title])=><div className="witness-source" key={code+section}>
      <Source href={'https://ccel.org/ccel/schaff/'+code+'/'+code+'.'+section+'.html'}>{title}</Source>
      <small>{code.toUpperCase()} · § {section}</small>
    </div>)}
    {items.length>limit&&<button className="link" onClick={()=>more(limit+10)}>Show more sources ({items.length-limit} left)</button>}
    {related&&<div className="thread-related">
      <span className="overline">Companion passage · DRC</span>
      <p>{entry[2]}</p>
      <button className="link" onClick={()=>open('study',{verse:parallel.id,edition:'drc',view:'fathers'})}>
        {parallel.ref} · {related.length} indexed {related.length===1?'section':'sections'}</button>
    </div>}
    {!!others.length&&<details open={!hits.length}><summary>Other indexed verses in {db.chapters[row.ci].label}</summary>
      <p className="small">Each number opens the sources for that verse.</p>
      <div className="actions">{others.map(v=><button className="number" key={v.id} title={v.ref}
        aria-label={'Sources for '+v.ref} onClick={()=>follow(v)}>{v.n}</button>)}</div>
    </details>}
    {!hits.length&&!others.length&&anchor.id!==row.id&&<button className="link" onClick={()=>open('study',{verse:anchor.id,edition:'drc',view:'fathers'})}>Explore the related text · {anchor.ref}</button>}
    <Source href="https://ccel.org/fathers">CCEL · Early Church Fathers</Source>
  </section>
}
export function Reception({study,point,entry,setting,bookSource,verse,version,choose,children}){
  const {db,open}=useApp()
  const {author,council,canon,decision,title,proof,reading,url,work}=study
  const anchor=db.get(study.anchor)
  const index=useRef(),empire=useRef(),ruling=useRef()
  function move(ref){
    ref.current.focus({preventScroll:true})
    ref.current.scrollIntoView({block:'start'})
  }
  const regional=council.id==='africa'
  const visit=(x,tab)=>open('church',{group:entryByID.get(x.id).group,subject:x.id,tab})
  return <div className="reception">
    <div className="church-question">
      <span className="overline">{proof?'Documented use':'Thematic comparison'} · {verse.ref}</span>
      <h3>{title}</h3>
      {entry&&<p>{entry[0]}</p>}
      <small>{proof||'This study connects the wider passage with a later Christian question. It does not establish that the author quoted this verse.'}</small>
      <div className="actions">
        <button className="pill" onClick={()=>move(ruling)}>Council</button>
        <button className="pill" onClick={()=>move(empire)}>Roman history</button>
        <button className="pill" onClick={()=>move(index)}>Source index</button>
      </div>
    </div>
    <div className="guide-columns">
      <div className="reading-thread">
        <section>
          <span className="overline">Early Christian writing</span>
          <h3>{author.name}</h3><Source href={url}>{work}</Source>
          <p>{reading}</p>
          {study.key==='tome'&&<Row icon={ScrollText} title="Study the Tome · Section IV" sub="Full text, citations and commentary" onClick={()=>open('lesson',{index:3})}/>}
          {anchor!==point.traditional&&<button className="thread-verse" onClick={()=>open('study',{verse:anchor.id,edition:'drc'})}>
            <strong>Compare {anchor.ref} · DRC</strong>{anchor.drc}<ChevronRight size={17}/></button>}
          <button className="link" onClick={()=>visit(author,'writings')}>More by {author.name}</button>
        </section>
        <section ref={ruling} tabIndex={-1}>
          <span className="overline">{regional?'Regional collection':'Ecumenical council'} · AD {council.dates}</span>
          <h3>{council.name}</h3>
          <Source href={'https://www.newadvent.org/fathers/'+council.page+'.htm'}>{canon}</Source>
          <p>{decision}</p>
          <small>Read this as a related question in the Church’s history. A canon sets a rule for the Church and need not cite the verse.</small>
          {!regional&&<Row icon={Landmark} title={'Explore '+council.name} sub={council.issue+' · Teaching and documents'} onClick={()=>visit(council,'debate')}/>}
        </section>
        <section ref={index} tabIndex={-1}>
          {children}
          <Concordance point={point} anchor={anchor} entry={entry} version={version} choose={choose}/>
        </section>
      </div>
      <aside ref={empire} tabIndex={-1} className="church-history">
        <h3>The Roman world</h3>
        <section><span className="overline">Biblical setting · {db.books[verse.b].name}</span>
          <p>{setting}</p>
          <Source href={bookSource}>USCCB · Book introduction</Source>
          {['1Macc','2Macc','Sir'].includes(point.code)&&<>
            <p>Rome was a republic in the second century BC. When Judas sought an alliance with Rome, the Senate was a potential partner against Seleucid power. The emperors below belong to a later period.</p>
            <Source href="https://bible.usccb.org/bible/1maccabees/8">Judas and the Roman Senate · 1 Maccabees 8</Source>
          </>}
        </section>
        <section><span className="overline">Writer’s era · {author.dates}</span>
          <h4>{author.place}</h4><p>{author.empire}</p>
          <Source href={author.sources[0][1]}>{author.sources[0][0]}</Source>
          <div><button className="link" onClick={()=>visit(author,'empire')}>Explore the writer’s era</button></div>
        </section>
        <section><span className="overline">Council setting · AD {council.dates}</span>
          <h4>{council.place}</h4><p>{council.empire}</p>
          <Source href={council.source[1]}>{council.source[0]}</Source>
          {!regional&&<div><button className="link" onClick={()=>visit(council,'map')}><MapPin size={16}/>Locate the council</button></div>}
        </section>
      </aside>
    </div>
  </div>
}
