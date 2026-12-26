import{a as S,b as y,c as D}from"./chunk-4NGPQSMD.js";var L=`layout(location=0)in vec3 position;
layout(location=1)in vec2 uv;
uniform mat4 head;
uniform int mode;
uniform sampler2D frame;
uniform vec2 crop;
uniform vec2 pupil;
out vec3 pigment;
out vec2 xy;
out vec2 tex;
void main(){
xy=position.xy;
tex=.5+crop*(uv-.5);
pigment=vec3(0.);
if(mode==1)pigment=textureLod(frame,uv,0.).rgb;
gl_Position=vp*head*vec4(position,1.);
if(mode==5){
vec4 side=vp*head*vec4(position+vec3(pupil.x,0.,0.),1.);
gl_PointSize=max(1.,length((side.xy/side.w-gl_Position.xy/gl_Position.w)*screen.xy));
gl_Position.z-=.0001*gl_Position.w;
}else gl_PointSize=1.;
}
`,w=`in vec3 pigment;
in vec2 xy;
in vec2 tex;
uniform sampler2D frame;
uniform int mode;
uniform float amount;
uniform vec2 pupil;
void main(){
if(mode==0){
color=vec4(texture(frame,tex).rgb,1.);
}else if(mode==1){
vec2 brush=vec2(xy.x+.38*xy.y,xy.y-.38*xy.x);
float streak=grain(floor(brush*vec2(30.,150.)));
float light=dot(pigment,vec3(.299,.587,.114));
float value=sat((light-.5)*1.3+.46+.033*streak+.023*grain(gl_FragCoord.xy));
float band=floor(value*5.+.5)/5.;
vec3 paint=mix(vec3(.095,.045,.19),vec3(1.,.95,.84),band)+(pigment-light)*1.38*(.4+.6*band);
float rim=smoothstep(.12,.245,abs(xy.x));
vec3 bounce=mix(pink,ice,step(0.,xy.x));
paint=mix(paint,bounce,.53*rim);
paint+=.035*streak+.014*grain(xy*850.);
color=vec4(paint,amount);
}else if(mode==5){
vec2 d=gl_PointCoord*2.-1.;
d.y/=pupil.y;
if(dot(d,d)>1.)discard;
color=vec4(acid+.12,1.);
}else{
color=vec4(mode==2?ice:mode==3?acid:pink,amount);
}
}
`;function G(){let e=[],f=[];for(let a=0;a<=14;a++)for(let n=0;n<48;n++){let o=n*Math.PI*2/48,s=a/14*Math.cos(o),d=a/14*Math.sin(o);if(e.push(.245*s,.022+.288*d,.239+.173*Math.sqrt(1-.85*(s*s+d*d)),.5-.5*s,.5-.5*d),a>0){let m=a*48+n,u=a*48+(n+1)%48;f.push(m-48,m,u,u,u-48,m-48)}}return{vertices:new Float32Array(e),triangles:new Uint16Array(f)}}async function O(e,f){let{program:b,ready:a}=S(e),n=b("Visor",L,w),o=n.uniforms,s=f?null:G(),d=y(e,e.ARRAY_BUFFER,f?478*20:s.vertices,e.DYNAMIC_DRAW);D(e,0,3,e.FLOAT,20,0),D(e,1,2,e.FLOAT,20,12);let m=y(e,e.ELEMENT_ARRAY_BUFFER,f?0:s.triangles),u=e.createTexture();e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let x,E,N=1,U=1,A=!1;function M(){e.deleteTexture(u),e.deleteBuffer(d),e.deleteBuffer(m),n.dispose()}try{await a()}catch(t){throw M(),t}function B({triangles:t,wire:i,contour:c,lips:r}){let v=[t,i,c,r],R=new Uint16Array(v.reduce((T,h)=>T+h.length,0)),_=0;x=v.map(T=>{let h=_*2;return R.set(T,_),_+=T.length,{offset:h,count:T.length}}),n.use(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,m),e.bufferData(e.ELEMENT_ARRAY_BUFFER,R,e.STATIC_DRAW)}function F(t,i){if(t){e.bindTexture(e.TEXTURE_2D,u);let c=t.videoWidth||t.width,r=t.videoHeight||t.height;c!==N||r!==U?(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),N=c,U=r):e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,t),A=!0}else A=!1;i&&(E=i,e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferSubData(e.ARRAY_BUFFER,0,i))}function p(t,i){i<.001||(e.uniform1f(o.amount,i),e.uniform1i(o.mode,t+1),e.drawElements(t===0?e.TRIANGLES:e.LINES,x[t].count,e.UNSIGNED_SHORT,x[t].offset))}function P(t,i,c,r,v){let R=Math.abs(E[i*5+1]-E[c*5+1]);if(R<.004)return;let _=.19*Math.hypot(E[r*5]-E[v*5],E[r*5+1]-E[v*5+1]);e.uniform2f(o.pupil,_,Math.min(1,R*.43/Math.max(.001,_))),e.drawArrays(e.POINTS,t,1)}function I(t,i,c){if(n.use(),e.bindTexture(e.TEXTURE_2D,u),e.uniformMatrix4fv(o.head,!1,t,32,16),!f){let r=c/.85;e.uniform2f(o.crop,.8*Math.min(1,1/r),.8*Math.min(1,r)),e.uniform1i(o.mode,0),e.drawElements(e.TRIANGLES,s.triangles.length,e.UNSIGNED_SHORT,0);return}e.enable(e.BLEND),e.depthMask(!1),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),A&&p(0,i),e.blendFunc(e.SRC_ALPHA,e.ONE),p(1,.48*(1-i)**3),p(2,1),p(3,1),e.uniform1i(o.mode,5),P(468,159,145,33,133),P(473,386,374,362,263),e.blendFunc(e.ONE,e.ONE),e.disable(e.BLEND),e.depthMask(!0)}return{topology:B,update:F,draw:I,close:M}}export{O as makePaint};
