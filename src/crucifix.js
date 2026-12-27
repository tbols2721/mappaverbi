// A small cast pendant. Coordinates are in thousandths of a scene unit.
// The three metals each share a single, indexed mesh.
export function crucifix(THREE, gold, highlight, dark) {
  const group = new THREE.Group()
  group.name = 'Crucifix'
  const tau = Math.PI * 2
  const {cos,sin,hypot} = Math
  const metal = () => ({positions:[],indices:[]})
  const frame = metal(), relief = metal(), oxide = metal()

  // Sweep closed rings. Adjacent rings share normals along the casting.
  function band(m, count, sides, point, loop=false) {
    const start = m.positions.length/3
    for(let i=0;i<count;i++) {
      for(let j=0;j<sides;j++) {
        m.positions.push(...point(i,j*tau/sides,j))
        if(i+1===count && !loop) continue
        const here=start+i*sides, next=start+(i+1)%count*sides, k=(j+1)%sides
        m.indices.push(here+j,next+j,next+k, here+j,next+k,here+k)
      }
    }
  }
  function ring(m,x,y,z,r,w,n=32) {
    band(m,8,n,(i,a)=>{
      const b=i*tau/8, d=r+w*cos(b)
      return [x+d*sin(a),y+d*cos(a),z+w*sin(b)]
    },true)
  }
  const world = (x,y,z) => [x,y,z]
  function oval(m,x,y,z,rx,ry,rz,angle=0,transform=world,n=10) {
    band(m,7,n,(i,a)=>{
      const lat=i*Math.PI/6, u=rx*sin(lat)*sin(a), v=ry*cos(lat)
      return transform(x+u*cos(angle)-v*sin(angle),y+v*cos(angle)+u*sin(angle),z+rz*sin(lat)*cos(a))
    })
  }
  // Each control point describes a center and two radii. Project the
  // tangent into the pendant plane so the depth of the relief stays stable.
  function sweep(m,points,n=10,steps=2,transform=world) {
    const keys = points.map(([x,y,z,r,d=r])=>[x,y,z,r,d])
    const rows = []
    for(let i=0;i<keys.length-1;i++) {
      const a=keys[Math.max(i-1,0)], b=keys[i], c=keys[i+1], d=keys[Math.min(i+2,keys.length-1)]
      for(let j=0;j<steps;j++) {
        const t=j/steps
        rows.push(b.map((v,k)=>v+t*.5*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k])))))
      }
    }
    rows.push(keys.at(-1))
    band(m,rows.length,n,(i,a)=>{
      const [x,y,z,r,depth]=rows[i]
      const p=rows[Math.max(0,i-1)], q=rows[Math.min(i+1,rows.length-1)]
      const x1=q[0]-p[0], y1=q[1]-p[1]
      const k=sin(a)*r/(hypot(x1,y1)||1)
      return transform(x-y1*k,y+x1*k,z+depth*cos(a))
    })
  }

  // Clockwise outline. Offset a common profile to form the rounded outer
  // edge, a polished fillet and the recessed field inside the cross.
  function casting(outline,profile,face) {
    const count=outline.length
    const normals=outline.map(([x,y],i)=>{
      const [u,v]=outline[(i+1)%count], length=hypot(u-x,v-y)
      return [(v-y)/length,(x-u)/length]
    })
    const points=outline.map(([x,y],i)=>{
      const [u,v]=normals[(i+count-1)%count], [a,b]=normals[i]
      const scale=1/(1+u*a+v*b)
      return (w,z)=>[x+w*(a+u)*scale,y+w*(b+v)*scale,z]
    })
    band(frame,profile.length,count,(i,a,j)=>points[j](...profile[i]))
    function cap(m,edge,back) {
      const start=m.positions.length/3
      const contour=points.map(p=>{
        const [x,y,z]=p(...edge)
        m.positions.push(x,y,z)
        return new THREE.Vector2(x,y)
      })
      for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(contour,[])) {
        m.indices.push(start+a,start+(back?c:b),start+(back?b:c))
      }
    }
    cap(frame,profile[0],true)
    cap(face,profile.at(-1),false)
  }
  const border=[]
  for(const [i,h] of [425,475,970,475].entries()) {
    const r=(u,v)=>[[u,220+v],[v,220-u],[-u,220-v],[-v,220+u]][i]
    const side=[[-79,139],[-79,h-155],[-82,h-132],[-91,h-111],[-104,h-90],
      [-110,h-72],[-110,h-54],[-103,h-37],[-89,h-26],[-65,h-21],[-43,h-12],[-26,h-3]]
    border.push(...side.map(p=>r(...p)),r(0,h),...side.reverse().map(([x,y])=>r(-x,y)))
    border.push(r(81,120),r(87,104),r(95,95),r(104,87),r(120,81))
  }
  casting(border,[[11,-34],[5,-32],[1,-27],[0,-21],[0,19],[1,25],[5,31],[11,34],
    [17,34],[20,32],[22,27],[25,26]],oxide)
  ring(frame,0,690,0,47,13,40)
  oval(frame,0,639,0,29,15,22)

  // Small, four-petalled finials, cut into the bronze field.
  for(const [x,y,size] of [[0,566,1],[0,-671,1],[-423,220,.55],[423,220,.55]]) {
    for(let k=0;k<4;k++) {
      const a=k*Math.PI/2
      oval(frame,x-29*size*sin(a),y+29*size*cos(a),28,8*size,18*size,6,a,world,8)
    }
    oval(relief,x,y,31,13*size,13*size,8)
  }
  ring(frame,-17,230,46,86,5,40)
  for(const s of [-1,1]) {
    // The three short bars of the cruciform halo.
    for(const y of [222,230,238]) sweep(frame,[[s*33-17,y,43,2],[s*83-17,y,43,2]],6,1)
  }
  for(const x of [-25,-17,-9]) sweep(frame,[[x,280,43,2],[x,314,43,2]],6,1)

  // Titulus with relief lettering. Draw the inscription in metal so it
  // works with no canvas, font, texture or additional material.
  casting([[-94,433],[-84,442],[84,442],[94,433],[94,385],[84,376],[-84,376],[-94,385]],
    [[4,27],[0,32],[0,44],[4,48]],relief)
  for(const x of [-78,78]) oval(frame,x,409,48,5,5,4,0,world,8)
  function letter(path) {
    for(let i=1;i<path.length;i++) {
      const [x,y]=path[i-1], [u,v]=path[i]
      sweep(oxide,[[x,y+409,48,3.2],[u,v+409,48,3.2]],6,1)
    }
  }
  for(const x of [-53,53]) {
    letter([[x,19],[x,-19]])
    for(const y of [-18,18]) letter([[x-8,y],[x+8,y]])
  }
  letter([[-30,-20],[-30,18],[-7,-18],[-7,20]])
  letter([[8,-20],[8,18],[23,18],[30,12],[30,5],[23,0],[8,0]])
  letter([[16,0],[32,-20]])

  // An arched torso with a lowered shoulder line and a turn at the hips.
  // Carve the sternum, rib arch and abdomen into one continuous surface.
  function torso(x,y,z) {
    if(z<99) return [x,y,z]
    const side = Math.abs(x+Math.max(0,(100-y)*.045))
    const curve = (v,center,spread)=>Math.exp(-(((v-center)/spread)**2))
    const chest = (curve(side,38,34)*12-curve(side,0,6)*3)*curve(y,123,27)
    const ribs = (curve(y,92-side*.61,10)*5-curve(y,80-side*.61,12)*3)*curve(side,42,29)
    const abdomen = (6*curve(side,19,18)-2*curve(side,0,5))*
      (curve(y,55,17)+curve(y,21,15)+curve(y,-14,18))
    return [x,y,z+(chest+ribs+abdomen)*Math.min(1,(z-99)/25)]
  }
  sweep(relief,[[0,186,85,12,15],[0,168,88,65,37],[0,142,91,93,48],
    [0,115,94,87,52],[0,83,97,75,48],[-3,47,99,63,41],[-7,8,96,53,39],
    [-6,-35,90,57,39],[1,-77,85,67,43],[3,-106,84,63,44],[3,-137,85,32,24]],40,6,torso)
  sweep(relief,[[-15,235,121,28],[-11,204,107,33],[-4,173,103,35],[0,145,94,44]],14)
  for(const s of [-1,1]) {
    // Taut arms, with a slight bend at the elbows and narrower wrists.
    sweep(relief,[[55*s,142,88,24],[87*s,150,90,35,37],[118*s,166,85,30],
      [159*s,182,82,27],[197*s,199,78,21],[211*s,205,76,22],[242*s,218,70,24],
      [276*s,232,63,18],[311*s,243,54,13],[334*s,245,50,15]],14)
    oval(relief,339*s,245,49,27,20,12,-s*.07)
    for(let f=0;f<4;f++) {
      const y=257-8*f, end=385-Math.abs(1-f)*5
      sweep(relief,[[348*s,y,49,5],[366*s,y+1,49,4.8],[end*s,y+3-f*3,45,3.8],
        [(end+3)*s,y+2-f*3,43,0]],7,1)
    }
    sweep(relief,[[328*s,252,51,7],[337*s,265,49,6],[348*s,272,46,4],[352*s,273,45,0]],8)
    oval(oxide,338*s,245,61,7,7,4)
    oval(frame,338*s,246,64,4,4,2,0,world,8)
  }

  // Both knees come forward. One ankle crosses over the other.
  for(const s of [1,-1]) {
    const near=s<0, lift=near?36:0, ankle=near?9:-10
    sweep(relief,[[s*32,-111,86,31],[s*37,-154,90,37],[s*39-9,-209,110,34],
      [s*39-19,-259,124,27],[s*38-23,-289,128,24,27],[s*34-22,-315,114,22],
      [s*31-16,-353,93+lift*.4,26],[s*27-12,-390,81+lift*.6,21],
      [s*14-6,-443,68+lift*.9,14],[ankle,-487,61+lift,14],[ankle,-505,62+lift,11]],14)
    sweep(relief,[[ankle,-481,64+lift,13],[ankle-2,-507,68+lift,18,22],
      [ankle-5,-534,77+lift,19,15],[ankle-10,-552,83+lift,18,12],
      [ankle-13,-561,84+lift,11,8],[ankle-14,-565,84+lift,0]],12)
  }
  oval(oxide,1,-525,131,8,8,5)
  oval(frame,1,-524,134,5,5,3)

  // Gathered mantle. Flutes cast real highlights as the pendant turns.
  const folds=[[-39,50,34],[-48,63,40],[-72,70,47],[-106,78,49],[-143,80,51],[-164,76,48],[-167,67,42]]
  band(frame,folds.length,56,(i,a)=>{
    const [y,r,d]=folds[i], pleat=sin(a*9+i*.45)*3+sin(a*5-i*.42)*3
    return [2+(r+pleat)*sin(a),y+sin(a)*17+sin(a*3)*5,92+(d+pleat)*cos(a)]
  })
  for(let i=0;i<3;i++) sweep(relief,[[-63,-66-i*24,116,3],[-41,-77-i*28,137,4],
    [-16,-82-i*27,147,4],[8,-77-i*25,147,5],[46,-60-i*16,135,4],[66,-54,110,1]],8)
  oval(frame,66,-64,119,19,16,15,-.4)
  sweep(frame,[[63,-62,115,9],[80,-91,108,16,9],[79,-133,105,14,8],
    [94,-162,110,17,7],[99,-182,114,0]],10)

  // Incline the head forward and towards Christ's right shoulder.
  const rotation=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.34,-.32,.36,'ZXY'))
  const head=(x,y,z)=>{
    const p=new THREE.Vector3(x,y,z).applyMatrix4(rotation)
    return [p.x-21,p.y+224,p.z+142]
  }
  oval(frame,0,5,-13,53,64,39,0,head,16)
  sweep(relief,[[0,53,1,0],[0,47,4,28,27],[0,31,7,39,37],[0,9,10,41,38],
    [0,-14,10,37,34],[0,-34,14,29,26],[0,-46,17,16,17],[0,-51,19,0]],16,2,head)
  for(const s of [-1,1]) {
    for(let j=0;j<3;j++) sweep(frame,[[s*6,56-j*3,7,5],[s*29,43,24-j*9,13],
      [s*(39+j*5),18,19-j*12,12],[s*(42+j*6),-13,12-j*13,11],
      [s*(38+j*8),-42,3-j*12,10],[s*(49+j*6),-64-j*4,-10-j*11,8],
      [s*(40+j*7),-87-j*4,-23-j*10,0]],9,2,head)
    sweep(frame,[[34*s,-11,20,3],[28*s,-28,33,8],[14*s,-42,35,13],
      [5*s,-55,33,10],[7*s,-64,31,0]],10,2,head)
    sweep(frame,[[0,-21,44,2],[12*s,-24,45,4],[22*s,-31,39,2]],7,2,head)
    sweep(relief,[[4*s,8,46,3],[16*s,12,45,5],[31*s,9,34,1]],8,2,head)
    sweep(oxide,[[7*s,0,47,1],[16*s,-3,45,2],[26*s,0,39,1]],6,2,head)
  }
  sweep(relief,[[0,10,46,3],[0,-11,52,5],[0,-16,51,7],[0,-19,47,1]],10,2,head)
  // Two twisted strands, with small projecting thorns.
  for(const s of [-1,1]) {
    const twig=[]
    for(let j=0;j<=28;j++) {
      const a=(j-14)*Math.PI/20
      twig.push([54*sin(a),22+4*s*sin(a*9)+sin(a)*4,46*cos(a)+4,3])
    }
    sweep(oxide,twig,6,1,head)
  }
  for(let j=-3;j<=3;j++) {
    const a=j*.43
    sweep(frame,[[53*sin(a),23,45*cos(a)+4,4],[61*sin(a)-6,38,51*cos(a)+4,0]],6,1,head)
  }

  for(const [name,m,material] of [['Casting',frame,gold],['Corpus',relief,highlight],['Recesses',oxide,dark]]) {
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(m.positions,3))
    geometry.setIndex(m.indices)
    geometry.scale(.001,.001,.001)
    geometry.computeVertexNormals()
    const mesh=new THREE.Mesh(geometry,material)
    mesh.name=name
    group.add(mesh)
  }
  return group
}
