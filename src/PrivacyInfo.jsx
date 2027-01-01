import {privacyContent,supportContent,reviewedDate} from './privacyContent.js'
import {Source} from './ui.jsx'
import {nativePlatform} from './mobile.js'

function PolicySections({sections}){
  return sections.map(section=><section key={section.title}>
    <h4>{section.title}</h4>
    {section.body.map(paragraph=><p className="small" key={paragraph}>{paragraph}</p>)}
    {section.links?.map(([label,href])=>{
      // The in-app policy/support text is already present. Avoid opening local
      // HTML pages in a third-party browser from the native wrapper.
      if(href==='./privacy.html'||href==='./support.html')return null
      return <Source key={href+label} href={href}>{label}</Source>
    })}
  </section>)
}
export function PrivacyInfo(){
  return <div className="privacy-info">
    <details className="privacy-card">
      <summary>Privacy notice</summary>
      <p className="small">Current implementation · reviewed {reviewedDate}</p>
      <PolicySections sections={privacyContent}/>
      {!nativePlatform()&&<Source href="./privacy.html">Open privacy notice as a separate page</Source>}
    </details>
    <details className="privacy-card">
      <summary>Support, rights and sources</summary>
      <PolicySections sections={supportContent}/>
      {!nativePlatform()&&<Source href="./support.html">Open support and rights as a separate page</Source>}
    </details>
  </div>
}
