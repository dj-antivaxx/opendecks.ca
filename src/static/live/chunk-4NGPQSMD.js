var b=`#version 300 es
precision highp float;
precision highp int;
layout(std140)uniform Frame{
mat4 vp;
vec4 eyeTime;
vec4 show;
vec4 audio;
vec4 screen;
};
#define eye eyeTime.xyz
#define time eyeTime.w
#define opening show.x
#define bump show.y
#define energy show.z
#define fx show.w
#define bass audio.x
#define treble audio.y
#define shock audio.z
#define spin audio.w
const float PI=3.141592654;
const float TAU=6.283185307;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
const vec3 pink=vec3(1.,.094,.43);
const vec3 ice=vec3(.07,.76,1.);
const vec3 acid=vec3(.84,1.,.23);
const vec3 iris=vec3(.48,.27,1.);
`,v=`out vec4 color;
float line(float d,float width,float px){
return sat((width+.5*px-abs(d))/px)*min(1.,2.*width/px);
}
float flare(float x){return 1./(1.+x*x);}
float grain(vec2 p){
return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))))-.5;
}
`;function y(e){let t=[],o=e.getExtension("KHR_parallel_shader_compile");function s(n,h,x){let r=e.createProgram(),m=[e.VERTEX_SHADER,e.FRAGMENT_SHADER].map((u,a)=>{let i=e.createShader(u);return e.shaderSource(i,b+(a?v+x:h)),e.compileShader(i),e.attachShader(r,i),i});e.linkProgram(r);let d=e.createVertexArray();e.bindVertexArray(d);let p=Object.create(null);return t.push(()=>{if(!e.getProgramParameter(r,e.LINK_STATUS)){let a=m.map(i=>e.getShaderInfoLog(i)).join(`
`);throw Error(n+" shader: "+e.getProgramInfoLog(r)+`
`+a)}for(let a of m)e.deleteShader(a);let u=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let a=0;a<u;a++){let i=e.getActiveUniform(r,a).name;p[i.replace("[0]","")]=e.getUniformLocation(r,i)}}),c.push(r),{uniforms:p,dispose(){e.deleteVertexArray(d),e.deleteProgram(r)},use(){e.useProgram(r),e.bindVertexArray(d)}}}let c=[];async function f(){if(o&&!document.hidden)for(;!e.isContextLost()&&c.some(n=>!e.getProgramParameter(n,o.COMPLETION_STATUS_KHR));)await new Promise(n=>setTimeout(n,8));for(let n of t)n()}return{program:s,ready:f}}function A(e,t,o,s=e.STATIC_DRAW){let c=e.createBuffer();return e.bindBuffer(t,c),e.bufferData(t,o,s),c}function R(e,t,o,s,c=0,f=0,n=!1){e.enableVertexAttribArray(t),e.vertexAttribPointer(t,o,s,n,c,f)}function w(e){let t=new Float32Array(32),o=A(e,e.UNIFORM_BUFFER,t.byteLength,e.DYNAMIC_DRAW);return e.bindBufferBase(e.UNIFORM_BUFFER,0,o),{data:t,update(){e.bindBuffer(e.UNIFORM_BUFFER,o),e.bufferSubData(e.UNIFORM_BUFFER,0,t)}}}export{y as a,A as b,R as c,w as d};
