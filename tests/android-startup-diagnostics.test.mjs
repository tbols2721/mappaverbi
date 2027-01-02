import assert from 'node:assert/strict'
import test from 'node:test'
import {parsePids,summarizeNativeStartup,captureNativeStartup,packageWebViewPids} from './android-startup-diagnostics.mjs'
const id='io.github.tbols2721.mappaverbi'
test('reports exact package observations without raw evidence or false substring matches',()=>{
 const input={pidof:'123 456\n',activity:'topResumedActivity=ActivityRecord{ '+id+'/.MainActivity}',window:'mCurrentFocus=Window{ '+id+'/.MainActivity}',sockets:'other @webview_devtools_remote_123\nother @webview_devtools_remote_4567',crash:'Process: '+id+', PID: 123\nraw synthetic crash detail'}
 const result=summarizeNativeStartup(input)
 assert.deepEqual(result.pids,[123,456]);assert.equal(result.resumed,true);assert.equal(result.focused,true);assert.deepEqual(result.matchingDevtoolsPids,[123]);assert.equal(result.crashBufferExactPackage,true)
 assert.ok(!JSON.stringify(result).includes('raw synthetic'))
 const unrelated=summarizeNativeStartup({pidof:'',activity:'mResumedActivity=x.'+id+'/',window:'mCurrentFocus='+id+'.other/',crash:'Process: '+id+'.other, PID: 12',sockets:'other'})
 assert.equal(unrelated.resumed,false);assert.equal(unrelated.focused,false);assert.equal(unrelated.crashBufferExactPackage,false);assert.deepEqual(unrelated.pids,[])
 assert.equal(parsePids('1\ninvalid'),null);assert.equal(parsePids('0'),null);assert.equal(parsePids('4294967296'),null)
})
test('transport observations are bounded and emulator-only; errors remain unknown',async()=>{
 const calls=[]
 const f=async(cmd,args,opts)=>{calls.push({cmd,args,opts});if(args.includes('pidof'))throw Object.assign(new Error(),{code:1,stdout:'',stderr:''});throw new Error('unavailable')}
 await assert.rejects(captureNativeStartup('physical-device',f));assert.equal(calls.length,0)
 const summary=await captureNativeStartup('emulator-5554',f)
 assert.equal(calls.length,5);assert.ok(calls.every(x=>x.cmd==='adb'&&x.args[0]==='-s'&&x.args[1]==='emulator-5554'&&x.opts.timeout===2500&&x.opts.maxBuffer===512*1024))
 assert.deepEqual(summary.pids,[]);assert.equal(summary.resumed,null);assert.equal(summary.crashBufferExactPackage,null)
 assert.deepEqual(packageWebViewPids({webViews:()=>[{pkg:()=>id,pid:()=>91},{pkg:()=>id+'.other',pid:()=>92}]}),[91])
 assert.equal(packageWebViewPids({webViews:()=>{throw new Error()}}),null)
})
