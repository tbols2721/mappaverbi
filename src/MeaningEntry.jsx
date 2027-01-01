import {Component,lazy,Suspense} from 'react'
const MeaningCard=lazy(()=>import('./MeaningCard.jsx'))
export const pilotBook=(db,verse)=>['Gen','John'].includes(db.books[db.get(verse)?.b]?.code)
export const pilotVerse=verse=>['Gen.33.19','Gen.33.20','John.3.14','John.3.15','John.3.16'].includes(verse)
class MeaningBoundary extends Component{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<p role="status">The source-choice pilot could not load. The existing Scripture and study notes remain available.</p>:this.props.children}
}
export default function MeaningEntry(props){
 if(!pilotBook(props.db,props.verse))return <p className="small">This book is outside the source-choice pilot. Existing commentary and study notes are unchanged.</p>
 return <MeaningBoundary key={props.verse+' '+props.edition}><Suspense fallback={<p role="status">Opening local study sources…</p>}><MeaningCard {...props}/></Suspense></MeaningBoundary>
}
