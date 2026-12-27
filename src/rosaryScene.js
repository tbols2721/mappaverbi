import * as T from './vendor/three.module.min.js'
import { jewelry } from './jewelry.js'
import { large } from './rosaryModel.js'

const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const point=e=>({x:e.clientX,y:e.clientY})
export function mountRosary(canvas,context,jump,failed) {
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  let shaderError=false
  renderer.debug.onShaderError=()=>{shaderError=true}
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1))
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,5,-5,.1,80)
  camera.position.z=24
  const root=new T.Group()
  scene.add(root)
  const {select,coords,soft}=jewelry(root)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const rot=new T.Euler(0,0,0,'ZXY')
  const projected=coords.map(()=>new T.Vector3())
  let current=0,zoom=1,spin=0,tilt=0,w=0,h=0,angle=0,unit=1,raf=0,dead=false
  const origin=new T.Vector3()
  function frame(){
    // On a short screen the pendant lies diagonally across the available space.
    angle=w/h>1.08?1.18:.073
    const limits=new T.Box3()
    const basis=new T.Euler(-.08,-.12,angle,'ZXY')
    coords.forEach((p,i)=>{
      const q=p.clone().applyEuler(basis)
      limits.expandByPoint(q)
      if(i===0)limits.expandByPoint(new T.Vector3(0,-.75,0).applyEuler(basis).add(q))
    })
    const size=limits.getSize(new T.Vector3())
    unit=Math.min(w/(size.x+.91),h/(size.y+.83))
    limits.getCenter(origin)
  }
  function render(){
    if(dead||!w||!h)return
    rot.set(-.08+tilt,-.12+spin,angle,'ZXY')
    root.rotation.copy(rot)
    const focus=coords[current].clone().applyEuler(rot)
    const center=origin.clone().lerp(focus,clamp((zoom-1)/1.15,0,1))
    const scale=unit*zoom
    const hx=w/(2*scale),hy=h/(2*scale)
    // Keep the selected bead in view while tilting or following the next step.
    center.x=clamp(center.x,focus.x-hx*.88,focus.x+hx*.88)
    center.y=clamp(center.y,focus.y-hy*.88,focus.y+hy*.88)
    root.position.set(-center.x,-center.y,0)
    camera.left=-hx;camera.right=hx;camera.top=hy;camera.bottom=-hy
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    if(shaderError){failed();return}
    coords.forEach((p,i)=>{
      const pos=projected[i].copy(p).applyMatrix4(root.matrixWorld).project(camera)
      pos.x=(pos.x+1)*w/2
      pos.y=(1-pos.y)*h/2
    })
    canvas.dataset.zoom=zoom.toFixed(2)
    canvas.dataset.spin=spin.toFixed(2)
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight
    if(!w||!h)return
    renderer.setSize(w,h,false)
    frame()
    render()
  }
  function change(n,finish){current=n;select(n,finish);render()}
  function magnify(delta){
    zoom=clamp(zoom*delta,1,6)
    render()
  }
  function turn(x,y){
    spin=clamp(spin+x,-1.04,1.22)
    tilt=clamp(tilt+y,-1.08,1.16)
    render()
  }
  function reset(){
    const t=performance.now(),a=tilt,b=spin,z=zoom
    cancelAnimationFrame(raf)
    function tick(now){
      const blend=reduced.matches?0:Math.pow(1-clamp((now-t)/310,0,1),3)
      tilt=blend*a;spin=blend*b;zoom=1+(z-1)*blend
      render()
      if(blend)raf=requestAnimationFrame(tick)
    }
    tick(t)
  }
  function pick(e){
    const r=canvas.getBoundingClientRect()
    const point={x:e.clientX-r.left,y:e.clientY-r.top}
    let nearest=-1,best=Infinity
    projected.forEach((p,i)=>{
      const radius=i===0?.72:i===60?.31:large.includes(i)?.18:.13
      const d=distance(p,point)
      if(d<Math.max(e.pointerType==='touch'?18:11,unit*zoom*radius+3)&&d<best){best=d;nearest=i}
    })
    return nearest
  }
  const fingers=new Map()
  let originTap,dragged
  const spread=()=>distance(...fingers.values())
  const listener=new AbortController()
  const on=(name,f)=>canvas.addEventListener(name,f,{signal:listener.signal,passive:false})
  on('pointerdown',e=>{
    if(e.button!==0)return
    cancelAnimationFrame(raf)
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,point(e))
    originTap=point(e);dragged=fingers.size>1
    canvas.style.cursor='grabbing'
  })
  on('pointermove',e=>{
    const old=fingers.get(e.pointerId)
    if(!old){
      canvas.style.cursor=pick(e)>=0?'pointer':'grab'
      return
    }
    const before=fingers.size===2?spread():0
    fingers.set(e.pointerId,point(e))
    if(distance(originTap,point(e))>5)dragged=true
    if(before>1)magnify(spread()/before)
    else if(fingers.size===1&&dragged)turn((e.clientX-old.x)*.008,(e.clientY-old.y)*.008)
  })
  on('pointerup',e=>{
    if(!fingers.delete(e.pointerId))return
    canvas.style.cursor='grab'
    if(dragged||distance(originTap,point(e))>6)return
    const n=pick(e)
    if(n!==-1)jump(n)
  })
  on('lostpointercapture',e=>fingers.delete(e.pointerId))
  on('pointercancel',e=>fingers.delete(e.pointerId))
  on('wheel',e=>{
    if(e.ctrlKey||e.metaKey)return
    e.preventDefault()
    cancelAnimationFrame(raf)
    magnify(Math.exp(clamp(-e.deltaY*.002,-.4,.4)))
  })
  on('keydown',e=>{
    const action={
      ArrowRight:()=>turn(.15,0),ArrowLeft:()=>turn(-.15,0),ArrowUp:()=>turn(0,-.15),ArrowDown:()=>turn(0,.15),
      '+':()=>magnify(1.5),'=':()=>magnify(1.5),'-':()=>magnify(1/1.5),Home:reset
    }[e.key]
    if(typeof action==='function'){e.preventDefault();cancelAnimationFrame(raf);action()}
  })
  on('webglcontextlost',e=>{e.preventDefault();failed()})
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  return {change,reset,zoom:factor=>{cancelAnimationFrame(raf);magnify(factor)},destroy(){
    dead=true
    cancelAnimationFrame(raf)
    listener.abort()
    observer.disconnect()
    const resources=new Set()
    root.traverse(o=>{
      if(o.isInstancedMesh)o.dispose()
      if(o.geometry)resources.add(o.geometry)
      if(o.material)resources.add(o.material)
    })
    for(const res of resources)res.dispose()
    soft.dispose()
    renderer.dispose()
  }}
}
