import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {privacyContent,supportContent} from '../src/privacyContent.js'
import {policyFiles,renderPolicy} from '../scripts/render-policy.mjs'
const text=sections=>sections.flatMap(s=>[s.title,...s.body]).join('\n')

test('public pages exactly reproduce the in-app disclosure and require no scripts or remote assets',()=>{
  for(const [name,title,sections] of policyFiles){
    const html=readFileSync(new URL('../public/'+name,import.meta.url),'utf8')
    assert.equal(html,renderPolicy(title,sections),'regenerate with node scripts/render-policy.mjs')
    assert.doesNotMatch(html,/<script\b|<iframe\b|<img\b|<form\b|\bsrc=/i)
    assert.match(html,/Content-Security-Policy/)
    assert.deepEqual([...html.matchAll(/<link[^>]*href="([^"]+)"/g)].map(x=>x[1]),['./policy.css'])
    assert.match(html,/name="referrer" content="no-referrer"/)
    for(const section of sections)for(const [label,href] of section.links||[]){
      assert.ok(label.length>0)
      assert.match(href,/^(https:\/\/|\.\/)/)
    }
  }
})
test('privacy notice explains local sensitive records and user-directed external data flows',()=>{
  const body=text(privacyContent)
  for(const term of [/personal notes/,/Religious study records can be sensitive/,/not encrypted by the app/,/no account, sign-in, advertising, analytics/,/does not automatically send/,/GitHub Pages logs visitor IP/,/clipboard/,/share service/,/cache/,/default English voice/,/not included in the journal backup/,/same origin/,/cannot erase previously shared/]) assert.match(body,term)
  assert.doesNotMatch(body,/zero data|fully encrypted|never leaves your device/i)
  assert.match(text(supportContent),/Issues and comments are public/)
  assert.match(text(supportContent),/Do not post personal notes/)
  assert.match(text(supportContent),/does not grant an application-wide license/)
  assert.equal(supportContent[0].links[0][1],'https://github.com/tbols2721/mappaverbi/issues')
})
