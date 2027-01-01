import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {churchDocuments,churchDocumentEditions} from '../src/churchDocuments.js';
import {councils} from '../src/councils.js';
import fathers from '../src/fathers.js';

const find = id => churchDocuments.find(doc => doc.id === id);
const body = doc => doc.sections.map(section => section.text).join('\n\n');
const ids = values => values.map(x => x.id);
const expected = {
  'council-nicaea-canons':20, 'council-constantinople-canons':4, 'council-constantinople-later-canons':3,
  'council-ephesus-canons':9, 'council-ephesus-cyril-anathematisms':12,
  'council-chalcedon-canons':28, 'council-chalcedon-later-extracts':2,
  'council-constantinople-ii-capitula':14, 'council-nicaea-ii-canons':22,
  'father-ignatius-epistle-ephesians':22, 'father-ignatius-epistle-magnesians':16,
  'father-ignatius-epistle-trallians':14, 'father-ignatius-epistle-romans':11,
  'father-ignatius-epistle-philadelphians':12, 'father-ignatius-epistle-smyrnaeans':14,
  'father-ignatius-epistle-polycarp':9
};
test('each first-seven council and Ignatius has actual offline source text',()=>{
  assert.equal(churchDocuments.length,32);
  assert.equal(new Set(ids(churchDocuments)).size,32);
  assert.deepEqual(new Set(churchDocuments.map(x=>x.ownerId)),new Set([...ids(councils).slice(0,7),'ignatius']));
  assert.ok(fathers.some(x=>x.id==='ignatius'));
  assert.equal(churchDocuments.flatMap(x=>x.sections).length,321);
  for(const [id,count] of Object.entries(expected)) assert.equal(find(id).sections.length,count,id);
  assert.equal(find('council-nicaea-canons').sections[19].id,'canon-20');
  assert.equal(find('council-chalcedon-later-extracts').sections[0].id,'canon-29');
  for(const doc of churchDocuments.filter(x=>x.ownerId==='ignatius')){
    assert.equal(doc.sections[0].id,'salutation');
    assert.equal(doc.sections[0].title,'Salutation');
    assert.equal(doc.sections.at(-1).id,'chapter-'+String(doc.sections.length-1).padStart(2,'0'));
  }
});
test('sources have precise stable locators and old public-domain editions',()=>{
  assert.equal(churchDocumentEditions['npnf2-xiv-1900'].year,1900);
  assert.equal(churchDocumentEditions['anf-i-1887'].year,1887);
  for(const edition of Object.values(churchDocumentEditions)){
    assert.match(edition.rights,/^Public domain/);
    assert.ok(edition.editor);
    assert.equal(new URL(edition.transcriptionUrl).hostname,'www.ccel.org');
    assert.equal(new URL(edition.sourceUrl).hostname,'archive.org');
  }
  for(const doc of churchDocuments){
    assert.match(doc.id,/^[a-z0-9-]+$/);
    assert.ok(churchDocumentEditions[doc.editionId]);
    assert.match(doc.locator,/^pp?\. \d+(?:–\d+)?$/);
    assert.match(doc.sourceUrl,/^https:\/\/archive\.org\/details\/(?:sevenecumenicalc00perc|antenicenefathers01robe)\/page\/n\d+\/mode\/1up$/);
    assert.ok(doc.notes.length>25);
    assert.ok(['complete','excerpt'].includes(doc.completeness));
    assert.equal(new Set(ids(doc.sections)).size,doc.sections.length);
    for(const s of doc.sections){
      assert.match(s.id,/^[a-z0-9-]+$/);
      assert.match(s.locator,/^pp?\. \d+(?:–\d+)?; [a-z.]+-p\d+/);
      assert.ok(s.text.trim().length>=10,doc.id+'/'+s.id);
      assert.doesNotMatch(s.text,/<\/?(?:div|span|script|p|note)\b|Ancient Epitome|\bCCEL Staff\b/i);
    }
  }
});
test('preserve distinction between transmitted records and excerpts or later attributions',()=>{
  assert.match(body(find('council-nicaea-creed')),/begotten .*not made/);
  assert.match(body(find('council-nicaea-creed')),/anathematizes them\.$/);
  assert.match(body(find('council-nicaea-synodal-letter')),/assembled at Nicea through/);
  assert.match(find('council-nicaea-canons').notes,/No complete minutes/);
  assert.match(find('council-constantinople-later-canons').notes,/Not confidently original/);
  assert.match(find('council-constantinople-letter-382').notes,/not a letter issued by the 381/);
  assert.match(find('council-chalcedon-canons').notes,/not ratified by Pope Leo I/);
  for(const id of ['council-chalcedon-definition','council-constantinople-iii-definition','council-nicaea-ii-definition','council-chalcedon-later-extracts','council-constantinople-iii-sentence']){
    assert.equal(find(id).completeness,'excerpt');
  }
  assert.match(body(find('council-chalcedon-definition')),/We believe in one God, etc\./);
  assert.match(body(find('council-nicaea-ii-definition')),/We believe…life of the world to come/);
  for(const d of churchDocuments.filter(x=>x.ownerId==='ignatius')){
    assert.match(d.notes,/middle recension/);
    assert.match(d.notes,/Excludes the expanded longer recension/);
  }
  assert.match(find('father-ignatius-epistle-ephesians').sections[20].text,/If Jesus Christ shall graciously permit me/);
});
test('offline anthology exact reviewed text digest and bounded size',()=>{
  const canonical=churchDocuments.map(d=>[d.id,d.sections.map(s=>[s.id,s.text,s.locator])]);
  assert.ok(Buffer.byteLength(JSON.stringify(churchDocuments))<400000);
  assert.equal(createHash('sha256').update(JSON.stringify(canonical)).digest('hex'),'23aabedffc6fc8732540a979022f16e98b89e5f107051ab04cef8a20fa858793');
});

test('small synchronous index is exact derived metadata and text loads only by known document',async()=>{
  const index=await import('../src/churchDocumentIndex.js')
  const {loadChurchDocument}=await import('../src/churchDocumentLoader.js')
  const expected=churchDocuments.map(doc=>({...doc,sections:doc.sections.map(({text,...meta})=>meta)}))
  assert.deepEqual(index.churchDocuments,expected)
  assert.deepEqual(index.churchDocumentEditions,churchDocumentEditions)
  for(const doc of churchDocuments)assert.equal(await loadChurchDocument(doc.id),doc)
  await assert.rejects(loadChurchDocument('../unknown'))
  await assert.rejects(loadChurchDocument('__proto__'))
})
