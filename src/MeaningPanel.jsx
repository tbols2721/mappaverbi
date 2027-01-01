import {Sheet,useApp} from './ui.jsx'
import MeaningEntry from './MeaningEntry.jsx'
export default function MeaningPanel({verse,edition,level='book',meaningSelection}){
 const {db,row,lang,open,amend,s,mode}=useApp()
 const selected=db.get(verse),version=edition||lang
 if(!selected?.[version])return <Sheet title="Source-choice study"><p role="status">This exact reference is unavailable.</p></Sheet>
 return <Sheet title={db.books[selected.b].name+' · '+version.toUpperCase()}>
  <MeaningEntry db={db} verse={selected.id} edition={version} initialLevel={level} deep={mode==='deep'||mode==='research'} research={mode==='research'} scale={s.size}
   selection={meaningSelection} onChange={meaningSelection=>amend({meaningSelection})}
   onPassage={args=>open('study',{...args,overlay:true})}/>
 </Sheet>
}
