/* kkokko island. Includes three.js r180 (c) 2010-2025 three.js authors, MIT License. */
(()=>{var hf=0,vh=1,uf=2;var yh=1,Ka=2,yn=3,on=0,ei=1,ti=2,Vn=0,Ms=1,_h=2,bh=3,Mh=4,ja=5,ns=100,ff=101,df=102,pf=103,mf=104,gf=200,Qa=201,xf=202,vf=203,Sa=204,fr=205,yf=206,_f=207,bf=208,Mf=209,wf=210,Sf=211,Ef=212,Tf=213,Af=214,tl=0,el=1,il=2,ws=3,nl=4,sl=5,rl=6,ol=7,wh=0,Rf=1,Cf=2,ln=0,If=1,Pf=2,Lf=3,Df=4,Uf=5,Nf=6,Ff=7,nh="attached",al="detached",Sh=300,Fs=301,ks=302,ll=303,cl=304,Lo=306,dr=1e3,xn=1001,Ea=1002,Ai=1003,kf=1004;var Do=1005;var xi=1006,hl=1007;var Ki=1008;var _i=1009,Eh=1010,Th=1011,Tr=1012,ul=1013,_n=1014,ji=1015,Vi=1016,fl=1017,dl=1018,Ar=1020,Ah=35902,Rh=35899,Ch=1021,Ih=1022,Ze=1023,pr=1026,Rr=1027,Cr=1028,pl=1029,Ph=1030,ml=1031;var gl=1033,Uo=33776,No=33777,Fo=33778,ko=33779,xl=35840,vl=35841,yl=35842,_l=35843,bl=36196,Ml=37492,wl=37496,Sl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Fl=37820,kl=37821,zl=36492,Ol=36494,Bl=36495,Hl=36283,Vl=36284,Gl=36285,Wl=36286;var jr=2300,Ta=2301,wa=2302,sh=2400,rh=2401,oh=2402;var zf=3200,Xl=3201;var Lh=0,Of=1,Gn="",ki="srgb",Ss="srgb-linear",Qr="linear",Me="srgb";var _s=7680;var ah=519,Bf=512,Hf=513,Vf=514,Dh=515,Gf=516,Wf=517,Xf=518,qf=519,Aa=35044,ql=35048;var Uh="300 es",rn=2e3,to=2001;var Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,eo=180/Math.PI;function vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function wp(s,t){return(s%t+t)%t}function Rc(s,t,e){return(1-e)*s+e*t}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ct=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),E=Math.atan2(w,p*y);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new L,Au=new Ri,Kt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],y=n[1],_=n[4],v=n[7],w=n[2],E=n[5],A=n[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*_+l*E,r[6]=o*p+a*v+l*A,r[1]=c*x+h*y+u*w,r[4]=c*m+h*_+u*E,r[7]=c*p+h*v+u*A,r[2]=f*x+d*y+g*w,r[5]=f*m+d*_+g*E,r[8]=f*p+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Kt;function Nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yf(){let s=io("canvas");return s.style.display="block",s}var Ru={};function mr(s){s in Ru||(Ru[s]=!0,console.warn(s))}function $f(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let s={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?Qr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ss]:{primaries:t,whitePoint:i,transfer:Qr,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),s}var de=Sp();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ur(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=io("canvas")),js.width=t.width,js.height=t.height;let n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nn(e[i]/255)*255):e[i]=Nn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Pc(n[o].image)):r.push(Pc(n[o]))}else r=Pc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,Lc=new L,vi=class s extends Fn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=xn,n=xn,r=xi,o=Ki,a=Ze,l=_i,c=s.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=vn(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Sh;vi.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,w=(p+1)/2,E=(h+f)/4,A=(u+x)/4,T=(g+m)/4;return _>v&&_>w?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=E/i,r=A/i):v>w?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=T/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=A/r,n=T/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new vi(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},no=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),Qo.subVectors(this.max,Vr),Qs.subVectors(t.a,Vr),tr.subVectors(t.b,Vr),er.subVectors(t.c,Vr),Jn.subVectors(tr,Qs),Kn.subVectors(er,tr),gs.subVectors(Qs,er);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-gs.z,gs.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,gs.z,0,-gs.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-gs.y,gs.x,0];return!Dc(e,Qs,tr,er,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Dc(e,Qs,tr,er,Qo))?!1:(ta.crossVectors(Jn,Kn),e=[ta.x,ta.y,ta.z],Dc(e,Qs,tr,er,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new L,new L,new L,new L,new L,new L,new L,new L],en=new L,jo=new $e,Qs=new L,tr=new L,er=new L,Jn=new L,Kn=new L,gs=new L,Vr=new L,Qo=new L,ta=new L,xs=new L;function Dc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){xs.fromArray(s,r);let a=n.x*Math.abs(xs.x)+n.y*Math.abs(xs.y)+n.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ap=new $e,Gr=new L,Uc=new L,zi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ap.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Gr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Uc)),this.expandByPoint(Gr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},In=new L,Nc=new L,ea=new L,jn=new L,Fc=new L,ia=new L,kc=new L,kn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Nc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=jn.dot(this.direction),l=-jn.dot(ea),c=jn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Nc).addScaledVector(ea,f),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,n,r){Fc.subVectors(e,t),ia.subVectors(i,t),kc.crossVectors(Fc,ia);let o=this.direction.dot(kc),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(ia.crossVectors(jn,ia));if(l<0)return null;let c=a*this.direction.dot(Fc.cross(jn));if(c<0||l+c>o)return null;let h=-a*jn.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,i){let n=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Qn.crossVectors(i,Ni),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Qn.crossVectors(i,Ni)),Qn.normalize(),na.crossVectors(Ni,Qn),n[0]=Qn.x,n[4]=na.x,n[8]=Ni.x,n[1]=Qn.y,n[5]=na.y,n[9]=Ni.y,n[2]=Qn.z,n[6]=na.z,n[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],_=i[7],v=i[11],w=i[15],E=n[0],A=n[4],T=n[8],b=n[12],M=n[1],C=n[5],D=n[9],F=n[13],O=n[2],V=n[6],B=n[10],$=n[14],H=n[3],j=n[7],it=n[11],ft=n[15];return r[0]=o*E+a*M+l*O+c*H,r[4]=o*A+a*C+l*V+c*j,r[8]=o*T+a*D+l*B+c*it,r[12]=o*b+a*F+l*$+c*ft,r[1]=h*E+u*M+f*O+d*H,r[5]=h*A+u*C+f*V+d*j,r[9]=h*T+u*D+f*B+d*it,r[13]=h*b+u*F+f*$+d*ft,r[2]=g*E+x*M+m*O+p*H,r[6]=g*A+x*C+m*V+p*j,r[10]=g*T+x*D+m*B+p*it,r[14]=g*b+x*F+m*$+p*ft,r[3]=y*E+_*M+v*O+w*H,r[7]=y*A+_*C+v*V+w*j,r[11]=y*T+_*D+v*B+w*it,r[15]=y*b+_*F+v*$+w*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*a*f+i*c*f+n*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-n*o*d+n*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*f+n*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,w=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,E=e*y+i*_+n*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*A,t[2]=(a*m*r-x*l*r+x*n*c-i*m*c-a*n*p+i*l*p)*A,t[3]=(u*l*r-a*f*r-u*n*c+i*f*c+a*n*d-i*l*d)*A,t[4]=_*A,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*n*c-e*f*c-o*n*d+e*l*d)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*A,t[12]=w*A,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*A,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,_=l*h,v=l*u,w=i.x,E=i.y,A=i.z;return n[0]=(1-(x+p))*w,n[1]=(d+v)*w,n[2]=(g-_)*w,n[3]=0,n[4]=(d-v)*E,n[5]=(1-(f+p))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+_)*A,n[9]=(m-y)*A,n[10]=(1-(f+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=ir.set(n[0],n[1],n[2]).length(),o=ir.set(n[4],n[5],n[6]).length(),a=ir.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],nn.copy(this);let c=1/r,h=1/o,u=1/a;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===rn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===to)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===rn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===to)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ir=new L,nn=new Gt,Rp=new L(0,0,0),Cp=new L(1,1,1),Qn=new L,na=new L,Ni=new L,Pu=new Gt,Lu=new Ri,yi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,Du=new L,nr=new Ri,Pn=new Gt,sa=new L,Wr=new L,Pp=new L,Lp=new Ri,Uu=new L(1,0,0),Nu=new L(0,1,0),Fu=new L(0,0,1),ku={type:"added"},Dp={type:"removed"},sr={type:"childadded",child:null},zc={type:"childremoved",child:null},Ye=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new yi,i=new Ri,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Kt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Wr,sa,this.up):Pn.lookAt(sa,Wr,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),nr.setFromRotationMatrix(Pn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Ye.DEFAULT_UP=new L(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new L,Ln=new L,Oc=new L,Dn=new L,rr=new L,or=new L,zu=new L,Bc=new L,Hc=new L,Vc=new L,Gc=new he,Wc=new he,Xc=new he,is=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),sn.subVectors(t,e),n.cross(sn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){sn.subVectors(n,e),Ln.subVectors(i,e),Oc.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(Ln),l=sn.dot(Oc),c=Ln.dot(Ln),h=Ln.dot(Oc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,i),Xc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,i,n){return sn.subVectors(i,e),Ln.subVectors(t,e),sn.cross(Ln).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),sn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;rr.subVectors(n,i),or.subVectors(r,i),Bc.subVectors(t,i);let l=rr.dot(Bc),c=or.dot(Bc);if(l<=0&&c<=0)return e.copy(i);Hc.subVectors(t,n);let h=rr.dot(Hc),u=or.dot(Hc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(rr,o);Vc.subVectors(t,r);let d=rr.dot(Vc),g=or.dot(Vc);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(or,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return zu.subVectors(r,n),a=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(zu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ra={h:0,s:0,l:0};function qc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=wp(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qc(o,r,t+1/3),this.g=qc(o,r,t),this.b=qc(o,r,t-1/3)}return de.colorSpaceToWorking(this,n),this}setStyle(t,e=ki){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ki){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ki){return de.workingToColorSpace(oi.copy(this),t),Math.round(re(oi.r*255,0,255))*65536+Math.round(re(oi.g*255,0,255))*256+Math.round(re(oi.b*255,0,255))}getHexString(t=ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=ki){de.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==ki?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(ra);let i=Rc(ts.h,ra.h,e),n=Rc(ts.s,ra.s,e),r=Rc(ts.l,ra.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ut;Ut.NAMES=Zf;var Up=0,zn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Ms,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=fr,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==on&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sa&&(i.blendSrc=this.blendSrc),this.blendDst!==fr&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},so=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Un=Np();function Np(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=re(s,-65504,65504),Un.floatView[0]=s;let t=Un.uint32View[0],e=t>>23&511;return Un.baseTable[e]+((t&8388607)>>Un.shiftTable[e])}function kp(s){let t=s>>10;return Un.uint32View[0]=Un.mantissaTable[Un.offsetTable[t]+(s&1023)]+Un.exponentTable[t],Un.floatView[0]}var Es=class{static toHalfFloat(t){return Fp(t)}static fromHalfFloat(t){return kp(t)}},Xe=new L,oa=new ct,zp=0,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Aa,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),n=Se(n,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Aa&&(t.usage=this.usage),t}};var Ts=class extends ve{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var ro=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oo=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Op=0,Zi=new Gt,Yc=new Ye,ar=new L,Fi=new $e,Xr=new $e,Qe=new L,be=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,i){return Zi.makeTranslation(t,e,i),this.applyMatrix4(Zi),this}scale(t,e,i){return Zi.makeScale(t,e,i),this.applyMatrix4(Zi),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Fi.min,Xr.min),Fi.expandByPoint(Qe),Qe.addVectors(Fi.max,Xr.max),Fi.expandByPoint(Qe)):(Fi.expandByPoint(Xr.min),Fi.expandByPoint(Xr.max))}Fi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(t,c),Qe.add(ar)),n=Math.max(n,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new L,l[T]=new L;let c=new L,h=new L,u=new L,f=new ct,d=new ct,g=new ct,x=new L,m=new L;function p(T,b,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(x),a[b].add(x),a[M].add(x),l[T].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){let M=y[T],C=M.start,D=M.count;for(let F=C,O=C+D;F<O;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new L,v=new L,w=new L,E=new L;function A(T){w.fromBufferAttribute(n,T),E.copy(w);let b=a[T];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(E,b);let C=v.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,b=y.length;T<b;++T){let M=y[T],C=M.start,D=M.count;for(let F=C,O=C+D;F<O;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new Gt,vs=new kn,aa=new zi,Bu=new L,la=new L,ca=new L,ha=new L,$c=new L,ua=new L,Hu=new L,fa=new L,Ee=class extends Ye{constructor(t=new be,e=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),o?ua.addScaledVector($c,h):ua.addScaledVector($c.sub(e),h))}e.add(ua)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(aa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(aa,Bu)===null||vs.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Ou),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let E=a.getX(v),A=a.getX(v+1),T=a.getX(v+2);n=da(this,p,t,i,c,h,u,E,A,T),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);n=da(this,o,t,i,c,h,u,y,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let E=v,A=v+1,T=v+2;n=da(this,p,t,i,c,h,u,E,A,T),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;n=da(this,o,t,i,c,h,u,y,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Bp(s,t,e,i,n,r,o,a){let l;if(t.side===ei?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===on,a),l===null)return null;fa.copy(a),fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:s}}function da(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,la),s.getVertexPosition(l,ca),s.getVertexPosition(c,ha);let h=Bp(s,t,e,i,la,ca,ha,Hu);if(h){let u=new L;is.getBarycoord(Hu,la,ca,ha,u),n&&(h.uv=is.getInterpolatedAttribute(n,a,l,c,u,new ct)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=is.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};is.getNormal(la,ca,ha,f.normal),h.face=f,h.barycoord=u}return h}var vr=class s extends be{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,p,y,_,v,w,E,A,T,b){let M=v/A,C=w/T,D=v/2,F=w/2,O=E/2,V=A+1,B=T+1,$=0,H=0,j=new L;for(let it=0;it<B;it++){let ft=it*C-F;for(let Bt=0;Bt<V;Bt++){let Qt=Bt*M-D;j[x]=Qt*y,j[m]=ft*_,j[p]=O,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(Bt/A),u.push(1-it/T),$+=1}}for(let it=0;it<T;it++)for(let ft=0;ft<A;ft++){let Bt=f+ft+V*it,Qt=f+ft+V*(it+1),me=f+(ft+1)+V*(it+1),le=f+(ft+1)+V*it;l.push(Bt,Qt,le),l.push(Qt,me,le),H+=6}a.addGroup(d,H,b),d+=H,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=zs(s[e]);for(let n in i)t[n]=i[n]}return t}function Hp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Jf={clone:zs,merge:ci},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ao=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new L,Vu=new ct,Gu=new ct,qe=class extends ao{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ac*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,cr=1,Pa=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(lr,cr,t,e);n.layers=this.layers,this.add(n);let r=new qe(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new qe(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new qe(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new qe(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new qe(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===rn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},lo=class extends vi{constructor(t=[],e=Fs,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new lo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new vr(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Vn});r.uniforms.tEquirect.value=e;let o=new Ee(n,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=xi),new Pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ai=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},co=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var an=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Aa,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gi=new L,uo=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),n=Se(n,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wu=new L,Xu=new he,qu=new he,Xp=new L,Yu=new Gt,pa=new L,Zc=new zi,$u=new Gt,Jc=new kn,As=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $e),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pa),this.boundingSphere.expandByPoint(pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(n),t.ray.intersectsSphere(Zc)!==!1&&($u.copy(n).invert(),Jc.copy(t.ray).applyMatrix4($u),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===al?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Xu.fromBufferAttribute(n.attributes.skinIndex,t),qu.fromBufferAttribute(n.attributes.skinWeight,t),Wu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=qu.getComponent(r);if(o!==0){let a=Xu.getComponent(r);Yu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Xp.copy(Wu).applyMatrix4(Yu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ss=class extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends vi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ai,h=Ai,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zu=new Gt,qp=new Gt,Rs=class s{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:qp;Zu.multiplyMatrices(a,e[r]),Zu.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Oi(e,t,t,Ze,ji);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ss),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let o=e[n];t.bones.push(o.uuid);let a=i[n];t.boneInverses.push(a.toArray())}return t}},On=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Gt,Ju=new Gt,ma=[],Ku=new $e,Yp=new Gt,qr=new Ee,Yr=new zi,fo=class extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Ku.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Yr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,hr),Ju.multiplyMatrices(i,hr),qr.matrixWorld=Ju,qr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(n*this.count),n,this.count,Cr,ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kc=new L,$p=new L,Zp=new Kt,mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Kc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zp.getNormalMatrix(t),n=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new zi,Jp=new ct(.5,.5),ga=new L,_r=class{constructor(t=new mn,e=new mn,i=new mn,n=new mn,r=new mn,o=new mn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(n[0].setComponents(c-o,d-h,p-g,w-y).normalize(),n[1].setComponents(c+o,d+h,p+g,w+y).normalize(),n[2].setComponents(c+a,d+u,p+x,w+_).normalize(),n[3].setComponents(c-a,d-u,p-x,w-_).normalize(),i)n[4].setComponents(l,f,m,v).normalize(),n[5].setComponents(c-l,d-f,p-m,w-v).normalize();else if(n[4].setComponents(c-l,d-f,p-m,w-v).normalize(),e===rn)n[5].setComponents(c+l,d+f,p+m,w+v).normalize();else if(e===to)n[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Jp.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ga.x=n.normal.x>0?t.max.x:t.min.x,ga.y=n.normal.y>0?t.max.y:t.min.y,ga.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Da=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new Gt,lh=new kn,xa=new zi,va=new L,rs=class extends Ye{constructor(t=new be,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(n),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;ju.copy(n).invert(),lh.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);va.fromBufferAttribute(u,m),Qu(va,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)va.fromBufferAttribute(u,g),Qu(va,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(s,t,e,i,n,r,o){let a=lh.distanceSqToPoint(s);if(a<e){let l=new L;lh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends vi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Is=class extends vi{constructor(t,e,i=_n,n,r,o,a=Ai,l=Ai,c,h=pr,u=1){if(h!==pr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},po=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mo=class s extends be{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,x=n+1,m=new L,p=new L;for(let y=0;y<=g;y++){let _=0,v=0,w=0,E=0;if(y<=i){let b=y/i,M=b*Math.PI/2;v=-h-t*Math.cos(M),w=t*Math.sin(M),E=-t*Math.cos(M),_=b*u}else if(y<=i+r){let b=(y-i)/r;v=-h+b*e,w=t,E=0,_=u+b*f}else{let b=(y-i-r)/i,M=b*Math.PI/2;v=h+t*Math.sin(M),w=t*Math.cos(M),E=t*Math.sin(M),_=u+f+b*u}let A=Math.max(0,Math.min(1,_/d)),T=0;y===0?T=.5/n:y===g&&(T=-.5/n);for(let b=0;b<=n;b++){let M=b/n,C=M*Math.PI*2,D=Math.sin(C),F=Math.cos(C);p.x=-w*F,p.y=v,p.z=w*D,a.push(p.x,p.y,p.z),m.set(-w*F,E,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+T,A)}if(y>0){let b=(y-1)*x;for(let M=0;M<n;M++){let C=b+M,D=b+M+1,F=y*x+M,O=y*x+M+1;o.push(C,D,F),o.push(D,O,F)}}}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var br=class s extends be{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function y(){let v=new L,w=new L,E=0,A=(e-t)/i;for(let T=0;T<=r;T++){let b=[],M=T/r,C=M*(e-t)+t;for(let D=0;D<=n;D++){let F=D/n,O=F*l+a,V=Math.sin(O),B=Math.cos(O);w.x=C*V,w.y=-M*i+m,w.z=C*B,u.push(w.x,w.y,w.z),v.set(V,A,B).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-M),b.push(g++)}x.push(b)}for(let T=0;T<n;T++)for(let b=0;b<r;b++){let M=x[b][T],C=x[b+1][T],D=x[b+1][T+1],F=x[b][T+1];(t>0||b!==0)&&(h.push(M,C,F),E+=3),(e>0||b!==r-1)&&(h.push(C,D,F),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let w=g,E=new ct,A=new L,T=0,b=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let C=g;for(let D=0;D<=n;D++){let O=D/n*l+a,V=Math.cos(O),B=Math.sin(O);A.x=b*B,A.y=m*M,A.z=b*V,u.push(A.x,A.y,A.z),f.push(0,M,0),E.x=V*.5+.5,E.y=B*.5*M+.5,d.push(E.x,E.y),g++}for(let D=0;D<n;D++){let F=w+D,O=C+D;v===!0?h.push(O,O+1,F):h.push(O+1,O,F),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class s extends br{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new ct:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],o=[],a=new L,l=new Gt;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends Bi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ua=class extends Mr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var ya=new L,jc=new kh,Qc=new kh,th=new kh,Na=class extends Bi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(ya.subVectors(n[0],n[1]).add(n[0]),c=ya);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(ya.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),th.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jc.calc(l),Qc.calc(l),th.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Kp(s,t){let e=1-s;return e*e*t}function jp(s,t){return 2*(1-s)*s*t}function Qp(s,t){return s*s*t}function Jr(s,t,e,i){return Kp(s,t)+jp(s,e)+Qp(s,i)}function tm(s,t){let e=1-s;return e*e*e*t}function em(s,t){let e=1-s;return 3*e*e*s*t}function im(s,t){return 3*(1-s)*s*s*t}function nm(s,t){return s*s*s*t}function Kr(s,t,e,i,n){return tm(s,t)+em(s,e)+im(s,i)+nm(s,n)}var xo=class extends Bi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,n.x,r.x,o.x,a.x),Kr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Bi{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,n.x,r.x,o.x,a.x),Kr(t,n.y,r.y,o.y,a.y),Kr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Bi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Bi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Bi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Jr(t,n.x,r.x,o.x),Jr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Bi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Jr(t,n.x,r.x,o.x),Jr(t,n.y,r.y,o.y),Jr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(tf(a,l.x,c.x,h.x,u.x),tf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ct().fromArray(n))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Na,CubicBezierCurve:xo,CubicBezierCurve3:Fa,EllipseCurve:Mr,LineCurve:vo,LineCurve3:ka,QuadraticBezierCurve:yo,QuadraticBezierCurve3:za,SplineCurve:_o}),Oa=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ch[n.type]().fromJSON(n))}return this}},Ps=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new yo(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new xo(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _o(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new Mr(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Ps{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ps().fromJSON(n))}return this}};function sm(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Kf(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=cm(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){let d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Kf(s,t,e,i,n){let r;if(n===_m(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=ef(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ef(o/i|0,s[o],s[o+1],r);return r&&Sr(r,r.next)&&(wo(r),r=r.next),r}function Ls(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Sr(e,e.next)||ze(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bo(s,t,e,i,n,r,o){if(!s)return;!o&&r&&pm(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?om(s,i,n,r):rm(s)){t.push(l.i,s.i,c.i),wo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=am(Ls(s),t),bo(s,t,e,i,n,r,2)):o===2&&lm(s,t,e,i,n,r):bo(Ls(s),t,e,i,n,r,1);break}}}function rm(s){let t=s.prev,e=s,i=s.next;if(ze(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),f=Math.max(n,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zr(n,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function om(s,t,e,i){let n=s.prev,r=s,o=s.next;if(ze(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=hh(d,g,t,e,i),y=hh(x,m,t,e,i),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&ze(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Zr(a,h,l,u,c,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Zr(a,h,l,u,c,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function am(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Sr(i,n)&&Qf(i,e,e.next,n)&&Mo(i,n)&&Mo(n,i)&&(t.push(i.i,e.i,n.i),wo(e),wo(e.next),e=s=n),e=e.next}while(e!==s);return Ls(e)}function lm(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xm(o,a)){let l=td(o,a);o=Ls(o,o.next),l=Ls(l,l.next),bo(o,t,e,i,n,r,0),bo(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function cm(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=Kf(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(gm(c))}n.sort(hm);for(let r=0;r<n.length;r++)e=um(n[r],e);return e}function hm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function um(s,t){let e=fm(s,t);if(!e)return t;let i=td(e,s);return Ls(i,i.next),Ls(e,e.next)}function fm(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Sr(s,e))return e;do{if(Sr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&jf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Mo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&dm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function dm(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function pm(s,t,e,i){let n=s;do n.z===0&&(n.z=hh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,mm(n)}function mm(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function hh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function gm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function jf(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function Zr(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&jf(s,t,e,i,n,r,o,a)}function xm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!vm(s,t)&&(Mo(s,t)&&Mo(t,s)&&ym(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Sr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sr(s,t){return s.x===t.x&&s.y===t.y}function Qf(s,t,e,i){let n=ba(ze(s,t,e)),r=ba(ze(s,t,i)),o=ba(ze(e,i,s)),a=ba(ze(e,i,t));return!!(n!==r&&o!==a||n===0&&_a(s,e,t)||r===0&&_a(s,i,t)||o===0&&_a(e,s,i)||a===0&&_a(e,t,i))}function _a(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ba(s){return s>0?1:s<0?-1:0}function vm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Mo(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function ym(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function td(s,t){let e=uh(s.i,s.x,s.y),i=uh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ef(s,t,e,i){let n=uh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function wo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var fh=class{static triangulate(t,e,i=2){return sm(t,e,i)}},bs=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];nf(t),sf(i,t);let o=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,sf(i,e[l]);let a=fh.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function sf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var So=class s extends be{constructor(t=new wr([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new pe(n,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:bm,_,v=!1,w,E,A,T;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new L,A=new L,T=new L),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!bs.isClockWise(M)){M=M.reverse();for(let nt=0,Q=C.length;nt<Q;nt++){let K=C[nt];bs.isClockWise(K)&&(C[nt]=K.reverse())}}function F(nt){let K=10000000000000001e-36,J=nt[0];for(let pt=1;pt<=nt.length;pt++){let rt=pt%nt.length,mt=nt[rt],te=mt.x-J.x,$t=mt.y-J.y,I=te*te+$t*$t,S=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(J.x),Math.abs(J.y)),z=K*S*S;if(I<=z){nt.splice(rt,1),pt--;continue}J=mt}}F(M),C.forEach(F);let O=C.length,V=M;for(let nt=0;nt<O;nt++){let Q=C[nt];M=M.concat(Q)}function B(nt,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Q,K)}let $=M.length;function H(nt,Q,K){let J,pt,rt,mt=nt.x-Q.x,te=nt.y-Q.y,$t=K.x-nt.x,I=K.y-nt.y,S=mt*mt+te*te,z=mt*I-te*$t;if(Math.abs(z)>Number.EPSILON){let X=Math.sqrt(S),et=Math.sqrt($t*$t+I*I),q=Q.x-te/X,Ft=Q.y+mt/X,dt=K.x-I/et,Pt=K.y+$t/et,Lt=((dt-q)*I-(Pt-Ft)*$t)/(mt*I-te*$t);J=q+mt*Lt-nt.x,pt=Ft+te*Lt-nt.y;let ot=J*J+pt*pt;if(ot<=2)return new ct(J,pt);rt=Math.sqrt(ot/2)}else{let X=!1;mt>Number.EPSILON?$t>Number.EPSILON&&(X=!0):mt<-Number.EPSILON?$t<-Number.EPSILON&&(X=!0):Math.sign(te)===Math.sign(I)&&(X=!0),X?(J=-te,pt=mt,rt=Math.sqrt(S)):(J=mt,pt=te,rt=Math.sqrt(S/2))}return new ct(J/rt,pt/rt)}let j=[];for(let nt=0,Q=V.length,K=Q-1,J=nt+1;nt<Q;nt++,K++,J++)K===Q&&(K=0),J===Q&&(J=0),j[nt]=H(V[nt],V[K],V[J]);let it=[],ft,Bt=j.concat();for(let nt=0,Q=O;nt<Q;nt++){let K=C[nt];ft=[];for(let J=0,pt=K.length,rt=pt-1,mt=J+1;J<pt;J++,rt++,mt++)rt===pt&&(rt=0),mt===pt&&(mt=0),ft[J]=H(K[J],K[rt],K[mt]);it.push(ft),Bt=Bt.concat(ft)}let Qt;if(m===0)Qt=bs.triangulateShape(V,C);else{let nt=[],Q=[];for(let K=0;K<m;K++){let J=K/m,pt=d*Math.cos(J*Math.PI/2),rt=g*Math.sin(J*Math.PI/2)+x;for(let mt=0,te=V.length;mt<te;mt++){let $t=B(V[mt],j[mt],rt);Ot($t.x,$t.y,-pt),J===0&&nt.push($t)}for(let mt=0,te=O;mt<te;mt++){let $t=C[mt];ft=it[mt];let I=[];for(let S=0,z=$t.length;S<z;S++){let X=B($t[S],ft[S],rt);Ot(X.x,X.y,-pt),J===0&&I.push(X)}J===0&&Q.push(I)}}Qt=bs.triangulateShape(nt,Q)}let me=Qt.length,le=g+x;for(let nt=0;nt<$;nt++){let Q=f?B(M[nt],Bt[nt],le):M[nt];v?(A.copy(w.normals[0]).multiplyScalar(Q.x),E.copy(w.binormals[0]).multiplyScalar(Q.y),T.copy(_[0]).add(A).add(E),Ot(T.x,T.y,T.z)):Ot(Q.x,Q.y,0)}for(let nt=1;nt<=h;nt++)for(let Q=0;Q<$;Q++){let K=f?B(M[Q],Bt[Q],le):M[Q];v?(A.copy(w.normals[nt]).multiplyScalar(K.x),E.copy(w.binormals[nt]).multiplyScalar(K.y),T.copy(_[nt]).add(A).add(E),Ot(T.x,T.y,T.z)):Ot(K.x,K.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let Q=nt/m,K=d*Math.cos(Q*Math.PI/2),J=g*Math.sin(Q*Math.PI/2)+x;for(let pt=0,rt=V.length;pt<rt;pt++){let mt=B(V[pt],j[pt],J);Ot(mt.x,mt.y,u+K)}for(let pt=0,rt=C.length;pt<rt;pt++){let mt=C[pt];ft=it[pt];for(let te=0,$t=mt.length;te<$t;te++){let I=B(mt[te],ft[te],J);v?Ot(I.x,I.y+_[h-1].y,_[h-1].x+K):Ot(I.x,I.y,u+K)}}}Z(),st();function Z(){let nt=n.length/3;if(f){let Q=0,K=$*Q;for(let J=0;J<me;J++){let pt=Qt[J];It(pt[2]+K,pt[1]+K,pt[0]+K)}Q=h+m*2,K=$*Q;for(let J=0;J<me;J++){let pt=Qt[J];It(pt[0]+K,pt[1]+K,pt[2]+K)}}else{for(let Q=0;Q<me;Q++){let K=Qt[Q];It(K[2],K[1],K[0])}for(let Q=0;Q<me;Q++){let K=Qt[Q];It(K[0]+$*h,K[1]+$*h,K[2]+$*h)}}i.addGroup(nt,n.length/3-nt,0)}function st(){let nt=n.length/3,Q=0;At(V,Q),Q+=V.length;for(let K=0,J=C.length;K<J;K++){let pt=C[K];At(pt,Q),Q+=pt.length}i.addGroup(nt,n.length/3-nt,1)}function At(nt,Q){let K=nt.length;for(;--K>=0;){let J=K,pt=K-1;pt<0&&(pt=nt.length-1);for(let rt=0,mt=h+m*2;rt<mt;rt++){let te=$*rt,$t=$*(rt+1),I=Q+J+te,S=Q+pt+te,z=Q+pt+$t,X=Q+J+$t;oe(I,S,z,X)}}}function Ot(nt,Q,K){l.push(nt),l.push(Q),l.push(K)}function It(nt,Q,K){Ce(nt),Ce(Q),Ce(K);let J=n.length/3,pt=y.generateTopUV(i,n,J-3,J-2,J-1);P(pt[0]),P(pt[1]),P(pt[2])}function oe(nt,Q,K,J){Ce(nt),Ce(Q),Ce(J),Ce(Q),Ce(K),Ce(J);let pt=n.length/3,rt=y.generateSideWallUV(i,n,pt-6,pt-3,pt-2,pt-1);P(rt[0]),P(rt[1]),P(rt[3]),P(rt[1]),P(rt[2]),P(rt[3])}function Ce(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function P(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Mm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ch[n.type]().fromJSON(n)),new s(i,t.options)}},bm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(f,1-g),new ct(x,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(d,1-g),new ct(m,1-p)]}};function Mm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ji=class s extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),w=y+1+c*(p+1),E=y+1+c*p;d.push(_,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Eo=class s extends be{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],_=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(n+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(n+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],w=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,E),(p!==i-1||l<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ci=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Er=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ma(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ds=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends Ds{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-i;break;case oh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*i-e;break;case oh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+_*o[l+w]+v*o[u+w];return r}},Va=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ga=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Hi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&wm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Ta;var os=class extends Hi{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=jr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};Wa.prototype.ValueTypeName="color";var Xa=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};Xa.prototype.ValueTypeName="number";var qa=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Hi{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};Ya.prototype.ValueTypeName="vector";var $a=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new $a,Za=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bn=class extends Us{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},eh=new Gt,rf=new L,of=new L,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dh=class extends Ao{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=eo*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ro=class extends Us{constructor(t,e,i=0,n=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=n,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},af=new Gt,$r=new L,ih=new L,ph=class extends Ao{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$r.setFromMatrixPosition(t.matrixWorld),i.position.copy($r),ih.copy(i.position),ih.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ih),i.updateMatrixWorld(),n.makeTranslation(-$r.x,-$r.y,-$r.z),af.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af,i.coordinateSystem,i.reversedDepth)}},Co=class extends Us{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ns=class extends ao{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends Ao{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Io=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ja=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zh="\\[\\]\\.:\\/",Sm=new RegExp("["+zh+"]","g"),Oh="[^"+zh+"]",Em="[^"+zh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Am=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Im=new RegExp("^"+Tm+Am+Rm+Cm+"$"),Pm=["material","materials","bones","map"],gh=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=gh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var lf=new Gt,Po=class{constructor(t,e,i=0,n=1/0){this.ray=new kn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,i=[]){return xh(t,this,i,e),i.sort(cf),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)xh(t[n],this,i,e);return i.sort(cf),i}};function cf(s,t){return s.distance-t.distance}function xh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],t,e,!0)}}function Bh(s,t,e,i){let n=Lm(i);switch(e){case Ch:return s*t;case Cr:return s*t/n.components*n.byteLength;case pl:return s*t/n.components*n.byteLength;case Ph:return s*t*2/n.components*n.byteLength;case ml:return s*t*2/n.components*n.byteLength;case Ih:return s*t*3/n.components*n.byteLength;case Ze:return s*t*4/n.components*n.byteLength;case gl:return s*t*4/n.components*n.byteLength;case Uo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:case _l:return Math.max(s,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(s,8)*Math.max(t,8)/2;case bl:case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zl:case Ol:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(s){switch(s){case _i:case Eh:return{byteLength:1,components:1};case Tr:case Th:case Vi:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case _n:case ul:case ji:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ed(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Um(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$m=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,s0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,o0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,D0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,W0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ix=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:km,alphamap_pars_fragment:zm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:Hm,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:$m,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:i0,color_vertex:n0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:a0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:_0,fog_pars_fragment:b0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:w0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:E0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:H0,map_pars_fragment:V0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:$0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ig,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:_g,skinning_pars_vertex:bg,skinning_vertex:Mg,skinnormal_vertex:wg,specularmap_fragment:Sg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Ig,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:kg,cube_vert:zg,cube_frag:Og,depth_vert:Bg,depth_frag:Hg,distanceRGBA_vert:Vg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:$g,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:ix,meshphong_frag:nx,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},yt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},bn={basic:{uniforms:ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:ci([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:ci([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:ci([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:ci([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:ci([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:ci([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:ci([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:ci([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:ci([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:ci([yt.lights,yt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};bn.physical={uniforms:ci([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Yl={r:0,b:0,g:0},Os=new yi,px=new Gt;function mx(s,t,e,i,n,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,w=g(_);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Lo)?(h===void 0&&(h=new Ee(new vr(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:zs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Os.copy(v.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(Os)),h.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ee(new Ji(2,2),new Oe({name:"BackgroundMaterial",uniforms:zs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Yl,Fh(s)),i.buffers.color.setClear(Yl.r,Yl.g,Yl.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:y}}function gx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(M,C,D,F,O){let V=!1,B=u(F,D,C);r!==B&&(r=B,c(r.object)),V=d(M,F,D,O),V&&g(M,F,D,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(M,C,D,F),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,D){let F=D.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let V=O[C.id];V===void 0&&(V={},O[C.id]=V);let B=V[F];return B===void 0&&(B=f(l()),V[F]=B),B}function f(M){let C=[],D=[],F=[];for(let O=0;O<e;O++)C[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:M,attributes:{},index:null}}function d(M,C,D,F){let O=r.attributes,V=C.attributes,B=0,$=D.getAttributes();for(let H in $)if($[H].location>=0){let it=O[H],ft=V[H];if(ft===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),it===void 0||it.attribute!==ft||ft&&it.data!==ft.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(M,C,D,F){let O={},V=C.attributes,B=0,$=D.getAttributes();for(let H in $)if($[H].location>=0){let it=V[H];it===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let ft={};ft.attribute=it,it&&it.data&&(ft.data=it.data),O[H]=ft,B++}r.attributes=O,r.attributesNum=B,r.index=F}function x(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let D=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;D[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),O[M]!==C&&(s.vertexAttribDivisor(M,C),O[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==M[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function _(M,C,D,F,O,V,B){B===!0?s.vertexAttribIPointer(M,C,D,O,V):s.vertexAttribPointer(M,C,D,F,O,V)}function v(M,C,D,F){x();let O=F.attributes,V=D.getAttributes(),B=C.defaultAttributeValues;for(let $ in V){let H=V[$];if(H.location>=0){let j=O[$];if(j===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let it=j.normalized,ft=j.itemSize,Bt=t.get(j);if(Bt===void 0)continue;let Qt=Bt.buffer,me=Bt.type,le=Bt.bytesPerElement,Z=me===s.INT||me===s.UNSIGNED_INT||j.gpuType===ul;if(j.isInterleavedBufferAttribute){let st=j.data,At=st.stride,Ot=j.offset;if(st.isInstancedInterleavedBuffer){for(let It=0;It<H.locationSize;It++)p(H.location+It,st.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<H.locationSize;It++)m(H.location+It);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let It=0;It<H.locationSize;It++)_(H.location+It,ft/H.locationSize,me,it,At*le,(Ot+ft/H.locationSize*It)*le,Z)}else{if(j.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,j.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let st=0;st<H.locationSize;st++)_(H.location+st,ft/H.locationSize,me,it,ft*le,ft/H.locationSize*st*le,Z)}}else if(B!==void 0){let it=B[$];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(H.location,it);break;case 3:s.vertexAttrib3fv(H.location,it);break;case 4:s.vertexAttrib4fv(H.location,it);break;default:s.vertexAttrib1fv(H.location,it)}}}}y()}function w(){T();for(let M in i){let C=i[M];for(let D in C){let F=C[D];for(let O in F)h(F[O].object),delete F[O];delete C[D]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let D in C){let F=C[D];for(let O in F)h(F[O].object),delete F[O];delete C[D]}delete i[M.id]}function A(M){for(let C in i){let D=i[C];if(D[M.id]===void 0)continue;let F=D[M.id];for(let O in F)h(F[O].object),delete F[O];delete D[M.id]}}function T(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function xx(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==Ze&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==_i&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ji&&!T)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function yx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new mn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let w=0;w!==_;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _x(s){let t=new WeakMap;function e(o,a){return a===ll?o.mapping=Fs:a===cl&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ll||a===cl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new La(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Pr=4,id=[.125,.215,.35,.446,.526,.582],Vs=20,Hh=new Ns,nd=new Ut,Vh=null,Gh=0,Wh=0,Xh=!1,Hs=(1+Math.sqrt(5))/2,Ir=1/Hs,sd=[new L(-Hs,Ir,0),new L(Hs,Ir,0),new L(-Ir,0,Hs),new L(Ir,0,Hs),new L(0,Hs,-Ir),new L(0,Hs,Ir),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],bx=new L,Jl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=bx}=r;Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vh,Gh,Wh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,$l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Vi,format:Ze,colorSpace:Ss,depthBuffer:!1},n=rd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(r)),this._blurMaterial=wx(r,t,e)}return n}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Hh)}_sceneToCubeUV(t,e,i,n,r){let l=new qe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(nd),u.toneMapping=ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new so({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),m=new Ee(new vr,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(nd),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let w=this._cubeSize;$l(n,v*w,_>2?w:0,w,w),u.setRenderTarget(n),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Fs||t.mapping===ks;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$l(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(n-r-1)%sd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ee(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let p=[],y=0;for(let A=0;A<Vs;++A){let T=A/x,b=Math.exp(-T*T/2);p.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[n],w=3*v*(n>_-Pr?n-_+Pr:0),E=4*(this._cubeSize-v);$l(e,w,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Hh)}};function Mx(s){let t=[],e=[],i=[],n=s,r=s-Pr+1+id.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Pr?l=id[o-s+Pr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,T=E>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(b,x*g*E),_.set(f,m*g*E);let M=[E,E,E,E,E,E];v.set(M,p*g*E)}let w=new be;w.setAttribute("position",new ve(y,x)),w.setAttribute("uv",new ve(_,m)),w.setAttribute("faceIndex",new ve(v,p)),t.push(w),n>Pr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function rd(s,t,e){let i=new li(s,t,e);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $l(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function wx(s,t,e){let i=new Float32Array(Vs),n=new L(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function od(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ad(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sx(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ll||l===cl,h=l===Fs||l===ks;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Jl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Jl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ex(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&mr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Tx(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],E=y[_+1],A=y[_+2];f.push(w,E,E,A,A,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,E=_+1,A=_+2;f.push(w,E,E,A,A,w)}}else return;let m=new(Nh(f)?oo:ro)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ax(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Cx(s,t,e){let i=new WeakMap,n=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*w*4*u),A=new no(E,v,w,u);A.type=ji,A.needsUpdate=!0;let T=_*4;for(let M=0;M<u;M++){let C=m[M],D=p[M],F=y[M],O=v*w*4*M;for(let V=0;V<C.count;V++){let B=V*T;d===!0&&(n.fromBufferAttribute(C,V),E[O+B+0]=n.x,E[O+B+1]=n.y,E[O+B+2]=n.z,E[O+B+3]=0),g===!0&&(n.fromBufferAttribute(D,V),E[O+B+4]=n.x,E[O+B+5]=n.y,E[O+B+6]=n.z,E[O+B+7]=0),x===!0&&(n.fromBufferAttribute(F,V),E[O+B+8]=n.x,E[O+B+9]=n.y,E[O+B+10]=n.z,E[O+B+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:A,size:new ct(v,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ix(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Td=new vi,ld=new Is(1,1),Ad=new no,Rd=new Ia,Cd=new lo,cd=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function Dr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=cd[n];if(r===void 0&&(r=new Float32Array(n),cd[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ke(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function jl(s,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Px(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2fv(this.addr,t),Ke(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;s.uniform3fv(this.addr,t),Ke(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4fv(this.addr,t),Ke(e,t)}}function Nx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;dd.set(i),s.uniformMatrix2fv(this.addr,!1,dd),Ke(e,i)}}function Fx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;fd.set(i),s.uniformMatrix3fv(this.addr,!1,fd),Ke(e,i)}}function kx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;ud.set(i),s.uniformMatrix4fv(this.addr,!1,ud),Ke(e,i)}}function zx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2iv(this.addr,t),Ke(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3iv(this.addr,t),Ke(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4iv(this.addr,t),Ke(e,t)}}function Vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2uiv(this.addr,t),Ke(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3uiv(this.addr,t),Ke(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4uiv(this.addr,t),Ke(e,t)}}function qx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=Dh,r=ld):r=Td,e.setTexture2D(t||r,n)}function Yx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rd,n)}function $x(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Cd,n)}function Zx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ad,n)}function Jx(s){switch(s){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return kx;case 5124:case 35670:return zx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(s,t){s.uniform1fv(this.addr,t)}function jx(s,t){let e=Dr(t,this.size,2);s.uniform2fv(this.addr,e)}function Qx(s,t){let e=Dr(t,this.size,3);s.uniform3fv(this.addr,e)}function t1(s,t){let e=Dr(t,this.size,4);s.uniform4fv(this.addr,e)}function e1(s,t){let e=Dr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function i1(s,t){let e=Dr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function n1(s,t){let e=Dr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function s1(s,t){s.uniform1iv(this.addr,t)}function r1(s,t){s.uniform2iv(this.addr,t)}function o1(s,t){s.uniform3iv(this.addr,t)}function a1(s,t){s.uniform4iv(this.addr,t)}function l1(s,t){s.uniform1uiv(this.addr,t)}function c1(s,t){s.uniform2uiv(this.addr,t)}function h1(s,t){s.uniform3uiv(this.addr,t)}function u1(s,t){s.uniform4uiv(this.addr,t)}function f1(s,t,e){let i=this.cache,n=t.length,r=jl(e,n);Je(i,r)||(s.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Td,r[o])}function d1(s,t,e){let i=this.cache,n=t.length,r=jl(e,n);Je(i,r)||(s.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Rd,r[o])}function p1(s,t,e){let i=this.cache,n=t.length,r=jl(e,n);Je(i,r)||(s.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Cd,r[o])}function m1(s,t,e){let i=this.cache,n=t.length,r=jl(e,n);Je(i,r)||(s.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function g1(s){switch(s){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return t1;case 35674:return e1;case 35675:return i1;case 35676:return n1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g1(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function pd(s,t){s.seq.push(t),s.map[t.id]=t}function x1(s,t,e){let i=s.name,n=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){pd(e,c===void 0?new Yh(a,s,t):new $h(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zh(a),pd(e,u)),e=u}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);x1(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function md(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var v1=37297,y1=0;function _1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gd=new Kt;function b1(s){de._getMatrix(gd,de.workingColorSpace,s);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case Qr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_1(s.getShaderSource(t),a)}else return r}function M1(s,t){let e=b1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w1(s,t){let e;switch(t){case If:e="Linear";break;case Pf:e="Reinhard";break;case Lf:e="Cineon";break;case Df:e="ACESFilmic";break;case Nf:e="AgX";break;case Ff:e="Neutral";break;case Uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new L;function S1(){de.getLuminanceCoefficients(Zl);let s=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function T1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function zo(s){return s!==""}function vd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(R1,I1)}var C1=new Map;function I1(s,t){let e=ne[t];if(e===void 0){let i=C1.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jh(e)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(s){return s.replace(P1,L1)}function L1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function bd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function D1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ka?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function U1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case ks:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function F1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Rf:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function k1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z1(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D1(e),c=U1(e),h=N1(e),u=F1(e),f=k1(e),d=E1(e),g=T1(r),x=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(m=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ln?"#define TONE_MAPPING":"",e.toneMapping!==ln?ne.tonemapping_pars_fragment:"",e.toneMapping!==ln?w1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,M1("linearToOutputTexel",e.outputColorSpace),S1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=Jh(o),o=vd(o,e),o=yd(o,e),a=Jh(a),a=vd(a,e),a=yd(a,e),o=_d(o),a=_d(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,w=md(n,n.VERTEX_SHADER,_),E=md(n,n.FRAGMENT_SHADER,v);n.attachShader(x,w),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",F=n.getShaderInfoLog(w)||"",O=n.getShaderInfoLog(E)||"",V=D.trim(),B=F.trim(),$=O.trim(),H=!0,j=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,w,E);else{let it=xd(n,w,"vertex"),ft=xd(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+it+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||$==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:$,prefix:p}})}n.deleteShader(w),n.deleteShader(E),T=new Lr(n,x),b=A1(n,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,v1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var O1=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=O1++,this.code=t,this.usedTimes=0}};function B1(s,t,e,i,n,r,o){let a=new xr,l=new Kh,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,D,F){let O=D.fog,V=F.geometry,B=b.isMeshStandardMaterial?D.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),H=$&&$.mapping===Lo?$.image.height:null,j=g[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=it!==void 0?it.length:0,Bt=0;V.morphAttributes.position!==void 0&&(Bt=1),V.morphAttributes.normal!==void 0&&(Bt=2),V.morphAttributes.color!==void 0&&(Bt=3);let Qt,me,le,Z;if(j){let _e=bn[j];Qt=_e.vertexShader,me=_e.fragmentShader}else Qt=b.vertexShader,me=b.fragmentShader,l.update(b),le=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let st=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Ot=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,oe=!!b.map,Ce=!!b.matcap,P=!!$,nt=!!b.aoMap,Q=!!b.lightMap,K=!!b.bumpMap,J=!!b.normalMap,pt=!!b.displacementMap,rt=!!b.emissiveMap,mt=!!b.metalnessMap,te=!!b.roughnessMap,$t=b.anisotropy>0,I=b.clearcoat>0,S=b.dispersion>0,z=b.iridescence>0,X=b.sheen>0,et=b.transmission>0,q=$t&&!!b.anisotropyMap,Ft=I&&!!b.clearcoatMap,dt=I&&!!b.clearcoatNormalMap,Pt=I&&!!b.clearcoatRoughnessMap,Lt=z&&!!b.iridescenceMap,ot=z&&!!b.iridescenceThicknessMap,wt=X&&!!b.sheenColorMap,Xt=X&&!!b.sheenRoughnessMap,kt=!!b.specularMap,_t=!!b.specularColorMap,ie=!!b.specularIntensityMap,U=et&&!!b.transmissionMap,ht=et&&!!b.thicknessMap,gt=!!b.gradientMap,Rt=!!b.alphaMap,at=b.alphaTest>0,tt=!!b.alphaHash,Dt=!!b.extensions,ee=ln;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ee=s.toneMapping);let Ie={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Qt,fragmentShader:me,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&F.instanceColor!==null,instancingMorph:Ot&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ss,alphaToCoverage:!!b.alphaToCoverage,map:oe,matcap:Ce,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:H,aoMap:nt,lightMap:Q,bumpMap:K,normalMap:J,displacementMap:f&&pt,emissiveMap:rt,normalMapObjectSpace:J&&b.normalMapType===Of,normalMapTangentSpace:J&&b.normalMapType===Lh,metalnessMap:mt,roughnessMap:te,anisotropy:$t,anisotropyMap:q,clearcoat:I,clearcoatMap:Ft,clearcoatNormalMap:dt,clearcoatRoughnessMap:Pt,dispersion:S,iridescence:z,iridescenceMap:Lt,iridescenceThicknessMap:ot,sheen:X,sheenColorMap:wt,sheenRoughnessMap:Xt,specularMap:kt,specularColorMap:_t,specularIntensityMap:ie,transmission:et,transmissionMap:U,thicknessMap:ht,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Ms&&b.alphaToCoverage===!1,alphaMap:Rt,alphaTest:at,alphaHash:tt,combine:b.combine,mapUv:oe&&x(b.map.channel),aoMapUv:nt&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:K&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:pt&&x(b.displacementMap.channel),emissiveMapUv:rt&&x(b.emissiveMap.channel),metalnessMapUv:mt&&x(b.metalnessMap.channel),roughnessMapUv:te&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:Ft&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(b.sheenRoughnessMap.channel),specularMapUv:kt&&x(b.specularMap.channel),specularColorMapUv:_t&&x(b.specularColorMap.channel),specularIntensityMapUv:ie&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ht&&x(b.thicknessMap.channel),alphaMapUv:Rt&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(J||$t),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(oe||Rt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:oe&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],C;if(M){let D=bn[M];C=Jf.clone(D.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let D=0,F=h.length;D<F;D++){let O=h[D];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new z1(s,M,b,r),h.push(C)),C}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:T}}function H1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function V1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Md(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||V1),i.length>1&&i.sort(f||Md),n.length>1&&n.sort(f||Md)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function G1(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new wd,s.set(i,[o])):n>=r.length?(o=new wd,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function W1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function X1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var q1=0;function Y1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $1(s){let t=new W1,e=X1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let n=new L,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,w=0,E=0,A=0;c.sort(Y1);for(let b=0,M=c.length;b<M;b++){let C=c[b],D=C.color,F=C.intensity,O=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],F);A++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=C.shadow.matrix,y++}i.directional[d]=B,d++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(D).multiplyScalar(F),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[x]=B;let $=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,$.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[x]=$.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,v++}x++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(D).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=B,m++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=B,g++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==w||T.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=w,T.numLightProbes=A,i.version=q1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Sd(s){let t=new $1(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z1(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Sd(s),t.set(n,[a])):r>=o.length?(a=new Sd(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function j1(s,t,e){let i=new _r,n=new ct,r=new ct,o=new he,a=new Er({depthPacking:Xl}),l=new Ba,c={},h=e.maxTextureSize,u={[on]:ei,[ei]:on,[ti]:ti},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:J1,fragmentShader:K1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let p=this.type;this.render=function(E,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Vn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==yn&&this.type===yn,O=p===yn&&this.type!==yn;for(let V=0,B=E.length;V<B;V++){let $=E[V],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let j=H.getFrameExtents();if(n.multiply(j),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||F===!0||O===!0){let ft=this.type!==yn?{minFilter:Ai,magFilter:Ai}:{};H.map!==null&&H.map.dispose(),H.map=new li(n.x,n.y,ft),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let it=H.getViewportCount();for(let ft=0;ft<it;ft++){let Bt=H.getViewport(ft);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(o),H.updateMatrices($,ft),i=H.getFrustum(),v(A,T,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===yn&&y(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,C)};function y(E,A){let T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,T,d,x,null)}function _(E,A,T,b){let M=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,F=A.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let V=O[F];V===void 0&&(V=M.clone(),O[F]=V,A.addEventListener("dispose",w)),M=V}if(M.visible=A.visible,M.wireframe=A.wireframe,b===yn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=s.properties.get(M);D.light=T}return M}function v(E,A,T,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===yn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let F=t.update(E),O=E.material;if(Array.isArray(O)){let V=F.groups;for(let B=0,$=V.length;B<$;B++){let H=V[B],j=O[H.materialIndex];if(j&&j.visible){let it=_(E,j,b,M);E.onBeforeShadow(s,E,A,T,F,it,H),s.renderBufferDirect(T,null,F,it,E,H),E.onAfterShadow(s,E,A,T,F,it,H)}}}else if(O.visible){let V=_(E,O,b,M);E.onBeforeShadow(s,E,A,T,F,V,null),s.renderBufferDirect(T,null,F,V,E,null),E.onAfterShadow(s,E,A,T,F,V,null)}}let D=E.children;for(let F=0,O=D.length;F<O;F++)v(D[F],A,T,b,M)}function w(E){E.target.removeEventListener("dispose",w);for(let T in c){let b=c[T],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Q1={[tl]:el,[il]:rl,[nl]:ol,[ws]:sl,[el]:tl,[rl]:il,[ol]:nl,[sl]:ws};function tv(s,t){function e(){let U=!1,ht=new he,gt=null,Rt=new he(0,0,0,0);return{setMask:function(at){gt!==at&&!U&&(s.colorMask(at,at,at,at),gt=at)},setLocked:function(at){U=at},setClear:function(at,tt,Dt,ee,Ie){Ie===!0&&(at*=ee,tt*=ee,Dt*=ee),ht.set(at,tt,Dt,ee),Rt.equals(ht)===!1&&(s.clearColor(at,tt,Dt,ee),Rt.copy(ht))},reset:function(){U=!1,gt=null,Rt.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,gt=null,Rt=null,at=null;return{setReversed:function(tt){if(ht!==tt){let Dt=t.get("EXT_clip_control");tt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ht=tt;let ee=at;at=null,this.setClear(ee)}},getReversed:function(){return ht},setTest:function(tt){tt?st(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(tt){gt!==tt&&!U&&(s.depthMask(tt),gt=tt)},setFunc:function(tt){if(ht&&(tt=Q1[tt]),Rt!==tt){switch(tt){case tl:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case rl:s.depthFunc(s.GREATER);break;case ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){at!==tt&&(ht&&(tt=1-tt),s.clearDepth(tt),at=tt)},reset:function(){U=!1,gt=null,Rt=null,at=null,ht=!1}}}function n(){let U=!1,ht=null,gt=null,Rt=null,at=null,tt=null,Dt=null,ee=null,Ie=null;return{setTest:function(_e){U||(_e?st(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(_e){ht!==_e&&!U&&(s.stencilMask(_e),ht=_e)},setFunc:function(_e,Rn,pn){(gt!==_e||Rt!==Rn||at!==pn)&&(s.stencilFunc(_e,Rn,pn),gt=_e,Rt=Rn,at=pn)},setOp:function(_e,Rn,pn){(tt!==_e||Dt!==Rn||ee!==pn)&&(s.stencilOp(_e,Rn,pn),tt=_e,Dt=Rn,ee=pn)},setLocked:function(_e){U=_e},setClear:function(_e){Ie!==_e&&(s.clearStencil(_e),Ie=_e)},reset:function(){U=!1,ht=null,gt=null,Rt=null,at=null,tt=null,Dt=null,ee=null,Ie=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,w=null,E=null,A=new Ut(0,0,0),T=0,b=!1,M=null,C=null,D=null,F=null,O=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=$>=2);let j=null,it={},ft=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Qt=new he().fromArray(ft),me=new he().fromArray(Bt);function le(U,ht,gt,Rt){let at=new Uint8Array(4),tt=s.createTexture();s.bindTexture(U,tt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<gt;Dt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(ht+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return tt}let Z={};Z[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(ws),K(!1),J(vh),st(s.CULL_FACE),nt(Vn);function st(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ot(U,ht){return u[U]!==ht?(s.bindFramebuffer(U,ht),u[U]=ht,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ht),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function It(U,ht){let gt=d,Rt=!1;if(U){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));let at=U.textures;if(gt.length!==at.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Dt=at.length;tt<Dt;tt++)gt[tt]=s.COLOR_ATTACHMENT0+tt;gt.length=at.length,Rt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(gt)}function oe(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let Ce={[ns]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[df]:s.FUNC_REVERSE_SUBTRACT};Ce[pf]=s.MIN,Ce[mf]=s.MAX;let P={[gf]:s.ZERO,[Qa]:s.ONE,[xf]:s.SRC_COLOR,[Sa]:s.SRC_ALPHA,[wf]:s.SRC_ALPHA_SATURATE,[bf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[fr]:s.ONE_MINUS_SRC_ALPHA,[Mf]:s.ONE_MINUS_DST_COLOR,[_f]:s.ONE_MINUS_DST_ALPHA,[Sf]:s.CONSTANT_COLOR,[Ef]:s.ONE_MINUS_CONSTANT_COLOR,[Tf]:s.CONSTANT_ALPHA,[Af]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(U,ht,gt,Rt,at,tt,Dt,ee,Ie,_e){if(U===Vn){x===!0&&(At(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),U!==ja){if(U!==m||_e!==b){if((p!==ns||v!==ns)&&(s.blendEquation(s.FUNC_ADD),p=ns,v=ns),_e)switch(U){case Ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _h:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _h:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,w=null,E=null,A.set(0,0,0),T=0,m=U,b=_e}return}at=at||ht,tt=tt||gt,Dt=Dt||Rt,(ht!==p||at!==v)&&(s.blendEquationSeparate(Ce[ht],Ce[at]),p=ht,v=at),(gt!==y||Rt!==_||tt!==w||Dt!==E)&&(s.blendFuncSeparate(P[gt],P[Rt],P[tt],P[Dt]),y=gt,_=Rt,w=tt,E=Dt),(ee.equals(A)===!1||Ie!==T)&&(s.blendColor(ee.r,ee.g,ee.b,Ie),A.copy(ee),T=Ie),m=U,b=!1}function Q(U,ht){U.side===ti?At(s.CULL_FACE):st(s.CULL_FACE);let gt=U.side===ei;ht&&(gt=!gt),K(gt),U.blending===Ms&&U.transparent===!1?nt(Vn):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Rt=U.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function J(U){U!==hf?(st(s.CULL_FACE),U!==C&&(U===vh?s.cullFace(s.BACK):U===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),C=U}function pt(U){U!==D&&(B&&s.lineWidth(U),D=U)}function rt(U,ht,gt){U?(st(s.POLYGON_OFFSET_FILL),(F!==ht||O!==gt)&&(s.polygonOffset(ht,gt),F=ht,O=gt)):At(s.POLYGON_OFFSET_FILL)}function mt(U){U?st(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function te(U){U===void 0&&(U=s.TEXTURE0+V-1),j!==U&&(s.activeTexture(U),j=U)}function $t(U,ht,gt){gt===void 0&&(j===null?gt=s.TEXTURE0+V-1:gt=j);let Rt=it[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},it[gt]=Rt),(Rt.type!==U||Rt.texture!==ht)&&(j!==gt&&(s.activeTexture(gt),j=gt),s.bindTexture(U,ht||Z[U]),Rt.type=U,Rt.texture=ht)}function I(){let U=it[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){Qt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function Xt(U){me.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function kt(U,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let Rt=gt.get(U);Rt===void 0&&(Rt=s.getUniformBlockIndex(ht,U.name),gt.set(U,Rt))}function _t(U,ht){let Rt=c.get(ht).get(U);l.get(ht)!==Rt&&(s.uniformBlockBinding(ht,Rt,U.__bindingPointIndex),l.set(ht,Rt))}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,it={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,w=null,E=null,A=new Ut(0,0,0),T=0,b=!1,M=null,C=null,D=null,F=null,O=null,Qt.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:Ot,drawBuffers:It,useProgram:oe,setBlending:nt,setMaterial:Q,setFlipSided:K,setCullFace:J,setLineWidth:pt,setPolygonOffset:rt,setScissorTest:mt,activeTexture:te,bindTexture:$t,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:Lt,texImage3D:ot,updateUBOMapping:kt,uniformBlockBinding:_t,texStorage2D:dt,texStorage3D:Pt,texSubImage2D:X,texSubImage3D:et,compressedTexSubImage2D:q,compressedTexSubImage3D:Ft,scissor:wt,viewport:Xt,reset:ie}}function ev(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):io("canvas")}function x(I,S,z){let X=1,et=$t(I);if((et.width>z||et.height>z)&&(X=z/Math.max(et.width,et.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(X*et.width),Ft=Math.floor(X*et.height);u===void 0&&(u=g(q,Ft));let dt=S?g(q,Ft):u;return dt.width=q,dt.height=Ft,dt.getContext("2d").drawImage(I,0,0,q,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+q+"x"+Ft+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(I,S,z,X,et=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=S;if(S===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),S===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){let Ft=et?Qr:de.getTransfer(X);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=Ft===Me?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(I,S){let z;return I?S===null||S===_n||S===Ar?z=s.DEPTH24_STENCIL8:S===ji?z=s.DEPTH32F_STENCIL8:S===Tr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_n||S===Ar?z=s.DEPTH_COMPONENT24:S===ji?z=s.DEPTH_COMPONENT32F:S===Tr&&(z=s.DEPTH_COMPONENT16),z}function w(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ai&&I.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&h.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),M(S)}function T(I){let S=i.get(I);if(S.__webglInit===void 0)return;let z=I.source,X=f.get(z);if(X){let et=X[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(I),Object.keys(X).length===0&&f.delete(z)}i.remove(I)}function b(I){let S=i.get(I);s.deleteTexture(S.__webglTexture);let z=I.source,X=f.get(z);delete X[S.__cacheKey],o.memory.textures--}function M(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let et=0;et<S.__webglFramebuffer[X].length;et++)s.deleteFramebuffer(S.__webglFramebuffer[X][et]);else s.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)s.deleteFramebuffer(S.__webglFramebuffer[X]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=I.textures;for(let X=0,et=z.length;X<et;X++){let q=i.get(z[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[X])}i.remove(I)}let C=0;function D(){C=0}function F(){let I=C;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),C+=1,I}function O(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function V(I,S){let z=i.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,I,S);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function B(I,S){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Z(z,I,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function $(I,S){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Z(z,I,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function H(I,S){let z=i.get(I);if(I.version>0&&z.__version!==I.version){st(z,I,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let j={[dr]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},it={[Ai]:s.NEAREST,[kf]:s.NEAREST_MIPMAP_NEAREST,[Do]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[hl]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},ft={[Bf]:s.NEVER,[qf]:s.ALWAYS,[Hf]:s.LESS,[Dh]:s.LEQUAL,[Vf]:s.EQUAL,[Xf]:s.GEQUAL,[Gf]:s.GREATER,[Wf]:s.NOTEQUAL};function Bt(I,S){if(S.type===ji&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===hl||S.magFilter===Do||S.magFilter===Ki||S.minFilter===xi||S.minFilter===hl||S.minFilter===Do||S.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,j[S.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,j[S.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,j[S.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,it[S.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ai||S.minFilter!==Do&&S.minFilter!==Ki||S.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(I,S){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let X=S.source,et=f.get(X);et===void 0&&(et={},f.set(X,et));let q=O(S);if(q!==I.__cacheKey){et[q]===void 0&&(et[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[q].usedTimes++;let Ft=et[I.__cacheKey];Ft!==void 0&&(et[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&b(S)),I.__cacheKey=q,I.__webglTexture=et[q].texture}return z}function me(I,S,z){return Math.floor(Math.floor(I/z)/S)}function le(I,S,z,X){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,z,X,S.data);else{q.sort((ot,wt)=>ot.start-wt.start);let Ft=0;for(let ot=1;ot<q.length;ot++){let wt=q[Ft],Xt=q[ot],kt=wt.start+wt.count,_t=me(Xt.start,S.width,4),ie=me(wt.start,S.width,4);Xt.start<=kt+1&&_t===ie&&me(Xt.start+Xt.count-1,S.width,4)===_t?wt.count=Math.max(wt.count,Xt.start+Xt.count-wt.start):(++Ft,q[Ft]=Xt)}q.length=Ft+1;let dt=s.getParameter(s.UNPACK_ROW_LENGTH),Pt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let ot=0,wt=q.length;ot<wt;ot++){let Xt=q[ot],kt=Math.floor(Xt.start/4),_t=Math.ceil(Xt.count/4),ie=kt%S.width,U=Math.floor(kt/S.width),ht=_t,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,ie,U,ht,gt,z,X,S.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,dt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function Z(I,S,z){let X=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=s.TEXTURE_3D);let et=Qt(I,S),q=S.source;e.bindTexture(X,I.__webglTexture,s.TEXTURE0+z);let Ft=i.get(q);if(q.version!==Ft.__version||et===!0){e.activeTexture(s.TEXTURE0+z);let dt=de.getPrimaries(de.workingColorSpace),Pt=S.colorSpace===Gn?null:de.getPrimaries(S.colorSpace),Lt=S.colorSpace===Gn||dt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ot=x(S.image,!1,n.maxTextureSize);ot=te(S,ot);let wt=r.convert(S.format,S.colorSpace),Xt=r.convert(S.type),kt=_(S.internalFormat,wt,Xt,S.colorSpace,S.isVideoTexture);Bt(X,S);let _t,ie=S.mipmaps,U=S.isVideoTexture!==!0,ht=Ft.__version===void 0||et===!0,gt=q.dataReady,Rt=w(S,ot);if(S.isDepthTexture)kt=v(S.format===Rr,S.type),ht&&(U?e.texStorage2D(s.TEXTURE_2D,1,kt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,kt,ot.width,ot.height,0,wt,Xt,null));else if(S.isDataTexture)if(ie.length>0){U&&ht&&e.texStorage2D(s.TEXTURE_2D,Rt,kt,ie[0].width,ie[0].height);for(let at=0,tt=ie.length;at<tt;at++)_t=ie[at],U?gt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,wt,Xt,_t.data):e.texImage2D(s.TEXTURE_2D,at,kt,_t.width,_t.height,0,wt,Xt,_t.data);S.generateMipmaps=!1}else U?(ht&&e.texStorage2D(s.TEXTURE_2D,Rt,kt,ot.width,ot.height),gt&&le(S,ot,wt,Xt)):e.texImage2D(s.TEXTURE_2D,0,kt,ot.width,ot.height,0,wt,Xt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,kt,ie[0].width,ie[0].height,ot.depth);for(let at=0,tt=ie.length;at<tt;at++)if(_t=ie[at],S.format!==Ze)if(wt!==null)if(U){if(gt)if(S.layerUpdates.size>0){let Dt=Bh(_t.width,_t.height,S.format,S.type);for(let ee of S.layerUpdates){let Ie=_t.data.subarray(ee*Dt/_t.data.BYTES_PER_ELEMENT,(ee+1)*Dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,ee,_t.width,_t.height,1,wt,Ie)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,wt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,kt,_t.width,_t.height,ot.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,wt,Xt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,kt,_t.width,_t.height,ot.depth,0,wt,Xt,_t.data)}else{U&&ht&&e.texStorage2D(s.TEXTURE_2D,Rt,kt,ie[0].width,ie[0].height);for(let at=0,tt=ie.length;at<tt;at++)_t=ie[at],S.format!==Ze?wt!==null?U?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,wt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,at,kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,wt,Xt,_t.data):e.texImage2D(s.TEXTURE_2D,at,kt,_t.width,_t.height,0,wt,Xt,_t.data)}else if(S.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,kt,ot.width,ot.height,ot.depth),gt)if(S.layerUpdates.size>0){let at=Bh(ot.width,ot.height,S.format,S.type);for(let tt of S.layerUpdates){let Dt=ot.data.subarray(tt*at/ot.data.BYTES_PER_ELEMENT,(tt+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,wt,Xt,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,Xt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,ot.width,ot.height,ot.depth,0,wt,Xt,ot.data);else if(S.isData3DTexture)U?(ht&&e.texStorage3D(s.TEXTURE_3D,Rt,kt,ot.width,ot.height,ot.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,Xt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,kt,ot.width,ot.height,ot.depth,0,wt,Xt,ot.data);else if(S.isFramebufferTexture){if(ht)if(U)e.texStorage2D(s.TEXTURE_2D,Rt,kt,ot.width,ot.height);else{let at=ot.width,tt=ot.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,kt,at,tt,0,wt,Xt,null),at>>=1,tt>>=1}}else if(ie.length>0){if(U&&ht){let at=$t(ie[0]);e.texStorage2D(s.TEXTURE_2D,Rt,kt,at.width,at.height)}for(let at=0,tt=ie.length;at<tt;at++)_t=ie[at],U?gt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,wt,Xt,_t):e.texImage2D(s.TEXTURE_2D,at,kt,wt,Xt,_t);S.generateMipmaps=!1}else if(U){if(ht){let at=$t(ot);e.texStorage2D(s.TEXTURE_2D,Rt,kt,at.width,at.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Xt,ot)}else e.texImage2D(s.TEXTURE_2D,0,kt,wt,Xt,ot);m(S)&&p(X),Ft.__version=q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function st(I,S,z){if(S.image.length!==6)return;let X=Qt(I,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let q=i.get(et);if(et.version!==q.__version||X===!0){e.activeTexture(s.TEXTURE0+z);let Ft=de.getPrimaries(de.workingColorSpace),dt=S.colorSpace===Gn?null:de.getPrimaries(S.colorSpace),Pt=S.colorSpace===Gn||Ft===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!Lt&&!ot?wt[tt]=x(S.image[tt],!0,n.maxCubemapSize):wt[tt]=ot?S.image[tt].image:S.image[tt],wt[tt]=te(S,wt[tt]);let Xt=wt[0],kt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),ie=_(S.internalFormat,kt,_t,S.colorSpace),U=S.isVideoTexture!==!0,ht=q.__version===void 0||X===!0,gt=et.dataReady,Rt=w(S,Xt);Bt(s.TEXTURE_CUBE_MAP,S);let at;if(Lt){U&&ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,ie,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){at=wt[tt].mipmaps;for(let Dt=0;Dt<at.length;Dt++){let ee=at[Dt];S.format!==Ze?kt!==null?U?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,ee.width,ee.height,kt,ee.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,ie,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,ee.width,ee.height,kt,_t,ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,ie,ee.width,ee.height,0,kt,_t,ee.data)}}}else{if(at=S.mipmaps,U&&ht){at.length>0&&Rt++;let tt=$t(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,ie,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,kt,_t,wt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,wt[tt].width,wt[tt].height,0,kt,_t,wt[tt].data);for(let Dt=0;Dt<at.length;Dt++){let Ie=at[Dt].image[tt].image;U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,Ie.width,Ie.height,kt,_t,Ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,ie,Ie.width,Ie.height,0,kt,_t,Ie.data)}}else{U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,kt,_t,wt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,kt,_t,wt[tt]);for(let Dt=0;Dt<at.length;Dt++){let ee=at[Dt];U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,kt,_t,ee.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,ie,kt,_t,ee.image[tt])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),q.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function At(I,S,z,X,et,q){let Ft=r.convert(z.format,z.colorSpace),dt=r.convert(z.type),Pt=_(z.internalFormat,Ft,dt,z.colorSpace),Lt=i.get(S),ot=i.get(z);if(ot.__renderTarget=S,!Lt.__hasExternalTextures){let wt=Math.max(1,S.width>>q),Xt=Math.max(1,S.height>>q);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,q,Pt,wt,Xt,S.depth,0,Ft,dt,null):e.texImage2D(et,q,Pt,wt,Xt,0,Ft,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,et,ot.__webglTexture,0,pt(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,et,ot.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(I,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),S.depthBuffer){let X=S.depthTexture,et=X&&X.isDepthTexture?X.type:null,q=v(S.stencilBuffer,et),Ft=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=pt(S);rt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,q,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ft,s.RENDERBUFFER,I)}else{let X=S.textures;for(let et=0;et<X.length;et++){let q=X[et],Ft=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),Pt=_(q.internalFormat,Ft,dt,q.colorSpace),Lt=pt(S);z&&rt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Pt,S.width,S.height):rt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Pt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let et=X.__webglTexture,q=pt(S);if(S.depthTexture.format===pr)rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(S.depthTexture.format===Rr)rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function oe(I){let S=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",et)};X.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=X}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?It(S.__webglFramebuffer[0],I):It(S.__webglFramebuffer,I)}else if(z){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=s.createRenderbuffer(),Ot(S.__webglDepthbuffer[X],I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,q)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Ot(S.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(I,S,z){let X=i.get(I);S!==void 0&&At(X.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&oe(I)}function P(I){let S=I.texture,z=i.get(I),X=i.get(S);I.addEventListener("dispose",A);let et=I.textures,q=I.isWebGLCubeRenderTarget===!0,Ft=et.length>1;if(Ft||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=S.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[dt]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)z.__webglFramebuffer[dt][Pt]=s.createFramebuffer()}else z.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)z.__webglFramebuffer[dt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ft)for(let dt=0,Pt=et.length;dt<Pt;dt++){let Lt=i.get(et[dt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&rt(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let Pt=et[dt];z.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[dt]);let Lt=r.convert(Pt.format,Pt.colorSpace),ot=r.convert(Pt.type),wt=_(Pt.internalFormat,Lt,ot,Pt.colorSpace,I.isXRRenderTarget===!0),Xt=pt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,wt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,z.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ot(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)At(z.__webglFramebuffer[dt][Pt],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Pt);else At(z.__webglFramebuffer[dt],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let dt=0,Pt=et.length;dt<Pt;dt++){let Lt=et[dt],ot=i.get(Lt),wt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,ot.__webglTexture),Bt(wt,Lt),At(z.__webglFramebuffer,I,Lt,s.COLOR_ATTACHMENT0+dt,wt,0),m(Lt)&&p(wt)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,X.__webglTexture),Bt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)At(z.__webglFramebuffer[Pt],I,S,s.COLOR_ATTACHMENT0,dt,Pt);else At(z.__webglFramebuffer,I,S,s.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}I.depthBuffer&&oe(I)}function nt(I){let S=I.textures;for(let z=0,X=S.length;z<X;z++){let et=S[z];if(m(et)){let q=y(I),Ft=i.get(et).__webglTexture;e.bindTexture(q,Ft),p(q),e.unbindTexture()}}}let Q=[],K=[];function J(I){if(I.samples>0){if(rt(I)===!1){let S=I.textures,z=I.width,X=I.height,et=s.COLOR_BUFFER_BIT,q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=i.get(I),dt=S.length>1;if(dt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Pt=I.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);let ot=i.get(S[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,z,X,0,0,z,X,et,s.NEAREST),l===!0&&(Q.length=0,K.length=0,Q.push(s.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Q.push(q),K.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);let ot=i.get(S[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function pt(I){return Math.min(n.maxSamples,I.samples)}function rt(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function mt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function te(I,S){let z=I.colorSpace,X=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Ss&&z!==Gn&&(de.getTransfer(z)===Me?(X!==Ze||et!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=P,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=At,this.useMultisampledRTT=rt}function iv(s,t){function e(i,n=Gn){let r,o=de.getTransfer(n);if(i===_i)return s.UNSIGNED_BYTE;if(i===fl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return s.BYTE;if(i===Th)return s.SHORT;if(i===Tr)return s.UNSIGNED_SHORT;if(i===ul)return s.INT;if(i===_n)return s.UNSIGNED_INT;if(i===ji)return s.FLOAT;if(i===Vi)return s.HALF_FLOAT;if(i===Ch)return s.ALPHA;if(i===Ih)return s.RGB;if(i===Ze)return s.RGBA;if(i===pr)return s.DEPTH_COMPONENT;if(i===Rr)return s.DEPTH_STENCIL;if(i===Cr)return s.RED;if(i===pl)return s.RED_INTEGER;if(i===Ph)return s.RG;if(i===ml)return s.RG_INTEGER;if(i===gl)return s.RGBA_INTEGER;if(i===Uo||i===No||i===Fo||i===ko)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===vl||i===yl||i===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===Ml||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===Ml)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===Ol||i===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:nv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Fn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Qh,p={},y=e.getContextAttributes(),_=null,v=null,w=[],E=[],A=new ct,T=null,b=new qe;b.viewport=new he;let M=new qe;M.viewport=new he;let C=[b,M],D=new Ja,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=w[Z];return st===void 0&&(st=new yr,w[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=w[Z];return st===void 0&&(st=new yr,w[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=w[Z];return st===void 0&&(st=new yr,w[Z]=st),st.getHandSpace()};function V(Z){let st=E.indexOf(Z.inputSource);if(st===-1)return;let At=w[st];At!==void 0&&(At.update(Z.inputSource,Z.frame,c||o),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",$);for(let Z=0;Z<w.length;Z++){let st=E[Z];st!==null&&(E[Z]=null,w[Z].disconnect(st))}F=null,O=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(_),d=null,f=null,u=null,n=null,v=null,le.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",B),n.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ot=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Rr:pr,Ot=y.stencil?Ar:_n);let oe={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(oe),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new li(f.textureWidth,f.textureHeight,{format:Ze,type:_i,depthTexture:new Is(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,At),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new li(d.framebufferWidth,d.framebufferHeight,{format:Ze,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),le.setContext(n),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let st=0;st<Z.removed.length;st++){let At=Z.removed[st],Ot=E.indexOf(At);Ot>=0&&(E[Ot]=null,w[Ot].disconnect(At))}for(let st=0;st<Z.added.length;st++){let At=Z.added[st],Ot=E.indexOf(At);if(Ot===-1){for(let oe=0;oe<w.length;oe++)if(oe>=E.length){E.push(At),Ot=oe;break}else if(E[oe]===null){E[oe]=At,Ot=oe;break}if(Ot===-1)break}let It=w[Ot];It&&It.connect(At)}}let H=new L,j=new L;function it(Z,st,At){H.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(At.matrixWorld);let Ot=H.distanceTo(j),It=st.projectionMatrix.elements,oe=At.projectionMatrix.elements,Ce=It[14]/(It[10]-1),P=It[14]/(It[10]+1),nt=(It[9]+1)/It[5],Q=(It[9]-1)/It[5],K=(It[8]-1)/It[0],J=(oe[8]+1)/oe[0],pt=Ce*K,rt=Ce*J,mt=Ot/(-K+J),te=mt*-K;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(te),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let $t=Ce+mt,I=P+mt,S=pt-te,z=rt+(Ot-te),X=nt*P/I*$t,et=Q*P/I*$t;Z.projectionMatrix.makePerspective(S,z,X,et,$t,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let st=Z.near,At=Z.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(At=m.depthFar)),D.near=M.near=b.near=st,D.far=M.far=b.far=At,(F!==D.near||O!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=Z.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Ot=Z.parent,It=D.cameras;ft(D,Ot);for(let oe=0;oe<It.length;oe++)ft(It[oe],Ot);It.length===2?it(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),Bt(Z,D,Ot)};function Bt(Z,st,At){At===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=eo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let Qt=null;function me(Z,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ot=!1;At.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let P=0;P<At.length;P++){let nt=At[P],Q=null;if(d!==null)Q=d.getViewport(nt);else{let J=u.getViewSubImage(f,nt);Q=J.viewport,P===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let K=C[P];K===void 0&&(K=new qe,K.layers.enable(P),K.viewport=new he,C[P]=K),K.matrix.fromArray(nt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(nt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),P===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(K)}let It=n.enabledFeatures;if(It&&It.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(At[0]);P&&P.isValid&&P.texture&&m.init(P,n.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<At.length;P++){let nt=At[P].camera;if(nt){let Q=p[nt];Q||(Q=new po,p[nt]=Q);let K=u.getCameraImage(nt);Q.sourceTexture=K}}}}for(let At=0;At<w.length;At++){let Ot=E[At],It=w[At];Ot!==null&&It!==void 0&&It.update(Ot,st,c||o)}Qt&&Qt(Z,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let le=new Ed;le.setAnimationLoop(me),this.setAnimationLoop=function(Z){Qt=Z},this.dispose=function(){}}},Bs=new yi,rv=new Gt;function ov(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ei&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ei&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Bs.copy(v),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(Bs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ei&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function av(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function c(y,_){let v=n[y.id];v===void 0&&(g(y),v=h(y),n[y.id]=v,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let v=s.createBuffer(),w=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=n[y.id],v=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,A=v.length;E<A;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=T.length;b<M;b++){let C=T[b];if(d(C,E,b,w)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],O=0;for(let V=0;V<F.length;V++){let B=F[V],$=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,D+O,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,v,w){let E=y.value,A=_+"_"+v;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let T=w[A];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return w[A]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(y){let _=y.uniforms,v=0,w=16;for(let A=0,T=_.length;A<T;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,C=b.length;M<C;M++){let D=b[M],F=Array.isArray(D.value)?D.value:[D.value];for(let O=0,V=F.length;O<V;O++){let B=F[O],$=x(B),H=v%w,j=H%$.boundary,it=H+j;v+=j,it!==0&&w-it<$.storage&&(v+=w-it),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=$.storage}}}let E=v%w;return E>0&&(v+=w-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var Kl=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=ki;let E=0,A=0,T=null,b=-1,M=null,C=new he,D=new he,F=null,O=new Ut(0),V=0,B=e.width,$=e.height,H=1,j=null,it=null,ft=new he(0,0,B,$),Bt=new he(0,0,B,$),Qt=!1,me=new _r,le=!1,Z=!1,st=new Gt,At=new L,Ot=new he,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Ce(){return T===null?H:1}let P=i;function nt(R,N){return e.getContext(R,N)}try{let R={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let N="webgl2";if(P=nt(N,R),P===null)throw nt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,K,J,pt,rt,mt,te,$t,I,S,z,X,et,q,Ft,dt,Pt,Lt,ot,wt,Xt,kt,_t,ie;function U(){Q=new Ex(P),Q.init(),kt=new iv(P,Q),K=new vx(P,Q,t,kt),J=new tv(P,Q),K.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),pt=new Rx(P),rt=new H1,mt=new ev(P,Q,J,rt,K,kt,pt),te=new _x(v),$t=new Sx(v),I=new Um(P),_t=new gx(P,I),S=new Tx(P,I,pt,_t),z=new Ix(P,S,I,pt),ot=new Cx(P,K,mt),dt=new yx(rt),X=new B1(v,te,$t,Q,K,_t,dt),et=new ov(v,rt),q=new G1,Ft=new Z1(Q),Lt=new mx(v,te,$t,J,z,d,l),Pt=new j1(v,z,K),ie=new av(P,pt,K,J),wt=new xx(P,Q,pt),Xt=new Ax(P,Q,pt),pt.programs=X.programs,v.capabilities=K,v.extensions=Q,v.properties=rt,v.renderLists=q,v.shadowMap=Pt,v.state=J,v.info=pt}U();let ht=new tu(v,P);this.xr=ht,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(B,$,!1))},this.getSize=function(R){return R.set(B,$)},this.setSize=function(R,N,G=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,$=N,e.width=Math.floor(R*H),e.height=Math.floor(N*H),G===!0&&(e.style.width=R+"px",e.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(B*H,$*H).floor()},this.setDrawingBufferSize=function(R,N,G){B=R,$=N,H=G,e.width=Math.floor(R*G),e.height=Math.floor(N*G),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,N,G,W){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,N,G,W),J.viewport(C.copy(ft).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,N,G,W){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,N,G,W),J.scissor(D.copy(Bt).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){J.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,G=!0){let W=0;if(R){let k=!1;if(T!==null){let lt=T.texture.format;k=lt===gl||lt===ml||lt===pl}if(k){let lt=T.texture.type,bt=lt===_i||lt===_n||lt===Tr||lt===Ar||lt===fl||lt===dl,Ct=Lt.getClearColor(),Tt=Lt.getClearAlpha(),Wt=Ct.r,qt=Ct.g,Ht=Ct.b;bt?(g[0]=Wt,g[1]=qt,g[2]=Ht,g[3]=Tt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Wt,x[1]=qt,x[2]=Ht,x[3]=Tt,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Lt.dispose(),q.dispose(),Ft.dispose(),rt.dispose(),te.dispose(),$t.dispose(),z.dispose(),_t.dispose(),ie.dispose(),X.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",pn),ht.removeEventListener("sessionend",bu),ps.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=pt.autoReset,N=Pt.enabled,G=Pt.autoUpdate,W=Pt.needsUpdate,k=Pt.type;U(),pt.autoReset=R,Pt.enabled=N,Pt.autoUpdate=G,Pt.needsUpdate=W,Pt.type=k}function at(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tt(R){let N=R.target;N.removeEventListener("dispose",tt),Dt(N)}function Dt(R){ee(R),rt.remove(R)}function ee(R){let N=rt.get(R).programs;N!==void 0&&(N.forEach(function(G){X.releaseProgram(G)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,G,W,k,lt){N===null&&(N=It);let bt=k.isMesh&&k.matrixWorld.determinant()<0,Ct=xp(R,N,G,W,k);J.setMaterial(W,bt);let Tt=G.index,Wt=1;if(W.wireframe===!0){if(Tt=S.getWireframeAttribute(G),Tt===void 0)return;Wt=2}let qt=G.drawRange,Ht=G.attributes.position,ae=qt.start*Wt,we=(qt.start+qt.count)*Wt;lt!==null&&(ae=Math.max(ae,lt.start*Wt),we=Math.min(we,(lt.start+lt.count)*Wt)),Tt!==null?(ae=Math.max(ae,0),we=Math.min(we,Tt.count)):Ht!=null&&(ae=Math.max(ae,0),we=Math.min(we,Ht.count));let Be=we-ae;if(Be<0||Be===1/0)return;_t.setup(k,W,Ct,G,Tt);let Pe,Re=wt;if(Tt!==null&&(Pe=I.get(Tt),Re=Xt,Re.setIndex(Pe)),k.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*Ce()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(k.isLine){let Vt=W.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*Ce()),k.isLineSegments?Re.setMode(P.LINES):k.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else k.isPoints?Re.setMode(P.POINTS):k.isSprite&&Re.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Re.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Vt=k._multiDrawStarts,Fe=k._multiDrawCounts,ge=k._multiDrawCount,Di=Tt?I.get(Tt).bytesPerElement:1,Ks=rt.get(W).currentProgram.getUniforms();for(let Ui=0;Ui<ge;Ui++)Ks.setValue(P,"_gl_DrawID",Ui),Re.render(Vt[Ui]/Di,Fe[Ui])}else if(k.isInstancedMesh)Re.renderInstances(ae,Be,k.count);else if(G.isInstancedBufferGeometry){let Vt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fe=Math.min(G.instanceCount,Vt);Re.renderInstances(ae,Be,Fe)}else Re.render(ae,Be)};function Ie(R,N,G){R.transparent===!0&&R.side===ti&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,Ko(R,N,G),R.side=on,R.needsUpdate=!0,Ko(R,N,G),R.side=ti):Ko(R,N,G)}this.compile=function(R,N,G=null){G===null&&(G=R),p=Ft.get(G),p.init(N),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),R!==G&&R.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){let Ct=lt[bt];Ie(Ct,G,k),W.add(Ct)}else Ie(lt,G,k),W.add(lt)}),p=_.pop(),W},this.compileAsync=function(R,N,G=null){let W=this.compile(R,N,G);return new Promise(k=>{function lt(){if(W.forEach(function(bt){rt.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){k(R);return}setTimeout(lt,10)}Q.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let _e=null;function Rn(R){_e&&_e(R)}function pn(){ps.stop()}function bu(){ps.start()}let ps=new Ed;ps.setAnimationLoop(Rn),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(R){_e=R,ht.setAnimationLoop(R),R===null?ps.stop():ps.start()},ht.addEventListener("sessionstart",pn),ht.addEventListener("sessionend",bu),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(N),N=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,N,T),p=Ft.get(R,_.length),p.init(N),_.push(p),st.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),me.setFromProjectionMatrix(st,rn,N.reversedDepth),Z=this.localClippingEnabled,le=dt.init(this.clippingPlanes,Z),m=q.get(R,y.length),m.init(),y.push(m),ht.enabled===!0&&ht.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&Ec(lt,N,-1/0,v.sortObjects)}Ec(R,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,it),oe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,oe&&Lt.addToRenderList(m,R),this.info.render.frame++,le===!0&&dt.beginShadows();let G=p.state.shadowsArray;Pt.render(G,R,N),le===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){let lt=N.cameras;if(k.length>0)for(let bt=0,Ct=lt.length;bt<Ct;bt++){let Tt=lt[bt];wu(W,k,R,Tt)}oe&&Lt.render(R);for(let bt=0,Ct=lt.length;bt<Ct;bt++){let Tt=lt[bt];Mu(m,R,Tt,Tt.viewport)}}else k.length>0&&wu(W,k,R,N),oe&&Lt.render(R),Mu(m,R,N);T!==null&&A===0&&(mt.updateMultisampleRenderTarget(T),mt.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,N),_t.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],le===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ec(R,N,G,W){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)G=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){W&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let bt=z.update(R),Ct=R.material;Ct.visible&&m.push(R,bt,Ct,G,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let bt=z.update(R),Ct=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Ct)){let Tt=bt.groups;for(let Wt=0,qt=Tt.length;Wt<qt;Wt++){let Ht=Tt[Wt],ae=Ct[Ht.materialIndex];ae&&ae.visible&&m.push(R,bt,ae,G,Ot.z,Ht)}}else Ct.visible&&m.push(R,bt,Ct,G,Ot.z,null)}}let lt=R.children;for(let bt=0,Ct=lt.length;bt<Ct;bt++)Ec(lt[bt],N,G,W)}function Mu(R,N,G,W){let k=R.opaque,lt=R.transmissive,bt=R.transparent;p.setupLightsView(G),le===!0&&dt.setGlobalState(v.clippingPlanes,G),W&&J.viewport(C.copy(W)),k.length>0&&Jo(k,N,G),lt.length>0&&Jo(lt,N,G),bt.length>0&&Jo(bt,N,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function wu(R,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Vi:_i,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],bt=W.viewport||C;lt.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);let Ct=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(O),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Lt.render(G);let qt=v.toneMapping;v.toneMapping=ln;let Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),le===!0&&dt.setGlobalState(v.clippingPlanes,W),Jo(R,G,W),mt.updateMultisampleRenderTarget(lt),mt.updateRenderTargetMipmap(lt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let we=0,Be=N.length;we<Be;we++){let Pe=N[we],Re=Pe.object,Vt=Pe.geometry,Fe=Pe.material,ge=Pe.group;if(Fe.side===ti&&Re.layers.test(W.layers)){let Di=Fe.side;Fe.side=ei,Fe.needsUpdate=!0,Su(Re,G,W,Vt,Fe,ge),Fe.side=Di,Fe.needsUpdate=!0,ae=!0}}ae===!0&&(mt.updateMultisampleRenderTarget(lt),mt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Ct,Tt,Wt),v.setClearColor(O,V),Ht!==void 0&&(W.viewport=Ht),v.toneMapping=qt}function Jo(R,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let k=0,lt=R.length;k<lt;k++){let bt=R[k],Ct=bt.object,Tt=bt.geometry,Wt=bt.group,qt=bt.material;qt.allowOverride===!0&&W!==null&&(qt=W),Ct.layers.test(G.layers)&&Su(Ct,N,G,Tt,qt,Wt)}}function Su(R,N,G,W,k,lt){R.onBeforeRender(v,N,G,W,k,lt),R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(v,N,G,W,R,lt),k.transparent===!0&&k.side===ti&&k.forceSinglePass===!1?(k.side=ei,k.needsUpdate=!0,v.renderBufferDirect(G,N,W,k,R,lt),k.side=on,k.needsUpdate=!0,v.renderBufferDirect(G,N,W,k,R,lt),k.side=ti):v.renderBufferDirect(G,N,W,k,R,lt),R.onAfterRender(v,N,G,W,k,lt)}function Ko(R,N,G){N.isScene!==!0&&(N=It);let W=rt.get(R),k=p.state.lights,lt=p.state.shadowsArray,bt=k.state.version,Ct=X.getParameters(R,k.state,lt,N,G),Tt=X.getProgramCacheKey(Ct),Wt=W.programs;W.environment=R.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(R.isMeshStandardMaterial?$t:te).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",tt),Wt=new Map,W.programs=Wt);let qt=Wt.get(Tt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===bt)return Tu(R,Ct),qt}else Ct.uniforms=X.getUniforms(R),R.onBeforeCompile(Ct,v),qt=X.acquireProgram(Ct,Tt),Wt.set(Tt,qt),W.uniforms=Ct.uniforms;let Ht=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),Tu(R,Ct),W.needsLights=yp(R),W.lightsStateVersion=bt,W.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function Eu(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Tu(R,N){let G=rt.get(R);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function xp(R,N,G,W,k){N.isScene!==!0&&(N=It),mt.resetTextureUnits();let lt=N.fog,bt=W.isMeshStandardMaterial?N.environment:null,Ct=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ss,Tt=(W.isMeshStandardMaterial?$t:te).get(W.envMap||bt),Wt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,we=!!G.morphAttributes.color,Be=ln;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Be=v.toneMapping);let Pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Re=Pe!==void 0?Pe.length:0,Vt=rt.get(W),Fe=p.state.lights;if(le===!0&&(Z===!0||R!==M)){let mi=R===M&&W.id===b;dt.setState(W,R,mi)}let ge=!1;W.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Fe.state.version||Vt.outputColorSpace!==Ct||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==Tt||W.fog===!0&&Vt.fog!==lt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==dt.numPlanes||Vt.numIntersection!==dt.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ht||Vt.morphNormals!==ae||Vt.morphColors!==we||Vt.toneMapping!==Be||Vt.morphTargetsCount!==Re)&&(ge=!0):(ge=!0,Vt.__version=W.version);let Di=Vt.currentProgram;ge===!0&&(Di=Ko(W,N,k));let Ks=!1,Ui=!1,Hr=!1,ke=Di.getUniforms(),Yi=Vt.uniforms;if(J.useProgram(Di.program)&&(Ks=!0,Ui=!0,Hr=!0),W.id!==b&&(b=W.id,Ui=!0),Ks||M!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ke.setValue(P,"projectionMatrix",R.projectionMatrix),ke.setValue(P,"viewMatrix",R.matrixWorldInverse);let Ti=ke.map.cameraPosition;Ti!==void 0&&Ti.setValue(P,At.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&ke.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ke.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ui=!0,Hr=!0)}if(k.isSkinnedMesh){ke.setOptional(P,k,"bindMatrix"),ke.setOptional(P,k,"bindMatrixInverse");let mi=k.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),ke.setValue(P,"boneTexture",mi.boneTexture,mt))}k.isBatchedMesh&&(ke.setOptional(P,k,"batchingTexture"),ke.setValue(P,"batchingTexture",k._matricesTexture,mt),ke.setOptional(P,k,"batchingIdTexture"),ke.setValue(P,"batchingIdTexture",k._indirectTexture,mt),ke.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ke.setValue(P,"batchingColorTexture",k._colorsTexture,mt));let $i=G.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&ot.update(k,G,Di),(Ui||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,ke.setValue(P,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Yi.envMap.value=Tt,Yi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Yi.envMapIntensity.value=N.environmentIntensity),Ui&&(ke.setValue(P,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&vp(Yi,Hr),lt&&W.fog===!0&&et.refreshFogUniforms(Yi,lt),et.refreshMaterialUniforms(Yi,W,H,$,p.state.transmissionRenderTarget[R.id]),Lr.upload(P,Eu(Vt),Yi,mt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lr.upload(P,Eu(Vt),Yi,mt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ke.setValue(P,"center",k.center),ke.setValue(P,"modelViewMatrix",k.modelViewMatrix),ke.setValue(P,"normalMatrix",k.normalMatrix),ke.setValue(P,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mi=W.uniformsGroups;for(let Ti=0,Tc=mi.length;Ti<Tc;Ti++){let ms=mi[Ti];ie.update(ms,Di),ie.bind(ms,Di)}}return Di}function vp(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function yp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,N,G){let W=rt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),rt.get(R.texture).__webglTexture=N,rt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){let G=rt.get(R);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let _p=P.createFramebuffer();this.setRenderTarget=function(R,N=0,G=0){T=R,E=N,A=G;let W=!0,k=null,lt=!1,bt=!1;if(R){let Tt=rt.get(R);if(Tt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Tt.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)mt.rebindTextures(R,rt.get(R.texture).__webglTexture,rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ht=R.depthTexture;if(Tt.__boundDepthTexture!==Ht){if(Ht!==null&&rt.has(Ht)&&(R.width!==Ht.image.width||R.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);let qt=rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?k=qt[N][G]:k=qt[N],lt=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?k=rt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[G]:k=qt,C.copy(R.viewport),D.copy(R.scissor),F=R.scissorTest}else C.copy(ft).multiplyScalar(H).floor(),D.copy(Bt).multiplyScalar(H).floor(),F=Qt;if(G!==0&&(k=_p),J.bindFramebuffer(P.FRAMEBUFFER,k)&&W&&J.drawBuffers(R,k),J.viewport(C),J.scissor(D),J.setScissorTest(F),lt){let Tt=rt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,G)}else if(bt){let Tt=N;for(let Wt=0;Wt<R.textures.length;Wt++){let qt=rt.get(R.textures[Wt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,G,Tt)}}else if(R!==null&&G!==0){let Tt=rt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(R,N,G,W,k,lt,bt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){J.bindFramebuffer(P.FRAMEBUFFER,Tt);try{let Wt=R.textures[Ct],qt=Wt.format,Ht=Wt.type;if(!K.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-W&&G>=0&&G<=R.height-k&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ct),P.readPixels(N,G,W,k,kt.convert(qt),kt.convert(Ht),lt))}finally{let Wt=T!==null?rt.get(T).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,N,G,W,k,lt,bt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(N>=0&&N<=R.width-W&&G>=0&&G<=R.height-k){J.bindFramebuffer(P.FRAMEBUFFER,Tt);let Wt=R.textures[Ct],qt=Wt.format,Ht=Wt.type;if(!K.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ct),P.readPixels(N,G,W,k,kt.convert(qt),kt.convert(Ht),0);let we=T!==null?rt.get(T).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,we);let Be=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $f(P,Be,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(ae),P.deleteSync(Be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,G=0){let W=Math.pow(2,-G),k=Math.floor(R.image.width*W),lt=Math.floor(R.image.height*W),bt=N!==null?N.x:0,Ct=N!==null?N.y:0;mt.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,bt,Ct,k,lt),J.unbindTexture()};let bp=P.createFramebuffer(),Mp=P.createFramebuffer();this.copyTextureToTexture=function(R,N,G=null,W=null,k=0,lt=null){lt===null&&(k!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=k,k=0):lt=0);let bt,Ct,Tt,Wt,qt,Ht,ae,we,Be,Pe=R.isCompressedTexture?R.mipmaps[lt]:R.image;if(G!==null)bt=G.max.x-G.min.x,Ct=G.max.y-G.min.y,Tt=G.isBox3?G.max.z-G.min.z:1,Wt=G.min.x,qt=G.min.y,Ht=G.isBox3?G.min.z:0;else{let $i=Math.pow(2,-k);bt=Math.floor(Pe.width*$i),Ct=Math.floor(Pe.height*$i),R.isDataArrayTexture?Tt=Pe.depth:R.isData3DTexture?Tt=Math.floor(Pe.depth*$i):Tt=1,Wt=0,qt=0,Ht=0}W!==null?(ae=W.x,we=W.y,Be=W.z):(ae=0,we=0,Be=0);let Re=kt.convert(N.format),Vt=kt.convert(N.type),Fe;N.isData3DTexture?(mt.setTexture3D(N,0),Fe=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(mt.setTexture2DArray(N,0),Fe=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(N,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let ge=P.getParameter(P.UNPACK_ROW_LENGTH),Di=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ks=P.getParameter(P.UNPACK_SKIP_PIXELS),Ui=P.getParameter(P.UNPACK_SKIP_ROWS),Hr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);let ke=R.isDataArrayTexture||R.isData3DTexture,Yi=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){let $i=rt.get(R),mi=rt.get(N),Ti=rt.get($i.__renderTarget),Tc=rt.get(mi.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Ti.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tc.__webglFramebuffer);for(let ms=0;ms<Tt;ms++)ke&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rt.get(R).__webglTexture,k,Ht+ms),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rt.get(N).__webglTexture,lt,Be+ms)),P.blitFramebuffer(Wt,qt,bt,Ct,ae,we,bt,Ct,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||rt.has(R)){let $i=rt.get(R),mi=rt.get(N);J.bindFramebuffer(P.READ_FRAMEBUFFER,bp),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mp);for(let Ti=0;Ti<Tt;Ti++)ke?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$i.__webglTexture,k,Ht+Ti):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$i.__webglTexture,k),Yi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mi.__webglTexture,lt,Be+Ti):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mi.__webglTexture,lt),k!==0?P.blitFramebuffer(Wt,qt,bt,Ct,ae,we,bt,Ct,P.COLOR_BUFFER_BIT,P.NEAREST):Yi?P.copyTexSubImage3D(Fe,lt,ae,we,Be+Ti,Wt,qt,bt,Ct):P.copyTexSubImage2D(Fe,lt,ae,we,Wt,qt,bt,Ct);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Yi?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Fe,lt,ae,we,Be,bt,Ct,Tt,Re,Vt,Pe.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,lt,ae,we,Be,bt,Ct,Tt,Re,Pe.data):P.texSubImage3D(Fe,lt,ae,we,Be,bt,Ct,Tt,Re,Vt,Pe):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,lt,ae,we,bt,Ct,Re,Vt,Pe.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,lt,ae,we,Pe.width,Pe.height,Re,Pe.data):P.texSubImage2D(P.TEXTURE_2D,lt,ae,we,bt,Ct,Re,Vt,Pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Di),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ui),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Hr),lt===0&&N.generateMipmaps&&P.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(R){rt.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,J.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var hi=96,ce=48,cn=256,De=512,xt=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),St=(s,t,e)=>s+(t-s)*e,Wi=(s,t,e)=>(e=xt((e-s)/(t-s)),e*e*(3-2*e));function ii(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Oo=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Ur(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i;return n=n*n*(3-2*n),r=r*r*(3-2*r),St(St(Oo(e,i),Oo(e+1,i),n),St(Oo(e,i+1),Oo(e+1,i+1),n),r)}var iu=(s,t)=>Ur(s,t)*.55+Ur(s*2.1+7,t*2.1+3)*.29+Ur(s*4.3+1,t*4.3+9)*.16;function lv(){let t=new Uint8Array(262144),e=new Float32Array(4096),i=ii(91);for(let l=0;l<4096;l++)e[l]=i();let n=(l,c,h,u)=>e[(l%h+h)%h+(c%h+h)%h*61+u*977&4095],r=(l,c,h,u)=>{let f=Math.floor(l),d=Math.floor(c),g=l-f,x=c-d;return g=g*g*(3-2*g),x=x*x*(3-2*x),St(St(n(f,d,h,u),n(f+1,d,h,u),g),St(n(f,d+1,h,u),n(f+1,d+1,h,u),g),x)},o=(l,c,h)=>r(l*4,c*4,4,h)*.46+r(l*8,c*8,8,h+1)*.27+r(l*16,c*16,16,h+2)*.17+r(l*32,c*32,32,h+3)*.1,a=9;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=c/256,u=l/256,f=(l*256+c)*4,d=h*a+(o(h,u,20)-.5)*1.1,g=u*a+(o(h,u,30)-.5)*1.1,x=9,m=9,p=Math.floor(d),y=Math.floor(g);for(let _=-1;_<2;_++)for(let v=-1;v<2;v++){let w=p+v,E=y+_,A=Math.hypot(w+n(w,E,a,5)-d,E+n(w,E,a,6)-g);A<x?(m=x,x=A):A<m&&(m=A)}t[f]=xt((o(h,u,1)-.5)*1.75+.5)*255,t[f+1]=xt((o(h,u,11)-.5)*1.75+.5)*255,t[f+2]=xt((m-x)*1.25)*255,t[f+3]=(r(h*64,u*64,64,3)*.5+r(h*128,u*128,128,4)*.5)*255}return Id(t,256)}function Id(s,t){let e=new Oi(s,t,t,Ze);return e.wrapS=e.wrapT=dr,e.magFilter=xi,e.minFilter=Ki,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function cv(){let t=new Uint8Array(1048576),e=9,i=ii(17),n=Array.from({length:e*e},()=>[i()*.72+.14,i()*.72+.14,i(),i()]),r=(o,a)=>n[(o%e+e)%e+(a%e+e)%e*e];for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=a/512*e,c=o/512*e,h=Math.floor(l),u=Math.floor(c),f=(o*512+a)*4,d=9,g=9,x;for(let _=-1;_<2;_++)for(let v=-1;v<2;v++){let w=r(h+v,u+_),E=h+v+w[0]-l,A=u+_+w[1]-c,T=Math.sqrt(E*E*1.05+A*A);T<d?(g=d,d=T,x=w):T<g&&(g=T)}let m=Wi(.04,.3,g-d),p=m*(1-.34*d*d),y=.6+.28*x[2]+(Oo(a*.37,o*.41)-.5)*.045;t[f]=xt(y*(1+.07*(x[3]-.5))*St(.42,1,m))*255,t[f+1]=xt(y*.965*St(.4,1,m))*255,t[f+2]=xt(y*(.9-.08*(x[3]-.5))*St(.37,1,m))*255,t[f+3]=p*255}return Id(t,512)}var ls=s=>new Ut(s),Et={uTime:{value:0},uSnow:{value:0},uNight:{value:0},uWind:{value:1},uHeight:{value:null},uMask:{value:null},uGlow:{value:null},uFlow:{value:null},uNoise:{value:null},uStones:{value:null},uSea:{value:0},uGrassA:{value:ls("#5f8f3a")},uGrassB:{value:ls("#8fb54c")},uGrassC:{value:ls("#3f7434")},uSun:{value:new L(.5,.8,.3)},uSunColor:{value:ls("#fff0d4")},uSkyTop:{value:ls("#5b9ee0")},uSkyLow:{value:ls("#dcebf0")},uFogColor:{value:ls("#c8dfe8")},uCloud:{value:ls("#ffffff")},uBloomSeason:{value:1}};function Pd(){Et.uNoise.value||(Et.uNoise.value=lv(),Et.uStones.value=cv())}var Nr=`
uniform float uTime,uSnow,uNight,uWind,uSea,uBloomSeason;
uniform sampler2D uHeight,uMask,uGlow,uNoise,uStones,uFlow;
uniform vec3 uGrassA,uGrassB,uGrassC;
const float WORLD=${hi.toFixed(1)};
const float GRIDN=${cn.toFixed(1)};
vec2 hUv(vec2 p){return ((p/WORLD+.5)*GRIDN+.5)/(GRIDN+1.);}
float hAt(vec2 p){return texture2D(uHeight,hUv(p)).r;}
vec3 hNormal(vec2 p){float e=WORLD/GRIDN;return normalize(vec3(hAt(p-vec2(e,0.))-hAt(p+vec2(e,0.)),2.*e,hAt(p-vec2(0.,e))-hAt(p+vec2(0.,e))));}
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// One rule decides where the meadow grows, for the ground shader and for every blade.
float meadow(vec2 p,float h,float ny,vec4 m){
  vec4 n=textureLod(uNoise,p*.043,0.);
  float edge=(n.r-.5)*.62+(textureLod(uNoise,p*.19,0.).g-.5)*.34;
  float g=smoothstep(.60,.86,h+edge*.62)*smoothstep(.66,.84,ny+edge*.12);
  return g*(1.-smoothstep(.12,.52,max(m.r,m.g)+edge*.34));
}
vec3 meadowColor(vec2 p){
  float a=texture2D(uNoise,p*.021).r,b=texture2D(uNoise,p*.067+.3).g;
  vec3 c=mix(uGrassA,uGrassB,smoothstep(.34,.72,a));
  return mix(c,uGrassC,smoothstep(.50,.80,b)*.72);
}
`;function hn(s,t={}){let e=t.uniforms||{};return s.userData.extra=e,s.onBeforeCompile=i=>{Object.assign(i.uniforms,Et,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+Nr+(t.vertexPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.normal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vertex||"")).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          q=instanceMatrix*q;
        #endif
        vWP=(modelMatrix*q).xyz; }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+Nr+(t.fragmentPars||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        ${t.surface||""}
        ${t.snow===0?"":`
        float snowAmount=uSnow*smoothstep(${(t.snowFrom??.38).toFixed(2)},${(t.snowTo??.66).toFixed(2)},wn.y+(texture2D(uNoise,vWP.xz*.21+vWP.y*.1).r-.5)*.42);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.98),snowAmount*${(t.snow??1).toFixed(2)});
        roughnessFactor=mix(roughnessFactor,.82,snowAmount);`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${t.glow===0?"":`{
        vec2 gu=vWP.xz/WORLD+.5;
        vec3 warm=texture2D(uGlow,gu).rgb;
        float lift=max(0.,vWP.y-max(hAt(vWP.xz),0.));
        totalEmissiveRadiance+=diffuseColor.rgb*warm*warm*uNight*2.9*exp(-lift*.34)*(.62+.38*wn.y);
        }`}
        ${t.emissive||""}`),t.patch&&t.patch(i)},s.customProgramCacheKey=()=>"island-"+(t.key||"plain"),s}function Gs(s={},t={}){let e=new Er({depthPacking:Xl,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,Et,s.uniforms||{}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Nr+(s.vertexPars||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(s.vertex||"")),s.shadowFragment&&(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+(s.shadowPars||"")).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+s.shadowFragment))},e.customProgramCacheKey=()=>"island-depth-"+(s.key||"plain"),e}var Xi=cn+1,Mn=hi/cn,Ql=40,hv=39,Bo=(s,t,e,i,n,r)=>{let o=n-e,a=r-i,l=o*o+a*a,c=l?xt(((s-e)*o+(t-i)*a)/l):0;return Math.hypot(s-e-o*c,t-i-a*c)},tc=class{constructor(){let t=Xi*Xi;this.land=new Float32Array(t),this.hill=new Float32Array(t),this.river=new Float32Array(t),this.pre=new Float32Array(t),this.target=new Float32Array(t),this.now=new Float32Array(t).fill(-6),this.coast=new Float32Array(t),this.rough=new Float32Array(t);for(let i=0;i<Xi;i++)for(let n=0;n<Xi;n++){let r=n*Mn-ce,o=i*Mn-ce,a=i*Xi+n;this.coast[a]=(iu(r*.17+40,o*.17+11)-.5)*3.6+(Ur(r*.9,o*.9)-.5)*.5,this.rough[a]=(iu(r*.12+5,o*.12+70)-.5)*.9+(Ur(r*.62+3,o*.62)-.5)*.13}this.half=new Uint16Array(t),this.mask=new Uint8Array(De*De*4),this.flow=new Uint8Array(Xi*Xi*4),this.glow=new Uint8Array(256*256*4);let e=(i,n,r,o)=>{let a=new Oi(i,n,n,r,o);return a.magFilter=a.minFilter=xi,a.wrapS=a.wrapT=xn,a.needsUpdate=!0,a};Et.uHeight.value=this.heightTex=e(this.half,Xi,Cr,Vi),Et.uMask.value=this.maskTex=e(this.mask,De,Ze,_i),Et.uFlow.value=this.flowTex=e(this.flow,Xi,Ze,_i),Et.uGlow.value=this.glowTex=e(this.glow,256,Ze,_i),this.pads=[],this.moving=!0,this.clear()}clear(){this.land.fill(Ql),this.hill.fill(0),this.river.fill(Ql),this.mask.fill(0);for(let t=0;t<this.flow.length;t+=4)this.flow[t]=this.flow[t+1]=128,this.flow[t+2]=0}each(t,e,i,n,r,o){let a=Math.max(0,Math.floor((Math.min(t,i)-r+ce)/Mn)),l=Math.min(cn,Math.ceil((Math.max(t,i)+r+ce)/Mn)),c=Math.max(0,Math.floor((Math.min(e,n)-r+ce)/Mn)),h=Math.min(cn,Math.ceil((Math.max(e,n)+r+ce)/Mn));for(let u=c;u<=h;u++)for(let f=a;f<=l;f++)o(u*Xi+f,f*Mn-ce,u*Mn-ce)}dab(t,e,i,n,r){if(t.k==="land"){let o=t.w;this.each(e,i,n,r,o+17,(a,l,c)=>{let h=Bo(l,c,e,i,n,r)-o,u=this.land[a];if(t.cut){let d=xt(.5-.5*(u+h)/1.8);this.land[a]=St(u,-h,d)+1.8*d*(1-d);return}let f=xt(.5+.5*(u-h)/2.6);this.land[a]=St(u,h,f)-2.6*f*(1-f)})}else if(t.k==="hill")this.each(n,r,n,r,t.w,(o,a,l)=>{let c=Math.hypot(a-n,l-r)/t.w;if(c>=1)return;let h=1-c*c;this.hill[o]=xt(this.hill[o]+t.a*h*h,-1.2,16)});else if(t.k==="river"){let o=Math.hypot(n-e,r-i)||1,a=(n-e)/o,l=(r-i)/o;this.each(e,i,n,r,t.w+5,(c,h,u)=>{let f=Bo(h,u,e,i,n,r)-t.w*.5;f<this.river[c]&&(this.river[c]=f,(a||l)&&(this.flow[c*4]=128+a*120,this.flow[c*4+1]=128+l*120),this.flow[c*4+2]=Math.max(this.flow[c*4+2],255*Wi(.9,-.1,f)))})}else if(t.k==="wipe"){this.each(e,i,n,r,t.w+5,(h,u,f)=>{let d=Bo(u,f,e,i,n,r)-t.w*.5;this.river[h]<-d&&(this.river[h]=-d,this.flow[h*4+2]=Math.min(this.flow[h*4+2],255*Wi(-.1,.9,d)))});let o=hi/De,a=t.w*.5+.7,l=h=>Math.max(0,Math.floor((h-a+ce)/o)),c=h=>Math.min(De-1,Math.ceil((h+a+ce)/o));for(let h=l(Math.min(i,r));h<=c(Math.max(i,r));h++)for(let u=l(Math.min(e,n));u<=c(Math.max(e,n));u++){let f=255*Wi(t.w*.5-.28,t.w*.5+.3,Bo((u+.5)*o-ce,(h+.5)*o-ce,e,i,n,r)),d=(h*De+u)*4;this.mask[d]=Math.min(this.mask[d],f),this.mask[d+1]=Math.min(this.mask[d+1],f)}this.maskTex.needsUpdate=!0}else if(t.k==="path"){let o=hi/De,a=t.w*.5+.7,l=t.t==="dirt"?1:0,c=u=>Math.max(0,Math.floor((u-a+ce)/o)),h=u=>Math.min(De-1,Math.ceil((u+a+ce)/o));for(let u=c(Math.min(i,r));u<=h(Math.max(i,r));u++)for(let f=c(Math.min(e,n));f<=h(Math.max(e,n));f++){let d=(f+.5)*o-ce,g=(u+.5)*o-ce,x=255*Wi(t.w*.5+.3,t.w*.5-.28,Bo(d,g,e,i,n,r)),m=(u*De+f)*4;x>this.mask[m+l]&&(this.mask[m+l]=x,this.mask[m+1-l]=Math.min(this.mask[m+1-l],255-x))}this.maskTex.needsUpdate=!0}}stroke(t){let e=t.p;if(t.k==="hill"){for(let i=0;i<e.length;i+=2)this.dab(t,e[i],e[i+1],e[i],e[i+1]);return}e.length===2&&this.dab(t,e[0],e[1],e[0],e[1]);for(let i=0;i+3<e.length;i+=2)this.dab(t,e[i],e[i+1],e[i+2],e[i+3])}rebuild(t){this.clear();for(let e of t)this.stroke(e);this.shape(),this.maskTex.needsUpdate=this.flowTex.needsUpdate=!0}shape(){for(let t=0;t<this.pre.length;t++){let e=this.land[t]>=Ql?Ql:this.land[t]+this.coast[t],i=-e,n;i<0?n=Math.max(-6,i*.3-.02*i*i*.5):n=.36*Wi(0,2,i)+.92*Wi(1.7,3.3,i)+this.rough[t]*Wi(2.2,6,i);let r=this.hill[t];r&&i>0&&(n+=r*Wi(.8,4.4,i)*(1+this.rough[t]*.16));let o=this.river[t];if(o<6){let a=-.72+.18*this.rough[t],l=1.05+Math.max(0,n)*.16;n>a&&(n=St(a,n,Wi(-.55,l,o+this.coast[t]*.09)))}this.pre[t]=n}this.level()}level(){this.target.set(this.pre);for(let t of this.pads){t.y=Math.max(.72,this.read(this.pre,t.x,t.z));let e=Math.cos(t.r),i=Math.sin(t.r),n=Math.hypot(t.w,t.d)*.5+2.6;this.each(t.x,t.z,t.x,t.z,n,(r,o,a)=>{let l=o-t.x,c=a-t.z,h=Math.abs(l*e-c*i)-t.w*.5,u=Math.abs(l*i+c*e)-t.d*.5,f=Math.hypot(Math.max(0,h),Math.max(0,u));this.target[r]=St(t.y-.04,this.target[r],Wi(.55,2.5,f))})}this.moving=!0}blocks(t){for(let i=3;i<this.mask.length;i+=4)this.mask[i]=0;let e=hi/De;for(let i of t){let n=Math.cos(i.r),r=Math.sin(i.r),o=Math.hypot(i.w,i.d)*.5+.6,a=Math.max(0,Math.floor((i.x-o+ce)/e)),l=Math.min(De-1,Math.ceil((i.x+o+ce)/e)),c=Math.max(0,Math.floor((i.z-o+ce)/e)),h=Math.min(De-1,Math.ceil((i.z+o+ce)/e));for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){let d=(f+.5)*e-ce-i.x,g=(u+.5)*e-ce-i.z,x=Math.abs(d*n-g*r)-i.w*.5,m=Math.abs(d*r+g*n)-i.d*.5,p=i.round?Math.hypot(d,g)-Math.min(i.w,i.d)*.5:Math.max(x,m),y=(u*De+f)*4+3;this.mask[y]=Math.max(this.mask[y],255*Wi(.42,.02,p))}}this.maskTex.needsUpdate=!0}lights(t){let e=this.glow,i=256;e.fill(0);for(let[n,r,o,[a,l,c]]of t){let h=(n+ce)/hi*i,u=(r+ce)/hi*i,f=o/hi*i;for(let d=Math.max(0,Math.floor(u-f));d<=Math.min(i-1,u+f);d++)for(let g=Math.max(0,Math.floor(h-f));g<=Math.min(i-1,h+f);g++){let x=Math.hypot(g+.5-h,d+.5-u)/f;if(x>=1)continue;let m=(1-x)*(1-x)*255,p=(d*i+g)*4;e[p]=Math.min(255,e[p]+a*m),e[p+1]=Math.min(255,e[p+1]+l*m),e[p+2]=Math.min(255,e[p+2]+c*m)}}this.glowTex.needsUpdate=!0}tick(t){if(!this.moving)return!1;let e=1-Math.exp(-t*6.5),i=0;for(let n=0;n<this.now.length;n++){let r=this.target[n]-this.now[n];if(r){let o=Math.abs(r);o>i&&(i=o),this.now[n]=o<.0015?this.target[n]:this.now[n]+r*e}this.half[n]=Es.toHalfFloat(this.now[n])}return this.heightTex.needsUpdate=!0,this.flowTex.needsUpdate=!0,this.moving=i>.0015,!0}settle(){this.now.set(this.target),this.moving=!0,this.tick(1)}read(t,e,i){let n=xt((e+ce)/Mn,0,cn-.001),r=xt((i+ce)/Mn,0,cn-.001),o=n|0,a=r|0,l=a*Xi+o;return St(St(t[l],t[l+1],n-o),St(t[l+Xi],t[l+Xi+1],n-o),r-a)}height(t,e){return Math.abs(t)>=ce||Math.abs(e)>=ce?-6:this.read(this.now,t,e)}goal(t,e){return Math.abs(t)>=ce||Math.abs(e)>=ce?-6:this.read(this.target,t,e)}slope(t,e){return Math.hypot(this.goal(t+.5,e)-this.goal(t-.5,e),this.goal(t,e+.5)-this.goal(t,e-.5))}paved(t,e){let i=Math.floor((t+ce)/hi*De),n=Math.floor((e+ce)/hi*De);if(i<0||n<0||i>=De||n>=De)return 0;let r=(n*De+i)*4;return Math.max(this.mask[r],this.mask[r+1])/255}blocked(t,e){let i=Math.floor((t+ce)/hi*De),n=Math.floor((e+ce)/hi*De);return i>=0&&n>=0&&i<De&&n<De&&this.mask[(n*De+i)*4+3]>90}inside(t,e){return Math.max(Math.abs(t),Math.abs(e))<hv}hit(t,e=!0){let i=t.origin,n=t.direction;if(n.y>-.001)return null;let r=(c,h)=>e?Math.max(0,this.height(c,h)):this.height(c,h),o=Math.max(0,(i.y-17)/-n.y),a=o,l=(i.y+6.5)/-n.y;for(;o<l+1;o+=Math.max(.28,(i.y+n.y*o)*.05)){let c=i.x+n.x*o,h=i.y+n.y*o,u=i.z+n.z*o;if(h<=r(c,u)){let f=a,d=o;for(let g=0;g<9;g++){let x=(f+d)/2;i.y+n.y*x<=r(i.x+n.x*x,i.z+n.z*x)?d=x:f=x}return new L(i.x+n.x*d,i.y+n.y*d,i.z+n.z*d)}a=o}return null}};function Dd(){let s=new Ji(hi,hi,cn,cn);s.rotateX(-Math.PI/2);let t="transformed.y=hAt(position.xz);",e=hn(new Ci({roughness:.96,metalness:0}),{key:"ground",normal:"objectNormal=hNormal(position.xz);",vertex:t,snow:0,glow:1,fragmentPars:"float groundRough;",surface:`
      vec2 p=vWP.xz; float h=vWP.y; vec4 m=texture2D(uMask,p/WORLD+.5);
      vec4 n1=texture2D(uNoise,p*.11),n2=texture2D(uNoise,p*.47),fine=texture2D(uNoise,p*1.35);
      vec3 sand=mix(vec3(.80,.63,.40),vec3(.92,.77,.54),n1.r*.6+n2.g*.4); sand*=.90+.20*fine.a;
      float ripple=sin(h*30.+n2.r*7.+n1.g*9.); sand*=1.+.035*ripple*smoothstep(.0,.35,h);
      float damp=smoothstep(.20,.02,h+(n1.r-.5)*.10-uSea); sand*=mix(vec3(1.),vec3(.67,.62,.58),damp);
      sand=mix(sand,vec3(.55,.62,.50),smoothstep(-.3,-2.4,h)*.6);
      float pebble=smoothstep(.62,.80,fine.b)*smoothstep(.55,.72,n1.g); sand=mix(sand,vec3(.52,.47,.43)*(.8+.4*n2.a),pebble*.75);
      float strata=.5+.5*sin(vWP.y*7.5+n1.r*5.);
      vec3 rock=mix(vec3(.36,.31,.27),vec3(.56,.49,.41),n2.r*.7+strata*.3); rock*=.72+.45*smoothstep(.03,.22,n2.b)*(.6+.4*fine.a);
      vec3 soil=mix(vec3(.40,.27,.16),vec3(.53,.38,.23),n2.g);
      float steep=1.-smoothstep(.62,.84,wn.y+(n2.r-.5)*.22);
      vec3 base=mix(sand,mix(soil,rock,smoothstep(.15,.65,n1.r+h*.10)),steep*smoothstep(-.6,.3,h));
      float grass=meadow(p,h,wn.y,m);
      vec3 turf=meadowColor(p)*(.80+.34*fine.a)*(.84+.32*n2.g);
      base=mix(base,mix(sand*.86,turf,.55),smoothstep(.0,.35,grass)); base=mix(base,turf,smoothstep(.25,.8,grass));
      vec4 st=texture2D(uStones,p*.225); float wob=(n2.r-.5)*.5;
      float cob=smoothstep(.34,.60,m.r+wob*.55),dirt=smoothstep(.26,.66,m.g+wob*.7);
      vec3 trail=mix(vec3(.60,.44,.28),vec3(.74,.57,.38),n2.g)*(.82+.34*fine.a)*(1.-.22*pebble);
      base=mix(base,trail,dirt);
      vec3 stone=st.rgb*mix(vec3(.80,.72,.64),vec3(.98,.92,.84),n1.g);
      stone=mix(turf*.62,stone,smoothstep(.10,.34,st.a+wob*.2)); base=mix(base,stone,cob);
      float e=.02; vec2 bump=vec2(texture2D(uStones,(p+vec2(e,0.))*.225).a-st.a,texture2D(uStones,(p+vec2(0.,e))*.225).a-st.a)*cob*1.35;
      bump+=(vec2(texture2D(uNoise,(p+vec2(.05,0.))*.47).r,texture2D(uNoise,(p+vec2(0.,.05))*.47).r)-n2.r)*1.4*(1.-cob);
      wn=normalize(wn-vec3(bump.x,0.,bump.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
      float drift=(n1.r-.5)*.42+(n2.g-.5)*.18;
      float sn=uSnow*smoothstep(.10,.34,h+drift*.5)*smoothstep(.46,.74,wn.y+drift*.3)*(1.-.58*cob*smoothstep(.3,.8,st.a+drift));
      base=mix(base,mix(vec3(.74,.83,.96),vec3(.95,.97,1.),smoothstep(.25,.8,n1.g)),sn);
      base*=mix(1.,.66,m.a*.55);
      diffuseColor.rgb=base; roughnessFactor=mix(.97,.42,damp*(1.-grass)); roughnessFactor=mix(roughnessFactor,.78,cob);`}),i=new Ee(s,e);return i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=!0,i.customDepthMaterial=Gs({key:"ground",vertex:t}),i}var Ud=`
uniform vec3 uSkyTop,uSkyLow,uSun,uSunColor,uFogColor,uCloud;
vec3 skyColor(vec3 d){
  float y=clamp(d.y,0.,1.); vec3 c=mix(uSkyLow,uSkyTop,pow(smoothstep(-.02,.72,y),.62));
  float s=max(0.,dot(d,normalize(uSun))); c+=uSunColor*(pow(s,9.)*.13+pow(s,90.)*.34)*(1.-uNight*.6);
  return c;
}`;function Nd(){let s=new Oe({side:ei,depthWrite:!1,depthTest:!1,uniforms:{...Et},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:"varying vec3 vD;"+Nr+Ud+`
      void main(){
        vec3 d=normalize(vD),c=skyColor(d); float s=dot(d,normalize(uSun));
        c+=uSunColor*smoothstep(.9992,.9996,s)*mix(6.,1.7,uNight);
        if(d.y>.0){
          vec2 q=d.xz/(d.y+.16); float t=uTime*.0035;
          float a=textureLod(uNoise,q*.105+vec2(t,0.),0.).r,b=textureLod(uNoise,q*.29-vec2(t*1.6,.2),0.).g,e=textureLod(uNoise,q*.71+t,0.).r;
          float cl=smoothstep(.52,.80,a*.68+b*.28+e*.12)*smoothstep(.02,.20,d.y);
          vec3 cc=mix(uCloud*.82,uCloud*1.08,smoothstep(.3,.7,b+(s*.2)))+uSunColor*pow(max(s,0.),6.)*.16; c=mix(c,cc,cl*.82);
          vec2 g=q*46.,id=floor(g); float r=hash21(id); vec2 o=fract(g)-.5-vec2(hash21(id+7.)-.5,hash21(id+3.)-.5)*.7;
          float star=step(.972,r)*smoothstep(.10,.0,length(o))*(.55+.45*sin(uTime*(1.+r*2.)+r*90.)); c+=star*uNight*(1.-cl)*smoothstep(.02,.25,d.y)*vec3(.95,.97,1.)*1.5;
        }
        c=mix(uFogColor,c,smoothstep(-.01,.10,d.y));
        gl_FragColor=vec4(c,1.);
      }`}),t=new Ee(new Eo(10,40,24),s);return t.frustumCulled=!1,t.renderOrder=-10,t}function Fd(){let s=new Ji(1500,1500,1,1);s.rotateX(-Math.PI/2);let t=new Oe({transparent:!0,depthWrite:!1,uniforms:{...Et,uShadeless:{value:0},uTouch:{value:Array.from({length:6},()=>new he(0,0,-99,0))}},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vW;uniform vec4 uTouch[6];"+Nr+Ud+`
      void main(){
        vec2 p=vW.xz; float t=uTime; vec2 a=abs(p); float rim=max(a.x,a.y);
        float h=rim<WORLD*.5?hAt(p):-6.; h=mix(h,-6.,smoothstep(WORLD*.42,WORLD*.5,rim));
        float depth=max(0.,vW.y-h); vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
        vec4 fl=rim<WORLD*.5?texture2D(uFlow,hUv(p)):vec4(.5,.5,0.,0.); vec2 dir=(fl.rg-.502)*2.; float run=smoothstep(.25,.8,fl.b);
        float calm=1./(1.+dist*.012);
        vec4 w1=texture2D(uNoise,p*.031+vec2(t*.010,t*.006)),w2=texture2D(uNoise,p*.083-vec2(t*.013,-t*.009)),w3=texture2D(uNoise,p*.27+vec2(-t*.03,t*.024));
        vec2 slope=((w1.rg-.5)*.50+(w2.gr-.5)*.42+(w3.rg-.5)*.24*calm)*mix(1.,.55,run);
        float f1=fract(t*.22),f2=fract(t*.22+.5); vec2 q=p*.31;
        vec4 r1=texture2D(uNoise,q-dir*f1*1.0),r2=texture2D(uNoise,q+.37-dir*f2*1.0); vec4 rv=mix(r1,r2,abs(f1*2.-1.));
        slope+=(rv.rg-.5)*.75*run;
        float ring=0.; for(int i=0;i<6;i++){float age=t-uTouch[i].z; if(age<2.6){float d=length(p-uTouch[i].xy); float k=(1.-age/2.6)*uTouch[i].w; ring+=k*smoothstep(.16,.0,abs(d-age*.95))+k*.6*smoothstep(.12,.0,abs(d-age*.55));}}
        vec3 N=normalize(vec3(slope.x,1.,slope.y));
        vec3 shallow=mix(vec3(.24,.74,.66),vec3(.075,.58,.60),smoothstep(.05,.75,depth)),mid=vec3(.025,.40,.52),deep=vec3(.018,.205,.355);
        vec3 body=mix(shallow,mid,smoothstep(.35,2.3,depth)); body=mix(body,deep,smoothstep(1.9,5.7,depth+(w1.r-.5)*1.6));
        float day=clamp(dot(uSunColor,vec3(.33))*.86,.0,1.15);
        vec3 light=mix(vec3(.105,.15,.29),vec3(1.),1.-uNight)*mix(1.,day,.75); body*=light;
        vec3 R=reflect(-V,N); R.y=abs(R.y); float fr=.02+.50*pow(1.-max(dot(N,V),0.),4.6);
        vec3 refl=mix(skyColor(normalize(R)),mix(uSkyLow,uSkyTop,.62),.86); vec3 col=mix(body,refl,fr);
        vec3 H=normalize(V+normalize(uSun)); float glint=pow(max(dot(normalize(vec3(slope.x*1.5,1.,slope.y*1.5)),H),0.),260.); col+=uSunColor*glint*1.7*(1.-uNight*.65);
        float caustic=smoothstep(.13,.0,texture2D(uNoise,p*.23+(w2.rg-.5)*.16+t*.006).b)*smoothstep(2.1,.25,depth)*smoothstep(.03,.3,depth); col+=vec3(.34,.42,.34)*caustic*.34*light*(1.-uNight);
        // Lace that thickens at the shoreline and travels in with each swell.
        float web=texture2D(uNoise,p*.150+(w2.rg-.5)*.10+vec2(t*.004,0.)).b,web2=texture2D(uNoise,p*.34-(w1.rg-.5)*.18).b;
        float swell=.5+.5*sin(depth*5.6+t*.95+w1.r*7.); float near=smoothstep(1.22,.02,depth);
        float lace=smoothstep(.02+.32*near*near+.10*swell*near,.0,web)*smoothstep(1.55,.45,depth);
        lace=max(lace*.85,smoothstep(.24*near,.0,web2)*smoothstep(.75,.2,depth)*.65);
        float band=smoothstep(.78,.98,swell)*smoothstep(1.05,.30,depth)*smoothstep(.02,.22,web+.12*w3.r)*.72;
        float edge=smoothstep(.135+.05*(w3.r-.5),.02,depth);
        float foam=clamp(max(max(lace*(.35+.65*near),band),edge*.95),0.,1.)*(1.-run*.72);
        float streak=run*smoothstep(.56,.80,rv.g*.72+rv.r*.42)*smoothstep(-.02,.20,depth)*.62; foam=max(foam,streak); foam=max(foam,clamp(ring,0.,1.)*.8);
        vec3 fc=mix(vec3(.28,.36,.55),vec3(1.0,.985,.95),1.-uNight)*mix(1.,day,.8);
        col=mix(col,fc,foam*.93);
        vec3 warm=rim<WORLD*.5?texture2D(uGlow,p/WORLD+.5).rgb:vec3(0.); col+=warm*warm*uNight*(.30+.9*glint+.35*foam);
        float alpha=mix(.34,.96,smoothstep(.0,1.15,depth)); alpha=max(alpha,fr); alpha=max(alpha,foam); alpha*=smoothstep(.0,.028,depth);
        float haze=1.-exp(-pow(dist*.0042,2.)); col=mix(col,uFogColor,haze); alpha=max(alpha,haze*step(WORLD*.4,rim));
        gl_FragColor=vec4(col,alpha);
      }`}),e=new Ee(s,t);e.frustumCulled=!1,e.renderOrder=5;let i=0;return e.ripple=(n,r,o=1)=>t.uniforms.uTouch.value[i++%6].set(n,r,Et.uTime.value,o),e}function kd(s,t,e,i){let n=new Io;n.index=e.index;for(let c in e.attributes)n.setAttribute(c,e.attributes[c]);let r=new Float32Array(s*s*2);for(let c=0,h=0;c<s;c++)for(let u=0;u<s;u++)r[h++]=u,r[h++]=c;n.setAttribute("cell",new On(r,2)),n.instanceCount=s*s;let o={uFocus:{value:new ct},uStep:{value:t},uTall:{value:1}},a=hn(new Ci({side:ti,roughness:.92,vertexColors:!0}),{key:i.key,uniforms:o,snow:0,normal:"objectNormal=vec3(0.,1.,0.);",vertexPars:`attribute vec2 cell;uniform vec2 uFocus;uniform float uStep,uTall;centroid varying vec3 vTint;const float COUNT=${s.toFixed(1)};
`+(i.pars||""),vertex:`
      vec2 lat=cell-COUNT*.5; vec2 wrap=floor((uFocus/uStep-lat)/COUNT+.5)*COUNT; vec2 key=lat+wrap;
      float r1=hash21(key+17.),r2=hash21(key*1.7+3.),r3=hash21(key*.7+41.);
      vec2 at=(key+vec2(r1,r2)-.5)*uStep; float gh=hAt(at); vec3 gn=hNormal(at); vec4 gm=textureLod(uMask,at/WORLD+.5,0.);
      float grow=meadow(at,gh,gn.y,gm)*(1.-smoothstep(.02,.35,gm.a));
      float reach=COUNT*uStep*.5; grow*=1.-smoothstep(.72,.98,length(at-uFocus)/reach);
      float turn=r3*6.283; vec3 q=position; q.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*q.xz;
      float left=1.;
      ${i.size}
      float bend=q.y*q.y; vec2 gust=(textureLod(uNoise,at*.018+uTime*vec2(.028,.017),0.).rg-.5)*uWind;
      transformed=vec3(at.x,gh,at.y)+q; transformed.xz+=(gust*1.5+.05*sin(uTime*2.1+r1*6.)*uWind)*bend*${i.sway||"1.6"};
      if(left<.02)transformed=vec3(0.,-60.,0.); // folded away for good, or it leaves a stray pixel`,fragmentPars:"centroid varying vec3 vTint;",color:"diffuseColor.rgb=vTint;",patch(c){c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)}}),l=new Ee(n,a);return l.frustumCulled=!1,l.receiveShadow=!0,l.uniforms=o,l}function zd(s){let t=[],e=[],i=[],n=[],r=ii(5),o=6;for(let l=0;l<o;l++){let c=l/o*Math.PI*2+r()*.8,h=.05+r()*.11,u=Math.cos(c)*h,f=Math.sin(c)*h,d=.06+r()*.1,g=.42+r()*.3,x=.03+r()*.012,m=c+1.3+r(),p=Math.cos(m)*x,y=Math.sin(m)*x,_=t.length/3;for(let[v,w,E]of[[0,0,1],[.38,.55,.78],[1,1,.02]])for(let A of[-1,1])t.push(u+Math.cos(c)*d*v+p*A*E,g*w,f+Math.sin(c)*d*v+y*A*E),i.push(0,1,0),e.push(w,r(),0);n.push(_,_+1,_+3,_,_+3,_+2,_+2,_+3,_+5,_+2,_+5,_+4)}let a=new be;return a.setAttribute("position",new pe(t,3)),a.setAttribute("normal",new pe(i,3)),a.setAttribute("color",new pe(e,3)),a.setIndex(n),kd(s,.3,a,{key:"grass",size:`
      float big=mix(.55,1.18,r2)*(.72+.6*textureLod(uNoise,at*.05,0.).g); left=smoothstep(.12,.75,grow); q*=left*big*uTall*(1.-.62*uSnow);
      vTint=meadowColorV(at)*mix(.62,1.32,color.r)*(.9+.2*color.g); vTint=mix(vTint,vec3(.84,.90,.98),uSnow*(.35+.65*color.r));`,pars:"vec3 meadowColorV(vec2 p){float a=textureLod(uNoise,p*.021,0.).r,b=textureLod(uNoise,p*.067+.3,0.).g;vec3 c=mix(uGrassA,uGrassB,smoothstep(.34,.72,a));return mix(c,uGrassC,smoothstep(.50,.80,b)*.72);}"})}function Od(s){let t=[],e=[],i=[],n=[],r=(a,l,c,h,u)=>{let f=t.length/3;for(let d of[a,l,c,h])t.push(...d),i.push(0,1,0),e.push(...u);n.push(f,f+1,f+2,f,f+2,f+3)};r([-.012,0,0],[.012,0,0],[.01,.5,0],[-.01,.5,0],[0,0,0]);for(let a=0;a<7;a++){let l=a/7*6.283,c=l+.3,h=l-.3,u=.15;r([Math.cos(l)*.02,.5,Math.sin(l)*.02],[Math.cos(h)*u*.72,.525,Math.sin(h)*u*.72],[Math.cos(l)*u,.515,Math.sin(l)*u],[Math.cos(c)*u*.72,.525,Math.sin(c)*u*.72],[1,0,0])}for(let a=0;a<3;a++){let l=a*Math.PI/3,c=Math.cos(l)*.046,h=Math.sin(l)*.046;r([-c,.53,-h],[h*.8,.545,-c*.8],[c,.53,h],[-h*.8,.545,c*.8],[0,1,0])}let o=new be;return o.setAttribute("position",new pe(t,3)),o.setAttribute("normal",new pe(i,3)),o.setAttribute("color",new pe(e,3)),o.setIndex(n),kd(s,.6,o,{key:"flowers",sway:"1.2",pars:"",size:`
      float bed=textureLod(uNoise,at*.034+.61,0.).r,bed2=textureLod(uNoise,at*.025+.17,0.).g;
      float keep=step(r1,mix(.05,.72,smoothstep(.50,.72,bed)))*step(.66,grow)*mix(.7,1.,grow);
      q*=keep*mix(.58,.98,r2)*uTall*(1.-uSnow)*uBloomSeason; q.y*=mix(.8,1.5,r3);
      left=keep*(1.-uSnow)*uBloomSeason; vec3 petal=bed2<.44?vec3(.96,.94,.88):bed2<.58?(r3<.5?vec3(.98,.80,.26):vec3(.96,.94,.88)):(r3<.6?vec3(.93,.46,.60):vec3(.62,.48,.84));
      vTint=color.r>.5?petal:color.g>.5?vec3(.95,.62,.10):vec3(.22,.42,.13);`})}function Bd(s){let t=new be,e=new Float32Array(s*4),i=ii(77);for(let a=0;a<e.length;a++)e[a]=i();t.setAttribute("position",new ve(new Float32Array(s*3),3)),t.setAttribute("seed",new ve(e,4));let n={...Et,uCenter:{value:new L},uKind:{value:0},uAmount:{value:0},uScale:{value:1},uBox:{value:new L(44,20,44)}},r=new Oe({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`attribute vec4 seed;uniform vec3 uCenter,uBox;uniform float uTime,uKind,uAmount,uScale;varying vec4 vS;varying float vA;
      void main(){ float t=uTime; vec3 p=seed.xyz*uBox; float fall=uKind<.5?.75:uKind<1.5?.0:uKind<2.5?.9:1.5;
        p.y-=t*fall*(.6+.8*seed.w); p.x+=t*(uKind<1.5?.35:.5)*(.5+seed.w)+sin(t*(.7+seed.w)+seed.x*30.)*.9; p.z+=cos(t*(.6+seed.y)+seed.z*30.)*.9;
        if(uKind>.5&&uKind<1.5)p.y=seed.y*4.5+sin(t*.6+seed.x*30.)*.7;
        vec3 lo=uCenter-uBox*vec3(.5,.0,.5); p=uKind>.5&&uKind<1.5?vec3(lo.x+mod(p.x-lo.x,uBox.x),p.y+.8,lo.z+mod(p.z-lo.z,uBox.z)):lo+mod(p-lo,uBox);
        vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float s=uKind<.5?.17:uKind<1.5?.24:uKind<2.5?.20:.115;
        gl_PointSize=clamp(s*(.7+.6*seed.w)*uScale/-v.z,1.2,60.); vS=seed; vA=step(seed.w,uAmount)*smoothstep(uBox.y,uBox.y*.8,p.y-lo.y)*smoothstep(1.2,3.,-v.z); if(vA<.01)gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec4 vS;varying float vA;uniform float uTime,uKind,uNight;
      void main(){ vec2 q=gl_PointCoord*2.-1.; float t=uTime*(1.+vS.w)+vS.x*30.; float c=cos(t),s=sin(t); q=mat2(c,-s,s,c)*q; vec4 col;
        if(uKind<.5){ q.y*=1.+.9*abs(sin(t*.8)); float d=length(q*vec2(1.55,1.)); if(d>.92)discard; col=vec4(mix(vec3(1.,.70,.80),vec3(1.,.90,.93),vS.y)*mix(1.,.34,uNight),1.); }
        else if(uKind<1.5){ float d=length(q); float bl=.35+.65*pow(.5+.5*sin(uTime*(1.+vS.w*1.4)+vS.z*40.),2.); col=vec4(vec3(1.7,1.55,.55)*2.2,(exp(-d*d*7.)-.02)*bl*uNight); }
        else if(uKind<2.5){ q.y*=1.+1.3*abs(sin(t*.7)); float d=length(q*vec2(1.7,1.)); if(d>.95)discard; col=vec4(mix(vec3(.80,.29,.08),vec3(.95,.65,.17),vS.y)*mix(1.,.34,uNight),1.); }
        else { float d=length(q); col=vec4(mix(vec3(1.),vec3(.62,.70,.92),uNight),smoothstep(1.,.35,d)*.92); }
        gl_FragColor=vec4(col.rgb,col.a*vA); }`}),o=new rs(t,r);return o.frustumCulled=!1,o.renderOrder=9,o.uniforms=n,o}function Hd(){let s=new ai,t=ii(12),e=new Oe({uniforms:{...Et},vertexShader:"varying float vY;varying vec3 vN;void main(){vY=position.y;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float vY;varying vec3 vN;uniform vec3 uFogColor,uSkyTop,uSun;uniform float uSnow;void main(){vec3 c=mix(uSkyTop*vec3(.52,.68,.72),uSkyTop*.42+vec3(.05,.12,.06),clamp(vY/26.,0.,1.));c*=.86+.24*dot(normalize(vN),normalize(uSun));c=mix(c,uFogColor*1.08,.5+.45*uSnow*smoothstep(8.,22.,vY));c=mix(uFogColor,c,smoothstep(-1.,13.,vY)*.75);gl_FragColor=vec4(c,1.);}"});for(let[n,r,o]of[[.3,330,1.2],[.62,390,1.7],[1.9,360,1.3],[2.5,420,1.9],[3.6,340,1.1],[4.4,400,1.6],[5.5,370,1.4]]){let a=new go(46*o,27*o,26,7),l=a.attributes.position;for(let h=0;h<l.count;h++){let u=l.getY(h)/(27*o)+.5,f=1+(t()-.5)*.34*(1-u)+Math.sin(h*1.7)*.11;l.setX(h,l.getX(h)*f*1.7),l.setZ(h,l.getZ(h)*f),l.setY(h,l.getY(h)+(t()-.5)*2.8*o*u)}a.translate(0,10*o,0),a.computeVertexNormals();let c=new Ee(a,e);c.position.set(Math.cos(n)*r,0,Math.sin(n)*r),c.rotation.y=t()*6,s.add(c)}let i=[];for(let[n,r,o]of[[92,.01,.5],[128,-.007,2.9]]){let a=new ai,l=(u,f)=>new Ee(u,hn(new Ci({color:f,roughness:.8,side:ti}),{key:"boat",glow:0,snow:0})),c=new mo(1.15,4.6,4,12);c.rotateX(Math.PI/2),c.scale(1,.78,1),a.add(l(c,"#8a4f33"));let h=new br(.09,.12,7.6,8);h.translate(0,4.2,.4),a.add(l(h,"#6d4a34"));for(let[u,f,d,g]of[[.2,-2.9,7.4,"#fff3df"],[.7,3.2,6.2,"#f6b7a0"]]){let x=new be;x.setAttribute("position",new pe([0,1.5,u,.55,1.6,f,.1,d,u],3)),x.setIndex([0,1,2]),x.computeVertexNormals(),a.add(l(x,g))}i.push({b:a,d:n,w:r,off:o}),s.add(a)}return s.tick=n=>{for(let{b:r,d:o,w:a,off:l}of i){let c=l+n*a;r.position.set(Math.cos(c)*o,Math.sin(n*.8+l)*.16+.25,Math.sin(c)*o),r.rotation.set(Math.sin(n*.7+l)*.05,-c+(a>0?Math.PI:0),Math.sin(n*.9)*.06)}},s}var nu=[[0,"#0e1a44","#2f4279","#2b3c70","#8fa8ea",.85,.92,"#5a70b8","#262f52",1,"#3d4b7c"],[4.6,"#14235a","#44508a","#3c4a80","#8fa8ea",.75,.88,"#5a70b8","#262f52",1,"#46548a"],[6,"#5a7fc4","#ffc9a0","#e8bfae","#ffb27a",1.9,1.05,"#a9bfe8","#7a6250",.42,"#ffd9c4"],[8,"#5b9fe2","#dcecee","#c9e0e6","#ffe6bd",3.1,1.25,"#bcd9f2","#8d7c58",0,"#ffffff"],[12.5,"#4b95e0","#d8edf3","#c6e2ea","#fff1d6",3.5,1.32,"#c4e0f6","#93845c",0,"#ffffff"],[16,"#5c9ad6","#f1e4c8","#dcdccb","#ffdfa6",3.3,1.2,"#c2d6ea","#96805a",0,"#fff6e8"],[18.2,"#586fb8","#ffb07a","#e8ae92","#ff9a58",2.5,1,"#b3aed6","#80604f",.32,"#ffc4a4"],[19.6,"#26356f","#a3709a","#73649a","#c79ac8",1,.95,"#7681c4","#3a3556",.88,"#8a6e9c"],[21,"#101d4b","#364a83","#2f4177","#8fa8ea",.85,.92,"#5a70b8","#262f52",1,"#3f4e80"],[24,"#0e1a44","#2f4279","#2b3c70","#8fa8ea",.85,.92,"#5a70b8","#262f52",1,"#3d4b7c"]],Ld=[["#5c9136","#97b94a","#3c7a33",1],["#3f8232","#7dab3c","#2b6630",1],["#94863a","#c49a45","#7c6a31",.45],["#8aa07a","#a4b18a","#728a70",0]],Ho=new Ut,uv=new Ut,ec=class{constructor(t){this.sun=new Hn("#fff",3),this.sun.castShadow=!0,this.hemi=new Bn("#fff","#888",1);let e=this.sun.shadow;e.bias=-6e-4,e.normalBias=.045,e.radius=3.4,e.camera.near=1,e.camera.far=170,t.add(this.sun,this.sun.target,this.hemi),this.scene=t,t.fog=new co("#cde2ea",.0042),this.hour=10,this.season=0,this.blend=[1,0,0,0]}tick(t,e,i){let n=1-Math.exp(-t*2.2),r=0;for(let w=0;w<4;w++)this.blend[w]=St(this.blend[w],w===this.season?1:0,n),this.blend[w]<.002&&(this.blend[w]=0),r+=this.blend[w];for(let w=0;w<4;w++)this.blend[w]/=r;let o=(this.hour%24+24)%24,a=0;for(;nu[a+1][0]<o;)a++;let l=nu[a],c=nu[a+1],h=(o-l[0])/(c[0]-l[0]||1),u=(w,E)=>E.copy(Ho.set(l[w])).lerp(uv.set(c[w]),h);u(1,Et.uSkyTop.value),u(2,Et.uSkyLow.value),u(3,Et.uFogColor.value),u(10,Et.uCloud.value),u(4,this.sun.color),u(7,this.hemi.color),u(8,this.hemi.groundColor),this.sun.intensity=St(l[5],c[5],h),this.hemi.intensity=St(l[6],c[6],h)*1.32,Et.uNight.value=St(l[9],c[9],h),Et.uSnow.value=this.blend[3],Et.uSunColor.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/3.1),this.scene.fog.color.copy(Et.uFogColor.value);let f=(w,E)=>{E.setRGB(0,0,0);for(let A=0;A<4;A++)Ho.set(Ld[A][w]),E.r+=Ho.r*this.blend[A],E.g+=Ho.g*this.blend[A],E.b+=Ho.b*this.blend[A]};f(0,Et.uGrassA.value),f(1,Et.uGrassB.value),f(2,Et.uGrassC.value),Et.uBloomSeason.value=Ld.reduce((w,E,A)=>w+E[3]*this.blend[A],0);let d=o>5.3&&o<19,g=d?(o-5.3)/13.7:(o+24-19)%24/10.3,x=Math.sin(xt(g)*Math.PI),m=St(-1,2.1,xt(g));Et.uSun.value.set(Math.cos(m)*St(1,.52,x),Math.max(.22,x*1.02),Math.sin(m)*St(1,.52,x)*.9+.28).normalize();let p=i*2/(this.sun.shadow.mapSize.x||2048),y=Math.round(e.x/p/4)*p*4,_=Math.round(e.z/p/4)*p*4;this.sun.target.position.set(y,0,_),this.sun.position.copy(Et.uSun.value).multiplyScalar(85).add(this.sun.target.position);let v=this.sun.shadow.camera;v.right!==i&&(v.left=v.bottom=-i,v.right=v.top=i,v.updateProjectionMatrix())}};var fv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Fr=(s,t,e)=>new Oe({vertexShader:fv,fragmentShader:"varying vec2 v;"+s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),xe=s=>({value:s}),ic=class{constructor(t,e){this.r=t,this.tier=e,this.cam=new Ns(-1,1,1,-1,0,1),this.quad=new Ee(new Ji(2,2)),this.quad.frustumCulled=!1,this.stage=new an,this.stage.add(this.quad);let i={type:Vi,depthBuffer:!1};this.main=new li(4,4,{type:Vi,samples:e>0?4:0}),this.main.depthTexture=new Is(4,4),this.main.depthTexture.type=_n,[this.h1,this.h2,this.b1,this.b2]=Array.from({length:4},()=>new li(4,4,i)),[this.a1,this.a2]=Array.from({length:2},()=>new li(4,4,{depthBuffer:!1})),this.down=Fr("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=0;y<2;y++)for(int x=0;x<2;x++)c+=min(texture2D(t,v+(vec2(x,y)-.5)*px*2.).rgb,vec3(9.));gl_FragColor=vec4(c*.25,1.);}",{t:xe(null),px:xe(new ct)}),this.blur=Fr("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.1964;c+=(texture2D(t,v+d*1.41).rgb+texture2D(t,v-d*1.41).rgb)*.2969;c+=(texture2D(t,v+d*3.29).rgb+texture2D(t,v-d*3.29).rgb)*.0945;c+=(texture2D(t,v+d*5.18).rgb+texture2D(t,v-d*5.18).rgb)*.0104;gl_FragColor=vec4(c,1.);}",{t:xe(null),d:xe(new ct)}),this.bright=Fr("uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.92,1.9,l),1.);}",{t:xe(null)}),this.ao=Fr(`uniform sampler2D z;uniform mat4 ip;uniform vec2 px;uniform float near,far,reach;
      float lin(float d){return near*far/(far-d*(far-near));}
      vec3 at(vec2 q){float d=lin(texture2D(z,q).r);vec4 p=ip*vec4(q*2.-1.,0.,1.);vec3 r=p.xyz/p.w;return r*(d/-r.z);}
      void main(){vec3 p=at(v);if(-p.z>far*.5){gl_FragColor=vec4(1.);return;}
        vec3 a=at(v+vec2(px.x,0.))-p,b=p-at(v-vec2(px.x,0.)),c=at(v+vec2(0.,px.y))-p,e=p-at(v-vec2(0.,px.y));
        vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(e.z)?c:e;vec3 n=normalize(cross(dx,dy));
        float s=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;float R=reach/-p.z;
        for(int i=0;i<10;i++){float f=(float(i)+.5)/10.;float g=s+float(i)*2.39996;vec2 q=v+vec2(cos(g),sin(g)*px.y/px.x)*R*sqrt(f)*.5;vec3 w=at(q)-p;float l=length(w);o+=max(0.,dot(w,n)-.02*-p.z*.05-.015)/(l*l+.02)*smoothstep(1.7,.2,l);}
        gl_FragColor=vec4(vec3(clamp(1.-o*.30,0.,1.)),1.);}`,{z:xe(null),ip:xe(new Gt),px:xe(new ct),near:xe(1),far:xe(1),reach:xe(1)}),this.aoBlur=Fr("uniform sampler2D t,z;uniform vec2 px;uniform float near,far;float lin(float d){return near*far/(far-d*(far-near));}void main(){float d=lin(texture2D(z,v).r),s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=v+(vec2(x,y)+.5)*px;float k=exp(-abs(lin(texture2D(z,q).r)-d)*5./(1.+d*.06));s+=texture2D(t,q).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,.001)),1.);}",{t:xe(null),z:xe(null),px:xe(new ct),near:xe(1),far:xe(1)}),this.final=Fr(`uniform sampler2D t,soft,bloom,ao,z;uniform float near,far,focus,range,tilt,fade,time,aoOn,night,dim;uniform vec2 px;
      float lin(float d){return near*far/(far-d*(far-near));}
      vec3 film(vec3 x){x*=.93;const float a=2.35,b=.055,c=2.24,d=.62,e=.145;return clamp((x*(a*x+b))/(x*(c*x+d)+e),0.,1.);}
      void main(){float d=lin(texture2D(z,v).r);vec3 c=texture2D(t,v).rgb;
        float A=aoOn>.5?mix(1.,texture2D(ao,v).r,smoothstep(150.,60.,d)):1.;c*=mix(vec3(.50,.42,.44),vec3(1.),A);
        float k=smoothstep(.0,1.,(abs(d-focus)-range*.38)/range);k=max(k,smoothstep(.20,.52,abs(v.y-.47))*tilt);
        vec3 s=texture2D(soft,v).rgb*mix(1.,.5+.5*A,.5);c=mix(c,s,clamp(k,0.,1.)*fade);
        c+=texture2D(bloom,v).rgb*mix(.26,.62,night);
        c=film(c);float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.30);c=max(mix(vec3(l),c,1.20),vec3(0.));c=mix(c,c*vec3(1.03,1.,.955)+vec3(.0,.004,.014),.75);
        c*=1.-.27*smoothstep(.36,.86,length((v-.5)*vec2(1.05,1.)));c*=dim;
        c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{t:xe(null),soft:xe(null),bloom:xe(null),ao:xe(null),z:xe(null),near:xe(1),far:xe(1),focus:xe(50),range:xe(40),tilt:xe(1),fade:xe(1),time:xe(0),aoOn:xe(1),night:xe(0),dim:xe(1),px:xe(new ct)})}size(t,e){let i=(n,r)=>n.setSize(Math.max(2,Math.round(t/r)),Math.max(2,Math.round(e/r)));this.w=t,this.h=e,i(this.main,1),i(this.h1,2),i(this.h2,2),i(this.b1,6),i(this.b2,6),i(this.a1,2),i(this.a2,2)}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.stage,this.cam)}soften(t,e,i){let[n,r]=[t.width,t.height];this.blur.uniforms.t.value=t.texture,this.blur.uniforms.d.value.set(i/n,0),this.draw(this.blur,e),this.blur.uniforms.t.value=e.texture,this.blur.uniforms.d.value.set(0,i/r),this.draw(this.blur,t)}render(t,e,i){let{r:n,main:r}=this;n.setRenderTarget(r),n.clear(),n.render(t,e);let o=r.depthTexture,a=e.near,l=e.far;if(this.tier>0){let h=this.ao.uniforms;h.z.value=o,h.ip.value.copy(e.projectionMatrixInverse),h.px.value.set(1/this.a1.width,1/this.a1.height),h.near.value=a,h.far.value=l,h.reach.value=1.5/Math.tan(e.fov*Math.PI/360)/e.aspect,this.draw(this.ao,this.a1);let u=this.aoBlur.uniforms;u.t.value=this.a1.texture,u.z.value=o,u.px.value.copy(h.px.value),u.near.value=a,u.far.value=l,this.draw(this.aoBlur,this.a2)}this.down.uniforms.t.value=r.texture,this.down.uniforms.px.value.set(1/this.w,1/this.h),this.draw(this.down,this.h1),this.bright.uniforms.t.value=this.h1.texture,this.draw(this.bright,this.b1),this.soften(this.h1,this.h2,1),this.tier>0&&this.soften(this.h1,this.h2,1.9),this.soften(this.b1,this.b2,1.1),this.soften(this.b1,this.b2,2.4);let c=this.final.uniforms;c.t.value=r.texture,c.soft.value=this.h1.texture,c.bloom.value=this.b1.texture,c.ao.value=this.a2.texture,c.z.value=o,c.near.value=a,c.far.value=l,c.aoOn.value=this.tier>0?1:0;for(let h of["focus","range","tilt","fade","time","night","dim"])i[h]!==void 0&&(c[h].value=i[h]);this.draw(this.final,null)}dispose(){for(let t of["main","h1","h2","b1","b2","a1","a2"])this[t].dispose();for(let t of["down","blur","bright","ao","aoBlur","final"])this[t].dispose();this.main.depthTexture.dispose()}};var Ve=0,Y=1,Zt=2,Ge=3,bi=4,ut=5,su=6,vt=7,Wn=8,Vd=new Map,cs=s=>{if(Array.isArray(s))return s;let t=Vd.get(s);if(!t){let e=new Ut(s);t=[e.r,e.g,e.b],Vd.set(s,t)}return t},nc=new L,sc=new L,Gd=new Kt,ui=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.q=[],this.i=[],this.r=ii(t),this.stack=[new Gt],this.held=0,this.pieces=0,this.shade=0}get top(){return this.stack[this.stack.length-1]}at(t,e,i,n,r,o=0,a=0,l=1){let c=new Gt().compose(new L(t,e,i),new Ri().setFromEuler(new yi(o,n,a,"YXZ")),typeof l=="number"?new L(l,l,l):new L(...l));return this.stack.push(this.top.clone().multiply(c)),r(this),this.stack.pop(),this}group(t){return this.held||this.pieces++,this.held++,t(this),this.held--,this}begin(){return this.held||this.pieces++,this.p.length/3}tone(t,e=0){let i=cs(t);if(!e)return i;let n=1+(this.r()-.5)*e*2,r=(this.r()-.5)*e*.5;return[i[0]*n*(1+r),i[1]*n,i[2]*n*(1-r)]}vert(t,e,i,n,r,o,a,l,c=0,h=0){nc.set(t,e,i).applyMatrix4(this.top),Gd.setFromMatrix4(this.top),sc.set(n,r,o).applyMatrix3(Gd).normalize(),this.p.push(nc.x,nc.y,nc.z),this.n.push(sc.x,sc.y,sc.z),this.c.push(a[0],a[1],a[2]),this.m.push(l),this.u.push(c,h),this.q.push(this.pieces)}quad(t,e,i,n,r,o=ut,a){let l=this.begin(),c=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2],f=n[0]-t[0],d=n[1]-t[1],g=n[2]-t[2],x=h*g-u*d,m=u*f-c*g,p=c*d-h*f,y=Math.hypot(x,m,p)||1;x/=y,m/=y,p/=y;let _=typeof r=="string"?cs(r):r,v=a||[0,0,Math.hypot(c,h,u),Math.hypot(f,d,g)];this.vert(...t,x,m,p,_,o,v[0],v[1]),this.vert(...e,x,m,p,_,o,v[2],v[1]),this.vert(...i,x,m,p,_,o,v[2],v[3]),this.vert(...n,x,m,p,_,o,v[0],v[3]),this.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,i,n,r,o,a,l=Y,c={}){let h=Math.min(c.bevel??.025,n*.3,r*.3,o*.3),u=this.tone(a,c.vary??.06),f=()=>{let d=n/2,g=r/2,x=o/2,m=this.begin(),p=[],y=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],_=c.jitter?y.map(()=>[(this.r()-.5)*c.jitter,(this.r()-.5)*c.jitter,(this.r()-.5)*c.jitter]):null;y.forEach(([T,b,M],C)=>{let D=_?_[C]:[0,0,0];p.push([[T*d+D[0],b*(g-h)+D[1],M*(x-h)+D[2]],[T*(d-h)+D[0],b*g+D[1],M*(x-h)+D[2]],[T*(d-h)+D[0],b*(g-h)+D[1],M*x+D[2]]])});let v=n>=r&&n>=o?0:r>=o?1:2,w=T=>v===0?[T[0],T[1]+T[2]]:v===1?[T[1],T[0]+T[2]]:[T[2],T[0]+T[1]];this.pieces++,this.held++;let E=(T,b)=>{let M=this.p.length/3;for(let C of T){let D=w(C);this.vert(C[0],C[1]+g,C[2],...b,u,l,D[0],D[1])}for(let C=1;C<T.length-1;C++)this.i.push(M,M+C,M+C+1)},A=[[0,[0,4,7,3],[-1,0,0]],[0,[5,1,2,6],[1,0,0]],[1,[0,1,5,4],[0,-1,0]],[1,[7,6,2,3],[0,1,0]],[2,[1,0,3,2],[0,0,-1]],[2,[4,5,6,7],[0,0,1]]];for(let[T,b,M]of A)c.open&&M[1]===-1||E(b.map(C=>p[C][T]),M);if(h>.004){let T=[[0,3,0,2],[1,2,0,2],[4,7,0,2],[5,6,0,2],[0,4,0,1],[1,5,0,1],[3,7,0,1],[2,6,0,1],[0,1,1,2],[3,2,1,2],[4,5,1,2],[7,6,1,2]];for(let[b,M,C,D]of T){let F=[0,0,0];F[C]=y[b][C]*.7071,F[D]=y[b][D]*.7071;let O=[p[b][C],p[M][C],p[M][D],p[b][D]],V=O[0],B=O[1],$=O[2],H=(B[1]-V[1])*($[2]-V[2])-(B[2]-V[2])*($[1]-V[1]),j=(B[2]-V[2])*($[0]-V[0])-(B[0]-V[0])*($[2]-V[2]),it=(B[0]-V[0])*($[1]-V[1])-(B[1]-V[1])*($[0]-V[0]);E(H*F[0]+j*F[1]+it*F[2]<0?O.reverse():O,F)}}return this.held--,this.held&&this.pieces--,m};return c.ry||c.rx||c.rz?this.at(t,e,i,c.ry||0,f,c.rx||0,c.rz||0):this.at(t,e,i,0,f),this}lathe(t,e,i,n,r,o=ut,a={}){let l=a.seg||14,c=typeof r=="function"?null:this.tone(r,a.vary??.04);return this.at(t,e,i,a.ry||0,()=>{let h=this.begin(),u=a.from||0,f=a.to||Math.PI*2,d=n.length;for(let x=0;x<d;x++){let[m,p]=n[x],y=n[Math.max(0,x-1)],_=n[Math.min(d-1,x+1)],v=_[0]-y[0],w=_[1]-y[1],E=Math.hypot(v,w)||1;for(let A=0;A<=l;A++){let T=u+(f-u)*A/l,b=Math.cos(T),M=Math.sin(T),C=a.wobble?1+a.wobble*Math.sin(T*3+x):1,D=c||(typeof r(T,p,x)=="string"?cs(r(T,p,x)):r(T,p,x));this.vert(b*m*C,p,M*m*C,b*w/E,-v/E,M*w/E,D,o,T*Math.max(m,.2),p)}}let g=l+1;for(let x=0;x<d-1;x++)for(let m=0;m<l;m++){let p=h+x*g+m;this.i.push(p,p+g,p+1,p+1,p+g,p+g+1)}},a.rx||0,a.rz||0),this}cyl(t,e,i,n,r,o,a,l=Y,c={}){let h=Math.min(.03,n*.3,o*.2);return this.lathe(t,e,i,[[0,0],[n-h,0],[n,h],[r,o-h],[Math.max(0,r-h),o],[0,o]],a,l,{seg:10,...c})}ball(t,e,i,n,r,o,a,l=vt,c={}){let h=c.rows||7,u=[];for(let f=0;f<=h;f++){let d=-Math.PI/2+Math.PI*f/h;u.push([Math.cos(d),Math.sin(d)])}return this.at(t,e,i,c.ry||0,()=>this.lathe(0,0,0,u,a,l,{seg:c.seg||10,vary:c.vary,wobble:c.wobble}),c.rx||0,c.rz||0,[n,r,o])}rod(t,e,i,n,r=Y,o={}){let a=new L(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=a.length(),c=new Ri().setFromUnitVectors(new L(0,1,0),a.normalize());return this.stack.push(this.top.clone().multiply(new Gt().compose(new L(...t),c,new L(1,1,1)))),this.cyl(0,0,0,i,o.r1??i,l,n,r,{seg:8,...o}),this.stack.pop(),this}slab(t,e,i,n,r,o,a=ut,l={}){let c=new wr(n.map(g=>new ct(...g)));for(let g of l.holes||[])c.holes.push(new Ps(g.map(x=>new ct(...x))));let h=new So(c,{depth:r,bevelEnabled:!1,curveSegments:6}),u=h.attributes.position,f=h.attributes.normal,d=this.tone(o,l.vary??.03);return this.at(t,e,i,l.ry||0,()=>{let g=this.begin();for(let x=0;x<u.count;x++)this.vert(u.getX(x),u.getY(x),u.getZ(x),f.getX(x),f.getY(x),f.getZ(x),d,a,u.getX(x),u.getY(x)),this.i.push(g+x)},l.rx||0,l.rz||0),h.dispose(),this}sheet(t,e,i,n,r=Ge,o=.06){let a=this.begin(),l=typeof n=="string"?cs(n):n,c=.002,h=e+1,u=new L,f=new L;for(let g of[1,-1])for(let x=0;x<=i;x++)for(let m=0;m<=e;m++){let p=m/e,y=x/i,_=t(p,y),v=t(Math.min(1,p+c),y),w=t(Math.max(0,p-c),y),E=t(p,Math.min(1,y+c)),A=t(p,Math.max(0,y-c));u.set(v[0]-w[0],v[1]-w[1],v[2]-w[2]),f.set(E[0]-A[0],E[1]-A[1],E[2]-A[2]),u.cross(f).normalize(),u.y<0&&u.negate();let T=g>0?0:-o;this.vert(_[0],_[1]+T,_[2],u.x*g,u.y*g,u.z*g,l,r,p*4,y*4)}let d=(()=>{let g=t(.5,.5),x=t(.51,.5),m=t(.5,.51);return(x[2]-g[2])*(m[0]-g[0])-(x[0]-g[0])*(m[2]-g[2])<0})();for(let[g,x]of[[1,0],[-1,h*(i+1)]])for(let m=0;m<i;m++)for(let p=0;p<e;p++){let y=a+x+m*h+p;g>0!==d?this.i.push(y,y+1,y+h,y+1,y+h+1,y+h):this.i.push(y,y+h,y+1,y+1,y+h,y+h+1)}return this}geometry(t={}){let e=this.p.length/3,i=this.pieces+1,n=new Float32Array(i*3).fill(1e9),r=new Float32Array(i*3).fill(-1e9),o=1e9,a=-1e9;for(let d=0;d<e;d++){let g=this.q[d]*3;for(let x=0;x<3;x++){let m=this.p[d*3+x];m<n[g+x]&&(n[g+x]=m),m>r[g+x]&&(r[g+x]=m)}}for(let d=0;d<i;d++)if(r[d*3]>-1e8){let g=(n[d*3+1]+r[d*3+1])/2;o=Math.min(o,g),a=Math.max(a,g)}o=Math.max(o,-.2);let l=new Float32Array(e*4),c=ii(9),h=Array.from({length:i},()=>c());for(let d=0;d<e;d++){let g=this.q[d],x=(n[g*3+1]+r[g*3+1])/2;l[d*4]=(n[g*3]+r[g*3])/2,l[d*4+1]=x,l[d*4+2]=(n[g*3+2]+r[g*3+2])/2,l[d*4+3]=xt((x-o)/(a-o||1))*.72+h[g]*.28}let u=new be,f=(d,g)=>new ve(new Float32Array(d),g);return u.setAttribute("position",f(this.p,3)),u.setAttribute("normal",f(this.n,3)),u.setAttribute("color",f(this.c,3)),u.setAttribute("grain",f(this.u,2)),u.setAttribute("kind",f(this.m,1)),u.setAttribute("home",new ve(l,4)),u.setIndex(e>65535?new ve(new Uint32Array(this.i),1):new ve(new Uint16Array(this.i),1)),u.computeBoundingSphere(),u.boundingSphere.radius*=1.4,u}},Wd={vertexPars:"attribute vec4 home;attribute float kind;attribute vec2 grain;uniform float uBuild,uBurst;varying float vKind;varying vec2 vGrain;varying vec3 vLocal;",vertex:`vKind=kind;vGrain=grain;vLocal=position;
    if(uBuild<.999){ float s=clamp((uBuild*1.34-home.w)/.34,0.,1.); float b=1.+2.2*pow(s-1.,3.)+1.2*pow(s-1.,2.); vec3 off=position-home.xyz; float w=1.-s; float r1=hash21(home.xz*3.1+home.y),r2=hash21(home.zx*1.7+home.y*2.);
      float a=w*w*(r1-.5)*5.; off.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*off.xz;
      vec3 fly=vec3(home.x*.42+(r1-.5)*2.4,1.7+r2*2.2+home.y*.12,home.z*.42+(r2-.5)*2.4)*w*w*mix(1.,1.5,uBurst); transformed=home.xyz+off*(s<=0.?0.:b)+fly; }`},Xd={fragmentPars:"uniform float uLamp,uChosen;varying float vKind;varying vec2 vGrain;varying vec3 vLocal;float glassy=0.,flamey=0.;",surface:`
    float k=floor(vKind+.5); vec3 lp=vLocal; vec3 an=abs(wn);
    vec2 wall=an.y>.7?lp.xz:vec2(lp.x+lp.z,lp.y);
    vec4 a1=texture2D(uNoise,wall*.13),a2=texture2D(uNoise,wall*.61);
    if(k<.5){ diffuseColor.rgb*=.87+.17*a1.r+.10*a2.g; float worn=smoothstep(.66,.80,a1.g+a2.r*.2); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.78,.68),worn*.55); }
    else if(k<1.5){ float g=texture2D(uNoise,vec2(vGrain.x*.10,vGrain.y*1.6)).r,g2=texture2D(uNoise,vec2(vGrain.x*.28,vGrain.y*4.5)).g; diffuseColor.rgb*=.74+.34*g+.18*g2; roughnessFactor=.78; }
    else if(k<2.5){ diffuseColor.rgb*=.76+.30*a2.r+.16*texture2D(uNoise,wall*2.3).a; float moss=smoothstep(.58,.76,a1.g)*smoothstep(1.6,-.2,lp.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.31,.12),moss*.42*(1.-uSnow)); roughnessFactor=.92; }
    else if(k<3.5){ diffuseColor.rgb*=.84+.24*a2.g; roughnessFactor=.62; }
    else if(k<4.5){ glassy=1.; float fr=pow(1.-max(0.,dot(normalize(cameraPosition-vWP),wn)),2.); diffuseColor.rgb=mix(diffuseColor.rgb*.55,uSkyLow_*.75,.22+.5*fr)*(1.-uLamp*.7); roughnessFactor=.18; }
    else if(k<5.5){ diffuseColor.rgb*=.93+.10*a2.r; roughnessFactor=.55; }
    else if(k<6.5){ float s=texture2D(uNoise,vec2(wall.x*2.6,wall.y*.35)).g; diffuseColor.rgb*=.66+.62*s; roughnessFactor=1.; }
    else if(k<7.5){ diffuseColor.rgb*=.94+.10*a2.g; roughnessFactor=.85; }
    else { flamey=1.; }
    float foot=smoothstep(-.1,1.0,lp.y); diffuseColor.rgb*=mix(.80,1.,foot);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.10+vec3(.045,.036,.010),uChosen);`,emissive:`
    totalEmissiveRadiance+=glassy*vec3(1.75,.98,.36)*uLamp*(.80+.30*texture2D(uNoise,vLocal.xy*.7+.3).r)*(.95+.05*sin(uTime*3.+vLocal.x*4.));
    totalEmissiveRadiance+=flamey*diffuseColor.rgb*mix(.35,2.6,uNight);`};function dv(){let s={uBuild:{value:1},uBurst:{value:0},uLamp:{value:0},uChosen:{value:0}},t={...Wd,...Xd,uniforms:s,key:"built",fragmentPars:Xd.fragmentPars+`uniform vec3 uSkyLow;
#define uSkyLow_ uSkyLow
`},e=hn(new Ci({vertexColors:!0,roughness:.9,side:on}),t),i=Gs({...Wd,uniforms:s,key:"built"},{side:ti});return{mat:e,depth:i,uniforms:s}}function Mi(s,t={}){let{mat:e,depth:i,uniforms:n}=dv(),r=new Ee(s.geometry(t),e);return r.customDepthMaterial=i,r.castShadow=r.receiveShadow=!0,r.uniforms=n,r}var Nt=.46,Te=2.45,{PI:Mt,sin:ue,cos:fe,min:wn,max:ni,abs:wi,hypot:pv,round:je,floor:Ws,ceil:j2}=Math,Sn={kkokko:{name:"꼬꼬집",round:!0,palettes:[["#ffd45e","#e4533f"],["#fff3dc","#e4533f"],["#f6a9bd","#d9486b"],["#a9d8ef","#f0853f"]]},timber:{name:"나무골집",palettes:[["#a4452f","#5a3522"],["#3f7378","#573a27"],["#c98a35","#4c3324"],["#6d5a8c","#4b3430"]]},hanok:{name:"기와집",palettes:[["#454c59","#8a3b2a"],["#3f5a55","#7a4a2a"],["#5a4348","#9a5a32"],["#39445f","#a5452f"]]},mushroom:{name:"버섯집",round:!0,palettes:[["#d5452f","#fff4e0"],["#d98632","#fff1d6"],["#8f69b8","#fbeefa"],["#4a9c8c","#f4fbea"]]},seaside:{name:"바닷가집",palettes:[["#2f6fc0","#fdf8ee"],["#e5815c","#fff5e6"],["#2f9a94","#fffaf0"],["#d8628a","#fff6f3"]]},candy:{name:"과자집",palettes:[["#bf7a3f","#ff7fa5"],["#a4683c","#6cc7c4"],["#d79a58","#ff9b4a"],["#94583a","#b68be0"]]},castle:{name:"돌성",palettes:[["#b9ad9a","#3f6fb5"],["#c9b699","#b8433d"],["#a5a7ae","#7b5aa6"],["#c4bba8","#3c8a68"]]},cabin:{name:"통나무집",palettes:[["#a9713f","#4f7a45"],["#8a5835","#a8432f"],["#b98650","#3d6a86"],["#7d5136","#b98a2c"]]}};function oc(s,t,e,i=["#a99c8b","#8f8577","#bdb09c","#9b8f82"],n=Nt){s.group(()=>{s.box(0,-2.3,0,t-.22,2.3+n-.06,e-.22,"#6d6459",Zt,{bevel:.02})});let r=[[-1.35,.62],[-.72,.58],[-.13,n+.13]];for(let[o,a]of r)for(let[l,c,h]of[[t,e/2,0],[t,-e/2,Mt],[e,t/2,Mt/2],[e,-t/2,-Mt/2]]){let u=-l/2;for(;u<l/2-.05;){let f=wn(.42+s.r()*.5,l/2-u);l/2-u-f<.3&&(f=l/2-u),s.at(h?h===Mt?0:c:0,0,h?h===Mt?c:0:c,h,()=>s.box(u+f/2,o+.012,-.05+s.r()*.035,f-.028,a-.03,.34,i[Ws(s.r()*i.length)],Zt,{bevel:.055,jitter:.035,vary:.1})),u+=f}}}function hs(s,t,e=1.5,i="#b3a693",n=7){for(let r=0;r<n;r++)s.box(0,Nt-.19*(r+1)-.22,t+.16+r*.3,e+wn(r,3)*.07,.4,.36,i,Zt,{bevel:.035,jitter:.02,vary:.08})}function qi(s,t,e,i,n,r,o,a={}){let l=a.frame||"#fff6e6",c=.075;s.at(t,e,i,n,()=>s.group(()=>{if(a.round){let h=r/2,u=d=>Array.from({length:d},(g,x)=>[fe(x/d*Mt*2),ue(x/d*Mt*2)]),f=u(18);s.slab(0,h,-.03,f.map(([d,g])=>[d*(h+c),g*(h+c)]),.11,l,Y,{holes:[f.map(([d,g])=>[d*h,g*h])]}),s.slab(0,h,-.02,f.map(([d,g])=>[d*h,g*h]),.05,"#cfe4ea",bi,{vary:0}),s.box(0,0,.035,.045,h*2,.04,l,Y),s.box(0,h-.022,.035,h*2,.045,.04,l,Y)}else if(a.arch){let h=r/2,u=o-h,f=[[-h,0],[h,0]];for(let g=0;g<=8;g++)f.push([fe(g/8*Mt)*h,u+ue(g/8*Mt)*h]);let d=f.map(([g,x])=>[g*(1+c/h),x<.01?-c*.6:x+(x>u?c*(x-u)/h:0)]);s.slab(0,0,-.03,d,.11,l,Y,{holes:[f]}),s.slab(0,0,-.02,f,.05,"#cfe4ea",bi,{vary:0}),s.box(0,0,.035,.045,o,.04,l,Y),s.box(0,u*.55,.035,r,.045,.04,l,Y)}else s.box(0,0,0,r,o,.05,"#cfe4ea",bi,{bevel:.001,vary:0}),s.box(-r/2,-c/2,.02,c,o+c,.11,l,Y),s.box(r/2,-c/2,.02,c,o+c,.11,l,Y),s.box(0,o-c/2,.02,r+c,c,.12,l,Y),s.box(0,-c,.05,r+.2,c,.2,l,Y),s.box(0,0,.03,.042,o,.05,l,Y),s.box(0,o*.56,.03,r,.042,.05,l,Y);if(a.shutter)for(let h of[-1,1])s.at(h*(r/2+.05),0,.05,h*-.24,()=>{let u=r*.46;s.box(h*u/2,0,.02,u,o,.05,a.shutter,ut,{bevel:.015});for(let f=0;f<3;f++)s.box(h*u/2,o*(.12+f*.29),.05,u*.72,o*.18,.03,a.shutter,ut,{bevel:.012,vary:.12})});if(a.flowers){s.box(0,-.27,.19,r+.12,.19,.24,"#8a5a38",Y);for(let h=0;h<9;h++){let u=a.flowers[h%a.flowers.length];s.ball((s.r()-.5)*r*1.08,-.05+s.r()*.1,.19+(s.r()-.5)*.18,.085,.075,.085,h%3?u:"#5b8a3a",vt,{seg:6,rows:4,vary:.14})}}}))}function Xs(s,t,e,i,n,r={}){let o=r.w||.98,a=r.h||1.92,l=r.color||"#3f7266",c=r.frame||"#6a4630";s.at(t,e,i,n,()=>s.group(()=>{let h=o/2,u=a-h*(r.flat?0:.72),f=[[-h,0],[h,0]];if(r.flat)f.push([h,a],[-h,a]);else for(let g=0;g<=10;g++)f.push([fe(g/10*Mt)*h,u+ue(g/10*Mt)*h*.72]);let d=f.map(([g,x])=>[g*(1+.15/h),x<.01?0:x+.15*(x-u*.5)/(a-u*.5)]);s.slab(0,0,-.04,d,.18,c,Y,{holes:[f]}),s.slab(0,0,-.03,f,.1,l,ut);for(let g=1;g<5;g++)s.box(-h+o*g/5,.03,.075,.018,(r.flat?a:u)-.04,.02,"#33261f",Y,{bevel:.001});if(!r.flat)for(let g of[.32,u*.82])s.box(0,g,.085,o*.86,.06,.03,"#4b423c",ut);r.glass&&(s.lathe(0,a*.74,.055,[[.001,.035],[o*.17,.035],[o*.17,0]].reverse(),"#cfe4ea",bi,{vary:0,seg:14,rx:Mt/2}),s.lathe(0,a*.74,.055,[[o*.17,.05],[o*.215,.05],[o*.215,0]].reverse(),c,Y,{vary:0,seg:14,rx:Mt/2})),s.ball(h*.62,a*.47,.13,.055,.055,.055,"#e7bd54",ut,{seg:8,rows:6})}))}function kr(s,t,e,i){s.at(t,e,i,0,()=>s.group(()=>{s.rod([0,.28,-.2],[0,.3,0],.02,"#3a3633",ut),s.cyl(0,.16,0,.1,.03,.09,"#3a3633",ut,{seg:6}),s.cyl(0,-.04,0,.065,.085,.19,"#ffd98c",bi,{seg:6,vary:0}),s.cyl(0,-.08,0,.05,.08,.04,"#3a3633",ut,{seg:6})}))}function Yd(s,t,e,i,n,r=["#a5745a","#b98268","#8f614c"],o=.62){let a=ni(3,je(n/.24));for(let l=0;l<a;l++)for(let[c,h]of l%2?[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]]:[[0,-.25],[0,.25]])s.box(t+c*o,e+l*n/a,i+h*o,l%2?o*.5-.015:o-.015,n/a-.02,o*.5-.015,r[Ws(s.r()*r.length)],Zt,{bevel:.025,jitter:.015});return s.box(t,e+n,i,o+.16,.1,o+.16,"#6f625a",Zt),s.cyl(t,e+n+.1,i,.15,.12,.26,"#8d5136",Ge),[t,e+n+.4,i]}function ou(s,t,e,i,n={}){let r=n.sw||.36,o=n.sh||.34,a=ni(2,je(t/r)),l=ni(2,je(e/o)),c=t/a,h=e/l;for(let u=0;u<l;u++)for(let f=0;f<a+u%2;f++){let d=-t/2+(f+.5-u%2*.5)*c,g=c;u%2&&(f===0||f===a)&&(g=c/2,d+=f?-c/4:c/4),s.at(d,.035+s.r()*.012,-(u+.5)*h,0,()=>s.box(0,0,0,g-.018,.055,h*1.36,i,n.mat??Ge,{bevel:.018,vary:n.vary??.15,open:!0}),.115+(s.r()-.5)*.03,(s.r()-.5)*.03)}}function rc(s,t,e,i,n,r,o,a,l={}){let c=t/2+r,h=c*n,u=pv(c,h),f=e+r*1.5,d=Math.atan2(h,c),g=i-r*n;for(let m of[-1,1])s.at(m*c,g,0,m*Mt/2,()=>{s.group(()=>s.box(0,-.075,-u/2,f-.05,.08,u,"#6d4a34",Y,{bevel:.01})),ou(s,f,u,o,l);for(let p of[-1,1])s.box(p*(f/2+.02),-.12,-u/2,.11,.22,u+.06,a,Y)},d);let x=ni(3,je(f/.42));for(let m=0;m<x;m++)s.box(0,g+h-.01,-f/2+(m+.5)*f/x,.32,.15,f/x+.05,o,l.mat??Ge,{bevel:.06,vary:.12});return{rise:h,eave:g,top:g+h,a:d,len:f}}var $d=(s,t,e,i,n,r,o,a=Ve)=>s.slab(0,e,i-r/2,[[-t/2,0],[t/2,0],[0,t/2*n]],r,o,a),Vo=(s,t,e)=>{let i=ni(1,Ws((s-e*2+t*.35)/t));return Array.from({length:i},(n,r)=>(r-(i-1)/2)*wn(t*1.25,(s-e*2)/i))};function mv(s,t,e,i,[n,r],o){oc(s,t+.12,e+.12),hs(s,e/2+.1);let a="#f3e4c4",l=(m,p,y,_,v,w,E)=>s.box(m,p,y,_,v,w,r,Y,{bevel:.03,vary:.12,...E}),c=Nt,h=t,u=e;for(let m=0;m<i;m++){m===1&&(h+=.34,u+=.34),s.box(0,c,0,h-.1,Te,u-.1,m?a:"#efdfc0",Ve,{bevel:.01,vary:.02});for(let[p,y]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(p*(h/2-.05),c,y*(u/2-.05),.22,Te,.22);for(let[p,y,_]of[[h,u/2,0],[h,-u/2,Mt],[u,h/2,Mt/2],[u,-h/2,-Mt/2]])s.at(ue(_)*wi(y),0,fe(_)*wi(y),_,()=>{l(0,c-.02,-.02,p+(m?.16:0),.2,.2),l(0,c+Te-.17,-.02,p,.17,.17);let v=Vo(p,1.75,.55),w=_===0&&m===0;for(let E=0;E<=v.length;E++){let A=E===0?(-p/2+v[0])/2:E===v.length?(p/2+v[E-1])/2:(v[E]+v[E-1])/2;if(!(w&&wi(A)<.8))if(E===0||E===v.length){if((E===0?v[0]+p/2-.5:p/2-v[E-1]-.5)>.42)for(let b of[-1,1])s.box(A,c+Te/2-.08,-.03,.13,Te*.78,.13,r,Y,{rz:0,bevel:.02})}else l(A,c,-.02,.15,Te,.15)}for(let E of v)w&&wi(E)<1||(qi(s,E,c+.82,.03,0,.78,1.02,{frame:"#fdf3df",shutter:m%2?null:n,flowers:m||s.r()>.5?["#e2587a","#f3a6bb","#fff3e4"]:null}),l(E,c+.1,-.03,.11,.52,.11))});c+=Te}Xs(s,0,Nt,e/2+.02,0,{color:n==="#3f7378"?"#a4452f":"#3f6f63",glass:!0}),kr(s,.86,Nt+1.6,e/2+.26),s.group(()=>{s.at(0,Nt+2.12,e/2,0,()=>{s.box(0,0,.42,1.72,.07,.98,"#6d4a34",Y),ou(s,1.76,.98,n,{sw:.3,sh:.26})},.4);for(let m of[-1,1])s.rod([m*.72,Nt+1.5,e/2],[m*.72,Nt+2,e/2+.7],.05,r)});let f=1.02,d=.46;for(let m of[-1,1])$d(s,h-.1,c,m*(u/2-.1),f,.16,a),s.at(0,0,m*u/2,m>0?0:Mt,()=>{let p=h/2*f;l(0,c,-.02,.15,p*.92,.15),l(0,c+p*.36,-.02,h*.6,.14,.14),h>3.6&&qi(s,0,c+p*.4+.1,.06,0,.62,.62,{round:!0,frame:"#fdf3df"});for(let y of[-1,1])s.rod([y*h*.32,c+.1,-.02],[y*h*.07,c+p*.36,-.02],.065,r)});let g=rc(s,h,u,c,f,d,n,r),x=Yd(s,h*.27,c+(h/2-h*.27)*f-.5,-u*.22,1.75);return u>4.6&&s.at(h*.3,c+h*.2*f-.1,u*.1,Mt/2,()=>{s.box(0,0,-.35,1.18,.92,1.2,a,Ve),qi(s,0,.18,.27,0,.62,.62,{frame:"#fdf3df"}),rc(s,1.18,1.35,.92,.85,.17,n,r,{sw:.28,sh:.25})}),{top:g.top,smoke:x,w:h,d:u}}function gv(s,t,e,i,[n,r],o){s.box(0,-2.2,0,t+1,2.2+Nt-.16,e+1,"#a39b8e",Zt,{bevel:.05});for(let[x,m,p]of[[t+1.1,e/2+.55,0],[t+1.1,e/2+.55,Mt],[e+1.1,t/2+.55,Mt/2],[e+1.1,t/2+.55,-Mt/2]])s.at(ue(p)*m,0,fe(p)*m,p,()=>{let y=je(x/.92);for(let _=0;_<y;_++)s.box(-x/2+(_+.5)*x/y,Nt-.24,-.16,x/y-.02,.24,.46,"#cfc5b3",Zt,{bevel:.04,vary:.07}),s.box(-x/2+(_+.5)*x/y,Nt-.86,-.11,x/y-.03,.6,.34,"#b1a797",Zt,{bevel:.05,vary:.09})});hs(s,e/2+.52,1.7,"#c7bdab");let a="#f7ecd2",l=Nt,c=t,h=e,u,f,d=(x,m,p,y,_,v)=>{let w=x/2+y,E=m/2+y,A=v?x/2-.35:ni(.5,w-E*.92),T=v?m/2-.35:.02,b=(C,D)=>qd(wi(C*2-1))*.55*(1-D)*(1-D),M=C=>_*(C*.62+C*C*.38);for(let[C,D,F,O,V]of[[w,E,A,T,0],[w,E,A,T,Mt],[E,w,T,A,Mt/2],[E,w,T,A,-Mt/2]]){!v&&V&&wi(V)<3&&F<.05&&(F=.05);let B=(j,it,ft=0)=>{let Bt=j*2-1,Qt=Bt*St(C,F,it),me=St(D+.1*qd(wi(Bt)),O,it),le=p+M(it)+b(j,it)+ft;return[Qt*fe(V)+me*ue(V),le,-Qt*ue(V)+me*fe(V)]};s.group(()=>s.sheet((j,it)=>B(j,it),14,6,cs(n).map(j=>j*.62),Ge,.13));let $=ni(5,je(C*2/.34));for(let j=0;j<=$;j++){let it=j/$;s.group(()=>{for(let Bt=0;Bt<5;Bt++)s.rod(B(it,Bt/5,.045),B(it,(Bt+1)/5,.045),.082,n,Ge,{seg:6,vary:.1});let ft=B(it,0,.045);s.ball(ft[0],ft[1],ft[2],.098,.098,.098,"#8b8f97",Ge,{seg:8,rows:5})})}let H=ni(5,je(C*2/.44));for(let j=0;j<H;j++){let it=(j+.5)/H,ft=B(it,.02,-.2),Bt=B(St(it,.5,.1),.42,-.24);s.rod(Bt,ft,.06,r,Y,{seg:6}),s.ball(...ft,.066,.066,.066,"#4f9a83",ut,{seg:6,rows:4})}for(let j of[0])s.group(()=>{for(let ft=0;ft<5;ft++)s.rod(B(j,ft/5,.1),B(j,(ft+1)/5,.1),.13,n,Ge,{seg:7});let it=B(j,0,.16);s.ball(it[0],it[1]+.05,it[2],.15,.17,.15,n,Ge)})}return{hx:A,h:p+_}};for(let x=0;x<i;x++){s.box(0,l,0,c-.16,Te,h-.16,"#f5ebd6",Ve,{bevel:.01});for(let[m,p,y]of[[c,h/2,0],[c,h/2,Mt],[h,c/2,Mt/2],[h,c/2,-Mt/2]])s.at(ue(y)*p,0,fe(y)*p,y,()=>{let _=ni(2,je(m/1.5)),v=m/_;for(let w=0;w<_+(wi(y)<1||y===Mt?1:0);w++)s.cyl(-m/2+w*v,l-.02,-.03,.125,.115,Te+.02,r,Y,{vary:.08});s.box(0,l+Te-.3,-.02,m,.24,.2,r,Y),s.box(0,l+Te-.06,0,m+.1,.12,.3,"#3f8a78",ut),s.box(0,l,-.01,m,.14,.18,r,Y);for(let w=0;w<_;w++){let E=-m/2+(w+.5)*v,A=x===0&&y===0&&(_%2?w===(_-1)/2:w===_/2||w===_/2-1),T=A||y===0&&x===0,b=T?1.86:1.02,M=T?.14:.92,C=v-.42;s.group(()=>{s.box(E,l+M,0,C,b,.07,a,bi,{bevel:.001,vary:0});for(let O of[-1,0,1])s.box(E+O*C/2,l+M,.03,.07,b,.08,r,Y);for(let O of[0,b])s.box(E,l+M+O-.03,.03,C+.07,.07,.08,r,Y);let D=je(b/.24);for(let O=1;O<D;O++)s.box(E,l+M+O*b/D,.035,C,.022,.03,r,Y,{bevel:.003});let F=je(C/.2);for(let O=1;O<F;O++)s.box(E-C/2+O*C/F,l+M+.02,.035,.022,b-.04,.03,r,Y,{bevel:.003});T&&s.box(E,l+M,.045,C,.42,.04,r,Y)})}});l+=Te,x<i-1&&(d(c,h,l-.22,.86,.62,!0),c-=.62,h-=.62)}let g=d(c,h,l-.1,1.02,wn(c,h)*.42+.62,!1);u=g.h,s.group(()=>{s.box(0,u-.06,0,g.hx*2+.3,.3,.3,n,Ge,{bevel:.07}),s.box(0,u+.24,0,g.hx*2+.16,.08,.36,"#8b8f97",Ge)});for(let x of[-1,1])s.group(()=>{s.box(x*(g.hx+.15),u-.05,0,.24,.62,.34,n,Ge,{bevel:.08,rz:-x*.28}),s.ball(x*(g.hx+.3),u+.56,0,.17,.15,.17,"#8b8f97",Ge)});for(let x of[-1,1])s.at(x*(t/2+.28),Nt+1.52,e/2+.5,0,()=>s.group(()=>{s.ball(0,0,0,.19,.23,.19,"#e34a36",bi,{vary:0}),s.cyl(0,.2,0,.08,.08,.06,"#3a2c27",ut),s.cyl(0,-.27,0,.08,.08,.06,"#e7bd54",ut),s.rod([0,.24,0],[0,.62,0],.012,"#3a2c27",ut)}));return{top:u+.5,smoke:null,w:t+.9,d:e+.9}}var qd=s=>s*s*s*s;function xv(s,t,e,i,[n,r],o){let a=wn(t,e)*.5,l=i*Te,c=a*.74,h=Nt;for(let v=0;v<16;v++){let w=v/16*Mt*2;s.ball(fe(w)*c*1.06,.04+s.r()*.12,ue(w)*c*1.06,.3+s.r()*.14,.26+s.r()*.12,.3,"#a79b8b",Zt,{seg:7,rows:5,wobble:.08,vary:.13})}s.lathe(0,-2.2,0,[[c*.98,0],[c*1.02,2.2]],"#8a7f72",Zt,{seg:20});let u=v=>c*(1.05-.24*ue(v*Mt*.85)+.06*v),f=[],d=6*i;for(let v=0;v<=d;v++)f.push([u(v/d),h-.2+(l+.5)*v/d]);for(let v=0;v<d;v++)s.lathe(0,0,0,[f[v],f[v+1]],r,Ve,{seg:26,vary:.015});let g=a*1.3,x=h+l,m=a*1.02;s.lathe(0,x,0,[[c*.9,.1],[g*.72,-.1],[g*.97,-.18]].reverse(),"#e9d3b2",su,{seg:30}),s.group(()=>{for(let v=0;v<26;v++){let w=v/26*Mt*2;s.rod([fe(w)*c*.9,x-.02,ue(w)*c*.9],[fe(w)*g*.92,x-.22,ue(w)*g*.92],.028,"#d9bf98",Y,{seg:5})}});let p=[];for(let v=0;v<=9;v++){let w=v/9*Mt*.5;p.push([g*fe(w)**.82,x-.22+m*ue(w)**1.05])}p[9][0]=.001,p.unshift([g*.95,x-.3]);for(let v=0;v<p.length-1;v++)for(let w=0;w<3;w++)s.lathe(0,0,0,[p[v],p[v+1]],n,ut,{seg:12,from:w*Mt*2/3,to:(w+1)*Mt*2/3,vary:.012});for(let v=0;v<17;v++){let w=v*2.39996,E=.16+.74*(v*.618%1),A=E*Mt*.5,T=g*fe(A)**.82,b=x-.22+m*ue(A)**1.05,M=(.15+.17*s.r())*(a/2.4);s.at(fe(w)*T,b,ue(w)*T,-w+Mt/2,()=>s.ball(0,0,0,M*1.1,M*.24,M,"#fff8ea",ut,{seg:12,vary:.01}),Mt/2-A*.94)}let y=(v,w,E)=>{let A=u(w);E(ue(v)*A,h+w*l,fe(v)*A,v)};y(0,0,(v,w,E)=>Xs(s,v,w,E-.02,0,{color:"#4a7c4e",w:.96,h:1.78,glass:!0})),hs(s,c+.1,1.35),kr(s,.8,Nt+1.55,c+.1);for(let v=0;v<i;v++)for(let w of v?[0,1.25,2.5,3.78,5.03]:[1.15,2.2,4.1,5.13])y(w,(v+.4)/i,(E,A,T)=>qi(s,E*1.005,A,T*1.005,w,.7,.7,{round:!0,frame:"#8a5a38"}));let _=s.at(g*.44,x+m*.56,-g*.28,0,()=>{s.cyl(0,0,0,.17,.15,.95,"#8a6a50",ut),s.cyl(0,.92,0,.26,.05,.24,n,ut,{seg:12})},0,-.16);for(let[v,w,E]of[[c+.75,.9,.75],[c+1.05,.35,.5],[-c-.7,1,.62]])s.at(v,.02,w,0,()=>s.group(()=>{s.cyl(0,-.5,0,.11*E*1.4,.09*E*1.4,.5+.55*E,r,Ve),s.lathe(0,.5*E,0,[[.001,-.02],[.33*E*1.3,-.02],[.36*E*1.3,.05],[.24*E*1.3,.24*E],[.001,.33*E]],n,ut,{seg:14})}));return{top:x+m,smoke:[g*.44+.16,x+m*.56+1.25,-g*.28],w:c*2+.4,d:c*2+.4,round:!0}}function vv(s,t,e,i,[n,r],o){let a=wn(t,e)*.5,l=i*Te+a*.78,c=Nt,h=a*.93;s.lathe(0,-2.2,0,[[a*.86,0],[a*.9,2.3]],"#8a7f72",Zt,{seg:22}),s.group(()=>{for(let p=0;p<120;p++){let y=s.r()*Mt*2,_=a*(.92+s.r()*.16),v=-.1+s.r()*.62,w=.5+s.r()*.5;s.rod([fe(y)*_,v,ue(y)*_],[fe(y+w/_)*_*(1+(s.r()-.5)*.12),v+(s.r()-.5)*.28,ue(y+w/_)*_*(1+(s.r()-.5)*.12)],.032+s.r()*.02,["#c79a55","#dcb572","#a87b40","#e6c98c"][p&3],su,{seg:5})}});let u=p=>h*ru(ni(0,ue(Mt*ru(St(.21,1,p),.8))),.6)*(1-.1*p),f=11,d=p=>c-.1+(l+.1)*p,g=cs(n).map((p,y)=>wn(1,p*1.02+.05));for(let p=0;p<f;p++)for(let y=0;y<4;y++){let _=[ni(.001,u(p/f)),d(p/f)],v=[ni(.001,u((p+.5)/f)),d((p+.5)/f)],w=[ni(.001,u((p+1)/f)),d((p+1)/f)];s.lathe(0,0,0,[_,v,w],n,vt,{seg:9,from:y*Mt/2,to:(y+1)*Mt/2,vary:.01})}let x=(p,y,_)=>{let v=u(y);_(ue(p)*v,d(y),fe(p)*v,p)};for(let p=0;p<2+i;p++){let y=.13+p*.105/i*1.3,_=22;for(let v=0;v<_;v++){let w=(v+p%2*.5)/_*Mt*2;wi(Math.atan2(ue(w),fe(w)))<.52||x(w,y,(E,A,T)=>s.at(E,A,T,w,()=>s.ball(0,0,0,h*.168,h*.165,.035,g,vt,{seg:10,rows:6,vary:0}),-.14))}}x(0,0,(p,y,_)=>Xs(s,0,Nt,_+h*.13,0,{color:r,w:1,h:1.72,glass:!0,frame:"#fff4dc"})),s.group(()=>{s.box(0,Nt,h*.88,1.3,1.9,.62,n,vt,{bevel:.16})}),hs(s,h+.22,1.4),kr(s,.84,Nt+1.5,h+.28);let m=i>1?.7:.6;x(0,m,(p,y,_)=>{s.at(0,y-.3,_-.06,0,()=>{s.ball(0,.1,.24,.4,.15,.5,"#f08a2c",ut,{seg:14}),s.ball(0,-.07,.16,.32,.11,.36,"#d86f20",ut,{seg:14})})});for(let p of[-1,1])x(p*.54,m+.04,(y,_,v,w)=>{qi(s,y*1.01,_-.34,v*1.01,w,.68,.68,{round:!0,frame:"#fff8e8"})}),x(p*.82,m-.085,(y,_,v,w)=>s.at(y,_,v,w,()=>s.ball(0,0,0,.23,.17,.05,"#ff9d86",vt,{seg:12})));for(let p=0;p<i;p++)for(let y of p===i-1?[2.35,3.93]:[1.2,2.35,3.93,5.08])x(y,(p+.52)*Te/l*.9,(_,v,w)=>qi(s,_*1.01,v-.1,w*1.01,y,.62,.62,{round:!0,frame:"#fff8e8"}));for(let p of[-1,1])s.group(()=>{for(let y=0;y<4;y++)x(p*(1.4+y*.23),.4-y*.035,(_,v,w,E)=>s.at(_*1.04,v,w*1.04,E,()=>s.ball(0,0,0,h*.27,h*(.36-y*.035),.13,g.map(A=>A*(1-y*.05)),vt,{seg:12,vary:0}),.12,p*.3))});s.group(()=>{for(let p=0;p<5;p++)x(Mt+(p-2)*.26,.46+.1*(2-wi(p-2)),(y,_,v,w)=>s.at(y*1.07,_,v*1.07,w,()=>s.ball(0,.28,.1,h*.15,h*.38,.11,g,vt,{seg:10,vary:.02}),.55))});for(let[p,y,_]of[[.42,.1,.32],[.06,.28,.42],[-.34,.12,.33]])s.ball(0,c+l*.985+y*a*.4,p*a*.46,.16*a*.5,_*a*.56,_*a*.46,r,vt,{seg:14,vary:.01});return{top:c+l+a*.4,smoke:null,w:h*2+.3,d:h*2+.3,round:!0}}var{pow:ru}=Math;function yv(s,t,e,i,[n,r],o){oc(s,t+.1,e+.1,["#d7ccba","#c8bba6","#e4dac8","#bdb09b"]),hs(s,e/2+.1,1.6,"#e9e0d0");let a=Nt,l=t,c=e,h=0;for(let d=0;d<i;d++){let g=d===i-1;s.box(h,a,0,l,Te,c,r,Ve,{bevel:.11,vary:.01});for(let[m,p,y]of[[l,c/2,0],[l,c/2,Mt],[c,l/2,Mt/2],[c,l/2,-Mt/2]])s.at(h+ue(y)*p,0,fe(y)*p,y,()=>{for(let _ of Vo(m,1.8,.6))d===0&&y===0&&wi(_)<1||qi(s,_,a+.8,.01,0,.66,1.12,{arch:!0,frame:n,shutter:d?null:n,flowers:s.r()>.45?["#e0437f","#f27ba6"]:null})});a+=Te;let x=9;for(let[m,p,y]of[[l,c/2,0],[l,c/2,Mt],[c,l/2,Mt/2],[c,l/2,-Mt/2]])s.at(h+ue(y)*(p-.09),a-.04,fe(y)*(p-.09),y,()=>s.box(0,0,0,m,.46,.19,r,Ve,{bevel:.08,vary:.01}));g||(h-=l*(1-.74)/2*.9,l*=.74,c*=.82)}let u=wn(l,c)*.36;s.cyl(h,a,0,u*1.05,u*1.02,.52,r,Ve,{seg:24});for(let d=0;d<8;d++){let g=d/8*Mt*2;qi(s,h+ue(g)*u*1.03,a+.12,fe(g)*u*1.03,g,.2,.3,{arch:!0,frame:n})}let f=[];for(let d=0;d<=8;d++){let g=d/8*Mt/2;f.push([ni(.001,fe(g)*u),ue(g)*u*.98])}for(let d=0;d<8;d++)s.lathe(h,a+.5,0,[f[d],f[d+1]],n,ut,{seg:28,vary:.015});s.cyl(h,a+.5+u*.96,0,.07,.05,.22,"#e7bd54",ut),s.ball(h,a+.5+u*.96+.3,0,.1,.1,.1,"#e7bd54",ut),Xs(s,0,Nt,e/2+.01,0,{color:n,frame:"#efe6d6",h:2}),kr(s,.84,Nt+1.62,e/2+.24);for(let d=0;d<46;d++){let g=s.r(),x=1-g*.5;s.ball(-t/2+.16+(s.r()-.25)*.85*x,Nt+.25+g*2.5,e/2+.1+s.r()*.14,.16*x+.05,.13*x+.05,.11,d%4?["#dc3d7d","#ee6b9d","#f493b6"][d%3]:"#4f8a3c",vt,{seg:6,rows:4,vary:.12})}for(let[d,g]of[[1.12,.5],[-1.12,.5]])s.at(d,0,e/2+g,0,()=>s.group(()=>{s.lathe(0,Nt-.82,0,[[.001,0],[.16,0],[.25,.24],[.19,.44],[.22,.5]],"#d07c4e",Ge,{seg:14});for(let x=0;x<9;x++)s.ball((s.r()-.5)*.36,Nt-.2+s.r()*.3,(s.r()-.5)*.36,.12,.12,.12,x%3?"#5f9a49":"#f0d469",vt,{seg:6,rows:4,vary:.13})}));return{top:a+.7+u,smoke:null,w:t,d:e}}function _v(s,t,e,i,[n,r],o){s.group(()=>s.box(0,-2.2,0,t+.2,2.2+Nt-.1,e+.2,"#7a4a30",Zt,{bevel:.05}));for(let[m,p,y]of[[t+.5,e/2+.12,0],[t+.5,e/2+.12,Mt],[e+.5,t/2+.12,Mt/2],[e+.5,t/2+.12,-Mt/2]])s.at(ue(y)*p,0,fe(y)*p,y,()=>{let _=je(m/.55);for(let v=0;v<_;v++)s.box(-m/2+(v+.5)*m/_,Nt-.62,0,m/_-.04,.6,.34,["#5a3322","#6b3e28","#4d2b1e"][v%3],Ge,{bevel:.07})});hs(s,e/2+.2,1.5,"#f6d9b0");let a=Nt,l=Te*i,c="#fffaf2",h=[r,"#ffd257","#7fd1ae","#ff8f6b","#a99bf0"];for(let m=0;m<i;m++){s.box(0,a,0,t,Te,e,n,vt,{bevel:.1,vary:.02});for(let[p,y,_]of[[t,e/2,0],[t,e/2,Mt],[e,t/2,Mt/2],[e,t/2,-Mt/2]])s.at(ue(_)*y,0,fe(_)*y,_,()=>{for(let w of Vo(p,1.8,.6))m===0&&_===0&&wi(w)<1||(qi(s,w,a+.86,.02,0,.74,.74,{round:!0,frame:c}),s.group(()=>{for(let E=0;E<12;E++){let A=E/12*Mt*2;s.ball(w+fe(A)*.53,a+1.23+ue(A)*.53,.05,.085,.085,.07,E%2?c:r,ut,{seg:7,rows:5})}}));let v=je(p/.42);for(let w=0;w<v;w++)s.ball(-p/2+(w+.5)*p/v,a+Te-.06,.05,.23,.19,.13,c,ut,{seg:8,rows:6,vary:.01})});a+=Te}for(let[m,p]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let y=i*7;for(let _=0;_<y;_++)s.at(m*(t/2+.01),Nt+_*l/y,p*(e/2+.01),_*.7,()=>s.cyl(0,0,0,.19,.19,l/y+.02,_%2?c:r,ut,{seg:12,vary:.01}),.1);s.ball(m*t/2,Nt+l+.1,p*e/2,.27,.27,.27,h[(m+p*2+5)%5|0],ut,{seg:12})}Xs(s,0,Nt,e/2+.02,0,{color:"#6b3b26",frame:c,glass:!0});for(let m of[-1,1])s.at(m*1.05,0,e/2+.62,0,()=>s.group(()=>{s.cyl(0,-.6,0,.045,.045,1.9,c,ut),s.at(0,1.5,0,0,()=>{s.lathe(0,-.07,0,[[.001,0],[.36,0],[.4,.07],[.36,.14],[.001,.14]],m>0?r:"#7fd1ae",ut,{seg:20});for(let p=0;p<16;p++){let y=.04+p*.019,_=p*.72;s.ball(fe(_)*y,.08,ue(_)*y,.055,.03,.055,c,ut,{seg:6,rows:4})}},Mt/2)}));let u=.92,f=.42;for(let m of[-1,1])$d(s,t-.05,a,m*(e/2-.1),u,.2,n,vt),s.at(0,a+.45,m*(e/2+.02),m>0?0:Mt,()=>{s.slab(0,0,0,Array.from({length:24},(p,y)=>{let _=y/24*Mt*2;return[.3*ru(ue(_),3),.07+.26*fe(_)-.1*fe(2*_)-.04*fe(3*_)+.17]}),.09,r,ut)});let d=rc(s,t,e,a,u,f,c,r,{sw:.5,sh:.42,mat:ut,vary:.03}),g=t/2+f;for(let m=0;m<26;m++){let p=m%2?1:-1,y=.12+s.r()*.74,_=(s.r()-.5)*(e+.3);s.at(p*g*(1-y),d.eave+d.rise*y+.1,_,0,()=>s.group(()=>{let v=h[m%5];m%3?s.lathe(0,0,0,[[.17,0],[.17,.05],[.13,.2],[.001,.25]],v,ut,{seg:10}):s.ball(0,.05,0,.15,.07,.15,v,ut,{seg:10})}),0,-p*d.a)}for(let m of[-1,1])for(let p of[-1,1])for(let y=0;y<9;y++){let _=(y+.3)/9;s.ball(p*g*(1-_),d.eave+d.rise*_+.03,m*(d.len/2+.05),.16,.16,.12,y%2?c:r,ut,{seg:8,rows:6})}let x=[t*.26,d.top+.5,-e*.2];return s.at(t*.26,a+t*.24*u-.4,-e*.2,0,()=>{for(let m=0;m<5;m++)s.cyl(0,m*.36,0,.25,.25,.36,m%2?c:r,ut,{seg:14});s.ball(0,1.86,0,.32,.16,.32,c,ut)}),{top:d.top,smoke:x,w:t+.3,d:e+.3}}function bv(s,t,e,i,[n,r],o){let a=cs(n),l=[n,"#a89c89","#cbbfab","#9a9083"];oc(s,t+.3,e+.3,l),hs(s,e/2+.2,1.7,"#c5b9a5");let c=i*Te,h=Nt+c;s.box(0,Nt-.1,0,t-.06,c+.1,e-.06,n,Zt,{bevel:.02,vary:.01});let u=(g,x)=>{let m=je(c/.46);for(let p=0;p<m;p++){let y=-g/2+(p%2?0:.28);for(;y<g/2-.15;){let _=wn(.55+s.r()*.42,g/2-y);s.r()>.3&&x(y+_/2,Nt+p*c/m,_-.03,c/m-.03),y+=_}}};for(let[g,x,m]of[[t,e/2,0],[t,e/2,Mt],[e,t/2,Mt/2],[e,t/2,-Mt/2]])s.at(ue(m)*x,0,fe(m)*x,m,()=>{u(g,(y,_,v,w)=>{m===0&&wi(y)<.95&&_<Nt+2.2||s.box(y,_,-.03,v,w,.14,l[Ws(s.r()*4)],Zt,{bevel:.035,jitter:.015,vary:.06})});for(let y=0;y<i;y++)for(let _ of Vo(g,1.95,.8))y===0&&m===0&&wi(_)<1.1||qi(s,_,Nt+y*Te+.82,.05,0,.54,1.12,{arch:!0,frame:"#ded3bf"});s.box(0,h,.06,g+.3,.2,.32,"#cbbfab",Zt);let p=ni(3,je(g/.78));for(let y=0;y<p;y++)s.box(-g/2+(y+.5)*g/p,h+.18,.06,g/p*.58,.52,.3,l[y%4],Zt,{bevel:.05})});s.box(0,h-.02,0,t,.1,e,"#8d8272",Zt);let f=ni(.62,wn(t,e)*.17);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([g,x],m)=>{let p=g*t/2,y=x*e/2,_=c+1+(m%3===0?1:0),v=je(_/.46);s.cyl(p,-2.2,y,f*1.12,f*1.08,2.2+Nt,"#8f8577",Zt,{seg:16});for(let b=0;b<v;b++)for(let M=0;M<4;M++)s.lathe(p,Nt+b*_/v,y,[[f*.97,0],[f,.03],[f,_/v-.03],[f*.97,_/v]],l[Ws(s.r()*4)],Zt,{seg:4,from:(M+b%2*.5)*Mt/2,to:(M+1+b%2*.5)*Mt/2-.03,vary:.05});s.lathe(p,Nt+_,y,[[f*1,-.12],[f*1.24,0],[f*1.24,.18],[f*.9,.2]],"#cbbfab",Zt,{seg:18});let w=f*1.34,E=f*2.5,A=6;for(let b=0;b<A;b++)s.lathe(p,Nt+_+.14,y,[[w*(1-b/A)+.05,E*b/A],[ni(.001,w*(1-(b+1)/A)),E*(b+1)/A+.02]],r,Ge,{seg:18,vary:.06});qi(s,p+ue(g*.8+(x<0?Mt:0))*f,Nt+_-1.15,y+x*fe(.8)*f,Math.atan2(g*ue(.8),x*fe(.8)),.34,.68,{arch:!0,frame:"#ded3bf"});let T=Nt+_+.14+E;s.group(()=>{s.cyl(p,T-.1,y,.03,.025,.95,"#6a5a4a",Y),s.slab(p+.03,T+.42,y-.01,[[0,0],[.72,.17],[0,.38]],.025,m%2?"#ffd257":r,vt)})}),Xs(s,0,Nt,e/2+.1,0,{color:"#7a4e30",frame:"#ded3bf",w:1.24,h:2.12});for(let g of[-1,1])kr(s,g*1.02,Nt+1.65,e/2+.36),s.slab(g*1.02-.24,Nt+c*.55+.62,e/2+.11,[[0,0],[.24,-.18],[.48,0],[.48,1],[0,1]],.035,r,vt);return{top:Nt+c+2+f*2.5,smoke:null,w:t+f*1.4,d:e+f*1.4}}function Mv(s,t,e,i,[n,r],o){oc(s,t+.1,e+.1),hs(s,e/2+1.05,1.6,"#b98d5c",6);let a=i*Te,l=je(a/.3),c=a/l,h=[n,"#96633a","#b67e4a","#86552f"];s.group(()=>s.box(0,Nt,0,t-.24,a,e-.24,"#5e3d27",Y));for(let m=0;m<l;m++){let p=Nt+(m+.5)*c,y=.27;for(let _ of[-1,1]){s.rod([-t/2-y,p,_*(e/2-.06)],[t/2+y,p,_*(e/2-.06)],c*.54,h[Ws(s.r()*4)],Y,{seg:9}),m<l-1&&s.rod([_*(t/2-.06),p+c/2,-e/2-y],[_*(t/2-.06),p+c/2,e/2+y],c*.54,h[Ws(s.r()*4)],Y,{seg:9});for(let v of[-1,1])s.group(()=>{s.cyl(0,0,0,.001,.001,.001,n)})}}for(let[m,p,y]of[[t,e/2,0],[t,e/2,Mt],[e,t/2,Mt/2],[e,t/2,-Mt/2]])s.at(ue(y)*p,0,fe(y)*p,y,()=>{for(let _=0;_<i;_++)for(let v of Vo(m,1.85,.7))_===0&&y===0&&wi(v)<1.05||qi(s,v,Nt+_*Te+.82,.12,0,.86,.92,{frame:"#f3dfba",shutter:r,flowers:s.r()>.4?["#f4c542","#e8793a","#fff1d8"]:null})});Xs(s,0,Nt,e/2+.11,0,{color:r,flat:!0,h:1.95,glass:!0}),kr(s,.84,Nt+1.6,e/2+.34);for(let m=0;m<je(t/.24);m++)s.box(-t/2+(m+.5)*t/je(t/.24),Nt-.12,e/2+.62,t/je(t/.24)-.015,.09,1.05,"#b98d5c",Y,{vary:.12});for(let m of[-1,1]){s.cyl(m*(t/2-.1),-1.6,e/2+1.05,.1,.1,1.6+Nt+2.15,"#8a5c38",Y);for(let p of[.42,.78])s.rod([m*(t/2-.1),Nt+p,e/2+1.05],[m*.85,Nt+p,e/2+1.05],.045,"#a9713f",Y);s.cyl(m*.85,Nt-.05,e/2+1.05,.065,.065,.98,"#8a5c38",Y)}s.at(0,Nt+2.12,e/2+1.35,0,()=>{s.box(0,-.06,-.7,t+.2,.07,1.5,"#6d4a34",Y),ou(s,t+.3,1.52,r,{sw:.42,sh:.34,mat:Y})},.26);let u=Nt+a,f=.86,d=.55;for(let m of[-1,1])for(let p=0;p<8;p++){let y=p/8,_=(t-.2)*(1-y);_>.3&&s.rod([-_/2,u+t/2*f*y+.1,m*(e/2-.08)],[_/2,u+t/2*f*y+.1,m*(e/2-.08)],t/2*f/8*.56,h[p%4],Y,{seg:8})}qi(s,0,u+t*.11,e/2+.1,0,.66,.66,{round:!0,frame:"#f3dfba"});let g=rc(s,t,e,u,f,d,r,"#6d4a34",{sw:.44,sh:.38,mat:Y,vary:.13}),x=Yd(s,-t*.3,u+t*.2*f-.5,-e*.15,1.9,["#9b9185","#877d72","#b1a698"],.72);for(let m=0;m<3;m++)for(let p=0;p<6-m;p++)s.at(t/2+.46,Nt-.3+m*.22,-e*.28+(p+m*.5)*.24,Mt/2,()=>s.rod([0,0,-.32],[0,0,.32],.115,["#a87a4c","#8e6038","#bb8d5b"][(p+m)%3],Y,{seg:9}));return{top:g.top,smoke:x,w:t+.3,d:e+.3}}var wv={timber:mv,hanok:gv,mushroom:xv,kkokko:vv,seaside:yv,candy:_v,castle:bv,cabin:Mv};function Go(s){let t=new ui(s.id*97+13),e=Sn[s.style],i=wv[s.style](t,s.w,s.d,s.f,e.palettes[s.hue%4],s);return{carve:t,info:i}}function Sv(s){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d"),n=ii(s.length*31+7),r=(a,l,c,h,u,f)=>{i.save(),i.translate(a,l),i.rotate(c),i.fillStyle=`rgb(${f},${f},${f})`,i.beginPath(),i.moveTo(0,-h),i.quadraticCurveTo(u,-h*.2,0,h),i.quadraticCurveTo(-u,-h*.2,0,-h),i.fill(),i.restore()};if(s==="needle")for(let a=0;a<5;a++){let l=28+a*44,c=a%2?1:-1;for(let h=0;h<64;h++){let u=h/64,f=128+c*(u*120-60)*(1-a*.02),d=l+u*22;for(let g of[-1,1])r(f,d,g*.9+c*.4+(n()-.5)*.5,16*(1-u*.35),4.6,140+n()*100)}}else{let a=s==="blossom"?120:92;for(let l=0;l<a;l++){let c=Math.sqrt(n())*108,h=n()*6.283,u=128+Math.cos(h)*c,f=128+Math.sin(h)*c,d=118+137*(l/a)*(.8+.2*n());if(s==="blossom"){let g=9+n()*5,x=n()*6;for(let m=0;m<5;m++){let p=x+m*1.2566;i.fillStyle=`rgb(${d},${d},${d})`,i.beginPath(),i.ellipse(u+Math.cos(p)*g*.62,f+Math.sin(p)*g*.62,g*.62,g*.46,p,0,7),i.fill()}i.fillStyle=`rgb(${d*.8|0},${d*.62|0},${d*.6|0})`,i.beginPath(),i.arc(u,f,2.2,0,7),i.fill()}else r(u,f,n()*6.283,15+n()*9,11+n()*5,Math.min(255,d))}}let o=new Cs(e);return o.generateMipmaps=!0,o.minFilter=Ki,o.anisotropy=4,o}function Zd(s,t){let e=[],i=[],n=[],r=[],o=[],a=ii(t.seed),l=new L,c=new L,h=new L,u=new L,f=1e9,d=-1e9;for(let[,m,,p]of s)f=Math.min(f,m-p),d=Math.max(d,m+p);for(let[m,p,y,_,v=1]of s){let w=Math.round(t.density*_*_);for(let E=0;E<w;E++){let A=1-2*(E+.5)/w,T=E*2.39996+a(),b=Math.sqrt(1-A*A);l.set(Math.cos(T)*b,A,Math.sin(T)*b);let M=_*(.68+.32*a()),C=m+l.x*M,D=p+l.y*M*v,F=y+l.z*M,O=t.size*(.75+a()*.5);c.set(a()-.5,a()-.5,a()-.5).cross(l).normalize(),h.crossVectors(l,c).normalize();let V=(a()-.5)*1.1;c.addScaledVector(l,V).normalize(),h.addScaledVector(l,(a()-.5)*1.1).normalize(),u.set(C,(D-(f+d)/2)*1.05,F).normalize().multiplyScalar(.55).addScaledVector(l,.75).normalize(),u.y<-.3&&(u.y=-.3);let B=St(.52,1.12,Math.pow(Math.max(0,(D-f)/(d-f)),.8))*St(.8,1.05,(M/_-.68)/.32),$=a(),H=e.length/3;for(let[j,it]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(C+(c.x*j+h.x*it)*O,D+(c.y*j+h.y*it)*O,F+(c.z*j+h.z*it)*O),i.push(u.x,u.y,u.z),n.push(j*.5+.5,it*.5+.5),r.push(B,$);o.push(H,H+1,H+2,H,H+2,H+3)}}let g=new be,x=(m,p)=>new pe(m,p);return g.setAttribute("position",x(e,3)),g.setAttribute("normal",x(i,3)),g.setAttribute("uv",x(n,2)),g.setAttribute("leaf",x(r,2)),g.setIndex(o),g}var Jd="float age=uTime-born; float pop=age>1.6?1.:clamp(age/.75,0.,1.); float el=age>1.6?1.:1.-exp(-6.*pop)*cos(pop*9.); transformed*=max(.001,el);",Kd=s=>`{vec3 at0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 gust=(textureLod(uNoise,at0.xz*.014+uTime*vec2(.022,.013),0.).rg-.5)*uWind; float hh=max(0.,transformed.y); transformed.xz+=gust*hh*hh*${s}; `;function Ev(s,t){let e=new ui(t);s(e);let i=e.geometry();return i.deleteAttribute("home"),i.deleteAttribute("kind"),i.deleteAttribute("grain"),i}var Xn=["#6f4c36","#7d5840","#61422f"],Tv={cherry:{name:"벚나무",r:.5,h:5.4,leaf:"blossom",tint:["#ffb4cc","#71a848","#de7a3c","#dfe8f6"],trunk:s=>{s.rod([0,-.7,0],[.1,1.2,.02],.27,Xn[0],Y,{r1:.19});for(let[t,e,i,n]of[[-1.1,2.9,.3,.13],[1.15,3,-.2,.13],[.2,3.5,.9,.11],[-.1,3.3,-1,.11]])s.rod([.1,1.1,.02],[t,e,i],n,Xn[1],Y,{r1:n*.45})},blobs:[[-1.25,3.15,.3,1.12,.82],[1.3,3.3,-.2,1.15,.82],[.15,3.75,.75,1.15,.85],[-.1,3.65,-.95,1.1,.85],[.05,4.35,0,1.05,.8],[-.7,2.75,1,.72,.8],[.9,2.8,.95,.7,.8]],density:23,size:.54},oak:{name:"참나무",r:.55,h:6.4,leaf:"leaf",tint:["#86b64a","#55923a","#e0902f","#dbe5f2"],trunk:s=>{s.rod([0,-.7,0],[0,1.9,0],.32,Xn[2],Y,{r1:.22});for(let[t,e,i]of[[-1.2,3.5,.2],[1.2,3.6,.4],[.1,3.9,-1],[0,4.4,.3]])s.rod([0,1.7,0],[t,e,i],.15,Xn[2],Y,{r1:.06});for(let t=0;t<4;t++){let e=t*1.57+.4;s.rod([Math.cos(e)*.5,-.35,Math.sin(e)*.5],[0,.55,0],.13,Xn[2],Y,{r1:.08})}},blobs:[[-1.3,3.7,.2,1.3,.86],[1.3,3.8,.3,1.3,.86],[0,3.8,-1.1,1.3,.86],[.1,3.7,1.25,1.2,.86],[0,4.9,0,1.4,.82],[-.7,4.6,.8,1,.85],[.8,4.7,-.7,1,.85]],density:20,size:.58},pine:{name:"전나무",r:.42,h:6.8,leaf:"needle",evergreen:!0,tint:["#4a8b55","#377a4b","#40764f","#4c8068"],trunk:s=>s.rod([0,-.7,0],[0,6,0],.22,Xn[2],Y,{r1:.05}),cone:!0},birch:{name:"자작나무",r:.36,h:6.2,leaf:"leaf",tint:["#b2cf62","#86b34e","#f2c743","#e6edf8"],trunk:s=>{for(let t=0;t<9;t++)s.rod([.05*Math.sin(t),-.7+t*.6,0],[.05*Math.sin(t+1),-.1+t*.6,0],.155-t*.012,t%3===1?"#8f8a82":"#f2ede4",Ve,{r1:.145-t*.012,vary:.03});for(let[t,e]of[[2.6,.4],[3.2,2.5],[3.8,4.6]])s.rod([0,t,0],[Math.cos(e)*.9,t+1,Math.sin(e)*.9],.06,"#e6dfd4",Ve,{r1:.02})},blobs:[[0,5.2,0,.85,1.1],[.45,4.3,.3,.85,1],[-.5,4.1,-.2,.85,1],[.1,3.5,-.5,.75,.9],[-.1,3.35,.55,.72,.9]],density:27,size:.46},apple:{name:"사과나무",r:.45,h:4.4,leaf:"leaf",tint:["#93bf55","#69a043","#c99a3a","#dfe8f4"],fruit:"#dd3b34",trunk:s=>{s.rod([0,-.6,0],[0,1.2,0],.22,Xn[1],Y,{r1:.15});for(let[t,e,i]of[[-.8,2.4,.2],[.8,2.5,-.1],[0,2.7,.7]])s.rod([0,1,0],[t,e,i],.1,Xn[1],Y,{r1:.04});for(let t=0;t<15;t++){let e=t*2.4,i=-.45+t*.618%1*1,n=Math.sqrt(1-i*i)*1.58;s.ball(Math.cos(e)*n,2.75+i*1.25,Math.sin(e)*n,.13,.125,.13,"#dd3b34",vt,{seg:8,rows:6,vary:.08})}},blobs:[[-.7,2.6,.2,1,.86],[.75,2.7,-.2,1,.86],[0,2.7,.75,.92,.86],[0,2.7,-.75,.9,.86],[0,3.35,0,1,.82]],density:24,size:.46},bush:{name:"덤불",r:0,h:1.2,leaf:"leaf",tint:["#6ea246","#4f8b3a","#c0793a","#c5d3dc"],trunk:s=>s.rod([0,-.3,0],[0,.4,0],.08,Xn[0]),blobs:[[0,.52,0,.62,.8],[.46,.4,.18,.46,.8],[-.42,.42,-.12,.48,.8],[.02,.36,.44,.42,.8]],density:62,size:.24},hydrangea:{name:"수국",r:0,h:1.2,leaf:"blossom",tint:["#8ea2f0","#7d95ee","#c08ab6","#c9d6ec"],trunk:s=>{for(let t=0;t<16;t++){let e=t*2.4,i=.25+.45*(t*.618%1);s.ball(Math.cos(e)*i,.22+.2*(t*.37%1),Math.sin(e)*i,.2,.1,.2,["#4d8238","#5d9443","#437531"][t%3],vt,{seg:6,rows:4})}},blobs:[[0,.82,0,.3],[.4,.66,.16,.28],[-.36,.68,-.16,.28],[.06,.6,.46,.27],[-.1,.62,-.46,.26],[-.44,.52,.32,.24],[.42,.52,-.34,.24]],density:210,size:.15}},Av={sunflower:{name:"해바라기",r:0,h:1.7,make:s=>{s.rod([0,-.3,0],[.04,1.35,.02],.035,"#4f8a35",vt);for(let[t,e]of[[.45,0],[.75,2.4],[1,4.4]])s.at(0,t,0,e,()=>s.ball(.2,.02,0,.22,.025,.11,"#5b9a3d",vt,{seg:8,rows:4}),0,.35);s.at(.04,1.42,.06,0,()=>{for(let t=0;t<15;t++){let e=t/15*6.283;s.at(0,0,0,0,()=>s.ball(0,.235,0,.062,.15,.022,t%2?"#ffc926":"#ffb30f",vt,{seg:6,rows:4}),0,e)}s.ball(0,0,.02,.145,.145,.06,"#5e3a1e",vt,{seg:12})},-.3)}},tulip:{name:"튤립",r:0,h:.7,make:s=>{let t=["#f0506a","#ffb52e","#fff2ea","#b46be0","#ff8fb0"];for(let e=0;e<7;e++){let i=e*2.4,n=e?.16+.22*(e*.618%1):0,r=Math.cos(i)*n,o=Math.sin(i)*n,a=.4+.16*(e*.37%1);s.rod([r,-.2,o],[r*1.1,a,o*1.1],.016,"#5a9a40",vt,{seg:5}),s.at(r*1.1,a,o*1.1,i,()=>s.lathe(0,0,0,[[.001,0],[.062,.02],[.078,.09],[.06,.17],[.045,.19]],t[e%5],vt,{seg:7})),s.at(r,.1,o,i,()=>s.ball(.06,.1,0,.025,.16,.045,"#6aa84a",vt,{seg:6,rows:4}),0,-.35)}}},toadstool:{name:"버섯",r:0,h:.6,make:s=>{for(let[t,e,i]of[[0,0,1],[.28,.12,.62],[-.2,.22,.48]]){s.cyl(t,-.2,e,.1*i,.075*i,.2+.34*i,"#fff1dc",Ve),s.lathe(t,.3*i,e,[[.001,-.01],[.26*i,-.015],[.29*i,.04*i],[.2*i,.19*i],[.001,.26*i]],"#d9432f",vt,{seg:14});for(let n=0;n<6;n++){let r=n*2.4,o=(.07+.13*(n/6))*i;s.ball(t+Math.cos(r)*o,.3*i+.235*i*(1-(o/(.31*i))**2),e+Math.sin(r)*o,.035*i,.018*i,.035*i,"#fff8ec",vt,{seg:6,rows:4})}}}},rock:{name:"바위",r:.5,h:.9,make:s=>{for(let[t,e,i,n]of[[0,.18,0,.72],[.62,.02,.3,.42],[-.5,.02,.36,.34]])s.ball(t,e,i,n,n*.74,n*.86,"#9c9288",Zt,{seg:9,rows:6,wobble:.1,vary:.08})}}},Si={...Tv,...Av},zr=class{constructor(t){this.scene=t,this.sets={},this.sheets={},this.season=[1,0,0,0]}set(t){if(this.sets[t])return this.sets[t];let e=Si[t],i=220,n=[],r=(c,h,u,f)=>{let d=new On(new Float32Array(i).fill(-99),1);c.setAttribute("born",d);let g=new fo(c,h,i);return g.customDepthMaterial=u,g.castShadow=g.receiveShadow=!0,g.count=0,g.frustumCulled=!1,f&&g.setColorAt(0,new Ut(1,1,1)),this.scene.add(g),n.push(g),g},o=e.make||e.trunk,a=e.make?t==="rock"?"0.":".10":".0016",l={key:"plant"+a,vertexPars:"attribute float born;",vertex:Jd+Kd(a)+"}",snowFrom:.25,snowTo:.7};if(r(Ev(o,5),hn(new Ci({vertexColors:!0,roughness:.9}),l),Gs(l)),!e.make){let c=this.sheets[e.leaf]||=Sv(e.leaf),h=e.blobs||[],u={uTint:{value:new Ut(e.tint[0])},uBare:{value:0},map_:{value:c}},f;if(e.cone){let p=[];for(let y=0;y<7;y++){let _=1.35+y*.78,v=1.72*(1-y/7.4),w=Math.max(3,Math.round(v*4.6));for(let E=0;E<w;E++){let A=E/w*6.283+y*.9;p.push([Math.cos(A)*v*.6,_-.1,Math.sin(A)*v*.6,v*.5+.16,.52])}}p.push([0,6.35,0,.3,1.4]),f=Zd(p,{density:24,size:.4,seed:41})}else f=Zd(h,{density:e.density,size:e.size,seed:t.length*7+3});let d={key:"leaf"+(e.evergreen?"E":""),uniforms:u,vertexPars:"attribute float born;attribute vec2 leaf;varying vec2 vLeaf,vCard;",vertex:"vLeaf=leaf;vCard=uv;"+Jd+Kd(".0052")+"float ph=uTime*1.9+at0.x+position.x*2.3+position.z*1.7; transformed+=normal*0.+vec3(sin(ph),cos(ph*.8),sin(ph*1.1))*.035*uWind;}"},g=hn(new Ci({side:ti,roughness:.86,alphaToCoverage:!0}),{...d,snow:e.evergreen?.95:.55,snowFrom:.15,snowTo:.62,fragmentPars:"uniform vec3 uTint;uniform float uBare;uniform sampler2D map_;varying vec2 vLeaf,vCard;",color:`vec4 lf=texture2D(map_,vCard); if(vLeaf.y<uBare)discard; float al=lf.a; float w=fwidth(al); al=clamp((al-.42)/max(w,.0001)+.5,0.,1.); if(al<.05)discard; diffuseColor.a=al;
          vec3 tone=uTint*mix(vec3(1.),vec3(1.10,1.03,.80),(vLeaf.y-.5)*.9);
#ifdef USE_COLOR
          tone*=vColor.rgb;
#endif
          diffuseColor.rgb=tone*(.50+.68*lf.r)*vLeaf.x;`,patch(p){p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`float back=pow(max(0.,dot(-normalize(vViewPosition),normalize((viewMatrix*vec4(uSun_,0.)).xyz))),2.); outgoingLight+=diffuseColor.rgb*uSunColor_*back*.20*(1.-uNight);
#include <opaque_fragment>`).replace("void main() {",`uniform vec3 uSun,uSunColor;
#define uSun_ uSun
#define uSunColor_ uSunColor
void main() {`)}}),x=Gs({...d,shadowPars:"uniform sampler2D map_;uniform float uBare;varying vec2 vLeaf,vCard;",shadowFragment:"if(texture2D(map_,vCard).a<.42||vLeaf.y<uBare)discard;"},{side:ti}),m=r(f,g,x,!0);m.uniforms=u}return this.sets[t]={parts:n,k:e,items:[]}}rebuild(t,e){let i={};for(let h of t)(i[h.t]||=[]).push(h);let n=new Gt,r=new Ri,o=new yi,a=new L,l=new L,c=new Ut;for(let h of new Set([...Object.keys(this.sets),...Object.keys(i)])){let u=this.set(h),f=i[h]||[];u.items=f;for(let d of u.parts){d.count=Math.min(f.length,220);let g=d.geometry.attributes.born;for(let x=0;x<d.count;x++){let m=f[x],p=m.s||1;if(o.set((m.id*.37%1-.5)*.09,m.r||0,(m.id*.71%1-.5)*.09),n.compose(l.set(m.x,e(m.x,m.z)-.03,m.z),r.setFromEuler(o),a.set(p,p*(.92+m.id*.53%1*.18),p)),d.setMatrixAt(x,n),g.array[x]=m.born??-99,d.instanceColor){let y=.9+m.id*.83%1*.2;d.setColorAt(x,c.setRGB(y*(1+(m.id*.29%1-.5)*.1),y,y*.98))}}d.instanceMatrix.needsUpdate=g.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}tick(t){let e=new Ut;for(let i in this.sets){let{parts:n,k:r}=this.sets[i],o=n[1]?.uniforms;if(!o)continue;let a=o.uTint.value.setRGB(0,0,0);for(let l=0;l<4;l++)e.set(r.tint[l]),a.r+=e.r*t[l],a.g+=e.g*t[l],a.b+=e.b*t[l];o.uBare.value=r.evergreen||r.leaf==="blossom"&&i==="hydrangea"?0:t[3]*.42+t[2]*.06}}};var{PI:He,sin:fi,cos:Ii,hypot:au,atan2:lu,max:qn,min:qs,round:Qd,floor:jd,abs:ab}=Math,Qi={lamp:{name:"가로등",r:.25,light:[6.5,[1,.74,.4]],make(s){s.cyl(0,-.5,0,.22,.17,.72,"#6e665f",Zt),s.cyl(0,.2,0,.07,.05,2.1,"#3d4a46",ut),s.box(0,2.22,0,.36,.05,.36,"#3d4a46",ut),s.cyl(0,2.28,0,.11,.15,.36,"#ffdc96",bi,{seg:8,vary:0});for(let t=0;t<4;t++){let e=t*He/2+He/4;s.rod([Ii(e)*.15,2.26,fi(e)*.15],[Ii(e)*.19,2.66,fi(e)*.19],.018,"#3d4a46",ut)}s.lathe(0,2.64,0,[[.29,0],[.24,.06],[.08,.2],[.001,.26]],"#3d4a46",ut,{seg:8}),s.ball(0,2.92,0,.05,.05,.05,"#e7bd54",ut)}},fire:{name:"모닥불",r:.6,light:[8,[1,.52,.2]],smoke:[0,.9,0],fire:!0,make(s){for(let t=0;t<9;t++){let e=t/9*He*2;s.ball(Ii(e)*.62,.03,fi(e)*.62,.2,.16,.18,"#8f867b",Zt,{seg:7,rows:5,wobble:.1,vary:.14})}for(let t=0;t<5;t++){let e=t/5*He*2;s.rod([Ii(e)*.44,.03,fi(e)*.44],[Ii(e+He)*.08,.42,fi(e+He)*.08],.075,"#6d4a34",Y)}for(let[t,e]of[[.6,1.55],[3,1.6]])s.at(Ii(t)*e,.16,fi(t)*e,-t,()=>s.rod([0,0,-.62],[0,0,.62],.21,"#8a5f3d",Y,{seg:10}))}},bench:{name:"벤치",r:.6,make(s){for(let t of[-1,1])s.box(t*.62,-.3,0,.1,.72,.46,"#4a5a54",ut),s.box(t*.62,.42,-.22,.08,.55,.08,"#4a5a54",ut,{rx:-.15});for(let t=0;t<3;t++)s.box(0,.42,-.15+t*.16,1.5,.055,.14,"#b9824f",Y);for(let t=0;t<2;t++)s.box(0,.62+t*.2,-.27-t*.03,1.5,.15,.05,"#b9824f",Y)}},arch:{name:"장미 아치",r:0,make(s){for(let t of[-1,1])for(let e of[-.25,.25])s.cyl(t*.85,-.5,e,.05,.05,2.6,"#fff6e6",Y);for(let t=0;t<9;t++){let e=t/8*He;s.rod([Ii(e)*.85,2.08+fi(e)*.62,-.3],[Ii(e)*.85,2.08+fi(e)*.62,.3],.035,"#fff6e6")}for(let t=0;t<88;t++){let e=t/88*1,i=e<.32?-1:e>.68?1:0,n=i?0:He-(e-.32)/.36*He,r=i?i*.87:Ii(n)*.92,o=i?(i<0?e/.32:(1-e)/.32)*2.1:2.1+fi(n)*.66;s.ball(r+(s.r()-.5)*.22,o+(s.r()-.5)*.2,(s.r()-.5)*.6,.11+s.r()*.05,.1+s.r()*.04,.11,t%3?["#e2446a","#f27d98","#ffd3dc"][t%5%3]:"#4b8538",vt,{seg:7,rows:5,vary:.1})}}},fountain:{name:"분수",r:1.3,water:!0,make(s){s.lathe(0,-.4,0,[[1.25,0],[1.3,.55],[1.36,.75],[1.36,.86],[1.12,.86],[1.1,.62],[.001,.6]],"#cfc6b6",Zt,{seg:24}),s.lathe(0,.28,0,[[1.1,0],[.001,.001]].reverse(),"#5fb4c4",bi,{seg:24,vary:0}),s.lathe(0,.2,0,[[.26,0],[.16,.2],[.13,.62],[.24,.72],[.62,.84],[.66,.94],[.56,.92],[.001,.86]],"#dcd3c4",Zt,{seg:18}),s.lathe(0,1.06,0,[[.12,0],[.09,.3],[.3,.42],[.32,.48],[.001,.44]],"#dcd3c4",Zt,{seg:14}),s.ball(0,1.62,0,.13,.15,.13,"#ffd45e",ut)}},mill:{name:"풍차",r:1.2,turn:[0,4.05,1.12],light:[4,[1,.7,.36]],make(s){for(let t=0;t<10;t++)s.lathe(0,-.6+t*.5,0,[[1.15-t*.055,0],[1.13-(t+1)*.055,.49]],t%5===4?"#b98a5c":"#f6ead0",t%5===4?Y:Ve,{seg:18});for(let t=0;t<6;t++)s.lathe(0,4.36+t*.2,0,[[.86*(1-t/6)+.03,0],[qn(.001,.86*(1-(t+1)/6)),.22]],"#c4553f",Ge,{seg:16});s.box(0,0,.98,.62,1.25,.22,"#4a7c6e",ut,{bevel:.06}),s.lathe(0,2.3,.93,[[.001,0],[.2,.01],[.2,.08],[.001,.08]],"#ffe2a4",bi,{seg:14,rx:He/2,vary:0}),s.rod([0,4.05,.5],[0,4.05,1.1],.1,"#6d4a34")},spin(s){s.ball(0,0,.02,.16,.16,.12,"#6d4a34",Y);for(let t=0;t<4;t++)s.at(0,0,0,0,()=>{s.box(0,.1,0,.07,1.95,.05,"#7d5840",Y),s.box(.21,.42,0,.4,1.6,.02,"#fff3dc",vt);for(let e=0;e<5;e++)s.box(.2,.44+e*.38,.02,.44,.035,.03,"#a9713f",Y)},0,t*He/2+.3)}},xmas:{name:"별빛 트리",r:.8,light:[5,[1,.66,.38]],make(s){s.cyl(0,-.5,0,.2,.16,1,"#6d4a34",Y);for(let t=0;t<5;t++){let e=.42+t*.66,i=1.42*(1-t/5.6);s.lathe(0,e,0,[[i*.3,.1],[i,0],[i*.96,.09],[i*.44,.62],[.05,.95]],["#2f7a50","#348457"][t%2],vt,{seg:15,wobble:.045});let n=qn(5,Qd(i*8));for(let r=0;r<n;r++){let o=r/n*He*2+t;s.ball(Ii(o)*i*.95,e+.05,fi(o)*i*.95,.085,.085,.085,["#ff5d52","#ffd257","#7fd0ff","#ff9ec2"][(t+r)%4],Wn,{seg:7,rows:5,vary:0})}}s.at(0,4.25,0,0,()=>s.slab(0,0,-.05,Array.from({length:10},(t,e)=>{let i=e/10*He*2+He/2,n=e%2?.13:.32;return[Ii(i)*n,fi(i)*n]}),.1,"#ffd84f",Wn));for(let[t,e,i,n]of[[.8,.75,"#e2556a","#ffe08a"],[-.7,.95,"#4e93d6","#fff3dc"],[.05,1.18,"#55ad78","#ff8fa3"]])s.group(()=>{s.box(t,0,e,.44,.36,.4,i,ut),s.box(t,0,e,.46,.38,.08,n,ut),s.ball(t,.42,e,.11,.07,.08,n,ut)})}},snowman:{name:"눈사람",r:.5,make(s){s.ball(0,.36,0,.52,.48,.52,"#f6f9ff",vt,{seg:16,rows:10,vary:0}),s.ball(0,1.02,0,.37,.35,.37,"#f6f9ff",vt,{seg:16,rows:10,vary:0}),s.at(0,1.03,.36,0,()=>s.cyl(0,0,0,.055,.008,.3,"#f0852f",vt),He/2);for(let t of[-1,1])s.ball(t*.13,1.13,.33,.036,.045,.03,"#2d2a2e",ut,{seg:8}),s.rod([t*.42,.55,.05],[t*.86,.92,.12],.025,"#6d4a34");for(let t of[.36,.56])s.ball(0,t,.49,.04,.04,.03,"#2d2a2e",ut);s.lathe(0,.72,0,[[.34,0],[.38,.06],[.34,.13]],"#d2425a",vt,{seg:18}),s.box(.17,.42,.42,.14,.36,.06,"#d2425a",vt,{rx:-.15}),s.cyl(0,1.32,0,.34,.34,.05,"#3a3f58",ut,{seg:18}),s.cyl(0,1.35,0,.23,.22,.32,"#3a3f58",ut,{seg:18}),s.cyl(0,1.37,0,.238,.238,.07,"#d2425a",ut,{seg:18})}},mailbox:{name:"우체통",r:.3,make(s){s.cyl(0,-.5,0,.07,.06,1.42,"#8a5c38",Y),s.at(0,.92,0,0,()=>{s.box(0,0,0,.4,.26,.62,"#e2553f",ut,{bevel:.03}),s.lathe(0,.26,-.31,[[.2,0],[.2,.62]],"#e2553f",ut,{seg:10,rx:He/2}),s.box(.23,.16,.1,.03,.26,.05,"#ffd257",ut),s.box(.23,.36,.02,.03,.12,.2,"#ffd257",ut),s.box(0,.18,.32,.22,.03,.02,"#5a2a22",ut)})}},parasol:{name:"파라솔",r:.8,make(s){s.cyl(0,-.5,0,.05,.045,2.9,"#f3e4c8",Y);for(let t=0;t<8;t++)s.lathe(0,1.92,0,[[1.34,0],[1.05,.26],[.6,.45],[.02,.56]],t%2?"#fff6e6":"#ef6a5a",vt,{seg:3,from:t*He/4,to:(t+1)*He/4,vary:0});for(let t=0;t<8;t++)s.lathe(0,1.905,0,[[.02,.56],[.6,.45],[1.05,.26],[1.34,0]],"#d9b9a0",vt,{seg:3,from:t*He/4,to:(t+1)*He/4,vary:0});s.at(.85,.22,.2,.3,()=>{s.box(0,0,0,.62,.06,1.5,"#7fc7d9",vt),s.box(0,.02,-.92,.62,.06,.72,"#7fc7d9",vt,{rx:.72});for(let[t,e]of[[-.26,-.6],[.26,-.6],[-.26,.6],[.26,.6]])s.cyl(t,-.5,e,.03,.03,.52,"#b9824f",Y)})}}};function ac(s,t){let e=new ui(t*31+5);return Qi[s].make(e),e}function lc(s){let t=new ui(4);return Qi[s].spin(t),t}function cc(s,t,e){let i=new ui(8),n=tp(s,1.05);n.forEach(([r,o])=>{if(e(r,o))return;let a=t(r,o);i.box(r,a-.4,o,.13,1.28,.13,"#fbf3e2",Y,{bevel:.03}),i.ball(r,a+.92,o,.085,.075,.085,"#fbf3e2",Y,{seg:8,rows:5})});for(let r=0;r+1<n.length;r++){let[o,a]=[n[r],n[r+1]],l=t(...o),c=t(...a);if(!(e(...o)||e(...a)||e((o[0]+a[0])/2,(o[1]+a[1])/2))){for(let h of[.28,.62])i.rod([o[0],l+h,o[1]],[a[0],c+h,a[1]],.042,"#f5ead4",Y,{seg:6});for(let h=1;h<4;h++){let u=h/4,f=o[0]+(a[0]-o[0])*u,d=o[1]+(a[1]-o[1])*u;i.box(f,t(f,d)+.08,d,.1,.74,.04,"#fff8ea",Y,{ry:-lu(a[1]-o[1],a[0]-o[0]),bevel:.02})}}}return i}function tp(s,t){let e=[];for(let l=0;l<s.length;l+=2)e.push([s[l],s[l+1]]);if(e.length<2)return e;let i=[e[0]],n=t,r=e[0];for(let l=1;l<e.length;l++){let c=e[l],h=au(c[0]-r[0],c[1]-r[1]);for(;h>=n;){let u=n/h;r=[r[0]+(c[0]-r[0])*u,r[1]+(c[1]-r[1])*u],i.push(r),h-=n,n=t}n-=h,r=c}let o=e[e.length-1],a=i[i.length-1];return au(o[0]-a[0],o[1]-a[1])>t*.45&&i.push(o),i}function ep(s,t){let e=tp(s.p,.35),i=e.map(([o,a])=>t.goal(o,a)>.34||t.paved(o,a)<.2),n=[],r=0;for(;r<e.length;){if(i[r]){r++;continue}let o=r;for(;o+1<e.length&&!i[o+1];)o++;let a=o+1;for(;o>=r&&t.goal(...e[o])>.13;)o--;for(;r<=o&&t.goal(...e[r])>.13;)r++;if(o-r<1){r=a;continue}let l=qn(0,r-3),c=qs(e.length-1,o+3),h=r>0,u=o<e.length-1;(h||u)&&c-l>=4&&n.push({pts:e.slice(l,c+1),start:h,end:u,w:s.w,t:s.t}),r=a}return n}function ip(s,t){let e=new ui(21),i=s.pts.length,n=qn(1.5,s.w*1.08),r=!(s.start&&s.end),o=m=>t.goal(...s.pts[m]),a=s.start?o(0):0,l=s.end?o(i-1):0;if(r){let m=qn(.62,s.start?a:l);a=s.start?a:m,l=s.end?l:m}let c=(i-1)*.35,h=r?0:qs(1.35,.22+c*.085),u=s.pts,f=s.t!=="dirt"&&!r,d=[];for(let m=0;m<i;m++){let p=m/(i-1),y=u[qn(0,m-1)],_=u[qs(i-1,m+1)],v=r?a+(l-a)*qs(1,p*3)*(s.start,1)+.04:a+(l-a)*p+h*fi(He*p)+.05;d.push({x:u[m][0],z:u[m][1],y:v,a:lu(_[0]-y[0],_[1]-y[1]),t:p})}if(r)for(let m of d)m.y=qn(m.y,(s.start?a:l)+.04);let g=["#b7ab9a","#a2978a","#c6baa7","#968b7e"],x=["#b98a5a","#a87848","#c69a68","#9b6d41"];for(let m=0;m<i;m++){let p=d[m],y=d[qs(i-1,m+1)],_=d[qn(0,m-1)],v=-lu(y.y-_.y,au(y.x-_.x,y.z-_.z)||1);if(f){e.at(p.x,p.y,p.z,p.a,()=>{let A=qn(2,Qd(n/.55));for(let T=0;T<A;T++)e.box((T+.5)/A*n-n/2,-.13,(T%2-.5)*.1,n/A-.02,.15,.37,g[jd(e.r()*4)],Zt,{bevel:.035,jitter:.012,vary:.08});for(let T of[-1,1])e.box(T*(n/2+.1),-.3,0,.24,.74,.4,g[(m+(T>0?1:0))%4],Zt,{bevel:.04,jitter:.02,vary:.08}),m%2===0&&e.box(T*(n/2+.1),.44,0,.32,.1,.74,"#d3c8b5",Zt,{bevel:.03})},v);let w=p.y+1.6,E=qs(w,.34+(1-fi(He*p.t))**1.5*w);if(m%1===0)for(let A of[-1,1])e.at(p.x,p.y-.13-E,p.z,p.a,()=>e.box(A*(n/2-.02),0,0,.26,E,.36,g[m*3%4],Zt,{bevel:.03,vary:.08}));m%4===1&&e.at(p.x,p.y-.13-E,p.z,p.a,()=>e.box(0,0,0,n-.1,E,1.44,"#8f8577",Zt,{bevel:.02}))}else{if(e.at(p.x,p.y,p.z,p.a,()=>{e.box((e.r()-.5)*.06,-.08,0,n+(e.r()-.5)*.08,.075,.315,x[jd(e.r()*4)],Y,{bevel:.02,vary:.1});for(let E of[-1,1])e.box(E*n*.36,-.24,0,.14,.17,.4,"#7d5638",Y)},v,(e.r()-.5)*.015),m%5===0||m===i-1)for(let E of[-1,1]){let A=p.x+Ii(p.a)*E*n*.5,T=p.z-fi(p.a)*E*n*.5;e.cyl(A,p.y-2.6,T,.095,.085,2.6+(r&&m!==i-1?.2:.92),"#8a5c38",Y,{vary:.1}),(!r||m===i-1)&&e.ball(A,p.y+.96,T,.11,.1,.11,"#a9713f",Y,{seg:8,rows:5})}if(!r&&m%5===0&&m+1<i){let E=d[qs(i-1,m+5)];for(let A of[-1,1])for(let T of[.42,.78])e.rod([p.x+Ii(p.a)*A*n*.5,p.y+T,p.z-fi(p.a)*A*n*.5],[E.x+Ii(E.a)*A*n*.5,E.y+T,E.z-fi(E.a)*A*n*.5],.045,"#a9713f",Y,{seg:6})}}}return{carve:e,deck:d,w:n/2+.1,pier:r}}var Or=class{constructor(t){this.max=1600;let e=this.g=new be;for(let[i,n]of[["position",3],["seed",4]])e.setAttribute(i,new ve(new Float32Array(this.max*n),n).setUsage(ql));e.setDrawRange(0,0),this.u={...Et,uScale:{value:800}},this.m=new rs(e,new Oe({transparent:!0,depthWrite:!1,uniforms:this.u,blending:ja,blendSrc:Qa,blendDst:fr,vertexShader:`attribute vec4 seed;uniform float uTime,uScale,uWind;varying vec4 vK;varying float vL;
        void main(){ float kind=floor(seed.x+.5),r=seed.y; vec3 p=position; float life=kind<.5?5.2:kind<1.5?.95:kind<2.5?1.05:1.7; float t=fract(uTime/life+r); vL=t; float a=seed.z*6.283; float s;
          if(kind<.5){ p.y+=t*3.3+.1; p.xz+=vec2(.75,.28)*t*t*2.0*uWind+vec2(cos(a),sin(a))*(.06+t*.34); s=mix(.22,1.05,sqrt(t)); }
          else if(kind<1.5){ p.xz+=vec2(cos(a),sin(a))*.24*(1.-t)*seed.w; p.y+=.10+t*(.95+.4*seed.w); s=mix(.62,.12,t); }
          else if(kind<2.5){ float v=.72+.12*seed.w; p.xz+=vec2(cos(a),sin(a))*t*v; p.y+=2.3*t-3.35*t*t; s=.105; }
          else { p.xz+=vec2(cos(a),sin(a))*(.12+t*.5); p.y+=.3+t*2.3; p.x+=sin(uTime*4.+r*30.)*.10; s=.06*(1.-t); }
          vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(s*uScale/-v.z,1.,220.); vK=seed; }`,fragmentShader:`varying vec4 vK;varying float vL;uniform float uNight,uTime;uniform vec3 uCloud,uSkyLow;uniform sampler2D uNoise;
        void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q),kind=floor(vK.x+.5);
          if(kind<.5){ float n=texture2D(uNoise,q*.10+vK.yz+uTime*.01).r; float a=smoothstep(1.,.15,d+(n-.5)*1.1)*smoothstep(0.,.10,vL)*pow(1.-vL,1.5)*.55; vec3 c=mix(vec3(.93,.92,.90),uSkyLow,.35)*mix(1.,.30,uNight)*(1.06-.22*q.y); gl_FragColor=vec4(c*a,a); }
          else if(kind<1.5){ q.y=q.y*.72+.12; d=length(q); float a=smoothstep(1.,.05,d)*(1.-vL); vec3 c=mix(vec3(2.6,1.55,.42),vec3(2.0,.42,.07),smoothstep(.0,.8,vL+d*.35)); gl_FragColor=vec4(c*a*1.15,a*.35); }
          else if(kind<2.5){ float a=smoothstep(1.,.3,d)*.8; gl_FragColor=vec4(vec3(.80,.94,1.)*mix(1.,.45,uNight)*a,a*.8); }
          else { float a=smoothstep(1.,.1,d); gl_FragColor=vec4(vec3(3.2,1.3,.3)*a,0.); } }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m)}set(t){let e=this.g.attributes.position,i=this.g.attributes.seed,n=ii(3),r=0,o=[16,26,34,7];for(let[a,l,c,h]of t)for(let u=0;u<o[a]&&r<this.max;u++,r++)e.setXYZ(r,l,c,h),i.setXYZW(r,a,(u+n()*.6)/o[a],n(),n());e.needsUpdate=i.needsUpdate=!0,this.g.setDrawRange(0,r)}},Rv=0,Cv=1,cu=2,Iv=3,Pv=4,Lv=5,di={HEART:Rv,STAR:Cv,PUFF:cu,NOTE:Iv,LEAF:Pv,DROP:Lv},hc=class{constructor(t){let e=this.n=260,i=document.createElement("canvas");i.width=768,i.height=128;let n=i.getContext("2d");n.fillStyle="#fff",n.strokeStyle="#fff",n.lineCap="round",n.beginPath(),n.moveTo(64,104),n.bezierCurveTo(-8,58,22,8,64,42),n.bezierCurveTo(106,8,136,58,64,104),n.fill(),n.beginPath();for(let a=0;a<10;a++){let l=a*Math.PI/5-Math.PI/2,c=a%2?24:54;n.lineTo(192+Math.cos(l)*c,66+Math.sin(l)*c)}n.fill();let r=n.createRadialGradient(320,64,4,320,64,58);r.addColorStop(0,"#fff"),r.addColorStop(.55,"rgba(255,255,255,.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(256,0,128,128),n.fillStyle="#fff",n.lineWidth=11,n.beginPath(),n.moveTo(440,92),n.lineTo(440,28),n.lineTo(484,18),n.lineTo(484,82),n.stroke();for(let[a,l]of[[428,94],[472,84]])n.beginPath(),n.ellipse(a,l,17,13,-.3,0,7),n.fill();n.beginPath(),n.moveTo(536,104),n.quadraticCurveTo(540,26,612,22),n.quadraticCurveTo(612,100,536,104),n.fill(),n.beginPath(),n.moveTo(704,14),n.bezierCurveTo(746,66,742,110,704,112),n.bezierCurveTo(666,110,662,66,704,14),n.fill();let o=this.g=new be;for(let[a,l]of[["position",3],["tint",4],["kind",3]])o.setAttribute(a,new ve(new Float32Array(e*l),l).setUsage(ql));this.u={t:{value:new Cs(i)},uScale:{value:800}},this.m=new rs(o,new Oe({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 tint;attribute vec3 kind;uniform float uScale;varying vec4 vT;varying vec2 vK;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=tint.a>0.?clamp(kind.y*uScale/-v.z,1.,160.):0.;vT=tint;vK=kind.xz;}",fragmentShader:"uniform sampler2D t;varying vec4 vT;varying vec2 vK;void main(){float c=cos(vK.y),s=sin(vK.y);vec2 q=mat2(c,-s,s,c)*(gl_PointCoord-.5)*1.15+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)discard;float a=texture2D(t,vec2((vK.x+q.x)/6.,1.-q.y)).a*vT.a;if(a<.02)discard;gl_FragColor=vec4(vT.rgb,a);}"})),this.m.frustumCulled=!1,this.m.renderOrder=10,t.add(this.m),this.list=Array.from({length:e},()=>({t:1,life:0})),this.next=0,this.r=ii(55),this.quiet=!0}one(t){Object.assign(this.list[this.next++%this.n],{t:0,life:1,vx:0,vy:0,vz:0,g:0,drag:1.5,spin:0,turn:0,size:.3,grow:0,kind:cu,c:[1,1,1],a:1},t),this.quiet=!1}pop(t,e,i,n,r,o,a={}){let l=this.r,c=new Ut;for(let h=0;h<r;h++){let u=l()*6.283,f=(a.speed??2)*(.5+l()*.7);c.set(o[h%o.length]),this.one({kind:t,x:e+(l()-.5)*(a.spread??.5),y:i+(l()-.5)*(a.spread??.5)*.5,z:n+(l()-.5)*(a.spread??.5),vx:Math.cos(u)*f,vz:Math.sin(u)*f,vy:(a.up??2.2)*(.6+l()*.7),g:a.g??3,drag:a.drag??1.6,life:(a.life??1.2)*(.7+l()*.6),size:(a.size??.32)*(.7+l()*.6),spin:(l()-.5)*(a.spin??2),turn:(l()-.5)*(a.tilt??.6),grow:a.grow??0,c:[c.r,c.g,c.b],a:a.a??1})}}ring(t,e,i,n,r,o=18){let a=new Ut;for(let l=0;l<o;l++){let c=l/o*6.283,h=this.r;a.set(r[l%r.length]),this.one({kind:cu,x:t+Math.cos(c)*n,y:e+.15,z:i+Math.sin(c)*n,vx:Math.cos(c)*1.8,vz:Math.sin(c)*1.8,vy:.5+h()*.5,drag:2.6,life:.8+h()*.4,size:.7+h()*.5,grow:1.3,c:[a.r,a.g,a.b],a:.7})}}tick(t){if(this.quiet)return;let{position:e,tint:i,kind:n}=this.g.attributes,r=0;this.list.forEach((o,a)=>{if(o.life<=0||o.t>=o.life){i.setW(a,0);return}r++,o.t+=t;let l=Math.exp(-o.drag*t);o.vx*=l,o.vz*=l,o.vy=o.vy*l-o.g*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.turn+=o.spin*t;let c=o.t/o.life;e.setXYZ(a,o.x,o.y,o.z),i.setXYZW(a,...o.c,o.a*Math.min(1,c*9)*Math.min(1,(1-c)*3)),n.setXYZ(a,o.kind,o.size*(1+o.grow*c)*Math.min(1,.35+c*6),o.turn)}),e.needsUpdate=i.needsUpdate=n.needsUpdate=!0,this.quiet=!r}};var hu=[{grass:110,flowers:40,shadow:1024,ratio:1,flurry:260},{grass:190,flowers:74,shadow:2048,ratio:1.25,flurry:700},{grass:250,flowers:96,shadow:2048,ratio:1.75,flurry:1200}];function Dv(){let s=new Ji(1,1);s.rotateX(-Math.PI/2);let t=new Ee(s,new Oe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uSize:{value:new ct(1,1)},uRound:{value:0},uTint:{value:new Ut("#fff")},uTime:Et.uTime},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec2 uSize;uniform float uRound,uTime;uniform vec3 uTint;void main(){vec2 p=v*uSize,h=uSize*.5;float d=uRound>.5?length(p/h)*min(h.x,h.y)-min(h.x,h.y):length(max(abs(p)-h+.7,0.))-.7;d=-d;if(d<0.)discard;float e=smoothstep(.0,.05,d)*smoothstep(.24,.17,d);float along=uRound>.5?atan(p.y,p.x)*min(h.x,h.y):abs(p.x)>abs(p.y)*h.x/h.y?p.y:p.x;float dash=smoothstep(.30,.38,abs(fract(along*.9+uTime*.35)-.5)*1.2);gl_FragColor=vec4(uTint,max(e*(1.-dash*.9),.13));}"}));return t.renderOrder=7,t.visible=!1,t.frustumCulled=!1,t}var Uv=s=>s*.618%1,uc=class{constructor(t,e=1){Pd(),this.renderer=t,this.tier=e;let i=hu[e];this.scene=new an,this.field=new tc,this.camera=new qe(30,1,1,900),t.shadowMap.enabled=!0,t.shadowMap.type=Ka,t.toneMapping=ln,t.info.autoReset=!1,this.sky=Nd(),this.ground=Dd(),this.sea=Fd(),this.grass=zd(i.grass),this.flowers=Od(i.flowers),this.far=Hd(),this.flurry=Bd(i.flurry),this.weather=new ec(this.scene),this.weather.sun.shadow.mapSize.set(i.shadow,i.shadow),this.scene.add(this.sky,this.far,this.ground,this.sea,this.grass,this.flowers,this.flurry),this.flora=new zr(this.scene),this.steady=new Or(this.scene),this.burst=new hc(this.scene),this.lens=new ic(t,e),this.houses=new Map,this.things=new Map,this.spans=new Map,this.rails=new Map,this.time=0,this.leaving=[],this.busy=0,this.lift=(n,r)=>this.field.goal(n,r),this.view={x:0,z:0,y:0,yaw:.7,pitch:.78,dist:60},this.want={...this.view},this.look={focus:60,range:34,tilt:.9,fade:1},this.dim=1,this.fov=30,this.plate=Dv(),this.scene.add(this.plate),this.none=new Oi(new Uint8Array([0,0,0,255]),1,1),this.none.needsUpdate=!0}size(t,e){let i=Math.min(devicePixelRatio||1,hu[this.tier].ratio)*(this.scale||1);this.renderer.setPixelRatio(1);let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));this.renderer.setSize(n,r,!1),this.lens.size(n,r),this.w=t,this.h=e,this.ph=r,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}sync(t,e){this.state=t;let i=JSON.stringify(t.strokes);i!==this.drawn&&(this.drawn=i,this.field.rebuild(t.strokes));let n=new Set;for(let o of t.houses){n.add(o.id);let a=this.houses.get(o.id),l=`${o.style}|${o.w}|${o.d}|${o.f}|${o.hue}`;!a||a.key!==l?this.house(o,e?"still":a?"change":"new"):a.h=o}for(let o of[...this.houses.keys()])n.has(o)||this.drop(this.houses,o,e);let r=new Set;for(let o of t.props)r.add(o.id),this.things.has(o.id)?this.things.get(o.id).p=o:this.thing(o,e);for(let o of[...this.things.keys()])r.has(o)||this.drop(this.things,o,e);this.settle(e)}settle(t){if(this.pads(),this.spanAll(t),this.railAll(t),this.plant(),this.lights(),t){this.field.settle();for(let e of[...this.houses.values(),...this.things.values()])this.stand(e,1)}}pads(){let t=[...this.houses.values()].map(e=>({x:e.h.x,z:e.h.z,r:e.h.r,w:e.info.w,d:e.info.d,round:e.info.round,id:e.h.id}));this.field.pads=t,this.field.level(),this.field.blocks(t);for(let e of t)this.houses.get(e.id).pad=e;this.keepShadow=0}plant(){this.flora.rebuild(this.state.plants,this.lift)}ghost(t,e){let i=this.shadow,n=t&&`${t.style}|${t.w}|${t.d}|${t.f}|${t.hue}`;if(i&&i.key!==n&&(this.discard(i.mesh),this.shadow=null),!t){this.mark(null);return}let r=this.shadow||=(()=>{let{carve:o,info:a}=Go(t),l=Mi(o);return this.scene.add(l),{key:n,mesh:l,info:a}})();r.mesh.position.set(t.x,Math.max(.72,this.field.goal(t.x,t.z)),t.z),r.mesh.rotation.y=t.r,r.mesh.uniforms.uBuild.value=.5+.03*Math.sin(this.time*5),this.mark({x:t.x,z:t.z,r:t.r,w:r.info.w+.5,d:r.info.d+.5,round:r.info.round,y:r.mesh.position.y},e)}mark(t,e){let i=this.plate;if(i.visible=!!t,!t)return;let n=t.y??Math.max(.1,this.field.height(t.x,t.z));i.position.set(t.x,n+.12,t.z),i.rotation.y=t.r||0,i.scale.set(t.w,1,t.d),i.material.uniforms.uSize.value.set(t.w,t.d),i.material.uniforms.uRound.value=t.round?1:0,i.material.uniforms.uTint.value.set(e?"#ff6b57":t.tint||"#fff6d8")}house(t,e){let i=this.houses.get(t.id),{carve:n,info:r}=Go(t),o=Mi(n),a=e==="still"?1:e==="change"?.46:this.shadow?.48:0;o.uniforms.uBuild.value=a,o.uniforms.uBurst.value=e==="new"?1:0;let l={h:t,key:`${t.style}|${t.w}|${t.d}|${t.f}|${t.hue}`,mesh:o,info:r,t:a,y:i?i.y:this.field.goal(t.x,t.z),kind:"house",pad:i?.pad,chosen:i?.chosen};return o.position.set(t.x,l.y,t.z),o.rotation.y=t.r,i&&this.discard(i.mesh),this.scene.add(o),this.houses.set(t.id,l),l}thing(t,e){let i=Qi[t.t],n=Mi(ac(t.t,t.id)),r={p:t,mesh:n,spec:i,t:e?1:0,y:this.field.goal(t.x,t.z),kind:"prop"};return n.uniforms.uBuild.value=r.t,i.turn&&(r.spin=Mi(lc(t.t)),r.spin.position.set(...i.turn),n.add(r.spin)),n.position.set(t.x,r.y,t.z),n.rotation.y=t.r,this.scene.add(n),this.things.set(t.id,r),r}discard(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.customDepthMaterial&&e.customDepthMaterial.dispose()})}drop(t,e,i){let n=t.get(e);if(t.delete(e),i)return this.discard(n.mesh);this.leaving.push({mesh:n.mesh,t:1});let{x:r,y:o,z:a}=n.mesh.position;this.burst.pop(2,r,o+.8,a,14,["#fff4df","#e9d9bd"],{size:1,grow:1.2,speed:2.6,up:1.4,g:0,a:.75})}spanAll(t){let e=new Map;for(let i of this.state.strokes)if(i.k==="path")for(let n of ep(i,this.field)){let r=n.pts[0],o=n.pts[n.pts.length-1],a=[r,o].flat().map(l=>Math.round(l*2)).join()+"|"+n.w+n.t+n.pts.length+"|"+[r,o].map(l=>Math.round(this.field.goal(...l)*5));e.set(a,n)}for(let[i,n]of[...this.spans])e.has(i)||(this.spans.delete(i),t?this.discard(n.mesh):this.leaving.push({mesh:n.mesh,t:1}));for(let[i,n]of e)if(!this.spans.has(i)){let r=ip(n,this.field),o=Mi(r.carve);o.uniforms.uBuild.value=t?1:0,this.scene.add(o);let a=0,l=0;for(let h of r.deck)a+=h.x,l+=h.z;a/=r.deck.length,l/=r.deck.length;let c=Math.max(...r.deck.map(h=>Math.hypot(h.x-a,h.z-l)))+2;this.spans.set(i,{mesh:o,deck:r.deck,w:r.w,pier:r.pier,t:t?1:0,x:a,z:l,r:c}),t||this.onSpan?.(r.pier,a,l)}}railAll(t){let e=new Set,i=(n,r)=>this.field.paved(n,r)>.3;for(let n of this.state.fences){let r=JSON.stringify(n.p)+n.p.filter((a,l)=>l%6===0).map((a,l)=>Math.round(this.field.goal(a,n.p[l*6+1])*8)).join()+n.p.map((a,l)=>l%2?"":+i(a,n.p[l+1])).join("");if(e.add(r),this.rails.has(r))continue;let o=Mi(cc(n.p,this.lift,i));o.uniforms.uBuild.value=t?1:0,this.scene.add(o),this.rails.set(r,{mesh:o,t:t?1:0,f:n})}for(let[n,r]of[...this.rails])e.has(n)||(this.rails.delete(n),t?this.discard(r.mesh):this.leaving.push({mesh:r.mesh,t:1}))}lights(){let t=[],e=[];for(let{h:i,info:n}of this.houses.values()){let r=Math.sin(i.r),o=Math.cos(i.r),a=n.d/2+1.1,l=Math.max(n.w,n.d);if(t.push([i.x+r*a,i.z+o*a,5.4,[1,.66,.32]],[i.x,i.z,l*.5+4.6,[.62,.38,.18]]),n.smoke){let[c,h,u]=n.smoke;e.push([0,i.x+c*o+u*r,(this.houses.get(i.id).pad?.y??1)+h,i.z-c*r+u*o])}}for(let{p:i,spec:n}of this.things.values()){let r=this.field.goal(i.x,i.z);n.light&&t.push([i.x,i.z,n.light[0],n.light[1]]),n.fire&&e.push([1,i.x,r,i.z],[3,i.x,r,i.z]),n.smoke&&e.push([0,i.x,r+.5,i.z]),n.water&&e.push([2,i.x,r+1.62,i.z])}this.field.lights(t),this.steady.set(e)}stand(t,e){let i=t.pad?t.pad.y:this.field.goal(t.mesh.position.x,t.mesh.position.z);t.y=St(t.y,i,e)}deckAt(t,e){let i=-9;for(let n of this.spans.values()){if(Math.hypot(t-n.x,e-n.z)>n.r)continue;let r=9,o=0;for(let a of n.deck){let l=Math.hypot(t-a.x,e-a.z);l<r&&(r=l,o=a.y)}r<n.w+.1&&o>i&&(i=o)}return i}floor(t,e){return Math.max(this.field.height(t,e),this.deckAt(t,e))}dry(t,e){return this.field.goal(t,e)>.3||this.deckAt(t,e)>0}houseAt(t,e,i=0){for(let n of this.houses.values()){let{h:r,info:o}=n,a=Math.cos(r.r),l=Math.sin(r.r),c=t-r.x,h=e-r.z,u=Math.abs(c*a-h*l),f=Math.abs(c*l+h*a);if(o.round?Math.hypot(u,f)<o.w/2+i:u<o.w/2+i&&f<o.d/2+i)return n}return null}pick(t){let e=null,i=1e9,n=new L,r=new $e,o=new kn,a=new Gt;for(let l of[...this.houses.values(),...this.things.values()]){if(l.mesh.updateMatrixWorld(),a.copy(l.mesh.matrixWorld).invert(),o.copy(t).applyMatrix4(a),l.kind==="house")r.min.set(-l.info.w/2,0,-l.info.d/2),r.max.set(l.info.w/2,l.info.top,l.info.d/2);else{let c=Math.max(.6,l.spec.r+.3);r.min.set(-c,0,-c),r.max.set(c,l.spec.turn?5:2.8,c)}if(o.intersectBox(r,n)){n.applyMatrix4(l.mesh.matrixWorld);let c=n.distanceTo(t.origin);c<i&&(i=c,e=l)}}return e&&{e,far:i}}screen(t,e,i){let n=new L(t,e,i).project(this.camera);return{x:(n.x*.5+.5)*this.w,y:(.5-n.y*.5)*this.h,ok:n.z<1&&n.z>-1}}ray(t,e){let i=new Po;return i.setFromCamera(new ct(t/this.w*2-1,1-e/this.h*2),this.camera),i.ray}tick(t){this.time+=t,Et.uTime.value=this.time;let e=Et.uNight.value;this.field.tick(t),this.far.tick(this.time);let i=1-Math.exp(-t*6.5);for(let n of this.houses.values()){this.stand(n,i);let r=n.mesh,o=r.uniforms;if(n.t<1){let c=n.t;n.t=Math.min(1,n.t+t/(n.info.top*.1+.95)),o.uBuild.value=n.t,c<.96&&n.t>=.96&&(o.uBurst.value=0,this.burst.ring(n.h.x,n.y+.2,n.h.z,Math.max(n.info.w,n.info.d)*.5,["#fff2da","#e8d6b4"]),this.onBuilt?.(n))}r.position.set(n.h.x,n.y,n.h.z),r.rotation.y=n.h.r;let a=.22+Uv(n.h.id)*.5,l=xt((e-a)/.1);o.uLamp.value=l>0&&l<1?l*(.75+.25*Math.sin(this.time*40)):l,o.uChosen.value+=((n.chosen?1:0)-o.uChosen.value)*i}for(let n of this.things.values()){this.stand(n,i);let r=n.mesh,o=r.uniforms;n.t<1&&(n.t=Math.min(1,n.t+t/.9),o.uBuild.value=n.t),r.position.set(n.p.x,n.y,n.p.z),r.rotation.y=n.p.r,o.uLamp.value=xt((e-.3)/.1),o.uChosen.value+=((n.chosen?1:0)-o.uChosen.value)*i,n.spin&&(n.spin.rotation.z-=t*(.55+.25*Math.sin(this.time*.3)),n.spin.uniforms.uBuild.value=n.t)}for(let n of[this.spans,this.rails])for(let r of n.values())r.t<1&&(r.t=Math.min(1,r.t+t/1.1),r.mesh.uniforms.uBuild.value=r.t);this.leaving=this.leaving.filter(n=>(n.t-=t*2.4,n.mesh.uniforms.uBuild.value=Math.max(0,n.t),n.t<=0&&this.discard(n.mesh),n.t>0)),this.burst.tick(t)}aim(t){let e=this.view,i=this.want,n=t?1-Math.exp(-t*9):1;for(let r of["x","z","yaw","pitch","dist"])e[r]=St(e[r],i[r],n);e.y=St(e.y,Math.max(0,this.field.height(e.x,e.z))*.6,t?1-Math.exp(-t*3):1),this.place()}place(){let t=this.view,e=this.camera,i=Math.cos(t.pitch)*t.dist;e.position.set(t.x+Math.sin(t.yaw)*i,t.y+Math.sin(t.pitch)*t.dist,t.z+Math.cos(t.yaw)*i),e.position.y=Math.max(e.position.y,this.field.height(e.position.x,e.position.z)+1.2),e.lookAt(t.x,t.y+.6,t.z),e.updateMatrixWorld(),this.look.focus=t.dist,this.look.range=7+t.dist*.42,this.look.tilt=.9}draw(t,e){let i=this.view,n=this.renderer,r=this.camera;n.info.reset(),this.weather.tick(t,i,e??xt(i.dist*.62,16,58)),this.flora.tick(this.weather.blend),r.updateMatrixWorld();for(let f of[this.grass,this.flowers]){let d=f.uniforms,g=Math.sqrt(f.geometry.instanceCount),x=f===this.grass?xt(i.dist*1.35/g,.16,.4):xt(i.dist*1.35/g,.42,.95),m=Math.pow(2,Math.round(Math.log2(x)*2)/2);d.uStep.value=m,d.uTall.value=f===this.grass?(e?.6:1)*St(.75,1.25,xt((m-.16)/.24)):St(.9,1.35,xt((m-.42)/.5));let p=e?6:0;d.uFocus.value.set(i.x-Math.sin(i.yaw)*p,i.z-Math.cos(i.yaw)*p)}let o=this.flurry.uniforms,a=this.weather.blend,l=Et.uNight.value;o.uCenter.value.set(i.x,Math.max(0,i.y)-1,i.z);let c=[[a[0],0,.16*(1-l*.5)],[a[1]*l,1,.3],[a[2],2,.34],[a[3],3,1]].sort((f,d)=>d[0]-f[0])[0];o.uKind.value=c[1],o.uAmount.value=c[0]>.5?c[2]*(c[0]-.5)*2:0;let h=xt(i.dist*.9,26,60);o.uBox.value.set(h,18,h);let u=this.ph/(2*Math.tan(r.fov*Math.PI/360));o.uScale.value=this.steady.u.uScale.value=this.burst.u.uScale.value=u,n.shadowMap.autoUpdate=!this.calm,this.calm&&(n.shadowMap.needsUpdate=(this.beat=(this.beat||0)+1)%4===1),this.sky.position.copy(r.position),this.lens.render(this.scene,r,{...this.look,time:this.time,night:l,dim:this.dim})}drawRoom(t){let e=[Et.uSnow.value,Et.uNight.value,Et.uGlow.value],i=this.renderer;i.info.reset(),i.shadowMap.autoUpdate=!0,Et.uSnow.value=0,Et.uNight.value=.45,Et.uGlow.value=this.none,Et.uTime.value=this.time,t.fx.u.uScale.value=this.ph/(2*Math.tan(this.camera.fov*Math.PI/360)),this.camera.updateMatrixWorld(),this.lens.render(t.scene,this.camera,{...this.look,time:this.time,night:.5,dim:this.dim}),[Et.uSnow.value,Et.uNight.value,Et.uGlow.value]=e}lensTo(t,e){this.fov=St(this.fov,t,e?1-Math.exp(-e*5):1),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}dispose(){this.scene.traverse(t=>{if(t.geometry?.dispose(),t.material)for(let e of[t.material].flat())e.dispose()}),this.lens.dispose(),this.renderer.dispose()}};var{sin:jt,cos:Wo,PI:uu,hypot:dc,abs:En,max:Xo,min:pc,exp:Nv}=Math,Fv=(s,t,e)=>{let i=Xo(e-En(s-t),0)/e;return pc(s,t)-i*i*e*.25},kv=(s,t,e)=>{let i=(s[0]-t[0])/e[0],n=(s[1]-t[1])/e[1],r=(s[2]-t[2])/e[2],o=dc(i,n,r),a=dc(i/e[0],n/e[1],r/e[2]);return o*(o-1)/(a||1e-6)},zv=(s,t,e,i,n=i)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],l=xt(((s[0]-t[0])*r+(s[1]-t[1])*o+(s[2]-t[2])*a)/(r*r+o*o+a*a));return dc(s[0]-t[0]-r*l,s[1]-t[1]-o*l,s[2]-t[2]-a*l)-St(i,n,l)},Yn=s=>{let t=new Ut(s);return[t.r,t.g,t.b]};function se(s,t,e,i,n){let r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let y of s)for(let _=0;_<3;_++)r[_]=pc(r[_],y.lo[_]),o[_]=Xo(o[_],y.hi[_]);let a=r.map((y,_)=>Math.ceil((o[_]-y)/e)+4),l=r.map(y=>y-e*1.5),c=new Float32Array(a[0]*a[1]*a[2]),h=y=>{let _=9;for(let v of s)_=Fv(_,v.f(y),v.k??t);return _};for(let y=0,_=0;y<a[2];y++)for(let v=0;v<a[1];v++)for(let w=0;w<a[0];w++)c[_++]=h([l[0]+w*e,l[1]+v*e,l[2]+y*e]);let u=new Int32Array(c.length).fill(-1),f=1,d=a[0],g=a[0]*a[1],x=[0,f,d,f+d,g,f+g,d+g,f+d+g],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],p=y=>[y&1,y>>1&1,y>>2&1];for(let y=0;y<a[2]-1;y++)for(let _=0;_<a[1]-1;_++)for(let v=0;v<a[0]-1;v++){let w=v+_*d+y*g,E=0,A=[0,0,0];for(let[B,$]of m){let H=c[w+x[B]],j=c[w+x[$]];if(H<0==j<0)continue;let it=H/(H-j),ft=p(B),Bt=p($);for(let Qt=0;Qt<3;Qt++)A[Qt]+=St(ft[Qt],Bt[Qt],it);E++}if(!E)continue;let T=[l[0]+(v+A[0]/E)*e,l[1]+(_+A[1]/E)*e,l[2]+(y+A[2]/E)*e],b=e*.5,M=[0,1,2].map(B=>{let $=T.slice(),H=T.slice();return $[B]+=b,H[B]-=b,h($)-h(H)}),C=dc(...M)||1,D=9,F=s[0].c,O=0,V=[0,0,0];for(let B of s){let $=B.f(T),H=Nv(-Xo(0,$)*70-Xo(0,$-D)*0);$<D&&(D=$);let j=typeof B.c=="function"?B.c(T):B.c,it=H*H*H*(B.w??1);for(let ft=0;ft<3;ft++)V[ft]+=j[ft]*it;O+=it}u[w]=i.p.length/3,i.p.push(...T),i.n.push(M[0]/C,M[1]/C,M[2]/C),i.c.push(V[0]/O,V[1]/O,V[2]/O),i.b.push(n,0,0,0),i.w.push(1,0,0,0),i.s.push(1)}for(let y=1;y<a[2]-1;y++)for(let _=1;_<a[1]-1;_++)for(let v=1;v<a[0]-1;v++){let w=v+_*d+y*g,E=c[w]<0;for(let[A,T,b]of[[f,d,g],[d,g,f],[g,f,d]]){let M=c[w+A]<0;if(E===M)continue;let C=u[w],D=u[w-T],F=u[w-T-b],O=u[w-b];pc(C,D,F,O)<0||(E?i.i.push(C,D,F,C,F,O):i.i.push(C,F,D,C,O,F))}}}var Yt=(s,t,e,i,n)=>({f:r=>kv(r,s,t),lo:s.map((r,o)=>r-t[o]),hi:s.map((r,o)=>r+t[o]),c:typeof e=="string"?Yn(e):e,k:i,w:n}),ye=(s,t,e,i,n=e,r)=>({f:o=>zv(o,s,t,e,n),lo:s.map((o,a)=>pc(o-e,t[a]-n)),hi:s.map((o,a)=>Xo(o+e,t[a]+n)),c:typeof i=="string"?Yn(i):i,k:r}),Ae=(s,t,e,i,n,r=0)=>{let l=s.p.length/3,c=typeof n=="string"?Yn(n):n;for(let u=0;u<=7;u++)for(let f=0;f<=10;f++){let d=-uu/2+uu*u/7,g=f/10*uu*2,x=Wo(d)*Wo(g),m=jt(d),p=Wo(d)*jt(g);s.p.push(e[0]+x*i[0],e[1]+m*i[1],e[2]+p*i[2]),s.n.push(x/i[0]*i[1],m,p/i[2]*i[1]),s.c.push(...c),s.b.push(t,0,0,0),s.w.push(1,0,0,0),s.s.push(r)}let h=11;for(let u=0;u<7;u++)for(let f=0;f<10;f++){let d=l+u*h+f;s.i.push(d,d+h,d+1,d+1,d+h,d+h+1)}},us=(s,t,e,i,n,r,o=0)=>{for(let a of[-1,1])Ae(s,t,[a*e,i,n],[r,r*1.22,r*.62],"#241c1f",0),Ae(s,t,[a*e+r*.3,i+r*.48,n+r*.5],[r*.36,r*.36,r*.22],"#ffffff",0),Ae(s,t,[a*e-r*.28,i-r*.46,n+r*.52],[r*.17,r*.17,r*.12],"#dfe6ff",0)},Ov=()=>({p:[],n:[],c:[],b:[],w:[],s:[],i:[]}),fu=(s,t,e)=>{let i=Yn(s),n=Yn(t);return r=>{let o=e(r);return i.map((a,l)=>St(a,n[l],o))}},fc=(s,t,e)=>[["root",-1,[0,0,0]],["body",0,[0,s,0]],["head",1,[0,s*1.18,t*.5]],["tail",1,[0,s*1.05,-t*.5]],["fl",1,[-e,s*.82,t*.34]],["fr",1,[e,s*.82,t*.34]],["bl",1,[-e,s*.82,-t*.34]],["br",1,[e,s*.82,-t*.34]],["earL",2,[-e*.8,s*1.7,t*.5]],["earR",2,[e*.8,s*1.7,t*.5]]],Bv={cat(s,[t,e,i]){let r=fc(.34,.52,.105),o=Yn(i),a=fu(t,e,c=>xt(jt(c[2]*30+En(c[0])*7)*2.2-1)*xt((c[1]-.33)*9)),l=fu(t,e,c=>c[1]>.66?xt(jt(c[0]*58)*2.2-.9):0);se([Yt([0,.34,0],[.155,.15,.275],a),Yt([0,.29,.1],[.125,.125,.17],o,.07,.8),Yt([0,.36,-.15],[.155,.155,.16],a)],.09,.024,s,1),se([Yt([0,.6,.33],[.205,.178,.178],l),Yt([0,.535,.455],[.095,.065,.075],o,.06),ye([0,.42,.22],[0,.55,.31],.095,t,.1)],.07,.021,s,2);for(let c of[-1,1])se([ye([c*.125,.7,.33],[c*.165,.835,.32],.062,t,.018)],.02,.016,s,c<0?8:9);for(let c of[-1,1])Ae(s,c<0?8:9,[c*.142,.745,.368],[.028,.05,.02],"#f3a9a4",.5);return se([ye([0,.4,-.24],[0,.52,-.36],.046,t,.042),ye([0,.52,-.36],[0,.7,-.37],.042,t,.04),ye([0,.7,-.37],[0,.79,-.33],.04,i,.034)],.05,.02,s,3),[[-1,1,4],[1,1,5],[-1,-1,6],[1,-1,7]].forEach(([c,h,u])=>se([ye([c*.095,.28,h*.165],[c*.098,.075,h*.175],.056,t,.047),Yt([c*.098,.045,h*.175+.022],[.054,.045,.068],o,.04)],.04,.02,s,u)),us(s,2,.082,.612,.494,.031),Ae(s,2,[0,.562,.525],[.021,.015,.013],"#e87d80",.1),r},dog(s,[t,e,i]){let r=fc(.33,.56,.11),o=Yn(i);se([Yt([0,.34,0],[.165,.155,.3],t),Yt([0,.28,.13],[.14,.135,.16],o,.07)],.09,.025,s,1),se([Yt([0,.62,.34],[.205,.185,.185],fu(t,i,a=>xt(1-En(a[0])*24)*xt((a[2]-.36)*12))),Yt([0,.55,.49],[.095,.072,.11],o,.06),ye([0,.42,.24],[0,.56,.32],.105,t,.11)],.07,.021,s,2);for(let a of[-1,1])se([ye([a*.13,.74,.32],[a*.175,.9,.3],.07,t,.03)],.02,.017,s,a<0?8:9);for(let a of[-1,1])Ae(s,a<0?8:9,[a*.15,.8,.355],[.03,.06,.02],"#ffd9c7",.5);return se([ye([0,.43,-.27],[0,.56,-.35],.062,t,.05),Yt([0,.6,-.36],[.05,.06,.05],o)],.04,.02,s,3),[[-1,1,4],[1,1,5],[-1,-1,6],[1,-1,7]].forEach(([a,l,c])=>se([ye([a*.1,.26,l*.19],[a*.1,.07,l*.2],.06,t,.05),Yt([a*.1,.045,l*.2+.02],[.058,.046,.07],o,.04)],.04,.02,s,c)),us(s,2,.08,.64,.502,.03),Ae(s,2,[0,.588,.592],[.034,.026,.022],"#2b2022",0),Ae(s,2,[0,.508,.565],[.028,.035,.014],"#f2828c",.2),r},rabbit(s,[t,e,i]){let r=fc(.26,.36,.08);se([Yt([0,.25,-.03],[.155,.165,.2],t),Yt([0,.2,.07],[.11,.12,.12],i,.06)],.08,.022,s,1),se([Yt([0,.47,.15],[.158,.148,.148],t),Yt([0,.42,.255],[.075,.055,.055],i,.05)],.05,.019,s,2);for(let o of[-1,1])se([ye([o*.062,.58,.13],[o*.088,.86,.09],.048,t,.038)],.02,.016,s,o<0?8:9),Ae(s,o<0?8:9,[o*.078,.73,.145],[.022,.1,.014],"#f5b3b3",.5);return se([Yt([0,.27,-.24],[.07,.07,.07],i)],.02,.02,s,3),[[-1,1,4],[1,1,5],[-1,-1,6],[1,-1,7]].forEach(([o,a,l])=>se([ye([o*.08,.16,a*.1],[o*.085,.05,a*.12+.03],a>0?.042:.062,t,.04)],.03,.018,s,l)),us(s,2,.078,.492,.275,.026),Ae(s,2,[0,.446,.312],[.016,.012,.01],"#e9858b",.1),r},sheep(s,[t,e,i]){let r=fc(.42,.6,.13),o=[[0,.47,0,.24]];for(let a=0;a<20;a++){let l=a*2.4,c=1-2*(a+.5)/20,h=Math.sqrt(1-c*c);o.push([Wo(l)*h*.17,.47+c*.15,jt(l)*h*.27,.115])}se(o.map(([a,l,c,h])=>Yt([a,l,c],[h,h,h],t)),.035,.028,s,1),se([Yt([0,.6,.4],[.12,.145,.14],e),...[[0,.73,.34],[-.08,.7,.33],[.08,.7,.33]].map(a=>Yt(a,[.075,.065,.075],t,.02))],.04,.021,s,2);for(let a of[-1,1])se([Yt([a*.16,.64,.36],[.075,.036,.045],e)],.02,.018,s,a<0?8:9);return se([Yt([0,.48,-.32],[.06,.07,.06],t)],.02,.02,s,3),[[-1,1,4],[1,1,5],[-1,-1,6],[1,-1,7]].forEach(([a,l,c])=>se([ye([a*.12,.32,l*.17],[a*.12,.05,l*.17],.042,e,.04)],.03,.019,s,c)),us(s,2,.062,.625,.52,.024),Ae(s,2,[0,.565,.54],[.018,.012,.01],"#e9a0a0",.2),r},bird(s,[t,e,i],n,r){let o=[["root",-1,[0,0,0]],["body",0,[0,.22,0]],["head",1,[0,.36,.09]],["tail",1,[0,.26,-.18]],["fl",1,[-.13,.28,.02]],["fr",1,[.13,.28,.02]],["bl",0,[-.06,.13,0]],["br",0,[.06,.13,0]]];if(r==="chick"){se([Yt([0,.23,0],[.175,.165,.18],t),Yt([0,.19,.06],[.13,.115,.13],i,.06)],.06,.021,s,1),se([Yt([0,.43,.035],[.165,.152,.158],t),ye([0,.56,.02],[.02,.625,-.01],.022,t,.009),ye([0,.56,.03],[-.03,.61,.03],.018,t,.008)],.04,.019,s,2),Ae(s,2,[0,.415,.205],[.04,.026,.05],"#f28a2a",.1),Ae(s,2,[0,.395,.19],[.03,.016,.036],"#d96f1c",.1),us(s,2,.078,.455,.172,.024);for(let a of[-1,1])Ae(s,2,[a*.112,.405,.142],[.03,.02,.016],"#ffab7a",.5)}else if(r==="hen"){se([Yt([0,.25,-.02],[.165,.165,.215],t),ye([0,.28,.08],[0,.44,.12],.1,t,.078),Yt([0,.2,.08],[.12,.11,.12],i,.06)],.07,.021,s,1),se([Yt([0,.5,.125],[.088,.09,.09],t)],.03,.018,s,2);for(let[a,l,c]of[[.602,.165,.03],[.618,.12,.036],[.6,.075,.03]])Ae(s,2,[0,a,l],[.018,c,c],"#e2453a",.3);Ae(s,2,[0,.435,.205],[.018,.032,.014],"#e2453a",.3),Ae(s,2,[0,.49,.225],[.022,.018,.04],"#f2a032",.1),us(s,2,.048,.52,.2,.015),se([ye([0,.34,-.18],[0,.5,-.29],.062,e,.045),ye([-.03,.32,-.17],[-.05,.44,-.29],.05,t,.035),ye([.03,.32,-.17],[.05,.44,-.29],.05,t,.035)],.04,.02,s,3)}else se([Yt([0,.17,-.02],[.155,.125,.225],t),ye([0,.17,.11],[0,.32,.14],.075,t,.06)],.06,.021,s,1),se([Yt([0,.385,.15],[.088,.086,.092],e)],.03,.017,s,2),Ae(s,2,[0,.362,.262],[.045,.018,.062],"#f2a832",.1),us(s,2,.056,.408,.215,.016),se([ye([0,.2,-.2],[0,.29,-.29],.055,t,.022)],.03,.019,s,3);for(let a of[-1,1]){let l=r==="duck"?.2:.25;se([Yt([a*(r==="chick"?.165:.15),l,-.02],[.035,.085,r==="chick"?.085:.13],r==="duck"?i:r==="hen"?e:t)],.02,.018,s,a<0?4:5),Ae(s,a<0?6:7,[a*.062,.066,0],[.012,.066,.012],"#f0962e",.2),Ae(s,a<0?6:7,[a*.062,.012,.026],[.036,.012,.046],"#f0962e",.2)}if(r==="duck")for(let a of[-1,1])for(let l of[1]);return o},pal(s,[t,e,i,n,r],o,a){let l=[["root",-1,[0,0,0]],["body",0,[0,.36,0]],["head",1,[0,.62,0]],["tail",1,[0,.3,-.15]],["fl",1,[-.155,.53,0]],["fr",1,[.155,.53,0]],["bl",0,[-.082,.24,0]],["br",0,[.082,.24,0]],["earL",2,[-.15,1.02,0]],["earR",2,[.15,1.02,0]]],c=Yn(n),h=Yn(r),u=x=>x[1]>.555||x[1]<.275||(a==="fox"||a==="bear")&&jt(x[1]*90)>.35?h:c;se([Yt([0,.37,0],[.178,.2,.152],u),Yt([0,.28,0],[.188,.115,.16],u,.06),Yt([0,.56,0],[.1,.06,.09],u,.05)],.07,.021,s,1);let f=[Yt([0,.83,0],[.245,.215,.208],a==="panda"?i:t)];if(a==="frog"?f.push(Yt([-.115,1.015,.06],[.082,.082,.082],t),Yt([.115,1.015,.06],[.082,.082,.082],t),Yt([0,.775,.09],[.19,.11,.13],i,.06)):a==="fox"?f.push(ye([0,.77,.14],[0,.755,.275],.098,i,.04),Yt([-.13,.775,.1],[.1,.085,.1],i,.06),Yt([.13,.775,.1],[.1,.085,.1],i,.06)):a==="penguin"?f.push(Yt([-.075,.83,.075],[.12,.145,.145],i,.05),Yt([.075,.83,.075],[.12,.145,.145],i,.05)):f.push(Yt([0,.765,.165],[.105,.078,.082],i,.05)),se(f,.06,.021,s,2),a==="bear"||a==="panda")for(let x of[-1,1])se([Yt([x*.172,1.005,-.01],[.078,.078,.048],e)],.02,.018,s,x<0?8:9),Ae(s,x<0?8:9,[x*.172,1,.034],[.046,.046,.014],i,.5);if(a==="rabbit")for(let x of[-1,1])se([ye([x*.1,.99,0],[x*.145,1.36,-.03],.062,t,.048)],.02,.018,s,x<0?8:9),Ae(s,x<0?8:9,[x*.128,1.18,.04],[.028,.13,.014],"#f6b7ba",.5);if(a==="cat"||a==="fox")for(let x of[-1,1])se([ye([x*.15,.96,0],[x*.205,1.12,-.01],.085,t,.02)],.02,.018,s,x<0?8:9),Ae(s,x<0?8:9,[x*.176,1.02,.058],[.034,.055,.018],a==="fox"?"#3b2a26":"#f6b7ba",.5);if(a==="panda")for(let x of[-1,1])Ae(s,2,[x*.098,.85,.176],[.058,.066,.03],e,.5);us(s,2,...a==="frog"?[.115,1.025,.128,.036]:a==="penguin"?[.082,.855,.205,.028]:[.095,.85,.196,.031]);for(let x of[-1,1])Ae(s,2,[x*.158,.778,a==="fox"?.15:.158],[.036,.022,.018],"#ff9f95",.5);a==="penguin"?Ae(s,2,[0,.792,.235],[.046,.024,.05],"#f49a2c",.1):a==="frog"?Ae(s,2,[0,.8,.222],[.05,.008,.01],"#5a3a34",.4):Ae(s,2,[0,a==="fox"?.772:.798,a==="fox"?.318:.245],[.026,.019,.017],"#33262a",0),a==="fox"?se([ye([0,.29,-.15],[.02,.4,-.34],.068,t,.095),ye([.02,.4,-.34],[.02,.55,-.4],.085,i,.03)],.05,.022,s,3):a==="cat"?se([ye([0,.28,-.15],[0,.4,-.32],.036,t,.034),ye([0,.4,-.32],[0,.58,-.32],.034,t,.03)],.03,.019,s,3):a!=="frog"&&se([Yt([0,.29,-.17],[.052,.052,.052],a==="panda"?e:t)],.02,.019,s,3);let g=a==="panda"||a==="penguin"?e:t;for(let x of[-1,1])se([ye([x*.15,.52,0],[x*.215,.4,.02],.058,n,.054),ye([x*.215,.4,.02],[x*.232,.325,.035],.048,g,.05)],.02,.019,s,x<0?4:5),se([ye([x*.085,.22,0],[x*.088,.08,0],.066,r,.06),Yt([x*.088,.046,.03],[.066,.046,.088],g,.02)],.02,.019,s,x<0?6:7);return l}},Ei={cat:{name:"고양이",make:"cat",colors:[["#f0a45a","#c9702f","#fff3e2"],["#8f8c94","#5c5a66","#f6f4f2"],["#f6efe4","#e2a565","#ffffff"]],scale:1,sound:"purr",say:["골골골…","야옹!"]},dog:{name:"강아지",make:"dog",colors:[["#e6a25c","#b87436","#fff6e8"],["#6b5a52","#3d3230","#f4e9dc"],["#f7ead2","#d9bd92","#ffffff"]],scale:1,sound:"bark",say:["멍멍!","헤헤"]},rabbit:{name:"토끼",make:"rabbit",colors:[["#fbf6f0","#e2d6c8","#ffffff"],["#c69b72","#8d6748","#f7ead8"],["#a7a4ac","#77747e","#f1eff2"]],scale:1,sound:"pop",say:["킁킁","깡충!"]},hen:{name:"닭",make:"bird",kind:"hen",colors:[["#fbf4e6","#e9d9bd","#ffffff"],["#b9683a","#6f3a22","#e0a570"]],scale:1.05,sound:"cluck",say:["꼬꼬댁!","꼬꼬꼬"]},chick:{name:"병아리",make:"bird",kind:"chick",colors:[["#ffd862","#f0b83a","#ffeeb0"]],scale:.82,sound:"peep",say:["삐약!","삐약삐약"]},duck:{name:"오리",make:"bird",kind:"duck",swim:!0,colors:[["#fdf8ec","#fdf8ec","#efe6d2"],["#9a7a56","#2f6b4f","#c4a67c"]],scale:1.05,sound:"quack",say:["꽥꽥!","첨벙"]},sheep:{name:"양",make:"sheep",colors:[["#fdf8ef","#54484a","#fdf8ef"],["#f7d9dd","#6b5552","#fff"]],scale:1.05,sound:"baa",say:["매애~","폭신폭신"]}},Pi=[["보리","bear",["#c08a57","#a87343","#f2dcc0","#5b8fc7","#f6efe0"]],["몽실이","rabbit",["#fbf3ec","#e8dacb","#ffffff","#ef8fa6","#fff6ee"]],["호빵이","panda",["#fbf8f4","#3a363c","#fdfbf8","#7fbf8e","#e9dfc8"]],["단풍이","fox",["#e5823d","#8a4526","#fff3e4","#4d8b7a","#f4d58c"]],["까망이","cat",["#5c5966","#3d3b46","#ece8ee","#f2b740","#fff3dc"]],["퐁당이","frog",["#84bd58","#5e9440","#eef3c8","#e97b5a","#f9ecd2"]],["뒤뚱이","penguin",["#46587c","#35445f","#fdfaf4","#e6596a","#fff4ea"]],["솜이","rabbit",["#c9a27c","#a27d5a","#f8ecdc","#8c79c4","#f2e8fb"]],["꿀밤이","bear",["#8a5d3f","#6e4830","#e5c7a2","#e8a33c","#fff1d4"]],["나비","cat",["#f2b269","#d98e44","#fff6ea","#5aa6a8","#fdf2dd"]]],du=new Map,Hv;function Vv(s,t,e,i){if(du.has(s))return du.get(s);let n=Ov(),r=Bv[t](n,e,1,i),o=new be,a=(c,h)=>new pe(c,h);o.setAttribute("position",a(n.p,3)),o.setAttribute("normal",a(n.n,3)),o.setAttribute("color",a(n.c,3)),o.setAttribute("skinIndex",new Ts(n.b,4)),o.setAttribute("skinWeight",a(n.w,4)),o.setAttribute("fuzz",a(n.s,1)),o.setIndex(n.i),o.computeBoundingSphere(),o.boundingSphere.radius*=1.6;let l={g:o,bones:r};return du.set(s,l),l}function pu(){return Hv||=hn(new Ci({vertexColors:!0,roughness:.82}),{key:"plush",snow:0,vertexPars:"attribute float fuzz;varying float vFuzz;varying vec3 vRest;",vertex:"vFuzz=fuzz;vRest=position;",fragmentPars:"varying float vFuzz;varying vec3 vRest;uniform vec3 uSkyLow;",surface:"diffuseColor.rgb*=1.+vFuzz*(texture2D(uNoise,vRest.xy*3.1+vRest.zz*2.3).a-.5)*.16; roughnessFactor=mix(.16,.95,vFuzz);",emissive:"float rimF=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.6); totalEmissiveRadiance+=diffuseColor.rgb*uSkyLow*rimF*.42*vFuzz*(1.-uNight*.75); totalEmissiveRadiance+=diffuseColor.rgb*.055*uNight;"})}function un(s,t=0,e){let i=e?null:Ei[s],n=e?e[2]:i.colors[t%i.colors.length],r=e?"pal":i.make,o=e?e[1]:i.kind,{g:a,bones:l}=Vv(e?"pal-"+e[0]:s+t%i.colors.length,r,n,o),c=l.map(([g])=>{let x=new ss;return x.name=g,x}),h={};l.forEach(([g,x,m],p)=>{let y=x<0?[0,0,0]:l[x][2];c[p].position.set(m[0]-y[0],m[1]-y[1],m[2]-y[2]),x>=0&&c[x].add(c[p]),h[g]=c[p],c[p].userData.rest=c[p].position.clone()});let u=new As(a,pu()),f=new ai;u.add(c[0]),u.bind(new Rs(c)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,f.add(u);let d=e?1.18:i.scale*1.15;return u.scale.setScalar(d),{root:f,mesh:u,J:h,bird:r==="bird",upright:!!e,scale:d}}function Tn(s,t,e){let{J:i}=s,n=e.walk,r=e.phase,o=i.body,a=o.userData.rest,l=jt(t*2.4+e.seed)*.5+.5,c=e.sit||0,h=e.joy||0;if(i.root.position.y=0,i.root.rotation.set(0,0,0),s.upright){o.position.y=a.y+En(jt(r))*.035*n-c*.16+h*En(jt(t*7))*.12,o.rotation.set(.1*n,jt(r)*.1*n,jt(r)*.05*n),o.scale.set(1+l*.012,1+l*.014,1+l*.012),i.head.rotation.set(-.06*n+jt(t*1.1+e.seed)*.04-h*.16+c*.05,(e.look||0)+jt(t*.6+e.seed)*.18*(1-n),jt(t*.8+e.seed*2)*.05),i.fl.rotation.set(jt(r)*.85*n,0,-.1-h*(2.3+.3*jt(t*13))),i.fr.rotation.set(-jt(r)*.85*n-(e.wave||0)*.4,0,.1+h*(2.3+.3*jt(t*13))+(e.wave||0)*(2.35+.42*jt(t*9))),i.bl.rotation.x=-jt(r)*.85*n-c*1.45,i.br.rotation.x=jt(r)*.85*n-c*1.45;for(let u of[i.bl,i.br])u.position.y=u.userData.rest.y-c*.13;if(i.tail&&(i.tail.rotation.y=jt(t*3+e.seed)*.22),i.earL){let u=jt(t*2.1+e.seed)*.05+En(jt(r))*.12*n;i.earL.rotation.x=i.earR.rotation.x=-u}}else if(s.bird){let u=e.swim||0;o.position.y=a.y+En(jt(r))*.02*n*(1-u)+(u?jt(t*1.8+e.seed)*.012-.07:0),o.rotation.set((e.peck||0)*.55,0,jt(r)*.13*n*(1-u)),i.head.rotation.set((e.peck||0)*.75+jt(r*2)*.12*n,jt(t*.9+e.seed)*.35*(1-n),jt(t*1.3+e.seed)*.08);let f=h*(1.1+.7*jt(t*24));i.fl.rotation.z=-.05-f,i.fr.rotation.z=.05+f,i.bl.rotation.x=jt(r)*.75*n,i.br.rotation.x=-jt(r)*.75*n,i.bl.visible=i.br.visible=!0,i.root.position.y=h*En(jt(t*8))*.1,i.tail.rotation.y=jt(t*6+e.seed)*.16}else{let u=e.hop?En(jt(r*.5)):0;o.position.y=a.y+(e.hop?u*.16:En(jt(r))*.016)*n-c*.05,o.rotation.set(-c*.42+(e.hop?Wo(r*.5)*.16*n:0),0,0),i.head.rotation.set(c*.36+(e.peck||0)*.75+jt(t*1.2+e.seed)*.05-h*.22,jt(t*.7+e.seed)*.28*(1-n)*(1-h),h*.24*jt(t*2.2));let f=e.hop?.55:.75,d=e.hop?[1,1,-1,-1]:[1,-1,-1,1];if(["fl","fr","bl","br"].forEach((g,x)=>{i[g].rotation.x=jt(r*(e.hop?.5:1))*f*n*d[x]+(x>1?-c*1.15:c*.42)}),i.tail.rotation.set(jt(t*1.4+e.seed)*.12,jt(t*(e.wag||2.2)+e.seed)*(e.wag?.7:.32),0),i.earL){let g=jt(t*5+e.seed)>.94?.25:0;i.earL.rotation.z=-g,i.earR.rotation.z=g*.5}}}var Gv={cat:1.5,dog:2.3,rabbit:2,hen:.95,chick:1,duck:.8,sheep:.75,pal:1.55},Wv={cat:5.2,dog:5,rabbit:6.4,hen:9,chick:13,duck:9,sheep:5.6,pal:5},np=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e,mc=class{constructor(t){this.w=t,this.all=new Map,this.r=ii(77),this.night=0}sync(t,e){let i=new Set;for(let n of t.animals)i.add("a"+n.id),this.all.has("a"+n.id)?this.all.get("a"+n.id).data=n:this.add("a"+n.id,n.t,n,un(n.t,n.v),e);for(let n of t.pals)if(i.add("p"+n.n),this.all.has("p"+n.n))this.all.get("p"+n.n).data=n;else{let r=this.add("p"+n.n,"pal",n,un(null,0,Pi[n.n]),e);r.name=Pi[n.n][0],r.look=Pi[n.n][1]}for(let[n,r]of[...this.all])i.has(n)||(this.all.delete(n),this.w.scene.remove(r.model.root),r.model.mesh.skeleton.dispose(),e||this.w.burst.pop(di.PUFF,r.x,r.y+.4,r.z,8,["#fff"],{size:.8,grow:1,g:0,speed:1.2,up:1,a:.7}))}add(t,e,i,n,r){let o=(i.id??i.n*7+3)*1.7,a={key:t,type:e,data:i,model:n,x:i.x,z:i.z,hx:i.x,hz:i.z,y:this.w.floor(i.x,i.z),yaw:o%6.28,seed:o,phase:0,walk:0,wait:1+this.r()*2,goal:null,joy:0,sit:0,peck:0,wave:0,drop:r?0:1,name:Ei[e]?.name,scale:n.scale};return this.w.scene.add(n.root),this.all.set(t,a),a}home(t,e,i){t.hx=t.x=t.data.x=e,t.hz=t.z=t.data.z=i,t.goal=null,t.wait=1.4}ok(t,e,i){let n=this.w.field,r=n.goal(e,i),o=this.w.deckAt(e,i)>0;return n.inside(e,i)?Ei[t.type]?.swim?r>-3&&!this.w.houseAt(e,i,.5):(o||r>.28)&&!this.w.houseAt(e,i,.45)&&(o||Math.abs(r-n.goal(t.x,t.z))<1.3):!1}errand(t){let e=this.r;if(t.type==="pal"&&this.night>.4&&e()<.55){let n=[...this.w.things.values()].filter(r=>r.p.t==="fire"&&Math.hypot(r.p.x-t.x,r.p.z-t.z)<20);if(n.length){let r=n[e()*n.length|0].p,o=e()*6.28,a=r.x+Math.cos(o)*2.3,l=r.z+Math.sin(o)*2.3;if(this.ok(t,a,l))return{x:a,z:l,sit:9+e()*8,face:[r.x,r.z]}}}let i=t.type==="pal"?13:t.type==="chick"||t.type==="hen"?5:9;for(let n=0;n<9;n++){let r=e()*6.283,o=1.5+e()*i,a=t.hx+Math.cos(r)*o,l=t.hz+Math.sin(r)*o;if(this.ok(t,a,l)&&this.clear(t,a,l))return{x:a,z:l}}return null}clear(t,e,i){let n=Math.ceil(Math.hypot(e-t.x,i-t.z)/.7);for(let r=1;r<=n;r++){let o=r/n;if(!this.ok(t,St(t.x,e,o),St(t.z,i,o)))return!1}return!0}near(t,e,i){let n=null,r=i;for(let o of this.all.values()){let a=Math.hypot(o.x-t,o.z-e);a<r&&(r=a,n=o)}return n}pick(t){let e=null,i=1e9,n=t.origin,r=t.direction;for(let o of this.all.values()){let a=(o.type==="pal"?.85:.42)*o.scale,l=(o.type==="pal"?.62:.55)*o.scale,c=o.x-n.x,h=o.y+a-n.y,u=o.z-n.z,f=c*r.x+h*r.y+u*r.z;Math.hypot(c-r.x*f,h-r.y*f,u-r.z*f)<Math.max(l,f*.011)&&f>0&&f<i&&(i=f,e=o)}return e&&{c:e,far:i}}pet(t,e){t.joy=2.6,t.goal=null,t.wait=2.8,e&&(t.face=Math.atan2(e.x-t.x,e.z-t.z));let i=t.type==="pal";i&&(t.wave=2.2),this.w.burst.pop(di.HEART,t.x,t.y+(i?1.6:.9)*t.scale,t.z,i?4:7,["#ff6f8f","#ff9db4","#ffc2cf"],{speed:.7,up:1.6,g:-.3,life:1.5,size:.34,tilt:.5,spin:.6})}tick(t,e){for(let i of this.all.values()){let n=i.model;if(i.held){i.y+=(this.w.floor(i.x,i.z)+1.7-i.y)*(1-Math.exp(-t*12)),i.walk=0,Tn(n,e,{walk:.8,phase:e*14,seed:i.seed,joy:0}),n.root.position.set(i.x,i.y,i.z),n.root.rotation.set(0,i.yaw+Math.sin(e*5)*.12,Math.sin(e*7)*.09);continue}i.joy=Math.max(0,i.joy-t),i.wave=Math.max(0,i.wave-t);let r=0,o=Ei[i.type]?.swim&&this.w.floor(i.x,i.z)<-.12;if(i.joy<=0&&i.drop<=0)if(i.goal){let h=i.goal.x-i.x,u=i.goal.z-i.z,f=Math.hypot(h,u);if(f<.18){let d=i.goal;i.goal=null,i.rest=d.sit||0,d.face&&(i.face=Math.atan2(d.face[0]-i.x,d.face[1]-i.z)),i.wait=d.sit||1.2+this.r()*4.5,i.pecking=["hen","chick","sheep","duck","rabbit"].includes(i.type)&&this.r()<.7}else{i.yaw=np(i.yaw,Math.atan2(h,u),1-Math.exp(-t*6));let d=Math.min(Gv[i.type],f*3)*(i.haste||1),g=i.x+Math.sin(i.yaw)*d*t,x=i.z+Math.cos(i.yaw)*d*t;this.ok(i,g,x)||!this.ok(i,i.x,i.z)?(i.x=g,i.z=x,r=1,i.phase+=d*t*Wv[i.type]/i.scale):(i.goal=null,i.wait=.6+this.r())}}else i.wait-=t,i.rest&&(i.rest=Math.max(0,i.rest-t)),i.wait<=0&&(i.goal=this.errand(i),i.wait=1.5+this.r()*2,i.face=null,i.haste=1,i.pecking=!1);!r&&i.face!=null&&(i.yaw=np(i.yaw,i.face,1-Math.exp(-t*7)));let a=1-Math.exp(-t*8);i.walk=St(i.walk,r,a),i.sit=St(i.sit,i.rest>.3||i.joy>0&&(i.type==="cat"||i.type==="dog")?1:0,a*.7),i.peck=St(i.peck,i.pecking&&!r&&Math.sin(e*1.7+i.seed)>.1?.65+.35*Math.sin(e*9):0,a);let l=o?.02:this.w.floor(i.x,i.z);i.drop>0?(i.drop=Math.max(0,i.drop-t*1.9),i.y=l+3.4*i.drop*i.drop,i.drop===0&&(i.squash=1,this.w.burst.ring(i.x,l,i.z,.35,["#fff4dc"],8),this.onLand?.(i))):i.y+=(l-i.y)*(1-Math.exp(-t*14)),i.squash=Math.max(0,(i.squash||0)-t*2.6);let c=i.squash?Math.sin(i.squash*9)*i.squash*.22:0;n.root.scale.set(1+c,1-c,1+c),n.root.position.set(i.x,i.y,i.z),n.root.rotation.set(0,i.yaw,0),o&&(i.rip=(i.rip||0)-t)<0&&(i.rip=1.5,this.w.sea.ripple(i.x,i.z,.55)),Tn(n,e,{walk:i.walk,phase:i.phase,seed:i.seed,sit:i.sit,joy:i.type==="pal"?(i.joy>1.6?1:0)*xt((i.joy-1.6)*4):xt(i.joy*2)*(i.type==="cat"?.6:1),wave:xt(i.wave*3),hop:i.type==="rabbit",peck:i.peck,swim:o?1:0,wag:i.type==="dog"?i.joy>0?15:7:0})}}};var Ys=2.25,mu=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e,sp=new Gt,gc=class{constructor(t,e,i,n=Ys){this.host=t,this.human=e,this.look=i,this.cache=new Map,this.scale=n,this.root=new ai,this.root.scale.setScalar(n),this.bones=Array.from({length:36},()=>{let r=new ss;return r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,r}),this.skeleton=new Rs(this.bones,this.bones.map(()=>sp.clone())),this.mesh=new As(this.shape(this.wear({})),pu()),this.mesh.material.color.setScalar(1.28),this.mesh.bindMode=al,this.mesh.bind(this.skeleton,sp),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.root.add(this.mesh)}wear(t){return t.wear||(this.human?{...this.look,eye:"open",object:"none",seat:"no",quilt:"no"}:{...this.look.style,breed:this.look.breed,eye:"open",dish:"no",toy:"no"})}shape(t){let e=JSON.stringify(t);if(this.cache.has(e))return this.cache.get(e);let{data:i,tri:n,ids:r}=this.host.models.figure(this.human,t);this.ids=r;let o=i.length/10,a=new be,l=new ho(i,10),c=(d,g)=>new uo(l,g,d),h=new Uint8Array(o*4),u=new Float32Array(o*4),f=new Float32Array(o).fill(.12);for(let d=0;d<o;d++)h[d*4]=i[d*10+9],u[d*4]=1;return a.setAttribute("position",c(0,3)),a.setAttribute("normal",c(3,3)),a.setAttribute("color",c(6,3)),a.setAttribute("skinIndex",new Ts(h,4)),a.setAttribute("skinWeight",new ve(u,4)),a.setAttribute("fuzz",new ve(f,1)),a.setIndex(new ve(n,1)),this.cache.set(e,a),a}pose(t){let{p:e,m:i}=this.host.rig.animate(this.host.models.joints,{type:this.human?"kid":"dog",x:0,z:0,base:0,heading:0,action:"idle",blend:1,travel:0,walk:0,style:this.human?this.look:this.look.style,breed:this.look.breed,...t});this.mesh.geometry=this.shape(this.wear(e)),this.ids.forEach((n,r)=>{i[n]&&this.bones[r].matrixWorld.fromArray(i[n])})}dispose(){for(let t of this.cache.values())t.dispose();this.skeleton.dispose()}},qo=class{constructor(t,e){this.c=un(t,0,e),this.root=this.c.root,this.t=0}pose(t){Tn(this.c,t.time||0,{walk:t.walk||(t.action==="walk"?1:0),phase:(t.travel||0)*12+(t.phase||0)*6.28,seed:1})}dispose(){this.c.mesh.skeleton.dispose()}},xc=class{constructor(t,e){this.w=t,this.host=e;let i=e.models?.ready&&e.models.figure;this.me=i?new gc(e,!0,e.look()):new qo(null,["나","bear",["#d9a066","#b87e48","#f7e3c8","#f2c230","#fff6e2"]]);let n=e.dog?.();this.dog=n?i?new gc(e,!1,{breed:n.breed,style:n.style||{}},Ys*1):new qo("dog"):null,this.dogName=n?.name,this.p={x:0,y:0,z:0,vx:0,vz:0,vy:0,yaw:0,ground:!0,travel:0,walk:0},this.d={x:0,y:0,z:0,yaw:0,travel:0,walk:0,wait:0},this.cam={yaw:0,pitch:.3,dist:8.5,now:8.5,x:0,y:0,z:0},this.on=!1,this.keys=new Set,this.stick={x:0,y:0},this.cheer=0,this.room=null,this.seat=null}show(t,e,i,n){for(let a of[this.me,this.dog])a&&t.add(a.root);Object.assign(this.p,{x:e,z:i,y:this.floor(e,i),yaw:n,vx:0,vy:0,vz:0,ground:!0,walk:0});let r=e+Math.cos(n)*1.25,o=i-Math.sin(n)*1.25;Object.assign(this.d,{x:r,z:o,y:this.floor(r,o),yaw:n}),this.cam.yaw=n+(this.room?Math.PI:-.34),this.free=0,this.cam.x=e,this.cam.z=i,this.cam.y=this.p.y,this.cam.now=this.cam.dist,this.on=!0,this.seat=null}hide(){for(let t of[this.me,this.dog])t?.root.removeFromParent();this.on=!1}floor(t,e){return this.room?this.room.floor(t,e):this.w.floor(t,e)}settle(t,e,i=.34){if(this.room)return this.room.push(t,e,i);let n=this.w;for(let{h:o,info:a}of n.houses.values()){let l=Math.cos(o.r),c=Math.sin(o.r),h=t-o.x,u=e-o.z,f=h*l-u*c,d=h*c+u*l;if(a.round){let g=Math.hypot(f,d),x=a.w/2+i-.1;if(g<x&&g>.01)f*=x/g,d*=x/g;else continue}else{let g=a.w/2+i,x=a.d/2+i;if(Math.abs(f)>=g||Math.abs(d)>=x)continue;g-Math.abs(f)<x-Math.abs(d)?f=Math.sign(f)*g:d=Math.sign(d)*x}t=o.x+f*l+d*c,e=o.z-f*c+d*l}let r=(o,a,l)=>{let c=t-o,h=e-a,u=Math.hypot(c,h);u<l&&u>.001&&(t=o+c/u*l,e=a+h/u*l)};for(let{p:o,spec:a}of n.things.values())a.r&&r(o.x,o.z,a.r+i);for(let o of n.state.plants){let a=Si[o.t];a.r&&r(o.x,o.z,a.r*(o.s||1)*.8+i)}return[t,e]}can(t,e,i){if(this.room)return!0;let n=this.w.floor(t,e);return this.w.field.inside(t,e)&&n>-.42&&(n-i<.85||n-this.w.floor(this.p.x,this.p.z)<.5)}input(){let t=this.keys,e=o=>t.has(o)?1:0,i=e("KeyD")+e("ArrowRight")-e("KeyA")-e("ArrowLeft")+this.stick.x,n=e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown")+this.stick.y,r=Math.hypot(i,n);return r>1&&(i/=r,n/=r),[i,n,Math.min(1,r)]}jump(){if(this.seat){this.seat=null;return}this.p.ground&&(this.p.vy=6.4,this.p.ground=!1,this.host.sound?.("jump"))}tick(t,e){let i=this.p,n=this.cam,[r,o,a]=this.input(),l=1-Math.exp(-t*10),c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||(this.stick.x||this.stick.y)&&a>.92,h=(this.room?3.2:c?7:4.5)*a;if(a>.1&&(this.seat=null),this.seat)i.x=St(i.x,this.seat.x,l),i.z=St(i.z,this.seat.z,l),i.yaw=mu(i.yaw,this.seat.yaw,l),i.vx=i.vz=0;else{let d=Math.sin(n.yaw),g=Math.cos(n.yaw),x=-d*o+g*r,m=-g*o-d*r;i.vx=St(i.vx,a>.05?x/(Math.hypot(x,m)||1)*h:0,l),i.vz=St(i.vz,a>.05?m/(Math.hypot(x,m)||1)*h:0,l);let p=i.x+i.vx*t,y=i.z+i.vz*t;[p,y]=this.settle(p,y),this.can(p,y,i.y)?this.stop=Math.min(0,(this.stop||0)+t):(this.can(p,i.z,i.y)?y=i.z:this.can(i.x,y,i.y)?p=i.x:(p=i.x,y=i.z),a>.5&&(this.stop=(this.stop||0)+t)>.5&&(this.stop=-4,this.w.floor(i.x+i.vx*.25,i.z+i.vz*.25)<-.3&&this.host.hint?.("물이 깊어. 길을 이어 그리면 다리가 생겨!")));let _=Math.hypot(p-i.x,y-i.z);i.x=p,i.z=y,i.travel+=_,a>.05&&(i.yaw=mu(i.yaw,Math.atan2(i.vx,i.vz),1-Math.exp(-t*12))),i.walk=St(i.walk,xt(_/t/3.2)*(i.ground?1:.3),l)}let u=this.floor(i.x,i.z);i.ground?u<i.y-.7?(i.ground=!1,i.vy=0):i.y=St(i.y,u,1-Math.exp(-t*16)):(i.vy-=17*t,i.y+=i.vy*t,i.y<=u&&i.vy<0&&(i.y=u,i.ground=!0,this.land=1,this.host.sound?.("step"),this.room||(u<0?this.w.sea.ripple(i.x,i.z,1):this.w.burst.ring(i.x,u,i.z,.3,["#fff4dc"],7)))),this.land=Math.max(0,(this.land||0)-t*4),i.ground&&i.walk>.4&&i.travel-(this.foot||0)>1&&(this.foot=i.travel,this.host.sound?.(u<-.02&&!this.room?"splash":"step"),u<-.02&&!this.room&&(this.w.sea.ripple(i.x,i.z,.8),this.w.burst.pop(di.DROP,i.x,.1,i.z,5,["#e6fbff"],{size:.16,speed:1.2,up:2.2,g:9,life:.5})));let f=this.land*.1-(i.ground?0:xt(Math.abs(i.vy)*.008));this.me.root.scale.set(Ys*(1+f),Ys*(1-f),Ys*(1+f)),this.me instanceof qo&&this.me.root.scale.setScalar(1),this.me.root.position.set(i.x,i.y+(this.seat?this.seat.y:0),i.z),this.me.root.rotation.y=i.yaw,this.cheer=Math.max(0,this.cheer-t),this.me.pose({time:e,walk:this.seat?0:i.walk,travel:i.travel/Ys,action:this.cheer>0?"play":"idle"}),this.heel(t,e),this.follow(t,a)}heel(t,e){if(!this.dog)return;let i=this.p,n=this.d,r=n.side||=1,o=i.x+Math.cos(i.yaw)*1.25*r-Math.sin(i.yaw)*.15,a=i.z-Math.sin(i.yaw)*1.25*r-Math.cos(i.yaw)*.15,l=o-n.x,c=a-n.z,h=Math.hypot(l,c),u=.25,f=0;if(h>14||this.room&&h>5?(n.x=o,n.z=a):h>u+(n.run?0:1.1)?(n.run=!0,f=xt((h-u)*2.6,0,7.6)):n.run=!1,f){h>2.4&&!n.run2&&(n.side=Math.cos(i.yaw)*(n.x-i.x)-Math.sin(i.yaw)*(n.z-i.z)>0?1:-1),n.run2=h>2.4,n.yaw=mu(n.yaw,Math.atan2(l,c),1-Math.exp(-t*9));let g=n.x+l/h*f*t,x=n.z+c/h*f*t;[g,x]=this.settle(g,x,.28),(this.room||this.w.floor(g,x)>-.5)&&(n.x=g,n.z=x),n.travel+=f*t}let d=this.floor(n.x,n.z);n.y=St(n.y,d,1-Math.exp(-t*14)),n.love=Math.max(0,(n.love||0)-t),this.dog.root.position.set(n.x,n.y,n.z),this.dog.root.rotation.y=n.yaw,this.dog.pose({time:e,action:f>.2?"walk":n.love>0?"pet":"idle",phase:f>.2?n.travel/Ys/.375:(3-n.love)/.72,travel:n.travel,left:1})}peek(t){let e=this.cam,i=this.p,n=this.room,r=this.w.camera,o=this.w.h>this.w.w,a=1-Math.exp(-t*5),l=Math.atan2(Math.sin(e.yaw),Math.cos(e.yaw));e.yaw=xt(l,-.85,.85),e.pitch=xt(e.pitch,.22,.95);let c=o?.8:.42;e.x=St(e.x,i.x*c,a),e.z=St(e.z,i.z*c*.7-.2,a),e.y=St(e.y,i.y,a);let h=e.dist*(o?1.35:1.12),u=Math.cos(e.pitch)*h,f=1.15;e.now=St(e.now,h,a),r.position.set(e.x+Math.sin(e.yaw)*u,f+Math.sin(e.pitch)*h,e.z+Math.cos(e.yaw)*u),r.lookAt(e.x,f,e.z),n.open(r.position);let d=this.w.look;d.focus=h,d.range=22,d.tilt=.1,this.me.root.visible=!0,this.dog&&(this.dog.root.visible=!0)}follow(t,e){if(this.room){this.peek(t);return}let i=this.cam,n=this.p;if(e>.2&&!this.dragging&&(this.free=(this.free||0)-t)<=0){let m=n.yaw+Math.PI,p=Math.atan2(Math.sin(m-i.yaw),Math.cos(m-i.yaw));Math.abs(p)<2.6&&(i.yaw+=p*(1-Math.exp(-t*.85)))}let r=1-Math.exp(-t*9);i.x=St(i.x,n.x,r),i.z=St(i.z,n.z,r),i.y=St(i.y,n.y,1-Math.exp(-t*6));let o=Math.cos(i.pitch),a=Math.sin(i.yaw)*o,l=Math.sin(i.pitch),c=Math.cos(i.yaw)*o,h=i.y+1.25,u=i.dist;for(let m=1.4;m<i.dist;m+=.4){let p=i.x+a*m,y=h+l*m,_=i.z+c*m,v=this.w.houseAt(p,_,.3);if(y<this.w.floor(p,_)+.4||v&&y<v.y+v.info.top*.8){u=Math.max(1.6,m-.4);break}}i.now=St(i.now,u,1-Math.exp(-t*(u<i.now?14:3)));let f=this.w.camera;f.position.set(i.x+a*i.now,h+l*i.now,i.z+c*i.now),f.lookAt(i.x,h,i.z);let d=this.w.view;d.x=i.x,d.z=i.z,d.y=n.y,d.yaw=i.yaw,d.dist=30;let g=this.w.look;g.focus=i.now,g.range=13,g.tilt=.35;let x=m=>(m.x-f.position.x)**2+(m.y+.5-f.position.y)**2+(m.z-f.position.z)**2;this.me.root.visible=i.now>1.7,this.dog&&(this.dog.root.visible=x(this.d)>4.4)}};var{PI:Li,sin:$s,cos:Br,hypot:vc,min:rp,max:gu,abs:op}=Math,Xv={kkokko:{wall:"#ffe9b8",dado:"#f6c667",floor:"#c99058",rug:["#e4533f","#fff1d2"],cloth:"#f08a5c",wood:"#a9713f"},timber:{wall:"#f3e3c3",dado:"#8a5a3a",floor:"#9c6a42",rug:["#a4452f","#f3dcae"],cloth:"#3f7378",wood:"#6f4a30",beams:!0},hanok:{wall:"#f6edd8",dado:"#b98a5a",floor:"#d9ac68",rug:["#8a3b2a","#f3e4c4"],cloth:"#4b6f8f",wood:"#8a5232",paper:!0},mushroom:{wall:"#fff0dc",dado:"#d98c78",floor:"#b98a5e",rug:["#d5452f","#fff6ea"],cloth:"#8f69b8",wood:"#a9774c"},seaside:{wall:"#fdfaf2",dado:"#2f6fc0",floor:"#d3c3a4",rug:["#2f6fc0","#ffffff"],cloth:"#e5815c",wood:"#c7a274"},candy:{wall:"#ffdfe8",dado:"#ff9dbb",floor:"#c4854f",rug:["#ff7fa5","#fff7f0"],cloth:"#6cc7c4",wood:"#a4683c"},castle:{wall:"#cfc5b4",dado:"#9c9080",floor:"#a59a89",rug:["#3f6fb5","#e8c766"],cloth:"#b8433d",wood:"#6a4630",stone:!0},cabin:{wall:"#c08a56",dado:"#9a683c",floor:"#a9774a",rug:["#4f7a45","#f3dcae"],cloth:"#a8432f",wood:"#7d5136",logs:!0}},yc=class{constructor(t,e,i){this.h=t,this.sky=i>.5?"#2c4078":i>.15?"#f3b98f":"#c4e8ff";let n=Xv[t.style],r=Sn[t.style].palettes[t.hue%4],o=!!Sn[t.style].round,a=this.W=xt(t.w*1.25,6.4,9),l=this.D=xt(t.d*1.25,6,8.4),c=this.H=3.5;this.round=o,this.R=rp(a,l)*.56,this.scene=new an,this.scene.background=new Ut("#2b1d18"),this.solid=[],this.spots=[],this.time=0;let h=new ui(t.id*7+3),u=o?this.R*.7:a/2,f=o?this.R*.7:l/2;this.parts=Object.fromEntries(["front","left","right","lid"].map((A,T)=>[A,new ui(t.id*7+20+T)])),this.plan(h,n,o,a,l,c);let d=(A,T,b)=>this.solid.push([A,T,b]);h.at(0,0,-(o?this.R:l/2)+.3,0,()=>{let A=["#b3a797","#9d9183","#c5b9a6"];for(let T=0;T<6;T++)for(let b of[-1,1])h.box(b*(.78+T%2*.03),T*.24,0,.42,.225,.66,A[(T+(b>0?1:0))%3],Zt,{bevel:.04,jitter:.02});h.box(0,1.44,.02,2.2,.2,.8,n.wood,Y,{bevel:.04}),h.box(0,1.64,-.1,1.45,c-1.64,.46,n.stone?"#b9ad9a":"#d9cbb4",n.stone?Zt:Ve),h.box(0,0,-.22,1.2,1.44,.12,"#3c302a",Zt),h.box(0,0,.42,1.9,.08,.6,"#8d8276",Zt);for(let[T,b]of[[-.2,.3],[.18,-.25],[0,.1]])h.rod([T-.28,.14+op(b)*.2,.05+b*.3],[T+.28,.16,.02-b*.3],.07,"#6d4a34",Y);for(let[T,b]of[[-.75,"#d9654f"],[-.45,"#f0b84c"],[.72,"#6aa58a"]])h.lathe(T,1.64,.12,[[.07,0],[.12,.08],[.1,.22],[.05,.27],[.065,.31]],b,ut);h.ball(.35,1.8,.12,.13,.16,.11,"#fff3dc",ut)}),d(0,-(o?this.R:l/2)+.2,1.05),this.fire=[0,.15,-(o?this.R:l/2)+.36];let g=-u+(o?.1:.32),x=o?-.55:-l/2+1.35;h.at(g,0,x,Li/2,()=>{h.box(0,0,-.12,1.7,2.35,.06,n.wood,Y);for(let A of[-.85,.85])h.box(A,0,0,.08,2.4,.42,n.wood,Y);for(let A=0;A<5&&(h.box(0,.04+A*.56,0,1.68,.06,.4,n.wood,Y),A!==4);A++){let T=-.76;for(;T<.7;){if(h.r()<.14){h.ball(T+.1,.22+A*.56,.02,.1,.12,.1,["#f0b84c","#7fc7b0","#ee8a7a"][A%3],ut),T+=.26;continue}let b=.06+h.r()*.06,M=.32+h.r()*.14;h.box(T+b/2,.1+A*.56,.02,b-.008,M,.26,["#c6503f","#3f7f8c","#e3a83c","#6b8f4e","#8a63a6","#f1e3c4"][h.r()*6|0],ut,{bevel:.012,rz:h.r()<.15?-.1:0}),T+=b}}}),d(g,x-.45,.62),d(g,x+.45,.62);let m=u-(o?.05:.95),p=o?-.65:l/2-1.72;h.at(m,0,p,0,()=>{h.box(0,.12,0,1.55,.26,2.3,n.wood,Y,{bevel:.05}),h.box(0,0,-1.16,1.65,1.35,.13,n.wood,Y,{bevel:.08}),h.box(0,0,1.16,1.62,.66,.11,n.wood,Y,{bevel:.06}),h.box(0,.36,0,1.42,.24,2.16,"#fff8ec",vt,{bevel:.1}),h.box(0,.44,.34,1.52,.24,1.52,n.cloth,vt,{bevel:.11}),h.box(0,.58,-.42,1.5,.12,.22,"#fff3dc",vt,{bevel:.05}),h.ball(0,.74,-.8,.48,.15,.26,"#fffaf2",vt,{seg:14});for(let A=0;A<6;A++)h.ball((A%3-1)*.44,.685,.1+(A/3|0)*.55,.1,.02,.1,"#fff3dc",vt,{seg:8,rows:4})});for(let A of[-.7,0,.7])d(m,p+A,.86);this.spots.push({kind:"rest",x:m,z:p,y:.72});let y=o?-u*.55:-a/2+1.75,_=o?f*.7:l/2-1.75;h.cyl(y,0,_,.3,.12,.1,n.wood,Y),h.cyl(y,.1,_,.09,.09,.58,n.wood,Y),h.cyl(y,.66,_,.68,.7,.07,n.wood,Y,{seg:20}),h.cyl(y,.725,_,.5,.5,.015,"#fff6e6",vt,{seg:20,vary:0}),h.lathe(y+.12,.74,_-.08,[[.1,0],[.17,.06],[.17,.18],[.08,.26],[.001,.28]],r[1],ut),h.rod([y+.27,.84,_-.08],[y+.4,.95,_-.08],.028,r[1],ut);for(let[A,T]of[[-.26,.12],[.06,.3]])h.lathe(y+A,.74,_+T,[[.045,0],[.075,.03],[.08,.11]],"#fffaf0",ut),h.lathe(y+A,.735,_+T,[[.001,0],[.12,.005],[.13,.02]],"#fffaf0",ut);d(y,_,.74);for(let[A,T]of[[.6,n.cloth],[3.6,r[1]]]){let b=y+Br(A)*1.02,M=_+$s(A)*1.02;h.cyl(b,0,M,.2,.23,.38,n.wood,Y),h.ball(b,.42,M,.26,.09,.26,T,vt,{seg:14}),d(b,M,.26),this.spots.push({kind:"seat",x:b,z:M,y:.38,yaw:Math.atan2(y-b,_-M)})}if(o){let T=Br(.72)*this.R*.72,b=$s(.72)*this.R*.72;h.box(T,0,b,.74,.74,.55,n.wood,Y,{ry:-.72+Li/2}),h.cyl(T,.74,b,.05,.05,.32,"#e8c06a",ut),h.lathe(T,1,b,[[.24,0],[.13,.26]],"#ffe6b0",Wn,{seg:14,vary:0}),d(T,b,.55)}else{let T=(a/2-1.36)/8,b=1.36+T/2,M=-l/2+.56;for(let C=0;C<8;C++)h.box(b+C*T,0,M,T+.01,.29*(C+1),.96,n.floor,n.stone?Zt:Y,{bevel:.02}),C%2===0&&h.cyl(b+C*T,.29*(C+1),M+.48,.035,.035,.74,"#fff3dc",Y);h.rod([b-.05,1,M+.48],[b+7*T,1+.29*7,M+.48],.045,n.wood,Y);for(let C=1.75;C<a/2;C+=.7)d(C,M,.62)}let v=o?-this.R*.4:-1.72,w=o?-this.R*.74:-l/2+.46;h.lathe(v,0,w,[[.18,0],[.25,.34],[.28,.36],[.26,.32],[.001,.3]],r[1],Ge);for(let A=0;A<13;A++){let T=A*2.4,b=.5+A%4*.13;h.at(v,.34,w,T,()=>h.ball(.1+b*.28,b*.62,0,.085,b*.5,.03,A%2?"#4f8c46":"#6aa653",vt,{seg:7,rows:5}),0,-.55-A%3*.12)}d(v,w,.32);for(let[A,T,b]of[[.001,.55,1],[.55,.95,0],[.95,1.12,1],[1.12,1.45,0]])h.lathe(.1,.012,.35,[[T,.022],[A,.024]],n.rug[b],vt,{seg:30,vary:0});h.lathe(.1,.004,.35,[[1.52,0],[1.45,.03]],n.rug[1],vt,{seg:30});let E=this.parts.lid;E.rod([0,c-.02,.3],[0,c-.75,.3],.02,"#4b3a30",ut),E.lathe(0,c-1.08,.3,[[.42,0],[.3,.22],[.1,.34]],r[1],ut,{seg:18}),E.lathe(0,c-1.085,.3,[[.1,.34],[.29,.21],[.4,0]],"#ffe9bd",Wn,{seg:18,vary:0}),E.ball(0,c-1.02,.3,.1,.1,.1,"#fff0c8",Wn,{vary:0});for(let[A,T,b]of[[-1.7,1.9,"#f2b84a"],[1.75,o?2.05:2.3,"#7fb7d9"]])h.at(A,T,(o?-vc(this.R,0)*Br(Math.asin(xt(A/this.R,-1,1))):-l/2)+.12,o?-Math.asin(xt(A/this.R,-1,1)):0,()=>{h.box(0,0,0,.62,.52,.05,n.wood,Y),h.box(0,.06,.02,.5,.4,.04,"#fff8ea",ut),h.ball(0,.26,.045,.13,.13,.012,b,ut),h.ball(-.11,.16,.045,.13,.06,.012,"#7fae62",ut),h.ball(.13,.15,.045,.13,.05,.012,"#5f9650",ut)});this.mesh=Mi(h),this.mesh.uniforms.uLamp.value=.9,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.scene.add(this.mesh),this.walls={};for(let A in this.parts){let T=this.walls[A]=Mi(this.parts[A]);T.uniforms.uLamp.value=.9,T.receiveShadow=!0,T.castShadow=!1,this.scene.add(T)}if(this.fx=new Or(this.scene),this.fx.set([[1,0,.16,this.fire[2]-.06],[1,-.16,.14,this.fire[2]-.04],[3,0,.3,this.fire[2]]]),this.hemi=new Bn("#fff1e2","#8a705c",1.35),this.key=new Ro("#ffecd0",42,16,1.15,.7,1.55),this.key.position.set(.4,c+1.2,1.6),this.key.target.position.set(0,0,.2),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.03,this.key.shadow.radius=5,this.glow=new Co("#ff8a3c",9,7,1.7),this.glow.position.set(0,.75,this.fire[2]+.55),this.day=new Hn("#dff0ff",.7),this.day.position.set(-5,5,7),this.scene.add(this.hemi,this.key,this.key.target,this.glow,this.day),this.cat=un("cat",t.id%3),this.cat.root.position.set(1.15,.03,this.fire[2]+1.35),this.cat.root.rotation.y=-.7,this.scene.add(this.cat.root),this.catAt={x:1.15,z:this.fire[2]+1.35},this.catJoy=0,d(1.15,this.fire[2]+1.35,.25),this.host=null,e){this.host=un(null,0,e);let A=-1.35,T=.75;this.host.root.position.set(A,.02,T),this.host.root.rotation.y=.9,this.scene.add(this.host.root),this.hostAt={x:A,z:T},d(A,T,.3)}this.hostWave=2.5,this.door={x:0,z:o?this.R-.55:l/2-.55}}plan(t,e,i,n,r,o){let a=e.stone?Zt:e.logs?Y:Ve,l=e.stone?Zt:Y;if(i){let u=this.R;for(let d=0;d<26;d++){let g=-u+(d+.5)*u*2/26,x=2*Math.sqrt(gu(.01,u*u-g*g));t.box(g,-.12,0,u*2/26-.012,.12,x+.1,e.floor,l,{bevel:.012,vary:.12})}let f=[[u,0],[u*1.01,1.4],[u*.97,2.3],[u*.78,3.1],[u*.42,3.6],[.001,3.75]];t.lathe(0,0,0,f.slice().reverse(),e.wall,a,{seg:40,vary:0}),t.lathe(0,0,0,[[u-.02,1.02],[u-.03,.98],[u-.03,.02]],e.dado,Y,{seg:40});for(let d=0;d<24;d++){let g=-Li*1.1+d*Li*1.2/24,x=g+Li*1.2/24;t.rod([Br(g)*(u-.05),1.05,$s(g)*(u-.05)],[Br(x)*(u-.05),1.05,$s(x)*(u-.05)],.05,"#fff6e4",Y,{seg:6})}for(let d of[-1.2,-.55,.55,1.2,2.3,-2.3])op(d)>2||this.pane(this.parts.front,$s(d)*(u-.04),1.32,Br(d)*(u-.04)*1,d+Li,.86,.86,!0)}else{let u=Math.round(n/.32);for(let g=0;g<u;g++){let x=-r/2-t.r()*1.2;for(;x<r/2;){let m=rp(1.3+t.r()*1.1,r/2-x);x+m>-r/2&&t.box(-n/2+(g+.5)*n/u,-.12,x+m/2,n/u-.012,.12,m-.012,e.floor,l,{bevel:.012,vary:.14}),x+=m}}let f=this.parts,d=t;for(let[g,x,m,p,y]of[[n,0,-r/2,0],[n,0,r/2,Li,"front"],[r,-n/2,0,Li/2,"left"],[r,n/2,0,-Li/2,"right"]]){let _=y?f[y]:d;_.at(x,0,m,p,()=>{if(e.logs)for(let v=0;v<12;v++)_.rod([-g/2,.15+v*.3,-.06],[g/2,.15+v*.3,-.06],.17,e.wall,Y,{seg:10,vary:.1});else _.quad([-g/2,0,0],[g/2,0,0],[g/2,o,0],[-g/2,o,0],e.wall,a);if(!e.logs){let v=Math.round(g/.34);for(let w=0;w<v;w++)_.box(-g/2+(w+.5)*g/v,0,.02,g/v-.014,.98,.04,e.dado,e.stone?Zt:Y,{bevel:.014,vary:.08});_.box(0,.98,.045,g,.08,.1,e.stone?"#b7ab98":"#fff6e4",Y)}_.box(0,0,.05,g,.13,.07,e.wood,Y)})}f.lid.at(0,o,0,0,()=>f.lid.quad([-n/2,0,-r/2],[n/2,0,-r/2],[n/2,0,r/2],[-n/2,0,r/2],e.logs?"#b98a5a":"#fbf1dc",Ve));for(let g=-1;g<2;g++)f.lid.box(0,o-.22,g*r*.32,n,.22,.2,e.wood,Y,{bevel:.03});for(let g of[-1,1])this.pane(f.front,g*1.95,1.25,r/2-.03,Li,1,1.15,!1),this.pane(g<0?f.left:f.right,g*(n/2-.03),1.25,g<0?.75:-.2,-g*Li/2,1,1.15,!1)}let c=i?this.R-.03:r/2-.03,h=this.parts.front;h.at(0,0,c,Li,()=>{h.box(0,0,0,1.25,2.15,.1,e.wood,Y,{bevel:.03}),h.box(0,0,.05,1,2,.08,e.cloth,ut,{bevel:.03}),h.ball(-.36,.98,.14,.055,.055,.055,"#e8c06a",ut)}),t.at(0,0,c,Li,()=>{t.box(0,.005,.5,1.35,.035,.72,e.rug[0],vt,{bevel:.01}),t.box(0,.036,.5,1.1,.012,.48,e.rug[1],vt,{bevel:.004})})}pane(t,e,i,n,r,o,a,l){t.at(e,i,n,r,()=>{if(l)t.ball(0,a/2,0,o/2,a/2,.02,this.sky,Wn,{seg:20,vary:0}),t.lathe(0,a/2,0,[[o/2-.02,.06],[o/2+.08,.06],[o/2+.08,0]].reverse(),"#fff6e6",Y,{seg:24,rx:Li/2}),t.box(0,0,.03,.05,a,.04,"#fff6e6",Y),t.box(0,a/2,.03,o,.05,.04,"#fff6e6",Y);else{t.box(0,0,0,o,a,.03,this.sky,Wn,{bevel:.001,vary:0});for(let c of[-1,1])t.box(c*o/2,-.04,.03,.09,a+.08,.1,"#fff6e6",Y),t.at(c*(o/2+.1),0,.08,0,()=>{for(let h=0;h<4;h++)t.cyl(c*h*.07-c*.04,-.12,0,.055,.05,a+.22,"#fff1d6",vt,{seg:7})});t.box(0,a-.04,.03,o+.1,.09,.1,"#fff6e6",Y),t.box(0,-.1,.08,o+.24,.08,.24,"#fff6e6",Y),t.box(0,0,.03,.05,a,.05,"#fff6e6",Y),t.box(0,a*.52,.03,o,.05,.05,"#fff6e6",Y),t.rod([-o/2-.34,a+.14,.09],[o/2+.34,a+.14,.09],.025,"#c79a55")}})}floor(){return .012}push(t,e,i){if(this.round){let n=vc(t,e),r=this.R-i-.1;n>r&&(t*=r/n,e*=r/n)}else t=xt(t,-this.W/2+i+.1,this.W/2-i-.1),e=xt(e,-this.D/2+i+.1,this.D/2-i-.1);for(let[n,r,o]of this.solid){let a=t-n,l=e-r,c=vc(a,l),h=o+i*.6;c<h&&c>.001&&(t=n+a/c*h,e=r+l/c*h)}return[t,e]}open(t){let e=this.walls,i=this.round?vc(t.x,t.z)>this.R-.3:t.z>this.D/2-.3;e.front.visible=!i,e.left.visible=t.x>-this.W/2+.2,e.right.visible=t.x<this.W/2-.2,e.lid.visible=t.y<this.H-.6}tick(t){this.time+=t;let e=this.time;this.glow.intensity=9+$s(e*11)*1.6+$s(e*17.3)*1.3,this.catJoy=gu(0,this.catJoy-t),Tn(this.cat,e,{walk:0,phase:0,seed:2,sit:1,joy:xt(this.catJoy*2)*.5}),this.hostWave=gu(0,this.hostWave-t),this.host&&Tn(this.host,e,{walk:0,phase:0,seed:3,wave:xt(this.hostWave*3),joy:0});let i=Et.uNight.value;this.day.intensity=.75*(1-i),this.hemi.intensity=1.35-i*.45}dispose(){this.scene.traverse(t=>{if(t.isSkinnedMesh){t.skeleton.dispose();return}t.geometry?.dispose(),t.material?.dispose?.(),t.customDepthMaterial?.dispose(),t.shadow?.dispose?.()})}};var ap=`.isl{--ink:#43352a;--soft:#7c6a58;--card:#fffaf0;--line:#ecdcbf;--leaf:#4f8a4b;--sun:#ffd15c;--coral:#e9644f;position:fixed;inset:0;z-index:60;overflow:hidden;background:#9fd5dc;color:var(--ink);font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;overscroll-behavior:none}
.isl *{box-sizing:border-box}.isl canvas.isl-view{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;cursor:grab}.isl[data-tool]:not([data-tool=look]) canvas.isl-view{cursor:crosshair}.isl canvas.isl-view:active{cursor:grabbing}
.isl button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.isl button:focus-visible{outline:3px solid #2f7fd0;outline-offset:2px}
.isl [hidden]{display:none!important}
.isl .isl-card{background:var(--card);border:2px solid #fff;border-radius:22px;box-shadow:0 1px 0 #d9c49a,0 8px 22px rgba(58,38,18,.24)}
.isl-top{position:absolute;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));display:flex;gap:8px;align-items:center}
.isl .isl-pill{border-radius:26px;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:48px;padding:0 16px!important;font-weight:800!important;font-size:16px!important;white-space:nowrap}.isl-pill:active,.isl-round:active{transform:translateY(2px)}
.isl-pill svg,.isl-round svg{width:24px;height:24px;flex:none}
.isl .isl-round{width:52px;height:52px;display:grid;place-items:center;border-radius:50%!important}
.isl button.isl-pill:disabled,.isl button.isl-round:disabled{opacity:.42;cursor:default}
.isl-sky{position:absolute;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));display:flex;align-items:flex-start;gap:10px}
.isl .isl-dial{position:relative;width:112px;height:112px;border-radius:50%;touch-action:none;cursor:grab}
.isl-dial svg{width:100%;height:100%;display:block;border-radius:50%}.isl-dial b{position:absolute;inset:0;display:grid;place-items:center;font-size:17px;font-weight:850;pointer-events:none}
.isl-seasons{display:grid;grid-template-columns:repeat(2,46px);gap:5px;padding:5px;border-radius:26px}.isl-seasons button{width:46px;height:46px;border-radius:50%;display:grid;place-items:center}.isl-seasons svg{width:30px;height:30px}.isl-seasons [aria-pressed=true]{background:var(--sun);box-shadow:inset 0 0 0 2px #fff,0 2px 6px rgba(120,80,10,.35)}
.isl-side{pointer-events:none;position:absolute;right:max(12px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 118px);display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.isl-walk{min-height:62px;padding:0 20px 0 14px!important;font-size:18px!important;background:linear-gradient(#ffdf80,#ffc94a)!important;border-color:#fff3cf!important}.isl-walk svg{width:34px;height:34px}
.isl-cam{position:absolute;left:max(12px,env(safe-area-inset-left));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 118px);display:grid;grid-template-columns:repeat(2,48px);gap:4px;padding:5px;border-radius:28px}.isl-cam button{width:48px;height:48px;display:grid;place-items:center;border-radius:50%}.isl-cam .small{display:none!important}.isl-cam button:hover{background:#f6e9cf}.isl-cam svg{width:25px;height:25px}
.isl-bottom{position:absolute;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:9px;pointer-events:none;padding:0 10px}
.isl-bottom>*,.isl-side>*{pointer-events:auto}
.isl-dock{display:flex;align-items:flex-end;gap:2px;padding:6px 9px 7px;border-radius:26px;max-width:100%;overflow-x:auto;overflow-y:visible;scrollbar-width:none}.isl-dock::-webkit-scrollbar,.isl-tray::-webkit-scrollbar{display:none}
.isl-tool{position:relative;flex:none;width:76px;padding:2px 0 3px!important;border-radius:18px;display:flex!important;flex-direction:column;align-items:center;font-size:13px!important;font-weight:750!important;line-height:1.2;transition:background .15s}
.isl-tool i{display:block;width:60px;height:56px;background:center/contain no-repeat;transition:transform .22s cubic-bezier(.3,1.7,.5,1);filter:drop-shadow(0 3px 2px rgba(80,50,20,.22))}.isl-tool:hover i{transform:translateY(-3px) scale(1.05)}
.isl-tool[aria-pressed=true]{background:#ffe3a0}.isl-tool[aria-pressed=true] i{transform:translateY(-6px) scale(1.16)}
.isl-dock hr{flex:none;align-self:center;width:2px;height:44px;margin:0 6px;border:0;border-radius:2px;background:var(--line)}
.isl-dock .isl-round{align-self:center}
.isl-tray{display:flex;align-items:center;gap:4px;max-width:100%;padding:6px 8px;overflow-x:auto;scrollbar-width:none;animation:isl-rise .24s cubic-bezier(.3,1.5,.5,1)}
.isl-opt{flex:none;width:74px;padding:3px 0 4px!important;border-radius:15px;font-size:13px!important;font-weight:700!important;line-height:1.15;display:flex!important;flex-direction:column;align-items:center;border:2px solid transparent!important}
.isl-opt i{display:block;width:56px;height:52px;background:center/contain no-repeat}.isl-opt:hover{background:#fdf1da}.isl-opt[aria-pressed=true]{background:#e6f1d5;border-color:var(--leaf)!important}
.isl-tray em{flex:none;font-style:normal;font-weight:750;font-size:14px;padding:0 8px;display:flex;align-items:center;gap:5px;white-space:nowrap}.isl-tray em img,.isl-tray em .isl-mat{width:26px;height:26px;object-fit:contain}.isl-tray em.short b{color:#c4402c}
.isl-edit{display:flex;flex-direction:column;gap:2px;padding:6px 8px;max-width:100%;animation:isl-rise .24s cubic-bezier(.3,1.5,.5,1)}.isl-edit .isl-row{display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none}.isl-edit .isl-row.isl-acts{justify-content:center;gap:7px;padding:5px 2px 2px;flex-wrap:wrap;overflow:visible}
.isl-dot{width:42px;height:42px;border-radius:50%;border:4px solid #fff!important;box-shadow:0 0 0 2px var(--line);flex:none}.isl-dot[aria-pressed=true]{box-shadow:0 0 0 3px var(--leaf)}
.isl-step{display:flex;align-items:center;gap:2px;border-radius:24px;background:#f6ead1;padding:2px}.isl-step button{width:44px;height:44px;border-radius:50%;background:#fff;font-size:24px;font-weight:800;line-height:1}.isl-step b{min-width:44px;text-align:center;font-size:16px}
.isl-act{min-height:46px;padding:0 14px!important;border-radius:23px;background:#f6ead1!important;font-weight:800!important;font-size:15px!important;display:inline-flex!important;align-items:center;gap:6px;white-space:nowrap}.isl-act svg{width:21px;height:21px}.isl-act:disabled{opacity:.42}.isl-act.go{background:var(--leaf)!important;color:#fff}.isl-act.bad{color:#b83c28}
.isl-hint{max-width:min(92vw,520px);padding:9px 18px;border-radius:22px;background:rgba(56,42,30,.86);color:#fff8e8;font-size:16px;font-weight:700;text-align:center;line-height:1.4;animation:isl-rise .25s cubic-bezier(.3,1.5,.5,1);pointer-events:none!important}
.isl-toast{position:absolute;top:84px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:10px 20px 10px 12px;max-width:min(92vw,460px);font-size:18px;font-weight:800;line-height:1.35;animation:isl-drop .5s cubic-bezier(.3,1.6,.5,1)}.isl-toast i{width:58px;height:58px;flex:none;background:center/contain no-repeat}.isl-toast.leave{opacity:0;transform:translate(-50%,-30px);transition:.35s}.isl-toast button{margin-left:4px}
.isl-knob{position:absolute;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%!important;background:#fffaf0!important;border:3px solid #fff!important;box-shadow:0 0 0 2px #e6b84a,0 5px 14px rgba(58,38,18,.35);display:grid!important;place-items:center;touch-action:none!important;cursor:grab!important}.isl-knob svg{width:28px;height:28px}.isl-knob.up{background:linear-gradient(#ffe08a,#ffc94a)!important}.isl-knob:active{transform:scale(1.12)}
.isl-say{position:absolute;left:0;top:0;transform:translate(-50%,-100%);padding:9px 15px;border-radius:18px;background:#fffdf6;border:2px solid #fff;box-shadow:0 5px 16px rgba(58,38,18,.28);font-size:16px;font-weight:750;line-height:1.4;max-width:250px;width:max-content;text-align:center;pointer-events:none;animation:isl-pop .22s cubic-bezier(.3,1.7,.5,1)}.isl-say::after{content:"";position:absolute;left:50%;bottom:-9px;margin-left:-8px;border:8px solid transparent;border-top-color:#fffdf6;border-bottom:0}.isl-say b{display:block;color:var(--leaf);font-size:14px}
.isl-walkui{position:absolute;inset:0;pointer-events:none}.isl-walkui>*{pointer-events:auto}
.isl-do{position:absolute;left:50%;bottom:calc(max(24px,env(safe-area-inset-bottom)) + 8px);transform:translateX(-50%);min-height:60px;padding:0 24px 0 12px!important;font-size:19px!important;font-weight:850!important;display:inline-flex!important;align-items:center;gap:11px;border-radius:30px}.isl-do{white-space:nowrap}.isl-do kbd{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--leaf);color:#fff;font:850 19px/1 "Malgun Gothic",sans-serif}
.isl-keys{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));display:flex;gap:6px;align-items:center;color:#fff;font-size:15px;font-weight:750;text-shadow:0 1px 4px rgba(30,20,10,.75);pointer-events:none!important}.isl-keys kbd{min-width:30px;height:30px;padding:0 8px;border-radius:9px;background:rgba(255,250,240,.94);color:var(--ink);display:grid;place-items:center;font:800 14px/1 "Malgun Gothic",sans-serif;text-shadow:none;box-shadow:0 2px 0 #cbb58c}.isl-keys span{margin-right:10px}
.isl-stick{position:absolute;left:max(22px,env(safe-area-inset-left));bottom:max(24px,env(safe-area-inset-bottom));width:136px;height:136px;border-radius:50%;background:rgba(255,250,240,.42);border:3px solid rgba(255,255,255,.8);touch-action:none}.isl-stick i{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px;border-radius:50%;background:#fffaf0;box-shadow:0 4px 12px rgba(58,38,18,.35)}
.isl-hop{position:absolute;right:max(24px,env(safe-area-inset-right));bottom:max(32px,env(safe-area-inset-bottom));width:88px!important;height:88px!important;border-radius:50%!important;font-size:17px!important;font-weight:850!important}
.isl-fade{position:absolute;inset:0;background:#241812;opacity:0;pointer-events:none;transition:opacity .32s}.isl-fade.on{opacity:1}
.isl-flash{position:absolute;inset:0;background:#fff;pointer-events:none;animation:isl-flash .5s forwards}
.isl-photo{position:absolute;inset:0;display:grid;place-items:center;background:rgba(40,26,14,.55);padding:16px}.isl-photo figure{margin:0;padding:12px 12px 14px;background:#fffdf7;border-radius:8px;box-shadow:0 18px 50px rgba(20,10,0,.5);transform:rotate(-1.4deg);max-width:min(92vw,900px);animation:isl-pop .35s cubic-bezier(.3,1.5,.5,1)}.isl-photo img{display:block;max-width:100%;max-height:62vh;border-radius:4px}.isl-photo figcaption{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:12px;font-size:19px;font-weight:850}.isl-photo figcaption div{display:flex;gap:8px}
.isl-wait{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:16px;background:linear-gradient(#bfe6ee,#7fcdd0);font-size:20px;font-weight:850;transition:opacity .5s;z-index:5}.isl-wait.off{opacity:0;pointer-events:none}.isl-wait i{width:64px;height:78px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#fff3cf;box-shadow:inset -8px -8px 0 #f1dca4;animation:isl-egg 1s infinite ease-in-out}
@keyframes isl-egg{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}@keyframes isl-rise{from{opacity:0;transform:translateY(18px)}}@keyframes isl-drop{from{opacity:0;transform:translate(-50%,-40px) scale(.9)}}@keyframes isl-pop{from{opacity:0;scale:.7}}@keyframes isl-flash{from{opacity:.95}to{opacity:0}}
@media(max-width:900px){.isl-build .isl-hint{position:fixed;top:128px;left:50%;translate:-50% 0;width:max-content;font-size:15px}.isl-cam .small{display:grid!important}.isl-tool{width:64px;font-size:12px!important}.isl-tool i{width:50px;height:46px}.isl-dock{justify-content:flex-start;width:100%}.isl-tray{justify-content:flex-start}.isl-side,.isl-cam{bottom:calc(max(12px,env(safe-area-inset-bottom)) + 192px)}.isl-dial{width:88px;height:88px}.isl-dial b{font-size:14px}.isl-seasons{grid-template-columns:repeat(2,40px)}.isl-seasons button{width:40px;height:40px}.isl-seasons svg{width:26px;height:26px}.isl-walk{min-height:56px;font-size:16px!important}.isl-cam{grid-template-columns:44px}.isl-cam button{width:44px;height:44px}.isl-cam button:nth-child(n+3):not(.small){display:none}.isl-edit .isl-opt i{width:46px;height:40px}.isl-edit{width:100%}.isl-toast{top:124px;width:max-content;font-size:16px}.isl-opt{width:68px;font-size:12px!important}}
@media(max-width:1180px){.isl-do{bottom:calc(max(24px,env(safe-area-inset-bottom)) + 58px)}}
@media(pointer:coarse){.isl-do kbd{display:none}.isl .isl-do{padding:0 26px!important}}
@media(max-width:900px),(max-height:560px){.isl[data-edit] .isl-cam,.isl[data-edit] .isl-side,.isl[data-edit] .isl-hint{display:none}}
@media(max-width:560px){.isl-top .isl-pill span{display:none}.isl-top .isl-pill{padding:0 13px!important}.isl-sky{gap:6px}.isl-stick{width:122px;height:122px}.isl-hop{width:78px!important;height:78px!important}.isl-do{bottom:calc(max(24px,env(safe-area-inset-bottom)) + 142px)}}
@media(max-height:560px){.isl-cam{display:none}.isl-tray,.isl-dock{padding-block:4px!important}.isl-bottom{gap:5px;bottom:max(6px,env(safe-area-inset-bottom))}.isl-side{bottom:auto;right:auto;top:72px;left:max(12px,env(safe-area-inset-left))}.isl-build .isl-hint{position:fixed;top:74px;left:58%;translate:-50% 0;width:max-content;font-size:14px}.isl-tool i{width:42px;height:32px}.isl-dial{width:80px;height:80px}.isl-dial b{font-size:14px}.isl-side{flex-direction:row}.isl-opt i{height:32px}.isl-seasons{grid-template-columns:repeat(4,38px)}.isl-seasons button{width:38px;height:38px}}
@media(max-height:560px){.isl-edit .isl-opt{font-size:0!important;min-width:52px;padding:2px}.isl-edit .isl-opt i{width:46px;height:36px;margin:0}.isl-edit .isl-row.isl-acts{flex-wrap:nowrap;gap:5px;padding:2px}.isl-edit .isl-dot{width:38px;height:38px}.isl-edit .isl-step button{width:38px;height:38px}.isl-edit .isl-step b{min-width:32px;font-size:14px}.isl .isl-edit .isl-act{min-height:40px;padding:0 11px;font-size:14px}.isl-edit{width:auto}.isl-knob{scale:.82}}
@media(prefers-reduced-motion:reduce){.isl *{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;var pi=(s,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${s}</svg>`,We={back:pi('<path d="M15 5l-7 7 7 7"/>'),undo:pi('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),redo:pi('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>'),plus:pi('<path d="M12 5v14M5 12h14"/>'),minus:pi('<path d="M5 12h14"/>'),left:pi('<path d="M4 5v5h5"/><path d="M4.6 10A8 8 0 1120 13"/>'),right:pi('<path d="M20 5v5h-5"/><path d="M19.4 10A8 8 0 104 13"/>'),photo:pi('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" fill="#8fc7dc" stroke="#43352a"/><circle cx="12" cy="13" r="3.6" fill="#fff"/>'),on:pi('<path d="M4 9.5v5h4l5 4v-13l-5 4z" fill="#ffd15c"/><path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>'),off:pi('<path d="M4 9.5v5h4l5 4v-13l-5 4z" fill="#ddd2c0"/><path d="M17 10l4 4M21 10l-4 4"/>'),trash:pi('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),door:pi('<path d="M6 21V5a2 2 0 012-2h8a2 2 0 012 2v16M3 21h18"/><circle cx="14.5" cy="12.5" r=".8" fill="currentColor"/>'),turn:pi('<path d="M20 5v5h-5"/><path d="M19.4 10A8 8 0 104 13"/>'),up:pi('<path d="M12 20V5M5.5 11L12 4.5 18.5 11"/>'),wide:pi('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),deep:pi('<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>'),walk:'<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M12 29.5c-3 0-5.500-1.500-5.500-3.600 0-1.500 1.600-2.300 3-3.100L10 17h7l.6 5.500c1.800.6 5.400 1.300 5.400 4.300 0 1.700-1 2.700-3 2.700z" fill="#e9644f" stroke="#43352a" stroke-width="2" stroke-linejoin="round"/><path d="M10 17l-.4-5h7.800l-.4 5z" fill="#fff" stroke="#43352a" stroke-width="2" stroke-linejoin="round"/><path d="M22 12l5-3M23.500 16.500h5M22 7l2-4" stroke="#43352a" stroke-width="2" stroke-linecap="round"/></svg>'},Yv=(s,t)=>Array.from({length:5},(e,i)=>{let n=i*1.2566-1.57;return`<ellipse cx="${(15+Math.cos(n)*6.4).toFixed(1)}" cy="${(15+Math.sin(n)*6.4).toFixed(1)}" rx="5.300" ry="4.400" transform="rotate(${(n*57.3).toFixed(0)} ${(15+Math.cos(n)*6.4).toFixed(1)} ${(15+Math.sin(n)*6.4).toFixed(1)})" fill="${s}"/>`}).join("")+`<circle cx="15" cy="15" r="3.200" fill="${t}"/>`,$v=[["봄",Yv("#ff9dbb","#ffe27a")],["여름",'<circle cx="15" cy="15" r="6.500" fill="#ffb52e"/>'+Array.from({length:8},(s,t)=>`<path d="M15 2.800v3.600" stroke="#ffb52e" stroke-width="3" stroke-linecap="round" transform="rotate(${t*45} 15 15)"/>`).join("")],["가을",'<path d="M15 27c0-4 0-6 0-9M15 20C6 20 5 13 6 9c3 0 4 1 5 2 0-4 2-7 4-8 2 1 4 4 4 8 1-1 2-2 5-2 1 4 0 11-9 11z" fill="#e8772e" stroke="#a8481a" stroke-width="1.500" stroke-linejoin="round"/>'],["겨울",[0,60,120].map(s=>`<path d="M15 3v24M11.500 5.500L15 9l3.500-3.500M11.500 24.500L15 21l3.500 3.500" fill="none" stroke="#4f9ed6" stroke-width="2.200" stroke-linecap="round" transform="rotate(${s} 15 15)"/>`).join("")]],_c=[["look","둘러보기","mini:look","끌어서 움직이고, 집이나 동물을 톡 눌러 봐"],["land","섬 넓히기","mini:land","바닷가에서 바다 쪽으로 쓱 끌면 땅이 자라"],["hill","언덕","mini:up","누르고 있으면 언덕이 솟아올라"],["river","강","mini:river","선을 그으면 강물이 흘러"],["path","길","mini:stone","물 위로 길을 그리면 다리가 저절로 생겨"],["house","집","house:timber","땅을 끌면 끈 만큼 큰 집이 지어져"],["plant","나무·꽃","plant:cherry","문지르는 곳마다 심어져"],["prop","꾸미기","prop:fountain","놓고 싶은 곳을 눌러 줘"],["animal","동물","animal:cat","내려놓으면 혼자서 돌아다녀"],["erase","지우개","mini:erase","지울 곳을 문질러 줘"]],lp={land:[["land","넓히기","mini:land"],["sea","바다로","mini:sea"]],hill:[["up","올리기","mini:up"],["down","내리기","mini:down"]],path:[["stone","돌길","mini:stone"],["dirt","흙길","mini:dirt"],["fence","울타리","mini:fence"]],house:Object.entries(Sn).map(([s,t])=>[s,t.name,"house:"+s]),plant:[["mix","섞어 심기","mini:mix"],...Object.entries(Si).map(([s,t])=>[s,t.name,"plant:"+s])],prop:Object.entries(Qi).map(([s,t])=>[s,t.name,"prop:"+s]),animal:Object.entries(Ei).map(([s,t])=>[s,t.name,"animal:"+s])},zt=(s,t,e,i)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.innerHTML=e),i&&(n.onclick=i),s==="button"&&(n.type="button"),n},bc=class{constructor(t){this.g=t,this.root=zt("div","isl"),this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true"),this.root.setAttribute("aria-label","꼬꼬 섬");let e=zt("style");e.textContent=ap,this.root.append(e),this.canvas=zt("canvas","isl-view"),this.canvas.tabIndex=0,this.canvas.setAttribute("aria-label","꼬꼬 섬 풍경"),this.wait=zt("div","isl-wait","<i></i><span>섬으로 가는 중…</span>"),this.root.append(this.canvas);let i=(a,l,c,h="")=>{let u=zt("button","isl-card isl-pill "+h,a+"<span>"+l+"</span>",c);return u.setAttribute("aria-label",l),u},n=(a,l,c,h="isl-card")=>{let u=zt("button",h+" isl-round",a,c);return u.setAttribute("aria-label",l),u.title=l,u};this.top=zt("div","isl-top"),this.backBtn=i(We.back,"집공방",()=>t.leave()),this.soundBtn=n(We.on,"소리",()=>t.toggleSound()),this.top.append(this.backBtn,this.soundBtn),this.build=zt("div","isl-build"),this.sky=zt("div","isl-sky"),this.dial=zt("div","isl-card isl-dial"),this.dial.tabIndex=0,this.dial.setAttribute("role","slider"),this.dial.setAttribute("aria-label","시간"),this.dial.setAttribute("aria-valuemin",0),this.dial.setAttribute("aria-valuemax",24),this.dial.innerHTML=`<svg viewBox="0 0 112 112"><defs><linearGradient id="isl-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f2"/><stop offset=".42" stop-color="#ffd9a0"/><stop offset=".58" stop-color="#c98bb0"/><stop offset="1" stop-color="#2b3a78"/></linearGradient></defs><circle cx="56" cy="56" r="47" fill="none" stroke="url(#isl-d)" stroke-width="13"/>${Array.from({length:12},(a,l)=>`<path d="M56 15v3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8" transform="rotate(${l*30} 56 56)"/>`).join("")}<g class="hand"><circle r="13" fill="#fffaf0"/><g class="s"><circle r="6.500" fill="#ffb52e"/>${Array.from({length:8},(a,l)=>`<path d="M0-8.500v-1.600" stroke="#ffb52e" stroke-width="2.600" stroke-linecap="round" transform="rotate(${l*45})"/>`).join("")}</g><path class="m" d="M3-8.500A8.800 8.800 0 108.700 3 7 7 0 013-8.500z" fill="#6c7fd0"/></g></svg><b></b>`,this.hand=this.dial.querySelector(".hand"),this.dialText=this.dial.querySelector("b"),this.seasons=zt("div","isl-card isl-seasons"),$v.forEach(([a,l],c)=>{let h=zt("button","",`<svg viewBox="0 0 30 30" aria-hidden="true">${l}</svg>`,()=>t.setSeason(c));h.setAttribute("aria-label",a),h.title=a,this.seasons.append(h)});let r=a=>{let l=this.dial.getBoundingClientRect(),c=Math.atan2(a.clientX-l.left-l.width/2,-(a.clientY-l.top-l.height/2));t.setHour(((c/(Math.PI*2)*24+12)%24+24)%24)};this.dial.onpointerdown=a=>{this.dial.setPointerCapture(a.pointerId),this.turning=!0,r(a)},this.dial.onpointermove=a=>{this.turning&&r(a)},this.dial.onpointerup=this.dial.onpointercancel=()=>{this.turning=!1},this.dial.onkeydown=a=>{let l={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5}[a.key];l&&(a.preventDefault(),a.stopPropagation(),t.setHour((t.s.hour+l+24)%24))},this.sky.append(this.seasons,this.dial),this.side=zt("div","isl-side"),this.side.append(n(We.photo,"사진 찍기",()=>t.photo()),i(We.walk,"걸어 다니기",()=>t.walk(),"isl-walk")),this.cam=zt("div","isl-card isl-cam");for(let[a,l,c]of[[We.plus,"가까이",()=>t.zoom(.8)],[We.minus,"멀리",()=>t.zoom(1.25)],[We.left,"왼쪽으로 돌리기",()=>t.spin(.785)],[We.right,"오른쪽으로 돌리기",()=>t.spin(-.785)]])this.cam.append(n(a,l,c,""));this.undoTwo=n(We.undo,"되돌리기",()=>t.undo(),"small"),this.cam.append(this.undoTwo),this.bottom=zt("div","isl-bottom"),this.hintBox=zt("div","isl-hint"),this.hintBox.hidden=!0,this.slot=zt("div"),this.slot.style.cssText="max-width:100%;display:flex;justify-content:center",this.dock=zt("div","isl-card isl-dock"),this.dock.setAttribute("role","toolbar"),this.dock.setAttribute("aria-label","도구"),this.buttons={},_c.forEach(([a,l,c],h)=>{let u=zt("button","isl-tool","<i></i>"+l,()=>t.setTool(a));this.art(u.firstChild,c),u.title=l+" ("+(h+1)%10+")",this.buttons[a]=u,this.dock.append(u)}),this.undoBtn=n(We.undo,"되돌리기",()=>t.undo(),""),this.redoBtn=n(We.redo,"다시 하기",()=>t.redo(),""),this.dock.append(zt("hr"),this.undoBtn,this.redoBtn),this.bottom.append(this.hintBox,this.slot,this.dock),this.knobs={};for(let[a,l,c]of[["up",We.up,"위로 끌면 층이 늘어나"],["w",We.wide,"옆으로 넓히기"],["d",We.deep,"앞뒤로 넓히기"],["turn",We.turn,"돌리기"]]){let h=zt("button","isl-knob "+a,l);h.setAttribute("aria-label",c),h.hidden=!0,this.knobs[a]=h,this.build.append(h)}this.build.append(this.sky,this.side,this.cam,this.bottom),this.walkui=zt("div","isl-walkui"),this.walkui.hidden=!0,this.doBtn=zt("button","isl-card isl-do","",()=>t.act()),this.doBtn.hidden=!0;let o=matchMedia("(pointer: coarse)").matches;this.keys=zt("div","isl-keys","<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>걷기</span><kbd>Shift</kbd><span>달리기</span><kbd>Space</kbd><span>점프</span>"),this.keys.hidden=o,this.stick=zt("div","isl-stick","<i></i>"),this.hop=zt("button","isl-card isl-hop","점프",()=>t.player?.jump()),this.stick.hidden=this.hop.hidden=!o,this.walkPhoto=zt("div","isl-sky"),this.walkPhoto.append(n(We.photo,"사진 찍기",()=>t.photo())),this.walkui.append(this.keys,this.stick,this.hop,this.doBtn,this.walkPhoto),this.joystick(),this.says=zt("div","isl-say"),this.says.hidden=!0,this.fade=zt("div","isl-fade"),this.root.append(this.build,this.walkui,this.top,this.says,this.fade,this.wait),this.root.addEventListener("contextmenu",a=>a.preventDefault())}icon(t){return this.soundBtn.setAttribute("aria-pressed",t),t?We.on:We.off}art(t,e){this.g.thumbs.want(e,i=>{t.style.backgroundImage=`url("${i}")`})}joystick(){let t=this.stick,e=t.firstChild,i=(r,o)=>{e.style.transform=`translate(${r*38}px,${-o*38}px)`,this.g.player&&(this.g.player.stick={x:r,y:o})},n=r=>{let o=t.getBoundingClientRect(),a=(r.clientX-o.left-o.width/2)/(o.width*.36),l=-(r.clientY-o.top-o.height/2)/(o.height*.36),c=Math.hypot(a,l);c>1&&(a/=c,l/=c),i(a,l)};t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),this.sticking=!0,n(r)},t.onpointermove=r=>{this.sticking&&n(r)},t.onpointerup=t.onpointercancel=()=>{this.sticking=!1,i(0,0)}}time(t){let e=(t-12)/24*Math.PI*2,i=t>5.6&&t<18.6;this.hand.setAttribute("transform",`translate(${56+Math.sin(e)*47} ${56-Math.cos(e)*47})`),this.hand.querySelector(".s").style.display=i?"":"none",this.hand.querySelector(".m").style.display=i?"none":"",this.dialText.textContent=t<5?"깊은 밤":t<8?"새벽":t<11?"아침":t<16.5?"낮":t<19.3?"저녁":"밤",this.dial.setAttribute("aria-valuenow",t.toFixed(1)),this.dial.setAttribute("aria-valuetext",this.dialText.textContent)}season(t){[...this.seasons.children].forEach((e,i)=>e.setAttribute("aria-pressed",t===i))}tool(t){this.root.dataset.tool=t;for(let e in this.buttons)if(this.buttons[e].setAttribute("aria-pressed",e===t),e===t&&this.dock.scrollWidth>this.dock.clientWidth){let i=this.buttons[e];this.dock.scrollTo({left:i.offsetLeft-this.dock.clientWidth/2+32,behavior:"smooth"})}this.tray(t),this.hint(_c.find(e=>e[0]===t)[3],4200)}tray(t){this.slot.textContent="",this.dock.hidden=!1,this.root.removeAttribute("data-edit");let e=lp[t];if(!e)return;let i=zt("div","isl-card isl-tray"),n=this.g;for(let[r,o,a]of e){let l=zt("button","isl-opt","<i></i>"+o,()=>{n.pick[t]=r;for(let c of i.children)c.dataset?.k&&c.setAttribute("aria-pressed",c.dataset.k===r);n.sound.play("select")});l.dataset.k=r,l.setAttribute("aria-pressed",n.pick[t]===r),this.art(l.firstChild,a),i.append(l)}t==="house"&&i.prepend(this.price()),this.slot.append(i)}price(){let t=this.g,e=zt("em");if(t.s.gift>0)e.innerHTML="선물 집 <b>"+t.s.gift+"채</b>";else{let i=t.host.stock(),n=!0;e.innerHTML=Object.entries(t.baseCost).map(([r,o])=>((i[r]||0)<o&&(n=!1),t.host.icon(r)+"<b>"+o+"</b>")).join(""),e.title="집 한 채에 드는 재료",n||(e.className="short")}return e}edit(t){let e=this.g;if(this.slot.textContent="",this.dock.hidden=!!t,this.root.toggleAttribute("data-edit",!!t),!t)return;let i=zt("div","isl-card isl-edit"),n=zt("div","isl-row"),r=zt("div","isl-row isl-acts");for(let[c,h,u]of lp.house){let f=zt("button","isl-opt","<i></i>"+h,()=>e.change(d=>{d.style=c}));f.setAttribute("aria-pressed",t.style===c),this.art(f.firstChild,u),n.append(f)}Sn[t.style].palettes.forEach((c,h)=>{let u=zt("button","isl-dot","",()=>e.change(f=>{f.hue=h}));u.style.background=`linear-gradient(135deg,${c[0]} 50%,${c[1]} 50%)`,u.setAttribute("aria-label","색 "+(h+1)),u.setAttribute("aria-pressed",t.hue===h),r.append(u)});let o=zt("div","isl-step"),a=zt("button","","−",()=>e.change(c=>{c.f--})),l=zt("button","","+",()=>e.change(c=>{c.f++}));a.setAttribute("aria-label","한 층 낮추기"),l.setAttribute("aria-label","한 층 올리기"),a.disabled=t.f<=1,l.disabled=t.f>=3,o.append(a,zt("b","",t.f+"층"),l),r.append(o),r.append(zt("button","isl-act go",We.door+"들어가기",()=>e.enter(t.id)),zt("button","isl-act bad",We.trash+"치우기",()=>e.remove(t.id)),this.again=zt("button","isl-act",We.undo,()=>e.undo()),zt("button","isl-act","다 됐어",()=>e.select(null))),this.again.setAttribute("aria-label","되돌리기"),this.again.title="되돌리기",this.again.disabled=!e.past.length,i.append(n,r),this.slot.append(i),n.scrollLeft=this.scroll||0,n.onscroll=()=>{this.scroll=n.scrollLeft}}hint(t,e=3600){clearTimeout(this.ht),this.hintBox.hidden=!t,t&&(this.hintBox.textContent=t,this.hintBox.style.animation="none",this.hintBox.offsetWidth,this.hintBox.style.animation="",e&&(this.ht=setTimeout(()=>{this.hintBox.hidden=!0},e)))}toast(t,e,i,n=4200){this.last?.remove();let r=this.last=zt("div","isl-card isl-toast");if(r.setAttribute("role","status"),e){let o=zt("i");r.append(o),e.startsWith("data:")?o.style.backgroundImage=`url("${e}")`:this.art(o,e)}r.append(zt("span","",t)),i&&r.append(zt("button","isl-act go",i[0],()=>{r.remove(),i[1]()})),this.root.insertBefore(r,this.fade),setTimeout(()=>{r.classList.add("leave"),setTimeout(()=>r.remove(),400)},i?8e3:n)}say(t,e,i){this.says.hidden=!e,e&&(this.last?.remove(),this.says.innerHTML="",t&&this.says.append(zt("b","",t)),this.says.append(document.createTextNode(e)),this.says.style.animation="none",this.says.offsetWidth,this.says.style.animation="",this.sayAt=i,clearTimeout(this.st),this.st=setTimeout(()=>{this.says.hidden=!0},3600))}follow(t){if(!this.says.hidden&&this.sayAt){let[e,i,n]=this.sayAt(),r=t.screen(e,i,n);this.says.style.translate=`${Math.min(t.w-130,Math.max(130,r.x))}px ${Math.max(90,r.y)}px`,this.says.style.visibility=r.ok?"":"hidden"}}mode(t,e){this.build.hidden=t,this.walkui.hidden=!t,this.root.dataset.mode=t?"walk":"build",this.backBtn.querySelector("span").textContent=e?"밖으로":t?"섬 꾸미기":"집공방",this.backBtn.setAttribute("aria-label",this.backBtn.textContent),this.stick.firstChild.style.transform=""}offer(t){this.doBtn.hidden=!t,t&&this.offered!==t&&(this.doBtn.innerHTML="<kbd>E</kbd>"+t),this.offered=t}sheet(t,e){let i=zt("div","isl-photo"),n=zt("figure"),r=zt("img");r.src=t,r.alt="꼬꼬 섬 사진";let o=zt("figcaption","","<span>찰칵! 꼬꼬 섬</span>"),a=zt("div"),l=zt("a","isl-act go","사진 저장");l.href=t,l.download=e,l.style.textDecoration="none",a.append(l,zt("button","isl-act","닫기",()=>i.remove())),o.append(a),n.append(r,o),i.append(n),i.onclick=c=>{c.target===i&&i.remove()},this.root.append(i)}};var{PI:up,sin:Yo,cos:xu}=Math,An="#7fb648",vu="#94c653",cp="#ecd3a0",hp="#4fc0c4",fs=(s,t=An,e=1.5)=>{s.lathe(0,0,0,[[.001,0],[e*.8,0],[e,.16],[e,.3]],"#c79a63",vt,{seg:28,wobble:.04}),s.lathe(0,.3,0,[[e,0],[e*.97,.12],[e*.8,.17],[.001,.18]],t,vt,{seg:28,wobble:.04})},Zv={look(s){fs(s,An,1.45),s.cyl(0,.4,0,.05,.05,1.5,"#fff1d8",Y),s.slab(.04,1.25,-.03,[[0,0],[.95,.28],[0,.62]],.06,"#ee6a55",vt),s.ball(-.6,.55,.5,.34,.3,.34,"#5f9a3e",vt),s.ball(.7,.5,.4,.22,.2,.22,"#6fae48",vt)},land(s){s.lathe(0,-.1,0,[[.001,.1],[1.75,.1],[1.75,0]].reverse(),hp,bi,{seg:30,vary:0}),s.lathe(0,0,0,[[1.35,0],[1.05,.16],[.001,.2]],cp,vt,{seg:24,wobble:.08,vary:0}),s.lathe(0,.12,0,[[.98,0],[.9,.24],[.6,.32],[.001,.34]],An,vt,{seg:22,wobble:.07,vary:0}),s.rod([0,.4,0],[.22,1.35,0],.09,"#a87848",Y,{r1:.06});for(let t=0;t<7;t++)s.at(.22,1.36,0,t*up*2/7,()=>s.ball(.4,-.03,0,.46,.05,.15,t%2?"#5fa345":"#4f9240",vt),0,-.32)},sea(s){s.lathe(0,-.1,0,[[.001,.1],[1.75,.1],[1.75,0]].reverse(),hp,bi,{seg:30,vary:0}),s.lathe(-.35,0,0,[[1.1,0],[.9,.16],[.001,.2]],cp,vt,{seg:24,wobble:.08,vary:0}),s.lathe(-.35,.12,0,[[.76,0],[.66,.24],[.4,.32],[.001,.34]],An,vt,{seg:22,vary:0});for(let t=0;t<3;t++)s.ball(1+(t-1)*.1,.05,-.7+t*.7,.34,.04,.09,"#ffffff",vt)},up(s){fs(s,vu,1.6),s.lathe(0,.4,0,[[1.3,0],[1,.45],[.55,.95],[.22,1.15],[.001,1.2]],An,vt,{seg:24,wobble:.05,vary:0}),s.lathe(.75,.4,.55,[[.62,0],[.42,.32],[.001,.46]],vu,vt,{seg:18,vary:0})},down(s){fs(s,vu,1.6),s.lathe(0,.44,0,[[1.25,.06],[.8,.02],[.001,.01]],"#c79a63",vt,{seg:24,vary:0}),s.at(0,1.05,0,0,()=>{s.box(0,0,0,.26,.6,.26,"#ee6a55",ut,{bevel:.05}),s.lathe(0,-.4,0,[[.001,0],[.42,.42]],"#ee6a55",ut,{seg:18})})},river(s){fs(s,An,1.6);for(let t=0;t<16;t++){let e=t/15*2-1;s.ball(Yo(e*2.6)*.42,.47,e*1.52,.4,.035,.22,t%5===2?"#c9f3ee":"#49b8c6",ut,{vary:0,rows:5})}for(let[t,e]of[[-1,.4],[.95,-.5]])s.ball(t,.56,e,.25,.22,.25,"#5f9a3e",vt)},stone(s){fs(s,An,1.6);for(let t=0;t<13;t++){let e=t/12*2-1,i=Yo(e*2.4)*.45;for(let n of[-1,1])s.ball(i+n*.24,.48,e*1.4+n*.05,.24,.06,.17,["#e8dfd0","#d3c8b7","#f2ebde"][t%3],Zt,{wobble:.08,rows:5,vary:.02})}},dirt(s){fs(s,An,1.6);for(let t=0;t<18;t++){let e=t/17*2-1;s.ball(Yo(e*2.4)*.45,.47,e*1.46,.42,.035,.2,"#c08a56",vt,{rows:5,vary:.01})}},fence(s){fs(s,An,1.6);let t=cc([-1.2,.3,1.2,.3],()=>.42,()=>!1);s.p.push(...t.p),s.n.push(...t.n),s.c.push(...t.c),s.m.push(...t.m),s.u.push(...t.u);let e=s.q.length;s.q.push(...t.q.map(i=>i+s.pieces)),s.i.push(...t.i.map(i=>i+e)),s.pieces+=t.pieces},erase(s){s.at(0,.1,0,.5,()=>{s.box(0,0,0,2.1,.8,1,"#fff6ec",vt,{bevel:.18}),s.box(.62,-.02,0,.95,.85,1.05,"#f58aa2",vt,{bevel:.19}),s.box(-.16,-.01,0,.62,.83,1.03,"#5aa9d6",ut,{bevel:.06})},0,.3)},mix(s){fs(s,An,1.5);for(let[t,e,i,n]of[[-.55,-.2,"#ffb4cc",.55],[.6,-.4,"#7fb84a",.5]])s.rod([t,.4,e],[t,1.2,e],.09,"#7d5840"),s.ball(t,1.5,e,n,n*.85,n,i,vt,{wobble:.05});for(let[t,e,i]of[[-.2,.75,"#f0506a"],[.35,.9,"#ffb52e"],[.8,.5,"#fff2ea"],[-.8,.6,"#b46be0"]])s.rod([t,.4,e],[t,.72,e],.03,"#5a9a40"),s.ball(t,.82,e,.13,.13,.13,i,vt)}},Mc=class{constructor(t){this.r=t,this.scene=new an,this.cam=new qe(22,1,.1,200),this.done=new Map,this.queue=[],this.size=176,this.rt=new li(this.size*2,this.size*2,{type:Vi,samples:4});let e=new Hn("#fff0d6",3.3);e.position.set(-3,6,5),this.scene.add(e,new Bn("#dcefff","#b7a57e",2)),this.dark=new Oi(new Uint8Array(4),1,1),this.dark.needsUpdate=!0}want(t,e){if(this.done.has(t))e(this.done.get(t));else{let i=this.queue.find(n=>n.key===t);i?i.uses.push(e):this.queue.push({key:t,uses:[e]})}}make(t){let[e,i,n]=t.split(":"),r=new ai,o,a=[.55,.42];if(e==="mini"){let T=new ui(3);Zv[i](T),r.add(Mi(T))}else if(e==="house"){let{carve:T}=Go({id:7,style:i,w:5,d:4.6,f:1,hue:+n||0});r.add(Mi(T)),a=[.6,.34],o=new $e().setFromObject(r),o.min.y=0}else if(e==="prop"){r.add(Mi(ac(i,3)));let T=Qi[i];if(T.turn){let b=Mi(lc(i));b.position.set(...T.turn),r.add(b)}o=new $e().setFromObject(r),o.min.y=0}else if(e==="plant"){this.flora=new zr(this.scene),this.flora.rebuild([{t:i,x:0,z:0,s:1,r:.6,id:0}],()=>.03),this.flora.tick([1,0,0,0]);let T=Si[i].h,b=Math.max(.5,T*.36);o=new $e(new L(-b,0,-b),new L(b,T,b))}else{let T=e==="pal"?un(null,0,Pi[+i]):un(i,0);Tn(T,.4,{walk:0,phase:0,seed:0}),r.add(T.root),a=[.5,.2],o=new $e,T.mesh.geometry.computeBoundingBox(),e==="pal"&&(a=[.35,.1]),o.copy(T.mesh.geometry.boundingBox).applyMatrix4(new Gt().makeScale(T.scale,T.scale,T.scale))}this.scene.add(r),o||=new $e().setFromObject(r);let l=o.getBoundingSphere(new zi),c=l.radius/Math.sin(11*up/180)*.94,h=l.center;this.cam.position.set(h.x+Yo(a[0])*xu(a[1])*c,h.y+Yo(a[1])*c,h.z+xu(a[0])*xu(a[1])*c),this.cam.lookAt(h);let u=[Et.uSnow.value,Et.uNight.value,Et.uGlow.value,Et.uWind.value];Et.uSnow.value=Et.uNight.value=Et.uWind.value=0,Et.uGlow.value=this.dark;let f=this.r,d=new Ut;f.getClearColor(d);let g=f.getClearAlpha(),x=f.shadowMap.autoUpdate;f.shadowMap.autoUpdate=!1,f.setClearColor(0,0),f.setRenderTarget(this.rt),f.clear(),f.render(this.scene,this.cam);let m=this.size*2,p=new Uint16Array(m*m*4);if(f.readRenderTargetPixels(this.rt,0,0,m,m,p),f.setRenderTarget(null),f.setClearColor(d,g),f.shadowMap.autoUpdate=x,[Et.uSnow.value,Et.uNight.value,Et.uGlow.value,Et.uWind.value]=u,this.scene.remove(r),r.traverse(T=>{e!=="animal"&&e!=="pal"&&T.geometry&&(T.geometry.dispose(),T.material.dispose()),T.skeleton?.dispose()}),e==="plant")for(let T of Object.values(this.flora.sets))for(let b of T.parts)this.scene.remove(b),b.geometry.dispose(),b.material.dispose(),b.dispose();let y=document.createElement("canvas");y.width=y.height=this.size;let _=y.getContext("2d"),v=_.createImageData(m,m),w=Es.fromHalfFloat,E=T=>(T=Math.max(0,T*.82),T=T*(2.35*T+.055)/(T*(2.24*T+.62)+.145),255*(T<.0031308?T*12.92:1.055*Math.pow(Math.min(1,T),1/2.4)-.055));for(let T=0;T<m;T++)for(let b=0;b<m;b++){let M=((m-1-T)*m+b)*4,C=(T*m+b)*4,D=Math.min(1,w(p[M+3]));if(!(D<=0)){for(let F=0;F<3;F++)v.data[C+F]=E(w(p[M+F])/D);v.data[C+3]=D*255}}let A=document.createElement("canvas");return A.width=A.height=m,A.getContext("2d").putImageData(v,0,0),_.imageSmoothingQuality="high",_.drawImage(A,0,0,this.size,this.size),y.toDataURL("image/webp",.92)}tick(){let t=this.queue.shift();if(!t)return!1;try{let e=this.make(t.key);this.done.set(t.key,e),t.uses.forEach(i=>i(e))}catch(e){console.warn("thumb",t.key,e)}return!0}dispose(){this.rt.dispose(),this.dark.dispose()}};var rM=Math.PI*2,wc=class{constructor(){this.on=!0,this.ctx=null,this.night=0}wake(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.on?.5:0;let i=e.createDynamicsCompressor();this.out.connect(i),i.connect(e.destination);let n=e.sampleRate*2,r=this.noise=e.createBuffer(1,n,e.sampleRate),o=r.getChannelData(0),a=0;for(let l=0;l<n;l++)a=a*.985+(Math.random()*2-1)*.15,o[l]=a;this.surf()}catch{this.ctx=null}}set(t){this.on=t,this.out&&this.out.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}pause(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}surf(){let t=this.ctx;for(let[e,i,n]of[[420,.1,.075],[900,.045,.13]]){let r=t.createBufferSource(),o=t.createBiquadFilter(),a=t.createGain(),l=t.createOscillator(),c=t.createGain();r.buffer=this.noise,r.loop=!0,o.type="lowpass",o.frequency.value=e,a.gain.value=i,l.frequency.value=n,c.gain.value=i*.7,l.connect(c),c.connect(a.gain),r.connect(o),o.connect(a),a.connect(this.out),r.start(0,Math.random()),l.start()}}tone(t,e,i,n,r="sine",o=0,a=.006){let l=this.ctx,c=l.currentTime+o,h=l.createOscillator(),u=l.createGain();return h.type=r,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+i),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(n,c+a),u.gain.exponentialRampToValueAtTime(8e-4,c+i),h.connect(u),u.connect(this.out),h.start(c),h.stop(c+i+.05),{o:h,g:u}}hiss(t,e,i,n=0,r=1,o="bandpass",a){let l=this.ctx,c=l.currentTime+n,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain();h.buffer=this.noise,u.type=o,u.Q.value=r,u.frequency.setValueAtTime(t,c),a&&u.frequency.exponentialRampToValueAtTime(a,c+e),f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(8e-4,c+e),h.connect(u),u.connect(f),f.connect(this.out),h.start(c,Math.random()),h.stop(c+e+.02)}play(t){if(!this.ctx||!this.on||document.hidden)return;let e=Math.random,i=(...o)=>this.tone(...o),n=(...o)=>this.hiss(...o),r=(o,a,l=.16,c="triangle")=>o.forEach((h,u)=>i(h,h,.42,l,c,u*a));switch(t){case"pop":i(420+e()*120,860,.1,.22);break;case"select":i(620,780,.08,.14,"triangle");break;case"no":i(240,170,.18,.16,"triangle");break;case"erase":n(1500,.22,.5,0,.8,"bandpass",500),i(500,190,.16,.1);break;case"plant":n(2600,.12,.5,0,1.2),i(520+e()*260,900+e()*200,.13,.13);break;case"dig":n(420+e()*160,.16,1.3,0,.8);break;case"water":n(900+e()*500,.2,.7,0,2,"bandpass",420),i(700+e()*500,1300,.07,.05);break;case"stone":i(1100+e()*500,700,.05,.1,"triangle"),n(2400,.04,.4);break;case"knock":i(210+e()*190,130,.07,.26,"triangle"),n(1500+e()*900,.035,.55);break;case"done":r([523,659,784,1047],.085);break;case"join":r([659,784,988,1319,1175],.1,.13);break;case"gift":r([784,988,1175],.09,.12);break;case"jump":i(280,560,.16,.13);break;case"step":n(700+e()*500,.055,.34,0,.9);break;case"splash":n(1300+e()*700,.16,.55,0,1,"bandpass",600);break;case"door":i(150,105,.1,.3,"triangle"),i(520,620,.22,.05,"triangle",.05);break;case"photo":n(3800,.05,1),n(2300,.07,.8,.1);break;case"switch":i(880,660,.05,.1,"square");break;case"hello":i(520,760,.11,.14,"triangle"),i(700,620,.16,.14,"triangle",.12);break;case"purr":for(let o=0;o<14;o++)i(58+e()*8,48,.07,.34,"sawtooth",o*.085);i(720,980,.3,.07,"triangle",.1,.08);break;case"bark":for(let o of[0,.19])i(430,210,.11,.24,"sawtooth",o),n(900,.08,.7,o);break;case"cluck":for(let o of[0,.14,.27])i(560,390,.07,.16,"square",o);i(520,940,.22,.13,"square",.42);break;case"peep":for(let o of[0,.15])i(2100,2900,.08,.12,"sine",o);break;case"quack":for(let o of[0,.2])i(330,230,.13,.18,"sawtooth",o);break;case"baa":{let{o}=i(330,270,.62,.15,"sawtooth",0,.06),a=this.ctx.createOscillator(),l=this.ctx.createGain();a.frequency.value=9,l.gain.value=26,a.connect(l),l.connect(o.frequency),a.start(),a.stop(this.ctx.currentTime+.7);break}}}tick(t){if(!this.ctx||!this.on||(this.wait=(this.wait??3)-t,this.wait>0))return;let e=Math.random;if(this.night>.6){this.wait=.9+e()*1.6;for(let i=0;i<4;i++)this.tone(4300,4200,.035,.012,"sine",i*.055)}else{this.wait=3+e()*7;let i=2100+e()*1300;for(let n=0;n<2+e()*3;n++)this.tone(i+e()*500,i+600*(e()-.3),.09,.022,"sine",n*.13)}}};var yu={wood:2,clay:1,stone:1},fp={wood:1,clay:1},tn={houses:16,plants:420,props:60,fences:24,animals:24,points:9e3},Jv=s=>{let t=s.mine||s.gift?{}:{...yu};for(let e in fp)t[e]=(t[e]||0)+fp[e]*(s.f-1);return t},Zo=s=>{let t={};for(let e of s.houses){let i=Jv(e);for(let n in i)t[n]=(t[n]||0)+i[n]}return t};function Sc(){let s=1,t=i=>({id:s++,...i}),e={v:1,hour:9.5,season:0,gift:3,sound:!0,seen:{},pals:[],fences:[],redo:0};return e.strokes=[{k:"land",w:7.5,p:[-6,-2,0,0,6,-1]},{k:"land",w:5,p:[-3,6,3,6]},{k:"path",w:1.8,p:[-1.4,1.6,-.6,4,.4,6.6,.8,9.5,1,12.5,1.1,17.5]}],e.houses=[t({style:"kkokko",x:-2,z:-3,r:.12,w:5.5,d:5.5,f:1,hue:0,mine:!0})],e.plants=[["cherry",-8.6,-3.4],["cherry",4.6,-5.4],["apple",7.6,.6],["bush",1.9,-.6],["bush",-5.6,-.4],["tulip",1.3,1.9],["tulip",-3.4,1.5],["tulip",2.2,2.6],["sunflower",-5.3,-5.2],["hydrangea",-6.7,2.3],["rock",-9.8,1.6]].map(([i,n,r],o)=>t({t:i,x:n,z:r,s:+(.9+o*.37%1*.25).toFixed(2),r:o*1.3%6.28})),e.props=[t({t:"mailbox",x:1,z:1,r:.3}),t({t:"fire",x:-4.4,z:6,r:.4}),t({t:"lamp",x:2.2,z:7.8,r:0})],e.animals=[t({t:"hen",v:0,x:3.6,z:3.2}),t({t:"chick",v:0,x:4.4,z:3.9}),t({t:"chick",v:0,x:3.1,z:4.2}),t({t:"cat",v:0,x:-2.4,z:4})],e.seq=s,delete e.redo,e}var $n=(s,t,e,i)=>Number.isFinite(s)?Math.min(e,Math.max(t,s)):i,$o=s=>s&&Number.isFinite(s.x)&&Number.isFinite(s.z)&&Math.abs(s.x)<48&&Math.abs(s.z)<48;function dp(s){if(!s||s.v!==1||!Array.isArray(s.houses)||!Array.isArray(s.strokes))return Sc();let t=Sc(),e={...t,...s},i=o=>Array.isArray(s[o])?s[o]:[];e.strokes=i("strokes").filter(o=>["land","hill","river","path","wipe"].includes(o?.k)&&Array.isArray(o.p)&&o.p.length>1&&o.p.length%2===0&&o.p.every(Number.isFinite)&&o.w>0&&o.w<30),e.houses=i("houses").filter(o=>$o(o)&&Sn[o.style]).slice(0,tn.houses).map(o=>({...o,w:$n(o.w,4,9,5),d:$n(o.d,4,8,5),f:Math.round($n(o.f,1,3,1)),hue:Math.round($n(o.hue,0,3,0)),r:$n(o.r,-99,99,0)})),e.plants=i("plants").filter(o=>$o(o)&&Si[o.t]).slice(0,tn.plants),e.props=i("props").filter(o=>$o(o)&&Qi[o.t]).slice(0,tn.props),e.animals=i("animals").filter(o=>$o(o)&&Ei[o.t]).slice(0,tn.animals),e.pals=i("pals").filter(o=>$o(o)&&Pi[o.n]),e.fences=i("fences").filter(o=>Array.isArray(o?.p)&&o.p.length>3&&o.p.every(Number.isFinite)).slice(0,tn.fences),e.hour=$n(s.hour,0,24,9.5),e.season=Math.round($n(s.season,0,3,0)),e.gift=Math.round($n(s.gift,0,3,0)),e.sound=s.sound!==!1,e.seen=s.seen&&typeof s.seen=="object"?s.seen:{};let n=[...e.houses,...e.plants,...e.props,...e.animals,...e.fences];e.seq=Math.max($n(s.seq,1,1e9,1),...n.map(o=>(o.id||0)+1),1);let r=new Set;for(let o of n)(!Number.isInteger(o.id)||r.has(o.id))&&(o.id=e.seq++),r.add(o.id);return e}var{PI:fn,sin:Ue,cos:Ne,hypot:si,abs:ds,max:dn,min:Zs,round:Zn}=Math,Js=(s,t)=>Zn(s/t)*t,Jt=s=>Zn(s*10)/10,pp=[["안녕! 오늘 바람이 참 좋다.","내 집 구경할래? 문을 톡 열어 봐!","너랑 같은 섬에 살아서 좋아.","저기 다리, 네가 그린 거지? 멋져!","모닥불 옆에 앉으면 졸음이 와.","어제 바다에서 반짝이는 조개를 봤어."],["벚꽃잎이 머리에 앉았어!","꽃 냄새가 솔솔 나."],["더울 땐 물가에 발을 담가 봐.","밤에 반딧불이 보러 가자!"],["낙엽 밟는 소리 들려? 바스락!","사과가 빨갛게 익었어."],["눈이다! 눈사람 만들자!","따뜻한 코코아 마시고 싶어."],["별이 정말 많다. 하나, 둘, 셋…","불 켜진 창문이 예쁘지?"]],mp=["“네가 만든 섬이 정말 예뻐! - 이웃들이”","“내일은 길을 더 길게 그려 볼까? - 꼬꼬”","“바다 쪽으로 땅을 끌면 섬이 자라! - 꼬꼬”","“밤이 되면 창문에 불이 켜져. 꼭 봐! - 꼬꼬”"],_u=class{constructor(t){this.host=t,this.s=dp(t.load()),this.baseCost=yu,this.pick={land:"land",hill:"up",path:"stone",house:"timber",plant:"mix",prop:"fountain",animal:"rabbit"},this.past=[],this.future=[],this.sound=new wc,this.sound.on=this.s.sound,this.thumbs={want:(e,i)=>(this.early||=[]).push([e,i])},this.ui=new bc(this),this.pointers=new Map,this.later=[],this.sel=null,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.still&&(Et.uWind.value=.25)}async start(t){t.append(this.ui.root),this.key=h=>this.onKey(h),this.keyUp=h=>this.player?.keys.delete(h.code),this.blur=()=>this.player?.keys.clear(),this.fit=()=>{let h=this.ui.root.getBoundingClientRect();h.width&&this.world&&this.world.size(h.width,h.height)},this.vis=()=>{this.sound.pause(document.hidden),document.hidden&&this.saving&&this.flush()},await new Promise(h=>setTimeout(h,40));let e=new Kl({canvas:this.ui.canvas,antialias:!1,powerPreference:"high-performance",stencil:!1});e.debug.checkShaderErrors=!!this.host.debug;let i=e.getContext(),n=i.getExtension("WEBGL_debug_renderer_info"),r=n?i.getParameter(n.UNMASKED_RENDERER_WEBGL):"",o=/swiftshader|llvmpipe|software|basic render/i.test(r),a=matchMedia("(pointer: coarse)").matches;this.tier=this.host.tier??(o?0:a?1:2),this.renderer=e;let l=this.world=new uc(e,this.tier);this.life=new mc(l);let c=this.early||[];this.thumbs=new Mc(e);for(let[h,u]of c)this.thumbs.want(h,u);l.weather.hour=this.s.hour,l.weather.season=this.s.season,l.weather.blend=[0,1,2,3].map(h=>+(h===this.s.season)),this.still&&(l.flurry.visible=!1),l.onBuilt=h=>this.built(h),l.onSpan=h=>{if(this.tool!=="path")return;let u=h?"pier":"span";this.sound.play("stone"),this.s.seen[u]||(this.s.seen[u]=1,this.later.push([.6,()=>this.ui.toast(h?"길 끝에 선착장이 생겼어!":"다리가 저절로 놓였어!","mini:stone")]))},this.life.onLand=h=>this.sound.play(Ei[h.type]?.sound||"pop"),l.sync(this.s,!0),this.life.sync(this.s,!0),this.fit(),Object.assign(l.want,{x:0,z:1.5,yaw:.55,pitch:.6,dist:this.wide()?48:72}),Object.assign(l.view,l.want,{dist:l.want.dist*1.55,yaw:.15}),this.ui.time(this.s.hour),this.ui.season(this.s.season),this.ui.soundBtn.innerHTML=this.ui.icon(this.s.sound),this.setTool("look",!0),this.wire(),this.ui.undoBtn.disabled=this.ui.undoTwo.disabled=this.ui.redoBtn.disabled=!0,this.last=performance.now(),l.tick(.016),l.aim(0),l.draw(.016),await new Promise(h=>setTimeout(h,30)),this.open=!0,this.loop=h=>this.frame(h),this.raf=requestAnimationFrame(this.loop),this.ui.wait.classList.add("off"),setTimeout(()=>{this.ui.wait.hidden=!0},600),this.ui.canvas.focus({preventScroll:!0})}wide(){return this.world.w>this.world.h}wire(){let t=this.ui.canvas;addEventListener("keydown",this.key),addEventListener("keyup",this.keyUp),addEventListener("blur",this.blur),addEventListener("resize",this.fit),document.addEventListener("visibilitychange",this.vis),this.ro=new ResizeObserver(this.fit),this.ro.observe(this.ui.root),this.ui.root.addEventListener("pointerdown",()=>this.sound.wake(),!0),t.addEventListener("pointerdown",e=>this.down(e)),t.addEventListener("pointermove",e=>this.moved(e));for(let e of["pointerup","pointercancel"])t.addEventListener(e,i=>this.up(i,e==="pointercancel"));t.addEventListener("pointerleave",()=>{this.pointers.size||(this.hover=null)}),t.addEventListener("wheel",e=>{if(e.preventDefault(),this.player?.on){this.player.cam.dist=xt(this.player.cam.dist*Math.exp(e.deltaY*.001),4,14);return}this.zoom(Math.exp(xt(e.deltaY,-160,160)*.0014),...this.spot(e))},{passive:!1});for(let[e,i]of Object.entries(this.ui.knobs))i.onpointerdown=n=>{n.preventDefault(),n.stopPropagation(),i.setPointerCapture(n.pointerId);let r=this.house(this.sel);if(!r)return;let o=this.snap();this.grip={k:e,x:n.clientX,y:n.clientY,h:{...r},base:o,moved:!1}},i.onpointermove=n=>{this.grip?.k===e&&this.knob(n)},i.onpointerup=i.onpointercancel=()=>{let n=this.grip;if(this.grip=null,!!n){if(!n.moved){e==="up"?this.change(r=>{r.f=r.f>=3?1:r.f+1}):e==="turn"&&this.change(r=>{r.r+=fn/4});return}this.commit(n.base),this.ui.edit(this.house(this.sel))}}}snap(){let{strokes:t,houses:e,plants:i,props:n,fences:r,animals:o,gift:a,seq:l}=this.s;return JSON.stringify({strokes:t,houses:e,plants:i,props:n,fences:r,animals:o,gift:a,seq:l})}save(){clearTimeout(this.saving),this.saving=setTimeout(()=>this.flush(),350)}flush(){clearTimeout(this.saving),this.saving=0,this.host.save(this.s)}commit(t,e){if(t===this.snap())return!0;let i=Zo(JSON.parse(t)),n=Zo(this.s),r={};for(let o of new Set([...Object.keys(i),...Object.keys(n)])){let a=(n[o]||0)-(i[o]||0);a&&(r[o]=a)}return this.host.spend(r)?(this.past.push(t),this.past.length>30&&this.past.shift(),this.future=[],this.refresh(e),this.save(),!0):(Object.assign(this.s,JSON.parse(t)),this.refresh(),this.short(r),!1)}refresh(t){this.world.sync(this.s,t),this.life.sync(this.s,t),this.sel&&!this.house(this.sel)&&this.select(null),this.ui.undoBtn.disabled=this.ui.undoTwo.disabled=!this.past.length,this.ui.redoBtn.disabled=!this.future.length,this.tool==="house"&&!this.sel&&this.ui.tray("house")}step(t,e){let i=t.at(-1);if(!i)return;let n=this.snap(),r=Zo(this.s),o=Zo(JSON.parse(i)),a={};for(let l of new Set([...Object.keys(r),...Object.keys(o)])){let c=(o[l]||0)-(r[l]||0);c&&(a[l]=c)}if(!this.host.spend(a)){this.short(a);return}t.pop(),e.push(n),Object.assign(this.s,JSON.parse(i)),this.sound.play("switch"),this.refresh(),this.sel&&this.ui.edit(this.house(this.sel)),this.save()}undo(){this.step(this.past,this.future)}redo(){this.step(this.future,this.past)}short(t){let e=this.host.stock(),i=Object.entries(t).filter(([n,r])=>r>(e[n]||0)).map(([n,r])=>this.host.name(n)+" "+(r-(e[n]||0))+"개");this.sound.play("no"),this.ui.toast(i.join(", ")+"가 더 있으면 지을 수 있어",null,["공부방에서 모으기",()=>this.leave("study")])}id(){return this.s.seq++}house(t){return this.s.houses.find(e=>e.id===t)}toggleSound(){this.s.sound=!this.s.sound,this.sound.wake(),this.sound.set(this.s.sound),this.ui.soundBtn.innerHTML=this.ui.icon(this.s.sound),this.save()}setHour(t){let e=this.world.weather,i=e.hour;this.s.hour=e.hour=t,this.ui.time(t),gp(i)!==gp(t)&&this.sound.play("switch"),this.save()}setSeason(t){this.s.season=this.world.weather.season=t,this.ui.season(t),this.sound.play("select"),this.save()}setTool(t,e){this.tool=t,this.select(null,!0),this.ui.tool(t),this.hover=null,this.world.mark(null),e||this.sound.play("select")}zoom(t,e,i){let n=this.world.want,r=xt(n.dist*t,13,100),o=e!==void 0&&this.ground(e,i),a=1-r/n.dist;o&&(n.x+=(o.x-n.x)*a,n.z+=(o.z-n.z)*a),n.dist=r,this.bound()}spin(t){this.world.want.yaw+=t}bound(){let t=this.world.want;t.x=xt(t.x,-40,40),t.z=xt(t.z,-40,40),t.pitch=xt(t.pitch,.22,1.35)}ground(t,e){return this.world.field.hit(this.world.ray(t,e))}flat(t,e,i){let n=this.world.ray(t,e);if(n.direction.y>-.02)return null;let r=(i-n.origin.y)/n.direction.y;return r>0&&r<400?new L(n.origin.x+n.direction.x*r,i,n.origin.z+n.direction.z*r):null}spot(t){let e=this.ui.canvas.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}down(t){let e=this.ui.canvas,[i,n]=this.spot(t);e.focus({preventScroll:!0});try{e.setPointerCapture(t.pointerId)}catch{}let r={x:i,y:n,x0:i,y0:n,b:t.button};if(this.pointers.set(t.pointerId,r),this.player?.on){this.player.dragging=!0;return}if(this.pointers.size===2){this.cancel();let[o,a]=[...this.pointers.values()];this.pinch={d:si(o.x-a.x,o.y-a.y),a:Math.atan2(a.y-o.y,a.x-o.x),x:(o.x+a.x)/2,y:(o.y+a.y)/2},this.act_=null;return}if(!(this.pointers.size>2)){if(t.button===2||t.button===1||this.space){this.act_={k:t.button===1||this.space&&t.button===0?"pan":"orbit"};return}this.act_=this.begin(r)}}begin(t){let e=this.world,i=this.tool,n=e.ray(t.x,t.y),r=this.ground(t.x,t.y),o=this.snap(),a=this.life.pick(n),l=e.pick(n),c=l?.e.kind==="house"&&(!a||l.far<a.far)?l.e.h:null,h=l?.e.kind==="prop"&&(!a||l.far<a.far)?l.e.p:null,u=a&&!c&&!h?a.c:null;if(i==="look"||this.sel){if(c&&c.id===this.sel)return{k:"move",base:o,h:c,hit:r,off:r?[c.x-r.x,c.z-r.z]:[0,0]};if(i==="look")return{k:"hand",base:o,house:c,thing:h,beast:u,hit:r};this.sel&&i!=="house"&&this.select(null,!0)}if(!r)return{k:"pan"};let f=[Jt(r.x),Jt(r.z)],d=e.field.inside(r.x,r.z);if(i==="house")return{k:"house",base:o,house:c,a:r,y:dn(.72,r.y)};if(!d)return this.ui.hint("여기는 너무 먼바다야"),{k:"pan"};if(["land","river","path"].includes(i)){let g=this.pick[i];if(i==="path"&&g==="fence")return{k:"fence",base:o,p:f};if(this.points()>tn.points)return this.ui.hint("섬이 꽉 찼어. 지우개로 조금 지워 줘"),{k:"pan"};let x=i==="land"?{k:"land",w:3.4,p:f,...g==="sea"?{cut:1,w:2.8}:{}}:i==="river"?{k:"river",w:2.5,p:f}:{k:"path",w:g==="dirt"?1.6:1.9,t:g,p:f},m={k:"draw",base:o,s:x,n:0};return this.dab(m),m}if(i==="hill")return{k:"hill",base:o,s:{k:"hill",w:6.4,a:this.pick.hill==="up"?.27:-.3,p:[]},x:f[0],z:f[1],t:0};if(i==="plant"){let g={k:"plant",base:o,last:null};return this.sow(g,r),g}if(i==="prop")return this.put(o,r);if(i==="animal")return u&&u.type!=="pal"?(u.held=!0,{k:"carry",base:o,beast:u}):this.release(o,r);if(i==="erase"){let g={k:"erase",base:o,wipe:null};return c?(g.house=c.id,g):(this.rub(g,r),g)}return null}points(){return this.s.strokes.reduce((t,e)=>t+e.p.length,0)}moved(t){let e=this.pointers.get(t.pointerId),i=this.world,[n,r]=this.spot(t);if(!e){this.hover={x:n,y:r};return}let o=n-e.x,a=r-e.y;if(e.x=n,e.y=r,si(e.x-e.x0,e.y-e.y0)>(t.pointerType==="mouse"?5:9)&&(e.far=!0),this.player?.on){let d=this.player.cam;d.yaw-=o*.0052,d.pitch=xt(d.pitch+a*.0038,this.player.room?.02:-.05,1.2),this.player.free=1.6;return}if(this.pinch&&this.pointers.size>=2){let[d,g]=[...this.pointers.values()],x=this.pinch,m=si(d.x-g.x,d.y-g.y),p=Math.atan2(g.y-d.y,g.x-d.x),y=(d.x+g.x)/2,_=(d.y+g.y)/2;this.pan(y-x.x,_-x.y,!0),this.zoom(x.d/dn(20,m)),i.want.yaw+=Math.atan2(Ue(p-x.a),Ne(p-x.a)),Object.assign(i.view,{dist:i.want.dist,yaw:i.want.yaw}),this.pinch={d:m,a:p,x:y,y:_};return}let c=this.act_;if(!c)return;if(c.k==="orbit"){i.want.yaw-=o*.006,i.want.pitch+=a*.005,this.bound();return}if(c.k==="pan"){this.pan(o,a,!0);return}if(c.k==="hand"){if(!e.far)return;if(c.beast&&c.beast.type!=="pal")c.k="carry",c.beast.held=!0,this.sound.play("pop");else if(c.thing)c.k="shift",this.sound.play("pop");else{c.k="pan",this.pan(e.x-e.x0,e.y-e.y0,!0);return}}let h=this.ground(e.x,e.y);if(c.k==="move"){if(!e.far||!h)return;let d=c.h,g=[d.x,d.z];d.x=Jt(h.x+c.off[0]),d.z=Jt(h.z+c.off[1]),i.field.inside(d.x,d.z)||([d.x,d.z]=g),c.bad=this.crowded(d);let x=i.houses.get(d.id);x.y=dn(.72,i.field.goal(d.x,d.z))+.5,x.pad=null,c.lifted=!0,i.mark({x:d.x,z:d.z,r:d.r,w:x.info.w+.5,d:x.info.d+.5,round:x.info.round},c.bad);return}if(c.k==="house"){if(c.house&&!e.far)return;e.far&&this.stretch(c,e);return}if(!h)return;let u=xt(h.x,-38.5,38.5),f=xt(h.z,-38.5,38.5);if(c.k==="draw"){let d=c.s.p,g=d.at(-2),x=d.at(-1),m=c.s.k==="land"?1.3:.75;si(u-g,f-x)>=m&&(d.push(Jt(u),Jt(f)),this.dab(c))}else c.k==="fence"?si(u-c.p.at(-2),f-c.p.at(-1))>.8&&(c.p.push(Jt(u),Jt(f)),this.sound.play("knock"),i.burst.pop(di.PUFF,u,i.floor(u,f)+.3,f,3,["#fff6e2"],{size:.5,speed:.5,up:.8,g:0,life:.8})):c.k==="hill"?(c.x=u,c.z=f):c.k==="plant"?this.sow(c,h):c.k==="shift"?i.dry(u,f)&&!i.houseAt(u,f,.3)&&(c.thing.x=Jt(u),c.thing.z=Jt(f)):c.k==="carry"?(c.beast.x=u,c.beast.z=f):c.k==="erase"&&this.rub(c,h)}pan(t,e,i){let n=this.world.want,r=2*Math.tan(this.world.camera.fov*fn/360)*n.dist/this.world.h,o=-t*r,a=-e*r/dn(.35,Ue(n.pitch));n.x+=Ne(n.yaw)*o+Ue(n.yaw)*a,n.z+=-Ue(n.yaw)*o+Ne(n.yaw)*a,this.bound(),i&&(this.world.view.x=n.x,this.world.view.z=n.z)}up(t,e){let i=this.pointers.get(t.pointerId);if(!i)return;if(this.pointers.delete(t.pointerId),this.player?.on){this.player.dragging=this.pointers.size>0,!i.far&&!e&&this.poke(i);return}if(this.pinch){this.pointers.size<2&&(this.pinch=null);for(let a of this.pointers.values())a.x0=a.x,a.y0=a.y;return}let n=this.act_;if(this.act_=null,!n)return;if(e){this.act_=n,this.cancel();return}let r=this.world,o=!i.far;switch(n.k){case"hand":n.beast?this.greet(n.beast):n.house?this.select(n.house.id):n.thing?this.jiggle(n.thing):n.hit&&(this.select(null),n.hit.y<=.01?(r.sea.ripple(n.hit.x,n.hit.z,1),this.sound.play("water")):r.burst.pop(di.LEAF,n.hit.x,n.hit.y+.2,n.hit.z,5,["#8fc25a","#6da646"],{size:.24,speed:1,up:2}));break;case"move":if(!n.lifted)break;r.mark(null),n.bad?(Object.assign(this.s,JSON.parse(n.base)),this.refresh(),this.ui.hint("여기는 조금 좁아"),this.sound.play("no")):(this.dryUnder(n.h),this.clearFor(n.h),this.commit(n.base),r.burst.ring(n.h.x,r.field.goal(n.h.x,n.h.z),n.h.z,n.h.w*.6,["#fff2da"]),this.sound.play("dig")),this.select(this.sel);break;case"house":if(r.ghost(null),n.house&&o){this.select(n.house.id);break}if(o&&this.sel){this.select(null);break}o?this.build(n,{x:n.a.x,z:n.a.z,w:5,d:4.5,r:this.facing()}):n.plan&&this.build(n,n.plan);break;case"draw":this.finish(n);break;case"fence":n.p.length>3&&this.s.fences.length<tn.fences?(this.s.fences.push({id:this.id(),p:n.p}),this.commit(n.base)):this.ui.hint("울타리는 길게 끌어서 그려 줘");break;case"hill":n.s.p.length&&(this.s.strokes.push(n.s),r.drawn=JSON.stringify(this.s.strokes),this.tend(),this.commit(n.base),r.settle());break;case"plant":case"shift":case"erase":n.k==="erase"&&n.house&&o?this.remove(n.house):(n.wipe&&(this.s.strokes.push(n.wipe),r.drawn=JSON.stringify(this.s.strokes)),this.commit(n.base),r.settle(),n.k==="shift"&&this.sound.play("stone")),r.mark(null);break;case"prop":this.commit(n.base),r.settle();break;case"carry":{let a=n.beast;if(a.held=!1,!this.life.ok(a,a.x,a.z)){let l=this.free(a.x,a.z);a.x=l[0],a.z=l[1]}this.life.home(a,Jt(a.x),Jt(a.z)),a.y=dn(a.y,1),a.drop=.7,this.commit(n.base);break}}}cancel(){let t=this.act_,e=this.world;this.act_=null,t&&(e.ghost(null),e.mark(null),t.beast?.held&&(t.beast.held=!1),t.base&&(Object.assign(this.s,JSON.parse(t.base)),e.drawn=null,this.refresh()))}dab(t){let e=this.world.field,i=t.s.p,n=i.length;e.dab(t.s,i[n-4]??i[0],i[n-3]??i[1],i[n-2],i[n-1]),e.flowTex.needsUpdate=!0,this.shape=t.s.k!=="path",t.n++;let[r,o]=[i[n-2],i[n-1]],a=this.world.burst;this.sound.play(t.s.k==="river"?"water":t.s.k==="path"?"stone":t.s.cut?"water":"dig"),t.s.k==="land"?(this.world.sea.ripple(r,o,1),a.pop(di.PUFF,r,.5,o,5,t.s.cut?["#d8f6f6"]:["#f3dfb2","#e8cd96"],{size:.9,grow:.8,speed:2.2,up:2,g:3,life:.9,spread:2.4,a:.8})):t.s.k==="river"&&a.pop(di.DROP,r,.3,o,4,["#d9fbff"],{size:.2,speed:1.4,up:3,g:9,life:.6})}finish(t){let e=this.world,i=this.s;if(t.s.k!=="land"&&t.s.p.length<4){e.drawn=null,Object.assign(i,JSON.parse(t.base)),this.refresh(),this.ui.hint("쓱 끌어서 길게 그려 봐");return}t.s.k==="river"&&this.seaward(t.s),i.strokes.push(t.s),e.drawn=JSON.stringify(i.strokes),this.tend(),this.commit(t.base),e.settle(),this.life.sync(i)}seaward(t){let e=this.world.field,i=t.p;for(let n of[!0,!1]){let r=i.length,[o,a,l,c]=n?[i[r-2],i[r-1],i[r-4],i[r-3]]:[i[0],i[1],i[2],i[3]],h=Math.atan2(o-l,a-c),u=null;for(let d=-4;d<=4;d++){let g=h+d*.22;for(let x=.5;x<=6;x+=.5)if(e.goal(o+Ue(g)*x,a+Ne(g)*x)<-.25){si(o-l,a-c)>.1&&x+ds(d)*.4<(u?.c??9)&&(u={c:x+ds(d)*.4,x:o+Ue(g)*(x+1.2),z:a+Ne(g)*(x+1.2)});break}}if(!u||u.c<1.2)continue;let f=[Jt(u.x),Jt(u.z)];e.dab(t,o,a,...f),n?i.push(...f):i.unshift(...f),e.flowTex.needsUpdate=!0}}tend(){let t=this.world.field,e=this.s;t.shape(),e.plants=e.plants.filter(i=>t.goal(i.x,i.z)>.16&&t.paved(i.x,i.z)<.35);for(let i of e.props)if(t.goal(i.x,i.z)<.2){let n=this.free(i.x,i.z);i.x=Jt(n[0]),i.z=Jt(n[1])}for(let i of e.animals)if(!Ei[i.t].swim&&t.goal(i.x,i.z)<.2){let n=this.life.all.get("a"+i.id),r=this.free(i.x,i.z);n&&this.life.home(n,Jt(r[0]),Jt(r[1]))}}free(t,e){for(let i=0;i<60;i+=.5)for(let n=0;n<12;n++){let r=n*.5236+i,o=t+Ne(r)*i,a=e+Ue(r)*i;if(this.world.field.goal(o,a)>.4&&!this.world.houseAt(o,a,.7))return[o,a]}return[t,e]}sow(t,e){let i=this.world,n=this.s,r=i.field,o=this.pick.plant,a=o==="mix";if(t.last&&si(e.x-t.last.x,e.z-t.last.z)<(a?1.5:Si[o].r||["bush","hydrangea"].includes(o)?2:.9))return;if(t.last=e,n.plants.length>=tn.plants){this.ui.hint("나무와 꽃이 가득해");return}let l=Math.random,c=a?["cherry","oak","birch","bush","tulip","tulip","hydrangea","sunflower","tulip","apple","toadstool"]:[o];for(let h=0;h<(a?2:1);h++){let u=c[l()*c.length|0],f=t.n||a?.8:0,d=e.x+(l()-.5)*f*2,g=e.z+(l()-.5)*f*2,x=Si[u].r>.2&&u!=="rock";if(r.goal(d,g)<.3||r.paved(d,g)>.3||i.houseAt(d,g,x?1.1:.35))continue;let m=x?2:.55;n.plants.some(p=>si(p.x-d,p.z-g)<(x&&Si[p.t].r>.2?m:.5))||(n.plants.push({id:this.id(),t:u,x:Jt(d),z:Jt(g),s:Zn((.82+l()*.36)*100)/100,r:Zn(l()*628)/100,born:i.time}),this.sound.play("plant"),i.burst.pop(di.LEAF,d,r.goal(d,g)+.3,g,4,["#9ccc66","#ffd9e4"],{size:.22,speed:1.2,up:2.4}))}t.n=1,i.plant()}put(t,e){let i=this.s,n=this.world;if(i.props.length>=tn.props)return this.ui.hint("꾸미기가 가득해"),{k:"pan"};if(!n.dry(e.x,e.z))return this.ui.hint("땅 위에 놓아 줘"),{k:"pan"};if(n.houseAt(e.x,e.z,.3))return{k:"pan"};let r={id:this.id(),t:this.pick.prop,x:Jt(e.x),z:Jt(e.z),r:Js(n.want.yaw,fn/12)};return i.props.push(r),i.plants=i.plants.filter(o=>si(o.x-r.x,o.z-r.z)>(Qi[r.t].r||.4)+.3),n.sync(i),this.sound.play("knock"),n.burst.ring(r.x,n.floor(r.x,r.z),r.z,.5,["#fff2da"],10),{k:"shift",base:t,thing:r}}release(t,e){let i=this.s,n=this.pick.animal,r=Ei[n].swim;if(i.animals.length>=tn.animals)return this.ui.hint("동물 친구들이 가득해"),{k:"pan"};let o=this.world.field;if(this.world.houseAt(e.x,e.z,.4)||!r&&o.goal(e.x,e.z)<.3)return this.ui.hint("땅 위에 내려놓아 줘"),{k:"pan"};let a={id:this.id(),t:n,v:Math.random()*3|0,x:Jt(e.x),z:Jt(e.z)};i.animals.push(a),this.life.sync(i),this.sound.play("pop");let l=this.life.all.get("a"+a.id);return l.held=!0,l.y=this.world.floor(a.x,a.z)+2.6,{k:"carry",base:t,beast:l}}rub(t,e){let i=this.s,n=this.world,r=1.15,o=h=>si(h.x-e.x,h.z-e.z)>r,a=i.plants.length+i.props.length+i.animals.length+i.fences.length;i.plants=i.plants.filter(o),i.props=i.props.filter(o),i.animals=i.animals.filter(h=>{let u=this.life.all.get("a"+h.id);return o(u||h)}),i.fences=i.fences.filter(h=>{for(let u=0;u<h.p.length;u+=2)if(si(h.p[u]-e.x,h.p[u+1]-e.z)<r)return!1;return!0}),i.plants.length+i.props.length+i.animals.length+i.fences.length!==a&&(this.sound.play("erase"),n.sync(i),this.life.sync(i),n.burst.pop(di.PUFF,e.x,e.y+.4,e.z,6,["#fff"],{size:.8,grow:1,speed:1.3,up:1,g:0,a:.7}));let l=xt(Zn((e.x+48)/.375),0,256),c=xt(Zn((e.z+48)/.375),0,256);if(n.field.paved(e.x,e.z)>.2||n.field.river[c*257+l]<.4){let h=Jt(e.x),u=Jt(e.z);t.wipe||(t.wipe={k:"wipe",w:2.8,p:[h,u]},n.field.dab(t.wipe,h,u,h,u),this.sound.play("erase"),this.shape=!0)}if(t.wipe){let h=t.wipe.p,u=Jt(e.x),f=Jt(e.z);si(u-h.at(-2),f-h.at(-1))>.7&&(n.field.dab(t.wipe,h.at(-2),h.at(-1),u,f),h.push(u,f),n.field.flowTex.needsUpdate=!0,this.shape=!0,this.sound.play("erase"))}n.mark({x:e.x,z:e.z,w:2.6,d:2.6,round:!0,y:n.floor(e.x,e.z)})}facing(){return Js(this.world.want.yaw,fn/12)}stretch(t,e){let i=this.flat(e.x,e.y,t.y);if(!i)return;let n=this.facing(),r=Ne(n),o=Ue(n),a=i.x-t.a.x,l=i.z-t.a.z,c=a*r-l*o,h=a*o+l*r,u=xt(Js(ds(c),.5),4,9),f=xt(Js(ds(h),.5),4,8),d=Math.sign(c||1)*u/2,g=Math.sign(h||1)*f/2,x={x:Jt(t.a.x+d*r+g*o),z:Jt(t.a.z-d*o+g*r),w:u,d:f,r:n};(!t.plan||t.plan.w!==u||t.plan.d!==f)&&this.sound.play("knock"),t.plan=x,this.world.ghost({id:7,style:this.pick.house,f:1,hue:0,...x},this.crowded({id:-1,style:this.pick.house,...x}))}crowded(t){let e=this.world;if(!e.field.inside(t.x,t.z))return!0;let n=[],r=Ne(t.r),o=Ue(t.r);for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let c=a/4*t.w,h=l/4*t.d;n.push([t.x+c*r+h*o,t.z-c*o+h*r])}for(let a of e.houses.values()){if(a.h.id===t.id)continue;let{h:l,info:c}=a;for(let[h,u]of n){let f=Ne(l.r),d=Ue(l.r),g=h-l.x,x=u-l.z;if(ds(g*f-x*d)<c.w/2+.45&&ds(g*d+x*f)<c.d/2+.45)return!0}}return!1}sidestep(t){let e=t.x,i=t.z;for(let n=.5;n<=7;n+=.5)for(let r=0,o=8+n*4|0;r<o;r++){let a=r/o*fn*2;if(t.x=Jt(e+Ne(a)*n),t.z=Jt(i+Ue(a)*n),!this.crowded(t)&&this.world.field.goal(t.x,t.z)>(n<4?-.2:-9))return}t.x=e,t.z=i}dryUnder(t){let e=this.world.field,i=dn(t.w,t.d)/2+.6,n=!1;for(let r=0;r<12;r++)e.goal(t.x+Ne(r*.5236)*i,t.z+Ue(r*.5236)*i)<.45&&(n=!0);return n&&(this.s.strokes.push({k:"land",w:Jt(i+2.1),p:[Jt(t.x),Jt(t.z)]}),this.world.sea.ripple(t.x,t.z,1),this.sound.play("dig")),n}clearFor(t){let e=this.s,i=dn(t.w,t.d)/2,n=Ne(t.r),r=Ue(t.r),o=(a,l)=>{let c=a.x-t.x,h=a.z-t.z;return ds(c*n-h*r)<t.w/2+l&&ds(c*r+h*n)<t.d/2+l};e.plants=e.plants.filter(a=>!o(a,Si[a.t].r>.2?1.1:.5));for(let a of[...e.props,...e.animals])if(o(a,.6)){let l=a.x-t.x||.1,c=a.z-t.z||1,h=si(l,c);a.x=Jt(t.x+l/h*(i*1.42+1)),a.z=Jt(t.z+c/h*(i*1.42+1));let u=this.life.all.get("a"+a.id);u&&this.life.home(u,a.x,a.z)}for(let a of this.life.all.values())if(a.type==="pal"&&o(a,.4)){let l=si(a.x-t.x,a.z-t.z)||1;this.life.home(a,Jt(t.x+(a.x-t.x)/l*(i*1.42+1)),Jt(t.z+(a.z-t.z)/l*(i*1.42+1)))}}build(t,e){let i=this.s,n={id:this.id(),style:this.pick.house,x:Jt(e.x),z:Jt(e.z),r:e.r,w:e.w,d:e.d,f:1,hue:i.houses.filter(o=>o.style===this.pick.house).length%4},r=()=>{Object.assign(i,JSON.parse(t.base))};if(this.crowded(n)&&this.sidestep(n),this.crowded(n)){r(),this.ui.hint("여기는 조금 좁아. 옆에 지어 볼까?"),this.sound.play("no");return}if(i.houses.length>=tn.houses){r(),this.ui.hint("집이 가득한 마을이 됐어!");return}i.gift>0&&(i.gift--,n.gift=!0),this.dryUnder(n),i.houses.push(n),this.clearFor(n),this.commit(t.base)&&this.select(n.id)}change(t){let e=this.house(this.sel);if(!e)return;let i=this.snap();t(e),e.f=xt(e.f,1,3),this.commit(i)&&this.sound.play("knock"),this.ui.edit(this.house(this.sel))}knob(t){let e=this.grip,i=this.house(this.sel),n=this.world;if(!i)return;let r=t.clientX-e.x,o=t.clientY-e.y;if(!e.moved&&si(r,o)<5)return;e.moved=!0;let a=JSON.stringify(i),l=n.h/(2*Math.tan(n.camera.fov*fn/360)*n.view.dist),c=n.view.yaw;if(e.k==="up")i.f=xt(e.h.f+Zn(-o/(l*Te*Ne(n.view.pitch)*.8)),1,3);else if(e.k==="turn"){let h=n.screen(i.x,1,i.z),u=this.ui.root.getBoundingClientRect(),f=Math.atan2(e.y-u.top-h.y,e.x-u.left-h.x),d=Math.atan2(t.clientY-u.top-h.y,t.clientX-u.left-h.x);i.r=Js(e.h.r-Math.atan2(Ue(d-f),Ne(d-f)),fn/24)}else{let h=i.r+(e.k==="d"?fn/2:0),u=Ne(h),f=-Ue(h),d=u*Ne(c)-f*Ue(c),g=(u*Ue(c)+f*Ne(c))*Ue(n.view.pitch),x=e.k==="d"?-1:1,m=(r*d+o*g)/(l*dn(.12,d*d+g*g))*x,p=e.k==="w"?"w":"d";i[p]=xt(Js(e.h[p]+m*2,.5),4,p==="w"?9:8)}if(JSON.stringify(i)!==a){if(e.k!=="up"&&this.crowded(i)){Object.assign(i,JSON.parse(a));return}this.sound.play("knock");let h=n.houses.get(i.id);e.k==="turn"?(n.pads(),n.plant()):(n.house(i,"change"),n.houses.get(i.id).chosen=!0,n.pads())}}select(t,e){for(let n of this.world.houses.values())n.chosen=n.h.id===t;let i=this.sel;this.sel=t,t?(this.ui.edit(this.house(t)),i!==t&&(this.sound.play("select"),this.world.h<560&&(this.world.want.dist=Zs(this.world.want.dist,32)),this.frameUp(t)),this.ui.hint(i?"":"노란 손잡이를 위로 끌면 층이 쑥 올라가",3600)):(i||!e)&&this.ui.tray(this.tool),t&&this.world.plate.visible&&this.world.mark(null)}frameUp(t){let e=this.world,i=e.houses.get(t),n=e.want,r=e.view,o={...r};if(!i)return;Object.assign(r,{x:n.x,z:n.z,yaw:n.yaw,pitch:n.pitch,dist:n.dist}),e.place();let a=e.screen(i.h.x,i.y+i.info.top/2,i.h.z),l=e.h-this.ui.bottom.offsetHeight-40,c=i.info.top*.5*e.h/(2*Math.tan(e.camera.fov*fn/360)*n.dist)+50,h=xt(a.y,Zs(110+c,l*.5),dn(l-c,l*.5)),u=xt(a.x,Zs(170,e.w*.3),e.w-Zs(220,e.w*.3));Object.assign(r,o),e.place(),this.pan(u-a.x,h-a.y)}remove(t){let e=this.snap(),i=this.house(t);if(i){if(i.mine){this.ui.toast("꼬꼬네 집은 섬의 첫 집이라 남겨 둘게","house:kkokko");return}this.s.houses=this.s.houses.filter(n=>n.id!==t);for(let n of this.s.pals)n.h===t&&(n.h=null);this.sound.play("erase"),this.select(null),this.commit(e)}}built(t){this.sound.play("done"),this.world.burst.pop(di.STAR,t.h.x,t.y+t.info.top*.8,t.h.z,12,["#ffd45c","#ffe9a6","#ff9db4"],{size:.42,speed:2.6,up:3.4,g:3.2,life:1.5}),!(t.h.mine||this.s.pals.some(e=>e.h===t.h.id))&&this.later.push([1.1,()=>{let e=this.house(t.h.id);if(!e||this.s.pals.some(l=>l.h===e.id))return;let i=Jt(e.x+Ue(e.r)*(t.info.d/2+1.5)),n=Jt(e.z+Ne(e.r)*(t.info.d/2+1.5)),r=this.s.pals.find(l=>l.h==null),o=!!r;if(!r){let l=new Set(this.s.pals.map(h=>h.n)),c=Pi.findIndex((h,u)=>!l.has(u));if(c<0)return;r={n:c,h:e.id,x:i,z:n},this.s.pals.push(r)}r.h=e.id,this.life.sync(this.s);let a=this.life.all.get("p"+r.n);this.life.home(a,i,n),a.drop=.8,a.yaw=e.r,a.wave=2.6,a.wait=3,this.sound.play("join"),this.world.burst.pop(di.HEART,i,2,n,8,["#ff8fab","#ffc2cf"],{up:2.4,g:0}),this.face(r.n,l=>this.ui.toast(o?a.name+"가 새 집으로 이사했어!":a.name+"가 섬으로 이사 왔어!",l)),this.save()}])}face(t,e){this.thumbs.want("pal:"+t,e)}greet(t){let e=this.world;if(this.life.pet(t,this.player?.on?this.player.p:e.camera.position),t.type==="pal"){this.sound.play("hello");let i=Et.uNight.value>.6,n=Math.random()<.5?pp[i?5:this.s.season+1]:pp[0];this.ui.say(t.name,n[Math.random()*n.length|0],()=>[t.x,t.y+2.05*t.scale/1.18,t.z])}else{let i=Ei[t.type];this.sound.play(i.sound),this.ui.say("",i.say[Math.random()*i.say.length|0],()=>[t.x,t.y+1.25*t.scale,t.z])}}jiggle(t){let e=this.world.things.get(t.id);e.t=.72,this.sound.play("pop"),t.t==="mailbox"&&this.letter(t)}letter(t){this.sound.play("gift");let e=this.s.seen.mail=((this.s.seen.mail||0)+1)%mp.length;this.ui.say("편지가 왔어",mp[e],()=>[t.x,this.world.floor(t.x,t.z)+1.7,t.z]),this.save()}walk(t){let e=this.world;this.cancel(),this.select(null,!0),this.sound.wake(),this.player||(this.player=new xc(e,{models:this.host.models,rig:this.host.rig,look:this.host.look,dog:this.host.dog,sound:a=>this.sound.play(a),hint:a=>{this.ui.hintBox.parentNode===this.ui.bottom&&this.ui.root.insertBefore(this.ui.hintBox,this.ui.fade),this.ui.hintBox.style.cssText="position:absolute;left:50%;top:90px;transform:translateX(-50%)",this.ui.hint(a)}}));let i=this.house(t)||this.s.houses.find(a=>a.mine)||this.s.houses[0],n=e.want.x,r=e.want.z,o=e.want.yaw;if(i&&(t||!e.dry(n,r)||e.houseAt(n,r,.8)||!0)){let a=e.houses.get(i.id).info.d/2+2.7;n=i.x+Ue(i.r)*a,r=i.z+Ne(i.r)*a,o=i.r}e.dry(n,r)||([n,r]=this.free(n,r)),this.ui.mode(!0,!1),this.player.show(e.scene,n,r,o),this.player.cam.pitch=.3,this.sound.play("pop"),this.s.seen.walk||(this.s.seen.walk=1,this.save()),this.ui.canvas.focus({preventScroll:!0})}stopWalk(){let t=this.player,e=this.world;Object.assign(e.want,{x:t.p.x,z:t.p.z,yaw:t.cam.yaw,pitch:.62,dist:40}),Object.assign(e.view,{x:t.p.x,z:t.p.z,yaw:t.cam.yaw,pitch:.4,dist:18}),e.want.yaw=Js(e.want.yaw,fn/4)+.1,t.hide(),t.keys.clear(),this.ui.hintBox.style.cssText="",this.ui.bottom.prepend(this.ui.hintBox),this.ui.hint(""),this.ui.mode(!1),this.ui.offer(""),this.setTool("look",!0)}async veil(t){if(!this.veiled){this.veiled=!0,this.ui.fade.classList.add("on"),await new Promise(e=>setTimeout(e,340));try{t()}finally{await new Promise(i=>setTimeout(i,120)),this.ui.fade.classList.remove("on"),this.veiled=!1;let e=this.late;this.late=!1,e&&this.room&&this.leaveRoom()}}}enter(t){this.sound.play("door"),this.veil(()=>{let e=this.house(t);if(!e)return;this.player?.on||this.walk(t);let i=this.player,n=this.s.pals.find(o=>o.h===t),r=this.room=new yc(e,n&&Pi[n.n],Et.uNight.value);r.pal=n,i.hide(),i.room=r,i.show(r.scene,r.door.x,r.door.z-.35,fn),Object.assign(i.cam,{pitch:.46,yaw:.3,x:0,z:0}),this.indoors=!0,this.ui.mode(!0,!0),this.ui.offer("")})}leaveRoom(){if(this.veiled){this.late=!0;return}this.sound.play("door"),this.veil(()=>{let t=this.room,e=t.h.id;this.player.hide(),this.player.room=null,this.room=null,t.dispose(),this.walk(e)})}offers(){let t=this.player.p,e=this.world,i=[],n=(a,l,c)=>i.push([a,l,c]),r=(a,l)=>si(a-t.x,l-t.z);if(this.player.seat){this.offer=["일어나기",()=>{this.player.seat=null}],this.ui.offer("일어나기");return}if(this.room){let a=this.room;r(a.door.x,a.door.z)<.95&&n(0,"밖으로 나가기",()=>this.leaveRoom()),r(a.catAt.x,a.catAt.z)<1.35&&n(.5,"고양이 쓰다듬기",()=>{a.catJoy=2.5,this.sound.play("purr"),this.ui.say("","골골골…",()=>[a.catAt.x,1.05,a.catAt.z])}),a.hostAt&&r(a.hostAt.x,a.hostAt.z)<1.7&&n(.8,Pi[a.pal.n][0]+"와 인사하기".replace("와",this.tail(Pi[a.pal.n][0])),()=>{a.hostWave=2.4,this.sound.play("hello"),this.ui.say(Pi[a.pal.n][0],["어서 와! 편히 놀다 가.","벽난로 앞이 제일 따뜻해.","이 책 재미있어. 같이 읽을래?","차 한잔 마실래?"][Math.random()*4|0],()=>[a.hostAt.x,1.95,a.hostAt.z])});for(let l of a.spots){let c=r(l.x,l.z);l.kind==="seat"&&c<1&&n(c+.3,"앉기",()=>{this.player.seat={x:l.x,z:l.z,y:l.y-.3,yaw:l.yaw}}),l.kind==="rest"&&c<1.75&&n(c+.6,"침대에 올라가기",()=>{this.player.seat={x:l.x,z:l.z,y:l.y,yaw:0},this.sound.play("jump")})}}else{for(let{h:l,info:c}of e.houses.values()){let h=r(l.x+Ue(l.r)*(c.d/2+.5),l.z+Ne(l.r)*(c.d/2+.5));h<1.9&&n(h,"들어가기",()=>this.enter(l.id))}let a=this.life.near(t.x,t.z,2);a&&n(r(a.x,a.z)*.8,a.type==="pal"?a.name+this.tail(a.name)+" 인사하기":a.name+" 쓰다듬기",()=>this.greet(a)),this.player.dog&&r(this.player.d.x,this.player.d.z)<1.35&&this.player.p.walk<.1&&n(1.5,(this.player.dogName||"강아지")+" 쓰다듬기",()=>{this.player.d.love=2.4,this.sound.play("bark");let l=this.player.d;e.burst.pop(di.HEART,l.x,l.y+1,l.z,6,["#ff6f8f","#ffc2cf"],{up:1.6,g:-.3,life:1.5})});for(let l of e.things.values()){let c=r(l.p.x,l.p.z);l.p.t==="bench"&&c<1.7&&n(c,"앉기",()=>{this.player.seat={x:l.p.x+Ue(l.p.r)*.02,z:l.p.z+Ne(l.p.r)*.02,y:.12,yaw:l.p.r}}),l.p.t==="mailbox"&&c<1.6&&n(c,"편지 보기",()=>this.letter(l.p)),l.p.t==="fire"&&c<2.2&&n(c+.4,"불 쬐기",()=>{this.player.p.yaw=Math.atan2(l.p.x-t.x,l.p.z-t.z),this.player.cheer=2.4,this.sound.play("knock"),e.burst.pop(di.STAR,l.p.x,l.y+1,l.p.z,10,["#ffb347","#ffdf80"],{size:.16,up:3,g:-.4,speed:.8})})}}i.sort((a,l)=>a[0]-l[0]);let o=i[0];this.offer=o&&[o[1],o[2]],this.ui.offer(o?.[1]||"")}tail(t){let e=t.charCodeAt(t.length-1)-44032;return e>=0&&e%28?"과":"와"}act(){this.offer?.[1]()}poke(t){let e=this.world.ray(t.x,t.y),i=!this.room&&this.life.pick(e);i&&si(i.c.x-this.player.p.x,i.c.z-this.player.p.z)<5&&this.greet(i.c)}photo(){this.sound.play("photo");let t=this.ui,e=document.createElement("div");e.className="isl-flash",this.render(0),this.ui.canvas.toBlob(i=>{if(!i)return;let n=URL.createObjectURL(i),r=new Date;t.sheet(n,`꼬꼬섬-${r.getFullYear()}${String(r.getMonth()+1).padStart(2,"0")}${String(r.getDate()).padStart(2,"0")}.png`),setTimeout(()=>URL.revokeObjectURL(n),3e5)}),t.root.append(e),setTimeout(()=>e.remove(),600)}leave(t){this.room&&(this.leaveRoom(),!t)||this.player?.on&&!this.room&&(this.stopWalk(),!t)||(this.flush(),this.close(),this.host.closed(t))}onKey(t){if(!this.open||t.target.closest?.("input,textarea")||!this.ui.root.contains(document.activeElement)&&document.activeElement!==document.body)return;let e=this.ui.root.querySelector(".isl-photo");if(t.key==="Escape"){t.preventDefault(),e?e.remove():this.sel?this.select(null):this.player?.on&&this.leave();return}if(e)return;if((t.ctrlKey||t.metaKey)&&!this.player?.on){t.code==="KeyZ"?(t.preventDefault(),t.shiftKey?this.redo():this.undo()):t.code==="KeyY"&&(t.preventDefault(),this.redo());return}if(t.ctrlKey||t.metaKey||t.altKey)return;let i=document.activeElement?.tagName==="BUTTON";if(this.player?.on){["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),t.code==="Space"&&!t.repeat&&!(i&&document.activeElement!==this.ui.doBtn&&document.activeElement!==this.ui.canvas&&!1)?this.player.jump():(t.code==="KeyE"||t.code==="Enter"&&!i)&&!t.repeat?this.act():this.player.keys.add(t.code);return}let n="1234567890".indexOf(t.key);if(n>=0){this.setTool(_c[n][0]);return}let r={KeyW:[0,60],ArrowUp:[0,60],KeyS:[0,-60],ArrowDown:[0,-60],KeyA:[60,0],ArrowLeft:[60,0],KeyD:[-60,0],ArrowRight:[-60,0]}[t.code];r&&!(i&&t.code.startsWith("Arrow"))?(t.preventDefault(),this.pan(...r)):t.code==="KeyQ"?this.spin(.4):t.code==="KeyE"?this.spin(-.4):t.key==="+"||t.key==="="?this.zoom(.85):t.key==="-"?this.zoom(1.18):t.code==="Delete"&&this.sel&&this.remove(this.sel)}frame(t){this.raf=requestAnimationFrame(this.loop);let e=(t-this.last)/1e3;this.last=t,!document.hidden&&(this.pace(e),this.update(xt(e,.001,.05)),this.render(xt(e,.001,.05)))}pace(t){let e=this.world,i=e.scale||1;if(this.crawl=t>.12?(this.crawl||0)+1:0,this.crawl===6&&!e.calm){this.falter(),e.calm=!0,this.lighten(.5);return}t>.5||(this.slow=St(this.slow??.016,Zs(t,.06),.05),this.age=(this.age||0)+1,!(this.age<90)&&(this.slow>.036&&i>.5?(this.falter(),this.lighten(dn(.5,i*.85))):this.slow<.02&&i<1&&this.age>330&&(this.tries||0)<2&&(this.lighten(Zs(1,i/.85)),this.raised=!0)))}falter(){this.raised&&this.age<600&&(this.tries=(this.tries||0)+1),this.raised=!1}lighten(t){let e=this.world,i=t<.75,n=e.grass.geometry;this.blades??=n.instanceCount,e.scale=t,this.age=30,t>.5&&(e.calm=!1),e.lens.tier=i?0:this.tier,e.lens.main.samples=this.tier&&!e.calm?4:0,n.instanceCount=i?Zs(this.blades,24e3):this.blades,this.fit()}update(t){let e=this.world,i=this.act_;if(i?.k==="hill"&&(i.t-=t,i.t<=0&&e.field.inside(i.x,i.z)&&i.s.p.length<160&&(i.t=.1,i.s.p.push(Jt(i.x),Jt(i.z)),e.field.dab(i.s,i.x,i.z,i.x,i.z),this.shape=!0,this.sound.play("dig"),e.field.goal(i.x,i.z)<.1&&!this.seaHint&&(this.seaHint=!0,this.ui.hint("언덕은 땅 위에서 솟아나")))),i?.k==="house"&&i.plan&&e.shadow&&(e.shadow.mesh.uniforms.uBuild.value=.5+.03*Ue(e.time*5)),this.shape&&(this.shape=!1,e.field.shape(),e.plant()),this.later=this.later.filter(n=>(n[0]-=t,n[0]>0?!0:(n[1](),!1))),this.life.night=this.sound.night=Et.uNight.value,this.sound.tick(t),this.knock=(this.knock||0)-t,this.knock<0){for(let n of e.houses.values())if(n.t<.93&&n.t>.05){this.knock=.085+Math.random()*.05,this.sound.play("knock");break}}this.room?(e.time+=t,this.room.tick(t),this.player.tick(t,e.time),e.lensTo(34,this.indoors?0:t),this.indoors=!1,this.offers()):(e.tick(t),this.life.tick(t,e.time),this.player?.on?(this.player.tick(t,e.time),e.lensTo(40,t),this.offers()):(e.lensTo(30,t),e.aim(t),this.handles(),this.cursor())),(this.ui.wait.hidden||this.host.debug)&&this.thumbs.tick(),this.ui.follow(e)}cursor(){let t=this.tool,e=this.hover,i=this.world;if(this.act_||this.sel||!e||["look","house"].includes(t)){!this.act_&&i.plate.visible&&i.mark(null);return}let n=this.ground(e.x,e.y);if(!n){i.mark(null);return}let r={land:7,hill:9,river:2.6,path:2,plant:1.6,prop:1.6,animal:1.4,erase:2.6}[t];i.mark({x:n.x,z:n.z,w:r,d:r,round:!0,y:dn(0,n.y)})}handles(){let t=this.sel&&this.house(this.sel),e=this.ui.knobs,i=t&&this.world.houses.get(t.id),n=i&&!(this.act_?.k==="move"&&this.act_.lifted);for(let g in e)e[g].hidden===!!n&&(e[g].hidden=!n);if(!n)return;let r=Ne(t.r),o=Ue(t.r),a=(g,x,m)=>this.world.screen(t.x+g*r+m*o,i.y+x,t.z-g*o+m*r),l=i.info.w/2+.9,c=i.info.d/2+1.3,h=this.world.view.yaw-t.r,u=Ne(h)>=0?1:-1,f=Ne(h)>=0?1:-1,d=(g,x)=>{g.style.transform=`translate(${Zn(xt(x.x,34,this.world.w-34))}px,${Zn(xt(x.y,96,this.world.h-this.ui.bottom.offsetHeight-42))}px)`};d(e.up,a(0,i.info.top+.9,0)),d(e.w,a(l*u,.8,0)),d(e.d,a(0,.5,c*f)),d(e.turn,a(-l*u,.4,c*f)),e.w.firstChild.style.rotate=e.d.firstChild.style.rotate=""}render(t){let e=this.world;if(this.room)e.drawRoom(this.room);else{let i=e.camera.position,n=this.player?.on;for(let r of this.life.all.values())r.model.root.visible=!n||(r.model.root.position.x-i.x)**2+(r.model.root.position.y+.5-i.y)**2+(r.model.root.position.z-i.z)**2>4;e.draw(t,n?26:void 0)}}close(){this.open=!1,cancelAnimationFrame(this.raf),this.sound.pause(!0),this.ui.root.remove(),removeEventListener("keydown",this.key),removeEventListener("keyup",this.keyUp),removeEventListener("blur",this.blur),removeEventListener("resize",this.fit),document.removeEventListener("visibilitychange",this.vis),this.ro?.disconnect(),this.room?.dispose(),this.player?.me.dispose(),this.player?.dog?.dispose(),this.thumbs.dispose?.(),this.world?.dispose(),this.renderer?.forceContextLoss()}},gp=s=>Math.floor(s*2);window.KkokkoIsland={fresh:Sc,async open(s,t=document.body){let e=new _u(s);try{await e.start(t)}catch(i){throw e.ui.root.remove(),i}return e}};})();
