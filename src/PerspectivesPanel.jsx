import React,{Component,lazy,Suspense} from 'react'
const PassagePerspectives=lazy(()=>import('./PassagePerspectives.jsx'))
class PerspectiveErrorBoundary extends Component{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?
    <p role="status">Perspectives are unavailable in this local build. Your reading has not changed.</p>:
    this.props.children}
}
// A caller mounts this only when the optional Deep or Research section is opened.
export default function PerspectivesPanel(props){
  return <PerspectiveErrorBoundary key={String(props.verseId)+' '+String(props.edition)}>
    <Suspense fallback={<p role="status">Loading local perspectives…</p>}>
      <PassagePerspectives {...props}/>
    </Suspense>
  </PerspectiveErrorBoundary>
}
