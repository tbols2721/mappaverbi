// Session-only presentation state. No content, route, or storage changes.
// Match focus by visible label as well as position, since async content may change.
const focusable='button:not([disabled]),a[href],summary,input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
function surface(doc){return doc.querySelector('dialog[open]')||doc.querySelector('.workspace-sheet')}
function elements(root){return [...root.querySelectorAll(focusable)]}
function signature(el){return [el.tagName,el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent?.trim().slice(0,180)||'',el.getAttribute('type')||''].join('|')}
export function capturePanelView(doc){
  const root=surface(doc)
  if(!root)return null
  const scroll=root.querySelector('.scroll')
  const items=elements(root),index=items.indexOf(doc.activeElement)
  const details=[...root.querySelectorAll('details')].map(el=>({name:el.querySelector('summary')?.textContent?.trim()||'',open:el.open}))
  return {scroll:scroll?.scrollTop??0,windowScroll:root.matches('.workspace-sheet')?doc.defaultView?.scrollY:null,details,focus:index>=0?{index,signature:signature(items[index])}:null}
}
export function restorePanelView(doc,state){
  const root=surface(doc)
  if(!root||!state)return
  const details=[...root.querySelectorAll('details')]
  state.details.forEach((item,index)=>{
    const el=details[index]
    if(el&&(el.querySelector('summary')?.textContent?.trim()||'')===item.name)el.open=item.open
  })
  if(state.focus){
    const items=elements(root),match=items[state.focus.index]
    const same=match&&signature(match)===state.focus.signature?match:null
    const choices=same?[same]:items.filter(el=>signature(el)===state.focus.signature)
    if(choices.length===1&&choices[0].getClientRects().length)choices[0].focus({preventScroll:true})
  }
  const scroll=root.querySelector('.scroll')
  if(scroll)scroll.scrollTop=state.scroll
  if(state.windowScroll!==null&&state.windowScroll!==undefined)doc.defaultView?.scrollTo({top:state.windowScroll,behavior:'instant'})
}

// A delayed callback from a dismissed or covered panel cannot amend the
// active panel or resurrect a phantom entry on an empty stack.
export function amendOriginPanel(stack,originId,patch){
  const active=stack.at(-1)
  if(!Number.isSafeInteger(originId)||active?._viewId!==originId)return stack
  return [...stack.slice(0,-1),{...active,...patch,_viewId:originId}]
}
