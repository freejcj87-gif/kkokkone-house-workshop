// Miniature lens: soft depth blur, bloom, contact shading and a gentle film curve.
import * as THREE from 'three';

const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fragmentShader, uniforms, defines) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;' + fragmentShader, uniforms, defines, depthTest: false, depthWrite: false });
const u = v => ({ value: v });
export class Lens {
  constructor(renderer, tier) {
    this.r = renderer; this.tier = tier;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.stage = new THREE.Scene(); this.stage.add(this.quad);
    const half = { type: THREE.HalfFloatType, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: tier > 0 ? 4 : 0 });
    this.main.depthTexture = new THREE.DepthTexture(4, 4); this.main.depthTexture.type = THREE.UnsignedIntType;
    [this.h1, this.h2, this.b1, this.b2] = Array.from({ length: 4 }, () => new THREE.WebGLRenderTarget(4, 4, half));
    [this.a1, this.a2] = Array.from({ length: 2 }, () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
    this.down = pass(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=0;y<2;y++)for(int x=0;x<2;x++)c+=min(texture2D(t,v+(vec2(x,y)-.5)*px*2.).rgb,vec3(9.));gl_FragColor=vec4(c*.25,1.);}`, { t: u(null), px: u(new THREE.Vector2()) });
    this.blur = pass(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.1964;c+=(texture2D(t,v+d*1.41).rgb+texture2D(t,v-d*1.41).rgb)*.2969;c+=(texture2D(t,v+d*3.29).rgb+texture2D(t,v-d*3.29).rgb)*.0945;c+=(texture2D(t,v+d*5.18).rgb+texture2D(t,v-d*5.18).rgb)*.0104;gl_FragColor=vec4(c,1.);}`, { t: u(null), d: u(new THREE.Vector2()) });
    this.bright = pass(`uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.92,1.9,l),1.);}`, { t: u(null) });
    this.ao = pass(`uniform sampler2D z;uniform mat4 ip;uniform vec2 px;uniform float near,far,reach;
      float lin(float d){return near*far/(far-d*(far-near));}
      vec3 at(vec2 q){float d=lin(texture2D(z,q).r);vec4 p=ip*vec4(q*2.-1.,0.,1.);vec3 r=p.xyz/p.w;return r*(d/-r.z);}
      void main(){vec3 p=at(v);if(-p.z>450.){gl_FragColor=vec4(1.);return;}
        vec3 a=at(v+vec2(px.x,0.))-p,b=p-at(v-vec2(px.x,0.)),c=at(v+vec2(0.,px.y))-p,e=p-at(v-vec2(0.,px.y));
        vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(e.z)?c:e;vec3 n=normalize(cross(dx,dy));
        float s=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;float R=reach/-p.z;
        for(int i=0;i<10;i++){float f=(float(i)+.5)/10.;float g=s+float(i)*2.39996;vec2 q=v+vec2(cos(g),sin(g)*px.y/px.x)*R*sqrt(f)*.5;vec3 w=at(q)-p;float l=length(w);o+=max(0.,dot(w,n)-.02*-p.z*.05-.015)/(l*l+.02)*smoothstep(1.7,.2,l);}
        gl_FragColor=vec4(vec3(clamp(1.-o*.30,0.,1.)),1.);}`, { z: u(null), ip: u(new THREE.Matrix4()), px: u(new THREE.Vector2()), near: u(1), far: u(1), reach: u(1) });
    this.aoBlur = pass(`uniform sampler2D t,z;uniform vec2 px;uniform float near,far;float lin(float d){return near*far/(far-d*(far-near));}void main(){float d=lin(texture2D(z,v).r),s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=v+(vec2(x,y)+.5)*px;float k=exp(-abs(lin(texture2D(z,q).r)-d)*5./(1.+d*.06));s+=texture2D(t,q).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,.001)),1.);}`, { t: u(null), z: u(null), px: u(new THREE.Vector2()), near: u(1), far: u(1) });
    this.final = pass(`uniform sampler2D t,soft,bloom,ao,z;uniform float near,far,focus,range,tilt,fade,time,aoOn,night,dim;uniform vec2 px;
      float lin(float d){return near*far/(far-d*(far-near));}
      vec3 film(vec3 x){x*=.93;const float a=2.35,b=.055,c=2.24,d=.62,e=.145;return clamp((x*(a*x+b))/(x*(c*x+d)+e),0.,1.);}
      void main(){float d=lin(texture2D(z,v).r);vec3 c=texture2D(t,v).rgb;
        float A=aoOn>.5?mix(1.,texture2D(ao,v).r,smoothstep(max(150.,focus*1.6),max(60.,focus*.7),d)):1.;c*=mix(vec3(.50,.42,.44),vec3(1.),A);
        float k=smoothstep(.0,1.,(abs(d-focus)-range*.38)/range);k=max(k,smoothstep(.20,.52,abs(v.y-.47))*tilt);
        vec3 s=texture2D(soft,v).rgb*mix(1.,.5+.5*A,.5);c=mix(c,s,clamp(k,0.,1.)*fade);
        c+=texture2D(bloom,v).rgb*mix(.26,.62,night);
        c=film(c);float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.30);c=max(mix(vec3(l),c,1.20),vec3(0.));c=mix(c,c*vec3(1.03,1.,.955)+vec3(.0,.004,.014),.75);
        c*=1.-.27*smoothstep(.36,.86,length((v-.5)*vec2(1.05,1.)));c*=dim;
        c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
      { t: u(null), soft: u(null), bloom: u(null), ao: u(null), z: u(null), near: u(1), far: u(1), focus: u(50), range: u(40), tilt: u(1), fade: u(1), time: u(0), aoOn: u(1), night: u(0), dim: u(1), px: u(new THREE.Vector2()) });
  }
  size(w, h) {
    const t = (a, k) => a.setSize(Math.max(2, Math.round(w / k)), Math.max(2, Math.round(h / k)));
    this.w = w; this.h = h; t(this.main, 1); t(this.h1, 2); t(this.h2, 2); t(this.b1, 6); t(this.b2, 6); t(this.a1, 2); t(this.a2, 2);
  }
  draw(mat, to) { this.quad.material = mat; this.r.setRenderTarget(to); this.r.render(this.stage, this.cam); }
  soften(a, b, reach) { const [w, h] = [a.width, a.height]; this.blur.uniforms.t.value = a.texture; this.blur.uniforms.d.value.set(reach / w, 0); this.draw(this.blur, b); this.blur.uniforms.t.value = b.texture; this.blur.uniforms.d.value.set(0, reach / h); this.draw(this.blur, a); }
  render(scene, camera, o) {
    const { r, main: m } = this; r.setRenderTarget(m); r.clear(); r.render(scene, camera);
    const depth = m.depthTexture, near = camera.near, far = camera.far;
    if (this.tier > 0) {
      const a = this.ao.uniforms; a.z.value = depth; a.ip.value.copy(camera.projectionMatrixInverse); a.px.value.set(1 / this.a1.width, 1 / this.a1.height); a.near.value = near; a.far.value = far; a.reach.value = 1.5 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect; this.draw(this.ao, this.a1);
      const b = this.aoBlur.uniforms; b.t.value = this.a1.texture; b.z.value = depth; b.px.value.copy(a.px.value); b.near.value = near; b.far.value = far; this.draw(this.aoBlur, this.a2);
    }
    this.down.uniforms.t.value = m.texture; this.down.uniforms.px.value.set(1 / this.w, 1 / this.h); this.draw(this.down, this.h1);
    this.bright.uniforms.t.value = this.h1.texture; this.draw(this.bright, this.b1);
    this.soften(this.h1, this.h2, 1.0); if (this.tier > 0) this.soften(this.h1, this.h2, 1.9);
    this.soften(this.b1, this.b2, 1.1); this.soften(this.b1, this.b2, 2.4);
    const f = this.final.uniforms; f.t.value = m.texture; f.soft.value = this.h1.texture; f.bloom.value = this.b1.texture; f.ao.value = this.a2.texture; f.z.value = depth; f.near.value = near; f.far.value = far; f.aoOn.value = this.tier > 0 ? 1 : 0;
    for (const k of ['focus', 'range', 'tilt', 'fade', 'time', 'night', 'dim']) if (o[k] !== undefined) f[k].value = o[k];
    this.draw(this.final, null);
  }
  dispose() { for (const k of ['main', 'h1', 'h2', 'b1', 'b2', 'a1', 'a2']) this[k].dispose(); for (const k of ['down', 'blur', 'bright', 'ao', 'aoBlur', 'final']) this[k].dispose(); this.main.depthTexture.dispose(); }
}
