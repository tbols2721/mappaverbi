// Test-only WebView input, not physical Android interaction.
// https://playwright.dev/docs/api/class-browsercontext#browser-context-new-cdp-session
// https://chromedevtools.github.io/devtools-protocol/tot/Input/#method-dispatchTouchEvent
import assert from 'node:assert/strict'

export async function dispatchWebViewTouch(session,box){
  const {x,y,width,height,visualLeft,visualTop,visualWidth,visualHeight,scale,dpr,hit}=box
  assert.ok([x,y,width,height,visualLeft,visualTop,visualWidth,visualHeight,scale,dpr].every(Number.isFinite),'Invalid WebView touch geometry')
  // Only the exact unzoomed viewport is supported by this emulator fixture.
  assert.ok(hit===true&&scale===1&&dpr>0&&visualLeft===0&&visualTop===0&&width>=48&&height>=48&&x>=0&&y>=0&&x+width<=visualWidth&&y+height<=visualHeight,'WebView touch target must be fully visible, hit-tested and unzoomed')
  const point={x:x+width/2,y:y+height/2}
  // A single paired interaction with default properties; no force, retry,
  // emulated screen offset, DOM click or alternative success path.
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  return point
}
