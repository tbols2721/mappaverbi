// Independent Bible study companion to The Chosen, not a transcript or an
// official guide. No episode dialogue, video, imagery or study-guide text.
// Official metadata means the show's published Related Scripture field;
// all card explanations and reflection questions are editorial and original.
// Check dates use the local calendar date of the source review (US Central).
import { versions } from './scripture.js'

export const studyAlongRelationLabels = Object.freeze({
  'official-related': 'Official related Scripture',
  'suggested-context': 'Suggested Scripture context',
  'jewish-prayer': 'Jewish prayer and practice',
  'catholic-interpretation': 'Catholic interpretation',
})

const checked = '2026-12-31'
const source = (label, url, kind) => ({ label, url, kind, checked })
const bible = (label, path) => source('USCCB · ' + label, 'https://bible.usccb.org/bible/' + path, 'scripture')
const watch = 'https://watch.thechosen.tv/'
const episodePages = [
  'video/184683594334?language=en',
  'episode/season-1-episode-2-shabbat',
  'episode/season-1-episode-3-jesus-loves-the-little-children',
  'episode/season-1-episode-4-the-rock-on-which-it-is-built',
  'episode/season-1-episode-5-the-wedding-gift',
  'episode/season-1-episode-6-indescribable-compassion',
  'video/184683594340',
  'video/184683594341',
]
const episodeTitles = [
  'I Have Called You By Name',
  'Shabbat',
  'Jesus Loves The Little Children',
  'The Rock On Which It Is Built',
  'The Wedding Gift',
  'Indescribable Compassion',
  'Invitations',
  'I Am He',
]
const episodeId = n => 'chosen-s1e' + n
const officialId = n => episodeId(n) + '-source'
const roundtableId = n => episodeId(n) + '-roundtable'

export const studyAlongSources = {
  'chosen-season-1': source('The Chosen · Season 1 episode and Roundtable directory', watch + 'season/season-1', 'official-catalog'),
  ...Object.fromEntries(episodePages.map((path,i) => [officialId(i+1),
    source('The Chosen · S1 E' + (i+1) + ' · ' + episodeTitles[i], watch + path, 'official-episode')])),
  // The remaining Roundtables are individually listed in the official season
  // directory. Their direct video URLs were not independently resolved.
  ...Object.fromEntries(episodePages.map((_,i) => [roundtableId(i+1),
    source('The Chosen · Bible Roundtable S1 E' + (i+1) + (i ? ' (season directory)' : ''),
      watch + (i ? 'season/season-1' : 'video/184683594371'), 'official-roundtable')])),
  'bib-isa-43': bible('Isaiah 43', 'isaiah/43'),
  'bib-luke-8': bible('Luke 8', 'luke/8'),
  'bib-exod-20': bible('Exodus 20', 'exodus/20'),
  'bib-deut-5': bible('Deuteronomy 5', 'deuteronomy/5'),
  'bib-mark-2': bible('Mark 2', 'mark/2'),
  'bib-mark-10': bible('Mark 10', 'mark/10'),
  'bib-matt-19': bible('Matthew 19', 'matthew/19'),
  'bib-luke-18': bible('Luke 18', 'luke/18'),
  'bib-deut-6': bible('Deuteronomy 6', 'deuteronomy/6'),
  'bib-john-1': bible('John 1', 'john/1'),
  'bib-luke-5': bible('Luke 5', 'luke/5'),
  'bib-luke-2': bible('Luke 2', 'luke/2'),
  'bib-john-2': bible('John 2', 'john/2'),
  'bib-mark-1': bible('Mark 1', 'mark/1'),
  'bib-num-21': bible('Numbers 21', 'numbers/21'),
  'bib-john-3': bible('John 3', 'john/3'),
  'bib-matt-9': bible('Matthew 9', 'matthew/9'),
  'bib-john-4': bible('John 4', 'john/4'),
  'mishnah-berakhot-8-1': source('Mishnah Berakhot 8:1 · Sefaria',
    'https://www.sefaria.org/Mishnah_Berakhot.8.1?with=all', 'jewish-text'),
  'mishnah-berakhot-1-1-2': source('Mishnah Berakhot 1:1–2 · Sefaria',
    'https://www.sefaria.org/Mishnah_Berakhot.1.1-2', 'jewish-text'),
  'ccc-1613': source('Catechism of the Catholic Church §1613 · Marriage',
    'https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_three/article_7/i_marriage_in_gods_plan.index.html', 'catholic-teaching'),
  'ccc-115-117': source('Catechism of the Catholic Church §§115–117 · Senses of Scripture',
    'https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iii_the_holy_spirit%2C_interpreter_of_scripture.html', 'catholic-teaching'),
}

// All pilot references share verse numbering in the five bundled editions.
// A future reference with different numbering must carry audited edition
// mappings rather than reuse an apparently similar numbered verse.
const ref = (label, startId, endId = startId) => ({ label, startId, endId })
const card = (id, title, type, body, question, references, sourceIds) => ({
  id, title, type, body, question, references, sourceIds,
  confidence: type === 'official-related' ? 'official' : 'contextual',
})
const official = (n, title, body, question, references, bibleSources) =>
  card(episodeId(n) + '-related', title, 'official-related', body, question, references, [officialId(n), ...bibleSources])
const suggested = (n, title, body, question, references, sourceIds) =>
  card(episodeId(n) + '-context', title, 'suggested-context', body, question, references, sourceIds)
const episode = (n, summary, tags, cards) => ({
  id: episodeId(n), season: 1, episode: n, title: episodeTitles[n-1],
  summary, episodeSource: officialId(n), roundtableSource: roundtableId(n), tags, cards,
})

export const studyAlongEpisodes = [
  episode(1, 'Begin with the promise to Israel, then read a Gospel account of Mary Magdalene.', ['Calling', 'Mercy', 'Mary Magdalene'], [
    official(1, 'God calls Israel by name',
      'Isaiah addresses Jacob and Israel with a promise of deliverance. Start with that setting before applying the passage to an individual.',
      'Who receives the promise in the text, and how does God explain their relationship?',
      [ref('Isaiah 43:1', 'Isa.43.1')], ['bib-isa-43']),
    suggested(1, 'Mary Magdalene among the followers',
      'Luke describes women who travel with Jesus and sustain his ministry, including Mary Magdalene. The Gospel says she had been freed from seven demons, but does not give the detailed story of her deliverance.',
      'What does Luke say about Mary, and what does he leave untold?',
      [ref('Luke 8:1–3', 'Luke.8.1', 'Luke.8.3')], ['bib-luke-8']),
  ]),
  episode(2, 'Explore Sabbath rest, its place in Israel’s covenant and the later Jewish record of blessings.', ['Sabbath', 'Prayer', 'Covenant'], [
    official(2, 'A day set apart',
      'Exodus roots Sabbath rest in God’s creation. The command includes people and animals whose work might otherwise go unnoticed.',
      'Make a list of those who receive rest in this command. Why might that list matter?',
      [ref('Exodus 20:8–11', 'Exod.20.8', 'Exod.20.11')], ['bib-exod-20']),
    suggested(2, 'Rest, liberation and mercy',
      'Deuteronomy connects Sabbath rest to Israel’s release from slavery. Mark records a dispute about Sabbath practice. These readings offer distinct Scriptural contexts, not a claim that a particular dispute is in this episode.',
      'What reason for Sabbath rest does Deuteronomy add, and what question about its purpose does Mark raise?',
      [ref('Deuteronomy 5:12–15', 'Deut.5.12', 'Deut.5.15'), ref('Mark 2:23–28', 'Mark.2.23', 'Mark.2.28')],
      ['bib-deut-5', 'bib-mark-2']),
    card('chosen-s1e2-kiddush', 'Kiddush and the sanctification of time', 'jewish-prayer',
      'Kiddush is the Jewish practice of sanctifying the Sabbath or a festival with a blessing. Mishnah Berakhot 8:1 preserves a dispute between the schools of Shammai and Hillel about the order of the day and wine blessings. The Mishnah was compiled around 200 CE; it attests a received practice but cannot establish the exact words or sequence used in a particular home during Jesus’ lifetime. No episode prayer is transcribed here.',
      'How does a spoken blessing help distinguish sacred time from ordinary time?',
      [ref('Exodus 20:8–11', 'Exod.20.8', 'Exod.20.11')], ['bib-exod-20', 'mishnah-berakhot-8-1']),
  ]),
  episode(3, 'Study the Gospel encounters with children and the Jewish tradition of teaching the Shema.', ['Children', 'Kingdom', 'Prayer'], [
    official(3, 'Receiving the kingdom',
      'In Mark, people bring children to Jesus, the disciples object, and Jesus welcomes them. Read the whole encounter, including his instruction about receiving the kingdom.',
      'What changes between the disciples’ response and Jesus’ response?',
      [ref('Mark 10:13–16', 'Mark.10.13', 'Mark.10.16')], ['bib-mark-10']),
    suggested(3, 'Read the three Gospel accounts',
      'Matthew and Luke record parallel encounters with children. Compare the details and the teaching in each account, without treating them as three separate episodes of the television story.',
      'Which details are shared, and which details does each evangelist emphasize?',
      [ref('Matthew 19:13–15', 'Matt.19.13', 'Matt.19.15'), ref('Luke 18:15–17', 'Luke.18.15', 'Luke.18.17')],
      ['bib-matt-19', 'bib-luke-18']),
    card('chosen-s1e3-shema', 'The Shema: teaching and remembering', 'jewish-prayer',
      'Deuteronomy 6 joins confession of God’s oneness, love of God and teaching children through the day. Mishnah Berakhot 1:1–2 later records discussion of the evening and morning recitation of the Shema. The ancient Torah passage is distinct from the later written record of its prayer schedule. Neither establishes the precise words spoken in the show.',
      'Which ordinary times and places does Deuteronomy name for teaching these words?',
      [ref('Deuteronomy 6:4–9', 'Deut.6.4', 'Deut.6.9')], ['bib-deut-6', 'mishnah-berakhot-1-1-2']),
  ]),
  episode(4, 'Read two accounts of discipleship, encounter and vocation.', ['Simon Peter', 'Discipleship', 'Vocation'], [
    official(4, 'Andrew introduces his brother',
      'John identifies Andrew among the followers and describes his meeting with Simon. Notice what Andrew has learned and how he passes it on.',
      'What is Andrew’s part in Simon’s encounter with Jesus?',
      [ref('John 1:40–41', 'John.1.40', 'John.1.41')], ['bib-john-1']),
    suggested(4, 'A call beside the lake',
      'In Luke, Jesus teaches from a boat, directs a difficult fishing effort and calls Simon to a different kind of work. Compare Luke’s account with the encounter in John without imposing one exact harmonized chronology.',
      'How does Simon’s response change after the catch, and what does he leave behind?',
      [ref('Luke 5:1–11', 'Luke.5.1', 'Luke.5.11')], ['bib-luke-5']),
  ]),
  episode(5, 'Read the Temple account and the wedding at Cana; then consider a Catholic reading of marriage.', ['Cana', 'Mary', 'Marriage'], [
    official(5, 'A visit to the Temple',
      'Luke presents Jesus at age twelve within a family pilgrimage to Jerusalem. The questions of Mary and Jesus place his family life beside his relationship to the Father.',
      'What do the parents seek, and how does Jesus explain where they found him?',
      [ref('Luke 2:41–49', 'Luke.2.41', 'Luke.2.49')], ['bib-luke-2']),
    suggested(5, 'The first sign at Cana',
      'John describes a wedding where the supply of wine fails. Mary brings the need to Jesus; the sign follows his instruction to the servants. John tells us what the sign reveals and how the disciples respond.',
      'Follow the actions of Mary, the servants and Jesus. Which details tell you what the sign means?',
      [ref('John 2:1–11', 'John.2.1', 'John.2.11')], ['bib-john-2']),
    card('chosen-s1e5-catholic-marriage', 'Cana and Christian marriage', 'catholic-interpretation',
      'The Catholic Catechism (§1613) sees Jesus’ presence at Cana as affirming the goodness of marriage and pointing to his presence in Christian marriage. That sacramental reading is a Catholic interpretation of John, not a claim about the screenwriters’ intention.',
      'What does the Catechism draw from Jesus’ presence at an ordinary human celebration, beyond the miracle itself?',
      [ref('John 2:1–11', 'John.2.1', 'John.2.11')], ['bib-john-2', 'ccc-1613']),
  ]),
  episode(6, 'Study two healing accounts in Mark and the relationship between compassion and forgiveness.', ['Healing', 'Compassion', 'Forgiveness'], [
    official(6, 'Jesus touches a person in need',
      'A man with a serious skin disease appeals to Jesus in Mark. Jesus responds and instructs the man to follow the prescribed process with a priest. Read the encounter in its own setting; the ancient description is not a modern medical diagnosis.',
      'Which actions show compassion, and what does Jesus ask the man to do next?',
      [ref('Mark 1:40–44', 'Mark.1.40', 'Mark.1.44')], ['bib-mark-1']),
    suggested(6, 'Forgiveness and healing',
      'Mark next tells of a paralyzed man whose companions bring him to Jesus despite a crowded house. The account connects their faith, a dispute over forgiveness and the man’s healing.',
      'Why do the companions’ actions matter, and what question about Jesus’ authority emerges?',
      [ref('Mark 2:1–12', 'Mark.2.1', 'Mark.2.12')], ['bib-mark-2']),
  ]),
  episode(7, 'Follow the wilderness account and the connection Jesus makes in his conversation with Nicodemus.', ['Nicodemus', 'Faith', 'New birth'], [
    official(7, 'A sign in the wilderness',
      'Numbers recounts Israel’s complaint, the danger of serpents, Moses’ intercession and God’s provision of a means to recover. Read the events in the order given.',
      'What changes in the community’s response between the complaint and the request to Moses?',
      [ref('Numbers 21:4–9', 'Num.21.4', 'Num.21.9')], ['bib-num-21']),
    suggested(7, 'A night conversation',
      'John describes Nicodemus approaching Jesus and their conversation about birth from above, the Spirit, belief and light. John 3:14–15 explicitly refers to Moses’ action in the wilderness.',
      'Where does Nicodemus misunderstand, and how does Jesus use an earlier Scriptural event to explain his mission?',
      [ref('John 3:1–21', 'John.3.1', 'John.3.21')], ['bib-john-3', 'bib-num-21']),
    card('chosen-s1e7-catholic-typology', 'The wilderness sign and the Cross', 'catholic-interpretation',
      'Catholic interpretation distinguishes the meaning of the older text in its own setting from its spiritual significance in Christ (§§115–117). John itself makes the connection to Moses’ sign. This is a documented Scriptural connection and a Catholic typological reading, not evidence for a separate historical event or an exact television scene.',
      'Read Numbers and John together. What stays the same in the image, and what new meaning does John give it?',
      [ref('Numbers 21:4–9', 'Num.21.4', 'Num.21.9'), ref('John 3:14–15', 'John.3.14', 'John.3.15')],
      ['bib-num-21', 'bib-john-3', 'ccc-115-117']),
  ]),
  episode(8, 'Compare Jesus’ meal with tax collectors and his conversation with the Samaritan woman.', ['Matthew', 'Mercy', 'Living water'], [
    official(8, 'A meal with unexpected guests',
      'Matthew records questions about Jesus eating with tax collectors and others regarded as sinners. His reply draws on the relationship between mercy and sacrifice.',
      'What does the image of a physician contribute to Jesus’ answer?',
      [ref('Matthew 9:10–13', 'Matt.9.10', 'Matt.9.13')], ['bib-matt-9']),
    suggested(8, 'The conversation at the well',
      'John describes a conversation between Jesus and a Samaritan woman, moving from ordinary water to worship and the Messiah. The account closes with the response of other Samaritans. These are Gospel details, not a scene transcript.',
      'Trace the woman’s questions and descriptions of Jesus. What changes from the opening encounter to the response of the town?',
      [ref('John 4:1–42', 'John.4.1', 'John.4.42')], ['bib-john-4']),
  ]),
]

// Exact row resolution for a named edition. Do not call editionFor(), parallel()
// or step(): Study Along must not silently choose a different passage or edition.
// All current ranges are within a chapter; a malformed range fails closed.
// An explicitly absent mapping is distinct from a missing verse in the
// corpus. Never silently resolve the base label in an incompatible numbering.
export function referenceForEdition(reference, edition) {
  if (typeof edition !== 'string' || !Object.hasOwn(versions, edition)) throw new RangeError('Unknown Study Along edition.')
  if (!reference || typeof reference !== 'object') throw new RangeError('Invalid Study Along reference.')
  if (!Object.hasOwn(reference,'editionRanges')) return reference
  const mapping=reference.editionRanges
  if(!mapping || !Object.hasOwn(mapping,edition)) throw new RangeError('Missing Study Along edition mapping.')
  const selected=mapping[edition]
  if(selected===null)return null
  if(!selected || typeof selected.label!=='string' || !selected.label.trim())throw new RangeError('Invalid Study Along edition mapping.')
  return selected
}
export function resolveStudyAlongReference(db, reference, edition) {
  reference=referenceForEdition(reference,edition)
  if(reference===null)return {available:false,rows:[],missingIds:[]}
  if (typeof edition !== 'string' || !Object.hasOwn(versions, edition)) throw new RangeError('Unknown Study Along edition.')
  const pattern = /^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/
  if (!reference || typeof reference.startId !== 'string' || typeof reference.endId !== 'string' ||
      !pattern.test(reference.startId) || !pattern.test(reference.endId)) {
    throw new RangeError('Invalid Study Along reference.')
  }
  const start = db.get(reference.startId), end = db.get(reference.endId)
  if (!start || !end || start.ci !== end.ci || start.n > end.n) {
    throw new RangeError('Invalid Study Along reference range.')
  }
  const chapter = db.chapters[start.ci]
  const rows = chapter.rows.slice(start.n-1, end.n)
  if (rows.length !== end.n-start.n+1 || rows[0]?.id !== start.id || rows.at(-1)?.id !== end.id) {
    throw new RangeError('Invalid Study Along reference rows.')
  }
  const missingIds = rows.filter(row => typeof row[edition] !== 'string' || !row[edition].trim()).map(row => row.id)
  return { available: missingIds.length === 0, rows: missingIds.length ? [] : rows, missingIds }
}
