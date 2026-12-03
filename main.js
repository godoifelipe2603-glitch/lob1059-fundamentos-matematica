'use strict';
const canvas = document.getElementById('graph');
const ctx = canvas.getContext('2d');
const ids = ['a','b','c'];
const inputs = ids.map(id => document.getElementById(id));
function plot() {
  const [a,b,c] = inputs.map(el => Number(el.value));
  ids.forEach((id,i) => { document.getElementById(`${id}-value`).textContent = inputs[i].value; });
  document.getElementById('formula').textContent = `f(x) = ${a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;
  const w=canvas.width,h=canvas.height,xMin=-6,xMax=6,yMin=-12,yMax=24;
  const xp=x=>(x-xMin)/(xMax-xMin)*w;
  const yp=y=>h-(y-yMin)/(yMax-yMin)*h;
  ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
  ctx.lineWidth=1;ctx.strokeStyle='#e1e9ed';ctx.fillStyle='#657987';ctx.font='16px system-ui';
  for(let x=-6;x<=6;x+=2){const xx=xp(x);ctx.beginPath();ctx.moveTo(xx,0);ctx.lineTo(xx,h);ctx.stroke();ctx.fillText(String(x),xx+5,yp(0)+18);}
  for(let y=-10;y<=20;y+=5){const yy=yp(y);ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(w,yy);ctx.stroke();ctx.fillText(String(y),xp(0)+8,yy-6);}
  ctx.strokeStyle='#536a7b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(xp(0),0);ctx.lineTo(xp(0),h);ctx.moveTo(0,yp(0));ctx.lineTo(w,yp(0));ctx.stroke();
  ctx.save();ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();ctx.strokeStyle='#007e88';ctx.lineWidth=4;ctx.beginPath();
  for(let i=0;i<=600;i++){const x=xMin+i/50,y=a*x*x+b*x+c;i===0?ctx.moveTo(xp(x),yp(y)):ctx.lineTo(xp(x),yp(y));}
  ctx.stroke();ctx.restore();
}
inputs.forEach(el=>el.addEventListener('input',plot));
document.getElementById('reset').addEventListener('click',()=>{[1,-2,-3].forEach((v,i)=>inputs[i].value=v);plot();});
plot();
