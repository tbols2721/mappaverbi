import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2022', reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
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
