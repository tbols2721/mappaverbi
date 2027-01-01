// Original descriptions of selected names in the Catholic textual tradition.
// Native row IDs and exact public-domain edition surfaces, not inferred cross-edition numbering.
const sources=Object.freeze([
  {
    "id": "drc",
    "label": "Douay–Rheims, Challoner revision · eBible edition information",
    "url": "https://ebible.org/engDRA/copyright.htm",
    "license": "public domain"
  },
  {
    "id": "vul",
    "label": "Clementine Vulgate · eBible edition information",
    "url": "https://ebible.org/latVUC/copyright.htm",
    "license": "public domain"
  },
  {
    "id": "cpdv",
    "label": "Catholic Public Domain Version · translator’s version information",
    "url": "https://sacredbible.org/catholic/version.htm",
    "license": "public domain"
  },
  {
    "id": "corpus",
    "label": "Pinned Scrollmapper source corpus · see app NOTICES",
    "url": "https://github.com/scrollmapper/bible_databases/tree/59b18c5af5845728c275d5b7178ad0d024172b1f/formats/csv",
    "license": "link-only"
  }
])
const bookContext={
  Tob:{id:'usccb-tobit',label:'USCCB · Introduction to Tobit (textual traditions)',url:'https://bible.usccb.org/bible/tobit/0',license:'link-only'},
  Jdt:{id:'usccb-judith',label:'USCCB · Introduction to Judith (literary and geographical setting)',url:'https://bible.usccb.org/bible/judith/0',license:'link-only'},
  Sir:{id:'usccb-sirach',label:'USCCB · Introduction to Sirach',url:'https://bible.usccb.org/bible/sirach/0',license:'link-only'}
}
const seleucid={id:'met-hellenistic-rulers',label:'Metropolitan Museum of Art · Hellenistic ruler list, Seleucid dynasty',url:'https://www.metmuseum.org/toah/hd/gkru/hd_gkru.htm',license:'link-only'}
const historicalRulers=new Set(['person-dc-antiochus-epiphanes','person-dc-antiochus-eupator','person-dc-demetrius-seleucus','person-dc-alexander-son-antiochus','person-dc-trypho'])
const diplomaticEnvoys=new Set(["person-dc-eupolemus-envoy","person-dc-jason-eleazar-envoy","person-dc-numenius-antiochus-envoy","person-dc-antipater-jason-envoy"])
const diplomaticChapter=ch=>({id:'usccb-1macc-'+ch,label:'USCCB · 1 Maccabees '+ch+' (NABRE text and notes; link only)',url:'https://bible.usccb.org/bible/1maccabees/'+ch,license:'link-only'})
function entitySources(e){
  const source=bookContext[e.references[0].sourceRef.split('.')[0]]
  return [...sources,...(source?[source]:[]),...(historicalRulers.has(e.id)?[seleucid]:[]),...(diplomaticEnvoys.has(e.id)?[...new Set(e.references.map(r=>r.sourceRef.split('.')[1]))].map(diplomaticChapter):[])]
}
export const curatedEntities=[
  {
    "id": "person-dc-tobit",
    "kind": "person",
    "name": "Tobit",
    "aliases": [
      "Tobias the elder",
      "Tobias"
    ],
    "description": "The narrative introduces an Israelite of Naphtali exiled to Nineveh. His wife is Anna; their son bears his name in the Douay–Rheims text.",
    "anchor": "Tobit 1:1 (DRC)",
    "sourceKey": "local-dc:person-dc-tobit",
    "references": [
      {
        "sourceRef": "Tob.1.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.1.1",
            "surface": "Tobias",
            "start": 0,
            "end": 6,
            "textLength": 183
          },
          "vul": {
            "verseId": "Tob.1.1",
            "surface": "Tobias",
            "start": 0,
            "end": 6,
            "textLength": 157
          },
          "cpdv": {
            "verseId": "Tob.1.1",
            "surface": "Tobit",
            "start": 0,
            "end": 5,
            "textLength": 180
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.1.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:9",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.1.9"
          },
          "vul": {
            "verseId": "Tob.1.9"
          },
          "cpdv": {
            "verseId": "Tob.1.9"
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.1.11",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:11",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.1.11"
          },
          "vul": {
            "verseId": "Tob.1.11"
          },
          "cpdv": {
            "verseId": "Tob.1.11"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-tobias",
    "kind": "person",
    "name": "Tobias the son",
    "aliases": [
      "Tobias",
      "Tobiah"
    ],
    "description": "Tobit’s son travels with Raphael and marries Sarah. Both father and son are called Tobias in the Douay–Rheims; their roles distinguish them.",
    "anchor": "Tobit 7:2 (DRC)",
    "sourceKey": "local-dc:person-dc-tobias",
    "references": [
      {
        "sourceRef": "Tob.7.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.7.2",
            "surface": "Tobias",
            "start": 24,
            "end": 30,
            "textLength": 95
          },
          "vul": {
            "verseId": "Tob.7.2",
            "surface": "Tobiam",
            "start": 11,
            "end": 17,
            "textLength": 93
          },
          "cpdv": {
            "verseId": "Tob.7.2",
            "surface": "Tobias",
            "start": 24,
            "end": 30,
            "textLength": 99
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.7.15",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:15",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.7.15"
          },
          "vul": {
            "verseId": "Tob.7.15"
          },
          "cpdv": {
            "verseId": "Tob.7.15"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-anna-tobit",
    "kind": "person",
    "name": "Anna, wife of Tobit",
    "aliases": [
      "Anna"
    ],
    "description": "The narrative names Anna as Tobit’s wife and mother of their son. She earns income by weaving after his loss of sight.",
    "anchor": "Tobit 1:9 (DRC)",
    "sourceKey": "local-dc:person-dc-anna-tobit",
    "references": [
      {
        "sourceRef": "Tob.1.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:9",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.1.9",
            "surface": "Anna",
            "start": 39,
            "end": 43,
            "textLength": 118
          },
          "vul": {
            "verseId": "Tob.1.9",
            "surface": "Annam",
            "start": 42,
            "end": 47,
            "textLength": 109
          },
          "cpdv": {
            "verseId": "Tob.1.9",
            "surface": "Anna",
            "start": 53,
            "end": 57,
            "textLength": 140
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.2.19",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 2:19",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.2.19"
          },
          "vul": {
            "verseId": "Tob.2.19"
          },
          "cpdv": {
            "verseId": "Tob.2.19"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-anna-raguel",
    "kind": "person",
    "name": "Anna, wife of Raguel",
    "aliases": [
      "Anna"
    ],
    "description": "The Vulgate tradition names Raguel’s wife Anna; Sarah is their daughter. She is distinct from Tobit’s wife.",
    "anchor": "Tobit 7:2 (DRC)",
    "sourceKey": "local-dc:person-dc-anna-raguel",
    "references": [
      {
        "sourceRef": "Tob.7.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.7.2",
            "surface": "Anna",
            "start": 40,
            "end": 44,
            "textLength": 95
          },
          "vul": {
            "verseId": "Tob.7.2",
            "surface": "Annæ",
            "start": 32,
            "end": 36,
            "textLength": 93
          },
          "cpdv": {
            "verseId": "Tob.7.2",
            "surface": "Anna",
            "start": 40,
            "end": 44,
            "textLength": 99
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.7.8",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:8",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.7.8"
          },
          "vul": {
            "verseId": "Tob.7.8"
          },
          "cpdv": {
            "verseId": "Tob.7.8"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-sarah-tobit",
    "kind": "person",
    "name": "Sarah, daughter of Raguel",
    "aliases": [
      "Sara",
      "Sarah"
    ],
    "description": "The story introduces Sarah as Raguel’s daughter and describes her distress over her previous husbands’ deaths. She marries Tobias.",
    "anchor": "Tobit 3:7 (DRC)",
    "sourceKey": "local-dc:person-dc-sarah-tobit",
    "references": [
      {
        "sourceRef": "Tob.3.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 3:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.3.7",
            "surface": "Sara",
            "start": 38,
            "end": 42,
            "textLength": 152
          },
          "vul": {
            "verseId": "Tob.3.7",
            "surface": "Sara",
            "start": 30,
            "end": 34,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Tob.3.7",
            "surface": "Sarah",
            "start": 42,
            "end": 47,
            "textLength": 165
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.7.15",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:15",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.7.15"
          },
          "vul": {
            "verseId": "Tob.7.15"
          },
          "cpdv": {
            "verseId": "Tob.7.15"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-raguel",
    "kind": "person",
    "name": "Raguel",
    "aliases": [
      "Raguelis"
    ],
    "description": "A relative of Tobit and father of Sarah, who receives Tobias and authorizes his marriage to her in the narrative.",
    "anchor": "Tobit 3:7 (DRC)",
    "sourceKey": "local-dc:person-dc-raguel",
    "references": [
      {
        "sourceRef": "Tob.3.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 3:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.3.7",
            "surface": "Raguel",
            "start": 55,
            "end": 61,
            "textLength": 152
          },
          "vul": {
            "verseId": "Tob.3.7",
            "surface": "Raguelis",
            "start": 41,
            "end": 49,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Tob.3.7",
            "surface": "Raguel",
            "start": 65,
            "end": 71,
            "textLength": 165
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.7.15",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 7:15",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.7.15"
          },
          "vul": {
            "verseId": "Tob.7.15"
          },
          "cpdv": {
            "verseId": "Tob.7.15"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-gabael",
    "kind": "person",
    "name": "Gabael",
    "aliases": [
      "Gabelus",
      "Gabelum"
    ],
    "description": "The borrower to whom Tobit entrusts money under a written agreement. Raphael subsequently retrieves it.",
    "anchor": "Tobit 1:17 (DRC)",
    "sourceKey": "local-dc:person-dc-gabael",
    "references": [
      {
        "sourceRef": "Tob.1.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.1.17",
            "surface": "Gabelus",
            "start": 58,
            "end": 65,
            "textLength": 166
          },
          "vul": {
            "verseId": "Tob.1.17",
            "surface": "Gabelum",
            "start": 34,
            "end": 41,
            "textLength": 135
          },
          "cpdv": {
            "verseId": "Tob.1.17",
            "surface": "Gabael",
            "start": 85,
            "end": 91,
            "textLength": 195
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.9.6",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 9:6",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.9.6"
          },
          "vul": {
            "verseId": "Tob.9.6"
          },
          "cpdv": {
            "verseId": "Tob.9.6"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-raphael",
    "kind": "person",
    "name": "Raphael",
    "aliases": [
      "Raphaël",
      "Azarias",
      "Azariah"
    ],
    "description": "The angel sent to answer Tobit and Sarah’s prayers. In the narrative he travels with Tobias under the name Azarias (Azariah in CPDV) and later reveals his identity.",
    "anchor": "Tobit 3:25 (DRC)",
    "sourceKey": "local-dc:person-dc-raphael",
    "references": [
      {
        "sourceRef": "Tob.3.25",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 3:25",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.3.25",
            "surface": "Raphael",
            "start": 32,
            "end": 39,
            "textLength": 134
          },
          "vul": {
            "verseId": "Tob.3.25",
            "surface": "Raphaël",
            "start": 37,
            "end": 44,
            "textLength": 130
          },
          "cpdv": {
            "verseId": "Tob.3.25",
            "surface": "Raphael",
            "start": 32,
            "end": 39,
            "textLength": 145
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.12.15",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 12:15",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.12.15",
            "surface": "Raphael",
            "start": 19,
            "end": 26,
            "textLength": 72
          },
          "vul": {
            "verseId": "Tob.12.15",
            "surface": "Raphaël",
            "start": 13,
            "end": 20,
            "textLength": 71
          },
          "cpdv": {
            "verseId": "Tob.12.15",
            "surface": "Raphael",
            "start": 19,
            "end": 26,
            "textLength": 69
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.5.18",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 5:18",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Tob.5.18"
          },
          "vul": {
            "verseId": "Tob.5.18"
          },
          "cpdv": {
            "verseId": "Tob.5.18"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-asmodeus",
    "kind": "person",
    "name": "Asmodeus",
    "aliases": [
      "Asmodæus"
    ],
    "description": "The demon whom the narrative identifies with the deaths of Sarah’s previous husbands. This entry records the literary account.",
    "anchor": "Tobit 3:8 (DRC)",
    "sourceKey": "local-dc:person-dc-asmodeus",
    "references": [
      {
        "sourceRef": "Tob.3.8",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 3:8",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.3.8",
            "surface": "Asmodeus",
            "start": 63,
            "end": 71,
            "textLength": 122
          },
          "vul": {
            "verseId": "Tob.3.8",
            "surface": "Asmodæus",
            "start": 56,
            "end": 64,
            "textLength": 112
          },
          "cpdv": {
            "verseId": "Tob.3.8",
            "surface": "Asmodeus",
            "start": 60,
            "end": 68,
            "textLength": 121
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "place-dc-rages",
    "kind": "place",
    "name": "Rages",
    "aliases": [
      "Rhages"
    ],
    "description": "A city of the Medes named in the Vulgate Tobit narrative as the location of Gabael. The story also places Sarah there in this textual tradition; no exact modern location is assigned here.",
    "anchor": "Tobit 3:7 (DRC)",
    "sourceKey": "local-dc:place-dc-rages",
    "references": [
      {
        "sourceRef": "Tob.3.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 3:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.3.7",
            "surface": "Rages",
            "start": 66,
            "end": 71,
            "textLength": 152
          },
          "vul": {
            "verseId": "Tob.3.7",
            "surface": "Rages",
            "start": 53,
            "end": 58,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Tob.3.7",
            "surface": "Rages",
            "start": 76,
            "end": 81,
            "textLength": 165
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Tob.9.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 9:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.9.3",
            "surface": "Rages",
            "start": 88,
            "end": 93,
            "textLength": 224
          },
          "vul": {
            "verseId": "Tob.9.3",
            "surface": "Rages",
            "start": 80,
            "end": 85,
            "textLength": 201
          },
          "cpdv": {
            "verseId": "Tob.9.3",
            "surface": "Rages",
            "start": 84,
            "end": 89,
            "textLength": 238
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "geography": {
      "sourceId": "drc",
      "url": "https://ebible.org/engDRA/copyright.htm",
      "status": "uncertain"
    }
  },
  {
    "id": "person-dc-judith",
    "kind": "person",
    "name": "Judith of Bethulia",
    "aliases": [
      "Judith"
    ],
    "description": "A widow of the town under threat. The book identifies her family and recounts her challenge to the local leaders and intervention against Holofernes.",
    "anchor": "Judith 8:1 (DRC)",
    "sourceKey": "local-dc:person-dc-judith",
    "references": [
      {
        "sourceRef": "Jdt.8.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.1",
            "surface": "Judith",
            "start": 26,
            "end": 32,
            "textLength": 363
          },
          "vul": {
            "verseId": "Jdt.8.1",
            "surface": "Judith",
            "start": 37,
            "end": 43,
            "textLength": 254
          },
          "cpdv": {
            "verseId": "Jdt.8.1",
            "surface": "Judith",
            "start": 47,
            "end": 53,
            "textLength": 361
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Jdt.8.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:9",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.9"
          },
          "vul": {
            "verseId": "Jdt.8.9"
          },
          "cpdv": {
            "verseId": "Jdt.8.9"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-manasseh-judith",
    "kind": "person",
    "name": "Manasseh, husband of Judith",
    "aliases": [
      "Manasses",
      "Manasseh"
    ],
    "description": "Judith’s husband, whose death during the barley harvest is recorded before her intervention.",
    "anchor": "Judith 8:2 (DRC)",
    "sourceKey": "local-dc:person-dc-manasseh-judith",
    "references": [
      {
        "sourceRef": "Jdt.8.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.2",
            "surface": "Manasses",
            "start": 20,
            "end": 28,
            "textLength": 73
          },
          "vul": {
            "verseId": "Jdt.8.2",
            "surface": "Manasses",
            "start": 17,
            "end": 25,
            "textLength": 70
          },
          "cpdv": {
            "verseId": "Jdt.8.2",
            "surface": "Manasseh",
            "start": 20,
            "end": 28,
            "textLength": 73
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-holofernes",
    "kind": "person",
    "name": "Holofernes",
    "aliases": [
      "Holofernem"
    ],
    "description": "The commander appointed by the king in Judith’s narrative. His actions threaten Bethulia; the entry does not treat the book’s setting as an independently dated campaign.",
    "anchor": "Judith 2:4 (DRC)",
    "sourceKey": "local-dc:person-dc-holofernes",
    "references": [
      {
        "sourceRef": "Jdt.2.4",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 2:4",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.2.4",
            "surface": "Holofernes",
            "start": 72,
            "end": 82,
            "textLength": 109
          },
          "vul": {
            "verseId": "Jdt.2.4",
            "surface": "Holofernem",
            "start": 63,
            "end": 73,
            "textLength": 96
          },
          "cpdv": {
            "verseId": "Jdt.2.4",
            "surface": "Holofernes",
            "start": 66,
            "end": 76,
            "textLength": 105
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Jdt.6.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 6:7",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Jdt.6.7"
          },
          "vul": {
            "verseId": "Jdt.6.7"
          },
          "cpdv": {
            "verseId": "Jdt.6.7"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-achior",
    "kind": "person",
    "name": "Achior of Ammon",
    "aliases": [
      "Achior"
    ],
    "description": "An Ammonite commander who describes Israel’s history and is handed over to the people of Bethulia.",
    "anchor": "Judith 5:5 (DRC)",
    "sourceKey": "local-dc:person-dc-achior",
    "references": [
      {
        "sourceRef": "Jdt.5.5",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 5:5",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.5.5",
            "surface": "Achior",
            "start": 5,
            "end": 11,
            "textLength": 248
          },
          "vul": {
            "verseId": "Jdt.5.5",
            "surface": "Achior",
            "start": 5,
            "end": 11,
            "textLength": 202
          },
          "cpdv": {
            "verseId": "Jdt.5.5",
            "surface": "Achior",
            "start": 5,
            "end": 11,
            "textLength": 239
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Jdt.6.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 6:7",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Jdt.6.7"
          },
          "vul": {
            "verseId": "Jdt.6.7"
          },
          "cpdv": {
            "verseId": "Jdt.6.7"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-uzziah-bethulia",
    "kind": "person",
    "name": "Uzziah of Bethulia",
    "aliases": [
      "Ozias",
      "Uzziah"
    ],
    "description": "The local leader in Judith who agrees to surrender the town after a fixed period if help does not arrive. Distinct from the king of Judah.",
    "anchor": "Judith 8:9 (DRC)",
    "sourceKey": "local-dc:person-dc-uzziah-bethulia",
    "references": [
      {
        "sourceRef": "Jdt.8.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:9",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.9",
            "surface": "Ozias",
            "start": 34,
            "end": 39,
            "textLength": 151
          },
          "vul": {
            "verseId": "Jdt.8.9",
            "surface": "Ozias",
            "start": 32,
            "end": 37,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Jdt.8.9",
            "surface": "Uzziah",
            "start": 28,
            "end": 34,
            "textLength": 155
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-chabris",
    "kind": "person",
    "name": "Chabris",
    "aliases": [
      "Chabri"
    ],
    "description": "One of the elders whom Judith summons after hearing the agreement to surrender.",
    "anchor": "Judith 8:9 (DRC)",
    "sourceKey": "local-dc:person-dc-chabris",
    "references": [
      {
        "sourceRef": "Jdt.8.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:9",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.9",
            "surface": "Chabri",
            "start": 133,
            "end": 139,
            "textLength": 151
          },
          "vul": {
            "verseId": "Jdt.8.9",
            "surface": "Chabri",
            "start": 117,
            "end": 123,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Jdt.8.9",
            "surface": "Chabris",
            "start": 135,
            "end": 142,
            "textLength": 155
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-charmis",
    "kind": "person",
    "name": "Charmis",
    "aliases": [
      "Charmi"
    ],
    "description": "One of the elders whom Judith summons after hearing the agreement to surrender.",
    "anchor": "Judith 8:9 (DRC)",
    "sourceKey": "local-dc:person-dc-charmis",
    "references": [
      {
        "sourceRef": "Jdt.8.9",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 8:9",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.8.9",
            "surface": "Charmi",
            "start": 144,
            "end": 150,
            "textLength": 151
          },
          "vul": {
            "verseId": "Jdt.8.9",
            "surface": "Charmi",
            "start": 127,
            "end": 133,
            "textLength": 134
          },
          "cpdv": {
            "verseId": "Jdt.8.9",
            "surface": "Charmis",
            "start": 147,
            "end": 154,
            "textLength": 155
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-vagao",
    "kind": "person",
    "name": "Vagao",
    "aliases": [
      "Vagao"
    ],
    "description": "A servant in Holofernes’s household who closes his chamber doors in the narrative.",
    "anchor": "Judith 13:1 (DRC)",
    "sourceKey": "local-dc:person-dc-vagao",
    "references": [
      {
        "sourceRef": "Jdt.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 13:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.13.1",
            "surface": "Vagao",
            "start": 75,
            "end": 80,
            "textLength": 122
          },
          "vul": {
            "verseId": "Jdt.13.1",
            "surface": "Vagao",
            "start": 83,
            "end": 88,
            "textLength": 114
          },
          "cpdv": {
            "verseId": "Jdt.13.1",
            "surface": "Vagao",
            "start": 78,
            "end": 83,
            "textLength": 127
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "place-dc-bethulia",
    "kind": "place",
    "name": "Bethulia",
    "aliases": [
      "Bethuliam"
    ],
    "description": "The town defended in the Judith narrative. Its identification with a particular archaeological site remains uncertain; no coordinate is assigned.",
    "anchor": "Judith 6:7 (DRC)",
    "sourceKey": "local-dc:place-dc-bethulia",
    "references": [
      {
        "sourceRef": "Jdt.6.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Judith 6:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Jdt.6.7",
            "surface": "Bethulia",
            "start": 74,
            "end": 82,
            "textLength": 144
          },
          "vul": {
            "verseId": "Jdt.6.7",
            "surface": "Bethuliam",
            "start": 86,
            "end": 95,
            "textLength": 139
          },
          "cpdv": {
            "verseId": "Jdt.6.7",
            "surface": "Bethulia",
            "start": 88,
            "end": 96,
            "textLength": 154
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "geography": {
      "sourceId": "drc",
      "url": "https://ebible.org/engDRA/copyright.htm",
      "status": "uncertain"
    }
  },
  {
    "id": "place-dc-pentapolis",
    "kind": "place",
    "name": "Pentapolis",
    "aliases": [
      "Pentapolim",
      "Five Cities"
    ],
    "description": "Wisdom refers to the destruction of the Five Cities in the account of a just man’s escape. It does not identify all five cities or their exact sites in this passage.",
    "anchor": "Wisdom 10:6 (DRC)",
    "sourceKey": "local-dc:place-dc-pentapolis",
    "references": [
      {
        "sourceRef": "Wis.10.6",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Wisdom 10:6",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Wis.10.6",
            "surface": "Pentapolis",
            "start": 103,
            "end": 113,
            "textLength": 114
          },
          "vul": {
            "verseId": "Wis.10.6",
            "surface": "Pentapolim",
            "start": 73,
            "end": 83,
            "textLength": 84
          },
          "cpdv": {
            "verseId": "Wis.10.6",
            "surface": "Five Cities",
            "start": 92,
            "end": 103,
            "textLength": 104
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "geography": {
      "sourceId": "drc",
      "url": "https://ebible.org/engDRA/copyright.htm",
      "status": "uncertain"
    }
  },
  {
    "id": "person-dc-ben-sira",
    "kind": "person",
    "name": "Jesus son of Sirach",
    "aliases": [
      "Jesus son of Sirach",
      "Ben Sira",
      "Jesus ben Sira",
      "Siracides"
    ],
    "description": "The book attributes its wisdom instruction to Jesus son of Sirach of Jerusalem. The prayer heading at the book’s end uses the same name; this is not Jesus of Nazareth.",
    "anchor": "Sirach 50:29 (DRC)",
    "sourceKey": "local-dc:person-dc-ben-sira",
    "references": [
      {
        "sourceRef": "Sir.50.29",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Sirach 50:29",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Sir.50.29",
            "surface": "Jesus the son of Sirach",
            "start": 0,
            "end": 23,
            "textLength": 139
          },
          "vul": {
            "verseId": "Sir.50.29",
            "surface": "Jesus, filius Sirach",
            "start": 58,
            "end": 78,
            "textLength": 132
          },
          "cpdv": {
            "verseId": "Sir.50.29",
            "surface": "Jesus, the son of Sirach",
            "start": 0,
            "end": 24,
            "textLength": 132
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Sir.51.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Sirach 51:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Sir.51.1",
            "surface": "Jesus the son of Sirach",
            "start": 12,
            "end": 35,
            "textLength": 121
          },
          "vul": {
            "verseId": "Sir.51.1",
            "surface": "Jesu filii Sirach",
            "start": 7,
            "end": 24,
            "textLength": 93
          },
          "cpdv": {
            "verseId": "Sir.51.1",
            "surface": "Jesus, the son of Sirach",
            "start": 14,
            "end": 38,
            "textLength": 127
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-simon-high-priest-sirach",
    "kind": "person",
    "name": "Simon, son of Onias",
    "aliases": [
      "Simon"
    ],
    "description": "Sirach praises the high priest Simon, son of Onias, for his temple service. This text does not number him as Simon I or II; the historical identification is not asserted here.",
    "anchor": "Sirach 50:1 (DRC)",
    "sourceKey": "local-dc:person-dc-simon-high-priest-sirach",
    "references": [
      {
        "sourceRef": "Sir.50.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Sirach 50:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Sir.50.1",
            "surface": "Simon",
            "start": 0,
            "end": 5,
            "textLength": 116
          },
          "vul": {
            "verseId": "Sir.50.1",
            "surface": "Simon",
            "start": 0,
            "end": 5,
            "textLength": 109
          },
          "cpdv": {
            "verseId": "Sir.50.1",
            "surface": "Simon",
            "start": 0,
            "end": 5,
            "textLength": 120
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-jehoiakim-priest-baruch",
    "kind": "person",
    "name": "Jehoiakim, son of Hilkiah",
    "aliases": [
      "Joakim",
      "Jehoiakim"
    ],
    "description": "Baruch names this priest as a recipient of the exiles’ offering in Jerusalem. He is distinct from Jehoiakim the king named in the preceding passage.",
    "anchor": "Baruch 1:7 (DRC)",
    "sourceKey": "local-dc:person-dc-jehoiakim-priest-baruch",
    "references": [
      {
        "sourceRef": "Bar.1.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Baruch 1:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Bar.1.7",
            "surface": "Joakim",
            "start": 33,
            "end": 39,
            "textLength": 171
          },
          "vul": {
            "verseId": "Bar.1.7",
            "surface": "Joakim",
            "start": 28,
            "end": 34,
            "textLength": 148
          },
          "cpdv": {
            "verseId": "Bar.1.7",
            "surface": "Jehoiakim",
            "start": 33,
            "end": 42,
            "textLength": 174
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "place-dc-sud",
    "kind": "place",
    "name": "River Sud",
    "aliases": [
      "Sedi",
      "Sodi"
    ],
    "description": "The river named as a place where the Babylonian exile community assembled in Baruch. This entry does not assign a modern river or location.",
    "anchor": "Baruch 1:4 (DRC)",
    "sourceKey": "local-dc:place-dc-sud",
    "references": [
      {
        "sourceRef": "Bar.1.4",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Baruch 1:4",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Bar.1.4",
            "surface": "Sedi",
            "start": 209,
            "end": 213,
            "textLength": 214
          },
          "vul": {
            "verseId": "Bar.1.4",
            "surface": "Sodi",
            "start": 162,
            "end": 166,
            "textLength": 167
          },
          "cpdv": {
            "verseId": "Bar.1.4",
            "surface": "Sud",
            "start": 197,
            "end": 200,
            "textLength": 201
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "geography": {
      "sourceId": "drc",
      "url": "https://ebible.org/engDRA/copyright.htm",
      "status": "unlocated"
    }
  },
  {
    "id": "person-dc-mattathias",
    "kind": "person",
    "name": "Mattathias",
    "aliases": [
      "Mathathias",
      "Mattathias"
    ],
    "description": "A priest of the family of Joarib who settles at Modin. The book introduces his five sons and the subsequent Maccabean movement.",
    "anchor": "1 Maccabees 2:1 (DRC)",
    "sourceKey": "local-dc:person-dc-mattathias",
    "references": [
      {
        "sourceRef": "1Macc.2.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.1",
            "surface": "Mathathias",
            "start": 20,
            "end": 30,
            "textLength": 154
          },
          "vul": {
            "verseId": "1Macc.2.1",
            "surface": "Mathathias",
            "start": 25,
            "end": 35,
            "textLength": 135
          },
          "cpdv": {
            "verseId": "1Macc.2.1",
            "surface": "Mattathias",
            "start": 29,
            "end": 39,
            "textLength": 164
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.2.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:2",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.2"
          },
          "vul": {
            "verseId": "1Macc.2.2"
          },
          "cpdv": {
            "verseId": "1Macc.2.2"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "place-dc-modin",
    "kind": "place",
    "name": "Modin",
    "aliases": [
      "Modiin",
      "Modein"
    ],
    "description": "The place named as Mattathias’s home in 1 Maccabees. This entry does not fix the archaeological location or coordinates.",
    "anchor": "1 Maccabees 2:1 (DRC)",
    "sourceKey": "local-dc:place-dc-modin",
    "references": [
      {
        "sourceRef": "1Macc.2.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.1",
            "surface": "Modin",
            "start": 148,
            "end": 153,
            "textLength": 154
          },
          "vul": {
            "verseId": "1Macc.2.1",
            "surface": "Modin",
            "start": 129,
            "end": 134,
            "textLength": 135
          },
          "cpdv": {
            "verseId": "1Macc.2.1",
            "surface": "Modin",
            "start": 158,
            "end": 163,
            "textLength": 164
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "geography": {
      "sourceId": "drc",
      "url": "https://ebible.org/engDRA/copyright.htm",
      "status": "uncertain"
    }
  },
  {
    "id": "person-dc-john-gaddi",
    "kind": "person",
    "name": "John Gaddi",
    "aliases": [
      "John",
      "Gaddis",
      "Gaddi"
    ],
    "description": "Mattathias’s son, named with his epithet in the list of the five brothers.",
    "anchor": "1 Maccabees 2:2 (DRC)",
    "sourceKey": "local-dc:person-dc-john-gaddi",
    "references": [
      {
        "sourceRef": "1Macc.2.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.2",
            "surface": "Gaddis",
            "start": 45,
            "end": 51,
            "textLength": 52
          },
          "vul": {
            "verseId": "1Macc.2.2",
            "surface": "Gaddis",
            "start": 55,
            "end": 61,
            "textLength": 62
          },
          "cpdv": {
            "verseId": "1Macc.2.2",
            "surface": "Gaddi",
            "start": 45,
            "end": 50,
            "textLength": 51
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-simon-thassi",
    "kind": "person",
    "name": "Simon Thassi",
    "aliases": [
      "Simon",
      "Thasi",
      "Thassi"
    ],
    "description": "Mattathias’s son, distinguished by his epithet. The narrative later depicts his leadership after his brothers.",
    "anchor": "1 Maccabees 2:3 (DRC)",
    "sourceKey": "local-dc:person-dc-simon-thassi",
    "references": [
      {
        "sourceRef": "1Macc.2.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.3",
            "surface": "Simon",
            "start": 4,
            "end": 9,
            "textLength": 34
          },
          "vul": {
            "verseId": "1Macc.2.3",
            "surface": "Simonem",
            "start": 3,
            "end": 10,
            "textLength": 37
          },
          "cpdv": {
            "verseId": "1Macc.2.3",
            "surface": "Simon",
            "start": 4,
            "end": 9,
            "textLength": 35
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 13:1",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.13.1"
          },
          "vul": {
            "verseId": "1Macc.13.1"
          },
          "cpdv": {
            "verseId": "1Macc.13.1"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-judas-maccabeus",
    "kind": "person",
    "name": "Judas Maccabeus",
    "aliases": [
      "Judas",
      "Machabeus",
      "Machabæus",
      "Maccabeus"
    ],
    "description": "Mattathias’s son who succeeds him as leader. Both books recount his actions and the restoration of temple worship.",
    "anchor": "1 Maccabees 3:1 (DRC)",
    "sourceKey": "local-dc:person-dc-judas-maccabeus",
    "references": [
      {
        "sourceRef": "1Macc.3.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 3:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.3.1",
            "surface": "Machabeus",
            "start": 27,
            "end": 36,
            "textLength": 59
          },
          "vul": {
            "verseId": "1Macc.3.1",
            "surface": "Machabæus",
            "start": 33,
            "end": 42,
            "textLength": 64
          },
          "cpdv": {
            "verseId": "1Macc.3.1",
            "surface": "Maccabeus",
            "start": 34,
            "end": 43,
            "textLength": 66
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.4.36",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 4:36",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.4.36"
          },
          "vul": {
            "verseId": "1Macc.4.36"
          },
          "cpdv": {
            "verseId": "1Macc.4.36"
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.10.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 10:1",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.10.1"
          },
          "vul": {
            "verseId": "2Macc.10.1"
          },
          "cpdv": {
            "verseId": "2Macc.10.1"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-eleazar-avaran",
    "kind": "person",
    "name": "Eleazar Avaran",
    "aliases": [
      "Eleazar",
      "Abaron",
      "Avaran"
    ],
    "description": "One of Mattathias’s five sons, identified by his epithet. Distinct from the aged scribe Eleazar in 2 Maccabees.",
    "anchor": "1 Maccabees 2:5 (DRC)",
    "sourceKey": "local-dc:person-dc-eleazar-avaran",
    "references": [
      {
        "sourceRef": "1Macc.2.5",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:5",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.5",
            "surface": "Eleazar",
            "start": 4,
            "end": 11,
            "textLength": 76
          },
          "vul": {
            "verseId": "1Macc.2.5",
            "surface": "Eleazarum",
            "start": 3,
            "end": 12,
            "textLength": 80
          },
          "cpdv": {
            "verseId": "1Macc.2.5",
            "surface": "Eleazar",
            "start": 4,
            "end": 11,
            "textLength": 76
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-jonathan-apphus",
    "kind": "person",
    "name": "Jonathan Apphus",
    "aliases": [
      "Jonathan",
      "Apphus",
      "Jonathas"
    ],
    "description": "Mattathias’s son named Apphus. Later 1 Maccabees describes him as high priest and depicts his envoys renewing ties with Rome.",
    "anchor": "1 Maccabees 2:5 (DRC)",
    "sourceKey": "local-dc:person-dc-jonathan-apphus",
    "references": [
      {
        "sourceRef": "1Macc.2.5",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 2:5",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.2.5",
            "surface": "Jonathan",
            "start": 42,
            "end": 50,
            "textLength": 76
          },
          "vul": {
            "verseId": "1Macc.2.5",
            "surface": "Jonathan",
            "start": 44,
            "end": 52,
            "textLength": 80
          },
          "cpdv": {
            "verseId": "1Macc.2.5",
            "surface": "Jonathan",
            "start": 42,
            "end": 50,
            "textLength": 76
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.12.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.3",
            "surface": "Jonathan",
            "start": 68,
            "end": 76,
            "textLength": 187
          },
          "vul": {
            "verseId": "1Macc.12.3",
            "surface": "Jonathas",
            "start": 55,
            "end": 63,
            "textLength": 170
          },
          "cpdv": {
            "verseId": "1Macc.12.3",
            "surface": "Jonathan",
            "start": 73,
            "end": 81,
            "textLength": 192
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-antiochus-epiphanes",
    "kind": "person",
    "name": "Antiochus IV Epiphanes",
    "aliases": [
      "Antiochus the Illustrious",
      "Antiochus",
      "Epiphanes"
    ],
    "description": "The Seleucid ruler called the Illustrious in the text. 1 Maccabees describes his rise; 2 Maccabees associates his reign with the high-priesthood dispute.",
    "anchor": "1 Maccabees 1:11 (DRC)",
    "sourceKey": "local-dc:person-dc-antiochus-epiphanes",
    "references": [
      {
        "sourceRef": "1Macc.1.11",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 1:11",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.1.11",
            "surface": "Antiochus the Illustrious",
            "start": 42,
            "end": 67,
            "textLength": 211
          },
          "vul": {
            "verseId": "1Macc.1.11",
            "surface": "Antiochus illustris",
            "start": 33,
            "end": 52,
            "textLength": 163
          },
          "cpdv": {
            "verseId": "1Macc.1.11",
            "surface": "Antiochus the illustrious",
            "start": 52,
            "end": 77,
            "textLength": 225
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.4.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 4:7",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.4.7"
          },
          "vul": {
            "verseId": "2Macc.4.7"
          },
          "cpdv": {
            "verseId": "2Macc.4.7"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-antiochus-eupator",
    "kind": "person",
    "name": "Antiochus Eupator",
    "aliases": [
      "Antiochus",
      "Eupator"
    ],
    "description": "The successor installed by Lysias after the death of his father Antiochus. The epithet distinguishes him from Antiochus the Illustrious.",
    "anchor": "1 Maccabees 6:17 (DRC)",
    "sourceKey": "local-dc:person-dc-antiochus-eupator",
    "references": [
      {
        "sourceRef": "1Macc.6.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 6:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.6.17",
            "surface": "Eupator",
            "start": 143,
            "end": 150,
            "textLength": 151
          },
          "vul": {
            "verseId": "1Macc.6.17",
            "surface": "Eupator",
            "start": 139,
            "end": 146,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "1Macc.6.17",
            "surface": "Eupator",
            "start": 147,
            "end": 154,
            "textLength": 155
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 13:1",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.13.1"
          },
          "vul": {
            "verseId": "2Macc.13.1"
          },
          "cpdv": {
            "verseId": "2Macc.13.1"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-lysias",
    "kind": "person",
    "name": "Lysias",
    "aliases": [
      "Lysias"
    ],
    "description": "The royal official who installs Antiochus Eupator and is described in 2 Maccabees as the king’s relative and administrator.",
    "anchor": "1 Maccabees 6:17 (DRC)",
    "sourceKey": "local-dc:person-dc-lysias",
    "references": [
      {
        "sourceRef": "1Macc.6.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 6:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.6.17",
            "surface": "Lysias",
            "start": 4,
            "end": 10,
            "textLength": 151
          },
          "vul": {
            "verseId": "1Macc.6.17",
            "surface": "Lysias",
            "start": 12,
            "end": 18,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "1Macc.6.17",
            "surface": "Lysias",
            "start": 4,
            "end": 10,
            "textLength": 155
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.11.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 11:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.11.1",
            "surface": "Lysias",
            "start": 24,
            "end": 30,
            "textLength": 162
          },
          "vul": {
            "verseId": "2Macc.11.1",
            "surface": "Lysias",
            "start": 24,
            "end": 30,
            "textLength": 127
          },
          "cpdv": {
            "verseId": "2Macc.11.1",
            "surface": "Lysias",
            "start": 29,
            "end": 35,
            "textLength": 173
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-alcimus",
    "kind": "person",
    "name": "Alcimus",
    "aliases": [
      "Alcimus",
      "Alcimum"
    ],
    "description": "The figure who seeks the high priesthood in 1 Maccabees and is later sent into Judea with Bacchides.",
    "anchor": "1 Maccabees 7:5 (DRC)",
    "sourceKey": "local-dc:person-dc-alcimus",
    "references": [
      {
        "sourceRef": "1Macc.7.5",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 7:5",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.7.5",
            "surface": "Alcimus",
            "start": 64,
            "end": 71,
            "textLength": 132
          },
          "vul": {
            "verseId": "1Macc.7.5",
            "surface": "Alcimus",
            "start": 54,
            "end": 61,
            "textLength": 100
          },
          "cpdv": {
            "verseId": "1Macc.7.5",
            "surface": "Alcimus",
            "start": 66,
            "end": 73,
            "textLength": 123
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.9.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 9:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.9.1",
            "surface": "Alcimus",
            "start": 116,
            "end": 123,
            "textLength": 177
          },
          "vul": {
            "verseId": "1Macc.9.1",
            "surface": "Alcimum",
            "start": 102,
            "end": 109,
            "textLength": 163
          },
          "cpdv": {
            "verseId": "1Macc.9.1",
            "surface": "Alcimus",
            "start": 114,
            "end": 121,
            "textLength": 173
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-bacchides",
    "kind": "person",
    "name": "Bacchides",
    "aliases": [
      "Bacchidem"
    ],
    "description": "The commander whom Demetrius sends into Judea alongside Alcimus.",
    "anchor": "1 Maccabees 9:1 (DRC)",
    "sourceKey": "local-dc:person-dc-bacchides",
    "references": [
      {
        "sourceRef": "1Macc.9.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 9:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.9.1",
            "surface": "Bacchides",
            "start": 102,
            "end": 111,
            "textLength": 177
          },
          "vul": {
            "verseId": "1Macc.9.1",
            "surface": "Bacchidem",
            "start": 89,
            "end": 98,
            "textLength": 163
          },
          "cpdv": {
            "verseId": "1Macc.9.1",
            "surface": "Bacchides",
            "start": 100,
            "end": 109,
            "textLength": 173
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-demetrius-seleucus",
    "kind": "person",
    "name": "Demetrius, son of Seleucus",
    "aliases": [
      "Demetrius"
    ],
    "description": "The king whom 1 Maccabees describes returning from Rome and assuming rule. His father’s name distinguishes him from the later Demetrius son of Demetrius.",
    "anchor": "1 Maccabees 7:1 (DRC)",
    "sourceKey": "local-dc:person-dc-demetrius-seleucus",
    "references": [
      {
        "sourceRef": "1Macc.7.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 7:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.7.1",
            "surface": "Demetrius",
            "start": 37,
            "end": 46,
            "textLength": 174
          },
          "vul": {
            "verseId": "1Macc.7.1",
            "surface": "Demetrius",
            "start": 42,
            "end": 51,
            "textLength": 152
          },
          "cpdv": {
            "verseId": "1Macc.7.1",
            "surface": "Demetrius",
            "start": 41,
            "end": 50,
            "textLength": 176
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-alexander-son-antiochus",
    "kind": "person",
    "name": "Alexander, son of Antiochus",
    "aliases": [
      "Alexander",
      "Alexander Balas"
    ],
    "description": "The claimant whom 1 Maccabees describes occupying Ptolemais and becoming king; he is distinct from Alexander son of Philip at the opening of the book.",
    "anchor": "1 Maccabees 10:1 (DRC)",
    "sourceKey": "local-dc:person-dc-alexander-son-antiochus",
    "references": [
      {
        "sourceRef": "1Macc.10.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 10:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.10.1",
            "surface": "Alexander",
            "start": 38,
            "end": 47,
            "textLength": 169
          },
          "vul": {
            "verseId": "1Macc.10.1",
            "surface": "Alexander",
            "start": 39,
            "end": 48,
            "textLength": 159
          },
          "cpdv": {
            "verseId": "1Macc.10.1",
            "surface": "Alexander",
            "start": 42,
            "end": 51,
            "textLength": 185
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-trypho",
    "kind": "person",
    "name": "Trypho",
    "aliases": [
      "Tryphon"
    ],
    "description": "The figure who seeks the crown of Asia and opposes Simon in the last part of 1 Maccabees.",
    "anchor": "1 Maccabees 12:39 (DRC)",
    "sourceKey": "local-dc:person-dc-trypho",
    "references": [
      {
        "sourceRef": "1Macc.12.39",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:39",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.39",
            "surface": "Tryphon",
            "start": 9,
            "end": 16,
            "textLength": 143
          },
          "vul": {
            "verseId": "1Macc.12.39",
            "surface": "Tryphon",
            "start": 18,
            "end": 25,
            "textLength": 99
          },
          "cpdv": {
            "verseId": "1Macc.12.39",
            "surface": "Trypho",
            "start": 13,
            "end": 19,
            "textLength": 124
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 13:1",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.13.1"
          },
          "vul": {
            "verseId": "1Macc.13.1"
          },
          "cpdv": {
            "verseId": "1Macc.13.1"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-jason-cyrene",
    "kind": "person",
    "name": "Jason of Cyrene",
    "aliases": [
      "Jason the Cyrenean"
    ],
    "description": "The writer whose five books the author of 2 Maccabees says are being condensed. He is not the high priest Jason named later.",
    "anchor": "2 Maccabees 2:24 (DRC)",
    "sourceKey": "local-dc:person-dc-jason-cyrene",
    "references": [
      {
        "sourceRef": "2Macc.2.24",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 2:24",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.2.24",
            "surface": "Jason, of Cyrene",
            "start": 60,
            "end": 76,
            "textLength": 119
          },
          "vul": {
            "verseId": "2Macc.2.24",
            "surface": "Jasone Cyrenæo",
            "start": 11,
            "end": 25,
            "textLength": 90
          },
          "cpdv": {
            "verseId": "2Macc.2.24",
            "surface": "Jason the Cyrenean",
            "start": 59,
            "end": 77,
            "textLength": 124
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-onias-high-priest",
    "kind": "person",
    "name": "Onias, high priest of 2 Maccabees",
    "aliases": [
      "Onias",
      "Oniæ",
      "Oniam"
    ],
    "description": "The high priest in the opening temple dispute, described positively by the narrator. Later a vision of Judas depicts him as a former high priest.",
    "anchor": "2 Maccabees 3:1 (DRC)",
    "sourceKey": "local-dc:person-dc-onias-high-priest",
    "references": [
      {
        "sourceRef": "2Macc.3.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 3:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.3.1",
            "surface": "Onias",
            "start": 129,
            "end": 134,
            "textLength": 188
          },
          "vul": {
            "verseId": "2Macc.3.1",
            "surface": "Oniæ",
            "start": 100,
            "end": 104,
            "textLength": 155
          },
          "cpdv": {
            "verseId": "2Macc.3.1",
            "surface": "Onias",
            "start": 134,
            "end": 139,
            "textLength": 201
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.15.12",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 15:12",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.15.12",
            "surface": "Onias",
            "start": 35,
            "end": 40,
            "textLength": 267
          },
          "vul": {
            "verseId": "2Macc.15.12",
            "surface": "Oniam",
            "start": 30,
            "end": 35,
            "textLength": 241
          },
          "cpdv": {
            "verseId": "2Macc.15.12",
            "surface": "Onias",
            "start": 35,
            "end": 40,
            "textLength": 268
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-simon-temple",
    "kind": "person",
    "name": "Simon, overseer of the temple",
    "aliases": [
      "Simon"
    ],
    "description": "A temple official of the tribe of Benjamin in conflict with the high priest Onias. Distinct from Simon Thassi and the high priest praised in Sirach.",
    "anchor": "2 Maccabees 3:4 (DRC)",
    "sourceKey": "local-dc:person-dc-simon-temple",
    "references": [
      {
        "sourceRef": "2Macc.3.4",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 3:4",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.3.4",
            "surface": "Simon",
            "start": 8,
            "end": 13,
            "textLength": 169
          },
          "vul": {
            "verseId": "2Macc.3.4",
            "surface": "Simon",
            "start": 0,
            "end": 5,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "2Macc.3.4",
            "surface": "Simon",
            "start": 4,
            "end": 9,
            "textLength": 173
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-heliodorus",
    "kind": "person",
    "name": "Heliodorus",
    "aliases": [
      "Heliodorum"
    ],
    "description": "The royal official sent in connection with the reported temple treasury in Jerusalem. The book recounts the episode as divine protection of the sanctuary.",
    "anchor": "2 Maccabees 3:7 (DRC)",
    "sourceKey": "local-dc:person-dc-heliodorus",
    "references": [
      {
        "sourceRef": "2Macc.3.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 3:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.3.7",
            "surface": "Heliodorus",
            "start": 102,
            "end": 112,
            "textLength": 212
          },
          "vul": {
            "verseId": "2Macc.3.7",
            "surface": "Heliodorum",
            "start": 81,
            "end": 91,
            "textLength": 178
          },
          "cpdv": {
            "verseId": "2Macc.3.7",
            "surface": "Heliodorus",
            "start": 104,
            "end": 114,
            "textLength": 221
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.3.8",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 3:8",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.3.8"
          },
          "vul": {
            "verseId": "2Macc.3.8"
          },
          "cpdv": {
            "verseId": "2Macc.3.8"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-jason-high-priest",
    "kind": "person",
    "name": "Jason, brother of Onias",
    "aliases": [
      "Jason",
      "Jasoni"
    ],
    "description": "Onias’s brother who seeks the high priesthood during Antiochus’s reign. He is distinct from Jason of Cyrene, the author named in the preface.",
    "anchor": "2 Maccabees 4:7 (DRC)",
    "sourceKey": "local-dc:person-dc-jason-high-priest",
    "references": [
      {
        "sourceRef": "2Macc.4.7",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 4:7",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.4.7",
            "surface": "Jason",
            "start": 118,
            "end": 123,
            "textLength": 186
          },
          "vul": {
            "verseId": "2Macc.4.7",
            "surface": "Jason",
            "start": 101,
            "end": 106,
            "textLength": 138
          },
          "cpdv": {
            "verseId": "2Macc.4.7",
            "surface": "Jason",
            "start": 113,
            "end": 118,
            "textLength": 180
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.4.8",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 4:8",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.4.8"
          },
          "vul": {
            "verseId": "2Macc.4.8"
          },
          "cpdv": {
            "verseId": "2Macc.4.8"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-menelaus",
    "kind": "person",
    "name": "Menelaus",
    "aliases": [
      "Menelaum"
    ],
    "description": "The brother of Simon named in 2 Maccabees who is sent to the king and then obtains the high priesthood by outbidding Jason.",
    "anchor": "2 Maccabees 4:23 (DRC)",
    "sourceKey": "local-dc:person-dc-menelaus",
    "references": [
      {
        "sourceRef": "2Macc.4.23",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 4:23",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.4.23",
            "surface": "Menelaus",
            "start": 34,
            "end": 42,
            "textLength": 171
          },
          "vul": {
            "verseId": "2Macc.4.23",
            "surface": "Menelaum",
            "start": 37,
            "end": 45,
            "textLength": 145
          },
          "cpdv": {
            "verseId": "2Macc.4.23",
            "surface": "Menelaus",
            "start": 35,
            "end": 43,
            "textLength": 161
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.4.24",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 4:24",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.4.24"
          },
          "vul": {
            "verseId": "2Macc.4.24"
          },
          "cpdv": {
            "verseId": "2Macc.4.24"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-eleazar-scribe",
    "kind": "person",
    "name": "Eleazar the scribe",
    "aliases": [
      "Eleazar",
      "Eleazarus"
    ],
    "description": "The aged scribe who refuses to violate the dietary law in the account of persecution. Distinct from Eleazar Avaran, one of Mattathias’s sons.",
    "anchor": "2 Maccabees 6:18 (DRC)",
    "sourceKey": "local-dc:person-dc-eleazar-scribe",
    "references": [
      {
        "sourceRef": "2Macc.6.18",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 6:18",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.6.18",
            "surface": "Eleazar",
            "start": 0,
            "end": 7,
            "textLength": 146
          },
          "vul": {
            "verseId": "2Macc.6.18",
            "surface": "Eleazarus",
            "start": 7,
            "end": 16,
            "textLength": 144
          },
          "cpdv": {
            "verseId": "2Macc.6.18",
            "surface": "Eleazar",
            "start": 8,
            "end": 15,
            "textLength": 162
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "2Macc.6.31",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 6:31",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "2Macc.6.31"
          },
          "vul": {
            "verseId": "2Macc.6.31"
          },
          "cpdv": {
            "verseId": "2Macc.6.31"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-dositheus-esther",
    "kind": "person",
    "name": "Dositheus, named in Esther",
    "aliases": [
      "Dositheus",
      "Dosithæus"
    ],
    "description": "The colophon in the additions to Esther names him as bringing a Purim letter with his son and describes his claimed priestly status. It does not establish his identity with other named Dosithei.",
    "anchor": "Esther 11:1 (DRC)",
    "sourceKey": "local-dc:person-dc-dositheus-esther",
    "references": [
      {
        "sourceRef": "Esth.11.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 11:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.11.1",
            "surface": "Dositheus",
            "start": 58,
            "end": 67,
            "textLength": 249
          },
          "vul": {
            "verseId": "Esth.11.1",
            "surface": "Dosithæus",
            "start": 58,
            "end": 67,
            "textLength": 238
          },
          "cpdv": {
            "verseId": "Esth.11.1",
            "surface": "Dositheus",
            "start": 59,
            "end": 68,
            "textLength": 252
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-ptolemy-dositheus",
    "kind": "person",
    "name": "Ptolemy, son of Dositheus",
    "aliases": [
      "Ptolemy",
      "Ptolemæus"
    ],
    "description": "The son who accompanies Dositheus in the colophon to the Esther additions. The same verse also names a reigning Ptolemy and another father named Ptolemy, so no unique English name highlight is assigned.",
    "anchor": "Esther 11:1 (DRC)",
    "sourceKey": "local-dc:person-dc-ptolemy-dositheus",
    "references": [
      {
        "sourceRef": "Esth.11.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 11:1",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Esth.11.1"
          },
          "vul": {
            "verseId": "Esth.11.1"
          },
          "cpdv": {
            "verseId": "Esth.11.1"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-lysimachus-esther",
    "kind": "person",
    "name": "Lysimachus, son of Ptolemy",
    "aliases": [
      "Lysimachus",
      "Lysimachum"
    ],
    "description": "The colophon in Esther reports that Lysimachus, son of Ptolemy, translated the Purim letter in Jerusalem. The statement is attributed to the colophon.",
    "anchor": "Esther 11:1 (DRC)",
    "sourceKey": "local-dc:person-dc-lysimachus-esther",
    "references": [
      {
        "sourceRef": "Esth.11.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 11:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.11.1",
            "surface": "Lysimachus",
            "start": 190,
            "end": 200,
            "textLength": 249
          },
          "vul": {
            "verseId": "Esth.11.1",
            "surface": "Lysimachum",
            "start": 198,
            "end": 208,
            "textLength": 238
          },
          "cpdv": {
            "verseId": "Esth.11.1",
            "surface": "Lysimachus",
            "start": 209,
            "end": 219,
            "textLength": 252
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-susanna-daniel",
    "kind": "person",
    "name": "Susanna, wife of Joakim",
    "aliases": [
      "Susanna"
    ],
    "description": "The woman in Daniel 13, daughter of Hilkiah and wife of Joakim. The account describes her false accusation and vindication through Daniel’s examination.",
    "anchor": "Daniel 13:2 (DRC)",
    "sourceKey": "local-dc:person-dc-susanna-daniel",
    "references": [
      {
        "sourceRef": "Dan.13.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.13.2",
            "surface": "Susanna",
            "start": 35,
            "end": 42,
            "textLength": 117
          },
          "vul": {
            "verseId": "Dan.13.2",
            "surface": "Susannam",
            "start": 25,
            "end": 33,
            "textLength": 83
          },
          "cpdv": {
            "verseId": "Dan.13.2",
            "surface": "Susanna",
            "start": 29,
            "end": 36,
            "textLength": 102
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Dan.13.63",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:63",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Dan.13.63"
          },
          "vul": {
            "verseId": "Dan.13.63"
          },
          "cpdv": {
            "verseId": "Dan.13.63"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-joakim-susanna",
    "kind": "person",
    "name": "Joakim, husband of Susanna",
    "aliases": [
      "Joakim"
    ],
    "description": "The Babylonian resident named in Daniel 13 as Susanna’s husband. This is not the king Jehoiakim or the priest named in Baruch.",
    "anchor": "Daniel 13:1 (DRC)",
    "sourceKey": "local-dc:person-dc-joakim-susanna",
    "references": [
      {
        "sourceRef": "Dan.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.13.1",
            "surface": "Joakim",
            "start": 60,
            "end": 66,
            "textLength": 67
          },
          "vul": {
            "verseId": "Dan.13.1",
            "surface": "Joakim",
            "start": 48,
            "end": 54,
            "textLength": 55
          },
          "cpdv": {
            "verseId": "Dan.13.1",
            "surface": "Joakim",
            "start": 56,
            "end": 62,
            "textLength": 63
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Dan.13.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:2",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Dan.13.2"
          },
          "vul": {
            "verseId": "Dan.13.2"
          },
          "cpdv": {
            "verseId": "Dan.13.2"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-hilkiah-susanna",
    "kind": "person",
    "name": "Hilkiah, father of Susanna",
    "aliases": [
      "Helcias",
      "Hilkiah"
    ],
    "description": "Susanna’s father in Daniel 13. The story describes her parents as teaching her the law and later praising God at her vindication.",
    "anchor": "Daniel 13:2 (DRC)",
    "sourceKey": "local-dc:person-dc-hilkiah-susanna",
    "references": [
      {
        "sourceRef": "Dan.13.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.13.2",
            "surface": "Helcias",
            "start": 60,
            "end": 67,
            "textLength": 117
          },
          "vul": {
            "verseId": "Dan.13.2",
            "surface": "Helciæ",
            "start": 42,
            "end": 48,
            "textLength": 83
          },
          "cpdv": {
            "verseId": "Dan.13.2",
            "surface": "Hilkiah",
            "start": 54,
            "end": 61,
            "textLength": 102
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Dan.13.63",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:63",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "Dan.13.63"
          },
          "vul": {
            "verseId": "Dan.13.63"
          },
          "cpdv": {
            "verseId": "Dan.13.63"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-eupolemus-envoy",
    "kind": "person",
    "name": "Eupolemus",
    "aliases": [
      "Eupolemum",
      "Eupolemus son of John"
    ],
    "description": "First Maccabees identifies Eupolemus as one of two envoys chosen by Judas for a diplomatic mission to Rome. His grandfather is called Jacob in the bundled Catholic editions; the USCCB NABRE reads Accos. The name alone does not establish an identification with another ancient author.",
    "anchor": "1 Maccabees 8:17 (DRC)",
    "sourceKey": "local-dc:person-dc-eupolemus-envoy",
    "references": [
      {
        "sourceRef": "1Macc.8.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.17",
            "surface": "Eupolemus",
            "start": 15,
            "end": 24,
            "textLength": 169
          },
          "vul": {
            "verseId": "1Macc.8.17",
            "surface": "Eupolemum",
            "start": 16,
            "end": 25,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "1Macc.8.17",
            "surface": "Eupolemus",
            "start": 19,
            "end": 28,
            "textLength": 182
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.8.19",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:19",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.19"
          },
          "vul": {
            "verseId": "1Macc.8.19"
          },
          "cpdv": {
            "verseId": "1Macc.8.19"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-jason-eleazar-envoy",
    "kind": "person",
    "name": "Jason, son of Eleazar",
    "aliases": [
      "Jason",
      "Jasonem"
    ],
    "description": "Chosen with Eupolemus for the mission to Rome in First Maccabees. This entry distinguishes the envoy from the high priest Jason, Jason of Cyrene, and the Jason named in Acts and Romans. The text does not establish an identity with Antipater’s father.",
    "anchor": "1 Maccabees 8:17 (DRC)",
    "sourceKey": "local-dc:person-dc-jason-eleazar-envoy",
    "references": [
      {
        "sourceRef": "1Macc.8.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.17",
            "surface": "Jason",
            "start": 65,
            "end": 70,
            "textLength": 169
          },
          "vul": {
            "verseId": "1Macc.8.17",
            "surface": "Jasonem",
            "start": 57,
            "end": 64,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "1Macc.8.17",
            "surface": "Jason",
            "start": 69,
            "end": 74,
            "textLength": 182
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.8.19",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:19",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.19"
          },
          "vul": {
            "verseId": "1Macc.8.19"
          },
          "cpdv": {
            "verseId": "1Macc.8.19"
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-numenius-antiochus-envoy",
    "kind": "person",
    "name": "Numenius",
    "aliases": [
      "Numenium",
      "Numenius son of Antiochus"
    ],
    "description": "The book identifies Numenius as son of Antiochus and an envoy alongside Antipater. It also describes Simon sending him to Rome to confirm the alliance. His father’s name alone does not establish a Seleucid royal identity.",
    "anchor": "1 Maccabees 12:16 (DRC)",
    "sourceKey": "local-dc:person-dc-numenius-antiochus-envoy",
    "references": [
      {
        "sourceRef": "1Macc.12.16",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:16",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.16",
            "surface": "Numenius",
            "start": 27,
            "end": 35,
            "textLength": 174
          },
          "vul": {
            "verseId": "1Macc.12.16",
            "surface": "Numenium",
            "start": 16,
            "end": 24,
            "textLength": 145
          },
          "cpdv": {
            "verseId": "1Macc.12.16",
            "surface": "Numenius",
            "start": 23,
            "end": 31,
            "textLength": 181
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.22",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:22",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.22",
            "surface": "Numenius",
            "start": 87,
            "end": 95,
            "textLength": 227
          },
          "vul": {
            "verseId": "1Macc.14.22",
            "surface": "Numenius",
            "start": 63,
            "end": 71,
            "textLength": 185
          },
          "cpdv": {
            "verseId": "1Macc.14.22",
            "surface": "Numenius",
            "start": 84,
            "end": 92,
            "textLength": 224
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.24",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:24",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.24",
            "surface": "Numenius",
            "start": 26,
            "end": 34,
            "textLength": 179
          },
          "vul": {
            "verseId": "1Macc.14.24",
            "surface": "Numenium",
            "start": 27,
            "end": 35,
            "textLength": 163
          },
          "cpdv": {
            "verseId": "1Macc.14.24",
            "surface": "Numenius",
            "start": 27,
            "end": 35,
            "textLength": 156
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  },
  {
    "id": "person-dc-antipater-jason-envoy",
    "kind": "person",
    "name": "Antipater",
    "aliases": [
      "Antipatrem",
      "Antipater son of Jason"
    ],
    "description": "Named as son of Jason and as a diplomatic envoy with Numenius in Jonathan’s correspondence and the later account of Simon. The passage does not identify his father with the earlier envoy or another Jason.",
    "anchor": "1 Maccabees 12:16 (DRC)",
    "sourceKey": "local-dc:person-dc-antipater-jason-envoy",
    "references": [
      {
        "sourceRef": "1Macc.12.16",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:16",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.16",
            "surface": "Antipater",
            "start": 62,
            "end": 71,
            "textLength": 174
          },
          "vul": {
            "verseId": "1Macc.12.16",
            "surface": "Antipatrem",
            "start": 45,
            "end": 55,
            "textLength": 145
          },
          "cpdv": {
            "verseId": "1Macc.12.16",
            "surface": "Antipater",
            "start": 59,
            "end": 68,
            "textLength": 181
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.22",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:22",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.22",
            "surface": "Antipater",
            "start": 123,
            "end": 132,
            "textLength": 227
          },
          "vul": {
            "verseId": "1Macc.14.22",
            "surface": "Antipater",
            "start": 85,
            "end": 94,
            "textLength": 185
          },
          "cpdv": {
            "verseId": "1Macc.14.22",
            "surface": "Antipater",
            "start": 120,
            "end": 129,
            "textLength": 224
          },
          "kjv": null,
          "web": null
        }
      }
    ]
  }
].map(e=>({...e,sources:entitySources(e)}))
export const curatedReferenceExtensions=[
  {
    "id": "person-step-85e7094b249ef7cf8cd535c3",
    "references": [
      {
        "sourceRef": "Bar.1.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Baruch 1:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Bar.1.1",
            "surface": "Baruch",
            "start": 43,
            "end": 49,
            "textLength": 164
          },
          "vul": {
            "verseId": "Bar.1.1",
            "surface": "Baruch",
            "start": 32,
            "end": 38,
            "textLength": 122
          },
          "cpdv": {
            "verseId": "Bar.1.1",
            "surface": "Baruch",
            "start": 43,
            "end": 49,
            "textLength": 167
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Bar.1.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Baruch 1:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Bar.1.3",
            "surface": "Baruch",
            "start": 4,
            "end": 10,
            "textLength": 163
          },
          "vul": {
            "verseId": "Bar.1.3",
            "surface": "Baruch",
            "start": 9,
            "end": 15,
            "textLength": 125
          },
          "cpdv": {
            "verseId": "Bar.1.3",
            "surface": "Baruch",
            "start": 4,
            "end": 10,
            "textLength": 159
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": []
  },
  {
    "id": "person-step-3d8e5f84884c1bddfce3cc5f",
    "references": [
      {
        "sourceRef": "Esth.14.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 14:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.14.1",
            "surface": "Esther",
            "start": 6,
            "end": 12,
            "textLength": 81
          },
          "vul": {
            "verseId": "Esth.14.1",
            "surface": "Esther",
            "start": 0,
            "end": 6,
            "textLength": 74
          },
          "cpdv": {
            "verseId": "Esth.14.1",
            "surface": "Esther",
            "start": 6,
            "end": 12,
            "textLength": 74
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": []
  },
  {
    "id": "person-step-4e5e63530284e95a9fc7c3cc",
    "references": [
      {
        "sourceRef": "Esth.11.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 11:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.11.2",
            "surface": "Mardochai",
            "start": 94,
            "end": 103,
            "textLength": 180
          },
          "vul": {
            "verseId": "Esth.11.2",
            "surface": "Mardochæus",
            "start": 79,
            "end": 89,
            "textLength": 146
          },
          "cpdv": {
            "verseId": "Esth.11.2",
            "surface": "Mordecai",
            "start": 97,
            "end": 105,
            "textLength": 184
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Mardochai"
    ],
    "extraSources": []
  },
  {
    "id": "person-step-fac333b5c4263fbce2823dc8",
    "references": [
      {
        "sourceRef": "Esth.12.6",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 12:6",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.12.6",
            "surface": "Aman",
            "start": 4,
            "end": 8,
            "textLength": 181
          },
          "vul": {
            "verseId": "Esth.12.6",
            "surface": "Aman",
            "start": 0,
            "end": 4,
            "textLength": 234
          },
          "cpdv": {
            "verseId": "Esth.12.6",
            "surface": "Haman",
            "start": 10,
            "end": 15,
            "textLength": 199
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Aman"
    ],
    "extraSources": []
  },
  {
    "id": "person-step-56cf61c1c8b9950ea497e768",
    "references": [
      {
        "sourceRef": "Dan.13.45",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:45",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.13.45",
            "surface": "Daniel",
            "start": 107,
            "end": 113,
            "textLength": 114
          },
          "vul": {
            "verseId": "Dan.13.45",
            "surface": "Daniel",
            "start": 92,
            "end": 98,
            "textLength": 99
          },
          "cpdv": {
            "verseId": "Dan.13.45",
            "surface": "Daniel",
            "start": 102,
            "end": 108,
            "textLength": 109
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": []
  },
  {
    "id": "person-step-56f37a35dd21a92d00aace89",
    "references": [
      {
        "sourceRef": "Dan.3.25",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 3:25",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.3.25",
            "surface": "Azarias",
            "start": 5,
            "end": 12,
            "textLength": 105
          },
          "vul": {
            "verseId": "Dan.3.25",
            "surface": "Azarias",
            "start": 12,
            "end": 19,
            "textLength": 72
          },
          "cpdv": {
            "verseId": "Dan.3.25",
            "surface": "Azariah",
            "start": 5,
            "end": 12,
            "textLength": 109
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "Dan.3.88",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 3:88",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.3.88",
            "surface": "Azarias",
            "start": 11,
            "end": 18,
            "textLength": 261
          },
          "vul": {
            "verseId": "Dan.3.88",
            "surface": "Azaria",
            "start": 20,
            "end": 26,
            "textLength": 214
          },
          "cpdv": {
            "verseId": "Dan.3.88",
            "surface": "Azariah",
            "start": 10,
            "end": 17,
            "textLength": 258
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Azarias"
    ],
    "extraSources": []
  },
  {
    "id": "person-step-48ad338f1efbb6231fd1f185",
    "references": [
      {
        "sourceRef": "Dan.3.88",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 3:88",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.3.88",
            "surface": "Ananias",
            "start": 2,
            "end": 9,
            "textLength": 261
          },
          "vul": {
            "verseId": "Dan.3.88",
            "surface": "Anania",
            "start": 12,
            "end": 18,
            "textLength": 214
          },
          "cpdv": {
            "verseId": "Dan.3.88",
            "surface": "Hananiah",
            "start": 0,
            "end": 8,
            "textLength": 258
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Ananias"
    ],
    "extraSources": []
  },
  {
    "id": "person-step-d4302a94d174c3334d67a220",
    "references": [
      {
        "sourceRef": "Dan.3.88",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 3:88",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.3.88",
            "surface": "Misael",
            "start": 20,
            "end": 26,
            "textLength": 261
          },
          "vul": {
            "verseId": "Dan.3.88",
            "surface": "Misaël",
            "start": 28,
            "end": 34,
            "textLength": 214
          },
          "cpdv": {
            "verseId": "Dan.3.88",
            "surface": "Mishael",
            "start": 19,
            "end": 26,
            "textLength": 258
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Misael"
    ],
    "extraSources": []
  },
  {
    "id": "place-step-2c51e1d6839c53a993e4ca3f",
    "references": [
      {
        "sourceRef": "Dan.13.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Daniel 13:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Dan.13.1",
            "surface": "Babylon",
            "start": 34,
            "end": 41,
            "textLength": 67
          },
          "vul": {
            "verseId": "Dan.13.1",
            "surface": "Babylone",
            "start": 24,
            "end": 32,
            "textLength": 55
          },
          "cpdv": {
            "verseId": "Dan.13.1",
            "surface": "Babylon",
            "start": 30,
            "end": 37,
            "textLength": 63
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": []
  },
  {
    "id": "place-step-dd9d8721dd5f0fafd19c3ef6",
    "references": [
      {
        "sourceRef": "Bar.1.2",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Baruch 1:2",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Bar.1.2",
            "surface": "Jerusalem",
            "start": 88,
            "end": 97,
            "textLength": 122
          },
          "vul": {
            "verseId": "Bar.1.2",
            "surface": "Jerusalem",
            "start": 71,
            "end": 80,
            "textLength": 107
          },
          "cpdv": {
            "verseId": "Bar.1.2",
            "surface": "Jerusalem",
            "start": 95,
            "end": 104,
            "textLength": 124
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.10.74",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 10:74",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.10.74",
            "surface": "Jerusalem",
            "start": 122,
            "end": 131,
            "textLength": 177
          },
          "vul": {
            "verseId": "1Macc.10.74",
            "surface": "Jerusalem",
            "start": 107,
            "end": 116,
            "textLength": 165
          },
          "cpdv": {
            "verseId": "1Macc.10.74",
            "surface": "Jerusalem",
            "start": 127,
            "end": 136,
            "textLength": 182
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.8.22",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:22",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.22",
            "surface": "Jerusalem",
            "start": 103,
            "end": 112,
            "textLength": 189
          },
          "vul": {
            "verseId": "1Macc.8.22",
            "surface": "Jerusalem",
            "start": 74,
            "end": 83,
            "textLength": 137
          },
          "cpdv": {
            "verseId": "1Macc.8.22",
            "surface": "Jerusalem",
            "start": 86,
            "end": 95,
            "textLength": 181
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.19",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:19",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.19",
            "surface": "Jerusalem",
            "start": 42,
            "end": 51,
            "textLength": 112
          },
          "vul": {
            "verseId": "1Macc.14.19",
            "surface": "Jerusalem",
            "start": 39,
            "end": 48,
            "textLength": 103
          },
          "cpdv": {
            "verseId": "1Macc.14.19",
            "surface": "Jerusalem",
            "start": 51,
            "end": 60,
            "textLength": 119
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": [
      {
        "id": "usccb-1macc-8",
        "label": "USCCB · 1 Maccabees 8 (NABRE text and notes; link only)",
        "url": "https://bible.usccb.org/bible/1maccabees/8",
        "license": "link-only"
      },
      {
        "id": "usccb-1macc-14",
        "label": "USCCB · 1 Maccabees 14 (NABRE text and notes; link only)",
        "url": "https://bible.usccb.org/bible/1maccabees/14",
        "license": "link-only"
      },
      {
        "id": "unesco-jerusalem-context",
        "label": "UNESCO · Old City of Jerusalem and its Walls; geographic orientation",
        "url": "https://whc.unesco.org/en/list/148/",
        "license": "link-only"
      }
    ]
  },
  {
    "id": "place-step-acea9ac33a17587533f936b2",
    "references": [
      {
        "sourceRef": "Tob.1.11",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 1:11",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.1.11",
            "surface": "Ninive",
            "start": 97,
            "end": 103,
            "textLength": 104
          },
          "vul": {
            "verseId": "Tob.1.11",
            "surface": "Niniven",
            "start": 76,
            "end": 83,
            "textLength": 102
          },
          "cpdv": {
            "verseId": "Tob.1.11",
            "surface": "Nineveh",
            "start": 91,
            "end": 98,
            "textLength": 119
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Ninive"
    ],
    "extraSources": []
  },
  {
    "id": "place-step-e6f52e27aa6c3d2c56e58961",
    "references": [
      {
        "sourceRef": "Esth.11.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Esther 11:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Esth.11.3",
            "surface": "Susan",
            "start": 31,
            "end": 36,
            "textLength": 103
          },
          "vul": {
            "verseId": "Esth.11.3",
            "surface": "Susis",
            "start": 35,
            "end": 40,
            "textLength": 81
          },
          "cpdv": {
            "verseId": "Esth.11.3",
            "surface": "Susa",
            "start": 38,
            "end": 42,
            "textLength": 121
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Susan"
    ],
    "extraSources": []
  },
  {
    "id": "place-step-3c32fbdd82c1605485eda232",
    "references": [
      {
        "sourceRef": "Tob.6.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "Tobit 6:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "Tob.6.1",
            "surface": "Tigris",
            "start": 97,
            "end": 103,
            "textLength": 104
          },
          "vul": {
            "verseId": "Tob.6.1",
            "surface": "Tigris",
            "start": 93,
            "end": 99,
            "textLength": 100
          },
          "cpdv": {
            "verseId": "Tob.6.1",
            "surface": "Tigris",
            "start": 117,
            "end": 123,
            "textLength": 124
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": []
  },
  {
    "id": "place-step-f8293c53f1fb5a9d279d36aa",
    "references": [
      {
        "sourceRef": "1Macc.10.76",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 10:76",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.10.76",
            "surface": "Joppe",
            "start": 91,
            "end": 96,
            "textLength": 97
          },
          "vul": {
            "verseId": "1Macc.10.76",
            "surface": "Joppen",
            "start": 72,
            "end": 78,
            "textLength": 79
          },
          "cpdv": {
            "verseId": "1Macc.10.76",
            "surface": "Joppa",
            "start": 89,
            "end": 94,
            "textLength": 95
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Joppe"
    ],
    "extraSources": []
  },
  {
    "id": "place-step-d18b0677286df679e978482e",
    "references": [
      {
        "sourceRef": "2Macc.12.40",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "2 Maccabees 12:40",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "2Macc.12.40",
            "surface": "Jamnia",
            "start": 82,
            "end": 88,
            "textLength": 189
          },
          "vul": {
            "verseId": "2Macc.12.40",
            "surface": "Jamniam",
            "start": 73,
            "end": 80,
            "textLength": 185
          },
          "cpdv": {
            "verseId": "2Macc.12.40",
            "surface": "Jamnia",
            "start": 97,
            "end": 103,
            "textLength": 235
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [
      "Jamnia"
    ],
    "extraSources": [
      {
        "id": "tel-yavneh",
        "label": "Tel Yavneh archaeological site record · Biblical Archaeology interactive map",
        "url": "https://biblical-archaeology.org/en/locations/tel-yavneh/",
        "license": "link-only"
      }
    ]
  },
  {
    "id": "place-step-df3c546e2b748c610f4f92a3",
    "references": [
      {
        "sourceRef": "1Macc.8.17",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:17",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.17",
            "surface": "Rome",
            "start": 112,
            "end": 116,
            "textLength": 169
          },
          "vul": {
            "verseId": "1Macc.8.17",
            "surface": "Romam",
            "start": 95,
            "end": 100,
            "textLength": 147
          },
          "cpdv": {
            "verseId": "1Macc.8.17",
            "surface": "Rome",
            "start": 116,
            "end": 120,
            "textLength": 182
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.8.19",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 8:19",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.8.19",
            "surface": "Rome",
            "start": 17,
            "end": 21,
            "textLength": 93
          },
          "vul": {
            "verseId": "1Macc.8.19",
            "surface": "Romam",
            "start": 12,
            "end": 17,
            "textLength": 72
          },
          "cpdv": {
            "verseId": "1Macc.8.19",
            "surface": "Rome",
            "start": 17,
            "end": 21,
            "textLength": 93
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.12.1",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:1",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.1",
            "surface": "Rome",
            "start": 86,
            "end": 90,
            "textLength": 136
          },
          "vul": {
            "verseId": "1Macc.12.1",
            "surface": "Romam",
            "start": 71,
            "end": 76,
            "textLength": 116
          },
          "cpdv": {
            "verseId": "1Macc.12.1",
            "surface": "Rome",
            "start": 82,
            "end": 86,
            "textLength": 139
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.12.3",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 12:3",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.12.3",
            "surface": "Rome",
            "start": 17,
            "end": 21,
            "textLength": 187
          },
          "vul": {
            "verseId": "1Macc.12.3",
            "surface": "Romam",
            "start": 12,
            "end": 17,
            "textLength": 170
          },
          "cpdv": {
            "verseId": "1Macc.12.3",
            "surface": "Rome",
            "start": 17,
            "end": 21,
            "textLength": 192
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.16",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:16",
        "kind": "direct",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.16",
            "surface": "Rome",
            "start": 20,
            "end": 24,
            "textLength": 97
          },
          "vul": {
            "verseId": "1Macc.14.16",
            "surface": "Romæ",
            "start": 15,
            "end": 19,
            "textLength": 101
          },
          "cpdv": {
            "verseId": "1Macc.14.16",
            "surface": "Rome",
            "start": 20,
            "end": 24,
            "textLength": 106
          },
          "kjv": null,
          "web": null
        }
      },
      {
        "sourceRef": "1Macc.14.24",
        "sourceScheme": "Mappa-DRC",
        "sourceLabel": "1 Maccabees 14:24",
        "kind": "context",
        "editions": {
          "drc": {
            "verseId": "1Macc.14.24"
          },
          "vul": {
            "verseId": "1Macc.14.24"
          },
          "cpdv": {
            "verseId": "1Macc.14.24"
          },
          "kjv": null,
          "web": null
        }
      }
    ],
    "aliases": [],
    "extraSources": [
      {
        "id": "usccb-1macc-8",
        "label": "USCCB · 1 Maccabees 8 (NABRE text and notes; link only)",
        "url": "https://bible.usccb.org/bible/1maccabees/8",
        "license": "link-only"
      },
      {
        "id": "usccb-1macc-12",
        "label": "USCCB · 1 Maccabees 12 (NABRE text and notes; link only)",
        "url": "https://bible.usccb.org/bible/1maccabees/12",
        "license": "link-only"
      },
      {
        "id": "usccb-1macc-14",
        "label": "USCCB · 1 Maccabees 14 (NABRE text and notes; link only)",
        "url": "https://bible.usccb.org/bible/1maccabees/14",
        "license": "link-only"
      },
      {
        "id": "unesco-rome-context",
        "label": "UNESCO · Historic Centre of Rome; Republican city context",
        "url": "https://whc.unesco.org/en/list/91/",
        "license": "link-only"
      }
    ]
  }
].map(({extraSources,...e})=>({...e,sources:[...sources,...extraSources]}))
