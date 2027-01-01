import {freezeMeaning} from '../verseMeaningIndex.js'
export const source=(id,author,title,tradition,edition,url)=>({id,author,title,tradition,edition,url,rights:'Link and original editorial paraphrase only; no source text or media reproduced.'})
export const reading=(sourceId,locator,body,limit,relation='direct-commentary')=>({sourceId,locator,body,limit,relation})
export {freezeMeaning}
