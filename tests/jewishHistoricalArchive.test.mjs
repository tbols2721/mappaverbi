import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
const dir = new URL('../documents/jewish-historical/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('manifest.json', dir), 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const expected = {
  'mishnah-berakhot-1-en': 5,
  'mishnah-berakhot-4-he': 7,
  'mishnah-berakhot-6-he': 8,
  'mishnah-pesachim-10-en-1843-scan': 9,
  'mishnah-pesachim-10-he': 9,
  'mishnah-pesachim-4-en': 9,
  'mishnah-sanhedrin-1-he': 6,
  'mishnah-sanhedrin-4-he': 5,
  'mishnah-shabbat-2-en': 7,
  'mishnah-shabbat-7-he': 4,
  'mishnah-shekalim-1-he': 7,
  'mishnah-shekalim-3-he': 4,
  'mishnah-sukkah-4-en': 10,
  'mishnah-yoma-8-en': 8
};
function secureUrl(value) {
  const url = new URL(value);
  assert.equal(url.protocol, 'https:');
  assert.equal(url.username, '');
  assert.equal(url.password, '');
  assert.equal(url.port, '');
  assert.ok(['www.sefaria.org','archive.org','www.nli.org.il','wellcomecollection.org','www.deadseascrolls.org.il','data-5.iaa-dss.appspot.com','dss.collections.imj.org.il'].includes(url.hostname));
  return url;
}
test('Jewish historical archive is a bounded exact source-only inventory', () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.deepEqual(manifest.documents.map(d => d.id).sort(), Object.keys(expected).sort());
  const files = readdirSync(dir).sort();
  assert.deepEqual(files, ['README.md','manifest.json', ...Object.keys(expected).map(id => id+'.txt')].sort());
  assert.equal(manifest.documents.reduce((n,d) => n+d.sections.length, 0), 98);
  assert.ok(manifest.documents.reduce((n,d) => n+d.bytes, 0)<64*1024);
  for (const d of manifest.documents) {
    assert.equal(d.path,d.id+'.txt');
    assert.match(d.id,/^mishnah-[a-z0-9-]+$/);
    assert.equal(lstatSync(new URL(d.path, dir)).isFile(), true);
    assert.match(d.sourceSha256,/^[a-f0-9]{64}$/);
    assert.match(d.rights,/^Public Domain/);
    secureUrl(d.sourceUrl); secureUrl(d.sourceScan); secureUrl(d.rightsUrl);
    if (d.id.endsWith('1843-scan')) {
      assert.equal(d.sourceSha256, '562790dca525cdd3b744d10d691fa259f26c081a73133fd2d73395ecf8a98022');
      assert.equal(d.year,1843); assert.match(d.locator,/printed pages 122–125/);
      assert.equal(d.sourceScan,'https://archive.org/details/b29341371');
    } else {
      const url=secureUrl(d.sourceUrl);
      assert.equal(url.searchParams.get('context'),'0');
      assert.equal(url.searchParams.get(d.language==='en'?'ven':'vhe'),d.sourceVersion);
      assert.equal(url.searchParams.has(d.language==='en'?'vhe':'ven'),false);
      if (d.language==='en') {
        assert.equal(d.year,1843); assert.equal(d.sourceVersion,'Eighteen Treatises from the Mishna');
        assert.match(d.sourceVersionUrl,/^http:\/\/www\.sacred-texts\.com\/jud\/etm\/(?:index|etm002)\.htm$/);
        assert.match(d.notes,/1845/);
      } else {
        assert.equal(d.language,'he');assert.equal(d.year,1913);assert.equal(d.translator,null);
        assert.equal(d.sourceVersion,'Mishnah, ed. Romm, Vilna 1913');secureUrl(d.sourceVersionUrl);
      }
    }
    assert.equal(d.sections.length,expected[d.id]);
  }
});
test('every immutable source section matches its own locator and exact plaintext hash', () => {
  for (const d of manifest.documents) {
    const raw=readFileSync(new URL(d.path,dir)), body=new TextDecoder('utf-8',{fatal:true}).decode(raw);
    assert.equal(raw.length,d.bytes);assert.equal(hash(raw),d.sha256);
    assert.doesNotMatch(body,/[^\n\P{C}]/u);
    assert.doesNotMatch(body,/<[^>]*>/);
    assert.ok(body.endsWith('\n'));
    const sections=body.trimEnd().split('\n\n');
    assert.equal(sections.length,d.sections.length);
    for (let i=0;i<sections.length;i++) {
      const [locator,text,...extra]=sections[i].split('\n'), expectedSection=d.sections[i];
      assert.equal(extra.length,0);assert.ok(text.length>20);
      assert.equal(locator,expectedSection.locator);
      assert.ok(locator.endsWith(d.id.endsWith('1843-scan')?'§ '+(i+1):':'+(i+1)));
      assert.equal(Buffer.byteLength(text),expectedSection.bytes);
      assert.equal(hash(Buffer.from(text)),expectedSection.sha256);
    }
    if (d.language==='he') assert.match(body,/\p{Script=Hebrew}/u);
  }
});
test('unverified Second Temple materials and historical alternate editions stay link-only', () => {
  assert.deepEqual(manifest.linkOnly.map(x=>x.id).sort(),['community-rule','dead-sea-scrolls','sanhedrin-danby']);
  for (const link of manifest.linkOnly) {
    secureUrl(link.sourceUrl); if (link.rightsUrl) secureUrl(link.rightsUrl);
    assert.ok(link.reason.length>30); assert.equal(Object.hasOwn(link,'path'),false);
  }
});
