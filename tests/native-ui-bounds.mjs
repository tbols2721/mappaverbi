// Test-only parser for bounded Android uiautomator hierarchy dumps.
// AOSP DumpCommand emits <hierarchy><node ...> and visible clipped bounds.
// See https://android.googlesource.com/platform/frameworks/base/+/refs/heads/android13-qpr1-s4-release/cmds/uiautomator/cmds/uiautomator/src/com/android/commands/uiautomator/DumpCommand.java
// No arbitrary XML entities/DTD, text or attribute output, or device access.
import assert from 'node:assert/strict'
export const maxHierarchyBytes=512*1024
export function nativeButtonBounds(xml,pkg,label){
  assert.ok(typeof xml==='string'&&Buffer.byteLength(xml,'utf8')<=maxHierarchyBytes,'Invalid hierarchy size')
  const declaration=xml.match(/^\s*<\?xml\s+version=(?:"1\.0"|'1\.0')(?:\s+encoding=(?:"UTF-8"|'UTF-8'))?(?:\s+standalone=(?:"yes"|'yes'))?\s*\?>/)
  assert.ok(declaration,'Missing Android hierarchy XML declaration')
  let rest=xml.slice(declaration[0].length),root=false,closed=false,depth=0,count=0
  const matches=[]
  while(rest.trim()){
    // A fixed grammar: hierarchy and node tags only, no text/DTD/PI.
    const m=rest.match(/^\s*<(\/?)(hierarchy|node)(?=\s|\/?>)((?:\s+[A-Za-z_][A-Za-z0-9_.:-]*="[^"<>]*")*)\s*(\/?)>/)
    assert.ok(m,'Invalid Android hierarchy tag')
    rest=rest.slice(m[0].length)
    const [,end,name,raw,self]=m,attrs=Object.create(null)
    const atr=/\s+([A-Za-z_][A-Za-z0-9_.:-]*)="([^"<>]*)"/g
    for(const [,key,value] of raw.matchAll(atr)){
      assert.ok(!Object.hasOwn(attrs,key),'Duplicate Android hierarchy attribute')
      attrs[key]=value // Exact ASCII target labels require no XML entity decoding.
    }
    if(end){
      assert.ok(!self&&!raw,'Invalid closing Android hierarchy tag')
      if(name==='node'){assert.ok(root&&!closed&&depth>0,'Unbalanced hierarchy node');depth--}
      else{assert.ok(root&&!closed&&depth===0,'Unbalanced hierarchy root');closed=true}
      continue
    }
    if(name==='hierarchy'){
      assert.ok(!root&&!closed&&!self&&attrs.rotation==='0','Expected one portrait hierarchy root')
      root=true
      continue
    }
    assert.ok(root&&!closed&&++count<=10000&&depth<256,'Invalid hierarchy nesting or size')
    if(!self)depth++
    if(attrs.package!==pkg||(attrs.text!==label&&attrs['content-desc']!==label))continue
    matches.push(attrs)
  }
  assert.ok(root&&closed&&depth===0&&matches.length===1,'Expected exactly one native Save action')
  const a=matches[0]
  assert.ok(a.class==='android.widget.Button'&&a.enabled==='true'&&a.clickable==='true'&&a.password!=='true'&&a['visible-to-user']!=='false','Native Save action must be an enabled visible button')
  assert.ok([a.text,a['content-desc']].every(v=>v===undefined||v===''||v===label),'Ambiguous native Save label')
  const b=a.bounds?.match(/^\[(\d{1,5}),(\d{1,5})\]\[(\d{1,5}),(\d{1,5})\]$/)
  assert.ok(b,'Invalid native Save bounds')
  const [x,y,right,bottom]=b.slice(1).map(Number)
  assert.ok(right>x&&bottom>y&&right<=16384&&bottom<=16384,'Invalid native Save rectangle')
  return {x,y,width:right-x,height:bottom-y}
}
