var b=t=>document.querySelector(t),te=t=>[...document.querySelectorAll(t)],T=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),O=(t,o,n)=>t+(o-t)*n,D=(t,o,n)=>T((t-o)/(n-o)),Y=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=matchMedia("(prefers-reduced-motion: reduce)").matches,oe=`precision highp float;
uniform vec2 R; uniform vec4 B; uniform float T,V,O; uniform vec3 C; uniform vec2 M; uniform vec2 S;
mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// высота ткани: крупные заломы, поверх них мелкие складки
float h(vec2 p){
  p*=S.x; vec2 q=p+vec2(.17*sin(p.y*2.1+T*.35+S.y),.13*sin(p.x*1.6-T*.28+S.y*2.));
  float a=sin((r(.42)*q).x*5.2+1.7*sin(q.y*1.35+T*.22)+S.y);
  float b=sin((r(-.25)*q).x*9.4+1.3*sin(q.y*2.6-T*.3)+a*1.1);
  float c=sin((r(.9)*q).x*17.+b*1.4+T*.2);
  float f=.56*pow(.5+.5*a,1.5)+.32*pow(.5+.5*b,1.7)+.075*c;
  return f*(.8+V*.35);
}
float hm(vec2 p,vec2 m){vec2 d=p-m;return h(p)-.34*exp(-dot(d,d)*26.);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R.y; float asp=R.x/R.y;
  vec2 p=f-B.xy; vec2 wh=B.zw-B.xy;
  float w=.018*sin(f.x*7.+T*.7+S.y)+.026*sin(f.x*3.1-T*.5)+V*.05*sin(f.x*4.4+T);
  float wx=.012*sin(p.y*9.+T*.6)+.014*sin(p.y*4.-T*.4);
  float dt=p.y+w, db=wh.y-p.y+w*.8, dl=p.x+wx, dr=wh.x-p.x+wx;
  float d=min(min(dt,db),min(dl,dr)); float px=1.5/R.y;
  float a=smoothstep(-px,px,d);
  float sh=d<0.?.30*pow(clamp(1.+d/.075,0.,1.),2.):0.;
  if(a<.001){gl_FragColor=vec4(.05,.05,.12,1.)*sh*O; gl_FragColor.rgb*=1.; gl_FragColor.a=sh*O; gl_FragColor.rgb=vec3(.05,.05,.12)*sh*O; return;}
  vec2 m=M-B.xy; float e=.004; float z=hm(p,m);
  vec3 n=normalize(vec3((z-hm(p+vec2(e,0),m))/e*.16,(z-hm(p+vec2(0,e),m))/e*.16,1.));
  vec3 l=normalize(vec3(-.5,-.62,.62)), v=vec3(0,0,1), H=normalize(l+v);
  float df=clamp(dot(n,l)*.75+.32,0.,1.);
  float sp=pow(clamp(dot(n,H),0.,1.),26.), sheen=pow(1.-n.z,1.6);
  vec3 dark=C*C*.32, lite=mix(C,vec3(1),.42);
  vec3 col=mix(dark,C*1.12,smoothstep(.05,.8,df)); col=mix(col,lite,smoothstep(.62,1.,df)*.55);
  col+=mix(C,vec3(1.),.65)*sp*.42; col+=C*sheen*.28; col*=.78+.30*smoothstep(0.,.75,z);
  float hem=smoothstep(.0,.004,d)*(1.-smoothstep(.013,.017,d)); col=mix(col,lite,hem*.32);
  col*=.86+.14*smoothstep(0.,.03,d);
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;
  gl_FragColor=vec4(col,1.)*O*a+vec4(vec3(.05,.05,.12)*sh,sh)*(1.-a)*O;
}`,m=b("#silk"),e=m.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),ne=te(".scene"),ie=b(".stage"),K=b(".veil"),u=b(".pull"),r=null;if(e){let t=(n,l)=>{let a=e.createShader(n);return e.shaderSource(a,l),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(a)),a},o=e.createProgram();if(e.attachShader(o,t(e.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}")),e.attachShader(o,t(e.FRAGMENT_SHADER,oe)),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)){e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(o,0,"p"),e.vertexAttribPointer(e.getAttribLocation(o,"p"),2,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),r={};for(let n of"RBTVOCMS")r[n]=e.getUniformLocation(o,n)}}r||(u.hidden=!0);var z,c,q=1,U=()=>{z=m.clientWidth,c=m.clientHeight;let t=Math.min(devicePixelRatio||1,innerWidth<861?1.5:1.25)*q;m.width=z*t,m.height=c*t,r&&e.viewport(0,0,m.width,m.height)};addEventListener("resize",U);U();var i={x:-9,y:-9,tx:-9,ty:-9};addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(i.tx=t.clientX/c,i.ty=t.clientY/c,i.x<-5&&(i.x=i.tx,i.y=i.ty))},{passive:!0});function H(t,o,n,l,a,E,F,A,s=1){l<-.1||o>1.1||s<=0||(e.uniform4f(r.B,t,o,n,l),e.uniform3f(r.C,...a),e.uniform1f(r.V,E),e.uniform2f(r.S,F,A),e.uniform1f(r.O,s),e.drawArrays(e.TRIANGLES,0,3))}var re=[.8,.045,.15],ae=[.1,.17,.86],ce=[.98,.42,.05],h=0,d=0,p=0,v=0,g=null,R=!1,S=0;u.addEventListener("pointerdown",t=>{g={x:t.clientX-h,y:t.clientY-d},S=0,u.setPointerCapture(t.pointerId)});u.addEventListener("pointermove",t=>{if(!g)return;let o=t.clientX-g.x,n=t.clientY-g.y;p=o-h,v=n-d,h=o,d=n,S=Math.max(S,Math.hypot(h,d)),S>K.offsetHeight*.42&&J()});var j=()=>{R||(g=null)};u.addEventListener("pointerup",j);u.addEventListener("pointercancel",j);u.addEventListener("click",()=>{S<8&&(p=14,v=-10,J())});function J(){if(R)return;R=!0,g=null;let t=document.activeElement===u;if(Math.hypot(p,v)<12){let o=12/(Math.hypot(p,v)||1);p=(p||1)*o,v*=o}u.hidden=!0,t&&b(".num").focus({preventScroll:!0})}var f=0,X=0,G=0,C=0,w=0,$=-1,P=!1;function Q(t){requestAnimationFrame(Q);let o=t-X,n=Math.min(.05,o/1e3||0);X=t,W||(G+=n);let l=ie.getBoundingClientRect(),a=T(-l.top/(l.height-innerHeight)),E=f;f=W?a:f+(a-f)*(1-Math.exp(-n*8)),Math.abs(a-f)<1e-4&&(f=a),C=O(C,T(Math.abs(f-E)/(n||1)*3),.08);let F=Y(D(f,.05,.42)),A=Y(D(f,.5,.87)),s=2.1,M=O(.86,-s-.15,F),_=O(1.12,-s-.15,A),Z=M+s/2<.5,ee=_+s/2<.5,L=ee?2:Z?1:0;if(L!==$&&($=L,ne.forEach((y,B)=>{y.classList.toggle("on",B===L)})),!r)return;let x=K.getBoundingClientRect(),I=x.top<innerHeight+200&&x.bottom>-innerHeight&&!(R&&Math.abs(h)+Math.abs(d)>4e3),k=l.bottom>-innerHeight*.2;if(!k&&!I){P||(e.clear(e.COLOR_BUFFER_BIT),P=!0);return}P=!1,o>30&&o<200?++w>25&&q>.5&&(q*=.75,w=0,U()):w=Math.max(0,w-.5),i.x+=(i.tx-i.x)*.12,i.y+=(i.ty-i.y)*.12,e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.uniform2f(r.R,m.width,m.height),e.uniform1f(r.T,G),e.uniform2f(r.M,i.x,i.y);let V=z/c,N=Math.min(0,l.bottom-innerHeight)/c;if(k&&(H(-.3,M,V+.3,M+s,re,C,1.45,0),A>0&&H(-.3,_+N,V+.3,_+s+N,ae,C,1.45,2.4)),I){R?(h+=p,d+=v,v+=1.5,p*=1.012):g||(h*=.86,d*=.86);let y=14,B=T(Math.hypot(p,v)/40)*(g||R?1:0);H((x.left-y+h)/c,(x.top-y+d)/c,(x.right+y+h)/c,(x.bottom+y+d)/c,ce,B,1.75,5.1)}}requestAnimationFrame(Q);
