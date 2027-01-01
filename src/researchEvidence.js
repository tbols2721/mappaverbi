// Offline editorial evidence contract. No network, inference, corpus import,
// user annotations, UI registration or publication authority.
const EDITIONS=Object.freeze(['drc','vul','cpdv','kjv','web'])
const LIMITS=Object.freeze({sources:1024,scopes:4096,claims:8192,links:8192,refs:4096,targets:2000000,reading:256})
const statuses=new Set(['draft','source-checked','independently-reviewed','withdrawn'])
const kinds=new Set(['text-observation','historical-evidence','historical-inference','tradition-interpretation','textual-variant','disputed'])
const roles=new Set(['text-observation','primary-testimony','direct-commentary','context','reception','secondary-analysis','normative-teaching','textual-variant'])
const relationKinds=Object.freeze({
  'explicit-cross-reference':['scope','scope'],
  'related-context':['scope','scope'],
  'disagrees-with':['claim','claim'],
  'qualifies':['claim','claim'],
  'documented-source-dependence':['source','source']
})
const good=(ok,message)=>{if(!ok)throw new TypeError('Invalid research evidence: '+message)}
const own=(x,k)=>Object.hasOwn(x,k)
const record=(x,keys)=>{
  good(x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length===keys.length&&keys.every(k=>own(x,k)),'record shape')
}
const list=(x,max,min=0)=>good(Array.isArray(x)&&x.length>=min&&x.length<=max,'array bound')
const plain=(x,max=600)=>good(typeof x==='string'&&!!x.trim()&&x.length<=max&&!/[\p{Cc}\p{Cf}\p{Cs}]/u.test(x),'text field')
const id=x=>good(typeof x==='string'&&x.length<=80&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x),'identifier')
const date=x=>{
  good(typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x),'date')
  const n=new Date(x)
  good(!Number.isNaN(n.getTime())&&n.toISOString().slice(0,10)===x,'date')
}
const url=x=>{
  plain(x,2048)
  // URL canonicalization accepts triple slashes and raw backslashes as
  // authority separators. Reject the ambiguous raw form before parsing.
  const authority=/^https:\/\/([^/?#\\\s]+)(?:[/?#]|$)/u.exec(x)?.[1]
  good(!!authority&&!authority.includes('@')&&!/[\\\s]/u.test(x),'source URL')
  let u
  try{u=new URL(x)}catch{good(false,'source URL')}
  good(u.protocol==='https:'&&!!u.hostname&&!u.username&&!u.password,'source URL')
}
const freeze=x=>{
  if(x&&typeof x==='object'&&!Object.isFrozen(x)){
    Object.values(x).forEach(freeze);Object.freeze(x)
  }
  return x
}
const status=x=>good(statuses.has(x),'review status')
const visible=x=>x.status==='source-checked'||x.status==='independently-reviewed'
const unique=(map,x)=>{id(x.id);good(!map.has(x.id),'duplicate identifier');map.set(x.id,x)}
const hasText=(row,e)=>typeof row?.[e]==='string'&&!!row[e].trim()
const verseId=x=>typeof x==='string'&&x.length<=40&&/^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/.test(x)

// Explicit editorial targets are independently checked source assertions,
// not computed equivalence. Validation proves IDs, availability and order,
// not semantic agreement with the cited edition.
export function createResearchEvidenceIndex(input,db){
  record(input,['schema','sources','scopes','claims','links'])
  good(input.schema===1&&typeof db?.get==='function'&&Array.isArray(db.books),'schema or corpus')
  for(const k of ['sources','scopes','claims','links'])list(input[k],LIMITS[k])
  const maps={source:new Map(),scope:new Map(),claim:new Map(),link:new Map()}
  const books=new Set(db.books.map(b=>b.code))
  const byVerse=new Map(), claimsByScope=new Map(), directLinks=new Map(), linkKeys=new Set()
  let targetCount=0
  const add=(map,k,value)=>{
    if(!map.has(k))map.set(k,[])
    map.get(k).push(value)
  }
  const basis=b=>{
    record(b,['sourceId','locator'])
    id(b.sourceId);good(maps.source.has(b.sourceId),'unknown source')
    plain(b.locator,500)
  }
  for(const raw of input.sources){
    record(raw,['id','title','author','workDate','edition','editionDate','genre','tradition','authority','url','rights','checked'])
    for(const k of ['title','author','workDate','edition','editionDate','genre','tradition','authority','rights'])plain(raw[k])
    date(raw.checked);url(raw.url)
    unique(maps.source,freeze({...raw}))
  }
  for(const raw of input.scopes){
    record(raw,['id','level','book','nativeScheme','nativeLocator','targets'])
    good(['book','chapter','verse-range'].includes(raw.level)&&books.has(raw.book),'scope')
    plain(raw.nativeScheme);plain(raw.nativeLocator)
    record(raw.targets,EDITIONS)
    const targets={}
    for(const e of EDITIONS){
      const t=raw.targets[e]
      record(t,['status','ids','chapterIds','limits'])
      good(['exact','split','merged','unverified','absent'].includes(t.status),'mapping status')
      list(t.ids,LIMITS.refs);list(t.chapterIds,256);plain(t.limits)
      const mapped=['exact','split','merged'].includes(t.status)
      good(mapped===!!t.ids.length,'mapping availability')
      targetCount+=t.ids.length;good(targetCount<=LIMITS.targets,'aggregate targets')
      let prev=-1
      const actualChapters=new Set()
      for(const v of t.ids){
        good(verseId(v),'reference')
        const row=db.get(v)
        good(hasText(row,e)&&row.id===v&&db.books[row.b]?.code===raw.book&&Number.isSafeInteger(row.i)&&row.i>prev,'reference availability or order')
        prev=row.i
        actualChapters.add(v.slice(0,v.lastIndexOf('.')))
      }
      // A chapter target must declare the actual selected-edition chapter
      // IDs. It may cover a subset of verses, but cannot silently attach an
      // exact chapter claim to another chapter. Explicit split/merged
      // mappings with stated limits can cover more than one chapter.
      if(raw.level==='chapter'&&mapped){
        const declaredOrder=[...actualChapters]
        good(t.chapterIds.length===declaredOrder.length&&
          t.chapterIds.every((chapter,i)=>chapter===declaredOrder[i]),'chapter target membership')
        good(t.status!=='exact'||t.chapterIds.length===1,'exact chapter target crosses chapters')
      }else good(!t.chapterIds.length,'unexpected chapter targets')
      targets[e]={...t,ids:[...t.ids],chapterIds:[...t.chapterIds]}
    }
    const scope=freeze({...raw,targets})
    unique(maps.scope,scope)
    // Index only explicit targets, including split/merged. No related refs
    // become attachment evidence, and lookup requires requested scope level.
    for(const e of EDITIONS)for(const v of scope.targets[e].ids)add(byVerse,e+'|'+v+'|'+scope.level,scope.id)
  }
  for(const raw of input.claims){
    record(raw,['id','scopeId','kind','statement','eventDate','limits','status','checked','revision','evidence'])
    id(raw.scopeId);good(maps.scope.has(raw.scopeId),'unknown scope')
    good(kinds.has(raw.kind),'claim kind');plain(raw.statement,2400);plain(raw.eventDate,200);plain(raw.limits,1200)
    status(raw.status);date(raw.checked);id(raw.revision)
    list(raw.evidence,16,1)
    const seen=new Set(), evidence=[]
    for(const ev of raw.evidence){
      record(ev,['sourceId','locator','role','limits'])
      basis({sourceId:ev.sourceId,locator:ev.locator})
      good(roles.has(ev.role),'evidence role');plain(ev.limits)
      const key=JSON.stringify([ev.sourceId,ev.locator,ev.role])
      good(!seen.has(key),'duplicate evidence');seen.add(key)
      evidence.push({...ev})
    }
    const claim=freeze({...raw,evidence})
    unique(maps.claim,claim);add(claimsByScope,claim.scopeId,claim.id)
  }
  for(const raw of input.links){
    record(raw,['id','from','to','relation','basis','limits','status','checked'])
    good(own(relationKinds,raw.relation),'relation')
    const [left,right]=relationKinds[raw.relation]
    for(const [n,kind] of [[raw.from,left],[raw.to,right]]){
      record(n,['kind','id'])
      good(n.kind===kind,'relation endpoint kind');id(n.id);good(maps[kind].has(n.id),'unknown endpoint')
    }
    good(raw.from.id!==raw.to.id,'self link')
    list(raw.basis,8,1)
    const basisKeys=new Set()
    for(const b of raw.basis){
      basis(b)
      const k=JSON.stringify([b.sourceId,b.locator])
      good(!basisKeys.has(k),'duplicate relation basis');basisKeys.add(k)
    }
    const relationKey=JSON.stringify([raw.relation,raw.from.kind,raw.from.id,raw.to.kind,raw.to.id,[...basisKeys].sort()])
    good(!linkKeys.has(relationKey),'duplicate relation');linkKeys.add(relationKey)
    status(raw.status);date(raw.checked);plain(raw.limits)
    const link=freeze({...raw,from:{...raw.from},to:{...raw.to},basis:raw.basis.map(b=>({...b}))})
    unique(maps.link,link)
    add(directLinks,link.from.kind+'|'+link.from.id,link.id)
    add(directLinks,link.to.kind+'|'+link.to.id,link.id)
  }
  function linksFor(kind,key){
    return (directLinks.get(kind+'|'+key)||[]).map(k=>maps.link.get(k)).filter(link=>visible(link)&&
      [link.from,link.to].every(n=>n.kind!=='claim'||visible(maps.claim.get(n.id))))
  }
  function trace(key,edition){
    if(!EDITIONS.includes(edition)||typeof key!=='string')return {status:'unavailable'}
    const claim=maps.claim.get(key)
    if(!claim||!visible(claim))return {status:'not-reviewed'}
    const scope=maps.scope.get(claim.scopeId), target=scope.targets[edition]
    if(!target.ids.length)return {status:target.status}
    // Direct named evidence, no automatic inference, recursive traversal,
    // majority vote, cross-tradition authority or relationship transitivity.
    return freeze({status:claim.status,claim,scope,edition,target,
      citations:claim.evidence.map(e=>({...e,source:maps.source.get(e.sourceId)})),
      relationships:linksFor('claim',claim.id),scopeRelationships:linksFor('scope',scope.id)})
  }
  function at(verse,edition,level='verse-range',{limit=30,offset=0}={}){
    if(!EDITIONS.includes(edition)||!verseId(verse)||!hasText(db.get(verse),edition)||
       !['book','chapter','verse-range'].includes(level)||!Number.isSafeInteger(limit)||limit<1||limit>LIMITS.reading||
       !Number.isSafeInteger(offset)||offset<0)return {status:'unavailable',total:0,items:[]}
    const keys=(byVerse.get(edition+'|'+verse+'|'+level)||[]).flatMap(k=>claimsByScope.get(k)||[]).filter(k=>visible(maps.claim.get(k)))
    return freeze({status:keys.length?'available':'not-reviewed',total:keys.length,items:keys.slice(offset,offset+limit).map(k=>trace(k,edition))})
  }
  function scopeContext(key,edition){
    const scope=typeof key==='string'?maps.scope.get(key):undefined
    if(!scope||!EDITIONS.includes(edition))return {status:'unavailable'}
    const target=scope.targets[edition]
    return freeze({status:target.status,scope,edition,target,relationships:linksFor('scope',key)})
  }
  function sourceContext(key){
    const source=typeof key==='string'?maps.source.get(key):undefined
    if(!source)return {status:'unavailable'}
    return freeze({status:'available',source,relationships:linksFor('source',key)})
  }
  return Object.freeze({at,trace,scopeContext,sourceContext})
}
