// Fixed public locator tokens. Section ordinals are archive-local, not
// ancient verse numbers. Only these tokens can select a bundled asset.
export const archiveSectionCounts=Object.freeze({
  'antiquities-18':9,'antiquities-20':11,'war-2-8-9':2,'war-5-5':1,'embassy-38':1,
  'annals-15-44':1,'claudius-25':1,'nero-16':1,'letters-10-96-97':2,
  'mishnah-berakhot-1-en':5,'mishnah-berakhot-4-he':7,'mishnah-berakhot-6-he':8,
  'mishnah-pesachim-10-en-1843-scan':9,'mishnah-pesachim-10-he':9,'mishnah-pesachim-4-en':9,
  'mishnah-sanhedrin-1-he':6,'mishnah-sanhedrin-4-he':5,'mishnah-shabbat-2-en':7,
  'mishnah-shabbat-7-he':4,'mishnah-shekalim-1-he':7,'mishnah-shekalim-3-he':4,
  'mishnah-sukkah-4-en':10,'mishnah-yoma-8-en':8
})
export const validArchiveId=id=>typeof id==='string'&&Object.hasOwn(archiveSectionCounts,id)
export function archiveSection(id,section){
  if(!validArchiveId(id))return undefined
  const n=typeof section==='string'&&/^\d{1,2}$/.test(section)?Number(section):section
  return Number.isSafeInteger(n)&&n>=1&&n<=archiveSectionCounts[id]?n:1
}
const target=(archiveId,archivePart,label)=>Object.freeze({archiveId,archivePart,label})
// These are reading links to independently identified source editions, not
// claims that the archive uses the same translation as the evidence card.
const evidenceLinks=Object.freeze({
  'josephus-james':target('antiquities-20',9,'Josephus · Antiquities XX.9 (Whiston)'),
  'josephus-testimonium':target('antiquities-18',3,'Josephus · Antiquities XVIII.3 (disputed transmission)'),
  'josephus-baptist':target('antiquities-18',5,'Josephus · Antiquities XVIII.5 (Whiston)'),
  'tacitus-christus':target('annals-15-44',1,'Tacitus · Annals XV.44 (Church and Brodribb)'),
  'suetonius-claudius':target('claudius-25',1,'Suetonius · Claudius XXV (Thomson/Forester)'),
  'suetonius-nero':target('nero-16',1,'Suetonius · Nero XVI (Thomson/Forester)'),
  'pliny-trajan':target('letters-10-96-97',1,'Pliny and Trajan · Letters X.96–97 (Melmoth/Bosanquet)'),
  'philo-pilate':target('embassy-38',1,'Philo · Embassy XXXVIII (Yonge)')
})
export const archiveForEvidence=id=>Object.hasOwn(evidenceLinks,id)?evidenceLinks[id]:undefined
// A bounded contextual reading sample; no inference by shared words or
// assumed verse-number equivalence. Caller supplies verified traditional ID.
const passageLinks=Object.freeze({
  'Luke.3.1':evidenceLinks['philo-pilate'],
  'Matt.14.3':evidenceLinks['josephus-baptist'],'Mark.6.17':evidenceLinks['josephus-baptist'],
  'Gal.1.19':evidenceLinks['josephus-james'],'Acts.18.2':evidenceLinks['suetonius-claudius'],
  'Exod.12.8':target('mishnah-pesachim-10-en-1843-scan',5,'Mishnah · Pesachim X.5 (later compilation; 1843 translation)'),
  'Matt.26.17':target('mishnah-pesachim-10-en-1843-scan',1,'Mishnah · Pesachim X (later compilation; 1843 translation)'),
  'Lev.16.29':target('mishnah-yoma-8-en',1,'Mishnah · Yoma 8 (later compilation)')
})
export const archiveForPassage=id=>Object.hasOwn(passageLinks,id)?passageLinks[id]:undefined
