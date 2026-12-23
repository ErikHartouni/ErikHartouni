function graph(year,light,still=false){
 const days=calendar[year], max=Math.max(1,...Object.values(days)), beam=light?'#249aff':'#ff273e', ink=light?'#214169':'#c6d2e6',colors=['#202c3b','#14563e','#178658','#47c77b','#a1ffac']
 const ship=light?`<path fill="#edf6ff" stroke="#1b426b" stroke-width="1.6" d="M-19 -9L-4 -5H4L19 -9V-3L5 2L19 6V10L0 6L-19 10V6L-5 2L-19 -3Z"/><path fill="#193756" d="M-5 -9H5L3 12H-3Z"/><path stroke="#2581d9" stroke-width="3" d="M-14 -8V9M14 -8V9"/><circle r="3" fill="#80efff"/>`:`<g stroke="#c1ccdf" stroke-width="2" fill="#0b1220"><path stroke-width="5" d="M-14 0H14"/><path d="M-13 -14L-18 -9V9L-13 14ZM13 -14L18 -9V9L13 14Z"/><circle r="9"/><circle r="5" stroke="#72869e"/></g><path stroke="#ff4659" stroke-width="2" d="M-4 6H-1M1 6H4"/>`
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1010 270" font-family="monospace" font-size="14" fill="${ink}"><rect width="1010" height="270" rx="14" fill="${light?'#edf5ff':'#0a111c'}"/>`
 const targets=[],start=Date.UTC(+year,0,1),offset=new Date(start).getUTCDay()
 for(let i=0;i<366;i++){
  const d=new Date(start+i*86400000),date=d.toISOString().slice(0,10)
  if(d.getUTCFullYear()!=year)break
  let x=51+Math.floor((i+offset)/7)*17.5,y=90+17.5*d.getUTCDay(),v=days[date]||0
  if(d.getUTCDate()==1)s+=`<text x="${x}" y="77">${d.toUTCString().slice(8,11)}</text>`
  if(date>today)continue
  if(v)targets.push([x+7,y+7])
  s+=`<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${colors[Math.ceil(v/max*4)]}"><title>${date} · ${v} contribution${v===1?'':'s'}</title></rect>`
 }
 ;['Mon','Wed','Fri'].forEach((v,i)=>s+=`<text x="12" y="${120+i*35}">${v}</text>`)
 s+=`<text x="50" y="246">${year} · ${Object.values(days).reduce((a,b)=>a+b,0)} contributions</text><text x="763" y="246">Less</text><text x="935" y="246">More</text>`
 colors.forEach((v,i)=>s+=`<rect x="${808+i*24}" y="233" width="22" height="14" rx="2" fill="${v}"/>`)
 if(still)return s+'</svg>'
 const points=[],lengths=[]
 let distance=0
 for(let i=0;i<=1500;i++){
  const t=i*Math.PI/750,p=[505-470*Math.cos(t),132-98*Math.sin(4*t)-12*Math.cos(3*t)]
  if(i)distance+=Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1])
  points.push(p);lengths.push(distance)
 }
 function pos(t){
  const n=t*distance,i=Math.max(1,lengths.findIndex(v=>v>=n)),a=points[i-1],b=points[i]
  return a.map((v,k)=>+(v+(b[k]-v)*(n-lengths[i-1])/(lengths[i]-lengths[i-1])).toFixed(2))
 }
 const path=Array.from({length:501},(_,i)=>pos(i/500).join(' '))
 const anim=(attr,times,values)=>`<animate attributeName="${attr}" keyTimes="${times.join(';')}" values="${values}" dur="16s" repeatCount="indefinite"/>`
 s+='<g pointer-events="none">'
 targets.forEach(([x,y],i)=>{
  const t=0.04+0.87*(i+.5)/targets.length,[a,b]=pos(t),h=t+.016
  const trail='M'+a+' '+b+'L'+x+' '+y
  s+=`<g opacity="0">${anim('opacity',[0,t,t+.001,h,h+.001,1],'0;0;1;1;0;0')}<g stroke-dasharray=".23 1.77" stroke-linecap="round">${anim('stroke-dashoffset',[0,t,h,1],'.23;.23;-.77;-.77')}<path pathLength="1" d="${trail}" stroke="${beam}" stroke-width="8" opacity=".34"/><path pathLength="1" d="${trail}" stroke="${beam}" stroke-width="3.5"/><path pathLength="1" d="${trail}" stroke="white" stroke-width="1"/></g></g>`
  s+=`<rect x="${x-7}" y="${y-7}" width="14" height="14" rx="3" fill="${colors[0]}" opacity="0">${anim('opacity',[0,h,h+.001,h+.049,h+.069,1],'0;0;1;1;0;0')}</rect>`
  s+=`<g transform="translate(${x} ${y})" opacity="0">${anim('opacity',[0,h,h+.001,h+.012,h+.03,1],'0;0;1;1;0;0')}<g><animateTransform attributeName="transform" type="scale" values=".1;.1;1.4;1.4" keyTimes="0;${h};${h+.03};1" dur="16s" repeatCount="indefinite"/><circle r="11" fill="none" stroke="${beam}" stroke-width="1.5"/>`
  for(let j=0;j<8;j++)s+=`<path transform="rotate(${j*45})" d="M-2 14L2 12L1 ${j%2?18:24}Z" fill="${['#fffbd9','#88ffac',beam][j%3]}"/>`
  s+='</g></g>'
 })
 return s+`<g><animateTransform attributeName="transform" type="translate" values="${path.join(';')}" dur="16s" repeatCount="indefinite"/>${ship}</g></g></svg>`
}
