import official from './popeList.json' with {type:'json'}
import pontiffs from './pontiffs.js'
import earliest from './secondCentury.js'
import other from './otherPopes.js'
import imperial from './imperialPopes.js'
import eastern from './easternPopes.js'
import icon from './iconPopes.js'
import fathers from './fathers.js'
import { councils } from './councils.js'
import { churchDocuments } from './churchDocumentIndex.js'

const articles={"50":"01454d","51":"14377a","52":"07470a","53":"08421a","54":"06031a","55":"02660a","56":"08421b","57":"01202c","58":"13793a","59":"15427b","60":"11602a","61":"08422a","62":"02427c","63":"11603a","64":"06780a","65":"13291a","66":"02660b","67":"02660c","68":"04760a","69":"02661a","70":"07452b","71":"13742c","72":"08422b","73":"14570a","74":"09723c","75":"05598a","76":"15484b","77":"01142a","78":"05133a","79":"01204c","80":"09157a","81":"02427d","82":"08422c","83":"04258a","84":"13728b","85":"08423a","86":"08423b","87":"14028a","88":"04294b","89":"06787a","90":"06789a","91":"15743b","92":"14288c","93":"11577a","94":"14289a","95":"01155b","96":"09157b","97":"14289b","98":"11514a","99":"05598b","100":"15254b","101":"06789b","102":"13728c","103":"09159a","104":"02427e","105":"11054a","106":"01156a","107":"08423c","108":"09670b","109":"01156b","110":"14289c","111":"06139b","112":"02661b","113":"14289d","114":"13163b","115":"14570b","116":"08425a","117":"02428a","118":"09159b","119":"13729a","120":"01455a","121":"08784a","122":"08425b","123":"09159c","124":"14290a","125":"08426a","126":"09160a","127":"14290b","128":"09670c","129":"01203a","130":"08426b","131":"09160b","132":"02428b","133":"08427a","134":"02428c","135":"02428d","136":"08427b","137":"08427c","138":"06790a","139":"14371a","140":"08428b","141":"08429a","142":"13729b","143":"02428e","144":"08429b","145":"02429a","147":"02429a","148":"06791a","149":"04017a","151":"04614a","152":"09160c","153":"15409a","154":"14290c","155":"11055a","156":"01286a","157":"06791c","158":"15410a","159":"15210a","160":"11514b","161":"06407a","162":"03185a","163":"07456a","164":"08012a","165":"03478a","166":"09412a","167":"05599a","168":"01455b","169":"01156c","170":"01287a","171":"09412b","172":"15211a","173":"06795a","174":"04018a","175":"03478b","176":"08013a","177":"07457a","178":"06796a","179":"03479a","180":"08017a","181":"01287b","182":"15212a","183":"04019a","184":"06798a","185":"08018a","186":"01159a","187":"08429c","188":"11056a","189":"09724a","190":"07459a","191":"11057a","192":"03479b","193":"02662a","194":"02429c","195":"04020a","196":"08431a","197":"02430a","198":"04023a","199":"08018b","200":"15214a","201":"06799a","202":"15216a","203":"02670a"}
const published=[...pontiffs,...earliest,...other,...imperial,...eastern,...icon]
export const directory='https://www.vatican.va/content/vatican/en/holy-father.html'
export const list=(group)=>catalog[group]
const popes=official.map(([name,dates,path],index)=>{
  const number=index+1
  const vatican='https://www.vatican.va/content/'+(path.startsWith('@')?path.slice(1)+'/en.html':'vatican/en/holy-father/'+path+'.html')
  const detail=published.find(p=>p.number===number)
  return {
    name,number,dates,place:'Rome',id:'pope-'+number,...detail,vatican,
    article:articles[number]?'https://www.newadvent.org/cathen/'+articles[number]+'.htm':null,
    full:!!detail
  }
})
export const catalog={popes,fathers,councils}
export const category={popes:'Popes',fathers:'Church Fathers',councils:'Councils'}
export const entryByID=new Map(Object.entries(catalog).flatMap(([group,items])=>items.map(entry=>[entry.id,{group,entry}])))
export const sectionNames={life:'Life',writings:'Writings',debate:'Debates',empire:'Empire',map:'Map'}
export const churchDocumentById=new Map(churchDocuments.map(doc=>[doc.id,doc]))
export function documentFor(group,subject,id){
  const doc=churchDocumentById.get(id)
  return doc?.ownerId===subject&&(group==='councils'||group==='fathers')&&entryByID.get(subject)?.group===group?doc:null
}
export function churchHash(hash){
  const [,which,id,tab,document,section]=hash.slice(1).split('/')
  if(hash!=='#church'&&!hash.startsWith('#church/'))return null
  const group=Object.hasOwn(catalog,which)?which:'popes'
  const who=list(group).find(p=>p.id===id)||list(group)[0]
  const doc=tab==='writings'?documentFor(group,who.id,document):null
  return {name:'church',group,subject:who.id,tab:Object.hasOwn(sectionNames,tab)?tab:'life',...(doc?{document:doc.id,section:doc.sections.some(s=>s.id===section)?section:doc.sections[0].id}:{})}
}
export function churchPath({group='popes',subject,tab='life',document,section}){
  const doc=tab==='writings'?documentFor(group,subject,document):null
  const selected=doc&&(doc.sections.find(s=>s.id===section)||doc.sections[0])
  return '#church/'+group+'/'+(subject||list(group)[0].id)+(tab==='life'?'':'/'+tab)+(doc?'/'+doc.id+'/'+selected.id:'')
}
