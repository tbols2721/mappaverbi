import * as T from './vendor/three.module.min.js'
import {crucifix} from './crucifix.js'
import {positions, large, stones} from './rosaryModel.js'

const {sin,cos,PI}=Math
const V=(...a)=>new T.Vector3(...a)
const ring=(r,w,n=26)=>new T.TorusGeometry(r,w,7,n)
const sphere=new T.SphereGeometry(1,28,20)
const north=V(0,1,0)
function add(parent,g,m,x=0,y=0,z=0){
  const piece=new T.Mesh(g,m)
  piece.position.set(x,y,z)
  parent.add(piece)
  return piece
}
// A small virtual jewellery studio. Three reflection bands describe the curved metal.
// Stone colour varies in object space, so the flecks remain attached as it turns.
function material(palette,metal=false){
  const c=palette.map(s=>new T.Color(s))
  return new T.ShaderMaterial({
    uniforms:{low:{value:c[0]},mid:{value:c[1]},high:{value:c[2]},metal:{value:metal}},
    vertexShader:`
      varying vec3 localP;
      varying vec3 vN;
      void main(){
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        localP=position;
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          n=mat3(instanceMatrix)*n;
          localP+=instanceMatrix[3].xyz*3.;
        #endif
        vN=normalMatrix*n;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,
    fragmentShader:`
      uniform vec3 low,mid,high;
      uniform bool metal;
      varying vec3 localP;
      varying vec3 vN;
      float hash(vec3 p){
        p=fract(p*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        vec3 a=vec3(1.,0.,0.),b=a.yxz,c=a.yzx;
        return mix(mix(mix(hash(i),hash(i+a),f.x),mix(hash(i+b),hash(i+a+b),f.x),f.y),
                   mix(mix(hash(i+c),hash(i+a+c),f.x),mix(hash(i+b+c),hash(i+a+b+c),f.x),f.y),f.z);
      }
      void main(){
        vec3 N=normalize(vN);
        vec3 R=reflect(vec3(0,0,-1),N);
        float L=max(0.,dot(N,normalize(vec3(-.55,.84,.53))));
        float edge=pow(1.-clamp(N.z,0.,1.),2.);
        float key=max(0.,dot(N,normalize(vec3(-.40,.48,.77))));
        float fill=max(0.,dot(N,normalize(vec3(.69,.37,.63))));
        vec3 col;
        if(metal){
          float horizon=.5+.46*sin(R.y*6.+R.x*2.+R.z);
          col=mix(low,mid,.18+.54*L+.25*horizon);
          col=mix(col,high,.75*pow(horizon,4.)+.18*edge);
          col+=high*(1.5*pow(key,32.)+.83*pow(fill,26.));
        }else{
          float grain=noise(localP*2.1)*.5+noise(localP*6.3)*.3+noise(localP*23.)*.2;
          float flame=pow(max(0.,dot(N,normalize(vec3(.21,-.83,.55)))),3.);
          col=mix(low,mid,clamp(.12+grain*1.16+L*.54-.45,0.,1.));
          col*=.75+.35*L;
          col+=high*(flame*(.17+.28*grain)+edge*.4);
          col+=vec3(.96,.68,.24)*smoothstep(.94,.985,noise(localP*31.));
          col+=vec3(1.,.91,.74)*pow(key,85.)*1.4+vec3(.79,.91,1.)*(pow(key,12.)*.22+pow(fill,68.)*.64);
          col+=.28*high*pow(max(0.,dot(N,normalize(vec3(-.72,-.5,.38)))),20.);
        }
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  })
}
function medal(root,gold,light,blue){
  const g=new T.Group()
  g.position.set(...positions[60])
  root.add(g)
  add(g,sphere,gold).scale.set(.247,.305,.094)
  add(g,sphere,blue,0,0,.031).scale.set(.212,.265,.086)
  add(g,ring(.212,.016,48),light,0,0,.059).scale.y=1.24
  for(let i=0;i<12;i++){
    const a=i*PI/6
    add(g,sphere,light,.179*sin(a),.224*cos(a),.086).scale.setScalar(.014)
  }
  // Interlaced A and M, raised over the enamel.
  function wire(points,r=.011) {
    const path=new T.CurvePath()
    points.slice(1).forEach(([x,y],i)=>path.add(new T.LineCurve3(V(...points[i],.125),V(x,y,.125))))
    add(g,new T.TubeGeometry(path,46,r,7,false),light)
  }
  wire([[-.113,-.122],[0,.17],[.113,-.122]])
  wire([[-.107,-.106],[-.107,.062],[0,-.093],[.107,.062],[.107,-.106]],.009)
  wire([[-.082,-.028],[.082,-.028]])
  wire([[-.048,.13],[.048,.13]],.008)
}
// Reuse a single draw call for every object of a given shape and finish.
function batch(parent,geo,mat,items){
  const group=new T.InstancedMesh(geo,mat,items.length)
  const helper=new T.Object3D()
  items.forEach(([p,s,q],i)=>{
    helper.position.copy(p)
    helper.scale.setScalar(s)
    helper.quaternion.copy(q||new T.Quaternion())
    helper.updateMatrix()
    group.setMatrixAt(i,helper.matrix)
  })
  parent.add(group)
}
function gradient(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),paint=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [t,a] of [[0,1],[.32,.72],[.67,.18],[1,0]])paint.addColorStop(t,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=paint
  ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(canvas)
}
export function jewelry(root){
  const gold=material(['#532611','#e39a36','#fff2bd'],true)
  const light=material(['#805023','#ffd888','#fff8db'],true)
  const dark=material(['#230e06','#97511b','#d78d38'],true)
  const stone=material(stones.lapis.slice(2)),enamel=material(['#081429','#172b53','#78accd'])
  const cross=crucifix(T,gold,light,dark)
  cross.position.set(...positions[0])
  cross.rotation.z=.052
  root.add(cross)
  medal(root,gold,light,enamel)
  const coords=positions.map(p=>V(...p))
  const strand=[0,1,2,3,4,5,60,...Array.from({length:54},(_,i)=>i+6),60]
  const caps=[],gems=[],links=[],rib=[],accents=[],largeStones=[]
  const axis=dir=>new T.Quaternion().setFromUnitVectors(north,dir)
  const radius=n=>large.includes(n)?.178:.125
  const normal=V(0,0,1)
  for(let i=1;i<strand.length;i++){
    const n=strand[i],prev=strand[i-1]
    const a=prev===0?V(.014,-3.85,.04):coords[prev],b=coords[n]
    const dir=b.clone().sub(a).normalize()
    const end=j=>j===60?.235:j===0?.01:radius(j)*.91
    const start=end(prev),len=a.distanceTo(b)-start-end(n)
    const count=Math.max(1,Math.round(len/.063))
    for(let k=0;k<count;k++){
      const center=a.clone().addScaledVector(dir,start+len*(k+.5)/count)
      const q=axis(dir).multiply(new T.Quaternion().setFromAxisAngle(north,k%2?1.17:.23))
      links.push([center,Math.max(.84,len/count/.074),q])
    }
    if(n===60)continue
    const big=large.includes(n),size=radius(n),t=coords[strand[i+1]].clone().sub(a).normalize()
    const q=axis(t)
    ;(big?largeStones:gems).push([b,size,q])
    for(const d of [-1,1]){
      caps.push([b.clone().addScaledVector(t,d*size*.89),size*.51,q])
      accents.push([b.clone().addScaledVector(t,d*size*.99),size*.32,q])
      if(big)rib.push([b.clone().addScaledVector(t,d*.089),.157,q])
    }
  }
  const loop=ring(.038,.011,14).scale(.85,1.39,1)
  batch(root,loop,gold,links)
  batch(root,sphere,stone,gems)
  batch(root,sphere,gold,largeStones)
  batch(root,ring(1,.17).rotateX(PI/2),light,caps)
  batch(root,ring(1,.07).rotateX(PI/2),dark,rib)
  batch(root,new T.SphereGeometry(1,10,8),gold,accents)
  // Small sapphires inset in each of the larger gold beads.
  batch(root,new T.SphereGeometry(1,16,12),enamel,large.map(i=>[coords[i].clone().addScaledVector(normal,.157),.066]))
  batch(root,ring(.069,.009),light,large.map(i=>[coords[i].clone().addScaledVector(normal,.162),1]))
  const soft=gradient()
  const shadow=new T.MeshBasicMaterial({map:soft,transparent:true,color:0x000506,opacity:.84,depthWrite:false})
  const pad=new T.PlaneGeometry(1,1)
  batch(root,pad,shadow,coords.map((p,i)=>[p.clone().add(V(.07,-.087,-.24)),i===60?.99:i===0?1.22:radius(i)*4.8]))
  const focus=new T.Group()
  root.add(focus)
  const halo=add(focus,pad,new T.MeshBasicMaterial({map:soft,color:0xffb636,blending:T.AdditiveBlending,transparent:true,opacity:.78,depthWrite:false}),0,0,-.053)
  const outline=add(focus,ring(1,.023,68),new T.MeshBasicMaterial({color:0xffe6a8}),0,0,.031)
  const bright=add(focus,sphere,light)
  // Eight tiny rays make the current position visible even on the pearl finish.
  const rays=new T.Group()
  focus.add(rays)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    const r=add(rays,sphere,light,1.25*sin(a),1.25*cos(a),0)
    r.scale.set(.037,i%2?.087:.17,.037)
    r.rotation.z=-a
  }
  function select(n,finish){
    const [,,a,b,c]=stones[finish]
    ;[a,b,c].forEach((hex,i)=>stone.uniforms[['low','mid','high'][i]].value.set(hex))
    const r=n===0?.625:n===60?.4:radius(n)+.094
    focus.position.copy(coords[n])
    if(!n)focus.position.y+=.1
    halo.scale.setScalar(r*4.7)
    outline.scale.setScalar(r)
    rays.scale.setScalar(r)
    bright.visible=n>0&&n<60&&!large.includes(n)
    bright.scale.setScalar(radius(n)*1.08)
  }
  return {select,coords,soft}
}
