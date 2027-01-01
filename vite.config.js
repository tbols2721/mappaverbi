import {readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import { defineConfig } from 'vite'
import { changelogPlugin } from './scripts/changelog.mjs'

export default defineConfig({
  plugins: [changelogPlugin(),{
    name:'patristic-index',
    buildStart(){
      this.addWatchFile('data/patristic.json')
    },
    configureServer(server){
      server.middlewares.use('/study/patristic.gz',(_req,res)=>{
        res.setHeader('Content-Type','application/gzip')
        res.end(gzipSync(readFileSync('data/patristic.json')))
      })
    },
    generateBundle(){
      this.emitFile({type:'asset',fileName:'study/patristic.gz',source:gzipSync(readFileSync('data/patristic.json'),{level:9})})
    }
  }],
  // The same checked build serves the new project path, local previews and
  // the native WebView root. An absolute base would break those other targets.
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2022', reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.match(/\/gaps\w+\.js$/)) return 'guides-'+id.split('/').at(-1).slice(4,-3)
          if (id.match(/(pontiffs|fathers|Popes|secondCentury|councils|popeList|church)\.(js|json)$/)) return 'church'
          if (id.match(/(bookNotes|exegesis|haydock|verseOT|verseGospel|verseSermon|versePaschal|verseCatholic|verseActs|verseJohn|verseOther|verseOrigins|versePoetry|verseProphets|readingProphets|readingKings|readingUnits|exileContext|maccabeesContext|wisdomContext)\.(js|json)$/)) return 'study'
          if (id.match(/(verseDiaspora|verseLaw|verseWisdomNew|verseJudith|verseExile|verseDaniel|verseElijah|guidedStudies)\.js$/)) return 'guides'
          if (id.includes('/src/vendor/three.')) return 'three'
          if (id.endsWith('/coast.json')) return 'coast'
          if (id.includes('/src/people/')) return 'witnesses'
        }
      }
    }
  }
})
