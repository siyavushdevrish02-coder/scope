// Небольшие демонстрации рисуются по времени, перемотка не зависит от прошлого кадра.
function motion(canvas,id,time) {
  const c=canvas.getContext('2d')
  const {sin,cos,PI}=Math
  const tau=PI*2,ink='#192628',accent='#d9481b',green='#19816a',blue='#305fbc'
  const u=time/18
  c.setTransform(2,0,0,2,0,0)
  c.clearRect(0,0,240,240)
  c.lineCap='round'
  function dot(x,y,r=4,color=ink) {
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()
  }
  function path(points,w=2,color=ink){
    c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
  function arc(x,y,r,a,b,color=ink,w=2){
    c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  function label(val,x,y,size=16){
    c.font='600 '+size+'px system-ui';c.fillStyle=ink;c.textAlign='center';c.fillText(val,x,y)
  }
  if([0,1,2,4,68,79].includes(id)){
    const layers=[3,5,4,2].map((n,j)=>seq(n,i=>[30+j*60,120+(i-(n-1)/2)*34]))
    for(let j=1;j<4;j++)for(const [x,y] of layers[j-1])for(const [a,b] of layers[j]){
      path([[x,y],[a,b]],1,'#799197')
      const k=(time*.7-j+4)%3
      if(k<1&&Math.round(y+b)%3===0)dot(x+(a-x)*k,y+(b-y)*k,3,accent)
    }
    layers.forEach((l,j)=>l.forEach(([x,y])=>dot(x,y,7,j===3?accent:ink)))
  }else if([8,9,52,59].includes(id)){
    const n=8+Math.floor(time/3)*2,d=178/n
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      c.fillStyle='hsl('+Math.round(184+135*sin(i/n*4+j/n*2+time*.5))+',62%,'+(42+20*cos(j/n*4+time))+ '%)'
      c.fillRect(31+i*d,31+j*d,d-1,d-1)
    }
    label(n+' × '+n,120,229)
  }else if([12,11].includes(id)){
    for(let i=0;i<22;i++){
      const a=i*.42+time,y=26+i*9,d=57*cos(a)
      path([[120-d,y],[120+d,y]],2,'#83afa0')
      dot(120-d,y,4+sin(a)*1.6,green);dot(120+d,y,4-sin(a)*1.6,accent)
    }
  }else if([30,37].includes(id)){
    dot(120,120,27,blue)
    for(let i=0;i<(id===30?1:3);i++){
      c.save();c.translate(120,120);c.rotate(i*PI/3-.5)
      c.beginPath();c.ellipse(0,0,100,49,0,0,tau);c.strokeStyle=ink;c.stroke()
      dot(100*cos(time+i),49*sin(time+i),8,accent);c.restore()
    }
  }else if([31,36,41,57].includes(id)){
    for(let j=0;j<3;j++)path(seq(202,i=>[19+i,57+j*63+22*sin(i*.07*(j+1)-time*4)*sin(i*PI/202)]),2.7,[green,accent,blue][j])
  }else if([32,38,46].includes(id)){
    const h=110+sin(time*.6)*26
    path([[13,h-28],[105,h]],4,ink)
    const colors=['#d53215','#ef6710','#e8aa05','#319666','#2e92da','#404cbe','#8f36a8']
    colors.forEach((clr,i)=>path([[105,h],[222,h+(i-3)*18]],5,clr))
    path([[105,28],[47,190],[181,190],[105,28]],2,ink)
  }else if([53,55].includes(id)){
    for(let j=-3;j<=3;j++)path([[120,70],[120+j*60,213]],1.5,ink)
    for(let j=0;j<13;j++){
      const t=((j+time*.85)%13/13)**2
      path([[120-180*t,70+143*t],[120+180*t,70+143*t]],2,accent)
    }
    dot(120,70,6)
  }else if(id===60){
    const a=Math.min(1,time/10)
    arc(120,94,61,0,tau,'#a58f70')
    arc(120,94,61,0,a*tau,accent,5)
    path([[59,94],[181,94]])
    label('π ≈ 3.14159',120,198,22)
  }else if(id===61){
    const nums=[1,1,2,3,5,8,13,21]
    nums.forEach((n,i)=>{
      const h=n*6*Math.max(0,Math.min(1,time-i*1.5))
      c.fillStyle=i%2?accent:ink;c.fillRect(18+i*26,191-h,18,h)
      if(h)label(n,27+i*26,210,13)
    })
  }else if(id===65){
    path([[58,57],[58,177],[218,177],[58,57]],4)
    label('3',38,118);label('4',138,201);label('5',154,108)
    if(time>5)label('3² + 4² = 5²',128,34,18)
    dot(58+160*(time%4)/4,57+120*(time%4)/4,6,accent)
  }else if(id===78){
    for(let j=0;j<2;j++){
      const y=75+90*j,k=(j?1:-1)*25*(.5+.5*cos(time))
      path([[50+k,y-24],[50,y],[50+k,y+24]],3)
      path([[190-k,y-24],[190,y],[190-k,y+24]],3)
      path([[50,y],[190,y]],4,accent)
    }
  }else if([80,81,88,69].includes(id)){
    path([[25,30],[25,206],[218,206]])
    const points=seq(9,i=>[25+i*23,184-i*16+sin(i*2)*14])
    path(points.slice(0,2+Math.floor(u*8)),3,green)
    points.slice(0,2+Math.floor(u*8)).forEach(([x,y])=>dot(x,y,4,green))
    if(id===81)path([[30,45],[208,186]],3,accent)
  }
}
const diagrams=new Set([0,1,2,4,68,79,8,9,52,59,12,11,30,37,31,36,41,57,32,38,46,53,55,60,61,65,78,80,81,88,69])
