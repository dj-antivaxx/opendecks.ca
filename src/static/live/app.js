import{a as lt,b as Oe,c as je,d as ft}from"./chunk-4NGPQSMD.js";import{a as Ae,b as re,c as K,d as ct}from"./chunk-3TU27OZV.js";function dt(e){let t=[.62,.76,.88,1,1.25,1.6666666666666667],n=3,o=t.length-1,a=o,l=n,f="auto",r=-1,c=-1,u=0,g=0,i=0,y=0,x=0,I=0,p=!1,h=0,d=1/0,m=0;function E(){u=g=i=y=0,d=1/0,m=0}function M(){r=c=-1,x=I=0,E()}function R(v){f=v,l=v==="battery"?1:v==="detail"?o:n,a=o,p=!1,h=0,M()}function T(v){if(u++,g+=v,d=Math.min(d,v),m=Math.max(m,v),v>23&&i++,v>29&&v<38&&y++,g<1300)return;let z=g/u,w=y>=u*.94||m-d<=2&&m<=37,F=p?z>39:l>n?z>21||i>u*.085:i>u*.18&&!w,A=p?z<35:l<n?i<=u*.035||w:z<17.5&&i<=u*.025;I=F?I+1:0,x=A?x+1:0,h>0&&h--,I>=2?(l>n&&(a=l-1),l>0?l--:p||(p=!0,c=-1),h=6,I=x=0):x>=(l<n||p?6:l===n?2:3)&&!h&&(p?(p=!1,c=-1,h=4):l<a&&l++,x=0),E()}function C(v,z=!0){z&&r>=0&&v>r&&f==="auto"&&e&&T(v-r),r=v;let w=!z||p||f==="battery"?30:e?60:0;if(w){if(c>=0&&v+1.25<c)return!1;let F=1e3/w;c=(c<0||v-c>=F?v:c)+F}return!0}return{due:C,reset:M,select:R,get scale(){return t[l]}}}function ut(){let e=new Float32Array(600),t=0,n=0,o=-1,a=0;function l(){t=n=a=0,o=-1}function f(r){if(o>=0&&r>o&&(e[n]=r-o,n=(n+1)%e.length,t=Math.min(e.length,t+1)),o=r,t<2||r-a<1e3)return null;a=r;let c=e.slice(0,t).sort(),u=0,g=0;for(let i of c)u+=i,i>50&&g++;return{fps:1e3*t/u,p95:c[Math.ceil(t*.95)-1],count:t,slow:g}}return{record:f,reset:l}}function mt(e,t,n){let o=p=>document.getElementById(p),a=o("webcam"),l=o("cameraOff"),f=o("cameraNote"),r=f.textContent,c=o("meshMode"),u=o("paintAmount"),g="Tracking unavailable. Check your connection or turn off 3D face mesh for live video.",i=null,y=new Ae;c.onchange=()=>{o("paintControl").hidden=!c.checked},c.onchange();function x(p=r){let h=i;if(i=null,h){h.tracker?.close(),h.overlay?.close();let d=h.video;h.callback!=null&&d.cancelVideoFrameCallback(h.callback),d.srcObject?.getTracks().forEach(m=>m.stop()),d.srcObject=null}y.identity(),c.disabled=!1,l.hidden=!0,a.textContent="Use my camera",f.textContent=p,n()}l.onclick=()=>x(),window.addEventListener("pagehide",()=>x()),navigator.mediaDevices?.getUserMedia?a.disabled=!1:f.textContent="Camera unavailable. Use HTTPS or localhost in a camera-enabled browser.",a.onclick=async()=>{if(i)return x();let p=document.createElement("video"),h=i={video:p,mesh:c.checked,seen:-1/0,frame:-1,visible:!1},d=()=>i===h;c.disabled=!0,p.muted=p.playsInline=!0,a.textContent="Cancel",f.textContent="Waiting for camera access\u2026";try{let m=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:t?480:640},height:{ideal:t?360:480},...t?{frameRate:{ideal:24,max:30}}:{}}});if(!d()){m.getTracks().forEach(v=>v.stop());return}if(m.getVideoTracks()[0].onended=()=>{d()&&x("Camera disconnected. Try again.")},p.srcObject=m,await p.play(),!d())return;l.hidden=!1,a.textContent="Turn camera off";let{makePaint:E}=await import("./paint-5A5KRZU6.js");if(!d())return;let M=await E(e,h.mesh);if(!d()){M.close();return}if(h.overlay=M,!h.mesh){if(p.requestVideoFrameCallback){let v=(z,w)=>{d()&&(h.decoded=w.presentedFrames,h.callback=p.requestVideoFrameCallback(v),n())};h.callback=p.requestVideoFrameCallback(v)}document.dispatchEvent(new Event("camera-ready")),f.textContent="Live video on the visor. Video stays on this device.",n();return}f.textContent="Loading face tracker\u2026";let{track:R,faceFit:T}=await import("./tracking-FSNX472B.js");if(!d())return;let C=h.fit=T();h.tracker=R(p,t,{ready(v){d()&&(M.topology(v),document.dispatchEvent(new Event("camera-ready")),f.textContent="Center your face in the camera.")},result(v,z){!d()||!v||!p.videoWidth||document.hidden||(C.fit(v,(z?.width||p.videoWidth)/(z?.height||p.videoHeight)),M.update(z,C.vertices),h.seen=performance.now(),n())},fail(v){console.error(v),d()&&x(g)}}),n()}catch(m){d()&&x(m.name==="NotAllowedError"?"Allow camera access in browser settings to try again.":h.mesh&&p.srcObject?g:"Could not start the camera. Check that it\u2019s connected and available.")}};function I(p,h){let d=i;if(!d?.overlay)return null;let m=d.video;try{if(!d.mesh){let R=d.decoded??m.currentTime;return m.readyState>=2&&m.videoWidth&&m.videoHeight&&R!==d.frame&&(d.overlay.update(m),d.frame=R,d.visible=!0),null}if(!d.tracker)return null;let E=performance.now();d.tracker.poll(E,u.valueAsNumber>0);let M=E-d.seen<350;return d.visible!==M&&(d.visible=M,f.textContent=M?"Tracking your face \xB7 Video stays on this device.":"Center your face in the camera."),!M||p?null:(y.slerp(d.fit.rotation,1-Math.exp(-19*h)),y)}catch(E){return console.error(E),x(g),null}}return{stop:x,update:I,get visible(){return i?.visible===!0},get running(){return!!i?.overlay},draw(p){let h=i;h?.visible&&h.video.videoHeight&&h.overlay.draw(p,u.valueAsNumber/100,h.video.videoWidth/h.video.videoHeight)}}}var He=["BASS_BREACH","DJ_\u2022_torso","Mask","1200","1200001","Glove","Glove001","Sleeve","Sleeve001","Sleeve002","Sleeve003","Left cabinet","Right cabinet","L bass","L mid","L top","R bass","R mid","R top"];var pt=[[.37,.46],[1.44,.46],[2.26,.235]],Yt=3294287,me=8;function Wt(e){if(e.byteLength<16)throw new Error("Missing Open Decks mesh header");let[t,n,o,a]=new Uint32Array(e,0,4),l=16+n*me*2;if(t!==Yt||n>65535||!n||!a||a>o||o%3||a%3||e.byteLength!==l+o*2)throw new Error("Invalid Open Decks mesh");let f=n*me+o,r=new Uint8Array(e,16),c=new Int16Array(n*me),u=0;function g(){let x=r[u]|r[f+u]<<8;return u++,x>>>1^-(x&1)}for(let x=0;x<me;x++){let I=0;for(let p=x;p<c.length;p+=me)I+=g(),c[p]=I}let i=new Uint16Array(o),y=0;for(let x=0;x<o;x++){if(y=y+g()&65535,y>=n)throw new Error("Invalid Open Decks triangle");i[x]=y}return{vertices:c,indices:i,masked:a}}async function vt(){let e=await fetch("stage.od");if(!e.ok)throw new Error("Stage download failed ("+e.status+")");let t=e.body.pipeThrough(new DecompressionStream("gzip"));return Wt(await new Response(t).arrayBuffer())}var{sin:H,cos:Ge,PI:$t}=Math,V=re,Qt=new V(0,1,0);function ht(){let e=He.map(()=>new K),t=new Float32Array(16*e.length),n=new Ae,o=new ct,a=new V(1,1,1),l=new V,f=new V,r=new V,c=new V,u=new V,g=new V,i=new V,y=new V(0,.73,.12),x=new V;for(let d=0;d<2;d++){let m=d*2-1,E=e[11+d].makeRotationY(-.19*m).setPosition(1.94*m,0,-.23);pt.forEach(([M,R],T)=>{e[13+3*d+T].makeScale(R,R,R).setPosition(0,M,.407).premultiply(E)})}function I(d,m,E){c.subVectors(E,m),u.set(1,c.length(),1),d.compose(m,n.setFromUnitVectors(Qt,c.normalize()),u)}function p(d,m,E){g.subVectors(r,l);let T=Math.max(.031,Math.min(.978,g.length()));g.normalize(),r.copy(l).addScaledVector(g,T);let C=(T*T+.475*.475-.505*.505)/(2*T),v=Math.sqrt(Math.max(0,.475*.475-C*C));i.set(d,-.39-.19*m,-.24+.11*H(E)),i.addScaledVector(g,-i.dot(g)).normalize(),f.copy(l).addScaledVector(g,C).addScaledVector(i,v)}function h(d,m,E,M,R,T,C,v){x.set(.092*H(m*.22),1.245-.064*C+.014*H(m),-.15),o.set(.11+.05*C,.12*H(m*.17),.058*Ge(m*.32));let z=e[1].compose(x,n.setFromEuler(o),a);o.set(.06+.11*H(m)+.2*C-.17*T,.27*H(m*.16),-.12*H(m*.25)),n.setFromEuler(o),v&&n.slerp(v,.9),e[2].compose(y,n,a).premultiply(z);for(let w=0;w<2;w++){let F=w*2-1;e[3+w].makeRotationY(-E).setPosition(F*.712,1.09,.5);let A=w?Math.max(H($t*Math.min(M/1.15,1))**2,.35*R):0;w?r.set(.115+.058*Ge(m*.46)+.63*A,1.25+1.22*A,.27-.117*H(m*.52)-.14*A):r.set(-.69+.084*H(m),1.211+.008*C,.4-.098*Ge(m)),l.set(F*.395,.36,0).applyMatrix4(z),p(F,A,d),e[5+w].makeRotationX(-2.55*A).setPosition(r),I(e[7+w*2],l,f),I(e[8+w*2],f,r)}for(let w=0;w<e.length;w++)e[w].toArray(t,16*w)}return{pose:h,palette:t,bones:e}}var Jt=`layout(location=0)in vec4 pos;
layout(location=1)in vec4 norm;
uniform mat4 joint[${He.length}];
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
`,Zt=`in vec3 world,normal,local;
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
`;function xt(e,t){let n=t("DJ",Jt,Zt),{uniforms:o}=n,a,l;function f(r,c){n.use(),e.uniformMatrix4fv(o.joint,!1,r),e.uniform1f(o.live,c?1:0),e.uniform3fv(o.handL,r,92,3),e.uniform3fv(o.handR,r,108,3),e.drawElements(e.TRIANGLES,c?l:a,e.UNSIGNED_SHORT,0)}return f.upload=r=>{n.use(),a=r.indices.length,l=r.masked,Oe(e,e.ARRAY_BUFFER,r.vertices),je(e,0,4,e.SHORT,16,0),je(e,1,4,e.SHORT,16,8),Oe(e,e.ELEMENT_ARRAY_BUFFER,r.indices)},f}function yt(e,t){let n=t("Shutters",`out vec2 uv;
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
`);return()=>{n.use(),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,33)}}function gt(e){let t=354,n=new Uint8Array(256*256);for(let a=0;a<n.length;a++)t=Math.imul(t,1664525)+1013904223>>>0,n[a]=t>>>24;let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D),o}function bt(e,t,n){let o=t("Accretion",`out vec2 sky;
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
`);return a=>{o.use(),e.uniformMatrix4fv(o.uniforms.inverseVP,!1,a),e.bindTexture(e.TEXTURE_2D,n),e.drawArrays(e.TRIANGLES,0,3)}}var Kt=Uint16Array.from({length:64},(e,t)=>Math.round(2*Math.pow(225,t/63))),wt=`vec2 corner(){return vec2(gl_VertexID&1,gl_VertexID>>1);}
`;function kt(e,t){let n=new Float32Array(64),o=t("Astrolabe",wt+`uniform float bands[64];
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
`);return(a,l,f,r,c,u,g)=>{for(let y=0;y<64;y++)n[y]=l?l[Kt[y]]/255:.3+.21*Math.cos(y*.32+a*6)+f*.39+.065*Math.sin(y*1.9-a*4);o.use(),e.uniform1fv(o.uniforms.bands,n),e.uniform2f(o.uniforms.centre,r,c),e.uniformMatrix4fv(o.uniforms.head,!1,u,32,16),e.uniform3fv(o.uniforms.hand,u,108,3);let i=g<1.15?Math.sin(g*Math.PI/1.15)**6:0;e.uniform1f(o.uniforms.lift,i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i>.001?236:235)}}function Mt(e,t){let n=t("Dust",`uniform float impact;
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
`);return(o,a,l)=>{let f=o<1.8&&l>0;!f&&!a||(n.use(),e.uniform1f(n.uniforms.impact,o),e.drawArrays(e.POINTS,f?0:224,(f?224:0)+(a?1760:0)))}}function zt(e,t){let n=t("Fibre",wt+`out vec2 uv;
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
`);return()=>{n.use(),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,14)}}function Et(e,t){let n=t("Prisms",`uniform float impact;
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
`);return o=>{n.use(),e.uniform1f(n.uniforms.impact,o),e.drawArraysInstanced(e.TRIANGLES,0,24,96)}}var{sin:pe,cos:Ie,exp:Xe,PI:en}=Math,ve=(e,t,n)=>Math.min(n,Math.max(t,e));function tn(e,t){let n={yaw:0,tilt:0,zoom:1},o=0,a=-1/0,l=0,f=0,r=null,c=new Map;function u(){let[i,y]=c.values();return Math.hypot(i.x-y.x,i.y-y.y)}e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),c.set(i.pointerId,i),c.size===2&&(o=u()),r=c.size===1?i:null},e.onpointermove=i=>{let y=c.get(i.pointerId);if(y&&(c.set(i.pointerId,i),r&&Math.hypot(i.x-r.x,i.y-r.y)>8&&(r=null),!(c.size>2))){if(c.size===2){let x=u();o>0&&(n.zoom=ve(n.zoom*o/Math.max(1,x),.54,1.6)),o=x}else n.yaw=ve(n.yaw-(i.x-y.x)*.005,-1.23,1.23),n.tilt=ve(n.tilt+(i.y-y.y)*.004,-.17,.91);t()}};function g(i){c.delete(i.pointerId)&&(c.size===2&&(o=u()),r&&i.type==="pointerup"&&i.pointerType==="touch"&&i.timeStamp-r.timeStamp<300?i.timeStamp-a<320&&Math.hypot(i.x-l,i.y-f)<25?(e.ondblclick(),a=-1/0):(a=i.timeStamp,l=i.x,f=i.y):a=-1/0,r=null)}return e.onlostpointercapture=e.onpointercancel=e.onpointerup=g,e.onwheel=i=>{i.preventDefault(),n.zoom=ve(n.zoom*Xe(i.deltaY*.001),.54,1.6),t()},e.ondblclick=()=>{n.yaw=n.tilt=0,n.zoom=1,t()},n}function Tt(e){let{program:t,ready:n}=lt(e),o=ft(e),a=gt(e),l=xt(e,t),f=yt(e,t),r=bt(e,t,a),c=kt(e,t),u=Mt(e,t),g=zt(e,t),i=Et(e,t);return e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.blendFunc(e.ONE,e.ONE),e.clearColor(.014,.009,.046,1),{block:o,rig:l,walls:f,sky:r,halo:c,dust:u,rays:g,prisms:i,ready:n}}function nn(e,t,n,o,a){let l=e?94e4:225e4,f=e?26e5:4e6,r=t*n,c=Math.min(o,e?1.8:2,Math.sqrt(l/r));return Math.min(o,c*a,Math.sqrt(f/r))}async function At(e,t,n=()=>{},o=mt){let a=e.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1});if(!a)throw Error("WebGL 2 unavailable");let l=vt(),f=Tt(a),[r]=await Promise.all([l,f.ready()]);f.rig.upload(r);let{pose:c,palette:u,bones:g}=ht(),i=o(a,t,n),y=tn(e,n),x=new re,I=new re,p=new re(0,1,0),h=new K,d=new K,m=new K,E=[a.DEPTH],M=new K,R=new Float32Array(16),T=1,C=1,v=1;function z(P=C){C=P;let O=Math.max(1,innerWidth),oe=Math.max(1,innerHeight);v=nn(t,O,oe,devicePixelRatio,C);let ae=Math.max(1,Math.round(O*v)),j=Math.max(1,Math.round(oe*v));e.width!==ae&&(e.width=ae),e.height!==j&&(e.height=j),a.viewport(0,0,ae,j),T=O/oe;let X=.05*Math.tan((T<.9?52:42)*en/360);m.makePerspective(-X*T,X*T,X,-X,.05,75),n()}z(),window.addEventListener("resize",()=>z());let w=!1;e.addEventListener("webglcontextlost",P=>{P.preventDefault(),w=!0,i.stop()}),e.addEventListener("webglcontextrestored",async()=>{f=Tt(a),await f.ready(),f.rig.upload(r),w=!1,z()});let F=0,A=0,W=9,ue=0,tt="",J=0,nt=0,ot=0;function qe({dt:P,mode:O,bass:oe,treble:ae,energy:j,hit:X,fx:Z,drift:ie,reduce:Fe,bins:at,covered:Ft}){if(w)return;Fe&&(Z=0,P=0,X=0,ie=0,j=oe=ae=0,at=null),O==="tear"&&tt!==O&&!Fe&&(W=0),tt=O,W+=P,J+=P;let it=O==="tear"||O==="space",Ue=X*Z,Ve=Xe(-W*5)*Z;if(F+=P*(3.9+j*7+X*11),nt+=P*(3.49+j*1.2),ot+=P*(.42+.74*j+1.9*Ue),A=ve(A+P*(it?1.45:-.8),0,1),ue+=((O==="build"?1:0)-ue)*(1-Xe(-P*(it?9:1.7))),Ft)return;let Ut=i.update(Fe,P);c(J,F,nt,W,ue,A,X,Ut);let rt=y.yaw+ie*(.16+.14*A)*pe(J*(.57+.02*A)),Ne=.246+y.tilt+ie*.09*Ie(J*1.03),Be=((T<.9?Math.max(3.35,1.56/T+1.19):4.23)*(1-.32*ue*ie)-.09*Ue+.23*Ve)*y.zoom;x.set(0,1.365+.46*ue*ie+.055*A,.195),I.set(Be*pe(rt)*Ie(Ne),Be*pe(Ne),Be*Ie(rt)*Ie(Ne)).add(x);let Vt=ie*(.029+.041*A)*pe(J*1.25)+.032*Ve;h.lookAt(I,x,p).setPosition(I).multiply(d.makeRotationZ(Vt)),M.multiplyMatrices(m,h.invert());let{block:st,rig:Nt,walls:Bt,sky:Ot,halo:jt,dust:Ht,rays:Gt,prisms:Xt}=f,L=st.data;M.toArray(L),I.toArray(L,16),L[19]=J,L[20]=A,L[21]=Ue,L[22]=j,L[23]=Z,L[24]=oe,L[25]=ae,L[26]=Ve,L[27]=ot,L[28]=e.width,L[29]=e.height,L[30]=v,st.update(),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.enable(a.CULL_FACE),Nt(u,i.visible),a.disable(a.CULL_FACE),W<1.39&&Z>0&&Xt(W),A<1&&Bt(),A>0&&(M.invert().toArray(R),Ot(R)),i.draw(u),a.depthMask(!1),a.enable(a.BLEND),jt(J,at,j,g[2].elements[12]*.52,2.04+.026*pe(F*.4),u,W),Z>0&&Gt(),Ht(W,A>0,Z),a.disable(a.BLEND),a.depthMask(!0),a.invalidateFramebuffer(a.FRAMEBUFFER,E)}return qe.resize=z,qe.camera=i,qe}var s=e=>document.getElementById(e),de=document.querySelector("canvas"),U=e=>s("status").textContent=e,B=Array.from(document.querySelectorAll("[role=tab]"));function ke(e){for(let t of B){let n=t===e;t.tabIndex=n?0:-1,t.setAttribute("aria-selected",String(n)),s(t.getAttribute("aria-controls")).hidden=!n}s("menu").scrollTop=0,q()}B.forEach((e,t)=>{e.onclick=()=>ke(e),e.onkeydown=n=>{let o={ArrowLeft:(t+B.length-1)%B.length,ArrowRight:(t+1)%B.length,Home:0,End:B.length-1}[n.key];o!==void 0&&(n.preventDefault(),ke(B[o]),B[o].focus())}});function G(e){s("menu").hidden=!e,s("toggle").setAttribute("aria-expanded",e),e&&(s("menu").scrollTop=0),e||s("toggle").focus({preventScroll:!0}),q()}s("toggle").onclick=()=>G(s("menu").hidden);de.onclick=()=>{s("menu").hidden||G(!1)};window.onkeydown=e=>{e.key==="Escape"&&G(!1)};s("full").hidden=!document.fullscreenEnabled;s("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),G(!1)}catch{ke(B[0]),U("Fullscreen is unavailable in this browser.")}};var N,_,Me,se,Ct,Rt,te,b,Re,he,ye,Te="idle",Se="",D=0,S=0,ce=0,xe=.16,ze=0,De=0,Ee=0,We=0,$e=0,It=0,le=0,ee=0,Q="room",St=0,Ce=-1;function Ke(){if(!N){N=new AudioContext,_=N.createAnalyser(),_.fftSize=2048,_.smoothingTimeConstant=.57,_.minDecibels=-92,_.maxDecibels=-16,Me=new Uint8Array(_.frequencyBinCount),se=new Float32Array(_.fftSize);let e=(n,o)=>{let a=Math.max(1,Math.floor(n*_.fftSize/N.sampleRate)),l=Math.min(_.frequencyBinCount,Math.ceil(o*_.fftSize/N.sampleRate)),f=1/(255*Math.max(1,l-a));return()=>{let r=0;for(let c=a;c<l;c++)r+=Me[c];return r*f}};Ct=e(32,160),Rt=e(3200,1e4),he=N.createGain();let t=s("vol");he.gain.value=t.valueAsNumber*.01,he.connect(N.destination),t.oninput=()=>he.gain.setTargetAtTime(t.valueAsNumber*.01,N.currentTime,.02)}N.resume()}function ne(e="Silent preview"){D++,te?.disconnect(),te=null,b&&(b.pause(),b.removeAttribute("src"),b.load(),b=null),Re?.getTracks().forEach(t=>t.stop()),Re=null,ye&&URL.revokeObjectURL(ye),ye=null,Te="idle",Se="",s("pause").disabled=s("vol").disabled=!1,s("pause").textContent="Pause",s("seek").hidden=!0,ge=!1,$("room"),xe=.16,ee=le=ce=S=We=$e=Ee=ze=De=0,Me?.fill(0),U(e)}s("stop").onclick=()=>ne();function _t(e){ne(e),ke(B[0]),G(!0)}async function et(e,t,n){Ke(),ne();let o=D;Te=e,Se=t,U("Connecting\u2026"),e==="file"&&(ye=URL.createObjectURL(n),n=ye),b=new Audio,b.crossOrigin="anonymous",b.loop=e==="demo",te=N.createMediaElementSource(b),te.connect(_),te.connect(he);let a=()=>{D===o&&_t("Could not play "+t+". Try another source or check the connection.")};b.onerror=a,b.onended=()=>{D===o&&ne("Finished \u2022 "+t)},b.onwaiting=()=>{D===o&&U("Buffering \u2022 "+t)},b.onplaying=()=>{D===o&&(s("pause").textContent="Pause",U(t),q())},b.onpause=()=>{D!==o||!b.paused||(s("pause").textContent="Resume",U("Paused \u2022 "+t),q())},b.ontimeupdate=()=>{D===o&&e!=="radio"&&Number.isFinite(b.duration)&&b.duration>0&&(s("seek").hidden=!1,s("seek").value=1e3*b.currentTime/b.duration)},b.src=n;try{await b.play(),D===o&&($("room"),G(!1))}catch{a()}}s("seek").oninput=()=>{b&&isFinite(b.duration)&&(b.currentTime=b.duration*s("seek").value/1e3)};s("pause").onclick=async()=>{if(q(),!b){ge?(ge=!1,s("pause").textContent="Pause"):(ge=!0,s("pause").textContent="Resume");return}if(b.paused){let e=D;try{Ke(),await b.play()}catch{e===D&&_t("Could not resume playback.")}}else b.pause()};s("demo").onclick=()=>et("demo","Bass Breach \u2022 160 BPM","demo.mp3");s("radio").onclick=()=>et("radio","n10.as \u2022 Live","https://n10as.radiocult.fm/stream");s("pick").onclick=()=>s("file").click();s("file").onchange=e=>{let t=e.target.files[0];t&&et("file",t.name,t),e.target.value=""};s("yt").onsubmit=e=>{e.preventDefault();let t=s("url").value.trim();if(!t)return;let n="https://www.youtube.com/results?search_query="+encodeURIComponent(t);try{let o=new URL(/^https?:/.test(t)?t:"https://"+t);if(/(^|\.)(youtube\.com|youtu\.be)$/.test(o.hostname))o.protocol="https:",n=o.href;else if(t.includes("://"))return U("Enter a YouTube link or a search term.")}catch{}ne("Select your YouTube tab with audio enabled."),window.open(n,"_blank","noopener,noreferrer")};s("share").onclick=async()=>{if(!navigator.mediaDevices?.getDisplayMedia)return U("Tab audio requires desktop Chrome or Edge on HTTPS or localhost.");Ke();let e=D;try{let t=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"browser",frameRate:1},audio:{suppressLocalAudioPlayback:!1},selfBrowserSurface:"exclude",systemAudio:"exclude"}),n=t.getAudioTracks()[0],o=t.getVideoTracks()[0];if(!n||o?.getSettings().displaySurface!=="browser"||e!==D){t.getTracks().forEach(a=>a.stop()),e===D&&U("Choose a browser tab and enable Share tab audio.");return}ne(),Re=t,Te="tab",Se="Connected \u2022 Tab audio",te=N.createMediaStreamSource(new MediaStream([n])),te.connect(_);for(let a of t.getTracks())a.onended=()=>{Re===t&&ne("Tab disconnected")};s("pause").disabled=s("vol").disabled=!0,U(Se),$("room"),G(!1)}catch{U("Tab connection cancelled or unavailable. Try a local file instead.")}};function on(e,t){let n=0,o=0,a=0;if(Te==="idle"){let u=e%17;n=u<6?.014+.005*Math.sin(e*2):u<9?.065:u<15?.31+.08*Math.sin(e*2):.011,o=(u>9&&u<15?.68:.28)+.2*Math.cos(e*13),a=.15}else if(_){_.getByteFrequencyData(Me),_.getFloatTimeDomainData(se);for(let u=0;u<se.length;u++)n+=se[u]*se[u];n=Math.sqrt(n/se.length),o=Ct(),a=Rt()}xe=Math.max(.085,n,xe*Math.exp(-t*.13));let l=s("gain").value/100,f=Math.min(1,l*(.52*n/xe+.24*o+.16*a+.37*n));S+=(f-S)*(1-Math.exp(-t*(f>S?17:5))),ce+=(S-ce)*(1-Math.exp(-t*.8)),ze=o,De=a,Ee*=Math.exp(-t*8),(o-We>.075||n-$e>.085*xe&&S>.29)&&e-It>.22&&(Ee=Math.min(1,o*l),It=e),We=o,$e=n,!s("menu").hidden&&!s("sound").hidden&&(s("bars").style.transform="scaleX("+S+")");let r=e-St;le=S>.55?le+t:Math.max(0,le-2*t),ee=S<.36||S<ce*.64?ee+t:Math.max(0,ee-2*t);let c=S>.65&&S>ce+.18&&ze>.68&&n>.09;Q==="space"?r>1.3&&ee>.58&&$("room"):Q==="tear"?r>.95&&$("space"):r>.22&&(c||le>1.8)?$("tear"):Q==="room"&&r>1.1&&S>.38&&S>ce+.04?$("build"):Q==="build"&&(ee>.55||r>4.2)&&$("room")}var ge=!1,Qe=0;function $(e){Q=e,St=Qe,le=ee=0,q()}s("reduce").checked=matchMedia("(prefers-reduced-motion: reduce)").matches;var Lt=matchMedia("(pointer: coarse)").matches||navigator.userAgentData?.mobile===!0,an=matchMedia("(max-width:480px)"),be=dt(Lt),_e=ut(),fe=s("perf"),k={dt:0,mode:Q,bass:ze,treble:De,energy:S,hit:Ee,fx:0,drift:0,reduce:!1,bins:null,covered:!1},Dt=s("fx"),Pt=s("drift"),qt=s("reduce"),we,Y=0,Le=!1,Ye=1,Je=!0;function Ze(){we&&!Y&&!document.hidden&&!Le&&(Y=requestAnimationFrame(rn))}function q(){Je=!0,Ze()}function Pe(){Ce=-1,_e.reset(),be.reset()}function rn(e){if(Y=0,document.hidden||Le)return;let t=ge||!!b?.paused,n=qt.checked,o=!t&&!n,a=we.camera.running;if(!be.due(e,!k.covered)){Ze();return}let l=Ce<0?0:Math.min(.085,Math.max(0,(e-Ce)*.001));if(Ce=e,!t&&(o||!s("menu").hidden&&!s("sound").hidden)&&(Qe+=l,on(Qe,l)),Je||o||a){Je=!1,Ye!==be.scale&&(Ye=be.scale,we.resize(Ye)),k.dt=t?0:l,k.mode=Q,k.bass=ze,k.treble=De,k.energy=S,k.hit=Ee,k.fx=Dt.valueAsNumber*.01,k.drift=Pt.valueAsNumber*.01,k.reduce=n;let f=k.covered;if(k.covered=an.matches&&!s("menu").hidden,f!==k.covered&&_e.reset(),k.bins=Te==="idle"?null:Me,we(k),!fe.hidden&&!k.covered){let r=_e.record(e);r&&(fe.textContent=r.fps.toFixed(1)+" fps \xB7 p95 "+r.p95.toFixed(1)+` ms
`+de.width+" \xD7 "+de.height+" \xB7 "+r.slow+"/"+r.count+" over 50 ms")}}(o||a)&&!k.covered||!t&&!s("menu").hidden&&!s("sound").hidden?Ze():(fe.hidden||(fe.textContent=n?"Reduced motion":t?"Paused":"Measuring frames\u2026"),Pe())}document.addEventListener("camera-ready",()=>{!s("menu").hidden&&!s("face").hidden&&G(!1)});document.addEventListener("visibilitychange",()=>{Y&&cancelAnimationFrame(Y),Y=0,Pe(),q()});s("menu").addEventListener("input",q);s("quality").onchange=e=>{be.select(e.target.value),Pe(),q()};s("monitor").onchange=e=>{fe.hidden=!e.target.checked,fe.textContent="Measuring frames\u2026",_e.reset(),q()};(new URLSearchParams(location.search).has("profile")||document.body.dataset.profile)&&s("monitor").click();if(new URLSearchParams(location.search).has("embed")){let e=t=>{s("cover").hidden=!t,s("done").hidden=t};document.body.dataset.embed="1",s("visit").hidden=!1,e(!0),s("cover").onclick=()=>{if(!s("menu").hidden)return G(!1);e(!1),s("done").focus({preventScroll:!0})},s("done").onclick=()=>e(!0),de.addEventListener("wheel",t=>{t.cancelable||t.stopImmediatePropagation()},{passive:!1}),new IntersectionObserver(t=>{Le=!t.at(-1).isIntersecting,Le&&(e(!0),Y&&cancelAnimationFrame(Y),Y=0),Pe(),q()}).observe(de)}At(de,Lt,q).then(e=>{k.fx=Dt.valueAsNumber*.01,k.drift=Pt.valueAsNumber*.01,k.reduce=qt.checked,k.mode=Q,e(k),we=e,s("loading").hidden=!0,q()}).catch(e=>{console.error(e),s("loading").hidden=!0,U("Could not start the 3D stage. Check WebGL 2 and reload in a current browser."),ke(B[0]),G(!0)});
