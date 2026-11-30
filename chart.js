{
// TSM (NYSE ADR) weekly closes, USD. Source: Financial Modeling Prep. 5 Oct 2026 = record close.
const D=[["2025-06-06",205.18],["2025-06-13",211.10],["2025-06-20",209.51],["2025-06-27",228.57],["2025-07-03",234.80],["2025-07-11",230.40],["2025-07-18",240.40],["2025-07-25",245.60],["2025-08-01",235.21],["2025-08-08",241.83],["2025-08-15",238.88],["2025-08-22",232.99],["2025-08-29",230.87],["2025-09-05",243.41],["2025-09-12",259.33],["2025-09-19",264.87],["2025-09-26",273.36],["2025-10-03",292.19],["2025-10-10",280.66],["2025-10-17",295.08],["2025-10-24",294.96],["2025-10-31",300.43],["2025-11-07",286.50],["2025-11-14",284.82],["2025-11-21",275.06],["2025-11-28",291.51],["2025-12-05",294.72],["2025-12-12",292.04],["2025-12-19",288.95],["2025-12-26",302.84],["2026-01-02",319.61],["2026-01-09",323.63],["2026-01-16",342.40],["2026-01-23",334.87],["2026-01-30",330.56],["2026-02-06",348.85],["2026-02-13",366.36],["2026-02-20",370.54],["2026-02-27",374.58],["2026-03-06",338.89],["2026-03-13",338.31],["2026-03-20",329.24],["2026-03-27",326.74],["2026-04-02",339.04],["2026-04-10",370.60],["2026-04-17",370.50],["2026-04-24",402.46],["2026-05-01",397.67],["2026-05-08",411.68],["2026-05-15",404.35],["2026-05-22",404.52],["2026-05-29",418.45],["2026-06-05",415.17],["2026-06-12",423.93],["2026-06-18",462.12],["2026-06-26",432.35],["2026-07-02",434.16],["2026-07-10",434.11],["2026-07-17",398.37],["2026-07-24",403.41],["2026-07-31",404.25],["2026-08-07",420.04],["2026-08-14",426.35],["2026-08-21",418.95],["2026-08-28",417.52],["2026-09-04",428.91],["2026-09-11",433.24],["2026-09-18",434.67],["2026-09-25",450.61],["2026-10-02",472.78],["2026-10-05",485.80],["2026-10-09",453.31],["2026-10-16",412.61],["2026-10-23",418.51],["2026-10-30",406.13],["2026-11-06",375.44],["2026-11-13",398.73],["2026-11-20",319.15],["2026-11-27",353.34],["2026-11-30",365.85]];
const T=D.map(d=>+new Date(d[0])),V=D.map(d=>d[1]);
const AVG=403.4;// 200-day average, FMP, 30 Nov 2026
const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
for(const s of document.querySelectorAll("svg.tsm")){
 let drawn=false;
 const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight,small=W<520;
  if(!W||!H)return;
  const L=small?40:50,R=small?12:20,Tp=22,B=28,lo=150,hi=500,t0=T[0],t1=T[T.length-1];
  const x=t=>L+(t-t0)/(t1-t0)*(W-L-R),y=v=>Tp+(hi-v)/(hi-lo)*(H-Tp-B);
  let g="";
  for(let v=200;v<=500;v+=100)g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--hair)"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">$${v}</text>`;
  for(let i=0;i<19;i+=small?3:2){const d=new Date(2025,5+i,1),tx=x(+d);if(tx<L||tx>W-R)continue;g+=`<text x="${tx}" y="${H-6}" text-anchor="middle">${M[d.getMonth()]}${d.getMonth()===0?" ’"+String(d.getFullYear()).slice(2):""}</text>`}
  const pts=D.map((d,i)=>`${x(T[i]).toFixed(1)},${y(V[i]).toFixed(1)}`).join(" ");
  g+=`<defs><pattern id="hatch${W|0}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--fill)" stroke-opacity=".16" stroke-width="2"/></pattern></defs>`;
  g+=`<polygon points="${x(t0)},${y(lo)} ${pts} ${x(t1)},${y(lo)}" fill="url(#hatch${W|0})"/>`;
  g+=`<line x1="${L}" x2="${W-R}" y1="${y(AVG)}" y2="${y(AVG)}" stroke="var(--mute)" stroke-dasharray="3 5"/><text x="${L+8}" y="${y(AVG)-8}">200-day average $403</text>`;
  g+=`<polyline class="pl" points="${pts}" fill="none" stroke="var(--line)" stroke-width="2.4" stroke-linejoin="round"/>`;
  const pk=V.indexOf(Math.max(...V)),n=V.length-1;
  g+=`<circle cx="${x(T[pk])}" cy="${y(V[pk])}" r="5" fill="var(--ink)"/><text x="${x(T[pk])-10}" y="${y(V[pk])-2}" text-anchor="end">Record $485.80, 5 Oct</text>`;
  g+=`<circle cx="${x(T[n])}" cy="${y(V[n])}" r="5.5" fill="var(--dot)"/><text x="${x(T[n])-10}" y="${y(V[n])+22}" text-anchor="end" style="fill:var(--accent);font-weight:700">$365.85 now</text>`;
  s.innerHTML=g;
  const pl=s.querySelector(".pl");
  if(!drawn&&!still&&pl.getTotalLength){const len=pl.getTotalLength();pl.style.setProperty("--len",len);pl.classList.add("draw");requestAnimationFrame(()=>requestAnimationFrame(()=>pl.classList.add("go")));drawn=true}
 };
 const ro=new ResizeObserver(draw);ro.observe(s);
}
}
