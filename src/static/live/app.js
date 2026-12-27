import{a as dt,b as He,c as Oe,d as ut}from"./chunk-4NGPQSMD.js";import{a as Ae,b as re,c as K,d as ft}from"./chunk-3TU27OZV.js";function mt(e){let t=[.62,.76,.88,1,1.25,1.6666666666666667],n=3,o=t.length-1,a=o,c=n,f="auto",r=-1,l=-1,u=0,b=0,i=0,h=0,y=0,R=0,p=!1,x=0,d=1/0,m=0;function M(){u=b=i=h=0,d=1/0,m=0}function T(){r=l=-1,y=R=0,M()}function _(v){f=v,c=v==="battery"?1:v==="detail"?o:n,a=o,p=!1,x=0,T()}function I(v){if(u++,b+=v,d=Math.min(d,v),m=Math.max(m,v),v>23&&i++,v>29&&v<38&&h++,b<1300)return;let E=b/u,g=h>=u*.94||m-d<=2&&m<=37,F=p?E>39:c>n?E>21||i>u*.085:i>u*.18&&!g,A=p?E<35:c<n?i<=u*.035||g:E<17.5&&i<=u*.025;R=F?R+1:0,y=A?y+1:0,x>0&&x--,R>=2?(c>n&&(a=c-1),c>0?c--:p||(p=!0,l=-1),x=6,R=y=0):y>=(c<n||p?6:c===n?2:3)&&!x&&(p?(p=!1,l=-1,x=4):c<a&&c++,y=0),M()}function z(v,E=!0){E&&r>=0&&v>r&&f==="auto"&&e&&I(v-r),r=v;let g=!E||p||f==="battery"?30:e?60:0;if(g){if(l>=0&&v+1.25<l)return!1;let F=1e3/g;l=(l<0||v-l>=F?v:l)+F}return!0}return{due:z,reset:T,select:_,get scale(){return t[c]}}}function pt(){let e=new Float32Array(600),t=0,n=0,o=-1,a=0;function c(){t=n=a=0,o=-1}function f(r){if(o>=0&&r>o&&(e[n]=r-o,n=(n+1)%e.length,t=Math.min(e.length,t+1)),o=r,t<2||r-a<1e3)return null;a=r;let l=e.slice(0,t).sort(),u=0,b=0;for(let i of l)u+=i,i>50&&b++;return{fps:1e3*t/u,p95:l[Math.ceil(t*.95)-1],count:t,slow:b}}return{record:f,reset:c}}var Jt=`out vec2 uv;
void main(){
uv=vec2(gl_VertexID&1,gl_VertexID>>1);
gl_Position=vp*vec4(mix(vec2(-.76,.36),vec2(.76,.53),uv),.9828,1.);
}
`,Zt=`in vec2 uv;
uniform sampler2D words;
void main(){
float ink=texture(words,vec2(uv.x,1.-uv.y)).r;
vec3 c=min(vec3(1.,.92,.82)*(.88+.19*bump+.11*energy)+.11,vec3(1.));
color=vec4(c*ink,ink);
}
`;function Kt(e,t,n,o,a){let c=Math.min(o,o*n/Math.max(1,t(e)));if(c>=a)return{text:e,size:c};c=a;let f=Array.from(e);for(;f.length&&t(f.join("").trimEnd()+"\u2026")*c/o>n;)f.pop();return{text:f.join("").trimEnd()+"\u2026",size:c}}function vt(e,t){let n=t("Banner",Jt,Zt),o=document.createElement("canvas");o.width=1024,o.height=114;let a=o.getContext("2d",{alpha:!1}),c=e.createTexture(),f;function r(l){let u=h=>a.font="bold "+h+'px Impact, "HelveticaNeue-CondensedBlack", "Arial Narrow", sans-serif';u(102);let{text:b,size:i}=Kt(l.slice(0,120).toUpperCase(),h=>a.measureText(h).width,1004,102,62);a.fillStyle="#000",a.fillRect(0,0,1024,114),u(i),a.fillStyle="#fff",a.textAlign="center",a.fillText(b,1024/2,59+i*.395),e.texImage2D(e.TEXTURE_2D,0,e.R8,e.RED,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f=l}return l=>{n.use(),e.activeTexture(e.TEXTURE0+3),e.bindTexture(e.TEXTURE_2D,c),l!==f&&r(l),e.activeTexture(e.TEXTURE0),e.uniform1i(n.uniforms.words,3),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.blendFunc(e.ONE,e.ONE),e.disable(e.BLEND)}}function ht(e,t,n){let o=p=>document.getElementById(p),a=o("webcam"),c=o("cameraOff"),f=o("cameraNote"),r=f.textContent,l=o("meshMode"),u=o("paintAmount"),b="Tracking unavailable. Check your connection or turn off 3D face mesh for live video.",i=null,h=new Ae;l.onchange=()=>{o("paintControl").hidden=!l.checked},l.onchange();function y(p=r){let x=i;if(i=null,x){x.tracker?.close(),x.overlay?.close();let d=x.video;x.callback!=null&&d.cancelVideoFrameCallback(x.callback),d.srcObject?.getTracks().forEach(m=>m.stop()),d.srcObject=null}h.identity(),l.disabled=!1,c.hidden=!0,a.textContent="Use my camera",f.textContent=p,n()}c.onclick=()=>y(),window.addEventListener("pagehide",()=>y()),navigator.mediaDevices?.getUserMedia?a.disabled=!1:f.textContent="Camera unavailable. Use HTTPS or localhost in a camera-enabled browser.",a.onclick=async()=>{if(i)return y();let p=document.createElement("video"),x=i={video:p,mesh:l.checked,seen:-1/0,frame:-1,visible:!1},d=()=>i===x;l.disabled=!0,p.muted=p.playsInline=!0,a.textContent="Cancel",f.textContent="Waiting for camera access\u2026";try{let m=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:t?480:640},height:{ideal:t?360:480},...t?{frameRate:{ideal:24,max:30}}:{}}});if(!d()){m.getTracks().forEach(v=>v.stop());return}if(m.getVideoTracks()[0].onended=()=>{d()&&y("Camera disconnected. Try again.")},p.srcObject=m,await p.play(),!d())return;c.hidden=!1,a.textContent="Turn camera off";let{makePaint:M}=await import("./paint-5A5KRZU6.js");if(!d())return;let T=await M(e,x.mesh);if(!d()){T.close();return}if(x.overlay=T,!x.mesh){if(p.requestVideoFrameCallback){let v=(E,g)=>{d()&&(x.decoded=g.presentedFrames,x.callback=p.requestVideoFrameCallback(v),n())};x.callback=p.requestVideoFrameCallback(v)}document.dispatchEvent(new Event("camera-ready")),f.textContent="Live video on the visor. Video stays on this device.",n();return}f.textContent="Loading face tracker\u2026";let{track:_,faceFit:I}=await import("./tracking-FSNX472B.js");if(!d())return;let z=x.fit=I();x.tracker=_(p,t,{ready(v){d()&&(T.topology(v),document.dispatchEvent(new Event("camera-ready")),f.textContent="Center your face in the camera.")},result(v,E){!d()||!v||!p.videoWidth||document.hidden||(z.fit(v,(E?.width||p.videoWidth)/(E?.height||p.videoHeight)),T.update(E,z.vertices),x.seen=performance.now(),n())},fail(v){console.error(v),d()&&y(b)}}),n()}catch(m){d()&&y(m.name==="NotAllowedError"?"Allow camera access in browser settings to try again.":x.mesh&&p.srcObject?b:"Could not start the camera. Check that it\u2019s connected and available.")}};function R(p,x){let d=i;if(!d?.overlay)return null;let m=d.video;try{if(!d.mesh){let _=d.decoded??m.currentTime;return m.readyState>=2&&m.videoWidth&&m.videoHeight&&_!==d.frame&&(d.overlay.update(m),d.frame=_,d.visible=!0),null}if(!d.tracker)return null;let M=performance.now();d.tracker.poll(M,u.valueAsNumber>0);let T=M-d.seen<350;return d.visible!==T&&(d.visible=T,f.textContent=T?"Tracking your face \xB7 Video stays on this device.":"Center your face in the camera."),!T||p?null:(h.slerp(d.fit.rotation,1-Math.exp(-19*x)),h)}catch(M){return console.error(M),y(b),null}}return{stop:y,update:R,get visible(){return i?.visible===!0},get running(){return!!i?.overlay},draw(p){let x=i;x?.visible&&x.video.videoHeight&&x.overlay.draw(p,u.valueAsNumber/100,x.video.videoWidth/x.video.videoHeight)}}}var Ge=["BASS_BREACH","DJ_\u2022_torso","Mask","1200","1200001","Glove","Glove001","Sleeve","Sleeve001","Sleeve002","Sleeve003","Left cabinet","Right cabinet","L bass","L mid","L top","R bass","R mid","R top"];var xt=[[.37,.46],[1.44,.46],[2.26,.235]],en=3294287,me=8;function tn(e){if(e.byteLength<16)throw new Error("Missing Open Decks mesh header");let[t,n,o,a]=new Uint32Array(e,0,4),c=16+n*me*2;if(t!==en||n>65535||!n||!a||a>o||o%3||a%3||e.byteLength!==c+o*2)throw new Error("Invalid Open Decks mesh");let f=n*me+o,r=new Uint8Array(e,16),l=new Int16Array(n*me),u=0;function b(){let y=r[u]|r[f+u]<<8;return u++,y>>>1^-(y&1)}for(let y=0;y<me;y++){let R=0;for(let p=y;p<l.length;p+=me)R+=b(),l[p]=R}let i=new Uint16Array(o),h=0;for(let y=0;y<o;y++){if(h=h+b()&65535,h>=n)throw new Error("Invalid Open Decks triangle");i[y]=h}return{vertices:l,indices:i,masked:a}}async function yt(){let e=await fetch("stage.od");if(!e.ok)throw new Error("Stage download failed ("+e.status+")");let t=e.body.pipeThrough(new DecompressionStream("gzip"));return tn(await new Response(t).arrayBuffer())}var{sin:G,cos:Xe,PI:nn}=Math,N=re,on=new N(0,1,0);function bt(){let e=Ge.map(()=>new K),t=new Float32Array(16*e.length),n=new Ae,o=new ft,a=new N(1,1,1),c=new N,f=new N,r=new N,l=new N,u=new N,b=new N,i=new N,h=new N(0,.73,.12),y=new N;for(let d=0;d<2;d++){let m=d*2-1,M=e[11+d].makeRotationY(-.19*m).setPosition(1.94*m,0,-.23);xt.forEach(([T,_],I)=>{e[13+3*d+I].makeScale(_,_,_).setPosition(0,T,.407).premultiply(M)})}function R(d,m,M){l.subVectors(M,m),u.set(1,l.length(),1),d.compose(m,n.setFromUnitVectors(on,l.normalize()),u)}function p(d,m,M){b.subVectors(r,c);let I=Math.max(.031,Math.min(.978,b.length()));b.normalize(),r.copy(c).addScaledVector(b,I);let z=(I*I+.475*.475-.505*.505)/(2*I),v=Math.sqrt(Math.max(0,.475*.475-z*z));i.set(d,-.39-.19*m,-.24+.11*G(M)),i.addScaledVector(b,-i.dot(b)).normalize(),f.copy(c).addScaledVector(b,z).addScaledVector(i,v)}function x(d,m,M,T,_,I,z,v){y.set(.092*G(m*.22),1.245-.064*z+.014*G(m),-.15),o.set(.11+.05*z,.12*G(m*.17),.058*Xe(m*.32));let E=e[1].compose(y,n.setFromEuler(o),a);o.set(.06+.11*G(m)+.2*z-.17*I,.27*G(m*.16),-.12*G(m*.25)),n.setFromEuler(o),v&&n.slerp(v,.9),e[2].compose(h,n,a).premultiply(E);for(let g=0;g<2;g++){let F=g*2-1;e[3+g].makeRotationY(-M).setPosition(F*.712,1.09,.5);let A=g?Math.max(G(nn*Math.min(T/1.15,1))**2,.35*_):0;g?r.set(.115+.058*Xe(m*.46)+.63*A,1.25+1.22*A,.27-.117*G(m*.52)-.14*A):r.set(-.69+.084*G(m),1.211+.008*z,.4-.098*Xe(m)),c.set(F*.395,.36,0).applyMatrix4(E),p(F,A,d),e[5+g].makeRotationX(-2.55*A).setPosition(r),R(e[7+g*2],c,f),R(e[8+g*2],f,r)}for(let g=0;g<e.length;g++)e[g].toArray(t,16*g)}return{pose:x,palette:t,bones:e}}var an=`layout(location=0)in vec4 pos;
layout(location=1)in vec4 norm;
uniform mat4 joint[${Ge.length}];
out vec3 world,normal,local;
flat out int mat;
void main(){
mat=int(pos.w);
int bone=int(norm.w);
mat4 m=joint[bone];
local=pos.xyz*.0001;
vec3 n=norm.xyz/4095.;
if(bone>=7 && bone<=10)n.y/=dot(m[1].xyz,m[1].xyz);
if(mat==14)local.z+=.13*bump*max(0.,1.-dot(local.xy,local.xy)*1.4);
normal=normalize(mat3(m)*n);
world=(m*vec4(local,1.)).xyz;
gl_Position=vp*vec4(world,1.);
}
`,rn=`in vec3 world,normal,local;
flat in int mat;
uniform float live;
uniform vec3 handL,handR;
float shadow(vec3 hand){
vec3 delta=hand-world;
return flare(length(delta.xz)*6.)*sat(1.28-delta.y*2.7);
}
vec3 film(float t){
return .54+.46*cos(t+vec3(.5,2.7,4.8));
}
vec3 visor(vec3 r,float edge){
vec2 p=local.xy-vec2(0.,.022);
float h=length(p*vec2(1.,.85));
float rim=flare((h-.251)*77.);
float reflection=flare((r.y-.72+.14*r.x)*28.);
vec3 face=vec3(.012,.008,.053)+film(r.x*2.5+r.y*4.+time*.25)*(.032+.44*edge);
face+=mix(pink,ice,sat(r.x*.9+.5))*(reflection*.39+rim*.34);
face+=vec3(.62,.96,1.)*flare((r.y-.91)*78.)*sat(.57-r.x)*.4;
vec2 q=abs(vec2(abs(p.x)-.10,p.y-.058));
float crosses=flare(length(vec2(abs(q.x-q.y)*.71,max(0.,q.x+q.y-.107)))*29.);
float smile=flare(length(vec2(p.y+.132-3.72*p.x*p.x,max(abs(p.x)-.15,0.)*2.))*35.);
face+=acid*(.16+.13*bump)*max(crosses,smile)*(1.-live);
float scan=fract(.31*time);
face+=ice*.115*flare((p.y+.35-scan*.76)*53.);
return face;
}
vec3 driver(vec3 n,vec3 r){
float d=length(local.xy),px=max(.001,fwidth(d));
float az=atan(local.y,local.x);
vec3 neon=mix(pink,ice,step(0.,world.x));
vec3 light=mix(neon,film(d*5.+az*.8+time*.5),.34*opening);
float edge=line(d-1.,.012,px),inner=line(d-.334,.008,px);
float glint=pow(sat(dot(r,normalize(vec3(-.7,.82,.8)))),24.);
float ridge=cos(237.*d)*max(0.,1.-px*34.);
float ticks=step(.54,cos(az*48.))*line(d-.94,.014,px);
float pulse=flare((d-.46-.27*bump)*32.);
vec3 shell=vec3(.038,.044,.095)+light*(.12*abs(n.x)+.22*sq(n.y)+.09*ridge*abs(n.y));
shell+=light*.15*pulse*(.2+bass)*fx;
shell+=light*(edge+ticks*.36+.27*flare((d-1.)*21.))+.68*edge;
shell+=acid*(1.2*inner+.16*flare((d-.334)*28.));
shell+=vec3(.53,.8,1.)*glint*(.5+.35*bump);
float cap=1.-smoothstep(.28,.33,d);
shell+=cap*(light*.295*flare((local.y+.22*local.x-.08)*27.)+
vec3(.15,.24,.39)*flare((d-.25)*39.));
return shell;
}
vec3 platter(){
float d=length(local.xz),px=max(.0001,fwidth(d));
float groove=cos(d*702.)*max(0.,1.-px*118.);
float angle=atan(local.z,local.x);
float sheen=pow(abs(cos(angle+time*.23)),13.);
vec3 c=vec3(.032,.036,.089)+(.18+.035*groove)*film(11.*d+angle*2.)*(.47+sheen);
return c+.15*sheen+ice*.45*line(d-.265,.0018,px)+acid*.32*flare((d-.14)*45.);
}
vec3 surface(vec3 n,vec3 r,float edge){
vec3 key=mix(pink,vec3(.83,.29,1.),opening);
vec3 fill=mix(ice,vec3(.19,1.,.8),opening*.75);
float left=sat(dot(n,vec3(-.88,.42,-.25)));
float right=sat(dot(n,vec3(.84,.48,-.24)));
float front=sat(dot(n,vec3(.12,.72,.66)));
float sky=sat(r.y*.5+.5);
vec3 edgeLight=mix(key,fill,sat(r.x*1.2+.5));
vec3 tint=film(6.*edge+3.*r.y+1.45*r.x+.24*time);
vec3 c=vec3(.047,.042,.105)+vec3(.105,.129,.19)*front;
c+=(key*sq(left)+fill*sq(right))*(.59+energy*.26);
c+=edgeLight*(.08*sky+.62*edge)+.38*edge*tint;
float soft=flare((r.y+.18*r.x-.59)*7.);
float sharp=flare((r.y+.18*r.x-.64)*48.);
float hard=flare((abs(r.x)-.89)*28.)*sat(1.+r.y);
vec3 spec=(.23*soft+.48*sharp)*mix(tint,vec3(.59,.87,1.),.42)+hard*edgeLight*.64;
if(mat==1)return .62*c+spec+vec3(.21,.2,.24)*sky+edgeLight*.11;
if(mat==2)return c*.39+spec*.16;
if(mat==13){
vec3 rim=world.x<0.?key:fill;
float side=abs(local.x);
float seam=flare((side-.537)*108.);
float inset=flare((side-.518)*226.);
float groove=flare((local.y-2.568)*95.);
float pulse=flare((local.y-1.29-sin(time*.71)*1.4)*3.);
return c*.29+spec*.33+rim*(seam*(.42+.48*pulse)+inset*.29+groove*.16);
}
if(mat==15){
float y=world.y,x=abs(world.x);
float panel=1.-smoothstep(.93,1.28,x);
float tubes=flare((y-.935)*24.)+flare((y-.31)*28.);
vec3 box=c*.26+spec*.18;
box+=acid*(.17*tubes+panel*.105*flare((y-.71)*6.))*(.85+.34*bump);
box+=mix(pink,ice,sat(.5+world.x))*.13*flare((x-1.28)*19.);
float px=max(.0008,fwidth(y));
float guide=line(y-.257,.0018,px)*smoothstep(.2,.95,cos(x*88.));
float corner=(line(x-1.18,.002,px)+line(x-1.11,.0014,px))*smoothstep(.3,.4,y)*(1.-smoothstep(.84,.94,y));
float division=step(.54,cos(y*68.))*line(x-1.15,.01,px);
box+=mix(pink,ice,sat(world.x+.5))*(.44*guide+corner*.27+division*.39);
return box;
}
if(mat==3){
vec3 finish=c*.56+.38*spec;
if(world.y<1.11 && n.y>.78){
vec2 disk=vec2(abs(world.x)-.712,world.z-.5);
float d=length(disk);
finish*=.71+.29*smoothstep(.34,.43,d);
finish+=ice*flare((d-.341)*59.)*.25;
float pad=fract((abs(world.x)-.456)/.088+.5)-.5;
finish+=mix(pink,ice,sat(.5+world.x))*.28*flare((world.z-.882)*14.)*flare(pad*3.);
}
return finish;
}
float occlusion=.66+.34*smoothstep(1.61,2.08,world.y);
float sheen=flare((r.x*.23+r.y-.46)*5.);
float thread=.014*cos((local.x+local.y*.64)*342.)*max(0.,1.-length(fwidth(local))*90.);
return(c+spec*.43+tint*(.048+.17*sheen)+thread)*occlusion;
}
void main(){
vec3 n=normalize(normal),v=normalize(eye-world),r=reflect(-v,n);
float edge=sq(1.-sat(dot(v,n)));
vec3 c;
if(mat==10)c=visor(r,edge);
else if(mat==14)c=driver(n,r);
else if(mat==12)c=platter();
else if(mat==11){
float prism=sat(.32+.36*world.x+.23*sin(.62*time));
c=mix(vec3(.91,1.,.34),vec3(.33,1.,.9),prism);
c+=.38*flare((world.x-2.*sin(.67*time)+world.y*.37)*10.)+.068*bump;
}
else if(mat==16)c=vec3(.917,1.,.43)+.26*bump;
else if(mat==4)c=vec3(.019,.015,.056);
else if(mat>=5 && mat<=9){
c=mat==5?acid:mat==6?ice:mat==7?pink:mat==8?vec3(1.,.23,.17):vec3(1.,.92,.82);
c*=.88+.16*n.y+.19*bump+.11*energy;
c+=vec3(.11+.18*edge);
}
else c=surface(n,r,edge);
if(world.y<1.17 && world.y>1.01 && abs(world.x)<1.33){
c*=1.-.54*max(shadow(handL),shadow(handR));
c+=vec3(.08,.12,.03)*sat(n.y)*flare((world.z-.85)*12.);
}
c=max(vec3(0.),c);
vec3 excess=max(c-.84,vec3(0.));
c=min(c,vec3(.84))+excess/(1.+6.25*excess);
color=vec4(c+grain(gl_FragCoord.xy)*.013,1.);
}
`;function wt(e,t){let n=t("DJ",an,rn),{uniforms:o}=n,a,c;function f(r,l){n.use(),e.uniformMatrix4fv(o.joint,!1,r),e.uniform1f(o.live,l?1:0),e.uniform3fv(o.handL,r,92,3),e.uniform3fv(o.handR,r,108,3),e.drawElements(e.TRIANGLES,l?c:a,e.UNSIGNED_SHORT,0)}return f.upload=r=>{n.use(),a=r.indices.length,c=r.masked,He(e,e.ARRAY_BUFFER,r.vertices),Oe(e,0,4,e.SHORT,16,0),Oe(e,1,4,e.SHORT,16,8),He(e,e.ELEMENT_ARRAY_BUFFER,r.indices)},f}function gt(e,t){let n=t("Shutters",`out vec2 uv;
out vec2 centre;
flat out float seed;
void main(){
float i=float(gl_InstanceID)-15.5;
vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)-.5;
if(gl_InstanceID==32){
seed=-1.;
uv=vec2(p.x*18.,p.y*14.+5.8);
centre=uv;
gl_Position=vp*vec4(uv.x,-.309-opening*3.,uv.y,1.);
return;
}
seed=fract(5.31*abs(i)+.71*i*i);
float x=i*.68;
float q=smoothstep(.033*abs(x)+.063*seed,.65+.02*abs(x),opening);
uv=p;
vec3 pos=vec3(p.x*.68,p.y*14.,0.);
pos.xy=turn(q*sign(x)*(.5+seed))*pos.xy;
pos.xz=turn(-q*sign(x)*1.8)*pos.xz;
pos+=vec3(x+sign(x)*q*q*12.,2.+q*(seed-.5)*6.,-1.2-q*(1.+seed*4.));
float wing=max(0.,abs(x+p.x*.68)-3.4);
float angle=wing/3.4;
pos.x+=sign(x)*(3.4*sin(angle)-wing);
pos.z+=3.4*(1.-cos(angle));
centre=vec2(x+p.x*.68,pos.y-2.);
gl_Position=vp*vec4(pos,1.);
}
`,`in vec2 uv,centre;
flat in float seed;
void main(){
if(seed<0.){
vec2 p=uv-vec2(0.,.55);
float d=length(p);
vec2 w=max(fwidth(p),vec2(.001));
vec2 seam=abs(fract(p*1.5)-.5)/1.5;
float grid=max(line(seam.x,.002,w.x),line(seam.y,.002,w.y));
vec3 light=mix(pink,ice,smoothstep(-1.9,1.9,p.x));
float mirror=flare((abs(p.x)-1.8)*3.)*flare((p.y-.7)*1.1);
float band=flare((p.y-.54)*4.)*flare(p.x*.83);
float ring=line(d-2.55,.012,max(.001,fwidth(d)));
vec3 floorLight=light*(.19*grid+.33*ring+.26*mirror)+acid*.13*band;
color=vec4(vec3(.024,.018,.064)+floorLight*flare(d*.25),1.);
return;
}
float x=uv.x,y=centre.y,r=length(centre);
float px=max(.001,fwidth(x));
float edge=.5-abs(x);
float d=abs(centre.x);
vec3 tint=mix(pink,ice,smoothstep(-1.12,1.12,centre.x));
vec3 c=vec3(.022,.016,.061)+iris*.064*flare(r*.48);
float spill=flare((d-1.43)*2.25)*flare((y-.28)*1.15);
float radiance=flare((r-1.)*3.6);
float ribs=cos(x*TAU*16.)*max(0.,1.-px*22.);
c+=mix(iris,tint,.62)*(.48*spill+.29*radiance)*(.62+.38*seed+.11*ribs);
c+=tint*(.02+.058*seed)*(.5+.5*sin(x*6.+seed*2.))*flare(y*.6);
c+=vec3(.16,.12,.29)*line(edge-.033,.004,px);
float torch=smoothstep(.1,.48,seed);
float glint=flare((y-.42-sin(seed*TAU+time*.53)*1.88)*1.28);
c+=tint*(.31+glint*.64+energy*.36)*torch*(line(x+.44,.009,px)+.26*flare((x+.44)*14.));
c+=tint*(.13+.17*glint)*line(x-.39,.004,px);
float mark=abs(fract(y*1.6+.125)-.5);
float dy=max(fwidth(y),.001);
float bar=1.-smoothstep(.14,.155,abs(x));
c+=tint*bar*line(mark,.004,1.6*dy)*(.12+.31*glint);
c+=vec3(.62,.77,1.)*line(x+.34,.01,px)*step(.74,fract(y*8.))*sat(.24+glint)*.53;
c*=.34+.66*smoothstep(0.,.036,edge);
c+=vec3(.38,.27,.65)*flare((r-1.52)*90.)*.55;
c*=.42+.58*flare((r-1.05)*.57);
color=vec4(c+grain(gl_FragCoord.xy)*.022,1.);
}
`);return()=>{n.use(),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,33)}}function kt(e){let t=354,n=new Uint8Array(256*256);for(let a=0;a<n.length;a++)t=Math.imul(t,1664525)+1013904223>>>0,n[a]=t>>>24;let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D),o}function Tt(e,t,n){let o=t("Accretion",`out vec2 sky;
void main(){
vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
sky=p;
gl_Position=vec4(p,1.,1.);
}
`,`in vec2 sky;
uniform sampler2D field;
uniform mat4 inverseVP;
float clouds(vec2 p){
vec2 flow=vec2(time*.010,0.);
float n=texture(field,p*.021+flow).r*.49;
n+=texture(field,p*.053-flow*.6).r*.29;
n+=texture(field,p*.137+flow*.4).r*.15;
return n+texture(field,p*.41).r*.07;
}
void main(){
vec4 world=inverseVP*vec4(sky,0.,1.);
vec3 ray=normalize(world.xyz-eye*world.w);
float z=max(.26,-ray.z);
vec2 p=(eye.xy-vec2(0.,2.38)+ray.xy*(eye.z+5.6)/z)*.232;
p=turn(.36+.15*sin(spin*.32))*p;
p.y*=1.37;
float r=length(p)/(1.+.07*bump);
vec2 v=turn(2.54*log(1.+r)-spin*.21)*p;
vec2 arm=v/max(.01,r);
float haze=clouds(v*2.+arm*1.35);
vec2 q=turn(haze*.67)*v;
float ink=clouds(q*vec2(6.,12.)+haze);
float s=.5+.5*(arm.x*arm.x-arm.y*arm.y);
float shell=r+.085*(haze-.5);
float band=flare((shell-.615)*5.6);
float strands=clamp((ink-.31)*2.3,0.,1.);
vec3 cool=mix(vec3(.15,.06,.54),vec3(.025,.88,1.),sat(arm.x*.7+ink));
vec3 hot=mix(vec3(.6,.05,.8),vec3(1.,.37,.15),sat(arm.y+haze));
vec3 gas=mix(cool,hot,sat(s*.76+haze*.6));
vec3 c=vec3(.012,.006,.046)+iris*.24*haze;
c+=gas*(strands*.6+ink*ink*1.5)*(.32+.93*band+sq(s)*.52)*flare(r*.68);
c+=gas*sq(strands)*.4*flare((shell-1.13)*2.8);
c+=mix(ice,pink,sat(.55+arm.x))*.44*flare((r-.58)*17.);
c+=vec3(.93,.97,1.)*flare((r-.577)*93.)*(.41+energy*.39);
c*=.11+.89*smoothstep(.44,.59,r);
c+=vec3(.39,.26,.94)*flare((r-.519)*120.)*.66;
color=vec4(c+grain(gl_FragCoord.xy)*.018,1.);
}
`);return a=>{o.use(),e.uniformMatrix4fv(o.uniforms.inverseVP,!1,a),e.bindTexture(e.TEXTURE_2D,n),e.drawArrays(e.TRIANGLES,0,3)}}var sn=Uint16Array.from({length:64},(e,t)=>Math.round(2*Math.pow(225,t/63))),Et=`vec2 corner(){return vec2(gl_VertexID&1,gl_VertexID>>1);}
`;function Mt(e,t){let n=new Float32Array(64),o=t("Astrolabe",Et+`uniform float bands[64];
uniform vec2 centre;
uniform mat4 head;
uniform vec3 hand;
uniform float lift;
out vec2 uv;
flat out int kind;
flat out float index,level;
void main(){
int i=gl_InstanceID;
uv=corner()*2.-1.;
float radius=.724+.255*opening+.033*bump;
vec3 pos;
level=0.;index=0.;
if(i==0){
kind=0;
pos=vec3(centre+uv*radius*1.57,-.73);
}else if(i<=144){
kind=1;
index=float(i-1)/144.;
float a=index*TAU+spin*.085;
level=bands[int(abs(index-.5)*126.)];
float len=.017+(.071+.16*opening)*level*level*fx;
float r=radius*1.105+len*(.5+.5*uv.y);
pos=vec3(centre+turn(a)*vec2(.008*uv.x,r),-.711+.04*cos(6.*a+time));
}else if(i<=228){
kind=2;
int j=(i-145)%42;
index=float(j)/41.;
level=bands[(63*j)/41];
float len=.035+level*level*(.65+.35*bump);
pos=vec3((i<187?-1.:1.)*(1.355+float(j)*.077)+uv.x*.026,
len*(.5+.5*uv.y)-.038,.59);
}else{
kind=3;
int lamp=i-229;
float k=float((lamp%2)*2-1);
index=k;
if(lamp<2){
pos=(head*vec4(k*.426,.033,.09,1.)).xyz;
level=.51+.4*bump;
}else if(lamp<4){
pos=vec3(k*1.32,2.45,-.82);
level=.74+.7*energy;
}else if(lamp<6){
pos=vec3(.712*k,1.164,.52);
level=.28+.19*bump;
}else{
pos=hand+vec3(.012,.155,.20);
level=lift*1.52;
}
level*=fx;
vec3 right=normalize(cross(vec3(0.,1.,0.),eye-pos));
vec3 up=cross(normalize(eye-pos),right);
pos+=right*uv.x*.31+up*uv.y*.235;
}
gl_Position=vp*vec4(pos,1.);
}
`,`in vec2 uv;
flat in int kind;
flat in float index,level;
void main(){
vec3 c;
if(kind==0){
vec2 p=uv*1.57;
float r=length(p);
float px=max(.002,fwidth(r));
float a=atan(p.y,p.x);
float angle=a+spin*.26;
vec3 spectrum=.57+.43*cos(vec3(0.,2.,4.)+angle*2.+sin(a*3.-time*.24)*.75);
vec3 hue=mix(mix(pink,ice,smoothstep(-.7,.7,p.x)),spectrum,.42);
float caustic=flare((r-1.)*14.);
float braid=.045*sin(a*5.+spin*.66)+.022*sin(a*11.-spin*.45);
float carrier=.923+.014*cos(3.*angle);
float cut=line(r-1.,.005,px)+.64*line(r-1.023,.002,px);
float fibre=line(r-carrier-braid,.0028,px)+.57*line(r-carrier+braid,.0027,px);
float outer=line(r-1.06,.003,px)*smoothstep(.2,.31,cos(8.*angle));
float ticks=line(r-.811,.016,px)*smoothstep(.5,.88,cos(72.*a-spin));
float notch=line(r-.82,.05,px)*smoothstep(.992,.999,cos(12.*a+spin));
float focus=pow(max(0.,cos(3.*angle)),24.);
c=hue*((.24+.12*energy)*caustic+.085*flare((r-.937)*3.6));
c+=(hue+.31)*(cut+fibre*.63+outer+ticks*.42+notch*.68);
c+=(vec3(1.,.88,.68)+hue)*focus*flare((r-1.)*66.);
c+=hue*focus*caustic*.42;
float wave=1.-shock*.63;
c+=hue*flare((r-.97-.39*wave)*73.)*shock*.82;
c*=.6+.39*fx;
}else if(kind==3){
vec2 p=uv*vec2(1.4,1.);
float d=dot(p,p);
float corona=max(0.,1.-d)/(1.+12.*d);
float streak=flare(p.y*78.)*flare(p.x*4.9);
float crossLight=flare(p.x*73.)*flare(p.y*12.);
vec3 spot=mix(pink,ice,step(0.,index));
c=((.26+spot)*corona*.76+vec3(.74,.82,1.)*(streak+crossLight)*.96)*level;
}else{
vec3 spectrum=.55+.45*cos(vec3(.1,2.2,4.35)+index*TAU+spin*.28);
float v=uv.y*.5+.5;
float endcap=smoothstep(.74,1.,v);
if(kind==1){
c=mix(spectrum,vec3(.72,1.,.93),.46)*(.55+.52*level+.28*endcap);
}else{
float cell=1.-.48*step(.79,fract(v*(1.5+level*level*10.)));
c=mix(mix(acid,ice,index),pink,index*index)*cell*(.55+.36*v);
c+=.45*endcap;
}
}
color=vec4(c,1.);
}
`);return(a,c,f,r,l,u,b)=>{for(let h=0;h<64;h++)n[h]=c?c[sn[h]]/255:.3+.21*Math.cos(h*.32+a*6)+f*.39+.065*Math.sin(h*1.9-a*4);o.use(),e.uniform1fv(o.uniforms.bands,n),e.uniform2f(o.uniforms.centre,r,l),e.uniformMatrix4fv(o.uniforms.head,!1,u,32,16),e.uniform3fv(o.uniforms.hand,u,108,3);let i=b<1.15?Math.sin(b*Math.PI/1.15)**6:0;e.uniform1f(o.uniforms.lift,i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i>.001?236:235)}}function It(e,t){let n=t("Dust",`uniform float impact;
out vec3 tint;
out float sparkle;
float random(float p){return fract(sin(p*17.491)*4375.758);}
void main(){
float i=float(gl_VertexID)+.5;
float a=random(i),b=random(i+1024.),c=random(i+2100.);
vec3 p;
float size;
if(gl_VertexID<224){
float speed=impact*(1.+b*5.);
p=vec3(speed*vec2(cos(TAU*a),sin(TAU*a)),impact*(c*4.-1.));
p+=vec3(0.,2.42-2.*impact*impact,-.91);
tint=mix(ice,pink,c)+.29;
size=13.*(1.-impact/1.8)*(.3+b)*fx;
sparkle=1.;
}else{
float z=fract(c+spin*.064);
vec2 q=turn(.12*spin+.088*z)*vec2((a-.5)*16.,(b-.5)*12.);
p=vec3(q.x,q.y+2.,-5.4+z*5.);
float flash=sq(sin(i*37.+time*(.4+c)));
tint=mix(vec3(.34,.78,1.),vec3(1.,.58,.91),a)*(.28+flash);
size=(1.2+4.7*sq(b)*flash+2.*bump)*(.57+z*.43);
sparkle=smoothstep(.0,.32,z)*(1.-smoothstep(.68,1.,z));
}
gl_Position=vp*vec4(p,1.);
gl_PointSize=max(1.,size*screen.z);
}
`,`in vec3 tint;
in float sparkle;
void main(){
vec2 p=gl_PointCoord*2.-1.;
float d=dot(p,p);
float shape=sq(max(0.,1.-d))+.26*flare(p.x*11.)*flare(p.y*1.4);
color=vec4(tint*shape*sparkle,1.);
}
`);return(o,a,c)=>{let f=o<1.8&&c>0;!f&&!a||(n.use(),e.uniform1f(n.uniforms.impact,o),e.drawArrays(e.POINTS,f?0:224,(f?224:0)+(a?1760:0)))}}function At(e,t){let n=t("Fibre",Et+`out vec2 uv;
out vec3 tint;
void main(){
float side=gl_InstanceID<7?-1.:1.;
float i=float(gl_InstanceID%7);
uv=corner();
vec3 a=vec3(side*1.32,2.45,-.83);
vec3 b=vec3(side*(.06+i*.56+sin(time*.64+i*.25)*.69),5.3+sin(time+i)*.5,.78);
vec3 p=mix(a,b,uv.y);
vec3 across=normalize(cross(b-a,eye-a));
p+=across*((uv.x-.5)*(.085+uv.y*.48));
tint=mix(pink,ice,step(0.,side))*(.09+energy*.29+treble*.32)*fx;
gl_Position=vp*vec4(p,1.);
}
`,`in vec2 uv;
in vec3 tint;
void main(){
float x=abs(uv.x-.5);
float fade=1.-uv.y;
color=vec4(tint*(flare(x*45.)+.32*flare(x*6.))*fade,1.);
}
`);return()=>{n.use(),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,14)}}function Rt(e,t){let n=t("Prisms",`uniform float impact;
flat out vec3 tint;
out vec3 edge;
void main(){
float id=float(gl_InstanceID);
float a=id*2.39996323;
vec3 seed=fract(vec3(.75487766,.56984029,.38911368)*(id+.5));
float speed=1.25+3.6*seed.x;
float radius=.19+impact*speed;
vec3 pos=vec3(radius*vec2(cos(a),sin(a)),impact*(seed.z*2.28-.48));
pos+=vec3(0.,2.36-1.97*impact*impact,-.94);
int face=gl_VertexID/3;
int corner=gl_VertexID%3;
float side=face<4?1.:-1.;
vec2 root=vec2(.011+.015*seed.y,0.);
float angle=PI*.5*float(face%4);
vec2 l=turn(angle)*root;
vec2 r=vec2(-l.y,l.x);
vec3 low=vec3(l,0.),high=vec3(r,0.);
vec3 tip=vec3(0.,0.,side*(.046+.068*seed.z));
vec3 n=normalize(cross(high-low,tip-low))*side;
vec3 p=corner==0?low:corner==1?high:tip;
edge=corner==0?vec3(1.,0.,0.):corner==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
mat2 twist=turn(impact*(5.+seed.x*6.)+id);
mat2 fan=turn(a+.7+impact*(seed.y-.5)*4.);
p.xz=twist*p.xz;p.xy=fan*p.xy;
n.xz=twist*n.xz;n.xy=fan*n.xy;
float size=smoothstep(0.,.15,impact)*(1.-smoothstep(.58,1.39,impact))*min(1.,fx);
float glint=sq(sq(sat(dot(n,vec3(-.17,.79,.57)))));
vec3 foil=.54+.46*cos(vec3(.3,2.51,4.67)+n.x*3.1+n.y*4.+a);
tint=foil*(.32+.42*abs(n.z))+.59*glint;
gl_Position=vp*vec4(pos+p*size,1.);
}
`,`flat in vec3 tint;
in vec3 edge;
void main(){
float dist=min(edge.x,min(edge.y,edge.z));
float trim=1.-smoothstep(0.,max(.004,fwidth(dist)*.76),dist);
color=vec4(tint+vec3(.36,.46,.56)*trim,1.);
}
`);return o=>{n.use(),e.uniform1f(n.uniforms.impact,o),e.drawArraysInstanced(e.TRIANGLES,0,24,96)}}var{sin:pe,cos:Re,exp:je,PI:cn}=Math,ve=(e,t,n)=>Math.min(n,Math.max(t,e));function ln(e,t){let n={yaw:0,tilt:0,zoom:1},o=0,a=-1/0,c=0,f=0,r=null,l=new Map;function u(){let[i,h]=l.values();return Math.hypot(i.x-h.x,i.y-h.y)}e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),l.set(i.pointerId,i),l.size===2&&(o=u()),r=l.size===1?i:null},e.onpointermove=i=>{let h=l.get(i.pointerId);if(h&&(l.set(i.pointerId,i),r&&Math.hypot(i.x-r.x,i.y-r.y)>8&&(r=null),!(l.size>2))){if(l.size===2){let y=u();o>0&&(n.zoom=ve(n.zoom*o/Math.max(1,y),.54,1.6)),o=y}else n.yaw=ve(n.yaw-(i.x-h.x)*.005,-1.23,1.23),n.tilt=ve(n.tilt+(i.y-h.y)*.004,-.17,.91);t()}};function b(i){l.delete(i.pointerId)&&(l.size===2&&(o=u()),r&&i.type==="pointerup"&&i.pointerType==="touch"&&i.timeStamp-r.timeStamp<300?i.timeStamp-a<320&&Math.hypot(i.x-c,i.y-f)<25?(e.ondblclick(),a=-1/0):(a=i.timeStamp,c=i.x,f=i.y):a=-1/0,r=null)}return e.onlostpointercapture=e.onpointercancel=e.onpointerup=b,e.onwheel=i=>{i.preventDefault(),n.zoom=ve(n.zoom*je(i.deltaY*.001),.54,1.6),t()},e.ondblclick=()=>{n.yaw=n.tilt=0,n.zoom=1,t()},n}function zt(e){let{program:t,ready:n}=dt(e),o=ut(e),a=kt(e),c=vt(e,t),f=wt(e,t),r=gt(e,t),l=Tt(e,t,a),u=Mt(e,t),b=It(e,t),i=At(e,t),h=Rt(e,t);return e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.blendFunc(e.ONE,e.ONE),e.clearColor(.014,.009,.046,1),{block:o,banner:c,rig:f,walls:r,sky:l,halo:u,dust:b,rays:i,prisms:h,ready:n}}function fn(e,t,n,o,a){let c=e?94e4:225e4,f=e?26e5:4e6,r=t*n,l=Math.min(o,e?1.8:2,Math.sqrt(c/r));return Math.min(o,l*a,Math.sqrt(f/r))}async function _t(e,t,n=()=>{},o=ht){let a=e.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1});if(!a)throw Error("WebGL 2 unavailable");let c=yt(),f=zt(a),[r]=await Promise.all([c,f.ready()]);f.rig.upload(r);let{pose:l,palette:u,bones:b}=bt(),i=o(a,t,n),h=ln(e,n),y=new re,R=new re,p=new re(0,1,0),x=new K,d=new K,m=new K,M=[a.DEPTH],T=new K,_=new Float32Array(16),I=1,z=1,v=1;function E(P=z){z=P;let H=Math.max(1,innerWidth),oe=Math.max(1,innerHeight);v=fn(t,H,oe,devicePixelRatio,z);let ae=Math.max(1,Math.round(H*v)),O=Math.max(1,Math.round(oe*v));e.width!==ae&&(e.width=ae),e.height!==O&&(e.height=O),a.viewport(0,0,ae,O),I=H/oe;let j=.05*Math.tan((I<.9?52:42)*cn/360);m.makePerspective(-j*I,j*I,j,-j,.05,75),n()}E(),window.addEventListener("resize",()=>E());let g=!1;e.addEventListener("webglcontextlost",P=>{P.preventDefault(),g=!0,i.stop()}),e.addEventListener("webglcontextrestored",async()=>{f=zt(a),await f.ready(),f.rig.upload(r),g=!1,E()});let F=0,A=0,Y=9,ue=0,nt="",J=0,ot=0,at=0;function Ue({dt:P,mode:H,bass:oe,treble:ae,energy:O,hit:j,fx:Z,drift:ie,reduce:Fe,bins:it,covered:Bt,caption:rt=""}){if(g)return;Fe&&(Z=0,P=0,j=0,ie=0,O=oe=ae=0,it=null),H==="tear"&&nt!==H&&!Fe&&(Y=0),nt=H,Y+=P,J+=P;let st=H==="tear"||H==="space",qe=j*Z,Ne=je(-Y*5)*Z;if(F+=P*(3.9+O*7+j*11),ot+=P*(3.49+O*1.2),at+=P*(.42+.74*O+1.9*qe),A=ve(A+P*(st?1.45:-.8),0,1),ue+=((H==="build"?1:0)-ue)*(1-je(-P*(st?9:1.7))),Bt)return;let Vt=i.update(Fe,P);l(J,F,ot,Y,ue,A,j,Vt);let ct=h.yaw+ie*(.16+.14*A)*pe(J*(.57+.02*A)),Be=.246+h.tilt+ie*.09*Re(J*1.03),Ve=((I<.9?Math.max(3.35,1.56/I+1.19):4.23)*(1-.32*ue*ie)-.09*qe+.23*Ne)*h.zoom;y.set(0,1.365+.46*ue*ie+.055*A,.195),R.set(Ve*pe(ct)*Re(Be),Ve*pe(Be),Ve*Re(ct)*Re(Be)).add(y);let Ht=ie*(.029+.041*A)*pe(J*1.25)+.032*Ne;x.lookAt(R,y,p).setPosition(R).multiply(d.makeRotationZ(Ht)),T.multiplyMatrices(m,x.invert());let{block:lt,banner:Ot,rig:Gt,walls:Xt,sky:jt,halo:Wt,dust:Yt,rays:$t,prisms:Qt}=f,S=lt.data;T.toArray(S),R.toArray(S,16),S[19]=J,S[20]=A,S[21]=qe,S[22]=O,S[23]=Z,S[24]=oe,S[25]=ae,S[26]=Ne,S[27]=at,S[28]=e.width,S[29]=e.height,S[30]=v,lt.update(),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.enable(a.CULL_FACE),Gt(u,i.visible),rt&&Ot(rt),a.disable(a.CULL_FACE),Y<1.39&&Z>0&&Qt(Y),A<1&&Xt(),A>0&&(T.invert().toArray(_),jt(_)),i.draw(u),a.depthMask(!1),a.enable(a.BLEND),Wt(J,it,O,b[2].elements[12]*.52,2.04+.026*pe(F*.4),u,Y),Z>0&&$t(),Yt(Y,A>0,Z),a.disable(a.BLEND),a.depthMask(!0),a.invalidateFramebuffer(a.FRAMEBUFFER,M)}return Ue.resize=E,Ue.camera=i,Ue}var s=e=>document.getElementById(e),de=document.querySelector("canvas"),q=e=>s("status").textContent=e,V=Array.from(document.querySelectorAll("[role=tab]"));function ke(e){for(let t of V){let n=t===e;t.tabIndex=n?0:-1,t.setAttribute("aria-selected",String(n)),s(t.getAttribute("aria-controls")).hidden=!n}s("menu").scrollTop=0,U()}V.forEach((e,t)=>{e.onclick=()=>ke(e),e.onkeydown=n=>{let o={ArrowLeft:(t+V.length-1)%V.length,ArrowRight:(t+1)%V.length,Home:0,End:V.length-1}[n.key];o!==void 0&&(n.preventDefault(),ke(V[o]),V[o].focus())}});function X(e){s("menu").hidden=!e,s("toggle").setAttribute("aria-expanded",e),e&&(s("menu").scrollTop=0),e||s("toggle").focus({preventScroll:!0}),U()}s("toggle").onclick=()=>X(s("menu").hidden);de.onclick=()=>{s("menu").hidden||X(!1)};window.onkeydown=e=>{e.key==="Escape"&&X(!1)};s("full").hidden=!document.fullscreenEnabled;s("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),X(!1)}catch{ke(V[0]),q("Fullscreen is unavailable in this browser.")}};var Ye="Silent preview",B,C,Te,se,Ct,St,te,w,_e,he,ye,Ie="idle",De="",L=0,D=0,ce=0,xe=.16,Ee=0,Le=0,Me=0,$e=0,Qe=0,Dt=0,le=0,ee=0,Q="room",Lt=0,ze=-1;function et(){if(!B){B=new AudioContext,C=B.createAnalyser(),C.fftSize=2048,C.smoothingTimeConstant=.57,C.minDecibels=-92,C.maxDecibels=-16,Te=new Uint8Array(C.frequencyBinCount),se=new Float32Array(C.fftSize);let e=(n,o)=>{let a=Math.max(1,Math.floor(n*C.fftSize/B.sampleRate)),c=Math.min(C.frequencyBinCount,Math.ceil(o*C.fftSize/B.sampleRate)),f=1/(255*Math.max(1,c-a));return()=>{let r=0;for(let l=a;l<c;l++)r+=Te[l];return r*f}};Ct=e(32,160),St=e(3200,1e4),he=B.createGain();let t=s("vol");he.gain.value=t.valueAsNumber*.01,he.connect(B.destination),t.oninput=()=>he.gain.setTargetAtTime(t.valueAsNumber*.01,B.currentTime,.02)}B.resume()}function ne(e=Ye){L++,te?.disconnect(),te=null,w&&(w.pause(),w.removeAttribute("src"),w.load(),w=null),_e?.getTracks().forEach(t=>t.stop()),_e=null,ye&&URL.revokeObjectURL(ye),ye=null,Ie="idle",De="",k.caption=Ye,s("pause").disabled=s("vol").disabled=!1,s("pause").textContent="Pause",s("seek").hidden=!0,be=!1,$("room"),xe=.16,ee=le=ce=D=$e=Qe=Me=Ee=Le=0,Te?.fill(0),q(e)}s("stop").onclick=()=>ne();function Pt(e){ne(e),ke(V[0]),X(!0)}async function tt(e,t,n){et(),ne();let o=L;Ie=e,De=t,k.caption=e==="file"?t.replace(/\.[^.]+$/,""):t,q("Connecting\u2026"),e==="file"&&(ye=URL.createObjectURL(n),n=ye),w=new Audio,w.crossOrigin="anonymous",w.loop=e==="demo",te=B.createMediaElementSource(w),te.connect(C),te.connect(he);let a=()=>{L===o&&Pt("Could not play "+t+". Try another source or check the connection.")};w.onerror=a,w.onended=()=>{L===o&&ne("Finished \u2022 "+t)},w.onwaiting=()=>{L===o&&q("Buffering \u2022 "+t)},w.onplaying=()=>{L===o&&(s("pause").textContent="Pause",q(t),U())},w.onpause=()=>{L!==o||!w.paused||(s("pause").textContent="Resume",q("Paused \u2022 "+t),U())},w.ontimeupdate=()=>{L===o&&e!=="radio"&&Number.isFinite(w.duration)&&w.duration>0&&(s("seek").hidden=!1,s("seek").value=1e3*w.currentTime/w.duration)},w.src=n;try{await w.play(),L===o&&($("room"),X(!1))}catch{a()}}s("seek").oninput=()=>{w&&isFinite(w.duration)&&(w.currentTime=w.duration*s("seek").value/1e3)};s("pause").onclick=async()=>{if(U(),!w){be?(be=!1,s("pause").textContent="Pause"):(be=!0,s("pause").textContent="Resume");return}if(w.paused){let e=L;try{et(),await w.play()}catch{e===L&&Pt("Could not resume playback.")}}else w.pause()};s("demo").onclick=()=>tt("demo","Bass Breach \u2022 160 BPM","demo.mp3");s("radio").onclick=()=>tt("radio","n10.as \u2022 Live","https://n10as.radiocult.fm/stream");s("pick").onclick=()=>s("file").click();s("file").onchange=e=>{let t=e.target.files[0];t&&tt("file",t.name,t),e.target.value=""};s("yt").onsubmit=e=>{e.preventDefault();let t=s("url").value.trim();if(!t)return;let n="https://www.youtube.com/results?search_query="+encodeURIComponent(t);try{let o=new URL(/^https?:/.test(t)?t:"https://"+t);if(/(^|\.)(youtube\.com|youtu\.be)$/.test(o.hostname))o.protocol="https:",n=o.href;else if(t.includes("://"))return q("Enter a YouTube link or a search term.")}catch{}ne("Select your YouTube tab with audio enabled."),window.open(n,"_blank","noopener,noreferrer")};s("share").onclick=async()=>{if(!navigator.mediaDevices?.getDisplayMedia)return q("Tab audio requires desktop Chrome or Edge on HTTPS or localhost.");et();let e=L;try{let t=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"browser",frameRate:1},audio:{suppressLocalAudioPlayback:!1},selfBrowserSurface:"exclude",systemAudio:"exclude"}),n=t.getAudioTracks()[0],o=t.getVideoTracks()[0];if(!n||o?.getSettings().displaySurface!=="browser"||e!==L){t.getTracks().forEach(a=>a.stop()),e===L&&q("Choose a browser tab and enable Share tab audio.");return}ne(),_e=t,Ie="tab",De="Connected \u2022 Tab audio",k.caption="Tab audio",te=B.createMediaStreamSource(new MediaStream([n])),te.connect(C);for(let a of t.getTracks())a.onended=()=>{_e===t&&ne("Tab disconnected")};s("pause").disabled=s("vol").disabled=!0,q(De),$("room"),X(!1)}catch{q("Tab connection cancelled or unavailable. Try a local file instead.")}};function dn(e,t){let n=0,o=0,a=0;if(Ie==="idle"){let u=e%17;n=u<6?.014+.005*Math.sin(e*2):u<9?.065:u<15?.31+.08*Math.sin(e*2):.011,o=(u>9&&u<15?.68:.28)+.2*Math.cos(e*13),a=.15}else if(C){C.getByteFrequencyData(Te),C.getFloatTimeDomainData(se);for(let u=0;u<se.length;u++)n+=se[u]*se[u];n=Math.sqrt(n/se.length),o=Ct(),a=St()}xe=Math.max(.085,n,xe*Math.exp(-t*.13));let c=s("gain").value/100,f=Math.min(1,c*(.52*n/xe+.24*o+.16*a+.37*n));D+=(f-D)*(1-Math.exp(-t*(f>D?17:5))),ce+=(D-ce)*(1-Math.exp(-t*.8)),Ee=o,Le=a,Me*=Math.exp(-t*8),(o-$e>.075||n-Qe>.085*xe&&D>.29)&&e-Dt>.22&&(Me=Math.min(1,o*c),Dt=e),$e=o,Qe=n,!s("menu").hidden&&!s("sound").hidden&&(s("bars").style.transform="scaleX("+D+")");let r=e-Lt;le=D>.55?le+t:Math.max(0,le-2*t),ee=D<.36||D<ce*.64?ee+t:Math.max(0,ee-2*t);let l=D>.65&&D>ce+.18&&Ee>.68&&n>.09;Q==="space"?r>1.3&&ee>.58&&$("room"):Q==="tear"?r>.95&&$("space"):r>.22&&(l||le>1.8)?$("tear"):Q==="room"&&r>1.1&&D>.38&&D>ce+.04?$("build"):Q==="build"&&(ee>.55||r>4.2)&&$("room")}var be=!1,Je=0;function $(e){Q=e,Lt=Je,le=ee=0,U()}s("reduce").checked=matchMedia("(prefers-reduced-motion: reduce)").matches;var Ut=matchMedia("(pointer: coarse)").matches||navigator.userAgentData?.mobile===!0,un=matchMedia("(max-width:480px)"),we=mt(Ut),Ce=pt(),fe=s("perf"),k={dt:0,mode:Q,bass:Ee,treble:Le,energy:D,hit:Me,fx:0,drift:0,reduce:!1,bins:null,covered:!1,caption:Ye},Ft=s("fx"),qt=s("drift"),Nt=s("reduce"),ge,W=0,Se=!1,We=1,Ze=!0;function Ke(){ge&&!W&&!document.hidden&&!Se&&(W=requestAnimationFrame(mn))}function U(){Ze=!0,Ke()}function Pe(){ze=-1,Ce.reset(),we.reset()}function mn(e){if(W=0,document.hidden||Se)return;let t=be||!!w?.paused,n=Nt.checked,o=!t&&!n,a=ge.camera.running;if(!we.due(e,!k.covered)){Ke();return}let c=ze<0?0:Math.min(.085,Math.max(0,(e-ze)*.001));if(ze=e,!t&&(o||!s("menu").hidden&&!s("sound").hidden)&&(Je+=c,dn(Je,c)),Ze||o||a){Ze=!1,We!==we.scale&&(We=we.scale,ge.resize(We)),k.dt=t?0:c,k.mode=Q,k.bass=Ee,k.treble=Le,k.energy=D,k.hit=Me,k.fx=Ft.valueAsNumber*.01,k.drift=qt.valueAsNumber*.01,k.reduce=n;let f=k.covered;if(k.covered=un.matches&&!s("menu").hidden,f!==k.covered&&Ce.reset(),k.bins=Ie==="idle"?null:Te,ge(k),!fe.hidden&&!k.covered){let r=Ce.record(e);r&&(fe.textContent=r.fps.toFixed(1)+" fps \xB7 p95 "+r.p95.toFixed(1)+` ms
`+de.width+" \xD7 "+de.height+" \xB7 "+r.slow+"/"+r.count+" over 50 ms")}}(o||a)&&!k.covered||!t&&!s("menu").hidden&&!s("sound").hidden?Ke():(fe.hidden||(fe.textContent=n?"Reduced motion":t?"Paused":"Measuring frames\u2026"),Pe())}document.addEventListener("camera-ready",()=>{!s("menu").hidden&&!s("face").hidden&&X(!1)});document.addEventListener("visibilitychange",()=>{W&&cancelAnimationFrame(W),W=0,Pe(),U()});s("menu").addEventListener("input",U);s("quality").onchange=e=>{we.select(e.target.value),Pe(),U()};s("monitor").onchange=e=>{fe.hidden=!e.target.checked,fe.textContent="Measuring frames\u2026",Ce.reset(),U()};(new URLSearchParams(location.search).has("profile")||document.body.dataset.profile)&&s("monitor").click();if(new URLSearchParams(location.search).has("embed")){let e=t=>{s("cover").hidden=!t,s("done").hidden=t};document.body.dataset.embed="1",s("visit").hidden=!1,e(!0),s("cover").onclick=()=>{if(!s("menu").hidden)return X(!1);e(!1),s("done").focus({preventScroll:!0})},s("done").onclick=()=>e(!0),de.addEventListener("wheel",t=>{t.cancelable||t.stopImmediatePropagation()},{passive:!1}),new IntersectionObserver(t=>{Se=!t.at(-1).isIntersecting,Se&&(e(!0),W&&cancelAnimationFrame(W),W=0),Pe(),U()}).observe(de)}_t(de,Ut,U).then(e=>{k.fx=Ft.valueAsNumber*.01,k.drift=qt.valueAsNumber*.01,k.reduce=Nt.checked,k.mode=Q,e(k),ge=e,s("loading").hidden=!0,U()}).catch(e=>{console.error(e),s("loading").hidden=!0,q("Could not start the 3D stage. Check WebGL 2 and reload in a current browser."),ke(V[0]),X(!0)});
