// Shared map math: local equirectangular projection with center-latitude scale,
// deliberately approximate for broad regional views, not a navigation tool.
export const MAP_BOUNDS=[-18,18,58,58]
export const zoomLimits={min:0.5,max:32}
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
export function mapFrame(coordinates,w,h,regional=false,extent=null){
  const xs=coordinates.map(p=>p[0]),ys=coordinates.map(p=>p[1])
  const [left,bottom,right,top]=extent||(regional?[30,26.9,36.4,33.25]:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)])
  const mid=(top+bottom)/2,ratio=Math.cos(mid*Math.PI/180)
  return {x:(left+right)/2,y:mid,ratio,unit:Math.max(1,Math.min(Math.max(1,w-88)/(Math.max(.025,right-left)*ratio),Math.max(1,h-140)/Math.max(.02,top-bottom)))}
}
export function projection(frame,view,w,h){
  const sx=frame.unit*view.zoom*frame.ratio,sy=frame.unit*view.zoom
  const project=([lon,lat])=>[w/2+(lon-view.x)*sx,h/2+(view.y-lat)*sy]
  const invert=([x,y])=>[view.x+(x-w/2)/sx,view.y-(y-h/2)/sy]
  return {sx,sy,project,invert,visible:[...invert([0,h]),...invert([w,0])]}
}
export function zoomAt(frame,view,w,h,point,factor){
  const [lon,lat]=projection(frame,view,w,h).invert(point)
  const zoom=clamp(view.zoom*factor,zoomLimits.min,zoomLimits.max)
  const sx=frame.unit*zoom*frame.ratio,sy=frame.unit*zoom
  return {zoom,x:clamp(lon-(point[0]-w/2)/sx,-180,180),y:clamp(lat+(point[1]-h/2)/sy,-75,75)}
}
export function panBy(frame,view,dx,dy){
  return {...view,x:clamp(view.x-dx/(frame.unit*view.zoom*frame.ratio),-180,180),y:clamp(view.y+dy/(frame.unit*view.zoom),-75,75)}
}
export function intersects(a,b){return a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1]}
export function distanceScale(w,sy){
  const maxKm=(Math.min(w*.25,95)*111.2)/sy,power=10**Math.floor(Math.log10(maxKm))
  const km=[5,2,1].find(m=>m*power<=maxKm)*power
  return {km,pixels:km*sy/111.2}
}
