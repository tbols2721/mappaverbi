import exile from './exileContext.js'
import wisdom from './wisdomContext.js'
import maccabees from './maccabeesContext.js'
import {series} from './series.js'

export const chapters={...exile,...wisdom,...maccabees}
export function chapterGuide(row){
  if(!row)return
  const [book,chapter]=row.id.split('.')
  const intro=chapters[book+'.'+chapter]
  if(intro)return {title:'Reading this chapter',text:intro[0],label:intro[1],url:intro[2]}
  const unit=series(row)
  if(unit)return {title:unit[3],text:unit[4],ref:unit[5],range:unit[1]===unit[2]?unit[1]:unit[1]+'–'+unit[2]}
}
