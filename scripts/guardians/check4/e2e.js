async (road)=>{ const R=__room,s=R.story,T=s.T,log=[],errs=[]; let t=(window.__clock||0); if(T.i<0) s.begin(); let last='',n=0,since=0; const B=()=>s.BEATS[T.i];
 while(n++<9000){ const b=B(); if(!b||b.id==='over') break; if(b.id!==last){ log.push([b.id,+since.toFixed(1)]); last=b.id; since=0; }
  if(b.px) s.push(30); if(b.id==='choose4'&&since>3&&road!=='time'&&!s.four.Z.pick) document.getElementById(road==='open'?'pickA':'pickB').click();
  const dt=.05; t+=dt; since+=dt; try{ s.run(dt,t); const c=s.cam; if(![c.p.x,c.p.y,c.p.z,c.a.x,c.mm].every(Number.isFinite)) errs.push([b.id,'NaN cam']); }catch(e){ errs.push([b.id,since.toFixed(1),(e.stack||''+e).slice(0,300)]); if(errs.length>5) break; } if(n%200===0) await new Promise(r=>setTimeout(r,0)); }
 window.__clock=t; return {log,errs,end:B()?.id,over:document.body.className,road:s.four.Z.road,missed:[...s.four.missed],kept:document.getElementById('kept').textContent}; }
