import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { BookOpen,ChevronLeft,ChevronRight,Landmark,ScrollText } from 'lucide-react'
import { useApp, Sheet, Choice, Refs, Row, Source } from './ui.jsx'
import bookNotes from './bookNotes.js'
import haydock from './haydock.json'
import { catholic } from './scripture.js'
import { parallels, guideFor, john } from './exegesis.js'
import { catalog, entryByID } from './church.js'
import { people } from './people/index.js'
import file from './cross.bin?url'
import links from './links.json'

const ccc='https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iii_the_holy_spirit%2C_interpreter_of_scripture.html'
const archive='https://www.newadvent.org/fathers/'
const options={setting:'History',reading:'Interpretation',links:'Cross-references',texts:'Commentaries'}
let table
function getTable(){
  return table??=fetch(file).then(r=>{
    if(!r.ok)throw new Error('Reference index unavailable')
    return r.arrayBuffer()
  }).then(data=>new DataView(data)).catch(e=>{table=null;throw e})
}
function Patristic({v,modern}){
  const id=v?.id||'',n=modern?.c*1000+modern?.n
  const texts=[]
  if(id.startsWith('John.'))for(const [i,start,end] of john)if(n>=start&&n<=end){
    texts.push(['Augustine · Tractate '+i+' on John','1701'+String(i).padStart(3,'0')])
  }
  if(id.startsWith('Ps.')&&modern)texts.push(['Augustine · Exposition on Psalm '+modern.c,'1801'+String(modern.c).padStart(3,'0')])
  if(id.startsWith('Matt.16.')&&v.n>=13)texts.push(['John Chrysostom · Homily 54 on Matthew','200154'])
  if(id.startsWith('1Cor.11.')&&v.n>=17)texts.push(['John Chrysostom · Homily 27 on First Corinthians','220127'])
  return texts.map(([title,url])=><div key={url}><Source href={archive+url+'.htm'}>{title}</Source></div>)
}

export function BibleStudy({verse,edition,view='setting'}){
  const {db,row,lang,open,amend}=useApp()
  const v=db.get(verse)||row, version=edition||lang
  const book=db.books[v.b], [setting,reading,source,topics]=bookNotes[book.code]
  const [data,ready]=useState(null), [error,fail]=useState(false), top=useRef()
  useEffect(()=>{getTable().then(ready).catch(()=>fail(true))},[])
  useLayoutEffect(()=>{top.current.parentElement.scrollTop=0},[v.id,view])
  const traditional=catholic(version)?v:db.parallel(v,version,'drc')
  const modern=catholic(version)?db.parallel(v,version,'kjv'):v
  const note=traditional&&guideFor(traditional)
  const related=note&&entryByID.get(note[8])
  const {sources,words}=parallels(data,db,v,version)
  const selected=Object.hasOwn(options,view)?view:'setting'
  const hay=traditional?'https://haydockcommentary.com/'+haydock[v.b]+'-'+traditional.c:'https://haydockcommentary.com/'
  const shift=direction=>amend({verse:db.step(v,version,direction).id,edition:version})
  const chapters=(source.endsWith('/0')&&source.includes('usccb.org/bible/')&&!['Esth','Dan','Joel','Mal','Bar','Tob','Sir','Jdt','1Macc','2Macc','Wis','Song','1Chr','2Chr','1Sam','2Sam','1Kgs','2Kgs','Ezra','Neh'].includes(book.code))
  function commentary(){
    return <>
      <div><Source href={hay}>Haydock · {traditional?db.chapters[traditional.ci].label:'Catholic commentary'}</Source></div>
      {chapters&&modern&&<div><Source href={source.slice(0,-1)+modern.c}>USCCB · {db.chapters[modern.ci].label} and notes</Source></div>}
      <div><Source href={source}>USCCB · Book context</Source></div>
      <Patristic v={traditional} modern={modern}/>
      <p className="small">Haydock uses traditional Catholic book names and numbering. The USCCB and some editions of the Fathers use different divisions. Match the words as well as the number.</p>
    </>
  }
  return <Sheet title="Bible study" wide>
    <div ref={top} className="bible-study">
      <div className="bar">
        <button className="icon" aria-label="Study previous verse" disabled={!db.step(v,version,-1)} onClick={()=>shift(-1)}><ChevronLeft/></button>
        <strong>{v.ref} · {version.toUpperCase()}</strong>
        <button className="icon" aria-label="Study next verse" disabled={!db.step(v,version,1)} onClick={()=>shift(1)}><ChevronRight/></button>
      </div>
      <p className="quote study-verse" lang={version==='vul'?'la':'en'}>{v[version]}</p>
      <div className="actions">
        <button className="pill" onClick={()=>open('chapter',{start:v.id,edition:version})}><BookOpen/>Read in context</button>
        <button className="pill" onClick={()=>open('note',{start:v.id,edition:version})}>Note</button>
      </div>
      <Choice label="Bible study section" options={options} value={selected} change={view=>amend({view,verse:v.id,edition:version})}/>
      {selected==='setting'&&<div className="people-columns">
        <section><h3>Historical setting · {book.name}</h3><p>{setting}</p>
          {note&&<><h4>{note[3]}</h4><p>{note[4]}</p></>}
          <Source href={source}>USCCB · Book context</Source></section>
        <aside className="records"><h3>Catholic reading</h3><p>{note?note[5]:reading}</p>
          <button className="link" onClick={()=>amend({view:'reading'})}>Explore the interpretation</button>
          <Refs ids={(note?note[6]:topics).slice(0,3)}/></aside>
      </div>}
      {selected==='reading'&&<>
        {note&&<><span className="overline">Passage study · {db.chapters[traditional.ci].label}, verses {note[1]}–{note[2]}</span>
          <h3>{note[3]}</h3><p>{note[5]}</p><Refs ids={note[6]}/>
          <Source href={links.ccc}>Catechism · §§{note[7]}</Source>
          {related&&<Row title={related.entry.name} sub="Explore the Church’s teaching in its historical setting" icon={Landmark}
            onClick={()=>open('church',{group:related.group,subject:related.entry.id})}/>}</>}
        <h3>Reading {book.name} as a whole</h3><p>{reading}</p><Refs ids={topics}/>
        <p className="small">The study notes are editorial. Begin with the author’s historical setting and literary form. Read the passage in the unity of Scripture and in the living Tradition of the Church.</p>
        <Source href={ccc}>Catechism · §§109–119</Source>
        <h4>Read further</h4>{commentary()}
      </>}
      {selected==='links'&&<>
        {!data&&!error&&<p role="status">Loading cross-references…</p>}
        {error&&<p role="alert">The reference index could not load. Reconnect and reopen this study. The book links below remain available.</p>}
        {note&&<><h3>Passage parallels</h3><Refs ids={note[6]}/></>}
        {!!sources.length&&<><h3>Cross-references for {v.ref}</h3>
          <p className="small">Ranked by OpenBible contributors. These use a 66-book index. Psalm numbers are adjusted for the selected edition. Verse boundaries can vary. A link to a range opens its first verse.</p>
          {sources.map(x=><Row key={x.id} title={x.ref+' · '+version.toUpperCase()} sub={x[version]} icon={BookOpen}
             onClick={()=>open('study',{verse:x.id,edition:version})}/>)}</>}
        {!!words.length&&<><h3>Shared wording · Douay–Rheims</h3>
          <p className="small">An automatic match on uncommon words can suggest a comparison. It does not establish a quotation or a shared meaning.</p>
          {words.map(x=><Row key={x.id} title={x.ref} sub={x.drc} onClick={()=>open('passage',{id:x.id})}/>)}</>}
        <h3>Related to {book.name}</h3><Refs ids={topics}/>
        <div className="sources"><Source href="https://www.openbible.info/labs/cross-references/">OpenBible · Cross-references, adapted and ranked</Source><Source href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Source></div>
      </>}
      {selected==='texts'&&<>
        <h3>Read the commentaries</h3>{commentary()}
        <h3>In the study library</h3>
        {Object.entries(catalog).map(([group,items])=>items.filter(x=>x.refs?.includes(traditional?.id)).map(x=>
          <Row key={x.id} title={x.name} icon={ScrollText} sub={x.dates} onClick={()=>open('church',{group,subject:x.id})}/>))}
        {people.filter(x=>x.refs.includes(traditional?.id)).map(x=><Row key={x.id} title={x.name} sub={x.title} onClick={()=>open('apostles',{person:x.id})}/>)}
        <Row icon={BookOpen} title="Catholic study paths" sub="Study the sacraments, Mary, the Church and other topics with the Catechism" onClick={()=>open('topics')}/>
        <div className="sources"><Source href={archive}>Church Fathers · Works by author</Source><Source href={ccc}>Catechism · Interpreting Scripture</Source></div>
      </>}
    </div>
  </Sheet>
}
