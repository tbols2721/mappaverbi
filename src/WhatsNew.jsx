import { Sheet } from './ui.jsx'
import notes from 'virtual:mappa-changelog'
import './whats-new.css'
const version=e=>'1.0.'+e.versionCode
function Changes({entry}){
 return <><h3>{entry.title}</h3><ul className="change-items">{entry.changes.map((c,i)=><li key={i}><strong>{c.category}</strong><span>{c.text}</span></li>)}</ul></>
}
export function WhatsNew(){
 const release=notes.mode==='release'
 return <Sheet title="What's new">
  <div className="changelog">
   <section className="change-current" aria-label="Current build">
    <p className="change-label">{release?'Current checked build':notes.mode==='fixture'?'Verification build':'Development build'}</p>
    <h3>{release||notes.mode==='fixture'?'Version '+notes.versionName:'Unreleased development'}</h3>
    {release?<p>Source date (UTC): <time dateTime={notes.sourceDate}>{notes.sourceDate}</time></p>:<p>This is not a published application version.</p>}
    {notes.source&&<p className="change-revision">Source revision: <code>{notes.source.slice(0,12)}</code></p>}
    {notes.current?<Changes entry={notes.current}/>:<><p className="change-label">Unpublished changes</p><Changes entry={notes.preview}/></>}
   </section>
   {!!notes.skippedVersions?.length&&<section aria-labelledby="change-skipped-label">
    <h3 id="change-skipped-label">Unpublished build versions</h3>
    {notes.skippedVersions.map(e=><div key={e.versionCode}><p><strong>{version(e)} — Not published</strong></p><p>{e.reason}</p><p className="change-revision">Source revision: <code>{e.source.slice(0,12)}</code></p></div>)}
   </section>}
   <section className="change-history" aria-labelledby="change-history-label">
    <h3 id="change-history-label">Recent Android releases</h3>
    <p className="small">Confirmed Android releases. These dates do not indicate iPhone or website publication. Notes are included with this build and work offline.</p>
    {notes.history.map(e=><details key={e.versionCode} className="change-entry"><summary><span><strong>{version(e)}</strong><small>{e.title}</small></span><time dateTime={e.publishedAt}>{e.publishedAt.slice(0,10)} UTC</time></summary><Changes entry={e}/><p className="change-revision">Source revision: <code>{e.source.slice(0,12)}</code></p></details>)}
   </section>
  </div>
 </Sheet>
}
