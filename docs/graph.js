function graph(year,light){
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
 const xs=targets.length?targets.map(([x],i)=>Math.min(974,Math.max(33,x+(i%2?70:-70)))):[45,960]
 let duration=xs.length*2
 const anim=(attr,v)=>`<animate attributeName="${attr}" values="${v.concat(v[0]).join(';')}" dur="${duration}s" repeatCount="indefinite"/>`
 targets.forEach(([x,y],i)=>{
  let op=xs.map((_,j)=>j==i?'0;1;1;0;0;0;0;0':'0;0;0;0;0;0;0;0').flatMap(v=>v.split(';'))
  s+=`<g opacity="0">${anim('opacity',op)}<path d="M${xs[i]} 42L${x} ${y}" stroke="${beam}" opacity=".28" stroke-width="6"/><path d="M${xs[i]} 42L${x} ${y}" stroke="${beam}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="9" stroke="${beam}" fill="none" stroke-width="2"/></g>`
 })
 const pos=xs.flatMap(x=>[x,x,x,x]).map(x=>x+' 30')
 return s+`<g transform="translate(${xs[0]} 30)"><animateTransform attributeName="transform" type="translate" values="${pos.concat(pos[0]).join(';')}" dur="${duration}s" repeatCount="indefinite"/>${ship}</g></svg>`
}
