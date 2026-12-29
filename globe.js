// Проекция видимой полусферы. Для каждого пикселя заранее вычисляем долготу,
// широту и свет. При вращении меняется только смещение вдоль параллелей.
function globe(canvas) {
 const ctx=canvas.getContext('2d')
 const img=new Image()
 img.onload=()=>{
  const texture=document.createElement('canvas')
  const W=texture.width=2048,H=texture.height=1024
  const source=texture.getContext('2d')
  source.drawImage(img,0,0,W,H)
  const map=source.getImageData(0,0,W,H).data
  let moon
  const night=new Image()
  night.onload=()=>{
    source.drawImage(night,0,0,W,H)
    moon=source.getImageData(0,0,W,H).data
    draw()
  }
  night.src=moonMap

  const n=canvas.width=canvas.height=innerWidth<600?360:680
  const frame=ctx.createImageData(n,n), out=frame.data
  const uv=new Int32Array(n*n), shade=new Float32Array(n*n), rim=new Float32Array(n*n)
  const lunarLight=new Float32Array(n*n)
  const a=.4, cos=Math.cos(a),sin=Math.sin(a)
  for(let i=0;i<n*n;i++){
    const x=(2*(i%n)+1)/n-1,y=1-(2*Math.floor(i/n)+1)/n
    if(x*x+y*y>=1) continue
    const z=Math.sqrt(1-x*x-y*y)
    const lat=Math.asin(y*cos+z*sin),lon=Math.atan2(x,z*cos-y*sin)
    uv[i]=Math.floor((.5-lat/Math.PI)*H)*W+Math.floor((.5+lon/(Math.PI*2))*W)
    shade[i]=.22+1.13*Math.max(0,-.56*x+.54*y+.64*z)**.73
    rim[i]=(1-z)**3
    out[i*4+3]=255
  }
  let angle=document.documentElement.dataset.theme==="night"?0:.15,drag=null,velocity=0,last=0,visible=true
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  function illuminate(){
    const phase=[.62,1.57,2.32,0][moonPhase]
    for(let i=0;i<uv.length;i++){
      if(!out[4*i+3])continue
      const x=(2*(i%n)+1)/n-1,z=1-Math.cbrt(rim[i])
      lunarLight[i]=.09+1.5*Math.max(0,x*Math.sin(phase)+z*Math.cos(phase))**.42
    }
    draw()
  }
  window.addEventListener('scope-theme',()=>{angle=document.documentElement.dataset.theme==='night'?0:.15;illuminate()})
  window.addEventListener('scope-phase',illuminate)
  illuminate()
  function draw(){
    const dark=document.documentElement.dataset.theme==='night' && moon
    const offset=Math.round(angle*W)
    for(let i=0;i<uv.length;i++){
      const k=4*i
      if(!out[k+3])continue
      const j=4*((uv[i]&~2047)+((uv[i]+offset)&2047))
      const b=shade[i],h=rim[i]
      if(dark){
        const v=moon[j]*lunarLight[i]
        out[k]=v*1.05+5+h*14
        out[k+1]=v+9+h*18
        out[k+2]=v*.92+20+h*25
        continue
      }
      out[k]=map[j]*b+5+h*50
      out[k+1]=map[j+1]*b+10+h*72
      out[k+2]=map[j+2]*b+15+h*95
    }
    ctx.putImageData(frame,0,0)
  }
  function run(now){
    const dt=Math.min(55,now-last)
    if(visible && dt>30 && drag===null && !reduce.matches && !document.querySelector('dialog[open]')){
      angle+=dt*((document.documentElement.dataset.theme==="night"?.000002:.000010)+velocity)
      velocity*=.91
      draw();last=now
    }
    if(visible&&!reduce.matches)requestAnimationFrame(run)
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX;velocity=0}
  canvas.onpointermove=e=>{
    if(drag===null)return
    const step=(drag-e.clientX)/(canvas.clientWidth*3.5)
    velocity=step*.022;angle+=step;drag=e.clientX;draw()
  }
  canvas.onlostpointercapture=()=>drag=null
  canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.04:.04;draw()}}
  draw()
  visible=false
  new IntersectionObserver(([entry])=>{
    const was=visible
    visible=entry.isIntersecting
    if(visible&&!was)requestAnimationFrame(run)
  }).observe(canvas)
  reduce.onchange=()=>{if(visible&&!reduce.matches)requestAnimationFrame(run)}
 }
 img.src=earthMap
}
