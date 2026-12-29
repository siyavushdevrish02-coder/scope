// Один кадр зависит только от времени. Поэтому перемотка работает в обе стороны.
function drawScene(canvas, id, t) {
  const c = canvas.getContext('2d')
  c.setTransform(canvas.width/720,0,0,canvas.height/400,0,0)
  const ink='#14263b', cream='#fff3ce', gold='#ffbd54', red='#ed583b'
  const {sin,cos,PI,exp}=Math
  const ease=(a,b)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)}
  function oval(x,y,w,h,color) {
    c.beginPath(); c.ellipse(x,y,w,h,0,0,PI*2); c.fillStyle=color; c.fill()
  }
  function box(x,y,w,h,color,r=0) {
    c.beginPath(); c.roundRect(x,y,w,h,r); c.fillStyle=color; c.fill()
  }
  function line(color,w,...points) {
    c.beginPath(); c.moveTo(...points[0])
    for(const p of points.slice(1)) c.lineTo(...p)
    c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=color; c.lineWidth=w; c.stroke()
  }
  function shape(color,...points) {
    c.beginPath(); for(const p of points) c.lineTo(...p)
    c.fillStyle=color; c.fill()
  }
  box(0,0,720,400,ink)
  if(id==='hike') {
    box(0,0,720,400,'#ffcf92')
    oval(472,98,62,62,'#fff2c2')
    for(let i=0;i<4;i++){
      const x=i*220-50,y=65+45*sin(i*5)
      shape('#879fae',[x-235,310],[x,y],[x+245,310])
      shape('#587992',[x,y],[x+245,310],[x+64,310])
      shape(cream,[x-56,y+58],[x,y],[x+62,y+62],[x+5,y+40],[x-14,y+53])
    }
    for(let i=0;i<46;i++){
      const x=i*17,h=30+54*(1+sin(i*.19))+22*cos(i*4)
      shape('#2b5360',[x-30,342],[x,340-h],[x+30,342])
    }
    box(0,324,720,76,ink)
    for(const d of [-35,0,35]) line(ink,6,[134,245],[134+d,324])
    box(110,212,52,34,ink,6); box(160,217,16,22,ink,3)
    oval(121,222,4,4,t<10?red:cream)
    const progress=ease(.5,9.5)-ease(10,14.9)
    const x=197+440*progress, stride=sin(progress*45)
    c.save(); c.translate(x,324); c.scale(t<10?1:-1,1)
    for(const d of [-1,1]) line(ink,11,[0,-47],[d*stride*10+5,-25],[d*stride*21,-6])
    c.translate(0,-4*Math.abs(stride))
    box(-26,-83,22,39,ink,8);box(-12,-89,29,51,red,11)
    oval(6,-98,12,13,ink);box(-7,-112,30,10,gold,5)
    line('#a93222',8,[2,-79],[stride*16,-54])
    c.restore()
    if(t<10) {oval(48,45,7,7,red); c.font='bold 17px monospace'; c.fillStyle=ink;c.fillText('REC',64,51)}
    else {box(0,345,720,55,red);for(let j=0;j<18;j++)line(ink,6,[j*44,350],[j*44-28,395])}
  }
  if(id==='keys') {
    box(0,0,720,400,'#b0d8d4')
    box(45,77,630,270,ink,24);box(45,60,630,267,'#324b60',24)
    function key(x,y,w,color,label,down) {
      box(x,y+15,w,85,ink,11)
      box(x,y+down+9,w,80,'#83979b',10)
      box(x,y+down,w,80,color,10)
      if(label) {c.fillStyle=ink;c.font='bold 28px monospace';c.fillText(label,x+26,y+48+down)}
    }
    for(let i=0;i<7;i++)key(69+84*i,85,76,i===3?gold:cream,'ASDFGHJ'[i],i===3?10*(ease(.8,1.1)-ease(3.6,4)):0)
    const down=10*(ease(5.4,5.7)-ease(8.5,9)+ease(11.5,11.8)-ease(14,14.5))
    key(69,200,76,cream,'',0);key(573,200,76,cream,'',0)
    c.globalAlpha=1-.84*ease(8.6,10)
    key(153,200,412,'#fa8763','',down);c.globalAlpha=1
    c.globalAlpha=ease(8.6,10)
    line(gold,6,[199,241+down],[199,267+down],[521,267+down],[521,241+down])
    for(const x of [199,360,521])box(x-16,221+down,32,32,x===360?red:cream,6)
    c.globalAlpha=1
    for(const [start,y] of [[1,130],[5.6,240],[11.7,240]]) {
      const u=t-start
      if(u>=0&&u<2){c.globalAlpha=1-u/2; c.beginPath(); c.arc(360,y,20+u*110,0,PI*2);c.strokeStyle='white';c.lineWidth=4;c.stroke();c.globalAlpha=1}
    }
  }
  if(id==='bowl') {
    box(0,0,720,400,'#f9dbb6')
    oval(360,345,290,36,'#e5b48b')
    oval(360,313,235,55,ink);oval(360,300,235,55,'#477678')
    for(let i=0;i<24;i++){
      const a=t*2+i*PI/12
      oval(360+214*cos(a),300+46*sin(a),6,3,cream)
    }
    const lift=ease(1,6),open=ease(5,10),flare=ease(10,15)
    const y=230-lift*128+flare*25,r=46+lift*46+flare*103
    for(let i=0;i<=48;i++){
      const f=i/48,w=76+(r-76)*f+(1-lift)*45*sin(f*PI)+15*sin(f*PI)
      oval(360,304+(y-304)*f,w,w*.21,i%4===0?'#bd4c2b':'#d96539')
    }
    oval(360,y,r,r*.23,'#ff9860')
    oval(360,y,(r-12)*open,(r-12)*.23*open,'#963a26')
    oval(360+r*.65*sin(2*t),y+r*.15*cos(2*t),6,3,cream)
  }
  if(id==='crash') {
    const u=Math.max(0,t-2),amp=exp(-u*.25)*(1-ease(10,14.8))
    line('#8ca3af',14,[360,140],[360,378])
    for(let i=0;i<6&&u>0;i++){
      const f=(u*.65+i/6)%1
      c.globalAlpha=amp*(1-f)
      c.beginPath();c.ellipse(360,212,224+200*f,50+164*f,0,0,2*PI)
      c.strokeStyle='#98e6da';c.lineWidth=3;c.stroke()
    }
    c.globalAlpha=1
    c.save();c.translate(360,205); c.rotate(.13*amp*sin(u*18))
    oval(0,6,230,49,'#b87824');oval(0,0,230,48,gold)
    for(let i=215;i>48;i-=9){oval(0,0,i,i*.21,'#d99836');oval(0,0,i-3,i*.21-1,gold)}
    oval(0,-9,58,24,'#ffe29e'); oval(0,-25,18,7,ink)
    c.restore()
    const hit=ease(1.45,2)-ease(2,2.55)
    line(cream,13,[700,-5],[523,75+hit*123])
    oval(523,75+hit*123,11,11,cream)
  }
  if(id==='calzone') {
    box(0,0,720,400,'#296a63')
    for(let i=0;i<720;i+=40)line('#377971',1,[i,0],[i,400])
    const f=ease(5,10),bake=ease(10,15)
    c.save(); c.translate(360,200-70*f)
    for(const dy of [9,0]){
      c.beginPath(); c.arc(0,dy,176,0,PI); c.fillStyle=dy?'#193e3c':'#ffd490'; c.fill()
    }
    for(let i=0;i<26;i++){
      const a=.24+(i%9)*.324,r=130-38*Math.floor(i/9)
      const y=r*sin(a)-280*(1-ease(i*.14,i*.14+1))
      c.globalAlpha=ease(i*.14,i*.14+.4)
      oval(r*cos(a),y,18,16,[red,cream,'#488337'][i%3])
    }
    c.globalAlpha=1
    c.beginPath(); c.ellipse(0,0,176,176*Math.abs(cos(PI*f)),0,f<.5?PI:0,f<.5?2*PI:PI)
    c.fillStyle=f<.5?'#ffd490':'#ffb958';c.fill()
    for(let i=0;i<32*bake;i++){
      const a=(i+.5)*PI/32
      oval(162*cos(a),162*sin(a),9,9,'#dc762d')
    }
    c.restore()
  }
}
