(function(){var cv=document.getElementById('c3d');if(!cv||!window.THREE)return;var T=THREE;
var R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
var S=new T.Scene(),C=new T.PerspectiveCamera(40,1,.1,50);C.position.z=8;
S.add(new T.AmbientLight(0xffffff,.75));var L=new T.DirectionalLight(0xffffff,.9);L.position.set(3,4,5);S.add(L);var L2=new T.PointLight(0xdc2430,.8,20);L2.position.set(-4,-2,3);S.add(L2);
function mango(){var g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,i,y;
for(i=0;i<p.count;i++){y=p.getY(i);var k=y>0?1-.28*y:1;p.setXYZ(i,p.getX(i)*.82*k+.14*y*y,y*1.12,p.getZ(i)*.7*k)}
var col=[],a=new T.Color(0xf5a623),m=new T.Color(0xe8742a),d=new T.Color(0xdc2430),c=new T.Color();
for(i=0;i<p.count;i+=3){var cx=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,t=Math.min(1,Math.max(0,(cx+.7)/1.5+(Math.random()-.5)*.22));
if(t<.5)c.copy(a).lerp(m,t*2);else c.copy(m).lerp(d,(t-.5)*2);for(var j=0;j<3;j++)col.push(c.r,c.g,c.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));
var G=new T.Group();G.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.55,metalness:.05})));
var st=new T.Mesh(new T.CylinderGeometry(.04,.06,.35,6),new T.MeshStandardMaterial({color:0x8a4b25,flatShading:true}));st.position.set(.02,1.18,0);st.rotation.z=-.25;G.add(st);
var lf=new T.Mesh(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({color:0x2fa84f,flatShading:true}));lf.scale.set(.55,.07,.2);lf.position.set(-.5,1.25,0);lf.rotation.z=.45;G.add(lf);return G}
var M=[[1,0],[.36,2.1],[.3,4]].map(function(o){var m=mango();S.add(m);return{m:m,s:o[0],ph:o[1]}});
var W=1,px=0,py=0,on=true,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function size(){var r=cv.getBoundingClientRect();W=r.width;R.setSize(r.width,r.height,false);C.aspect=r.width/r.height;C.updateProjectionMatrix()}
size();addEventListener('resize',size);
addEventListener('pointermove',function(e){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;document.documentElement.style.setProperty('--px',px);document.documentElement.style.setProperty('--py',py)});
new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(cv);
function frame(t){requestAnimationFrame(frame);if(!on)return;var h=2*8*Math.tan(20*Math.PI/180),w=h*C.aspect,P=cv.dataset.l==='wide'?[[w/2-1.3,.1],[-w/2+1,-.3],[-w/2+2.3,h/2-.8]]:[[w/2-.95,h/2-1.05],[-w/2+.6,.3],[w/2-.4,-.7]],s=rm?0:t/1000,f=Math.min(1,W/(cv.dataset.l==='wide'?700:480));
M.forEach(function(o,i){var m=o.m;m.position.set(P[i][0],P[i][1]+Math.sin(s*1.2+o.ph)*.12,0);m.scale.setScalar(o.s*(i?1:.9)*(cv.dataset.l==='wide'&&i==1?1.6:1)*f);
m.rotation.y=s*(.6+i*.25)+o.ph+scrollY*.003;m.rotation.x=.2+py*.6+Math.sin(s+o.ph)*.08;m.rotation.z=-.25+px*.5});R.render(S,C)}
requestAnimationFrame(frame)})();
var FORM_EMAIL='hello@redalphonso.com',SUBJ=(document.getElementById('f')||{dataset:{}}).dataset.subject||'New enquiry';
var FF=document.getElementById('f');if(FF)FF.addEventListener('submit',function(e){e.preventDefault();var f=e.target,o=document.getElementById('ok'),d={},i,el;
for(i=0;i<f.elements.length;i++){el=f.elements[i];if(el.name)d[el.name]=el.value}
var subj=SUBJ+' – '+d.name,body=Object.keys(d).map(function(k){return k+': '+d[k]}).join('\n');
function mail(){location.href='mailto:'+FORM_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);o.textContent='Opening your email app. If nothing opens, email us at '+FORM_EMAIL+'.'}
o.textContent='Sending…';
fetch('https://formsubmit.co/ajax/'+FORM_EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({_subject:subj},d))}).then(function(r){if(!r.ok)throw 0;o.textContent='Thanks! We’ve got your message and will reply soon.';f.reset()}).catch(mail)});
document.getElementById('mb').addEventListener('click',function(){var n=document.querySelector('nav'),x=n.classList.toggle('open');this.setAttribute('aria-expanded',x);this.textContent=x?'✕':'☰'});
document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){document.querySelector('nav').classList.remove('open');document.getElementById('mb').textContent='☰'})});
(function(){var r=document.documentElement,b=document.getElementById('tg');
function cur(){return r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}
function set(t,save){r.setAttribute('data-theme',t);b.setAttribute('aria-pressed',t==='dark');b.setAttribute('aria-label',t==='dark'?'Switch to day mode':'Switch to night mode');if(save){try{localStorage.setItem('ra-theme',t)}catch(e){}}}
var s=null;try{s=localStorage.getItem('ra-theme')}catch(e){}
set(s||cur(),false);
b.addEventListener('click',function(){var t=cur()==='dark'?'light':'dark';
if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){set(t,true);return}
var q=b.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
var tr=document.startViewTransition(function(){set(t,true)});
tr.ready.then(function(){r.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:700,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'})})});
})();

document.querySelectorAll('.fl button').forEach(function(btn){btn.addEventListener('click',function(){
document.querySelectorAll('.fl button').forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
var f=btn.dataset.f;document.querySelectorAll('[data-l]').forEach(function(el){if(el.id==='c3d')return;el.style.display=(f==='all'||el.dataset.l===f)?'':'none'})})});
document.querySelectorAll('[data-role]').forEach(function(a){a.addEventListener('click',function(){document.getElementById('role').value=a.dataset.role})});
