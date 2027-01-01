import { Dropdown } from './Dropdown.jsx'
import { useState,useRef,useLayoutEffect } from 'react'
import { CalendarDays, Check, ChevronLeft, ChevronRight, Cross, Map, ScrollText, Landmark, BookMarked, BookOpen, Church, NotebookPen } from 'lucide-react'
import { Sheet,useApp,Row,Refs,Source,Choice } from './ui.jsx'
import { saints,events,lessons } from './tradition.js'
import { suggested } from './prayers.js'
import { dateKey } from './storage.js'
import links from './links.json'
import { saintProfiles } from './people/index.js'
import tome from './tome.json'

const studyTopics=[
 ['The Eucharist','1322–1419','Follow the promise in John, the words at the Last Supper and Paul’s instructions to Corinth. What does it mean to receive worthily?',['John.6.55','Luke.22.19','1Cor.10.16','1Cor.11.28']],
 ['Baptism','1213–1284','Read the image of birth in John alongside Paul’s image of burial and rising. What kind of beginning is baptism?',['John.3.5','Rom.6.4','Matt.28.19']],
 ['Penance and reconciliation','1422–1498','In the upper room the risen Jesus speaks of forgiveness. How does Paul describe the ministry entrusted to the Church?',['John.20.22','John.20.23','2Cor.5.18','Jas.5.16']],
 ['Peter and apostolic succession','857–896','Consider Peter’s confession, his charge to feed the flock and the way the apostles fill a vacancy.',['Matt.16.18','Matt.16.19','John.21.17','Acts.1.26']],
 ['Mary and the Incarnation','484–511, 963–975','Why does Elizabeth call Mary the mother of her Lord? Read her greeting with the prologue of John.',['Luke.1.28','Luke.1.43','John.1.14','Gal.4.4']],
 ['The communion of saints','946–962','Trace the images of one body, witnesses and prayers offered in heaven.',['1Cor.12.26','Heb.12.1','Rev.5.8']],
 ['Prayer for the dead','1030–1032','Why does Judas Maccabeus arrange an offering? Read the surrounding verses for the connection to resurrection.',['2Macc.12.43','2Macc.12.46','Wis.3.1','1Cor.3.15']],
 ['Faith, grace and works','1987–2029','Read Ephesians through verse 10. How do the works described by James relate to the gift of grace?',['Eph.2.8','Eph.2.10','Jas.2.17','Jas.2.24']],
 ['Scripture and Tradition','74–100','Compare Luke’s account of gathering testimony with Paul’s instructions about what to hand on.',['Luke.1.2','2Thess.2.14','2Tim.2.2','2Tim.3.16']],
 ['The Holy Trinity','232–267','Read the baptism of Jesus alongside the command to baptize. Who speaks, who descends and who is baptized?',['Matt.3.16','Matt.3.17','Matt.28.19']],
 ['Lectio divina','2705–2708','Read slowly. Meditate on a phrase. Speak to God about it. Rest in silence. Write down one act of charity that can follow.',['Ps.1.2','Luke.2.19','Jas.1.22']]
]
const sourceTitles={leo:'Benedict XVI · Leo the Great',tome:'Letter 28',pilate:'USCCB · Luke 3',temple:'USCCB · Luke 21',paul:'Benedict XVI · Paul',per:'Holy See · Martyrs of Carthage',voyage:'Acts 28',met:'The Met · Roman Empire',edict:'Edict of Milan',dioc:'In unitate fidei',byz:'The Met · Byzantium',nic:'John Paul II · Constantinople',cyril:'Benedict XVI · Cyril',chal:'Acts of Chalcedon','449':'Catholic Encyclopedia · Chalcedon',whe:'World History Encyclopedia',copts:'Paul VI and Shenouda III',empire:'Roman Empire in maps'}
function SaintList(){
  const {open}=useApp()
  const [filter,change]=useState(''),[sort,order]=useState('library')
  const q=filter.trim().toLowerCase()
  const found=saints.filter(x=>[x.name,x.era,x.place,x.bio].join(' ').toLowerCase().includes(q))
  if(sort==='dates')found.sort((a,b)=>a.day.localeCompare(b.day))
  return <Sheet title="Saints of the Church">
    <Dropdown label="Choose a saint" value="" change={person=>open('saint',{person})} items={saints.map(p=>({value:p.key,label:p.name,keywords:p.place}))}/>
    <input type="search" style={{marginTop:12}} placeholder="Find a saint, city or century" aria-label="Find a saint" value={filter} onChange={e=>change(e.target.value)}/>
    <Choice label="Order" value={sort} change={order} options={{library:'Profiles',dates:'Calendar order'}}/>
    <p className="small">Selected saints and customary Roman dates. Local calendars and higher celebrations can change the observance.</p>
    {!found.length&&<p>No matching profile. Try a city such as Milan.</p>}
    {found.map(x=><Row key={x.key} title={x.name} sub={formatDay(x.day)+' · '+x.place} onClick={()=>open('saint',{person:x.key})}/>)}
    <div className="sources"><Source href={links.calendar}>USCCB · 2026 calendar</Source></div>
  </Sheet>
}
const formatDay=day=>new Date('2026-'+day+'T12:00:00').toLocaleDateString('en-US',{day:'numeric',month:'long'})
function Saint({person}){
  const {open}=useApp()
  const x=saints.find(i=>i.key===person)
  return <Sheet title={x.name}>
    <span className="overline">{formatDay(x.day)} · {x.place}</span><h3>{x.era}</h3>
    <p>{x.bio}</p>
    {['leo','peter','ign','iren','atha','ambrose','aug','chry','jerome','cyril'].includes(person)&&<Row icon={Church} title="Writings and Church history" onClick={()=>open('church',{
      group:['leo','peter'].includes(person)?'popes':'fathers',
      subject:({ign:'ignatius',iren:'irenaeus',atha:'athanasius',aug:'augustine',chry:'chrysostom',cyril:'cyril-alexandria'})[person]||person
    })}/>}
    {saintProfiles[person]&&<Row icon={Map} title="Explore this witness" sub="Life, historical setting, map and sources" onClick={()=>open('apostles',{person:saintProfiles[person]})}/>}
    {person==='leo'&&<Row icon={ScrollText} title="Read the Tome" sub="Full text, commentary and translator’s notes" onClick={()=>open('tome')}/>}
    <h3>Read and reflect</h3><p>{x.question}</p><Refs ids={x.refs}/>
    <div className="actions"><button className="pill" onClick={()=>open('atlas',{place:x.place})}><Map/>{x.place}</button>
    <button className="pill" onClick={()=>open('history')}><Landmark/>Timeline</button></div>
    <div className="sources"><Source href={links[person]}>{person==='acts'?'Acts 7 · USCCB':person==='mary'?'Catechism §§963–975':'Holy See · Source'}</Source><Source href={links.calendar}>Calendar</Source></div>
  </Sheet>
}

function Timeline(){
  const {open}=useApp()
  const [filter,choose]=useState('all')
  return <Sheet title="Rome and the early Church">
    <Row icon={ScrollText} title="Historical evidence" sub="Ancient witnesses, documents, archaeology and limits" onClick={()=>open('historicalEvidence')}/>
    <Row icon={Map} title="Guided studies" sub="Trace Scripture through the ancient world and the early councils" onClick={()=>open('paths')}/>
    <Row icon={Church} title="Popes from St. Peter" sub="Succession, primary texts and the Roman world" onClick={()=>open('church')}/>
    <Row icon={BookOpen} title="Early Church Fathers" sub="Writings, controversies and Scripture" onClick={()=>open('church',{group:'fathers'})}/>
    <Row icon={Landmark} title="The first seven councils" sub="Nicaea I to Nicaea II · 325–787" onClick={()=>open('church',{group:'councils'})}/>
    <Row icon={ScrollText} title="St. Leo and the Tome" sub="Letter 28 · 13 June 449 · Six guided sections" onClick={()=>open('tome')}/>
    <Row icon={BookOpen} title="Apostles and witnesses" sub="Meet the people of the Gospels and Acts" onClick={()=>open('apostles')}/>
    <Row icon={Map} title="Explore the historical atlas" sub="The Holy Land, Paul’s voyage, councils and Leo’s world" onClick={()=>open('atlas')}/>
    <h3>Timeline</h3>
    <Choice label="Time period" value={filter} change={choose} options={{all:'All events',councils:'First four councils',leo:'Age of Leo'}}/>
    <p className="small">Civil and Church history from Augustus to the western empire’s end, with a modern epilogue.</p>
    {events.map((x,i)=>(filter==='all'||(filter==='councils'?x.council:i>=12&&i<=18))&&
      <Row key={i} title={x.title} sub={x.date+' · '+x.place} onClick={()=>open('event',{index:i})}/>)}
  </Sheet>
}
export function EventDetail({x}){
  const {open}=useApp()
  return <><span className="overline">{x.date} · {x.place}</span><h3>{x.title}</h3>
    <p>{x.detail}</p><Refs ids={x.refs}/>
    <div className="actions"><button className="pill" onClick={()=>open('atlas',{place:x.place})}><Map/>Map</button>
      {['449','tome','leo','chal'].includes(x.source)&&<button className="pill" onClick={()=>open('tome')}><ScrollText/>Study the Tome</button>}</div>
    <div className="sources"><Source href={links[x.source]}>{sourceTitles[x.source]}</Source>
      {x.council&&<Source href={links.christ}>Catechism §§464–469</Source>}</div></>
}
function EventView({index}){
  const [i,select]=useState(index)
  return <Sheet title="Church history"><EventDetail x={events[i]}/>
    <div className="bar"><button className="pill" disabled={!i} onClick={()=>select(i-1)}><ChevronLeft/>Earlier</button>
      <button className="pill" disabled={i===events.length-1} onClick={()=>select(i+1)}>Later<ChevronRight/></button></div></Sheet>
}

function Tome(){
  const {s,open}=useApp()
  const done=lessons.filter((_,i)=>s.studies['tome-'+i]).length
  return <Sheet title="St. Leo’s Tome">
    <span className="overline">Rome → Constantinople · 13 June 449</span>
    <h3>One person, two natures</h3>
    <p>Flavian, bishop of Constantinople, sent Leo the proceedings against Eutyches. Leo’s reply asks how the same Jesus can be fully divine and fully human. The Council of Chalcedon received his letter in 451.</p>
    <div className="actions"><button className="pill" onClick={()=>open('saint',{person:'leo'})}>Life of Leo</button>
      <button className="pill" onClick={()=>open('atlas',{layer:'leo'})}><Map/>Leo’s world</button>
      <button className="pill" onClick={()=>open('event',{index:16})}>Chalcedon</button></div>
    <span className="small">{done} of 6 sections studied</span><progress aria-label="Tome progress" value={done} max={6}/>
    {lessons.map(([title],i)=><Row key={i} title={['I','II','III','IV','V','VI'][i]+'. '+title} end={s.studies['tome-'+i]?<Check/>:null} onClick={()=>open('lesson',{index:i})}/>)}
    <p className="small">Letter 28, translated with notes by Charles Lett Feltoe, 1895. Each section includes his full English text and a separate editorial guide. The translator’s notes reflect his period.</p>
    <div className="sources"><Source href={links.tome}>New Advent · Parallel edition</Source><Source href={links.leo}>Benedict XVI on Leo</Source><Source href={links.copts}>Common declaration, 1973</Source></div>
  </Sheet>
}
function TextWithNotes({text}) {
  return text.split(/(\[\d+\])/).map((chunk,i)=>{
    const n=chunk.slice(1,-1)
    return /^\[\d+\]$/.test(chunk)?<sup key={i}><button className="footnote" onClick={()=>{
      const note=document.getElementById('n'+n)
      note.open=true
      note.querySelector('summary').focus()
      note.scrollIntoView({block:'center'})
    }}>{n}</button></sup>:chunk
  })
}
function Lesson({index}){
  const {s,update}=useApp()
  const [i,select]=useState(index),[tab,mode]=useState('guide')
  const top=useRef(null)
  const section=tome.sections[i], [title,argument,reading,question,ids]=lessons[i]
  const key='tome-'+i
  const notes=[...new Set([section.heading,...section.paragraphs].join(' ').match(/\[\d+\]/g).map(x=>x.slice(1,-1)))]
  useLayoutEffect(()=>{top.current.parentNode.scrollTop=0},[i,tab])
  function toggle(){
    const studies={...s.studies}
    if(studies[key])delete studies[key]
    else studies[key]=true
    update({studies})
  }
  return <Sheet title={'The Tome · '+['I','II','III','IV','V','VI'][i]}>
    <div ref={top}/>
    <Choice label="Reading mode" value={tab} change={mode} options={{guide:'Study guide',text:'Letter text',notes:'Notes ('+notes.length+')'}}/>
    {tab==='guide'?<>
      <h3>{title}</h3><p>{argument}</p><h3>Read closely</h3><p>{reading}</p>
      <Refs ids={ids}/><div className="alert">{question}</div>
      <button className="link" onClick={()=>mode('text')}>Read this section in full</button>
      <div className="sources"><Source href={links.christ}>Catechism §§456–483</Source><Source href={links.chal}>Council proceedings</Source></div>
    </>:<>
      {tab==='text'&&<article className="source-text">
        <small>Leo I · Letter 28 · C. L. Feltoe translation</small>
        <h3><TextWithNotes text={section.heading}/></h3>
        {section.paragraphs.map((p,j)=><p key={j}><TextWithNotes text={p}/></p>)}</article>}
      <h3>Translator’s notes</h3>
      {notes.map(n=><details key={n} id={'n'+n} open={tab==='notes'}><summary>Note {n}</summary><p>{tome.notes[n]}</p></details>)}
    </>}
    <div className="bar pin"><button className="icon" aria-label="Previous section" disabled={i===0} onClick={()=>select(i-1)}><ChevronLeft/></button>
      <button className={s.studies[key]?'pill':'primary'} onClick={toggle}>{s.studies[key]?'Studied · Undo':'Mark studied'}</button>
      <button className="icon" aria-label="Next section" disabled={i===5} onClick={()=>select(i+1)}><ChevronRight/></button></div>
  </Sheet>
}

function Topics(){
  const {open}=useApp()
  return <Sheet title="Catholic study paths"><p>Choose a topic. Read each passage in its chapter, then consult the indicated paragraphs of the Catechism.</p>
    <Row icon={Map} title="Guided studies" sub="Study one question through a sequence of passages and maps" onClick={()=>open('paths')}/>
    {studyTopics.map(([name,ccc,body,ids])=><details key={name}><summary>{name}</summary><p>{body}</p>
      <Refs ids={ids}/><Source href={links.ccc}>Catechism §§{ccc}</Source></details>)}
    <div className="actions"><button className="pill" onClick={()=>open('tome')}>Study the Incarnation with Leo</button></div>
  </Sheet>
}
export function planSets(db){
  const sequence=(from,to)=>db.chapters.filter(c=>c.b>=from&&c.b<=to)
  return [
    ['Catholic Bible in a year',sequence(0,72),365],
    ['All four Gospels',sequence(46,49),45],
    ['The seven deuterocanonical books',db.chapters.filter(c=>['Tob','Jdt','Wis','Sir','Bar','1Macc','2Macc'].includes(db.books[c.b].code)),60],
    ['The Acts of the Apostles',sequence(50,50),28],
    ['Psalms in 50 days',sequence(20,20),50]
  ]
}
export const partition=(chs,days,i)=>chs.slice(Math.floor(i*chs.length/days),Math.floor((i+1)*chs.length/days))
function Plans(){
  const {db,s,open}=useApp()
  const plans=planSets(db)
  const [index,choose]=useState(0)
  const [,chs,days]=plans[index]
  const done=new Set(s.completed)
  const todo=chs.findIndex(x=>!done.has(x.ci))
  const current=todo<0?days-1:Math.ceil((todo+1)*days/chs.length)-1
  const [day,pick]=useState(null)
  const i=day??current
  const lang=catholicEdition(s.lang)
  return <Sheet title="Reading plans">
    <Dropdown label="Reading plan" value={index} change={n=>{choose(n);pick(null)}} items={plans.map(([name],value)=>({value,label:name}))}/>
    <p className="small">{chs.filter(x=>done.has(x.ci)).length} of {chs.length} chapters read · {lang.toUpperCase()}</p>
    <progress aria-label="Plan completion" max={chs.length} value={chs.filter(x=>done.has(x.ci)).length}/>
    <div className="bar"><button className="icon" aria-label="Previous day" disabled={!i} onClick={()=>pick(i-1)}><ChevronLeft/></button>
      <strong>Day {i+1} of {days}</strong><button className="icon" aria-label="Next day" disabled={i===days-1} onClick={()=>pick(i+1)}><ChevronRight/></button></div>
    {partition(chs,days,i).map(ch=><Row title={ch.label} key={ch.ci} icon={done.has(ch.ci)?Check:BookOpen}
      onClick={()=>open('chapter',{start:ch.rows[0].id,edition:lang})}/>)}
    <p className="small">Mark each chapter read at the bottom of its text. All plans share chapter progress and resume at the first unfinished day.</p>
    <button className="link" onClick={()=>pick(null)}>Return to current day</button>
  </Sheet>
}
const catholicEdition=lang=>['vul','cpdv'].includes(lang)?lang:'drc'
function Today(){
  const {s,db,open}=useApp()
  const today=new Date()
  const current=saints.filter(x=>x.day===dateKey(today).slice(5))
  return <Sheet title="Today in Mappa Verbi">
    <span className="overline">{today.toLocaleDateString('en-US',{month:'long',day:'numeric',weekday:'long'})}</span>
    <h3>Prayer and reading</h3>
    <Source href="https://bible.usccb.org/">Today’s Mass readings · USCCB</Source>
    {current.map(x=><Row key={x.key} title={x.name} sub="Usual calendar date" onClick={()=>open('saint',{person:x.key})}/>)}
    <Row icon={Cross} title={suggested()+' mysteries'} sub="Holy Rosary" onClick={()=>open('rosary')}/>
    <Row icon={CalendarDays} title="Reading plans" sub={s.completed.length+' of '+db.chapters.length+' chapters read · '+s.days.length+' reading days'} onClick={()=>open('plans')}/>
    <Row icon={Church} title="Catholic study paths" sub="Scripture and the Catechism" onClick={()=>open('topics')}/>
    <Row icon={ScrollText} title="St. Leo’s Tome" sub="Study a section in its historical setting" onClick={()=>open('tome')}/>
    <Row icon={NotebookPen} title="Journal & memory practice" onClick={()=>open('journal')}/>
    <div className="sources"><Source href={links.ccc}>Catechism</Source><Source href="./NOTICES.txt">Credits and rights</Source></div>
  </Sheet>
}
export const studyPanels={saints:SaintList,saint:Saint,history:Timeline,event:EventView,tome:Tome,lesson:Lesson,topics:Topics,today:Today,plans:Plans}
