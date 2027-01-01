import test from 'node:test'
import assert from 'node:assert/strict'
import {markdownText,literalNote,citationUrl,sourceCitation} from '../src/researchExport.js'
test('Markdown export notes remain literal and citation labels cannot escape escaping',()=>{
  const raw='Synthetic note.\r\n![image](https://example.invalid/pixel)\n<script>literal</script>'
  assert.equal(literalNote(raw),'    Synthetic note.\n    ![image](https://example.invalid/pixel)\n    <script>literal</script>')
  assert.equal(markdownText('\\!<img>[x](y)'),'\\\\\\!&lt;img&gt;\\[x\\]\\(y\\)')
  assert.equal(sourceCitation('Source [title]','https://example.invalid/source'),'- Source \\[title\\]: <https://example.invalid/source>')
})
test('only bounded HTTPS citations without credentials or control characters enter export',()=>{
  for(const url of ['javascript:alert(1)','http://example.invalid','https://user:pass@example.invalid','https://user@example.invalid','https://example.invalid/\nnext','https://example.invalid/'+('x'.repeat(3000)),undefined])assert.equal(citationUrl(url),null)
  assert.equal(sourceCitation('untrusted','https://user:pass@example.invalid'),null)
  assert.equal(citationUrl('HTTPS://Example.invalid/source'),'https://example.invalid/source')
})
