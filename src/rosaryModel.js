// The four separators in the loop plus the two large pendant beads make six Our Fathers.
export const large = [1,5,16,27,38,49]
export const stones = {
  lapis: ['Lapis lazuli','#407acb','#081747','#3379bf','#7fc9ef'],
  pearl: ['Ivory pearl','#f9e5c0','#8f7c73','#f4e2cf','#fff6d0'],
  garnet: ['Garnet','#c24456','#320820','#ac233f','#ff8464']
}
export const beadName=n=>n===60?'Center medal':n===0?'Crucifix':'Bead '+n+' of 59'
export function stepForPosition(steps,n) {
  if(n===0)return 0
  if(n===60)return steps.findIndex(s=>s.key==='queen')
  if(n<5)return n+1
  const decade=1+Math.floor((n-5)/11),bead=(n-5)%11
  return steps.findIndex(s=>s.decade===decade&&(bead?s.key==='hail'&&s.bead===bead:s.key==='meditation'))
}
export const positions=Array.from({length:61},(_,n)=>{
  if(!n)return [.05,-4.54,.04]
  if(n<=5)return [.035*Math.sin(1.26*n),-3.39+(n-1)*.423,.06*Math.sin(n)]
  if(n===60)return [0,-1.15,0]
  const j=n-5
  // More chain at the medal and on both sides of each larger bead.
  const a=(j+.5+Math.floor(j/11)*.5-(j%11?0:.25))*Math.PI*2/58
  return [-2.82*Math.sin(a)*(1-.05*Math.cos(a)),1.72-2.87*Math.cos(a),
    .13*Math.sin(a*3)+.06*Math.sin(a*6)]
})
