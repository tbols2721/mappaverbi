// Offline People & Places. The generated factual catalogue is a local lazy
// bundle, not a runtime API. Keep exact source references distinct from
// verified name occurrences and from uncertain contextual/numbering matches.
import {versions,catholic} from './scripture.js'
import {mappedID} from './numbering.js'
import {reviewedEntities,reviewedMentions,suppressVerse,suppressEntity} from './dictionaryManual.js'
import {dictionaryProfiles,allDictionaryProfiles,profileOccurrence} from './dictionaryProfiles.js'
import {reviewedMatthewRows} from './dictionaryMatthewMentions.js'

const bookCodes=Object.freeze(Object.fromEntries(
  'Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev'.split(' ').map((key,i)=>[key,
  'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(' ')[i]])))
const versePattern=/^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/
const sourcePattern=/^(LXX\.)?([1-4]?[A-Za-z]{2,8})\.([1-9]\d*)\.(0|[1-9]\d*)([a-e]?)$/
const MAX_QUERY=120,MAX_PAGE=100,MAX_OFFSET=10000
const bookOrder=new Map('Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Tob Jdt Esth Job Ps Prov Eccl Song Wis Sir Isa Jer Lam Bar Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal 1Macc 2Macc Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(' ').map((b,i)=>[b,i]))
const own=(obj,key)=>typeof key==='string'&&Object.hasOwn(obj,key)
const validEdition=e=>own(versions,e)
const validVerse=id=>typeof id==='string'&&id.length<=40&&versePattern.test(id)
const present=(row,edition)=>typeof row?.[edition]==='string'&&!!row[edition].trim()
const sortText=(a,b)=>a<b?-1:a>b?1:0
const freezeArray=a=>Object.freeze(a)
const deepFreeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){for(const child of Object.values(value))deepFreeze(child);Object.freeze(value)}return value}
const wordChar=c=>Boolean(c&&/[\p{L}\p{N}\p{M}_-]/u.test(c))
const safeQuery=value=>typeof value==='string'&&value.length<=MAX_QUERY&&!/[\p{Cc}\p{Cs}]/u.test(value)
const normal=value=>value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim()
const safeDb=db=>db&&typeof db.get==='function'&&typeof db.parallel==='function'
export function validDictionaryId(id){return typeof id==='string'&&id.length<=96&&/^(?:person|place)-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)}

function sourceReference(raw){
  const match=typeof raw==='string'&&raw.length<=48&&raw.match(sourcePattern)
  if(!match||!own(bookCodes,match[2]))return null
  const [,lxx,book,chapter,verse,suffix]=match
  const label=book+' '+chapter+':'+verse+suffix
  return {raw,scheme:lxx?'STEP-LXX':'STEP-English',label: (lxx?'LXX ':'')+label,
    sourceId:!lxx&&verse!=='0'?bookCodes[book]+'.'+chapter+'.'+verse:null,suffix}
}
function sourceToEdition(db,reference,edition){
  if(!reference.sourceId)return {status:'unverified-versification'}
  const modern=db.get(reference.sourceId)
  if(!modern)return {status:'unavailable'}
  if(!catholic(edition)){
    return present(modern,edition)?{status:'mapped',row:modern}:{status:'unavailable'}
  }
  // The existing Psalm parallel helper is intentionally heuristic. Do not use
  // it to claim a named occurrence in a translated heading or offset verse.
  if(reference.sourceId.startsWith('Ps.'))return {status:'unverified-versification'}
  const local=mappedID(reference.sourceId,false)
  if(!local||mappedID(local,true)!==reference.sourceId)return {status:'unverified-versification'}
  const row=db.get(local)
  const modernEdition=present(modern,'kjv')?'kjv':present(modern,'web')?'web':null
  if(!modernEdition||!present(row,edition))return {status:'unavailable'}
  if(db.parallel(modern,modernEdition,edition)?.id!==row.id||db.parallel(row,edition,modernEdition)?.id!==modern.id)return {status:'unverified-versification'}
  return {status:'mapped',row}
}
function sourceForVerse(db,id,edition){
  const row=db.get(id)
  if(!present(row,edition))return null
  if(!catholic(edition))return id
  if(id.startsWith('Ps.'))return null
  const sourceId=mappedID(id,true)
  if(!sourceId||mappedID(sourceId,false)!==id)return null
  const modern=db.get(sourceId)
  const modernEdition=present(modern,'kjv')?'kjv':present(modern,'web')?'web':null
  if(!modernEdition||db.parallel(row,edition,modernEdition)?.id!==sourceId||
    db.parallel(modern,modernEdition,edition)?.id!==id)return null
  return sourceId
}
function spansFor(text,alias){
  // Exact selected-edition surface, never a regex assembled from data or a
  // fuzzy alias substitution. Do not link inside a demonym or hyphenated name.
  if(typeof alias!=='string'||!alias||alias.length>80)return []
  const out=[]
  for(let start=text.indexOf(alias);start!==-1;start=text.indexOf(alias,start+Math.max(1,alias.length))){
    const end=start+alias.length,before=Array.from(text.slice(0,start)).at(-1),after=Array.from(text.slice(end))[0]
    const innerApostrophe=(before==="'"||before==='’')&&wordChar(Array.from(text.slice(0,start-1)).at(-1))
    const foreignSuffix=(after==="'"||after==='’')&&wordChar(Array.from(text.slice(end+1))[0])&&
      !(/^[’']s(?:$|[^\p{L}\p{N}\p{M}_-])/u.test(text.slice(end)))
    if(!innerApostrophe&&!foreignSuffix&&!wordChar(before)&&!wordChar(after))out.push({start,end,surface:alias})
  }
  return out
}
const overlaps=(a,b)=>a.start<b.end&&b.start<a.end
function aliasEligible(tags,edition){return !tags.includes('OTHER')&&(edition!=='kjv'||tags.length===0||tags.includes('KJV'))}
function page(opts,defaultLimit){
  const limit=Number.isInteger(opts?.limit)&&opts.limit>0?Math.min(opts.limit,MAX_PAGE):defaultLimit
  const offset=Number.isInteger(opts?.offset)&&opts.offset>=0?Math.min(opts.offset,MAX_OFFSET):0
  return {limit,offset}
}
function invalidSearch(opts){return Object.freeze({entries:freezeArray([]),total:0,...page(opts,30)})}
function joinedSources(...lists){
  const map=new Map()
  for(const source of lists.flat())if(source?.id){
    const previous=map.get(source.id)
    if(previous&&(previous.url!==source.url||previous.label!==source.label||previous.license!==source.license))
      throw new Error('Conflicting dictionary source ID')
    if(!previous)map.set(source.id,Object.freeze({...source}))
  }
  return freezeArray([...map.values()])
}
function metadata(entry,provenance,extension){
  const reviewed=own(reviewedEntities,entry.id)?reviewedEntities[entry.id]:null
  const aliases=freezeArray([...new Set([...entry.aliases,...(reviewed?.aliases||[]),...(extension?.aliases||[])])].sort(sortText))
  const references=new Set(entry.readings.flatMap(r=>r.refs))
  const first=entry.sourceKey.split('@')[1]?.match(/^[1-4]?[A-Za-z]{2,8}\.\d+\.\d+[a-e]?/)?.[0]
  const firstLabel=first&&sourceReference(first)?.label
  const profile=own(allDictionaryProfiles,entry.id)?allDictionaryProfiles[entry.id]:null
  const indexDescription=reviewed?.description||(
    (entry.name.startsWith('Unnamed person')?'Unnamed individual in the source index.':
    (entry.kind==='person'?'Person':'Place')+' record in the STEP Bible source index'+(firstLabel?' (identity anchor '+firstLabel+')':'')+'.')+
    ' See the source-labelled passages; no additional biography or identification is asserted.')
  const description=profile?.description||indexDescription
  const sources=joinedSources(entry.geography?[provenance[0],provenance[1]]:[provenance[0]],extension?.sources||[],profile?curatedSources([...new Map([...profile.passages.map(r=>r.source),...(profile.extraSources||[])].map(s=>[s.id,s])).values()]):[])
  const geography=entry.geography&&Object.freeze({...entry.geography,
    ...(entry.geography.point?{point:freezeArray([...entry.geography.point]),coordinateSource:Object.freeze({...entry.geography.coordinateSource})}:{})})
  return Object.freeze({id:entry.id,kind:entry.kind,name:entry.name,title:entry.name,aliases,description,...(profile?{indexDescription}:{}),
    sourceKey:entry.sourceKey,sourceType:entry.sourceType,referenceCount:references.size+(extension?.references.length||0),
    ...(firstLabel?{anchor:firstLabel}:{}),sources,...(geography?{geography}:{}),
    related:freezeArray((reviewed?.related||[]).map(r=>Object.freeze({...r})))})
}
function curatedReference(ref){
  if(!ref||!validVerse(ref.sourceRef)||!['direct','context'].includes(ref.kind)||
    !['Mappa-DRC','Mappa-CPDV','Mappa-VUL'].includes(ref.sourceScheme)||
    typeof ref.sourceLabel!=='string'||ref.sourceLabel.length>100||
    !ref.editions||Object.keys(ref.editions).length!==5||!Object.keys(versions).every(e=>own(ref.editions,e)))
    throw new Error('Invalid curated dictionary reference')
  for(const [edition,m] of Object.entries(ref.editions)){
    if(m===null)continue
    if(!validEdition(edition)||!validVerse(m?.verseId))throw new Error('Invalid curated edition reference')
    if(ref.kind==='direct'&&(!Number.isInteger(m.start)||!Number.isInteger(m.end)||!Number.isInteger(m.textLength)||
      m.start<0||m.end<=m.start||m.end>m.textLength||m.textLength>16384||
      typeof m.surface!=='string'||m.surface.length!==m.end-m.start||m.surface.length>80))
      throw new Error('Invalid curated named occurrence')
  }
  return ref
}
function curatedSources(sources){
  if(!Array.isArray(sources)||!sources.length||sources.length>20)throw new Error('Invalid curated provenance')
  for(const source of sources){
    const url=new URL(source.url)
    if(typeof source.id!=='string'||typeof source.label!=='string'||url.protocol!=='https:'||url.username||url.password||
      !['public domain','link-only'].includes(source.license))throw new Error('Invalid curated source link')
  }
  return sources
}
function curatedMeta(entry){
  if(!validDictionaryId(entry.id)||!entry.id.startsWith(entry.kind+'-dc-')||!['person','place'].includes(entry.kind)||
    typeof entry.name!=='string'||!Array.isArray(entry.aliases)||typeof entry.description!=='string'||
    entry.sourceKey!=='local-dc:'+entry.id||!Array.isArray(entry.references)||!entry.references.length||
    (entry.geography&&(entry.kind!=='place'||entry.geography.point||!['uncertain','unlocated'].includes(entry.geography.status))))
    throw new Error('Invalid curated dictionary entity')
  const sources=joinedSources(curatedSources(entry.sources))
  if(entry.geography&&!sources.some(s=>s.id===entry.geography.sourceId&&s.url===entry.geography.url))
    throw new Error('Missing curated geography source')
  return Object.freeze({id:entry.id,kind:entry.kind,name:entry.name,title:entry.name,
    aliases:freezeArray([...new Set([entry.name,...entry.aliases])].sort(sortText)),description:entry.description,
    anchor:entry.anchor,sourceKey:entry.sourceKey,sourceType:'Curated Catholic reference',
    referenceCount:entry.references.length,sources,related:freezeArray((entry.related||[]).map(r=>Object.freeze({...r}))),
    ...(entry.geography?{geography:Object.freeze({...entry.geography})}:{})})
}
function createDictionary(data,curatedEntities=[],extensions=[]){
  if(data.schema!==1||!Array.isArray(data.entries)||data.entries.length!==4060||
    !Array.isArray(data.blockers)||data.provenance?.length!==2||data.coverage?.sourceBookCount!==66)throw new Error('Unsupported dictionary catalogue')
  const provenance=freezeArray(data.provenance.map(x=>Object.freeze({...x})))
  const rawById=new Map(),metaById=new Map(),sourceIndex=new Map(),manualIndex=new Map(),curatedById=new Map()
  const extensionById=new Map()
  for(const extension of extensions){
    if(!validDictionaryId(extension.id)||extensionById.has(extension.id)||!Array.isArray(extension.references)||!extension.references.length||
      !Array.isArray(extension.aliases))throw new Error('Invalid curated dictionary extension')
    curatedSources(extension.sources)
    extensionById.set(extension.id,extension)
  }
  const add=(id,item)=>{
    if(!sourceIndex.has(id))sourceIndex.set(id,[])
    sourceIndex.get(id).push(item)
  }
  for(const entry of data.entries){
    if(!validDictionaryId(entry.id)||rawById.has(entry.id)||!Array.isArray(entry.readings)||
      !Array.isArray(entry.aliases)||typeof entry.name!=='string')throw new Error('Invalid dictionary identity')
    rawById.set(entry.id,entry)
    metaById.set(entry.id,metadata(entry,provenance,extensionById.get(entry.id)))
    for(const reading of entry.readings)for(const ref of reading.refs){
      const source=sourceReference(ref)
      if(source?.sourceId)add(source.sourceId,{entityId:entry.id,kind:reading.kind,forms:reading.forms,source})
    }
  }
  for(const [id,profile] of Object.entries(allDictionaryProfiles)){
    if(!rawById.has(id)||typeof profile.description!=='string'||!profile.description||profile.description.length>800||
      typeof profile.why!=='string'||!profile.why||profile.why.length>800||
      typeof profile.limit!=='string'||!profile.limit||profile.limit.length>1000||
      !Array.isArray(profile.passages)||!profile.passages.length||profile.passages.length>8||
      new Set(profile.passages.map(r=>r.id)).size!==profile.passages.length||
      profile.passages.some(r=>!validVerse(r.id)||typeof r.label!=='string'||!r.label||r.label.length>100))
      throw new Error('Invalid editorial dictionary profile')
  }
  for(const id of extensionById.keys())if(!rawById.has(id))throw new Error('Unknown canonical dictionary extension identity')
  for(const entity of curatedEntities){
    if(metaById.has(entity.id)||curatedById.has(entity.id))throw new Error('Duplicate curated dictionary identity')
    curatedById.set(entity.id,entity)
    metaById.set(entity.id,curatedMeta(entity))
  }
  for(const blocker of data.blockers)for(const ref of blocker.refs){
    const source=sourceReference(ref)
    if(source?.sourceId)add(source.sourceId,{entityId:null,kind:'blocker',forms:blocker.forms.map(s=>[s,[]]),source})
  }
  function addReviewed(mention){
    if(!metaById.has(mention.entityId))throw new Error('Unknown reviewed dictionary target')
    const key=mention.verseId+'|'+mention.edition
    if(!manualIndex.has(key))manualIndex.set(key,[])
    manualIndex.get(key).push(mention)
  }
  for(const mention of reviewedMentions)addReviewed(mention)
  const curatedBookCounts={}
  for(const record of [...curatedEntities,...extensions])for(const rawRef of record.references){
    const ref=curatedReference(rawRef),book=ref.sourceRef.split('.')[0]
    curatedBookCounts[book]=(curatedBookCounts[book]||0)+1
    if(ref.kind==='direct')for(const [edition,m] of Object.entries(ref.editions)){
      if(m)addReviewed({...m,edition,entityId:record.id,sourceRef:ref.sourceRef,mapping:'curated-exact-occurrence'})
    }
  }
  const entities=freezeArray([...metaById.values()].sort((a,b)=>sortText(normal(a.name),normal(b.name))||sortText(a.kind,b.kind)||sortText(a.id,b.id)))
  function lookup(query='',opts={}){
    if(!safeQuery(query)||!['all','person','place'].includes(opts?.kind??'all'))return invalidSearch(opts)
    const needle=normal(query),kind=opts.kind??'all',found=[]
    for(const entry of entities){
      if(kind!=='all'&&entry.kind!==kind)continue
      const primary=normal(entry.name),names=entry.aliases.map(normal), score=!needle?0:
        primary===needle||entry.id===needle?0:names.includes(needle)?1:primary.startsWith(needle)?2:
        names.some(s=>s.startsWith(needle))?3:primary.includes(needle)?4:names.some(s=>s.includes(needle))?5:-1
      if(score>=0)found.push({entry,score})
    }
    found.sort((a,b)=>a.score-b.score||sortText(normal(a.entry.name),normal(b.entry.name))||sortText(a.entry.id,b.entry.id))
    const {limit,offset}=page(opts,30)
    return Object.freeze({entries:freezeArray(found.slice(offset,offset+limit).map(x=>x.entry)),total:found.length,limit,offset})
  }
  for(const [key,[text,mentions]] of Object.entries(reviewedMatthewRows)){
    if(!/^Matt\.1\.(?:[1-9]|1[0-9]|2[0-5])\|(drc|vul|cpdv|kjv|web)$/.test(key)||
      typeof text!=='string'||text.length>16384||!Array.isArray(mentions)||mentions.length>16)
      throw new Error('Invalid Matthew 1 editorial occurrence row')
    let previous=0
    for(const [id,start,end,surface] of mentions){
      if(!metaById.has(id)||!own(dictionaryProfiles,id)||!Number.isInteger(start)||!Number.isInteger(end)||
        start<previous||end<=start||end>text.length||text.slice(start,end)!==surface)
        throw new Error('Invalid Matthew 1 editorial occurrence span')
      previous=end
    }
  }
  function annotation(meta,span,sourceRefs,mapping,verseId){
    const profile=profileOccurrence(meta.id,verseId,span.surface)
    return Object.freeze({entityId:meta.id,kind:meta.kind,title:profile?.title||meta.title,name:meta.name,
      ...(profile?{profile:Object.freeze({why:profile.why})}:{}),description:profile?.description||meta.indexDescription||meta.description,start:span.start,end:span.end,surface:span.surface,
      sourceRefs:freezeArray([...sourceRefs].sort(sortText)),mapping})
  }
  function annotationsForVerse(db,id,edition){
    if(!safeDb(db)||!validVerse(id)||!validEdition(edition)||suppressVerse.has(id))return freezeArray([])
    const row=db.get(id), text=row?.[edition]
    if(typeof text!=='string'||text.length>16384)return freezeArray([])
    // All 125 Matthew 1 edition rows have an explicit human-readable source
    // audit. The whole row must match the frozen bundled edition verbatim.
    // Repeated names are linked only where each occurrence was independently
    // assigned to one verified identity; never relax the global ambiguity rule.
    const editorialKey=id+'|'+edition
    if(own(reviewedMatthewRows,editorialKey)){
      const [reviewedText,mentions]=reviewedMatthewRows[editorialKey]
      if(text!==reviewedText)return freezeArray([])
      return freezeArray(mentions.map(([entityId,start,end,surface])=>annotation(metaById.get(entityId),
        {start,end,surface},['Mat.1.'+id.split('.')[2]],'reviewed-matthew1-exact-occurrence',id)))
    }
    const manual=manualIndex.get(id+'|'+edition)||[], manualIds=new Set(manual.map(x=>x.entityId))
    const fixedCandidates=[]
    for(const m of manual){
      // Never fall back to guessed matching if a reviewed corpus row drifts.
      if(text.length===m.textLength&&Number.isInteger(m.start)&&Number.isInteger(m.end)&&m.start>=0&&m.end<=text.length&&m.start<m.end&&
        text.slice(m.start,m.end)===m.surface&&spansFor(text,m.surface).length===1){
        fixedCandidates.push(annotation(metaById.get(m.entityId),m,new Set([m.sourceRef]),m.mapping||'reviewed-exact-occurrence',id))
      }
    }
    // Conflicting reviewed occurrences must not introduce overlapping links.
    const fixedMap=new Map()
    for(const m of fixedCandidates.filter(m=>!fixedCandidates.some(x=>x.entityId!==m.entityId&&overlaps(x,m)))){
      const key=m.entityId+':'+m.start+':'+m.end,previous=fixedMap.get(key)
      if(!previous)fixedMap.set(key,m)
      else fixedMap.set(key,Object.freeze({...m,sourceRefs:freezeArray([...new Set([...previous.sourceRefs,...m.sourceRefs])].sort(sortText))}))
    }
    const fixed=[...fixedMap.values()]
    const sourceId=sourceForVerse(db,id,edition)
    if(!sourceId)return freezeArray(fixed.sort((a,b)=>a.start-b.start))
    const potentials=[],blocked=manual.flatMap(m=>spansFor(text,m.surface).map(span=>({entityId:m.entityId,span})))
    for(const hit of sourceIndex.get(sourceId)||[]){
      const {entityId,kind,forms,source}=hit
      const meta=entityId&&metaById.get(entityId)
      const resolved=sourceToEdition(db,source,edition)
      if(resolved.status!=='mapped'||resolved.row.id!==id)continue
      for(const [alias,tags] of forms){
        for(const span of spansFor(text,alias)){
          const eligible=meta&&kind==='direct'&&!source.suffix&&aliasEligible(tags,edition)&&
            !manualIds.has(entityId)&&!suppressEntity(id,edition,entityId)
          if(eligible)potentials.push({entityId,span,ref:source.raw})
          else blocked.push({entityId,span})
        }
      }
    }
    const byEntity=new Map()
    for(const p of potentials){
      if(!byEntity.has(p.entityId))byEntity.set(p.entityId,new Map())
      const spans=byEntity.get(p.entityId),key=p.span.start+':'+p.span.end
      if(!spans.has(key))spans.set(key,{span:p.span,refs:new Set()})
      spans.get(key).refs.add(p.ref)
    }
    const result=[...fixed]
    for(const [entityId,spans] of byEntity){
      // Different explicit name forms (e.g. Jesus and Christ) can each be
      // unambiguous. The same repeated form or overlapping alias is not.
      const distinct=[...spans.values()]
      for(const {span,refs} of distinct){
        if(distinct.some(x=>x.span!==span&&(x.span.surface===span.surface||overlaps(x.span,span))))continue
        if(potentials.some(p=>p.entityId!==entityId&&overlaps(p.span,span))||
          blocked.some(p=>p.entityId!==entityId&&overlaps(p.span,span))||
          fixed.some(p=>overlaps(p,span)))continue
        if(text.slice(span.start,span.end)!==span.surface)continue
        result.push(annotation(metaById.get(entityId),span,refs,'source-reference-and-unique-surface',id))
      }
    }
    return freezeArray(result.sort((a,b)=>a.start-b.start||a.end-b.end))
  }
  function entry(id,db,edition='drc',opts={}){
    if(!validDictionaryId(id)||!metaById.has(id)||!validEdition(edition))return undefined
    const raw=rawById.get(id),meta=metaById.get(id),grouped=new Map()
    for(const reading of raw?.readings||[])for(const ref of reading.refs){
      if(!grouped.has(ref))grouped.set(ref,{kinds:new Set(),original:null})
      const record=grouped.get(ref)
      record.kinds.add(reading.kind)
      if(reading.refExpansions?.[ref])record.original=reading.refExpansions[ref]
    }
    const curated=curatedById.get(id)||extensionById.get(id)
    const refList=[...grouped].map(([ref,{kinds,original}])=>({ref,kinds,original,source:sourceReference(ref)}))
    for(const checked of curated?.references||[])refList.push({ref:checked.sourceRef,checked,source:{sourceId:checked.sourceRef}})
    refList.sort((a,b)=>{
        const x=a.source?.sourceId?.split("."),y=b.source?.sourceId?.split(".")
        if(x&&y)return (bookOrder.get(x[0])??99)-(bookOrder.get(y[0])??99)||Number(x[1])-Number(y[1])||Number(x[2])-Number(y[2])||sortText(a.ref,b.ref)
        return x?-1:y?1:sortText(a.ref,b.ref)
      })
    const {limit,offset}=page(opts,60)
    const references=refList.slice(offset,offset+limit).map(({ref,kinds,source,original,checked})=>{
      if(checked){
        const base={sourceRef:ref,sourceScheme:checked.sourceScheme,sourceLabel:checked.sourceLabel,kind:checked.kind,edition,available:false}
        const selected=checked.editions[edition]
        if(!selected)return Object.freeze({...base,status:'unavailable'})
        if(!safeDb(db))return Object.freeze({...base,status:'source-only'})
        const row=db.get(selected.verseId)
        if(!present(row,edition))return Object.freeze({...base,status:'unavailable'})
        if(checked.kind==='context')return Object.freeze({...base,status:'contextual-verified-reference',available:true,verseId:row.id,label:row.ref})
        const match=annotationsForVerse(db,row.id,edition).find(x=>x.entityId===id&&x.sourceRefs.includes(ref)&&x.mapping==='curated-exact-occurrence')
        if(match)return Object.freeze({...base,status:'verified',available:true,verseId:row.id,label:row.ref,surface:match.surface,mapping:match.mapping})
        return Object.freeze({...base,status:'ambiguous-or-drifted',candidateVerseId:row.id,label:row.ref})
      }
      const kind=kinds.has('direct')?'direct':kinds.has('context')?'context':'variant'
      const base={sourceRef:ref,sourceScheme:source?.scheme||'STEP-English',sourceLabel:source?.label||ref,...(original?{sourceOriginal:original}:{}),kind,edition,available:false}
      if(!source?.sourceId)return Object.freeze({...base,status:'unverified-versification'})
      if(!safeDb(db))return Object.freeze({...base,status:'source-only'})
      const resolved=sourceToEdition(db,source,edition)
      if(resolved.status!=='mapped')return Object.freeze({...base,status:resolved.status})
      const row=resolved.row,match=annotationsForVerse(db,row.id,edition).find(x=>x.entityId===id&&x.sourceRefs.includes(ref))
      if(match)return Object.freeze({...base,status:'verified',available:true,verseId:row.id,label:row.ref,surface:match.surface,mapping:match.mapping})
      const candidates=(sourceIndex.get(source.sourceId)||[]).filter(x=>x.entityId===id&&x.source.raw===ref)
      const found=candidates.some(x=>x.forms.some(([alias,tags])=>aliasEligible(tags,edition)&&spansFor(row[edition],alias).length))
      // A contextual or unresolved source reference is visible, but no
      // silently inferred inline link or edition fallback is provided.
      return Object.freeze({...base,status:kind!=='direct'?'contextual-source':source.suffix?'source-segment':found?'ambiguous':'surface-mismatch',candidateVerseId:row.id,label:row.ref})
    })
    const curatedProfile=own(allDictionaryProfiles,id)?allDictionaryProfiles[id]:null
    const profile=curatedProfile?deepFreeze({
      description:curatedProfile.description,why:curatedProfile.why,limit:curatedProfile.limit,
      passages:curatedProfile.passages.map(r=>{
        const row=safeDb(db)?db.get(r.id):null
        return {...r,available:present(row,edition),...(present(row,edition)?{verseId:row.id,reference:row.ref}:{})}
      }),
      sources:joinedSources(curatedProfile.passages.map(r=>r.source),curatedProfile.extraSources||[])
    }):null
    return Object.freeze({...meta,...(profile?{profile}:{}),edition,references:freezeArray(references),referenceTotal:refList.length,referenceOffset:offset,referenceLimit:limit})
  }
  return Object.freeze({entities,lookup,entry,annotationsForVerse,coverage:deepFreeze({...data.coverage,editorialProfiles:{identities:Object.keys(allDictionaryProfiles).length,matthew1Identities:Object.keys(dictionaryProfiles).length,exactMatthew1Rows:Object.keys(reviewedMatthewRows).length,exactMatthew1Spans:Object.values(reviewedMatthewRows).reduce((n,r)=>n+r[1].length,0),scope:'Selected source-checked Matthew 1 identities and Mary Magdalene in Matthew 27–28; not a complete reviewed biographical catalogue'},curatedCatholic:{entities:curatedEntities.length,people:curatedEntities.filter(e=>e.kind==='person').length,places:curatedEntities.filter(e=>e.kind==='place').length,existingIdentityExtensions:extensions.length,sourceBookReferenceCounts:curatedBookCounts,scope:'Selected reviewed Catholic named entities and addition passages; not complete coverage'}}),provenance})
}
let promise
export function loadDictionary(){
  return promise??=Promise.all([import('./dictionaryData.json',{with:{type:'json'}}),import('./dictionaryDeuterocanonical.js')]).then(([{default:data},{curatedEntities,curatedReferenceExtensions}])=>createDictionary(data,curatedEntities,curatedReferenceExtensions))
}
export async function dictionaryEntities(){return (await loadDictionary()).entities}
export async function lookupDictionary(query,opts){return (await loadDictionary()).lookup(query,opts)}
export async function dictionaryEntry(id,db,edition,opts){return (await loadDictionary()).entry(id,db,edition,opts)}
export async function annotationsForVerse(db,id,edition){return (await loadDictionary()).annotationsForVerse(db,id,edition)}
