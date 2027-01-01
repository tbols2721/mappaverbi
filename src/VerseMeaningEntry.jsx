import {Component,lazy,Suspense} from 'react'
import {verseMeaningAt} from './verseMeaningIndex.js'
const VerseMeaningCard=lazy(()=>import('./VerseMeaningCard.jsx'))
class VerseMeaningBoundary extends Component{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<p role="status" className="small">The local expanded verse explanation could not load.{this.props.research?' Existing research evidence remains available where covered.':' Existing commentary remains available.'}</p>:this.props.children}
}
export default function VerseMeaningEntry({db,verse,edition,enabled=true,research=false}){
 if(!enabled)return null
 const entry=verseMeaningAt(db,verse,edition)
 if(!entry)return <p className="small verse-meaning-unavailable">An expanded phrase-by-phrase explanation has not yet been source-checked for this exact reference and edition. {research?'Existing research evidence remains available where covered.':'Existing study notes and commentary remain below.'}</p>
 return <VerseMeaningBoundary research={research} key={edition+':'+verse}><Suspense fallback={<p role="status">Opening the local verse explanation…</p>}><VerseMeaningCard entry={entry} verse={verse} edition={edition} db={db} research={research}/></Suspense></VerseMeaningBoundary>
}
