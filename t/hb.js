/* test bench: shows the page in a phone-sized frame with a clock, CPU and network we control */
window.HB=(function(){
  const BASE='/hornbilladventure_coorg/';let F,W,S={};
  async function make(o){
    if(F)F.remove();document.documentElement.style.overflow='hidden';
    let html=await (await fetch(BASE+(o.page||''),{cache:'no-store'})).text();
    const film=o.film?await (await fetch(o.film)).text():await (await fetch(BASE+html.match(/assets\/film\.[^"]+/)[0])).text();
    const css=o.css?(await (await fetch(o.css)).text()).replace(/url\(\//g,'url('+BASE):null;
    html=html.replace(/<script src="[^"]*film[^"]*" defer><\/script>/,'').replace(/<script src="([^"]*app[^"]*)" defer><\/script>/,'');
    if(css)html=html.replace(/<link rel="stylesheet"[^>]*>/,'<style>'+css+'</style>');
    F=document.createElement('iframe');F.style.cssText=`position:fixed;left:0;top:0;width:${o.w}px;height:${o.h}px;z-index:99999;border:0;background:#fff;transform-origin:0 0;transform:scale(${Math.min(1,innerHeight/o.h)})`;
    document.body.append(F);W=F.contentWindow;const d=W.document;
    S={cb:[],iv:[],gpu:[],cuts:0,gaps:[],lag:[],long:[],up:[],sizes:[],n:0};const st=S;
    d.open();d.write(html);d.close();await new Promise(r=>{if(d.readyState==='complete')r();else W.addEventListener('load',r)});
    Object.defineProperty(W,'devicePixelRatio',{get:()=>o.dpr});
    const mm=W.matchMedia.bind(W);W.matchMedia=q=>/pointer/.test(q)?{matches:o.touch!==false&&/coarse/.test(q),addEventListener(){}}:mm(q);
    // clock
    const raf=W.requestAnimationFrame.bind(W),pn=W.performance.now.bind(W.performance);let fake=o.fake?1000:0,qs=[];
    if(o.fake)W.performance.now=()=>fake;
    // graphics timer
    const gc=W.HTMLCanvasElement.prototype.getContext;let gl,ext,pend=[];
    W.HTMLCanvasElement.prototype.getContext=function(t,a){if(o.fake&&a)a.preserveDrawingBuffer=true;const g=gc.call(this,t,a);if(t==='webgl2'&&g){gl=g;st.gl=g;ext=g.getExtension('EXT_disjoint_timer_query_webgl2');const T=g.texSubImage2D;g.texSubImage2D=function(){const a=pn();T.apply(g,arguments);st.up.push(pn()-a)}}return g};
    let lastF=0;W.requestAnimationFrame=f=>{if(o.fake){qs.push(f);return 1}return raf(ts=>{const a=pn();let q;if(ext&&o.gpu){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}const k=st.drawn;f(ts);if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);pend.push([q,st.drawn!==k]);pend=pend.filter(p=>{if(gl.getQueryParameter(p[0],gl.QUERY_RESULT_AVAILABLE)){if(p[1])st.gpu.push(gl.getQueryParameter(p[0],gl.QUERY_RESULT)/1e6);gl.deleteQuery(p[0]);return false}return true})}
      const c=pn()-a;st.cb.push(c);if(lastF)st.iv.push(ts-lastF);lastF=ts;if(o.cpu>1){const e=pn()+c*(o.cpu-1);while(pn()<e);}})};
    // network: a shared line with a delay
    if(o.net){const ff=W.fetch.bind(W);let free=0;W.fetch=async(u,x)=>{const r=await ff(u,x),b=await r.blob(),t=pn();free=Math.max(free,t)+b.size*8/(o.net.mbps*1e3);await new Promise(z=>setTimeout(z,free-t+o.net.rtt));return new W.Response(b,{status:r.status})}}
    st.drawn=0;W.__d=(a,b,cur,want)=>{st.drawn++;st.gaps.push(b-a);st.lag.push(Math.abs(cur-want));if(b-a>8)st.cuts++;st.last=[a,b,cur,want]};
    W.onerror=(m,u,l)=>{(st.err=st.err||[]).push(m+' @'+l)};const src=(o.edit?o.edit(film):film).replace(/if \(painter\.draw\((a, b, clamp.*)\)\) show\(\);/,(m,x)=>`var ZZ=[${x}];window.__d&&window.__d(a,b,cur,want);window.__s={want:want,cur:cur,map:map,state:state};var OK;for(var zz=0;zz<(window.__rep||1);zz++)OK=painter.draw.apply(painter,ZZ);if(OK)show();`);
    if(W.PerformanceObserver)try{new W.PerformanceObserver(l=>l.getEntries().forEach(e=>st.long.push(Math.round(e.duration)))).observe({entryTypes:['longtask']})}catch(e){}
    const t=pn(),s=d.createElement('script');s.textContent=src;d.body.append(s);st.boot=pn()-t;
    st.step=(ms)=>{fake+=ms;const q=qs;qs=[];q.forEach(f=>f(fake))};st.W=W;return S;
  }
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  // finger flicks: each a quick push that slows down, like a phone's own scrolling
  async function flicks(n,dist,ms,pause){const W=S.W,raf=window.requestAnimationFrame.bind(window);W.document.documentElement.style.scrollBehavior='auto';for(let i=0;i<n;i++){const y0=W.scrollY,t0=performance.now();await new Promise(r=>{(function go(){const k=Math.min(1,(performance.now()-t0)/ms),e=1-Math.pow(1-k,3);W.scrollTo(0,y0+dist*e);k<1?raf(go):r()})()});await wait(pause)}}
  const q=(a,p)=>{a=a.slice().sort((x,y)=>x-y);return a.length?+a[Math.min(a.length-1,Math.floor(a.length*p))].toFixed(2):null};
  function sum(){return{err:S.err,boot:+S.boot.toFixed(1),frames:S.iv.length,drawn:S.drawn,iv50:q(S.iv,.5),iv95:q(S.iv,.95),iv99:q(S.iv,.99),slow:S.iv.filter(x=>x>25).length,cb50:q(S.cb,.5),cb95:q(S.cb,.95),cbmax:q(S.cb,1),gpu50:q(S.gpu,.5),gpu95:q(S.gpu,.95),cuts:S.cuts,gap50:q(S.gaps,.5),gap95:q(S.gaps,.95),lag50:q(S.lag,.5),lag95:q(S.lag,.95),upMax:q(S.up,1),long:S.long,canvas:S.gl&&S.gl.canvas.width+'x'+S.gl.canvas.height}}
  function clear(){['cb','iv','gpu','gaps','lag','long','up'].forEach(k=>S[k].length=0);S.cuts=0;S.drawn=0}
  return{make,flicks,wait,sum,clear,get S(){return S}}
})();
