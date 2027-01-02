// Test-only WebView input, not physical Android interaction.
// https://playwright.dev/docs/api/class-browsercontext#browser-context-new-cdp-session
// https://chromedevtools.github.io/devtools-protocol/tot/Input/#method-dispatchTouchEvent
import assert from 'node:assert/strict'

export async function dispatchWebViewTouch(session,box){
  const {x,y,width,height,visualLeft,visualTop,visualWidth,visualHeight,scale,dpr,hit}=box
  assert.ok([x,y,width,height,visualLeft,visualTop,visualWidth,visualHeight,scale,dpr].every(Number.isFinite),'Invalid WebView touch geometry')
  // Match the stable layout measurement's one CSS pixel edge tolerance.
  // Actual main run 53238744397: y=520.03125, height=48, viewport=568,
  // a fractional 0.03125px edge overrun. The hit-tested center is interior.
  // Only the unzoomed viewport is supported; reject larger overrun,
  // invalid dimensions, or any center on/outside the viewport.
  const point={x:x+width/2,y:y+height/2}
  assert.ok(hit===true&&scale===1&&dpr>0&&visualLeft===0&&visualTop===0&&visualWidth>0&&visualHeight>0&&width>=48&&height>=48&&x>=-1&&y>=-1&&x+width<=visualWidth+1&&y+height<=visualHeight+1&&point.x>0&&point.x<visualWidth&&point.y>0&&point.y<visualHeight,'WebView touch target must be visible within one CSS pixel, hit-tested and unzoomed')
  // A single paired interaction with default properties; no force, retry,
  // emulated screen offset, DOM click or alternative success path.
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  return point
}
