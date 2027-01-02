// Failure-only, bounded observations from an already verified disposable emulator.
// Never print raw logcat, window, process, URL, or journal data.
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
const exec=promisify(execFile)
const packageId='io.github.tbols2721.mappaverbi'
const escaped=packageId.replaceAll('.','\\.')
const positivePid=s=>typeof s==='number'&&Number.isSafeInteger(s)&&s>0&&s<=2147483647
export function parsePids(text){
  const value=text.trim()
  if(value==='')return []
  if(!/^[0-9]+(?:\s+[0-9]+)*$/.test(value))return null
  const result=value.split(/\s+/).map(Number)
  return result.length<=16&&result.every(positivePid)?[...new Set(result)]:null
}
export function summarizeNativeStartup({pidof=null,activity=null,window=null,sockets=null,crash=null}={}){
  const pids=typeof pidof==='string'?parsePids(pidof):null
  const containsActivity=(text,pattern)=>typeof text==='string'?text.split('\n').some(line=>pattern.test(line)):null
  const pidSockets=typeof sockets==='string'&&pids!==null?pids.filter(pid=>new RegExp('(?:^|\\s)@?webview_devtools_remote_'+pid+'(?:\\s|$)','m').test(sockets)):null
  const crashLines=typeof crash==='string'?crash.split('\n'):null
  const exactCrashPackage=crashLines?crashLines.some(line=>new RegExp('\\bProcess:\\s*'+escaped+'(?:,\\s*PID:\\s*[0-9]+|\\s*$)').test(line)):null
  return {
    pids,
    resumed:containsActivity(activity,new RegExp('(?:mResumedActivity|topResumedActivity).*(?:^|[\\s{])'+escaped+'(?:/|\\s)')),
    focused:containsActivity(window,new RegExp('(?:mCurrentFocus|mFocusedApp).*(?:^|[\\s{])'+escaped+'(?:/|\\s)')),
    matchingDevtoolsPids:pidSockets,
    crashBufferExactPackage:exactCrashPackage,
    crashBufferScope:'recent bounded emulator crash buffer, not event attribution',
  }
}
export async function captureNativeStartup(serial,execute=exec){
  if(!/^emulator-[0-9]+$/.test(serial))throw new Error('Refuse diagnostic on non-emulator')
  const specs={
    pidof:['shell','pidof',packageId],
    activity:['shell','dumpsys','activity','activities'],
    window:['shell','dumpsys','window','windows'],
    sockets:['shell','cat','/proc/net/unix'],
    crash:['logcat','-b','crash','-d','-t','120','-v','brief'],
  }
  const pairs=await Promise.all(Object.entries(specs).map(async([key,args])=>{
    try{
      const {stdout}=await execute('adb',['-s',serial,...args],{timeout:2500,maxBuffer:512*1024,encoding:'utf8',killSignal:'SIGKILL'})
      return [key,typeof stdout==='string'?stdout:null]
    }catch(error){
      if(key==='pidof'&&error?.code===1&&error?.stdout===''&&error?.stderr==='')return [key,'']
      return [key,null]
    }
  }))
  return summarizeNativeStartup(Object.fromEntries(pairs))
}
export function packageWebViewPids(device){
  try{
    const views=device.webViews().filter(view=>view.pkg()===packageId)
    if(views.length>16)return null
    const pids=views.map(view=>view.pid())
    return pids.every(positivePid)?pids:null
  }catch{return null}
}
