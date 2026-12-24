(()=>{var s0=Object.defineProperty;var r0=(i,e)=>{for(var t in e)s0(i,t,{get:e[t],enumerable:!0})};var Hp=0,Hu=1,Gp=2;var pr=1,Vp=2,da=3,jn=0,un=1,en=2,os=0,fa=1,mr=2,Gu=3,Vu=4,wc=5;var gr=100,Wp=101,qp=102,Xp=103,jp=104,Kp=200,Ec=201,Yp=202,Jp=203,Wu=204,Co=205,Zp=206,$p=207,Qp=208,em=209,tm=210,nm=211,im=212,sm=213,rm=214,Kl=0,Yl=1,Jl=2,jr=3,Zl=4,$l=5,Ql=6,ec=7,Tc=0,am=1,om=2,zi=0,Po=1,Io=2,Lo=3,br=4,Do=5,No=6,Fo=7,Tu="attached",lm="detached",qu=300,ls=301,Fs=302,Uo=303,Oo=304,hi=1e3,oi=1001,Kr=1002,qt=1003,pa=1004;var ko=1005;var yn=1006,Ac=1007;var Hi=1008;var Kn=1009,Xu=1010,ju=1011,ma=1012,Rc=1013,Ei=1014,Ln=1015,Mn=1016,Cc=1017,Pc=1018,xr=1020,Ku=35902,Yu=35899,Ju=1021,Zu=1022,fi=1023,Fi=1026,Gi=1027,Ic=1028,Lc=1029,Us=1030,Dc=1031;var Nc=1033,Bo=33776,zo=33777,Ho=33778,Go=33779,Fc=35840,Uc=35841,Oc=35842,kc=35843,Bc=36196,zc=37492,Hc=37496,Gc=37488,Vc=37489,Vo=37490,Wc=37491,qc=37808,Xc=37809,jc=37810,Kc=37811,Yc=37812,Jc=37813,Zc=37814,$c=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,sh=37821,rh=36492,ah=36494,oh=36495,lh=36283,ch=36284,Wo=36285,hh=36286;var er=2300,tr=2301,Xl=2302,Au=2303,Ru=2400,Cu=2401,Pu=2402,cm=2500;var $u=0,qo=1,ga=2,hm=3200;var Xo=0,um=1,cs="",Nt="srgb",On="srgb-linear",Qa="linear",It="srgb";var jl=7680;var dm=519,fm=512,pm=513,mm=514,Qu=515,gm=516,bm=517,ed=518,td=519,nd=35044,id=35048;var sd="300 es",li=2e3,Yr=2001;function a0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=Jr("canvas");return i.style.display="block",i}var Xf={},Zr=null;function eo(...i){let e="THREE."+i.shift();Zr?Zr("log",e,...i):console.log(e,...i)}function _m(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=_m(i);let e="THREE."+i.shift();if(Zr)Zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=_m(i);let e="THREE."+i.shift();if(Zr)Zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in Xf||(Xf[e]=!0,Be(...i))}function ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vm={[Kl]:Kl,[Jl]:Ql,[Zl]:Zl,[jr]:$l,[Yl]:Yl,[Ql]:Jl,[ec]:ec,[$l]:jr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Ya=Math.PI/180,nr=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function c0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function h0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ja(i,e,t){return(1-t)*i+t*e}function u0(i,e,t,n){return Ja(i,e,1-Math.exp(-t*n))}function d0(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function m0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g0(i,e){return i+Math.random()*(e-i)}function b0(i){return i*(.5-Math.random())}function x0(i){i!==void 0&&(jf=i);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(i){return i*Ya}function y0(i){return i*nr}function v0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function M0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function S0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dh={DEG2RAD:Ya,RAD2DEG:nr,generateUUID:Ti,clamp:dt,euclideanModulo:rd,mapLinear:c0,inverseLerp:h0,lerp:Ja,damp:u0,pingpong:d0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:b0,seededRandom:x0,degToRad:_0,radToDeg:y0,isPowerOfTwo:v0,ceilPowerOfTwo:M0,floorPowerOfTwo:jo,setQuaternionFromProperEuler:S0,normalize:od,denormalize:ad},fd=class fd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;var ee=fd,bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*b;m<0&&(u=-u,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);g=Math.sin(g*x)/v,o=Math.sin(o*x)/v,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+b*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pd=class pd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;var P=pd,Zh=new P,Kf=new bn,md=class md{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],x=s[1],v=s[4],y=s[7],w=s[2],M=s[5],_=s[8];return r[0]=a*b+o*x+l*w,r[3]=a*m+o*v+l*M,r[6]=a*g+o*y+l*_,r[1]=c*b+h*x+d*w,r[4]=c*m+h*v+d*M,r[7]=c*g+h*y+d*_,r[2]=u*b+f*x+p*w,r[5]=u*m+f*v+p*M,r[8]=u*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};md.prototype.isMatrix3=!0;var tt=md,$h=new tt,Yf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Qa,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ut=w0();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Jr("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qh(s[a].image)):r.push(Qh(s[a]))}else r=Qh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var T0=0,eu=new P,on=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=yn,a=Hi,o=fi,l=Kn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ti(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=qu;on.DEFAULT_ANISOTROPY=1;var gd=class gd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,w=(g+1)/2,M=(h+u)/4,_=(d+b)/4,S=(p+m)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-b)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gd.prototype.isVector4=!0;var Rt=gd,nc=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sc=class Sc{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,b,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,b=c*d;t[0]=u+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,b=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ys.crossVectors(n,Jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ys.crossVectors(n,Jn)),ys.normalize(),pl.crossVectors(Jn,ys),s[0]=ys.x,s[4]=pl.x,s[8]=Jn.x,s[1]=ys.y,s[5]=pl.y,s[9]=Jn.y,s[2]=ys.z,s[6]=pl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],x=n[3],v=n[7],y=n[11],w=n[15],M=s[0],_=s[4],S=s[8],C=s[12],A=s[1],L=s[5],U=s[9],D=s[13],O=s[2],q=s[6],K=s[10],k=s[14],Q=s[3],j=s[7],ne=s[11],ce=s[15];return r[0]=a*M+o*A+l*O+c*Q,r[4]=a*_+o*L+l*q+c*j,r[8]=a*S+o*U+l*K+c*ne,r[12]=a*C+o*D+l*k+c*ce,r[1]=h*M+d*A+u*O+f*Q,r[5]=h*_+d*L+u*q+f*j,r[9]=h*S+d*U+u*K+f*ne,r[13]=h*C+d*D+u*k+f*ce,r[2]=p*M+b*A+m*O+g*Q,r[6]=p*_+b*L+m*q+g*j,r[10]=p*S+b*U+m*K+g*ne,r[14]=p*C+b*D+m*k+g*ce,r[3]=x*M+v*A+y*O+w*Q,r[7]=x*_+v*L+y*q+w*j,r[11]=x*S+v*U+y*K+w*ne,r[15]=x*C+v*D+y*k+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],x=l*f-c*u,v=o*f-c*d,y=o*u-l*d,w=a*f-c*h,M=a*u-l*h,_=a*d-o*h;return t*(b*x-m*v+g*y)-n*(p*x-m*w+g*M)+s*(p*v-b*w+g*_)-r*(p*y-b*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],x=t*o-n*a,v=t*l-s*a,y=t*c-r*a,w=n*l-s*o,M=n*c-r*o,_=s*c-r*l,S=h*b-d*p,C=h*m-u*p,A=h*g-f*p,L=d*m-u*b,U=d*g-f*b,D=u*g-f*m,O=x*D-v*U+y*L+w*A-M*C+_*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return e[0]=(o*D-l*U+c*L)*q,e[1]=(s*U-n*D-r*L)*q,e[2]=(b*_-m*M+g*w)*q,e[3]=(u*M-d*_-f*w)*q,e[4]=(l*A-a*D-c*C)*q,e[5]=(t*D-s*A+r*C)*q,e[6]=(m*y-p*_-g*v)*q,e[7]=(h*_-u*y+f*v)*q,e[8]=(a*U-o*A+c*S)*q,e[9]=(n*A-t*U-r*S)*q,e[10]=(p*M-b*y+g*x)*q,e[11]=(d*y-h*M-f*x)*q,e[12]=(o*C-a*L-l*S)*q,e[13]=(t*L-n*C+s*S)*q,e[14]=(b*v-p*w-m*x)*q,e[15]=(h*w-d*v+u*x)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,b=a*h,m=a*d,g=o*d,x=l*c,v=l*h,y=l*d,w=n.x,M=n.y,_=n.z;return s[0]=(1-(b+g))*w,s[1]=(f+y)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+g))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(p+v)*_,s[9]=(m-x)*_,s[10]=(1-(u+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=li,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===li)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Yr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Sc.prototype.isMatrix4=!0;var Ge=Sc,Dr=new P,vi=new Ge,A0=new P(0,0,0),R0=new P(1,1,1),ys=new P,pl=new P,Jn=new P,Zf=new Ge,$f=new bn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,Qf=new P,Nr=new bn,Xi=new Ge,ml=new P,ka=new P,P0=new P,I0=new bn,ep=new P(1,0,0),tp=new P(0,1,0),np=new P(0,0,1),ip={type:"added"},L0={type:"removed"},Fr={type:"childadded",child:null},tu={type:"childremoved",child:null},nu=!0,iu=!0,Jt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Gn,n=new bn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new tt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ml.copy(e):ml.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ka,ml,this.up):Xi.lookAt(ml,ka,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}};Jt.DEFAULT_UP=new P(0,1,0);var He=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=rd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ut.workingToColorSpace(In.copy(this),e),Math.round(dt(In.r*255,0,255))*65536+Math.round(dt(In.g*255,0,255))*256+Math.round(dt(In.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Nt){ut.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ys),Mi.s===0&&(Mi.h=Ys.h),Ys.s===0&&(Ys.h=Mi.h);let n=Ja(Mi.h,Ys.h,t),s=Ja(Mi.s,Ys.s,t),r=Ja(Mi.l,Ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new pe;pe.NAMES=Mm;var io=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new P,ji=new P,ru=new P,Ki=new P,Ur=new P,Or=new P,sp=new P,au=new P,ou=new P,lu=new P,cu=new Rt,hu=new Rt,uu=new Rt,so=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ji.subVectors(n,t),ru.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(ji),l=Si.dot(ru),c=ji.dot(ji),h=ji.dot(ru),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,n),uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(hu,r.y),a.addScaledVector(uu,r.z),a}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ji.subVectors(e,t),Si.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,n),Or.subVectors(r,n),au.subVectors(e,n);let l=Ur.dot(au),c=Or.dot(au);if(l<=0&&c<=0)return t.copy(n);ou.subVectors(e,s);let h=Ur.dot(ou),d=Or.dot(ou);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ur,a);lu.subVectors(e,r);let f=Ur.dot(lu),p=Or.dot(lu);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Or,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return sp.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(sp,o);let g=1/(m+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(Ur,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),bl.subVectors(this.max,Ba),kr.subVectors(e.a,Ba),Br.subVectors(e.b,Ba),zr.subVectors(e.c,Ba),!du(N0,kr,Br,zr,bl)))return!1;vs.subVectors(Br,kr),Ms.subVectors(zr,Br),Js.subVectors(kr,zr);let t=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-Js.z,Js.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,Js.z,0,-Js.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-Js.y,Js.x,0];return du(t,kr,Br,zr,bl)?(xl.crossVectors(vs,Ms),t=[xl.x,xl.y,xl.z],du(t,kr,Br,zr,bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new P,new P,new P,new P,new P,new P,new P,new P],wi=new P,gl=new vn,kr=new P,Br=new P,zr=new P,vs=new P,Ms=new P,Js=new P,Ba=new P,bl=new P,xl=new P,Zs=new P,N0=[1,0,0,0,1,0,0,0,1];function du(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new P,_l=new ee,F0=0,Ft=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var ea=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},U0=new vn,za=new P,fu=new P,Vn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(za,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(fu)),this.expandByPoint(za.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},O0=0,ai=new Ge,pu=new Jt,Hr=new P,Zn=new vn,Ha=new vn,Ii=new P,yl=new P,vl=new P,vt=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,Zn.min),vl.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(vl)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(yl.addVectors(Zn.min,Ha.min),vl.addVectors(Zn.max,Ha.max),Zn.expandByPoint(yl),Zn.expandByPoint(vl)):(Zn.expandByPoint(Ha.min),Zn.expandByPoint(Ha.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Ii.add(Hr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let h=new P,d=new P,u=new P,f=new ee,p=new ee,b=new ee,m=new P,g=new P;function x(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),b.sub(f);let U=1/(p.x*b.y-b.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(U),o[C].add(m),o[A].add(m),o[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let L=v[C],U=L.start,D=L.count;for(let O=U,q=Math.min(e.count,U+D);O<q;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new P,w=new P,M=new P,_=new P;function S(C){M.fromBufferAttribute(s,C),_.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);let U=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ft(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new P,ia=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.data.array)}},mu=new P,k0=new P,B0=new tt,$n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mu.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||B0.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},z0=0,kn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=fa,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Co,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jl,this.stencilZFail=jl,this.stencilZPass=jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new P,gu=new P,Ml=new P,Sl=new P,ir=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gu.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Sl.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=Sl.dot(this.direction),l=-Sl.dot(Ml),c=Sl.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(Ml,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,v=n.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),_,S,C,A,L,U,D,O,q,K,k,Q;if(y>=w&&y>=M?(C=l,U=d,q=p,Q=g,l>=0?(_=c,S=h,A=u,L=f,D=b,O=m,K=x,k=v):(_=h,S=c,A=f,L=u,D=m,O=b,K=v,k=x)):w>=M?(C=c,U=u,q=b,Q=x,c>=0?(_=h,S=l,A=f,L=d,D=m,O=p,K=v,k=g):(_=l,S=h,A=d,L=f,D=p,O=m,K=g,k=v)):(C=h,U=f,q=m,Q=v,h>=0?(_=l,S=c,A=d,L=u,D=p,O=b,K=g,k=x):(_=c,S=l,A=u,L=d,D=b,O=p,K=x,k=g)),C===0)return null;let j=_/C,ne=S/C,ce=1/C,Ce=A-j*U,nt=L-ne*U,J=D-j*q,Se=O-ne*q,Ie=K-j*Q,qe=k-ne*Q,we=Ie*Se-qe*J,Xe=Ce*qe-nt*Ie,Xt=J*nt-Se*Ce;if(s){if(we<0||Xe<0||Xt<0)return null}else if((we<0||Xe<0||Xt<0)&&(we>0||Xe>0||Xt>0))return null;let je=we+Xe+Xt;if(je===0)return null;let mt=ce*(we*U+Xe*q+Xt*Q);return(je>0?mt<0:mt>0)?null:this.at(mt/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ap=new Ge,$s=new ir,wl=new Vn,op=new P,El=new P,Tl=new P,Al=new P,lp=new P,cp=new P,hp=new P,Rl=new ee,Cl=new ee,Pl=new ee,bu=new Rt,Il=new Rt,up=new P,Ll=new P,Ue=class extends Jt{constructor(e=new vt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(bu.fromBufferAttribute(a[c],t),o?Il.addScaledVector(bu,d):Il.addScaledVector(bu.sub(n),d))}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(wl.containsPoint($s.origin)===!1&&($s.intersectSphere(wl,op)===null||$s.origin.distanceToSquared(op)>(e.far-e.near)**2))&&(ap.copy(r).invert(),$s.copy(e.ray).applyMatrix4(ap),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=v;y<w;y+=3){let M=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Dl(this,g,e,n,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=Dl(this,a,e,n,c,h,d,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=v;y<w;y+=3){let M=y,_=y+1,S=y+2;s=Dl(this,g,e,n,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=m,v=m+1,y=m+2;s=Dl(this,a,e,n,c,h,d,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function H0(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===jn,o),l===null)return null;Ll.copy(o),Ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:i}}function Dl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,El),i.getVertexAttribute("position",l,Tl),i.getVertexAttribute("position",c,Al);let h=H0(i,e,t,n,El,Tl,Al,up);if(h){let d=new P;so.getBarycoord(up,El,Tl,Al,d),s&&(i.getVertexAttribute("uv",o,Rl),i.getVertexAttribute("uv",l,Cl),i.getVertexAttribute("uv",c,Pl),h.uv=new ee().addScaledVector(Rl,d.x).addScaledVector(Cl,d.y).addScaledVector(Pl,d.z)),r&&(i.getVertexAttribute("uv1",o,Rl),i.getVertexAttribute("uv1",l,Cl),i.getVertexAttribute("uv1",c,Pl),h.uv1=new ee().addScaledVector(Rl,d.x).addScaledVector(Cl,d.y).addScaledVector(Pl,d.z)),a&&(i.getVertexAttribute("normal",o,lp),i.getVertexAttribute("normal",l,cp),i.getVertexAttribute("normal",c,hp),h.normal=new P().addScaledVector(lp,d.x).addScaledVector(cp,d.y).addScaledVector(hp,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};so.getNormal(El,Tl,Al,u.normal),h.face=u,h.barycoord=d}return h}var Ga=new Rt,dp=new Rt,fp=new Rt,pp=new Rt,Va=new Rt,Nl=new P,xu=new Vn,mp=new Ge,_u=new ir,Ts=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(mp.copy(s).invert(),_u.copy(e.ray).applyMatrix4(mp),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Va.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Va),n.x=Va.x,n.y=Va.y,n.z=Va.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dp.fromBufferAttribute(s.attributes.skinIndex,e),fp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ga.copy(t),t.set(0,0,0,0)):(Ga.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fp.getComponent(r);if(a!==0){let o=dp.getComponent(r);pp.copy(Ga).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pp,a)}}return t.isVector4&&(t.w=Ga.w),t.applyMatrix4(this.bindMatrixInverse)}},As=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sa=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,h=qt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gp=new Ge,G0=new Ge,sr=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:G0;gp.multiplyMatrices(o,t[r]),gp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sa(t,e,e,fi,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new As),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ui=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Ge,bp=new Ge,Fl=[],xp=new vn,V0=new Ge,Wa=new Ue,qa=new Vn,Wn=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),xp.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),qa.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),e.ray.intersectsSphere(qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),bp.multiplyMatrices(n,Gr),Wa.matrixWorld=bp,Wa.raycast(e,Fl);for(let a=0,o=Fl.length;a<o;a++){let l=Fl[a];l.instanceId=r,l.object=this,t.push(l)}Fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(s*this.count),s,this.count,Ic,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qs=new Vn,W0=new ee(.5,.5),Ul=new P,Rs=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],x=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-x).normalize(),s[1].setComponents(c+a,f+h,g+p,w+x).normalize(),s[2].setComponents(c+o,f+d,g+b,w+v).normalize(),s[3].setComponents(c-o,f-d,g-b,w-v).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,w-y).normalize(),t===li)s[5].setComponents(c+l,f+u,g+m,w+y).normalize();else if(t===Yr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=W0.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new Ge,sc=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ra=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new P,ac=new P,yp=new Ge,Xa=new ir,Ol=new Vn,yu=new P,vp=new P,rr=class extends Jt{constructor(e=new vt,t=new ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rc.fromBufferAttribute(t,s-1),ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rc.distanceTo(ac);e.setAttribute("lineDistance",new Ve(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;yp.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(yp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=h.getX(b),x=h.getX(b+1),v=kl(this,e,Xa,l,g,x,b);v&&t.push(v)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=kl(this,e,Xa,l,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=kl(this,e,Xa,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=kl(this,e,Xa,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(rc.fromBufferAttribute(o,s),ac.fromBufferAttribute(o,r),t.distanceSqToSegment(rc,ac,yu,vp)>n)return;yu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yu);if(!(c<e.near||c>e.far))return{distance:c,point:vp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new P,Sp=new P,ro=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new Ve(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ao=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Ge,Iu=new ir,Bl=new Vn,zl=new P,ar=class extends Jt{constructor(e=new vt,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;wp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(wp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,b=f;p<b;p++){let m=c.getX(p);zl.fromBufferAttribute(d,m),Ep(zl,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,b=f;p<b;p++)zl.fromBufferAttribute(d,p),Ep(zl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ep(i,e,t,n,s,r,a){let o=Iu.distanceSqToPoint(i);if(o<t){let l=new P;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oo=class extends on{constructor(e=[],t=ls,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qn=class extends on{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends on{constructor(e,t,n=Ei,s,r,a,o=qt,l=qt,c,h=Fi,d=1){if(h!==Fi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends Qi{constructor(e,t=Ei,n=ls,s,r,a=qt,o=qt,l,c=Fi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function p(b,m,g,x,v,y,w,M,_,S,C){let A=y/_,L=w/S,U=y/2,D=w/2,O=M/2,q=_+1,K=S+1,k=0,Q=0,j=new P;for(let ne=0;ne<K;ne++){let ce=ne*L-D;for(let Ce=0;Ce<q;Ce++){let nt=Ce*A-U;j[b]=nt*x,j[m]=ce*v,j[g]=O,c.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[g]=M>0?1:-1,h.push(j.x,j.y,j.z),d.push(Ce/_),d.push(1-ne/S),k+=1}}for(let ne=0;ne<S;ne++)for(let ce=0;ce<_;ce++){let Ce=u+ce+q*ne,nt=u+ce+q*(ne+1),J=u+(ce+1)+q*(ne+1),Se=u+(ce+1)+q*ne;l.push(Ce,nt,Se),l.push(nt,J,Se),Q+=6}o.addGroup(f,Q,C),f+=Q,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},or=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,b=s+1,m=new P,g=new P;for(let x=0;x<=p;x++){let v=0,y=0,w=0,M=0;if(x<=n){let C=x/n,A=C*Math.PI/2;y=-h-e*Math.cos(A),w=e*Math.sin(A),M=-e*Math.cos(A),v=C*d}else if(x<=n+r){let C=(x-n)/r;y=-h+C*t,w=e,M=0,v=d+C*u}else{let C=(x-n-r)/n,A=C*Math.PI/2;y=h+e*Math.sin(A),w=e*Math.cos(A),M=e*Math.sin(A),v=d+u+C*d}let _=Math.max(0,Math.min(1,v/f)),S=0;x===0?S=-.5/s:x===p&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,U=Math.sin(L),D=Math.cos(L);g.x=-w*D,g.y=y,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*D,M,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,_)}if(x>0){let C=(x-1)*b;for(let A=0;A<s;A++){let L=C+A,U=C+A+1,D=x*b+A,O=x*b+A+1;a.push(L,U,D),a.push(U,O,D)}}}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rt=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,b=[],m=n/2,g=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function x(){let y=new P,w=new P,M=0,_=(t-e)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){let D=U/s,O=D*l+o,q=Math.sin(O),K=Math.cos(O);w.x=L*q,w.y=-A*n+m,w.z=L*K,d.push(w.x,w.y,w.z),y.set(q,_,K).normalize(),u.push(y.x,y.y,y.z),f.push(D,1-A),C.push(p++)}b.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=b[C][S],L=b[C+1][S],U=b[C+1][S+1],D=b[C][S+1];(e>0||C!==0)&&(h.push(A,L,D),M+=3),(t>0||C!==r-1)&&(h.push(L,U,D),M+=3)}c.addGroup(g,M,0),g+=M}function v(y){let w=p,M=new ee,_=new P,S=0,C=y===!0?e:t,A=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let O=U/s*l+o,q=Math.cos(O),K=Math.sin(O);_.x=C*K,_.y=m*A,_.z=C*q,d.push(_.x,_.y,_.z),u.push(0,A,0),M.x=q*.5+.5,M.y=K*.5*A+.5,f.push(M.x,M.y),p++}for(let U=0;U<s;U++){let D=w+U,O=L+U;y===!0?h.push(O,O+1,D):h.push(O+1,O,D),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},di=class i extends rt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oc=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new P,y=new P,w=new P;for(let M=0;M<t.length;M+=3)f(t[M+0],v),f(t[M+1],y),f(t[M+2],w),l(v,y,w,x)}function l(x,v,y,w){let M=w+1,_=[];for(let S=0;S<=M;S++){_[S]=[];let C=x.clone().lerp(y,S/M),A=v.clone().lerp(y,S/M),L=M-S;for(let U=0;U<=L;U++)U===0&&S===M?_[S][U]=C:_[S][U]=C.clone().lerp(A,U/L)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let A=Math.floor(C/2);C%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(x){let v=new P;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let x=new P;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;a.push(y,1-w)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){let v=a[x+0],y=a[x+2],w=a[x+4],M=Math.max(v,y,w),_=Math.min(v,y,w);M>.9&&_<.1&&(v<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let x=new P,v=new P,y=new P,w=new P,M=new ee,_=new ee,S=new ee;for(let C=0,A=0;C<r.length;C+=9,A+=6){x.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(x).add(v).add(y).divideScalar(3);let L=m(w);b(M,A+0,x,L),b(_,A+2,v,L),b(S,A+4,y,L)}}function b(x,v,y,w){w<0&&x.x===1&&(a[v]=x.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Ge;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Tp=new P,Ap=new P,vu=new ld,Mu=new ld,Su=new ld,Ps=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ap.subVectors(s[0],s[1]).add(s[0]),c=Ap);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),vu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,b,m),Mu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,b,m),Su.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Mu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Su.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(vu.calc(l),Mu.calc(l),Su.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function q0(i,e){let t=1-i;return t*t*e}function X0(i,e){return 2*(1-i)*i*e}function j0(i,e){return i*i*e}function Za(i,e,t,n){return q0(i,e)+X0(i,t)+j0(i,n)}function K0(i,e){let t=1-i;return t*t*t*e}function Y0(i,e){let t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function Z0(i,e){return i*i*i*e}function $a(i,e,t,n,s){return K0(i,e)+Y0(i,t)+J0(i,n)+Z0(i,s)}var ho=class extends Qn{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($a(e,s.x,r.x,a.x,o.x),$a(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cc=class extends Qn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($a(e,s.x,r.x,a.x,o.x),$a(e,s.y,r.y,a.y,o.y),$a(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Qn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Qn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Qn{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Qn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y),Za(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Rp(o,l.x,c.x,h.x,d.x),Rp(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:Ps,CubicBezierCurve:ho,CubicBezierCurve3:cc,EllipseCurve:aa,LineCurve:uo,LineCurve3:hc,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),dc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lr=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fo(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ho(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ei=class extends lr{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lr().fromJSON(s))}return this}};function $0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ib(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return go(r,a,t,o,l,c,0),a}function Sm(i,e,t,n,s){let r;if(s===pb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cp(a/n|0,i[a],i[a+1],r);return r&&oa(r,r.next)&&(xo(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||Qt(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function go(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?eb(i,n,s,r):Q0(i)){e.push(l.i,i.i,c.i),xo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tb(cr(i),e),go(i,e,t,n,s,r,2)):a===2&&nb(i,e,t,n,s,r):go(cr(i),e,t,n,s,r,1);break}}}function Q0(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ja(s,o,r,l,a,c,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),b=Math.max(o,l,c),m=Math.max(h,d,u),g=Lu(f,p,e,t,n),x=Lu(b,m,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ja(o,h,l,d,c,u,v.x,v.y)&&Qt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ja(o,h,l,d,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ja(o,h,l,d,c,u,v.x,v.y)&&Qt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ja(o,h,l,d,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oa(n,s)&&Em(n,t,t.next,s)&&bo(n,s)&&bo(s,n)&&(e.push(n.i,t.i,s.i),xo(t),xo(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function nb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ub(a,o)){let l=Tm(a,o);a=cr(a,a.next),l=cr(l,l.next),go(a,e,t,n,s,r,0),go(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ib(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Sm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hb(c))}s.sort(sb);for(let r=0;r<s.length;r++)t=rb(s[r],t);return t}function sb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rb(i,e){let t=ab(i,e);if(!t)return e;let n=Tm(t,i);return cr(n,n.next),cr(t,t.next)}function ab(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(oa(i,t))return t;do{if(oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);bo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&ob(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function ob(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function lb(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cb(s)}function cb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ja(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&wm(i,e,t,n,s,r,a,o)}function ub(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!db(i,e)&&(bo(i,e)&&bo(e,i)&&fb(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||oa(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function Em(i,e,t,n){let s=Gl(Qt(i,e,t)),r=Gl(Qt(i,e,n)),a=Gl(Qt(t,n,i)),o=Gl(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&Hl(i,t,e)||r===0&&Hl(i,n,e)||a===0&&Hl(t,i,n)||o===0&&Hl(t,e,n))}function Hl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gl(i){return i>0?1:i<0?-1:0}function db(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Em(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function fb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tm(i,e){let t=Du(i.i,i.x,i.y),n=Du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cp(i,e,t,n){let s=Du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nu=class{static triangulate(e,t,n=2){return $0(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pp(e),Ip(n,e);let a=e.length;t.forEach(Pp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ip(n,t[l]);let o=Nu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Is=class i extends vt{constructor(e=new ei([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:mb,v,y=!1,w,M,_,S;if(g){v=g.getSpacedPoints(h),y=!0,u=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),M=new P,_=new P,S=new P}u||(m=0,f=0,p=0,b=0);let C=o.extractPoints(c),A=C.shape,L=C.holes;!Di.isClockWise(A)&&(A=A.reverse());for(let ie=0,de=L.length;ie<de;ie++){let le=L[ie];Di.isClockWise(le)&&(L[ie]=le.reverse())}function D(ie){let le=10000000000000001e-36,Pe=ie[0];for(let _e=1;_e<=ie.length;_e++){let st=_e%ie.length,ze=ie[st],xt=ze.x-Pe.x,Mt=ze.y-Pe.y,Pt=xt*xt+Mt*Mt,F=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Pe.x),Math.abs(Pe.y)),fn=le*F*F;if(Pt<=fn){ie.splice(st,1),_e--;continue}Pe=ze}}D(A),L.forEach(D);let O=L.length,q=A;for(let ie=0;ie<O;ie++){let de=L[ie];A=A.concat(de)}function K(ie,de,le){return de||Ye("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(de,le)}let k=A.length;function Q(ie,de,le){let Pe,_e,st,ze=ie.x-de.x,xt=ie.y-de.y,Mt=le.x-ie.x,Pt=le.y-ie.y,F=ze*ze+xt*xt,fn=ze*Pt-xt*Mt;if(Math.abs(fn)>Number.EPSILON){let _t=Math.sqrt(F),Ht=Math.sqrt(Mt*Mt+Pt*Pt),he=de.x-xt/_t,nn=de.y+ze/_t,Ke=le.x-Pt/Ht,Qe=le.y+Mt/Ht,R=((Ke-he)*Pt-(Qe-nn)*Mt)/(ze*Pt-xt*Mt);Pe=he+ze*R-ie.x,_e=nn+xt*R-ie.y;let E=Pe*Pe+_e*_e;if(E<=2)return new ee(Pe,_e);st=Math.sqrt(E/2)}else{let _t=!1;ze>Number.EPSILON?Mt>Number.EPSILON&&(_t=!0):ze<-Number.EPSILON?Mt<-Number.EPSILON&&(_t=!0):Math.sign(xt)===Math.sign(Pt)&&(_t=!0),_t?(Pe=-xt,_e=ze,st=Math.sqrt(F)):(Pe=ze,_e=xt,st=Math.sqrt(F/2))}return new ee(Pe/st,_e/st)}let j=[];for(let ie=0,de=q.length,le=de-1,Pe=ie+1;ie<de;ie++,le++,Pe++)le===de&&(le=0),Pe===de&&(Pe=0),j[ie]=Q(q[ie],q[le],q[Pe]);let ne=[],ce,Ce=j.concat();for(let ie=0,de=O;ie<de;ie++){let le=L[ie];ce=[];for(let Pe=0,_e=le.length,st=_e-1,ze=Pe+1;Pe<_e;Pe++,st++,ze++)st===_e&&(st=0),ze===_e&&(ze=0),ce[Pe]=Q(le[Pe],le[st],le[ze]);ne.push(ce),Ce=Ce.concat(ce)}let nt;if(m===0)nt=Di.triangulateShape(q,L);else{let ie=[],de=[];for(let le=0;le<m;le++){let Pe=le/m,_e=f*Math.cos(Pe*Math.PI/2),st=p*Math.sin(Pe*Math.PI/2)+b;for(let ze=0,xt=q.length;ze<xt;ze++){let Mt=K(q[ze],j[ze],st);Xe(Mt.x,Mt.y,-_e),Pe===0&&ie.push(Mt)}for(let ze=0,xt=O;ze<xt;ze++){let Mt=L[ze];ce=ne[ze];let Pt=[];for(let F=0,fn=Mt.length;F<fn;F++){let _t=K(Mt[F],ce[F],st);Xe(_t.x,_t.y,-_e),Pe===0&&Pt.push(_t)}Pe===0&&de.push(Pt)}}nt=Di.triangulateShape(ie,de)}let J=nt.length,Se=p+b;for(let ie=0;ie<k;ie++){let de=u?K(A[ie],Ce[ie],Se):A[ie];y?(_.copy(w.normals[0]).multiplyScalar(de.x),M.copy(w.binormals[0]).multiplyScalar(de.y),S.copy(v[0]).add(_).add(M),Xe(S.x,S.y,S.z)):Xe(de.x,de.y,0)}for(let ie=1;ie<=h;ie++)for(let de=0;de<k;de++){let le=u?K(A[de],Ce[de],Se):A[de];y?(_.copy(w.normals[ie]).multiplyScalar(le.x),M.copy(w.binormals[ie]).multiplyScalar(le.y),S.copy(v[ie]).add(_).add(M),Xe(S.x,S.y,S.z)):Xe(le.x,le.y,d/h*ie)}for(let ie=m-1;ie>=0;ie--){let de=ie/m,le=f*Math.cos(de*Math.PI/2),Pe=p*Math.sin(de*Math.PI/2)+b;for(let _e=0,st=q.length;_e<st;_e++){let ze=K(q[_e],j[_e],Pe);Xe(ze.x,ze.y,d+le)}for(let _e=0,st=L.length;_e<st;_e++){let ze=L[_e];ce=ne[_e];for(let xt=0,Mt=ze.length;xt<Mt;xt++){let Pt=K(ze[xt],ce[xt],Pe);y?Xe(Pt.x,Pt.y+v[h-1].y,v[h-1].x+le):Xe(Pt.x,Pt.y,d+le)}}}Ie(),qe();function Ie(){let ie=s.length/3;if(u){let de=0,le=k*de;for(let Pe=0;Pe<J;Pe++){let _e=nt[Pe];Xt(_e[2]+le,_e[1]+le,_e[0]+le)}de=h+m*2,le=k*de;for(let Pe=0;Pe<J;Pe++){let _e=nt[Pe];Xt(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let de=0;de<J;de++){let le=nt[de];Xt(le[2],le[1],le[0])}for(let de=0;de<J;de++){let le=nt[de];Xt(le[0]+k*h,le[1]+k*h,le[2]+k*h)}}n.addGroup(ie,s.length/3-ie,0)}function qe(){let ie=s.length/3,de=0;we(q,de),de+=q.length;for(let le=0,Pe=L.length;le<Pe;le++){let _e=L[le];we(_e,de),de+=_e.length}n.addGroup(ie,s.length/3-ie,1)}function we(ie,de){let le=ie.length;for(;--le>=0;){let Pe=le,_e=le-1;_e<0&&(_e=ie.length-1);for(let st=0,ze=h+m*2;st<ze;st++){let xt=k*st,Mt=k*(st+1),Pt=de+Pe+xt,F=de+_e+xt,fn=de+_e+Mt,_t=de+Pe+Mt;je(Pt,F,fn,_t)}}}function Xe(ie,de,le){l.push(ie),l.push(de),l.push(le)}function Xt(ie,de,le){mt(ie),mt(de),mt(le);let Pe=s.length/3,_e=x.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);wt(_e[0]),wt(_e[1]),wt(_e[2])}function je(ie,de,le,Pe){mt(ie),mt(de),mt(Pe),mt(de),mt(le),mt(Pe);let _e=s.length/3,st=x.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);wt(st[0]),wt(st[1]),wt(st[3]),wt(st[1]),wt(st[2]),wt(st[3])}function mt(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function wt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,e.options)}},mb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-d),new ee(u,1-p),new ee(b,1-g)]:[new ee(o,1-l),new ee(h,1-d),new ee(f,1-p),new ee(m,1-g)]}};function gb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ls=class i extends oc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hr=class i extends vt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new P,u=new ee,f=new P,p=new P,b=new P,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let x=0;x<=t;x++){let v=n+x*h*s,y=Math.sin(v),w=Math.cos(v);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*y,d.y=e[M].y,d.z=e[M].x*w,a.push(d.x,d.y,d.z),u.x=x/t,u.y=M/(e.length-1),o.push(u.x,u.y);let _=l[3*M+0]*y,S=l[3*M+1],C=l[3*M+0]*w;c.push(_,S,C)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,w=y,M=y+e.length,_=y+e.length+1,S=y+1;r.push(w,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var An=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let v=0;v<c;v++){let y=v*d-r;p.push(y,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),M=x+1+c*g;f.push(v,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_o=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new P,p=new ee;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let x=g+m,v=x,y=x+n+1,w=x+n+2,M=x+1;o.push(v,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ds=class i extends vt{constructor(e=new ei([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,p=u.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Di.isClockWise(x)===!0&&(p[m]=x.reverse())}let b=Di.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=b.length;m<g;m++){let x=b[m],v=x[0]+d,y=x[1]+d,w=x[2]+d;n.push(v,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return bb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function bb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var et=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let x=[],v=g/n,y=a+v*o,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=s+C*r;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(C+_,1-v),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let v=h[g][x+1],y=h[g][x],w=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&f.push(v,y,M),(g!==n-1||l<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,f=new P,p=new P;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,v=(s+1)*(b-1)+m,y=(s+1)*b+m;l.push(g,x,y),l.push(x,v,y)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ur=class i extends vt{constructor(e=new po(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ee,h=new P,d=[],u=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function b(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),x(),g()}function m(v){h=e.getPointAt(v/t,h);let y=a.normals[v],w=a.binormals[v];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+S*w.x,l.y=C*y.y+S*w.y,l.z=C*y.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),_=(s+1)*v+y,S=(s+1)*(v-1)+y;p.push(w,M,S),p.push(M,_,S)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lp(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var hs={clone:_r,merge:Dn},_b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_b,this.fragmentShader=yb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=xb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},la=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yo=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Mb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,o=2*t-n;break;case Pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*n-t;break;case Pu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,x=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,v=(-1-f)*m+(1.5+f)*b+.5*p,y=f*m-f*b;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+x*a[c+w]+v*a[l+w]+y*a[d+w];return r}},gc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},bc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=f*u+p*2,x=d[g],v=d[g+1],y=e*u+p*2,w=h[y],M=h[y+1],_=wb(n,t,x,w,s);r[p]=Am(_,b,v,M,m)}return r}};function Am(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Am(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Xl:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&l0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let b=t[d+p];if(b!==t[u+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=tr;var ts=class extends Xn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=er;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var ns=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="number";var _c=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},is=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Xn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=er;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Ns.prototype.ValueTypeName="vector";var Mo=class{constructor(e="",t=-1,n=[],s=cm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vb(l);l=Dp(l,1,h),c=Dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ns(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Eb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return vo;case"quaternion":return is;case"bool":case"boolean":return ts;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Eb(i.type);if(i.times===void 0){let n=[],s=[];Mb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ka(i.settings)&&(t.settings={inTangents:ws(i.settings.inTangents,Float32Array),outTangents:ws(i.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Up(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Up(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Up(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rm=new yc,ki=class{constructor(e){this.manager=e!==void 0?e:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},Fu=class extends Error{constructor(e,t){super(e),this.response=t}},ca=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:s});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,b=0,m=new ReadableStream({start(g){x();function x(){d.read().then(({done:v,value:y})=>{if(v)g.close();else{b+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let M=0,_=h.length;M<_;M++){let S=h[M];S.onProgress&&S.onProgress(w)}g.enqueue(y),x()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=Zi[e];delete Zi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,vc=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Vr.get(a);d===void 0&&(d=[],Vr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Jr("img");function l(){h(),t&&t(this);let d=Vr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ni.remove(`image:${e}`);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var So=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new vc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},dr=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wu=new Ge,Op=new P,kp=new P,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vl=new P,Wl=new bn,Li=new P,Eo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vl,Wl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Wl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vl,Wl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Wl,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new P,Bp=new ee,zp=new ee,gn=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,zp),t.subVectors(zp,Bp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uu=class extends ha{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fr=class extends dr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ou=class extends ha{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Bn=class extends dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends ha{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},To=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Eu=new WeakMap,Ao=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Eu.has(a)===!0?(s&&s(Eu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Eu.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=-90,qr=1,ua=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Wr,qr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Wr,qr,e,t);r.layers=this.layers,this.add(r);let a=new gn(Wr,qr,e,t);a.layers=this.layers,this.add(a);let o=new gn(Wr,qr,e,t);o.layers=this.layers,this.add(o);let l=new gn(Wr,qr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Wr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mc=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ro=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ab.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ab(){this._document.hidden===!1&&this.reset()}var hd="\\[\\]\\.:\\/",Rb=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",Cb="[^"+hd.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",ud),Ib=/(WCOD+)?/.source.replace("WCOD",Cb),Lb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),Nb=new RegExp("^"+Pb+Ib+Lb+Db+"$"),Fb=["material","materials","bones","map"],ql=["__proto__","constructor","prototype"],Bu=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rb,"")}static parseTrackName(e){let t=Nb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(ql.includes(n)||ql.includes(t.objectIndex)||ql.includes(s)||ql.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Bu;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AM=new Float32Array(1);var bd=class bd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bd.prototype.isMatrix2=!0;var zu=bd;function dd(i,e,t,n){let s=Ub(n);switch(t){case Ju:return i*e;case Ic:return i*e/s.components*s.byteLength;case Lc:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Zu:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case Nc:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case zc:case Gc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Vo:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rh:case ah:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wo:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(i){switch(i){case Kn:case Xu:return{byteLength:1,components:1};case ma:case ju:case Mn:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case Ei:case Rc:case Ln:return{byteLength:4,components:1};case Ku:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kb(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let b=u[f],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zb=`#ifdef USE_ALPHAHASH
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
#endif`,Hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Kb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$b=`#ifdef USE_IRIDESCENCE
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
#endif`,Qb=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ux=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ox=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$x=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,S_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ay=`#define PHONG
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
}`,oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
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
}`,by=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Bb,alphahash_pars_fragment:zb,alphamap_fragment:Hb,alphamap_pars_fragment:Gb,alphatest_fragment:Vb,alphatest_pars_fragment:Wb,aomap_fragment:qb,aomap_pars_fragment:Xb,batching_pars_vertex:jb,batching_vertex:Kb,begin_vertex:Yb,beginnormal_vertex:Jb,bsdfs:Zb,iridescence_fragment:$b,bumpmap_pars_fragment:Qb,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:bx,envmap_pars_fragment:xx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Px,envmap_vertex:yx,fog_vertex:vx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:wx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Fx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Ox,lights_fragment_maps:kx,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Zx,morphcolor_vertex:$x,morphnormal_vertex:Qx,morphtarget_pars_vertex:e_,morphtarget_vertex:t_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:b_,roughnessmap_fragment:x_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:v_,shadowmap_vertex:M_,shadowmask_pars_fragment:S_,skinbase_vertex:w_,skinning_pars_vertex:E_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:P_,tonemapping_pars_fragment:I_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:N_,uv_pars_vertex:F_,uv_vertex:U_,worldpos_vertex:O_,background_vert:k_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:q_,distance_vert:X_,distance_frag:j_,equirect_vert:K_,equirect_frag:Y_,linedashed_vert:J_,linedashed_frag:Z_,meshbasic_vert:$_,meshbasic_frag:Q_,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:by},Jo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:os});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=yn),new ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ua(1,10,null),this._boxMesh=new Ue(new lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(i,e,t){return new Jo(i,{minFilter:Hi,generateMipmaps:e,type:Mn,colorSpace:On,depthBuffer:t})}function _a(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:un,blending:os,depthTest:!1,depthWrite:!1})}function Cm(i){return _a(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pm(i){return _a(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xy=256,Im=256,_y=512,yd=class{constructor(e){this._cubeMapGenerator=new mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jo(6/r),16),xy),o=Math.min(2*a,Im),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gh(a,!1,!1),n.texture.minFilter=yn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jo(s),Im),_y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yy(){return _a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Wi={basic:{uniforms:Dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Dn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Dn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Dn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Dn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Dn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Dn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Dn([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Dn([Ae.lights,Ae.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Wi.physical={uniforms:Dn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var fh={r:0,b:0,g:0},vy=new Ge,Zm=new tt;Zm.set(-1,0,0,0,1,0,0,0,1);function My(i,e,t,n,s,r){let a=new pe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function b(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ls||_===Fs||_===Uo||_===Oo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new yd(i)),_.renderTarget=p.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let M=!1,_=b(w);_===null?v(a,o):_&&_.isColor&&(v(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,M){let _=b(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ue(new lt(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:_r(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zm),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==It,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ue(new An(2,2),new Kt({name:"BackgroundMaterial",uniforms:_r(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==It,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,M){w.getRGB(fh,cd(i)),t.buffers.color.setClear(fh.r,fh.g,fh.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:x,dispose:y}}function Sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,D,O,q){let K=!1,k=d(L,O,D,U);r!==k&&(r=k,c(r.object)),K=f(L,O,D,q),K&&p(L,O,D,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(L,U,D,O),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,U,D,O){let q=O.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let k=L.isInstancedMesh===!0?L.id:0,Q=K[k];Q===void 0&&(Q={},K[k]=Q);let j=Q[D.id];j===void 0&&(j={},Q[D.id]=j);let ne=j[q];return ne===void 0&&(ne=u(l()),j[q]=ne),ne}function u(L){let U=[],D=[],O=[];for(let q=0;q<t;q++)U[q]=0,D[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,U,D,O){let q=r.attributes,K=U.attributes,k=0,Q=D.getAttributes();for(let j in Q)if(Q[j].location>=0){let ce=q[j],Ce=K[j];if(Ce===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),ce===void 0||ce.attribute!==Ce||Ce&&ce.data!==Ce.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(L,U,D,O){let q={},K=U.attributes,k=0,Q=D.getAttributes();for(let j in Q)if(Q[j].location>=0){let ce=K[j];ce===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let Ce={};Ce.attribute=ce,ce&&ce.data&&(Ce.data=ce.data),q[j]=Ce,k++}r.attributes=q,r.attributesNum=k,r.index=O}function b(){let L=r.newAttributes;for(let U=0,D=L.length;U<D;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let D=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;D[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),q[L]!==U&&(i.vertexAttribDivisor(L,U),q[L]=U)}function x(){let L=r.newAttributes,U=r.enabledAttributes;for(let D=0,O=U.length;D<O;D++)U[D]!==L[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function v(L,U,D,O,q,K,k){k===!0?i.vertexAttribIPointer(L,U,D,q,K):i.vertexAttribPointer(L,U,D,O,q,K)}function y(L,U,D,O){b();let q=O.attributes,K=D.getAttributes(),k=U.defaultAttributeValues;for(let Q in K){let j=K[Q];if(j.location>=0){let ne=q[Q];if(ne===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ne!==void 0){let ce=ne.normalized,Ce=ne.itemSize,nt=e.get(ne);if(nt===void 0)continue;let J=nt.buffer,Se=nt.type,Ie=nt.bytesPerElement,qe=Se===i.INT||Se===i.UNSIGNED_INT||ne.gpuType===Rc;if(ne.isInterleavedBufferAttribute){let we=ne.data,Xe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Xt=ne.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let je=0;je<j.locationSize;je++)g(j.location+je,we.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let je=0;je<j.locationSize;je++)m(j.location+je);i.bindBuffer(i.ARRAY_BUFFER,J);for(let je=0;je<j.locationSize;je++)v(j.location+je,Ce/j.locationSize,Se,ce,Xe*Ie,(Xt+Ce/j.locationSize*je)*Ie,qe)}else{if(ne.isInstancedBufferAttribute){for(let we=0;we<j.locationSize;we++)g(j.location+we,ne.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<j.locationSize;we++)m(j.location+we);i.bindBuffer(i.ARRAY_BUFFER,J);for(let we=0;we<j.locationSize;we++)v(j.location+we,Ce/j.locationSize,Se,ce,Ce*Ie,Ce/j.locationSize*we*Ie,qe)}}else if(k!==void 0){let ce=k[Q];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(j.location,ce);break;case 3:i.vertexAttrib3fv(j.location,ce);break;case 4:i.vertexAttrib4fv(j.location,ce);break;default:i.vertexAttrib1fv(j.location,ce)}}}}x()}function w(){C();for(let L in n){let U=n[L];for(let D in U){let O=U[D];for(let q in O){let K=O[q];for(let k in K)h(K[k].object),delete K[k];delete O[q]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let D in U){let O=U[D];for(let q in O){let K=O[q];for(let k in K)h(K[k].object),delete K[k];delete O[q]}}delete n[L.id]}function _(L){for(let U in n){let D=n[U];for(let O in D){let q=D[O];if(q[L.id]===void 0)continue;let K=q[L.id];for(let k in K)h(K[k].object),delete K[k];delete q[L.id]}}}function S(L){for(let U in n){let D=n[U],O=L.isInstancedMesh===!0?L.id:0,q=D[O];if(q!==void 0){for(let K in q){let k=q[K];for(let Q in k)h(k[Q].object),delete k[Q];delete q[K]}delete D[O],Object.keys(D).length===0&&delete n[U]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function wy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ey(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==Ln&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:M}}function Ty(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,v=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,v,f);for(let w=0;w!==v;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=f+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=f;v!==b;++v,y+=4)a.copy(d[v]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Lm=256,Ay=3,Ry=20,$m=256,Qm=16,Cy=3,Py=new P,Iy=new pe,xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Py}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Iy));let m=new ua(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lm,jo(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Fs?this._setSize(e.image.length===0?Lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-Ay;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Dy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ly(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$m}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dy(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ny(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Uo||f===Oo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new Jo(p.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Uo||f===Oo,b=f===ls||f===Fs;if(p||b){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new xa(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new xa(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Uo?u.mapping=ls:f===Oo&&(u.mapping=Fs),u}function l(u){let f=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function Oy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function d(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=b!==null?b.count:m.count-1,v=m.count>=65535?ta:ea,y=new v(Math.ceil(x/3)*6,1),w=y.array;if(b!==null){let _=b.array;g=b.version;for(let S=0,C=0;S<x;S+=3){let A=_[S+0],L=_[S+1],U=_[S+2];w[C++]=A,w[C++]=L,w[C++]=L,w[C++]=U,w[C++]=U,w[C++]=A}}else{g=m.version;for(let _=0,S=0;_<x;_+=3){let C=_+0,A=_+1,L=_+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=C}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ky(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function By(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),b===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*d),_=new to(M,y,w,d);_.type=Ln,_.needsUpdate=!0;let S=v*4;for(let A=0;A<d;A++){let L=m[A],U=g[A],D=x[A],O=y*w*4*A;for(let q=0;q<L.count;q++){let K=q*S;f===!0&&(s.fromBufferAttribute(L,q),M[O+K+0]=s.x,M[O+K+1]=s.y,M[O+K+2]=s.z,M[O+K+3]=0),p===!0&&(s.fromBufferAttribute(U,q),M[O+K+4]=s.x,M[O+K+5]=s.y,M[O+K+6]=s.z,M[O+K+7]=0),b===!0&&(s.fromBufferAttribute(D,q),M[O+K+8]=s.x,M[O+K+9]=s.y,M[O+K+10]=s.z,M[O+K+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ee(y,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hy(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gy={[Po]:"LINEAR_TONE_MAPPING",[Io]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[br]:"ACES_FILMIC_TONE_MAPPING",[No]:"AGX_TONE_MAPPING",[Fo]:"NEUTRAL_TONE_MAPPING",[Do]:"CUSTOM_TONE_MAPPING"};function Vy(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,d),f=new rs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,x=null,v=[],y=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<v.length;S++){let C=v[S];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let _=a.width,S=a.height;v.length>0&&o===null&&(o=new ln(_,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(_,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Qi(_,S),r===!0&&(c.format=Gi,c.type=xr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<v.length;A++){let L=v[A];L.setSize&&L.setSize(_,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===zi&&v.length===0)return!1;if(x=_,_!==null){let S=_.width,C=_.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let C=a,A=o;for(let L=0;L<v.length;L++){let U=v[L];U.enabled!==!1&&(U.render(M,A,C,S),U.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,d.defines={},ut.getTransfer(p)===It&&(d.defines.SRGB_TRANSFER="");let L=Gy[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var eg=new on,tg=new Qi(1,1),ng=new lo(1),ig=new to,sg=new ic,rg=new oo,Dm=[],Nm=[],Fm=new Float32Array(16),Um=new Float32Array(9),Om=new Float32Array(4);function ya(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dm[s];if(r===void 0&&(r=new Float32Array(s),Dm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xh(i,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;Om.set(n),i.uniformMatrix2fv(this.addr,!1,Om),wn(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;Um.set(n),i.uniformMatrix3fv(this.addr,!1,Um),wn(t,n)}}function Jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;Fm.set(n),i.uniformMatrix4fv(this.addr,!1,Fm),wn(t,n)}}function Zy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function _h(i){return i.version===0&&(i.compareFunction=td,i.needsUpdate=!0),i}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_h(tg):r=eg,t.setTexture2D(e||r,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sg,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_h(ng):r=rg,t.setTextureCube(e||r,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ig,s)}function cv(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return jy;case 35674:return Ky;case 35675:return Yy;case 35676:return Jy;case 5124:case 35670:return Zy;case 35667:case 35671:return $y;case 35668:case 35672:return Qy;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,e){i.uniform1fv(this.addr,e)}function uv(i,e){let t=ya(e,this.size,2);i.uniform2fv(this.addr,t)}function dv(i,e){let t=ya(e,this.size,3);i.uniform3fv(this.addr,t)}function fv(i,e){let t=ya(e,this.size,4);i.uniform4fv(this.addr,t)}function pv(i,e){let t=ya(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mv(i,e){let t=ya(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gv(i,e){let t=ya(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function xv(i,e){i.uniform2iv(this.addr,e)}function _v(i,e){i.uniform3iv(this.addr,e)}function yv(i,e){i.uniform4iv(this.addr,e)}function vv(i,e){i.uniform1uiv(this.addr,e)}function Mv(i,e){i.uniform2uiv(this.addr,e)}function Sv(i,e){i.uniform3uiv(this.addr,e)}function wv(i,e){i.uniform4uiv(this.addr,e)}function Ev(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_h(tg):a=eg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sg,r[a])}function Av(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_h(ng):a=rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ig,r[a])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return bv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return yv;case 5125:return vv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},Sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function km(i,e){i.seq.push(e),i.map[e.id]=e}function Pv(i,e,t){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),a=xd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){km(t,c===void 0?new vd(o,i,e):new Md(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Sd(o),km(t,d)),t=d}}}var ba=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Pv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iv=37297,Lv=0;function Dv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zm=new tt;function Nv(i){ut._getMatrix(zm,ut.workingColorSpace,i);let e=`mat3( ${zm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Qa:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(e),o)}else return r}function Fv(i,e){let t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[Po]:"Linear",[Io]:"Reinhard",[Lo]:"Cineon",[br]:"ACESFilmic",[No]:"AgX",[Fo]:"Neutral",[Do]:"Custom"};function Ov(i,e){let t=Uv[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new P;function kv(){ut.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function zv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Yo(i){return i!==""}function Gm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(i){return i.replace(Gv,Vv)}function Vv(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wd(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(i){return i.replace(Wv,qv)}function qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Xv={[pr]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function jv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kv={[Fs]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[am]:"ENVMAP_BLENDING_MIX",[om]:"ENVMAP_BLENDING_ADD"};function Zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(t),d=Zv(t),u=Bv(t),f=zv(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Yo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(b=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?at.tonemapping_pars_fragment:"",t.toneMapping!==zi?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Fv("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),a=wd(a),a=Gm(a,t),a=Vm(a,t),o=wd(o),o=Gm(o,t),o=Vm(o,t),a=Wm(a),o=Wm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+b+a,v=g+m+o,y=Bm(s,s.VERTEX_SHADER,x),w=Bm(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",O=L.trim(),q=U.trim(),K=D.trim(),k=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let j=Hm(s,y,"vertex"),ne=Hm(s,w,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+j+`
`+ne)}else O!==""?Be("WebGLProgram: Program Info Log:",O):(q===""||K==="")&&(Q=!1);Q&&(A.diagnostics={runnable:k,programLog:O,vertexShader:{log:q,prefix:b},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new ba(s,p),S=Hv(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Iv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Qv=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};function e1(i){return i===Us||i===Vo||i===Wo}function t1(i,e,t,n,s,r){let a=new no,o=new Ed,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,A,L,U){let D=A.fog,O=L.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||q,K),Q=u[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=ne!==void 0?ne.length:0,Ce=0;O.morphAttributes.position!==void 0&&(Ce=1),O.morphAttributes.normal!==void 0&&(Ce=2),O.morphAttributes.color!==void 0&&(Ce=3);let nt,J,Se,Ie;if(Q){let Te=Wi[Q];nt=Te.vertexShader,J=Te.fragmentShader}else{nt=_.vertexShader,J=_.fragmentShader;let Te=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,Te,ft),Se=Te.id,Ie=ft.id}let qe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,Xt=L.isBatchedMesh===!0,je=!!_.map,mt=!!_.matcap,wt=!!k,ie=wt&&k.isPMREMTexture===!0,de=!!_.aoMap,le=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,st=!!_.displacementMap,ze=!!_.emissiveMap,xt=!!_.metalnessMap,Mt=!!_.roughnessMap,Pt=_.anisotropy>0,F=_.clearcoat>0,fn=_.diffuseRoughness>0,_t=_.dispersion>0,Ht=_.retroreflectivity>0,he=_.iridescence>0,nn=_.sheen>0,Ke=_.transmission>0,Qe=Pt&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,B=F&&!!_.clearcoatRoughnessMap,se=fn&&!!_.diffuseRoughnessMap,te=he&&!!_.iridescenceMap,ue=he&&!!_.iridescenceThicknessMap,ge=nn&&!!_.sheenColorMap,Z=nn&&!!_.sheenRoughnessMap,$=!!_.specularMap,fe=!!_.specularColorMap,Le=!!_.specularIntensityMap,I=Ke&&!!_.transmissionMap,Y=Ke&&!!_.thicknessMap,re=!!_.gradientMap,oe=!!_.alphaMap,ve=_.alphaTest>0,Ee=!!_.alphaHash,Je=!!_.extensions,ae=zi;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let ht=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:J,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:Xt,batchingColor:Xt&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:mt,envMap:wt,envMapMode:wt&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?ht.length-1:null,envMapSize:ie?ht[0].width:null,aoMap:de,lightMap:le,bumpMap:Pe,normalMap:_e,displacementMap:st,emissiveMap:ze,normalMapObjectSpace:_e&&_.normalMapType===um,normalMapTangentSpace:_e&&_.normalMapType===Xo,packedNormalMap:_e&&_.normalMapType===Xo&&e1(_.normalMap.format),metalnessMap:xt,roughnessMap:Mt,anisotropy:Pt,anisotropyMap:Qe,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:B,diffuseRoughness:fn,diffuseRoughnessMap:se,dispersion:_t,retroreflection:Ht,iridescence:he,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:nn,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:$,specularColorMap:fe,specularIntensityMap:Le,transmission:Ke,transmissionMap:I,thicknessMap:Y,gradientMap:re,opaque:_.transparent===!1&&_.blending===fa&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Ee,combine:_.combine,mapUv:je&&f(_.map.channel),aoMapUv:de&&f(_.aoMap.channel),lightMapUv:le&&f(_.lightMap.channel),bumpMapUv:Pe&&f(_.bumpMap.channel),normalMapUv:_e&&f(_.normalMap.channel),displacementMapUv:st&&f(_.displacementMap.channel),emissiveMapUv:ze&&f(_.emissiveMap.channel),metalnessMapUv:xt&&f(_.metalnessMap.channel),roughnessMapUv:Mt&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:Le&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:oe&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||Pt),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(je||oe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||Xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function b(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=u[_.type],C;if(S){let A=Wi[S];C=hs.clone(A.uniforms)}else C=_.uniforms;return C}function v(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new $v(i,S,_,s),c.push(C),h.set(S,C)),C}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function n1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,b,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,f,p,b,m,g,x){x.reversedDepth===!0&&(m=-m);let v=o(u,f,p,b,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(u,f,p,b,m,g){let x=o(u,f,p,b,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||i1),n.length>1&&n.sort(f||Xm),s.length>1&&s.sort(f||Xm)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function s1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jm,i.set(n,[a])):s>=r.length?(a=new jm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new pe};break;case"SpotLight":t={position:new P,direction:new P,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function a1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o1=0;function l1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c1(i){let e=new r1,t=a1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ge,a=new Ge;function o(c){let h=0,d=0,u=0,f=0,p=0,b=0,m=0,g=0,x=0,v=0,y=0,w=0,M=0,_=0,S=0,C=0;c.sort(l1);for(let L=0,U=c.length;L<U;L++){let D=c[L],O=D.color,q=D.intensity,K=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Us?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*q,d+=O.g*q,u+=O.b*q;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=k;let ce=j.getViewportCount();for(let Ce=0;Ce<ce;Ce++)n.sunShadowMatrix[b+Ce]=j.getMatrix(Ce),n.sunShadowCascade[b+Ce]=j._cascadeData[Ce];b+=ce,p++}n.sun[f]=Q,f++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=Q,m++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(q),Q.distance=K,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[x]=Q;let j=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,j.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=k,_++}x++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(O).multiplyScalar(q),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=Q,v++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(q),Q.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[y]=Q,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=S,n.version=o1++)}function l(c,h){let d=0,u=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Km(i){let e=new c1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Km(i),e.set(s,[o])):r>=a.length?(o=new Km(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],p1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ym=new Ge,Ko=new P,_d=new P;function m1(i,e,t){let n=new Rs,s=new ee,r=new ee,a=new Rt,o=new fc,l=new pc,c={},h=t.maxTextureSize,d={[jn]:un,[un]:jn,[en]:en},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Vp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(os),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=M.length;O<q;O++){let K=M[O],k=K.shadow;if(k===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=j,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===da){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ln(s.x,s.y,{format:Us,type:Mn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new Qi(s.x,s.y,Ln),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=Fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt}else K.isPointLight?(k.map=new Jo(s.x),k.map.depthTexture=new lo(s.x,Ei)):(k.map=new ln(s.x,s.y),k.map.depthTexture=new Qi(s.x,s.y,Ei)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=Fi,this.type===pr?(k.map.depthTexture.compareFunction=j?ed:Qu,k.map.depthTexture.minFilter=yn,k.map.depthTexture.magFilter=yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ne=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,S);let ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Ce=0;Ce<ne;Ce++){let nt=k.getCamera(Ce);if(K.isPointLight){let J=k.camera,Se=k.matrix,Ie=K.distance||J.far;Ie!==J.far&&(J.far=Ie,J.updateProjectionMatrix()),Ko.setFromMatrixPosition(K.matrixWorld),J.position.copy(Ko),_d.copy(J.position),_d.add(f1[Ce]),J.up.copy(p1[Ce]),J.lookAt(_d),J.updateMatrixWorld(),Se.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Ym.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ym,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(Ce);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=k.getFrustum(Ce),y(_,S,nt,K,ce,this.type)}k.isPointLightShadow!==!0&&this.type===da&&x(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,L)};function x(M,_){let S=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ln(s.x,s.y,{format:Us,type:Mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,f,b,null)}function v(M,_,S,C){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=A.uuid,D=_.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let q=O[D];q===void 0&&(q=A.clone(),O[D]=q,_.addEventListener("dispose",w)),A=q}if(A.visible=_.visible,A.wireframe=_.wireframe,C===da?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=S}return A}function y(M,_,S,C,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===da)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let O=e.update(M),q=M.material;if(Array.isArray(q)){let K=O.groups;for(let k=0,Q=K.length;k<Q;k++){let j=K[k],ne=q[j.materialIndex];if(ne&&ne.visible){let ce=v(M,ne,C,L);M.onBeforeShadow(i,M,_,S,O,ce,j),i.renderBufferDirect(S,null,O,ce,M,j),M.onAfterShadow(i,M,_,S,O,ce,j)}}}else if(q.visible){let K=v(M,q,C,L);M.onBeforeShadow(i,M,_,S,O,K,null),i.renderBufferDirect(S,null,O,K,M,null),M.onAfterShadow(i,M,_,S,O,K,null)}}let D=M.children;for(let O=0,q=D.length;O<q;O++)y(D[O],_,S,C,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function g1(i,e){function t(){let I=!1,Y=new Rt,re=null,oe=new Rt(0,0,0,0);return{setMask:function(ve){re!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),re=ve)},setLocked:function(ve){I=ve},setClear:function(ve,Ee,Je,ae,ht){ht===!0&&(ve*=ae,Ee*=ae,Je*=ae),Y.set(ve,Ee,Je,ae),oe.equals(Y)===!1&&(i.clearColor(ve,Ee,Je,ae),oe.copy(Y))},reset:function(){I=!1,re=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,re=null,oe=null,ve=null;return{setReversed:function(Ee){if(Y!==Ee){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Y=Ee;let ae=ve;ve=null,this.setClear(ae)}},getReversed:function(){return Y},setTest:function(Ee){Ee?we(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!I&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(Y&&(Ee=vm[Ee]),oe!==Ee){switch(Ee){case Kl:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){ve!==Ee&&(ve=Ee,Y&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){I=!1,re=null,oe=null,ve=null,Y=!1}}}function s(){let I=!1,Y=null,re=null,oe=null,ve=null,Ee=null,Je=null,ae=null,ht=null;return{setTest:function(ke){I||(ke?we(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(ke){Y!==ke&&!I&&(i.stencilMask(ke),Y=ke)},setFunc:function(ke,Te,ft){(re!==ke||oe!==Te||ve!==ft)&&(i.stencilFunc(ke,Te,ft),re=ke,oe=Te,ve=ft)},setOp:function(ke,Te,ft){(Ee!==ke||Je!==Te||ae!==ft)&&(i.stencilOp(ke,Te,ft),Ee=ke,Je=Te,ae=ft)},setLocked:function(ke){I=ke},setClear:function(ke){ht!==ke&&(i.clearStencil(ke),ht=ke)},reset:function(){I=!1,Y=null,re=null,oe=null,ve=null,Ee=null,Je=null,ae=null,ht=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,v=null,y=null,w=null,M=null,_=null,S=new pe(0,0,0),C=0,A=!1,L=null,U=null,D=null,O=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=Q>=2);let ne=null,ce={},Ce=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),J=new Rt().fromArray(Ce),Se=new Rt().fromArray(nt);function Ie(I,Y,re,oe){let ve=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(I,Ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<re;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Y+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ee}let qe={};qe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(jr),_e(!1),st(Hu),we(i.CULL_FACE),le(os);function we(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Xt(I,Y){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(i.bindFramebuffer(I,Y),u[I]=Y,!0)}function je(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function mt(I,Y){let re=p,oe=!1;if(I){re=f.get(Y),re===void 0&&(re=[],f.set(Y,re));let ve=I.textures;if(re.length!==ve.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Je=ve.length;Ee<Je;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=ve.length,oe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,oe=!0);oe&&i.drawBuffers(re)}function wt(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let ie={[gr]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};ie[Xp]=i.MIN,ie[jp]=i.MAX;let de={[Kp]:i.ZERO,[Ec]:i.ONE,[Yp]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[nm]:i.CONSTANT_COLOR,[im]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function le(I,Y,re,oe,ve,Ee,Je,ae,ht,ke){if(I===os){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(we(i.BLEND),m=!0),I!==wc){if(I!==g||ke!==A){if((x!==gr||w!==gr)&&(i.blendEquation(i.FUNC_ADD),x=gr,w=gr),ke)switch(I){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}v=null,y=null,M=null,_=null,S.set(0,0,0),C=0,g=I,A=ke}return}ve=ve||Y,Ee=Ee||re,Je=Je||oe,(Y!==x||ve!==w)&&(i.blendEquationSeparate(ie[Y],ie[ve]),x=Y,w=ve),(re!==v||oe!==y||Ee!==M||Je!==_)&&(i.blendFuncSeparate(de[re],de[oe],de[Ee],de[Je]),v=re,y=oe,M=Ee,_=Je),(ae.equals(S)===!1||ht!==C)&&(i.blendColor(ae.r,ae.g,ae.b,ht),S.copy(ae),C=ht),g=I,A=!1}function Pe(I,Y){I.side===en?Xe(i.CULL_FACE):we(i.CULL_FACE);let re=I.side===un;Y&&(re=!re),_e(re),I.blending===fa&&I.transparent===!1?le(os):le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function st(I){I!==Hp?(we(i.CULL_FACE),I!==U&&(I===Hu?i.cullFace(i.BACK):I===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),U=I}function ze(I){I!==D&&(k&&i.lineWidth(I),D=I)}function xt(I,Y,re){I?(we(i.POLYGON_OFFSET_FILL),(O!==Y||q!==re)&&(O=Y,q=re,a.getReversed()&&(Y=-Y,re=-re),i.polygonOffset(Y,re))):Xe(i.POLYGON_OFFSET_FILL)}function Mt(I){I?we(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Pt(I){I===void 0&&(I=i.TEXTURE0+K-1),ne!==I&&(i.activeTexture(I),ne=I)}function F(I,Y,re){re===void 0&&(ne===null?re=i.TEXTURE0+K-1:re=ne);let oe=ce[re];oe===void 0&&(oe={type:void 0,texture:void 0},ce[re]=oe),(oe.type!==I||oe.texture!==Y)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(I,Y||qe[I]),oe.type=I,oe.texture=Y)}function fn(){let I=ce[ne];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function nn(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function se(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function te(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ue(I,Y){d[I]!==Y&&(i.pixelStorei(I,Y),d[I]=Y)}function ge(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){Se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Se.copy(I))}function $(I,Y){let re=c.get(Y);re===void 0&&(re=new WeakMap,c.set(Y,re));let oe=re.get(I);oe===void 0&&(oe=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,oe,oe),re.set(I,oe))}function fe(I,Y,re){let ve=c.get(Y).get(I);l[ve]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,re),l[ve]=re)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ne=null,ce={},u={},l={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,v=null,y=null,w=null,M=null,_=null,S=new pe(0,0,0),C=0,A=!1,L=null,U=null,D=null,O=null,q=null,J.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Xe,bindFramebuffer:Xt,getBoundFramebuffer:je,drawBuffers:mt,useProgram:wt,setBlending:le,setMaterial:Pe,setFlipSided:_e,setCullFace:st,setLineWidth:ze,setPolygonOffset:xt,setScissorTest:Mt,activeTexture:Pt,bindTexture:F,unbindTexture:fn,compressedTexImage2D:_t,compressedTexImage3D:Ht,texImage2D:B,texImage3D:se,pixelStorei:ue,getParameter:te,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:E,texSubImage2D:he,texSubImage3D:nn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Qe,scissor:ge,viewport:Z,reset:Le}}function b1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Jr("canvas")}function x(R,E,B){let se=1,te=Qe(R);if((te.width>B||te.height>B)&&(se=B/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(se*te.width),ge=Math.floor(se*te.height);u===void 0&&(u=g(ue,ge));let Z=E?g(ue,ge):u;return Z.width=ue,Z.height=ge,Z.getContext("2d").drawImage(R,0,0,ue,ge),Be("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+ge+")."),Z}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function v(R){return R.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,E,B,se,te,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),B===i.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),E===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),B===i.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(B===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),B===i.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let $=ue?Qa:ut.getTransfer(te);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=$===It?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),B===i.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,E){let B;return R?E===null||E===Ei||E===xr?B=i.DEPTH24_STENCIL8:E===Ln?B=i.DEPTH32F_STENCIL8:E===ma&&(B=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ei||E===xr?B=i.DEPTH_COMPONENT24:E===Ln?B=i.DEPTH_COMPONENT32F:E===ma&&(B=i.DEPTH_COMPONENT16),B}function S(R,E){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),b.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function L(R){D(R.target)}function U(R){O(R.target)}function D(R){R.removeEventListener("dispose",L),A(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",U),A(R),Q(R)}function q(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):D(E))}p.clear(),d.clear()}function K(R){let E=n.get(R);if(E.__webglInit===void 0)return;let B=R.source,se=f.get(B);if(se){let te=se[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(R),Object.keys(se).length===0&&f.delete(B)}n.remove(R)}function k(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let B=R.source,se=f.get(B);delete se[E.__cacheKey],a.memory.textures--}function Q(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&D(B),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ue=0;ue<E.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=R.textures;for(let te=0,ue=se.length;te<ue;te++){let ge=n.get(se[te]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(R)}let j=0;function ne(){j=0}function ce(){return j}function Ce(R){j=R}function nt(){let R=j;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function J(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Se(R,E){let B=n.get(R);if(R.isVideoTexture&&nn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let se=R.image;if(se===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{le(B,R,E);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function Ie(R,E){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){le(B,R,E);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function qe(R,E){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){le(B,R,E);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function we(R,E){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Pe(B,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}let Xe={[hi]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Kr]:i.MIRRORED_REPEAT},Xt={[qt]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},je={[fm]:i.NEVER,[td]:i.ALWAYS,[pm]:i.LESS,[Qu]:i.LEQUAL,[mm]:i.EQUAL,[ed]:i.GEQUAL,[gm]:i.GREATER,[bm]:i.NOTEQUAL};function mt(R,E){let B=E.magFilter,se=E.minFilter;if(E.type===Ln&&E.format!==Fi&&E.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((B!==qt||se!==qt&&se!==pa)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=qt,se=se!==qt&&se!==yn&&E.mipmaps.length>0?pa:qt),i.texParameteri(R,i.TEXTURE_WRAP_S,Xe[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xe[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xe[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Xt[B]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Xt[se]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,je[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qt||E.minFilter!==ko&&E.minFilter!==Hi||E.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(R,E){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));let se=E.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let ue=J(E);if(ue!==R.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),te[ue].usedTimes++;let ge=te[R.__cacheKey];ge!==void 0&&(te[R.__cacheKey].usedTimes--,ge.usedTimes===0&&k(E)),R.__cacheKey=ue,R.__webglTexture=te[ue].texture}return B}function ie(R,E,B){return Math.floor(Math.floor(R/B)/E)}function de(R,E,B,se){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,B,se,E.data);else{ue.sort((Le,I)=>Le.start-I.start);let ge=0;for(let Le=1;Le<ue.length;Le++){let I=ue[ge],Y=ue[Le],re=I.start+I.count,oe=ie(Y.start,E.width,4),ve=ie(I.start,E.width,4);Y.start<=re+1&&oe===ve&&ie(Y.start+Y.count-1,E.width,4)===oe?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ge,ue[ge]=Y)}ue.length=ge+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Le=0,I=ue.length;Le<I;Le++){let Y=ue[Le],re=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ve=re%E.width,Ee=Math.floor(re/E.width),Je=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ee,Je,ae,B,se,E.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function le(R,E,B){let se=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=i.TEXTURE_3D);let te=wt(R,E),ue=E.source;t.bindTexture(se,R.__webglTexture,i.TEXTURE0+B);let ge=n.get(ue);if(ue.version!==ge.__version||te===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),ht=E.colorSpace===cs?null:ut.getPrimaries(E.colorSpace),ke=E.colorSpace===cs||ae===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=x(E.image,!1,s.maxTextureSize);$=Ke(E,$);let fe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),I=M(E.internalFormat,fe,Le,E.normalized,E.colorSpace,E.isVideoTexture);mt(se,E);let Y,re=E.mipmaps,oe=E.isVideoTexture!==!0,ve=ge.__version===void 0||te===!0,Ee=ue.dataReady,Je=S(E,$);if(E.isDepthTexture)I=_(E.format===Gi,E.type),ve&&(oe?t.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,fe,Le,null));else if(E.isDataTexture)if(re.length>0){oe&&ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,re[0].width,re[0].height);for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,Le,Y.data):t.texImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,fe,Le,Y.data);E.generateMipmaps=!1}else oe?(ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,$.width,$.height),Ee&&de(E,$,fe,Le)):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,fe,Le,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,re[0].width,re[0].height,$.depth);for(let ae=0,ht=re.length;ae<ht;ae++)if(Y=re[ae],E.format!==fi)if(fe!==null)if(oe){if(Ee)if(E.layerUpdates.size>0){let ke=dd(Y.width,Y.height,E.format,E.type);for(let Te of E.layerUpdates){let ft=Y.data.subarray(Te*ke/Y.data.BYTES_PER_ELEMENT,(Te+1)*ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Te,Y.width,Y.height,1,fe,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,$.depth,fe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,$.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,$.depth,fe,Le,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,$.depth,0,fe,Le,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,re[0].width,re[0].height);for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],E.format!==fi?fe!==null?oe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,Le,Y.data):t.texImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,fe,Le,Y.data)}else if(E.isDataArrayTexture)if(oe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,$.width,$.height,$.depth),Ee)if(E.layerUpdates.size>0){let ae=dd($.width,$.height,E.format,E.type);for(let ht of E.layerUpdates){let ke=$.data.subarray(ht*ae/$.data.BYTES_PER_ELEMENT,(ht+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,$.width,$.height,1,fe,Le,ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Le,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,fe,Le,$.data);else if(E.isData3DTexture)oe?(ve&&t.texStorage3D(i.TEXTURE_3D,Je,I,$.width,$.height,$.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Le,$.data)):t.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,fe,Le,$.data);else if(E.isFramebufferTexture){if(ve)if(oe)t.texStorage2D(i.TEXTURE_2D,Je,I,$.width,$.height);else{let ae=$.width,ht=$.height;for(let ke=0;ke<Je;ke++)t.texImage2D(i.TEXTURE_2D,ke,I,ae,ht,0,fe,Le,null),ae>>=1,ht>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ae){ae.appendChild($),d.add(E),ae.onpaint=ft=>{let pn=ft.changedElements;for(let _i of d)pn.includes(_i.image)&&(_i.needsUpdate=!0)},ae.requestPaint();return}let ht;try{ht=ae.getElementImageDefaultSize($)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ae.requestPaint();return}let ke=Math.ceil(ht.width),Te=Math.ceil(ht.height);if(ke===0||Te===0)return;(ve||R.__width!==ke||R.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ke,R.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ke,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&ve){let ae=Qe(re[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,ae.width,ae.height)}for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,Le,Y):t.texImage2D(i.TEXTURE_2D,ae,I,fe,Le,Y);E.generateMipmaps=!1}else if(oe){if(ve){let ae=Qe($);t.texStorage2D(i.TEXTURE_2D,Je,I,ae.width,ae.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Le,$)}else t.texImage2D(i.TEXTURE_2D,0,I,fe,Le,$);v(E)&&E.mipmapsAutoUpdate===!0&&y(se),ge.__version=ue.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Pe(R,E,B){if(E.image.length!==6)return;let se=wt(R,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let ue=n.get(te);if(te.version!==ue.__version||se===!0){t.activeTexture(i.TEXTURE0+B);let ge=ut.getPrimaries(ut.workingColorSpace),Z=E.colorSpace===cs?null:ut.getPrimaries(E.colorSpace),$=E.colorSpace===cs||ge===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!fe&&!Le?I[Te]=x(E.image[Te],!0,s.maxCubemapSize):I[Te]=Le?E.image[Te].image:E.image[Te],I[Te]=Ke(E,I[Te]);let Y=I[0],re=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ve=M(E.internalFormat,re,oe,E.normalized,E.colorSpace),Ee=E.isVideoTexture!==!0,Je=ue.__version===void 0||se===!0,ae=te.dataReady,ht=S(E,Y);mt(i.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(ve=_(E.format===Gi,E.type),Je)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,Y.width,Y.height,0,re,oe,null)}else if(fe){Ee&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ve,Y.width,Y.height);for(let Te=0;Te<6;Te++){ke=I[Te].mipmaps;for(let ft=0;ft<ke.length;ft++){let pn=ke[ft];E.format!==fi?re!==null?Ee?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,pn.width,pn.height,re,pn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ve,pn.width,pn.height,0,pn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,pn.width,pn.height,re,oe,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ve,pn.width,pn.height,0,re,oe,pn.data)}}}else{if(ke=E.mipmaps,Ee&&Je){ke.length>0&&ht++;let Te=Qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Le){Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,re,oe,I[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,I[Te].width,I[Te].height,0,re,oe,I[Te].data);for(let ft=0;ft<ke.length;ft++){let _i=ke[ft].image[Te].image;Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,_i.width,_i.height,re,oe,_i.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ve,_i.width,_i.height,0,re,oe,_i.data)}}else{Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,oe,I[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,re,oe,I[Te]);for(let ft=0;ft<ke.length;ft++){let pn=ke[ft];Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,re,oe,pn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ve,re,oe,pn.image[Te])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function _e(R,E,B,se,te,ue){let ge=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),$=M(B.internalFormat,ge,Z,B.normalized,B.colorSpace),fe=n.get(E),Le=n.get(B);if(Le.__renderTarget=E,!fe.__hasExternalTextures){let I=Math.max(1,E.width>>ue),Y=Math.max(1,E.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,$,I,Y,E.depth,0,ge,Z,null):t.texImage2D(te,ue,$,I,Y,0,ge,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,te,Le.__webglTexture,0,Ht(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,te,Le.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let se=E.depthTexture,te=se&&se.isDepthTexture?se.type:null,ue=_(E.stencilBuffer,te),ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(E),ue,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,R)}else{let se=E.textures;for(let te=0;te<se.length;te++){let ue=se[te],ge=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),$=M(ue.internalFormat,ge,Z,ue.normalized,ue.colorSpace);he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(E),$,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,E,B){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let ue=se?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),se?we(E.depthTexture,0):Se(E.depthTexture,0);let ge=te.__webglTexture,Z=Ht(E),$=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,fe=E.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fi)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,ge,0);else if(E.depthTexture.format===Gi)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(R){let E=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=se}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)ze(E.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],R,0):ze(E.__webglFramebuffer,R,0);else if(B){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=i.createRenderbuffer(),st(E.__webglDepthbuffer[se],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,E,B){let se=n.get(R);E!==void 0&&_e(se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&xt(R)}function Pt(R){let E=R.texture,B=n.get(R),se=n.get(E);R.addEventListener("dispose",U),C(R);let te=R.textures,ue=R.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=E.version,a.memory.textures++),ue){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let $=0;$<E.mipmaps.length;$++)B.__webglFramebuffer[Z][$]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ge)for(let Z=0,$=te.length;Z<$;Z++){let fe=n.get(te[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&he(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let $=te[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let fe=r.convert($.format,$.colorSpace),Le=r.convert($.type),I=M($.internalFormat,fe,Le,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=Ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),st(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),mt(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)_e(B.__webglFramebuffer[Z][$],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else _e(B.__webglFramebuffer[Z],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,$=te.length;Z<$;Z++){let fe=te[Z],Le=n.get(fe),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Le.__webglTexture),mt(I,fe),_e(B.__webglFramebuffer,R,fe,i.COLOR_ATTACHMENT0+Z,I,0),v(fe)&&y(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),mt(Z,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)_e(B.__webglFramebuffer[$],R,E,i.COLOR_ATTACHMENT0,Z,$);else _e(B.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Z,0);v(E)?y(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&xt(R)}function F(R){let E=R.textures;for(let B=0,se=E.length;B<se;B++){let te=E[B];if(v(te)&&te.mipmapsAutoUpdate===!0){let ue=w(R),ge=n.get(te).__webglTexture;t.bindTexture(ue,ge),y(ue),t.unbindTexture()}}}let fn=[];function _t(R){if(R.samples>0){if(he(R)===!1){let E=R.textures,B=R.width,se=R.height,te=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(R),Z=E.length>1;if(Z)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Le=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,B,se,0,0,B,se,te,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&fn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Le=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function he(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nn(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ke(R,E){let B=R.colorSpace,se=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==On&&B!==cs&&(ut.getTransfer(B)===It?(se!==fi||te!==Kn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",B)),E}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=Ie,this.setTexture3D=qe,this.setTextureCube=we,this.rebindTextures=Mt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=he,this.dispose=q}function x1(i,e){function t(n,s=cs){let r,a=ut.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return i.BYTE;if(n===ju)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===Zu)return i.RGB;if(n===fi)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Ho||n===Go)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Uc||n===Oc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Vo||n===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Xc||n===jc||n===Kc||n===Yc||n===Jc||n===Zc||n===$c||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===ah||n===oh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Wo||n===hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:_1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Ad,g={},x=t.getContextAttributes(),v=null,y=null,w=[],M=[],_=new ee,S=null,C=null,A=new gn;A.viewport=new Rt;let L=new gn;L.viewport=new Rt;let U=[A,L],D=new Mc,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Se=w[J];return Se===void 0&&(Se=new Qr,w[J]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(J){let Se=w[J];return Se===void 0&&(Se=new Qr,w[J]=Se),Se.getGripSpace()},this.getHand=function(J){let Se=w[J];return Se===void 0&&(Se=new Qr,w[J]=Se),Se.getHandSpace()};function K(J){let Se=M.indexOf(J.inputSource);if(Se===-1)return;let Ie=w[Se];Ie!==void 0&&(Ie.update(J.inputSource,J.frame,c||a),Ie.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<w.length;J++){let Se=M[J];Se!==null&&(M[J]=null,w[J].disconnect(Se))}O=null,q=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(v),f=null,u=null,d=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,qe=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=x.stencil?Gi:Fi,qe=x.stencil?xr:Ei);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ln(u.textureWidth,u.textureHeight,{format:fi,type:Kn,depthTexture:new Qi(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let Se=0;Se<J.removed.length;Se++){let Ie=J.removed[Se],qe=M.indexOf(Ie);qe>=0&&(M[qe]=null,w[qe].disconnect(Ie))}for(let Se=0;Se<J.added.length;Se++){let Ie=J.added[Se],qe=M.indexOf(Ie);if(qe===-1){for(let Xe=0;Xe<w.length;Xe++)if(Xe>=M.length){M.push(Ie),qe=Xe;break}else if(M[Xe]===null){M[Xe]=Ie,qe=Xe;break}if(qe===-1)break}let we=w[qe];we&&we.connect(Ie)}}function j(J,Se){Se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Se=J.near,Ie=J.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),D.near=L.near=A.near=Se,D.far=L.far=A.far=Ie,(O!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,q=D.far),D.layers.mask=J.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let qe=J.parent,we=D.cameras;j(D,qe);for(let Xe=0;Xe<we.length;Xe++)j(we[Xe],qe);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,D,qe)};function ne(J,Se,Ie){Ie===null?J.matrix.copy(Se.matrixWorld):(J.matrix.copy(Ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(Se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Se.projectionMatrix),J.projectionMatrixInverse.copy(Se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=nr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let ce=null;function Ce(J,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){let Ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let qe=!1;Ie.length!==D.cameras.length&&(D.cameras.length=0,qe=!0);for(let je=0;je<Ie.length;je++){let mt=Ie[je],wt=null;if(f!==null)wt=f.getViewport(mt);else{let de=d.getViewSubImage(u,mt);wt=de.viewport,je===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ie=U[je];ie===void 0&&(ie=new gn,ie.layers.enable(je),ie.viewport=new Rt,U[je]=ie),ie.matrix.fromArray(mt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(mt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(wt.x,wt.y,wt.width,wt.height),je===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),qe===!0&&D.cameras.push(ie)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let je=d.getDepthInformation(Ie[0]);je&&je.isValid&&je.texture&&m.init(je,s.renderState)}if(we&&we.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let je=0;je<Ie.length;je++){let mt=Ie[je].camera;if(mt){let wt=g[mt];wt||(wt=new co,g[mt]=wt);let ie=d.getCameraImage(mt);wt.sourceTexture=ie}}}}for(let Ie=0;Ie<w.length;Ie++){let qe=M[Ie],we=w[Ie];qe!==null&&we!==void 0&&we.update(qe,Se,c||a)}ce&&ce(J,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}let nt=new Jm;nt.setAnimationLoop(Ce),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},v1=new Ge,ag=new tt;ag.set(-1,0,0,0,1,0,0,0,1);function M1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ag),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S1(i,e,t,n){let s={},r={};function a(x,v){let y=v.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,v){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let v=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,_=y.length;M<_;M++){let S=y[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],M,C,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,v,y,w){if(u(x,v,y,w)===!0){let M=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let A=_[C],L=b(A,!0);d(A,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function d(x,v,y){typeof x=="number"||typeof x=="boolean"?v[y]=x:x.isMatrix3?(v[y]=x.elements[0],v[y+1]=x.elements[1],v[y+2]=x.elements[2],v[y+3]=0,v[y+4]=x.elements[3],v[y+5]=x.elements[4],v[y+6]=x.elements[5],v[y+7]=0,v[y+8]=x.elements[6],v[y+9]=x.elements[7],v[y+10]=x.elements[8],v[y+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-y),y):x.toArray(v,y)}function u(x,v,y,w){let M=x.value,_=v+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let S=w[_],C=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(C=!0);return C}return f(M,w,_)}function f(x,v,y){if(v[y]===void 0)return typeof x=="number"||typeof x=="boolean"?v[y]=x:ArrayBuffer.isView(x)?v[y]=x.slice():v[y]=x.clone(),!0;{let w=v[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return v[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let v=x.uniforms,y=0,w=16;for(let _=0,S=v.length;_<S;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let A=0,L=C.length;A<L;A++){let U=C[A],D=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(v[_])||Array.isArray(U.value),q=y;for(let k=0,Q=D.length;k<Q;k++){let j=D[k],ne=b(j,O),ce=y%w,Ce=ce%ne.boundary,nt=ce+Ce;y+=Ce,nt!==0&&w-nt<ne.storage&&(y+=w-nt),k===0&&(q=y),y+=ne.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((y-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let M=y%w;return M>0&&(y+=w-M),x.__size=y,x.__cache={},this}function b(x,v){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let v=x.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function E1(){return Vi===null&&(Vi=new sa(w1,16,16,Us,Mn),Vi.name="DFG_LUT",Vi.minFilter=yn,Vi.magFilter=yn,Vi.wrapS=oi,Vi.wrapT=oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var bh=class{constructor(e={}){let{canvas:t=xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Nc,Dc,Lc]),g=new Set([Kn,Ei,ma,xr,Cc,Pc]),x=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,D=null,O=null,q=null;this._outputColorSpace=Nt;let K=0,k=0,Q=null,j=-1,ne=null,ce=new Rt,Ce=new Rt,nt=null,J=new pe(0),Se=0,Ie=t.width,qe=t.height,we=1,Xe=null,Xt=null,je=new Rt(0,0,Ie,qe),mt=new Rt(0,0,Ie,qe),wt=!1,ie=new Rs,de=new sc,le=!1,Pe=!1,_e=new Ge,st=new P,ze=new Rt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Pt(){return Q===null?we:1}let F=n;function fn(T,N){return t.getContext(T,N)}let _t,Ht,he,nn,Ke,Qe,R,E,B,se,te,ue,ge,Z,$,fe,Le,I,Y,re,oe,ve,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){let N="webgl2";if(F=fn(N,T),F===null)throw fn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ye("WebGLRenderer: "+T.message),T}function Je(){_t=new Uy(F),_t.init(),oe=new x1(F,_t),Ht=new Ey(F,_t,e,oe),he=new g1(F,_t),Ht.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),D=F.createFramebuffer(),O=F.createFramebuffer(),q=F.createFramebuffer(),nn=new By(F),Ke=new n1,Qe=new b1(F,_t,he,Ke,Ht,oe,nn),R=new Fy(A),E=new kb(F),ve=new Sy(F,E),B=new Oy(F,E,nn,ve),se=new Hy(F,B,E,ve,nn),I=new zy(F,Ht,Qe),$=new Ty(Ke),te=new t1(A,R,_t,Ht,ve,$),ue=new M1(A,Ke),ge=new s1,Z=new h1(_t),Le=new My(A,R,he,se,p,l),fe=new m1(A,se,Ht),Ee=new S1(F,nn,Ht,he),Y=new wy(F,_t,nn),re=new ky(F,_t,nn),nn.programs=te.programs,A.capabilities=Ht,A.extensions=_t,A.properties=Ke,A.renderLists=ge,A.shadowMap=fe,A.state=he,A.info=nn}b!==Kn&&(C=new Vy(b,t.width,t.height,o,s,r));let ae=new Rd(A,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=_t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(T){T===void 0||T===we||(we=T,this.setSize(Ie,qe,!1))},this.getSize=function(T){return T.set(Ie,qe)},this.setSize=function(T,N,X=!0){if(ae.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=T,qe=N,t.width=Math.floor(T*we),t.height=Math.floor(N*we),X===!0&&(t.style.width=T+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Ie*we,qe*we).floor()},this.setDrawingBufferSize=function(T,N,X){Ie=T,qe=N,we=X,t.width=Math.floor(T*X),t.height=Math.floor(N*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(b===Kn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(je)},this.setViewport=function(T,N,X,z){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,N,X,z),he.viewport(ce.copy(je).multiplyScalar(Pt()).round())},this.getScissor=function(T){return T.copy(mt)},this.setScissor=function(T,N,X,z){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,N,X,z),he.scissor(Ce.copy(mt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){he.setScissorTest(wt=T)},this.setOpaqueSort=function(T){Xe=T},this.setTransparentSort=function(T){Xt=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,X=!0){let z=0;if(T){let V=!1;if(Q!==null){let be=Q.texture.format;V=m.has(be)}if(V){let be=Q.texture.type,De=g.has(be),xe=Le.getClearColor(),Re=Le.getClearAlpha(),We=xe.r,$e=xe.g,St=xe.b;De?(x[0]=We,x[1]=$e,x[2]=St,x[3]=Re,F.clearBufferuiv(F.COLOR,0,x)):(v[0]=We,v[1]=$e,v[2]=St,v[3]=Re,F.clearBufferiv(F.COLOR,0,v))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Le.dispose(),ge.dispose(),Z.dispose(),Qe.dispose(),Ke.dispose(),R.dispose(),se.dispose(),B.dispose(),ve.dispose(),Ee.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Uf),ae.removeEventListener("sessionend",Of),Xs.stop()};function ht(T){T.preventDefault(),eo("WebGLRenderer: Context Lost."),L=!0}function ke(){eo("WebGLRenderer: Context Restored."),L=!1;let T=nn.autoReset,N=fe.enabled,X=fe.autoUpdate,z=fe.needsUpdate,V=fe.type;Je(),nn.autoReset=T,fe.enabled=N,fe.autoUpdate=X,fe.needsUpdate=z,fe.type=V}function Te(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ft(T){let N=T.target;N.removeEventListener("dispose",ft),pn(N)}function pn(T){_i(T),Ke.remove(T)}function _i(T){let N=Ke.get(T).programs;N!==void 0&&(N.forEach(function(X){te.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,z,V,be){N===null&&(N=xt);let De=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=t0(T,N,X,z,V);he.setMaterial(z,De);let Re=X.index,We=1;if(z.wireframe===!0){if(Re=B.getWireframeAttribute(X),Re===void 0)return;We=2}let $e=X.drawRange,St=X.attributes.position,Oe=$e.start*We,yt=($e.start+$e.count)*We;be!==null&&(Oe=Math.max(Oe,be.start*We),yt=Math.min(yt,(be.start+be.count)*We)),Re!==null?(Oe=Math.max(Oe,0),yt=Math.min(yt,Re.count)):St!=null&&(Oe=Math.max(Oe,0),yt=Math.min(yt,St.count));let sn=yt-Oe;if(sn<0||sn===1/0)return;ve.setup(V,z,xe,X,Re);let Wt,Gt=Y;if(Re!==null&&(Wt=E.get(Re),Gt=re,Gt.setIndex(Wt)),V.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*Pt()),Gt.setMode(F.LINES)):Gt.setMode(F.TRIANGLES);else if(V.isLine){let Rn=z.linewidth;Rn===void 0&&(Rn=1),he.setLineWidth(Rn*Pt()),V.isLineSegments?Gt.setMode(F.LINES):V.isLineLoop?Gt.setMode(F.LINE_LOOP):Gt.setMode(F.LINE_STRIP)}else V.isPoints?Gt.setMode(F.POINTS):V.isSprite&&Gt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Rn=V._multiDrawStarts,Ne=V._multiDrawCounts,Fn=V._multiDrawCount,Dt=Re?E.get(Re).bytesPerElement:1,js=Ke.get(z).currentProgram.getUniforms();for(let Cn=0;Cn<Fn;Cn++)js.setValue(F,"_gl_DrawID",Cn),Gt.render(Rn[Cn]/Dt,Ne[Cn])}else if(V.isInstancedMesh)Gt.renderInstances(Oe,sn,V.count);else if(X.isInstancedBufferGeometry){let Rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ne=Math.min(X.instanceCount,Rn);Gt.renderInstances(Oe,sn,Ne)}else Gt.render(Oe,sn)};function Ff(T,N,X,z){U!==null&&T.isNodeMaterial&&U.setObject(z,T),le===!0&&$.setState(T,X,!1),T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,Oa(T,N,z),T.side=jn,T.needsUpdate=!0,Oa(T,N,z),T.side=en):Oa(T,N,z)}this.compile=function(T,N,X=null){X===null&&(X=T),U!==null&&U.renderStart(T,N,X),M=Z.get(X),M.init(N),S.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),T!==X&&T.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Pe=this.localClippingEnabled,le=$.init(this.clippingPlanes,Pe),le===!0&&$.setGlobalState(this.clippingPlanes,N),U!==null&&fe.render(M.state.shadowsArray,X,N);let z=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let be=V.material;if(be)if(Array.isArray(be))for(let De=0;De<be.length;De++){let xe=be[De];Ff(xe,X,N,V),z.add(xe)}else Ff(be,X,N,V),z.add(be)}),M=S.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(T,N,X=null){let z=this.compile(T,N,X);return new Promise(V=>{function be(){if(z.forEach(function(De){let Re=Ke.get(De).currentProgram;(Re===void 0||Re.isReady())&&z.delete(De)}),z.size===0){V(T);return}setTimeout(be,10)}_t.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Yh=null;function Qg(T){Yh&&Yh(T)}function Uf(){Xs.stop()}function Of(){Xs.start()}let Xs=new Jm;Xs.setAnimationLoop(Qg),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(T){Yh=T,ae.setAnimationLoop(T),T===null?Xs.stop():Xs.start()},ae.addEventListener("sessionstart",Uf),ae.addEventListener("sessionend",Of),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,N);let X=ae.enabled===!0&&ae.isPresenting===!0,z=C!==null&&(Q===null||X)&&C.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,Q),M=Z.get(T,S.length),M.init(N),M.state.textureUnits=Qe.getTextureUnits(),S.push(M),_e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?de.setFromArrayCamera(N):ie.setFromProjectionMatrix(_e,li,N.reversedDepth),Pe=this.localClippingEnabled,le=$.init(this.clippingPlanes,Pe),w=ge.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&Jh(De,N,-1/0,A.sortObjects)}Jh(T,N,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Xe,Xt),Mt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Mt&&Le.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),le===!0&&$.beginShadows();let V=M.state.shadowsArray;if(fe.render(V,T,N),le===!0&&$.endShadows(),(z&&C.hasRenderPass())===!1){let De=w.opaque,xe=w.transmissive;if(M.setupLights(),N.isArrayCamera){let Re=N.cameras;if(xe.length>0)for(let We=0,$e=Re.length;We<$e;We++){let St=Re[We];Bf(De,xe,T,St)}Mt&&Le.render(T);for(let We=0,$e=Re.length;We<$e;We++){let St=Re[We];kf(w,T,St,St.viewport)}}else xe.length>0&&Bf(De,xe,T,N),Mt&&Le.render(T),kf(w,T,N)}Q!==null&&k===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),z&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),ve.resetDefaultState(),j=-1,ne=null,S.pop(),S.length>0?(M=S[S.length-1],Qe.setTextureUnits(M.state.textureUnits),le===!0&&$.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function Jh(T,N,X,z){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let De=N.isArrayCamera?de:ie;if(!T.frustumCulled||T.intersectsFrustum(De)){z&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let xe=se.update(T),Re=T.material;Re.visible&&w.push(T,xe,Re,X,ze.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let De=N.isArrayCamera?de:ie;if(!T.frustumCulled||T.intersectsFrustum(De)){let xe=se.update(T),Re=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ze.copy(xe.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Re)){let We=xe.groups;for(let $e=0,St=We.length;$e<St;$e++){let Oe=We[$e],yt=Re[Oe.materialIndex];yt&&yt.visible&&w.push(T,xe,yt,X,ze.z,Oe,N)}}else Re.visible&&w.push(T,xe,Re,X,ze.z,null,N)}}}let be=T.children;for(let De=0,xe=be.length;De<xe;De++)Jh(be[De],N,X,z)}function kf(T,N,X,z){let{opaque:V,transmissive:be,transparent:De}=T;M.setupLightsView(X),le===!0&&$.setGlobalState(A.clippingPlanes,X),z&&he.viewport(ce.copy(z)),V.length>0&&dl(V,N,X),be.length>0&&dl(be,N,X),De.length>0&&dl(De,N,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Bf(T,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Oe=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new ln(1,1,{generateMipmaps:!0,type:Oe?Mn:Kn,minFilter:Hi,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let be=M.state.transmissionRenderTarget[z.id],De=z.viewport||ce;be.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),Re=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(J),Se=A.getClearAlpha(),Se<1&&A.setClearColor(16777215,.5),A.clear(),Mt&&Le.render(X);let $e=A.toneMapping;A.toneMapping=zi;let St=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),le===!0&&$.setGlobalState(A.clippingPlanes,z),dl(T,X,z),Qe.updateMultisampleRenderTarget(be),Qe.updateRenderTargetMipmap(be),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let yt=0,sn=N.length;yt<sn;yt++){let Wt=N[yt],{object:Gt,geometry:Rn,material:Ne,group:Fn}=Wt;if(Ne.side===en&&Gt.layers.test(z.layers)){let Dt=Ne.side;Ne.side=un,Ne.needsUpdate=!0,zf(Gt,X,z,Rn,Ne,Fn),Ne.side=Dt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Qe.updateMultisampleRenderTarget(be),Qe.updateRenderTargetMipmap(be))}A.setRenderTarget(xe,Re,We),A.setClearColor(J,Se),St!==void 0&&(z.viewport=St),A.toneMapping=$e}function dl(T,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,be=T.length;V<be;V++){let De=T[V],{object:xe,geometry:Re,group:We}=De,$e=De.material;$e.allowOverride===!0&&z!==null&&($e=z),xe.layers.test(X.layers)&&zf(xe,N,X,Re,$e,We)}}function zf(T,N,X,z,V,be){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,N,X,z,V,be),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,N,X,z,T,be),V.transparent===!0&&V.side===en&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,A.renderBufferDirect(X,N,z,V,T,be),V.side=jn,V.needsUpdate=!0,A.renderBufferDirect(X,N,z,V,T,be),V.side=en):A.renderBufferDirect(X,N,z,V,T,be),T.onAfterRender(A,N,X,z,V,be)}function Hf(T){let N=0;for(let X of T)X.texture!==null&&N++;return N}function Oa(T,N,X){N.isScene!==!0&&(N=xt);let z=Ke.get(T),V=M.state.lights,be=M.state.shadowsArray,De=V.state.version,xe=te.getParameters(T,V.state,be,N,X,M.state.lightProbeGridArray),Re=te.getProgramCacheKey(xe),We=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=R.get(T.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",ft),We=new Map,z.programs=We,z.programVariants=new Map);let St=We.get(Re);if(St!==void 0){if(z.currentProgram===St&&z.lightsStateVersion===De)return Vf(T,xe),St}else xe.uniforms=te.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,X,xe),T.onBeforeCompile(xe,A),St=te.acquireProgram(xe,Re),We.set(Re,St),z.uniforms=xe.uniforms;let Oe=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=$.uniform),Vf(T,xe),z.needsLights=i0(T),z.lightsStateVersion=De,z.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.sunLights.value=V.state.sun,Oe.sunLightShadows.value=V.state.sunShadow,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.sunShadowMatrix.value=V.state.sunShadowMatrix,Oe.sunShadowCascade.value=V.state.sunShadowCascade,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Hf(M.state.lightProbeGridArray),z.currentProgram=St,z.uniformsList=null,St}function e0(T,N,X,z,V){let be=Ke.get(T),De=be.currentProgram.id+","+z+","+V,xe=be.programVariants.get(De);return xe===void 0?(xe=Oa(T,N,X),be.programVariants.set(De,xe)):(be.currentProgram=xe,be.uniformsList=null,be.outputColorSpace=z,be.toneMapping=V),xe}function Gf(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=ba.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Vf(T,N){let X=Ke.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function t0(T,N,X,z,V){N.isScene!==!0&&(N=xt),Qe.resetTextureUnits();let be=N.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,xe=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,We=R.get(z.envMap||De,Re),$e=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,St=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Oe=!!X.morphAttributes.position,yt=!!X.morphAttributes.normal,sn=!!X.morphAttributes.color,Wt=zi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Wt=A.toneMapping);let Gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Rn=Gt!==void 0?Gt.length:0,Ne=Ke.get(z),Fn=M.state.lights;if(le===!0&&(Pe===!0||T!==ne)){let jt=T===ne&&z.id===j;$.setState(z,T,jt)}let Dt=!1,js=!1;z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Fn.state.version||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==We||z.fog===!0&&Ne.fog!==be||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==St||Ne.morphTargets!==Oe||Ne.morphNormals!==yt||Ne.morphColors!==sn||Ne.morphTargetsCount!==Rn||Ne.numLightProbeGrids!==Hf(M.state.lightProbeGridArray)?Dt=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Wt)&&(js=!0):(Dt=!0,Ne.__version=z.version);let Cn=Ne.currentProgram;(Dt===!0||js===!0)&&(Cn=js===!0?e0(z,N,V,xe,Wt):Oa(z,N,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,Cn,Ne));let fl=!1,_s=!1,Ks=!1,At=Cn.getUniforms(),Tn=Ne.uniforms;if(he.useProgram(Cn.program)&&(fl=!0,_s=!0,Ks=!0),z.id!==j&&(j=z.id,_s=!0),fl||ne!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",T.projectionMatrix),At.setValue(F,"viewMatrix",T.matrixWorldInverse);let _n=At.map.cameraPosition;_n!==void 0&&_n.setValue(F,st.setFromMatrixPosition(T.matrixWorld)),Ht.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&At.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),ne!==T&&(ne=T,_s=!0,Ks=!0)}if(Ne.needsLights&&(Fn.state.sunShadowMap.length>0&&At.setValue(F,"sunShadowMap",Fn.state.sunShadowMap,Qe),Fn.state.directionalShadowMap.length>0&&At.setValue(F,"directionalShadowMap",Fn.state.directionalShadowMap,Qe),Fn.state.spotShadowMap.length>0&&At.setValue(F,"spotShadowMap",Fn.state.spotShadowMap,Qe),Fn.state.pointShadowMap.length>0&&At.setValue(F,"pointShadowMap",Fn.state.pointShadowMap,Qe)),V.isSkinnedMesh){At.setOptional(F,V,"bindMatrix"),At.setOptional(F,V,"bindMatrixInverse");let jt=V.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),At.setValue(F,"boneTexture",jt.boneTexture,Qe))}V.isBatchedMesh&&(At.setOptional(F,V,"batchingTexture"),At.setValue(F,"batchingTexture",V._matricesTexture,Qe),At.setOptional(F,V,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",V._indirectTexture,Qe),At.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",V._colorsTexture,Qe));let yi=X.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&I.update(V,X,Cn),(_s||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,At.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Tn.envMapIntensity.value=N.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=E1()),_s){if(At.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&n0(Tn,Ks),be&&z.fog===!0&&ue.refreshFogUniforms(Tn,be),ue.refreshMaterialUniforms(Tn,z,we,qe,M.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let jt=y,_n=0;for(let Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(jt.textures[_n]=Pi.texture,jt.min[_n]=Pi.boundingBox.min,jt.max[_n]=Pi.boundingBox.max,jt.resolution[_n]=Pi.resolution,jt.intensity[_n]=Pi.intensity,_n++);for(let Pi in jt)jt[Pi].length=_n;Tn.probesSH.value=jt.textures,Tn.probesMin.value=jt.min,Tn.probesMax.value=jt.max,Tn.probesResolution.value=jt.resolution,Tn.probesIntensity.value=jt.intensity}ba.upload(F,Gf(Ne),Tn,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ba.upload(F,Gf(Ne),Tn,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&At.setValue(F,"center",V.center),At.setValue(F,"modelViewMatrix",V.modelViewMatrix),At.setValue(F,"normalMatrix",V.normalMatrix),At.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let jt=z.uniformsGroups;for(let _n=0,Pi=jt.length;_n<Pi;_n++){let qf=jt[_n];Ee.update(qf,Cn),Ee.bind(qf,Cn)}}return Cn}function n0(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function i0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,N,X){let z=Ke.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ke.get(T.texture).__webglTexture=N,Ke.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let X=Ke.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){Q=T,K=N,k=X;let z=null,V=!1,be=!1;if(T){let xe=Ke.get(T);if(xe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),ce.copy(T.viewport),Ce.copy(T.scissor),nt=T.scissorTest,he.viewport(ce),he.scissor(Ce),he.setScissorTest(nt),j=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(xe.__hasExternalTextures)Qe.rebindTextures(T,Ke.get(T.texture).__webglTexture,Ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(xe.__boundDepthTexture!==$e){if($e!==null&&Ke.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let We=Ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[N])?z=We[N][X]:z=We[N],V=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?z=Ke.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[X]:z=We,ce.copy(T.viewport),Ce.copy(T.scissor),nt=T.scissorTest}else ce.copy(je).multiplyScalar(we).round(),Ce.copy(mt).multiplyScalar(we).round(),nt=wt;if(X!==0&&(z=D),he.bindFramebuffer(F.FRAMEBUFFER,z)&&he.drawBuffers(T,z),he.viewport(ce),he.scissor(Ce),he.setScissorTest(nt),V){let xe=Ke.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,X)}else if(be){let xe=N;for(let Re=0;Re<T.textures.length;Re++){let We=Ke.get(T.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,We.__webglTexture,X,xe)}}else if(T!==null&&X!==0){let xe=Ke.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,X)}j=-1};function Wf(T){let N=Ke.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Ht.textureFormatReadable(T.format),N.__typeReadable=Ht.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,X,z,V,be,De,xe=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let We=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Re);try{let $e=T.textures[xe],St=$e.format,Oe=$e.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let yt=Wf($e);if(yt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-z&&X>=0&&X<=T.height-V&&F.readPixels(N,X,z,V,oe.convert(St),oe.convert(Oe),be)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,z,V,be,De,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(N>=0&&N<=T.width-z&&X>=0&&X<=T.height-V){let We=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Re);let $e=T.textures[xe],St=$e.format,Oe=$e.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let yt=Wf($e);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,sn),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(N,X,z,V,oe.convert(St),oe.convert(Oe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,We);let Wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ym(F,Wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,sn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(sn),F.deleteSync(Wt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,X=0){let z=Math.pow(2,-X),V=Math.floor(T.image.width*z),be=Math.floor(T.image.height*z),De=N!==null?N.x:0,xe=N!==null?N.y:0;Qe.setTexture2D(T,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,De,xe,V,be),he.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,z=null,V=0,be=0){let De,xe,Re,We,$e,St,Oe,yt,sn,Wt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(X!==null)De=X.max.x-X.min.x,xe=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,We=X.min.x,$e=X.min.y,St=X.isBox3?X.min.z:0;else{let At=Math.pow(2,-V);De=Math.floor(T.width*At),xe=Math.floor(T.height*At),T.isDataArrayTexture?Re=Wt.depth:T.isData3DTexture?Re=Math.floor(Wt.depth*At):Re=1,We=0,$e=0,St=0}z!==null?(Oe=z.x,yt=z.y,sn=z.z):(Oe=0,yt=0,sn=0);let Gt=oe.convert(N.format),Rn=oe.convert(N.type),Ne;N.isData3DTexture?(Qe.setTexture3D(N,0),Ne=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qe.setTexture2DArray(N,0),Ne=F.TEXTURE_2D_ARRAY):(Qe.setTexture2D(N,0),Ne=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Fn=he.getParameter(F.UNPACK_ROW_LENGTH),Dt=he.getParameter(F.UNPACK_IMAGE_HEIGHT),js=he.getParameter(F.UNPACK_SKIP_PIXELS),Cn=he.getParameter(F.UNPACK_SKIP_ROWS),fl=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,Wt.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Wt.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,We),he.pixelStorei(F.UNPACK_SKIP_ROWS,$e),he.pixelStorei(F.UNPACK_SKIP_IMAGES,St);let _s=T.isDataArrayTexture||T.isData3DTexture,Ks=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let At=Ke.get(T),Tn=Ke.get(N),yi=Ke.get(At.__renderTarget),jt=Ke.get(Tn.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,yi.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let _n=0;_n<Re;_n++)_s&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(T).__webglTexture,V,St+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(N).__webglTexture,be,sn+_n)),F.blitFramebuffer(We,$e,We+De,$e+xe,Oe,yt,Oe+De,yt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ke.has(T)){let At=Ke.get(T),Tn=Ke.get(N);he.bindFramebuffer(F.READ_FRAMEBUFFER,O),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let yi=0;yi<Re;yi++)_s?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.__webglTexture,V,St+yi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,V),Ks?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tn.__webglTexture,be,sn+yi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tn.__webglTexture,be),V!==0?F.blitFramebuffer(We,$e,We+De,$e+xe,Oe,yt,Oe+De,yt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Ks?F.copyTexSubImage3D(Ne,be,Oe,yt,sn+yi,We,$e,De,xe):F.copyTexSubImage2D(Ne,be,Oe,yt,We,$e,De,xe);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ks?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ne,be,Oe,yt,sn,De,xe,Re,Gt,Rn,Wt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,be,Oe,yt,sn,Wt.width,Wt.height,Re,Gt,Wt.data):F.texSubImage3D(Ne,be,Oe,yt,sn,De,xe,Re,Gt,Rn,Wt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,Oe,yt,De,xe,Gt,Rn,Wt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,Oe,yt,Wt.width,Wt.height,Gt,Wt.data):F.texSubImage2D(F.TEXTURE_2D,be,Oe,yt,De,xe,Gt,Rn,Wt);he.pixelStorei(F.UNPACK_ROW_LENGTH,Fn),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt),he.pixelStorei(F.UNPACK_SKIP_PIXELS,js),he.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),he.pixelStorei(F.UNPACK_SKIP_IMAGES,fl),be===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),he.unbindTexture()},this.initRenderTarget=function(T){Ke.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){K=0,k=0,Q=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Cd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=og(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][u]);let p=og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function og(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ft(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let b=h.getComponent(u,p);o.setComponent(u+d,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var T1=new Float64Array(1),iE=new Int32Array(T1.buffer);function Pd(i,e){if(e===$u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ga||e===qo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ga)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function lg(i){let e=new Map,t=new Map,n=i.clone();return cg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function cg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)cg(i.children[n],e.children[n],t)}var yh=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Od(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new vh(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ca(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===pg){try{a[gt.KHR_BINARY_GLTF]=new $d(e)}catch(d){s&&s(d);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new af(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case gt.KHR_MATERIALS_UNLIT:a[d]=new Fd;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Qd(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[d]=new ef;break;case gt.KHR_MESH_QUANTIZATION:a[d]=new tf;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function A1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nd=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],On);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bn(h),c.distance=d;break;case"spot":c=new fr(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Fd=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(r,r)}return Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Jd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},Zd=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let b=new Ge,m=new P,g=new bn,x=new P(1,1,1),v=new Wn(p.geometry,p.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),v.setMatrixAt(w,b.compose(m,g,x));let y=null;for(let w in l)if(w==="_COLOR_0"){let M=l[w];v.instanceColor=new ui(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let _=v.geometry;y=new vt,y.name=_.name;for(let S in _.attributes)y.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),v.geometry=y}let M=l[w];y.setAttribute(w,new ui(M.array,M.itemSize,M.normalized))}Jt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},pg="glTF",Zo=12,hg={JSON:1313821514,BIN:5130562},$d=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zo,r=new DataView(e,Zo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===hg.JSON){let c=new Uint8Array(e,Zo+a,o);this.content=n.decode(c)}else if(l===hg.BIN){let c=Zo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=sf[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=sf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Ma[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}d(f)},o,c,On,u)})})}},ef=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},tf=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Mh=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,p=e*c,b=p-c,m=-2*f+3*u,g=f-u,x=1-m,v=g-u+d;for(let y=0;y!==o;y++){let w=a[b+y+o],M=a[b+y+l]*h,_=a[p+y+o],S=a[p+y]*h;r[y]=x*w+v*M+m*_+g*S}return r}},R1=new bn,nf=class extends Mh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return R1.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ug={9728:qt,9729:yn,9984:pa,9985:Ac,9986:ko,9987:Hi},dg={33071:oi,33648:Kr,10497:hi},Id={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C1={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Ld={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function P1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function I1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function L1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function D1(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dd(t.attributes):e=i.indices+":"+Dd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Dd(i.targets[n]);return e}function Dd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function rf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var F1=new Ge,af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ca(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return yr(r,o,s),qi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Id[s.type],o=Ma[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ft(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Id[s.type],c=Ma[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==d){let g=Math.floor(u/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(x);v||(b=new c(o,g*f,s.count*f/h),v=new na(b,f/h),t.cache.add(x,v)),m=new ia(v,l,u%f/h,p)}else o===null?b=new c(s.count*l):b=new c(o,u,s.count*l),m=new Ft(b,l,p);if(s.sparse!==void 0){let g=Id.SCALAR,x=Ma[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new x(a[1],v,s.sparse.count*g),M=new c(a[2],y,s.sparse.count*l);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=w.length;_<S;_++){let C=w[_];if(m.setX(C,M[_*l]),l>=2&&m.setY(C,M[_*l+1]),l>=3&&m.setZ(C,M[_*l+2]),l>=4&&m.setW(C,M[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=ug[u.magFilter]||yn,h.minFilter=ug[u.minFilter]||Hi,h.wrapS=dg[u.wrapS]||hi,h.wrapT=dg[u.wrapT]||hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new on(m);g.needsUpdate=!0,f(g)}),t.load(as.resolveURL(u,r.path),b,void 0,p)})})}let d=h.then(function(u){return c===!0&&o.revokeObjectURL(l),qi(u,a),u.userData.mimeType=a.mimeType||N1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Cs,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ra,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Lt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let d=s[gt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],On),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Nt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=en);let h=r.alphaMode||Ld.OPAQUE;if(h===Ld.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ld.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ee(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){let d=r.emissiveFactor;o.emissive=new pe().setRGB(d[0],d[1],d[2],On)}return r.emissiveTexture!==void 0&&a!==zt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),qi(d,r),t.associations.set(d,{materials:e}),r.extensions&&yr(s,d,r),d})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return fg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=D1(c),d=s[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=fg(new vt,c,t),c.mode===pi.TRIANGLE_STRIP?u=u.then(f=>Pd(f,qo)):c.mode===pi.TRIANGLE_FAN&&(u=u.then(f=>Pd(f,ga))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?P1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],m=a[f],g,x=c[f];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&y?new Ts(b,x):new Ue(b,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===pi.LINES)g=new ro(b,x);else if(m.mode===pi.LINE_STRIP)g=new rr(b,x);else if(m.mode===pi.LINE_LOOP)g=new ao(b,x);else if(m.mode===pi.POINTS)g=new ar(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&L1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),qi(g,r),m.extensions&&yr(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&yr(s,d[0],r),d[0];let u=new He;r.extensions&&yr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(dh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new Ge;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],b=d[3],m=d[4],g=[];for(let v=0,y=u.length;v<y;v++){let w=u[v],M=f[v],_=p[v],S=b[v],C=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,M,_,S,C);if(A)for(let L=0;L<A.length;L++)g.push(A[L])}let x=new Mo(r,void 0,g);return qi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,F1)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new As:c.length>1?h=new He:c.length===1?h=c[0]:h=new Jt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),qi(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let d=new Ge;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new He;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(lg(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof kn||u instanceof on)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Os[r.path]===Os.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Os[r.path]){case Os.weights:h=ns;break;case Os.rotation:h=is;break;case Os.translation:case Os.scale:h=Ns;break;default:n.itemSize===1?h=ns:h=Ns;break}let d=s.interpolation!==void 0?C1[s.interpolation]:tr,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+Os[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=rf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?nf:Mh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U1(i,e,t){let n=e.attributes,s=new vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=rf(Ma[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let b=rf(Ma[u.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function fg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=sf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),qi(i,e),U1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?I1(i,e.targets,t):i})}var mg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),v=0;v<g.length;++v){var y=g.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var w=0,v=0;v<g.length;++v)x[w++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function l(g,x,v,y,w,M,_){var S=g.exports.sbrk,C=y+3&-4,A=S(C*w),L=S(M.length),U=new Uint8Array(g.exports.memory.buffer);U.set(M,L);var D=x(A,y,w,L,M.length);if(D==0&&_&&_(A,C,w),v.set(U.subarray(A,A+y*w)),S(A-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),w=d.length;w<g;++w)d[w]=f(y);for(var w=g;w<d.length;++w)d[w].object.postMessage({});d.length=g,URL.revokeObjectURL(y)}function b(g,x,v,y,w){for(var M=d[0],_=1;_<d.length;++_)d[_].pending<M.pending&&(M=d[_]);return new Promise(function(S,C){var A=new Uint8Array(v),L=++u;M.pending+=g,M.requests[L]={resolve:S,reject:C},M.object.postMessage({id:L,count:g,size:x,source:A,mode:y,filter:w},[A.buffer])})}function m(g){var x=g.data;self.ready.then(function(v){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(v,v.exports[x.mode],y,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,x,v,y,w){l(r,r.exports.meshopt_decodeVertexBuffer,g,x,v,y,r.exports[c[w]])},decodeIndexBuffer:function(g,x,v,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,x,v,y)},decodeIndexSequence:function(g,x,v,y){l(r,r.exports.meshopt_decodeIndexSequence,g,x,v,y)},decodeGltfBuffer:function(g,x,v,y,w,M){l(r,r.exports[h[w]],g,x,v,y,r.exports[c[M]])},decodeGltfBufferAsync:function(g,x,v,y,w){return d.length>0?b(g,x,v,h[y],c[w]):a.then(function(){var M=new Uint8Array(g*x);return l(r,r.exports[h[y]],M,g,x,v,r.exports[c[w]]),M})}}})();var O1=i=>{if(typeof i!="string")return i.slice();let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t},gg={},bg={};async function xg(i){let e=await window.SLAY_ASSETS,t=new yh().setMeshoptDecoder(mg),n=[],s=0,r=Object.keys(e.models).length+Object.keys(e.tex).length,a=()=>i&&i(++s/r);for(let[o,l]of Object.entries(e.tex))n.push(new Promise((c,h)=>{let d=new Image;d.onload=()=>{let u=new on(d);u.wrapS=u.wrapT=hi,u.anisotropy=8,o.endsWith("_d")&&(u.colorSpace=Nt),u.needsUpdate=!0,bg[o]=u,a(),c()},d.onerror=()=>h(new Error("texture "+o)),d.src=typeof l=="string"?"data:image/webp;base64,"+l:URL.createObjectURL(new Blob([l],{type:"image/webp"}))}));for(let[o,l]of Object.entries(e.models))n.push(t.parseAsync(O1(l).buffer,"").then(c=>{let h=[];c.scene.traverse(d=>{d.isSkinnedMesh&&h.push(d)});for(let d of h){let u=new Ue(d.geometry,d.material);u.position.copy(d.position),u.quaternion.copy(d.quaternion),u.scale.copy(d.scale),u.geometry.deleteAttribute("skinIndex"),u.geometry.deleteAttribute("skinWeight"),d.parent.add(u),d.removeFromParent()}c.scene.traverse(d=>{d.isMesh&&(d.geometry.userData.keep=1,d.castShadow=d.receiveShadow=!0,d.material.map&&(d.material.map.anisotropy=4))}),gg[o]=c.scene,a()}));await Promise.all(n),delete window.SLAY_ASSETS}function pt(i,{h:e,w:t,yaw:n=0,tint:s}={}){let r=gg[i];if(!r)throw new Error("no model "+i);let a=r.clone(!0),o=new He,l=new He;l.rotation.y=n,l.add(a),o.add(l),l.updateMatrixWorld(!0);let c=new vn().setFromObject(l),h=e?e/(c.max.y-c.min.y):t?t/(c.max.x-c.min.x):1;a.position.set(0,0,0);let d=c.getCenter(new P),u=new He;return u.add(l),l.position.set(-d.x,-c.min.y,-d.z),u.scale.setScalar(h),o.add(u),s&&a.traverse(f=>{f.isMesh&&(f.material=f.material.clone(),f.material.color.set(s))}),o}var of={};function rn(i,e=1,{tint:t,rough:n=1,normal:s=1,side:r}={}){let a=[i,e,t,n,s,r].join();if(of[a])return of[a];let o=c=>{let h=bg[i+c].clone();return h.repeat.set(1/e,1/e),h.needsUpdate=!0,h},l=o("_a");return of[a]=new Lt({map:o("_d"),normalMap:o("_n"),roughnessMap:l,roughness:n,metalness:0,color:t||"#ffffff",normalScale:new ee(s,s),side:r??jn})}var lf=(i,e)=>{let t=i.clone();return t.color.multiplyScalar(e),t};function Zt(i,e,t,n,s=0,r=0,a=0,o={}){let l=new lt(i,e,t),c=l.attributes.position,h=l.attributes.normal,d=l.attributes.uv;for(let f=0;f<c.count;f++){let p=c.getX(f)+s,b=c.getY(f)+r,m=c.getZ(f)+a;Math.abs(h.getY(f))>.5?d.setXY(f,p,m):Math.abs(h.getX(f))>.5?d.setXY(f,m,b):d.setXY(f,p,b),o.turn&&d.setXY(f,d.getY(f),d.getX(f))}let u=new Ue(l,n);return u.position.set(s,r,a),u.castShadow=o.cast??!0,u.receiveShadow=!0,u}var Sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},k1=new rs(-1,1,1,-1,0,1),cf=class extends vt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},B1=new cf,ks=class{constructor(e){this._mesh=new Ue(B1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wa=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hs.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ks(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $o=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sh=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var wh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wa(Sa),this.copyPass.material.blending=os,this.timer=new Ro}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$o!==void 0&&(a instanceof $o?n=!0:a instanceof Sh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eh=class extends ti{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _g={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ea=class i extends ti{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new ln(r,a,{type:Mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new ln(r,a,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=_g;this.highPassUniforms=hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(Sa.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader,premultipliedAlpha:!0,blending:mr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pe,this._oldClearAlpha=1,this._basic=new zt,this._fsQuad=new ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ea.BlurDirectionX=new ee(1,0);Ea.BlurDirectionY=new ee(0,1);var Qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Th=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=hs.clone(Qo.uniforms),this.material=new la({name:Qo.name,uniforms:this.uniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader}),this._fsQuad=new ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===It&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===br?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===No?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Do&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ah=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new lt;e.deleteAttribute("uv");let t=new Lt({side:un}),n=new Lt,s=new Bn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Wn(e,n,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ue(e,Ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ue(e,Ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ue(e,Ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ue(e,Ta(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ue(e,Ta(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ue(e,Ta(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ta(i){return new yo({color:0,emissive:16777215,emissiveIntensity:i})}at.lights_fragment_begin=at.lights_fragment_begin.replaceAll("RE_Direct( directLight","if ( directLight.visible ) RE_Direct( directLight");var z1=["position","normal","uv","color"];function Bs(i,{floors:e}={}){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[],r=o=>{if(!(o.userData.dyn||o!==i&&o.visible===!1)){if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&!o.material.isShaderMaterial){let l=z1.filter(h=>o.geometry.attributes[h]&&(h!=="color"||o.material.vertexColors)&&(h!=="uv"||o.material.map||o.material.normalMap||o.material.emissiveMap||o.material.roughnessMap)),c=[o.material.uuid,o.castShadow,o.receiveShadow,l.join()].join("|");n.has(c)||n.set(c,{m:o.material,c:o.castShadow,r:o.receiveShadow,need:l,l:[]}),n.get(c).l.push(o),s.push(o)}for(let l of o.children)r(l)}};r(i);let a=[];for(let{m:o,c:l,r:c,need:h,l:d}of n.values()){let u=d.map(b=>{let m=b.geometry,g=new vt;for(let y of h){let w=m.attributes[y],M=new Float32Array(w.count*w.itemSize);for(let _=0;_<w.count;_++)for(let S=0;S<w.itemSize;S++)M[_*w.itemSize+S]=w.getComponent(_,S);g.setAttribute(y,new Ft(M,w.itemSize))}let x=m.attributes.position.count;g.setIndex(m.index?Array.from(m.index.array):Array.from({length:x},(y,w)=>w));let v=t.clone().multiply(b.matrixWorld);if(v.determinant()<0){let y=g.index.array;for(let w=0;w<y.length;w+=3){let M=y[w];y[w]=y[w+1],y[w+1]=M}}return g.applyMatrix4(v),g}),f=Cd(u);if(!f)continue;let p=new Ue(f,o);p.castShadow=l,p.receiveShadow=c,a.push(p)}if(e){let o=new vn,l=new P,c=e.map(()=>[]);for(let d of s)if(d.castShadow){o.setFromObject(d).getCenter(l);let u=0;e.forEach((b,m)=>{l.y>b-.1&&(u=m)});let f=new vt,p=d.geometry;f.setAttribute("position",new Ft(Float32Array.from({length:p.attributes.position.count*3},(b,m)=>p.attributes.position.getComponent(m/3|0,m%3)),3)),f.setIndex(p.index?Array.from(p.index.array):Array.from({length:p.attributes.position.count},(b,m)=>m)),c[u].push(f.applyMatrix4(d.matrixWorld))}for(let d of a)d.castShadow=!1;let h=new zt({colorWrite:!1,depthWrite:!1,side:en});for(let d of c)if(d.length){let u=new Ue(Cd(d),h);u.castShadow=!0,u.renderOrder=-5,a.push(u)}}for(let o of s)o.removeFromParent();for(let o of a)i.add(o);return[s.length,a.length]}var En=(i,e,t)=>new P(i,e,t),Uh=(i,e,t)=>i<e?e:i>t?t:i,Rh=(i,e,t)=>i+(e-i)*t,Yn=(i,e,t)=>(t=Uh((t-i)/(e-i),0,1),t*t*(3-2*t)),zs=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function Hs(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=d=>d*d*(3-2*d),o=a(i-n),l=a(e-s),c=a(t-r),h=(d,u,f)=>d+(u-d)*f;return h(h(h(zs(n,s,r),zs(n+1,s,r),o),h(zs(n,s+1,r),zs(n+1,s+1,r),o),l),h(h(zs(n,s,r+1),zs(n+1,s,r+1),o),h(zs(n,s+1,r+1),zs(n+1,s+1,r+1),o),l),c)}var mi=(i,e,t,n,s)=>[[i+"L",e[0]==="*"?e.slice(1):e+"L",t,n,s],[i+"R",e[0]==="*"?e.slice(1):e+"R",-t,n,s]],Ai={cat:[["hips",null,0,.37,0],["spine","hips",0,.5,0],["chest","spine",0,.64,.01],["neck","chest",0,.755,.02],["head","neck",0,.82,.03],["jaw","head",0,.815,.06],...mi("arm","*chest",.125,.69,0),...mi("fore","arm",.245,.555,.02),...mi("hand","fore",.345,.43,.05),...mi("leg","*hips",.085,.33,0),...mi("shin","leg",.1,.19,.03),...mi("foot","shin",.1,.055,0),["tail0","hips",0,.36,-.11],["tail1","tail0",0,.33,-.26],["tail2","tail1",0,.4,-.4],["tail3","tail2",0,.53,-.47],["tail4","tail3",0,.67,-.46]],mouse:[["hips",null,0,.33,0],["spine","hips",0,.46,.01],["chest","spine",0,.62,.02],["neck","chest",0,.73,.03],["head","neck",0,.79,.03],["jaw","head",0,.79,.1],...mi("arm","*chest",.11,.65,.02),...mi("fore","arm",.22,.53,.04),...mi("hand","fore",.31,.42,.07),...mi("leg","*hips",.1,.27,0),...mi("shin","leg",.12,.15,.04),...mi("foot","shin",.12,.045,-.01),["tail0","hips",0,.26,-.17],["tail1","tail0",0,.16,-.34],["tail2","tail1",0,.12,-.54],["tail3","tail2",0,.16,-.74],["tail4","tail3",0,.27,-.9]]},yg={cat:[0,.8,-.38],mouse:[0,.43,-1]},Et=(i,e,t,n,s,r,a,o={})=>({bone:i,a:e,b:t||e,ra:n,rb:s??n,col:r,fur:a,k:o.k??.05,s:o.s,part:o.part||i}),gi=(i,e,t,n,s,r,a,o)=>[Et(i+"L",e,t,n,s,r,a,o),Et(i+"R",[-e[0],e[1],e[2]],t&&[-t[0],t[1],t[2]],n,s,r,a,o)],Sg={cat:[Et("hips",[0,.385,-.005],[0,.4,0],.135,.14,"fur",.034),Et("spine",[0,.43,.025],[0,.56,.02],.145,.125,"fur",.034),Et("chest",[0,.62,.01],[0,.69,0],.12,.1,"fur",.036),Et("neck",[0,.72,.01],[0,.8,.02],.078,.08,"fur",.034),...gi("leg",[.085,.33,0],[.1,.19,.035],.085,.055,"fur",.024),...gi("shin",[.1,.19,.035],[.1,.055,0],.05,.038,"fur",.02),...gi("foot",[.1,.038,-.005],[.108,.034,.115],.038,.044,"cream",.012,{k:.025}),...gi("arm",[.115,.69,0],[.245,.555,.02],.058,.044,"fur",.024),...gi("fore",[.245,.555,.02],[.345,.43,.05],.044,.036,"fur",.022),...gi("hand",[.352,.42,.055],[.385,.378,.078],.045,.04,"cream",.012,{k:.02}),Et("head",[0,.915,.02],[0,.915,.035],.158,.15,"fur",.024,{s:[1.06,.92,1]}),...[1,-1].flatMap(i=>[Et("head",[i*.075,.862,.085],null,.078,0,"fur",.026,{part:"head"}),Et("head",[i*.034,.851,.166],null,.045,0,"cream",.01,{k:.022,part:"head"}),Et("head",[i*.118,.985,.005],[i*.182,1.115,-.005],.062,.008,"fur",.01,{k:.03,s:[1,1,.4],part:"head"})]),Et("head",[0,.884,.197],null,.02,0,"nose",0,{k:.012}),Et("tail0",[0,.36,-.1],[0,.33,-.26],.045,.042,"fur",.04),Et("tail1",[0,.33,-.26],[0,.4,-.4],.042,.04,"fur",.042),Et("tail2",[0,.4,-.4],[0,.53,-.47],.04,.038,"fur",.044),Et("tail3",[0,.53,-.47],[0,.67,-.46],.038,.036,"fur",.046),Et("tail4",[0,.67,-.46],yg.cat,.036,.026,"fur",.05)],mouse:[Et("hips",[0,.31,0],[0,.33,.01],.18,.185,"fur",.024),Et("spine",[0,.4,.03],[0,.54,.03],.175,.125,"fur",.024),Et("chest",[0,.6,.02],[0,.66,.015],.11,.09,"fur",.024),Et("neck",[0,.7,.02],[0,.77,.03],.078,.085,"fur",.024),...gi("leg",[.1,.27,.01],[.12,.15,.05],.095,.058,"fur",.02),...gi("shin",[.12,.15,.05],[.12,.045,-.01],.042,.026,"pink",.004),...gi("foot",[.12,.026,-.03],[.14,.024,.16],.026,.036,"pink",0,{k:.02}),...gi("arm",[.1,.65,.02],[.22,.53,.04],.046,.034,"fur",.016),...gi("fore",[.22,.53,.04],[.31,.42,.07],.032,.022,"fur",.01),...gi("hand",[.317,.412,.075],[.347,.372,.1],.03,.026,"pink",0,{k:.015}),Et("head",[0,.86,.01],[0,.86,.04],.135,.128,"fur",.02),Et("head",[0,.85,.08],[0,.826,.25],.098,.034,"fur",.012),...[1,-1].flatMap(i=>[Et("head",[i*.05,.832,.15],null,.055,0,"fur",.014,{part:"head"}),Et("head",[i*.165,1.02,-.02],null,.125,0,"ear",.004,{k:.02,s:[1,1,.15],part:"head"})]),Et("head",[0,.842,.278],null,.025,0,"nose",0,{k:.01}),Et("tail0",[0,.27,-.14],[0,.16,-.34],.034,.022,"pink",0),Et("tail1",[0,.16,-.34],[0,.12,-.54],.022,.018,"pink",0),Et("tail2",[0,.12,-.54],[0,.16,-.74],.018,.015,"pink",0),Et("tail3",[0,.16,-.74],[0,.27,-.9],.015,.012,"pink",0),Et("tail4",[0,.27,-.9],yg.mouse,.012,.006,"pink",0)]},wg={cat:[.068,.925,.142,.053],mouse:[.078,.9,.115,.048]},Dh={cat:{c:[0,.802,.15],r:[.062,.03,.09]},mouse:{c:[0,.776,.17],r:[.042,.024,.09]}},Ch={cat:[Et("jaw",[0,.795,.06],[0,.79,.158],.052,.036,"cream",.012)],mouse:[Et("jaw",[0,.772,.08],[0,.768,.2],.042,.02,"fur",.008)]},vr={ginger:{kind:"cat",fur:"#c07a35",dark:"#6a3412",cream:"#f0dcbc",pink:"#d98a86",nose:"#c96f6a",ear:"#d98a86",iris:"#d9c21a",hat:"#8e1018",stripes:1},smoke:{kind:"cat",fur:"#5b5f66",dark:"#1d1f24",cream:"#c9ccd0",pink:"#b08080",nose:"#5a4040",ear:"#b08080",iris:"#7fc94a",hat:"#8e1018",stripes:1},boss:{kind:"cat",fur:"#2a2524",dark:"#0f0c0c",cream:"#d8d2c8",pink:"#8a5a5a",nose:"#33201f",ear:"#8a5a5a",iris:"#ff8a1a",hat:"#a00c16",stripes:.3},grey:{kind:"mouse",fur:"#8d8682",dark:"#5d5753",cream:"#d9d2ca",pink:"#d59a92",nose:"#c66f6c",ear:"#d3a096",iris:"#1b0f08",hat:"#14532d",stripes:0},brown:{kind:"mouse",fur:"#7a5230",dark:"#4a2f1a",cream:"#dcc3a0",pink:"#d59a92",nose:"#b5605e",ear:"#c98f82",iris:"#1b0f08",hat:"#1d3f8a",stripes:0}},mf=(i,e,t,n)=>{let s=i.a[0],r=i.a[1],a=i.a[2],o=1,l=1,c=1,h=1;i.s&&([o,l,c]=i.s,h=Math.min(o,l,c));let d=(e-s)/o,u=(t-r)/l,f=(n-a)/c,p=(i.b[0]-s)/o,b=(i.b[1]-r)/l,m=(i.b[2]-a)/c,g=p*p+b*b+m*m,x=g?Uh((d*p+u*b+f*m)/g,0,1):0,v=d-p*x,y=u-b*x,w=f-m*x;return(Math.sqrt(v*v+y*y+w*w)-(i.ra+(i.rb-i.ra)*x))*(i.s?Rh(h,1,.35):1)};function el(i,e){return(t,n,s)=>{let r=9;for(let a of i){let o=mf(a,t,n,s);if(o>r+a.k)continue;let l=Math.max(0,a.k-Math.abs(r-o))/a.k;r=Math.min(r,o)-l*l*a.k*.25}if(e){let a=e.c,o=e.r,l=Math.hypot((t-a[0])/o[0],(n-a[1])/o[1],(s-a[2])/o[2]);r=Math.max(r,-(l-1)*o[1])}return r}}function Ph(i,e){let t=[9,9,9],n=[-9,-9,-9];for(let s of i)for(let[r,a]of[[s.a,s.ra],[s.b,s.rb]])for(let o=0;o<3;o++)t[o]=Math.min(t[o],r[o]-a-e),n[o]=Math.max(n[o],r[o]+a+e);return[t,n]}function Ih(i,e,t,n){let s=[0,1,2].map(b=>Math.ceil((t[b]-e[b])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=(b,m,g)=>b+r*(m+a*g);for(let b=0;b<o;b++)for(let m=0;m<a;m++)for(let g=0;g<r;g++)l[c(g,m,b)]=i(e[0]+g*n,e[1]+m*n,e[2]+b*n);let h=new Int32Array(l.length).fill(-1),d=[],u=[],f=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let b=0;b<o-1;b++)for(let m=0;m<a-1;m++)for(let g=0;g<r-1;g++){let x=[],v=0;for(let S=0;S<8;S++)x[S]=l[c(g+(S&1),m+(S>>1&1),b+(S>>2))],x[S]<0&&(v|=1<<S);if(!v||v===255)continue;let y=0,w=0,M=0,_=0;for(let[S,C]of f)if(x[S]<0!=x[C]<0){let A=x[S]/(x[S]-x[C]);y+=Rh(S&1,C&1,A),w+=Rh(S>>1&1,C>>1&1,A),M+=Rh(S>>2,C>>2,A),_++}h[c(g,m,b)]=d.length/3,d.push(e[0]+(g+y/_)*n,e[1]+(m+w/_)*n,e[2]+(b+M/_)*n)}let p=(b,m,g,x,v)=>{b<0||m<0||g<0||x<0||(v?u.push(b,g,m,m,g,x):u.push(b,m,g,m,x,g))};for(let b=1;b<o-1;b++)for(let m=1;m<a-1;m++)for(let g=1;g<r-1;g++){let x=l[c(g,m,b)]<0;x!==l[c(g+1,m,b)]<0&&p(h[c(g,m-1,b-1)],h[c(g,m,b-1)],h[c(g,m-1,b)],h[c(g,m,b)],!x),x!==l[c(g,m+1,b)]<0&&p(h[c(g-1,m,b-1)],h[c(g,m,b-1)],h[c(g-1,m,b)],h[c(g,m,b)],x),x!==l[c(g,m,b+1)]<0&&p(h[c(g-1,m-1,b)],h[c(g,m-1,b)],h[c(g-1,m,b)],h[c(g,m,b)],!x)}return{pos:new Float32Array(d),idx:u}}function Lh(i,e,t,n){let s=i.attributes.position,r=s.count,a=new Float32Array(r*3),o=new Float32Array(r),l=new Uint16Array(r*4),c=new Float32Array(r*4),h=.004;for(let d=0;d<r;d++){let u=s.getX(d),f=s.getY(d),p=s.getZ(d),b=En(t(u+h,f,p)-t(u-h,f,p),t(u,f+h,p)-t(u,f-h,p),t(u,f,p+h)-t(u,f,p-h)).normalize();a.set([b.x,b.y,b.z],d*3);let m=0,g=0,x={};for(let _ of e){let S=Math.max(0,mf(_,u,f,p)),C=Math.exp(-S*90);m+=C*_.fur,g+=C;let A=Math.exp(-S*42);x[_.bone]=Math.max(x[_.bone]||0,A)}let v=wg[e===Sg.mouse||e.some(_=>_.col==="ear")?"mouse":"cat"],y=Math.hypot(Math.abs(u)-v[0],f-v[1],p-v[2]);o[d]=(g?m/g:0)*Yn(v[3]*1.05,v[3]*1.75,y);let w=Object.entries(x).sort((_,S)=>S[1]-_[1]).slice(0,4),M=w.reduce((_,S)=>_+S[1]**2,0)||1;w.forEach(([_,S],C)=>{l[d*4+C]=n.indexOf(_),c[d*4+C]=S*S/M})}return i.setAttribute("normal",new Ft(a,3)),i.setAttribute("fur",new Ft(o,1)),i.setAttribute("skinIndex",new Ft(l,4)),i.setAttribute("skinWeight",new Ft(c,4)),i}function tl(i){let e=new vt;return e.setAttribute("position",new Ft(i.pos,3)),e.setIndex(i.idx),e}function hf(i,e,t,n){let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*3),o=Object.fromEntries(["fur","dark","cream","pink","nose","ear"].map(u=>[u,new pe(t[u])])),l=t.kind==="cat",c=new pe,h=new pe;for(let u=0;u<s.count;u++){let f=s.getX(u),p=s.getY(u),b=s.getZ(u),m=r.getZ(u),g=0;c.setRGB(0,0,0);let x=null,v=9;for(let S of e){let C=Math.max(0,mf(S,f,p,b)),A=Math.exp(-C*130);C<v&&(v=C,x=S),g+=A,h.copy(o[S.col==="ear"?m>.1?"ear":"fur":S.col]),c.r+=h.r*A,c.g+=h.g*A,c.b+=h.b*A}c.multiplyScalar(1/g);let y=Hs(f*9,p*9,b*9),w=Hs(f*60,p*60,b*60),M=0;if(x.col==="fur"||x.col==="ear"){if(l&&t.stripes){let C=/arm|fore|leg|shin/.test(x.bone),A=/tail/.test(x.bone),L=x.bone==="head";L?M=p>.93&&b>-.05?Yn(.25,.75,Math.sin(f*105+(y-.5)*2))*Yn(.93,.97,p):Yn(.5,.9,Math.sin(p*85+y*4))*Yn(.07,.14,Math.abs(f)):C?M=Yn(.3,.8,Math.sin((p-Math.abs(f)*.4)*75+y*3)):A?M=Yn(.1,.6,Math.sin((p*.7-b)*42)):M=Yn(.25,.75,Math.sin(p*52+Math.abs(f)*14+y*4))*Yn(.06,0,b),L&&b>.1&&Math.abs(f)>.05&&p<.9&&p>.84&&(M*=.3),A&&p>.76&&(M=1),c.lerp(o.dark,M*t.stripes*.85),L&&m>.25&&p>1&&Math.abs(f)>.085&&c.lerp(o.pink,.75)}else c.lerp(o.dark,Yn(.05,-.12,b)*.55);let S=Yn(.1,.06,Math.abs(f))*Yn(.3,.7,m)*Yn(.26,.34,p)*Yn(.78,.7,p)*(/hips|spine|chest|neck/.test(x.bone)?1:0);c.lerp(o.cream,S)}let _=.82+w*.36;c.multiplyScalar(_),n&&Math.hypot((f-n.c[0])/n.r[0],(p-n.c[1])/n.r[1],(b-n.c[2])/n.r[2])<1.12&&c.setRGB(.13,.012,.015),a.set([c.r,c.g,c.b],u*3)}let d=i.clone();return d.setAttribute("color",new Ft(a,3)),d}function H1(i,e,t,n){let[s,r]=Ph(e,.02),a=.0085,o=Math.ceil((r[1]-s[1])/a),l=Math.ceil((r[2]-s[2])/a),c=[],h=[],d=[],u=new Map,f=Ai[i],p=v=>f.find(y=>y[0]===v),b=["hips","spine","chest","neck","head"].map(p).map(v=>[v[3],v[4]-.045]),m=(v,y)=>{let w=v*4096+y;if(u.has(w))return u.get(w);let M=s[1]+v*a,_=s[2]+y*a,S=t(0,M,_);if(S>0){let k=(t(0,M+.003,_)-t(0,M-.003,_))/.006,Q=(t(0,M,_+.003)-t(0,M,_-.003))/(2*.003),j=k*k+Q*Q||1;M-=k*S/j,_-=Q*S/j,S=0}let C=-S,A=new pe,L=Hs(M*60,_*60,3),U=p("head")[3]+.075,D=M>p("head")[3]+.01,O=9;for(let K=0;K<4;K++){let[k,Q]=b[K],[j,ne]=b[K+1],ce=Uh(((M-k)*(j-k)+(_-Q)*(ne-Q))/((j-k)**2+(ne-Q)**2),0,1);O=Math.min(O,Math.hypot(M-k-(j-k)*ce,_-Q-(ne-Q)*ce))}C<.008?A.set("#e9b9a2"):C<.018?A.set("#e8c98d"):D&&Math.hypot(M-.93,_-.005)<.122?C<.034?A.set("#f1e8d2"):A.set(Hs(M*45,_*45,1)>.5?"#d99a9a":"#b86d72"):O<.02?A.set(Math.sin(M*170)>-.3?"#f1e8d2":"#a03030"):C>.045&&M<p("chest")[3]+.02?A.set(L>.55?"#c96a5e":L>.4?"#8d2f3a":"#6e1420"):A.set(L>.5?"#a01620":"#7d0d16");let q=c.length/3;return c.push(0,M,_),h.push(A.r,A.g,A.b),u.set(w,q),q};for(let v=0;v<o;v++)for(let y=0;y<l;y++){let w=s[1]+(v+.5)*a,M=s[2]+(y+.5)*a;if(t(0,w,M)<a*.3){let _=m(v,y),S=m(v+1,y),C=m(v,y+1),A=m(v+1,y+1);d.push(_,S,C,S,A,C)}}let g=tl({pos:new Float32Array(c),idx:d});g.setAttribute("color",new Ft(new Float32Array(h),3)),Lh(g,e,t,n);let x=g.attributes.normal;for(let v=0;v<x.count;v++)x.setXYZ(v,1,0,0);return g}var gf={value:new pe("#5a0207")};function Nh(i,e,t,n={}){let s=new Lt({vertexColors:!0,roughness:e?.92:.8,metalness:0,side:t??jn,...n});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,i,{uShell:{value:e}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float fur; varying vec3 vB; varying float vF; uniform float uShell, uLen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vB = position; vF = fur; transformed += normal * fur * uShell * uLen; transformed.y -= fur * uShell * uShell * .35 * uLen;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vB; varying float vF; uniform float uShell, uGore, uBurn, uHole, uGlow, uSeam; uniform vec3 uGoreC, uHoleC;
      float hh(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float nn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
      if (uHole > 0. && length((vB.xy - uHoleC.xy)) < uHole) discard;
      if (uShell > 0.) { if (vF < .003) discard; vec3 q = vB * 135.; vec3 c = floor(q), f = fract(q) - .5; float r = hh(c + 7.), o = hh(c + 3.) - .5; float d = length(f - vec3(o, hh(c + 1.) - .5, hh(c + 5.) - .5) * .5); if (r < uShell * .85 || d > .62 * (1.08 - uShell)) discard; diffuseColor.rgb *= mix(.5, 1.25, uShell) * (.8 + .4 * r); }
      else diffuseColor.rgb *= vF > .003 ? .42 : 1.;
      float wet = 0.; if (uGore > 0.) { float g = nn(vB * 13. + 2.) * .65 + nn(vB * 38.) * .35; wet = smoothstep(1. - uGore * .75, 1.06 - uGore * .75, g + .12); diffuseColor.rgb = mix(diffuseColor.rgb, uGoreC, wet * .85); }
      if (uSeam > 0. && abs(vB.x) < .0075 && vB.z > -.02 && vB.y > mix(1.15, .22, uSeam)) { diffuseColor.rgb = uGoreC * 3.; wet = 1.; }
      float ember = 0.; if (uBurn > 0.) { float g = nn(vB * 22.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012,.01,.01) + .02 * g, uBurn); ember = smoothstep(.7, .86, nn(vB * 34. + 9.) * .75 + nn(vB * 90.) * .25) * uBurn; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .3, wet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(1.6,.32,.03) * ember * uGlow;`)},s.customProgramCacheKey=()=>"skin"+(t??0)+(n.clippingPlanes?"c":""),s}var us=(i,e=.6,t={})=>new Lt({color:i,roughness:e,...t}),uf={};function vg(i,e){let t=i+e;if(uf[t])return uf[t];let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.fillStyle=e?"#f3ecd8":"#efe9e2",s.fillRect(0,0,256,128),s.strokeStyle="rgba(170,40,30,.35)";for(let o=0;o<26;o++){s.beginPath();let l=o/26*6.28;s.moveTo(64+Math.cos(l)*60,64+Math.sin(l)*60),s.lineTo(64+Math.cos(l+.1)*34,64+Math.sin(l+.1)*34),s.stroke()}let r=s.createRadialGradient(64,64,4,64,64,e?33:30);r.addColorStop(0,i),r.addColorStop(.75,i),r.addColorStop(1,"#1a1206"),s.fillStyle=r,s.beginPath(),s.arc(64,64,e?33:30,0,7),s.fill(),s.fillStyle="#050304",s.beginPath(),e?s.ellipse(64,64,8,27,0,0,7):s.arc(64,64,22,0,7),s.fill();let a=new qn(n);return a.colorSpace=Nt,uf[t]=a}function bf(i){let e=new He,t=[];for(let c=0;c<=14;c++){let h=c/14;t.push(new ee(.128*(1-h)**.75+.012,h*.3))}let n=new hr(t,22),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getY(c),d=h/.3,u=d*d;s.setXYZ(c,s.getX(c)+u*.03+(Hs(s.getX(c)*30,h*30,1)-.5)*.012,h*(1-u*.55)+(Hs(h*25,s.getZ(c)*25,4)-.5)*.012,s.getZ(c)-u*.17)}n.computeVertexNormals();let r=new Ue(n,us(i,.95));r.castShadow=!0,e.add(r);let a=(c,h)=>{let d=c.attributes.position,u=En(),f=c.attributes.normal;for(let p=0;p<d.count;p++){u.fromBufferAttribute(d,p);let b=(Hs(u.x*120+5,u.y*120,u.z*120)-.35)*h;d.setXYZ(p,u.x+f.getX(p)*b,u.y+f.getY(p)*b,u.z+f.getZ(p)*b)}return c.computeVertexNormals(),new Ue(c,us("#f1ece2",1))},o=a(new cn(.132,.03,20,90),.034);o.rotation.x=Math.PI/2,o.castShadow=!0,e.add(o);let l=a(new et(.04,26,20),.03);return l.position.set(.03,.13,-.18),e.add(l),Bs(e),e}function Mg(i,e,t=.014){let n=e.clone().sub(i),s=n.length(),r=new He,a=Ri,o=new Ue(new rt(t,t,s*.9,8),a);o.position.y=s/2,r.add(o);for(let l of[.03*s,s*.97])for(let c of[-1,1]){let h=new Ue(new et(t*1.25,8,6),a);h.position.set(c*t*.8,l,0),r.add(h)}return r.quaternion.setFromUnitVectors(En(0,1,0),n.normalize()),r.position.copy(i),r}var Ri=us("#e9dfc6",.55,{emissive:"#e9dfc6",emissiveIntensity:.05}),jE=us("#7a0a12",.3);function Eg(i){let e=new es(i,24,0),t=new _o(1e-4,i,26,7),n=t.attributes.position,s=[];for(let r=0;r<n.count;r++){let a=Math.hypot(n.getX(r),n.getY(r))/i,o=new pe(a<.3?"#f1e8d2":a<.36?"#a03030":a>.9?"#e8b59c":Hs(n.getX(r)*90,n.getY(r)*90,2)>.5?"#9d1420":"#74101a");s.push(o.r,o.g,o.b),n.setZ(r,(1-a*a)*i*.28)}return e.dispose(),t.setAttribute("color",new Ve(s,3)),t.computeVertexNormals(),t}var Oh=new Lt({vertexColors:!0,roughness:.28,side:en}),df={};function Ra(i){if(df[i])return df[i];let e=Sg[i],t=Ai[i].map(u=>u[0]),n=el(e,Dh[i]),[s,r]=Ph(e,.02),a=Lh(tl(Ih(n,s,r,.0165)),e,n,t),o=el(Ch[i]),l=Ph(Ch[i],.015),c=Lh(tl(Ih(o,...l,.011)),Ch[i],o,["jaw"]),h={blobs:e,order:t,geo:a,jaw:c,f:n,cut:H1(i,e,el(e),t),bits:{}},d=(u,f,p=[])=>{let b=[...e.filter(f),...p],m=el(b,u==="head"?Dh[i]:null),g=Ph(b,.02),x=Lh(tl(Ih(m,...g,.0165)),b,m,t);h.bits[u]={geo:x,blobs:b}};return d("head",u=>u.bone==="head"),d("arm",u=>/^(fore|hand)L/.test(u.bone)),d("leg",u=>/^(shin|foot|leg)L/.test(u.bone)),d("tail",u=>/^tail/.test(u.bone)),df[i]=h}var ff={},Fh=(i,e)=>{let t=i+e;if(ff[t])return ff[t];let n=vr[i],s=Ra(n.kind);return ff[t]=e==="body"?hf(s.geo,s.blobs,n,Dh[n.kind]):e==="jaw"?hf(s.jaw,Ch[n.kind],n):hf(s.bits[e].geo,s.bits[e].blobs,n,e==="head"?Dh[n.kind]:null)},Tg=()=>({uLen:{value:1},uGore:{value:0},uBurn:{value:0},uGlow:{value:1},uHole:{value:0},uSeam:{value:0},uHoleC:{value:En(0,.5,0)},uGoreC:gf});function Ag(i,e,t,n={}){let s=i.kind==="cat",r=(y,w,M,_,S)=>(y.position.set(w-S[0],M-S[1],_-S[2]),y),a=Ai[i.kind].find(y=>y[0]==="head").slice(2),o=Ai[i.kind].find(y=>y[0]==="jaw").slice(2),l={eyes:[],lids:[],lidMat:null},[c,h,d,u]=wg[i.kind],f=new et(u,24,18),p=new et(u*1.09,20,10,0,Math.PI*2,0,Math.PI/2),b=us(i.fur,.9);b.color.multiplyScalar(.62),l.lidMat=b,b.userData.c=b.color.clone();for(let y of[1,-1]){let w=new Ue(f,new hn({map:vg(i.iris,s),roughness:.12,clearcoat:1,clearcoatRoughness:.05,emissive:new pe(i.iris),emissiveMap:vg(i.iris,s),emissiveIntensity:.06}));r(w,y*c,h,d,a),w.rotation.set(-.04,y*(s?.16:.5),0);let M=new He;M.position.copy(w.position),w.position.set(0,0,0),M.add(w),e.add(M),w.userData.y0=w.rotation.y;let _=new Ue(p,b),S=new Ue(p,b),C=new He,A=new He;C.add(_),A.add(S),S.rotation.x=Math.PI,C.rotation.y=A.rotation.y=y*(s?.16:.45),M.add(C,A),l.eyes.push(w),l.lids.push({U:C,D:A,d:y})}let m=us("#f4eedc",.25),g=(y,w,M,_,S,C,A,L)=>{let U=new Ue(new di(S,C,8),m);r(U,w,M,_,A),L||(U.rotation.x=Math.PI),y.add(U)};if(s)for(let y of[1,-1]){g(e,y*.032,.817,.176,.009,.042,a),g(t,y*.024,.826,.165,.007,.03,o,1);for(let w of[.013,0])g(e,y*w,.824,.186,.005,.014,a)}else for(let y of[1,-1]){let w=new Ue(new lt(.017,.044,.008),us("#efe0b0",.3));r(w,y*.0095,.783,.252,a),e.add(w)}let x=new Ue(new et(.03,14,10),us("#b8434e",.35));x.scale.set(s?.95:.6,.35,1.8),r(x,0,s?.822:.792,s?.12:.16,o),t.add(x),l.tongue=x;let v=us(s?"#f7f3ea":"#3a3330",.5);for(let y of[1,-1])for(let w=0;w<5;w++){let M=(s?.19:.15)*(.8+w%3*.12),_=new Ue(new rt(6e-4,.0018,M,4),v),S=En(y,(w-2)*.14-.05,-.12+w%2*.12).normalize();_.quaternion.setFromUnitVectors(En(0,1,0),S),r(_,y*(s?.055:.035),(s?.855:.835)+(w-2)*.006,s?.185:.235,a),_.position.addScaledVector(S,M/2),e.add(_)}for(let y of[e,t]){let w=new He;for(let M of[...y.children])M.isMesh&&M!==x&&w.add(M);Bs(w),y.add(w)}return l}var pf=9,Aa=class{constructor(e,t={}){let n=this.L=vr[e],s=this.kind=n.kind,r=Ra(s);this.look=e,this.root=new He,this.body=new He,this.root.add(this.body),this.size=(s==="cat"?.98:.6)*(t.size||1),this.body.scale.setScalar(this.size);let a=this.b={},o=Ai[s].map(([b,m,g,x,v])=>{let y=new As;y.name=b;let w=m&&Ai[s].find(M=>M[0]===m);return y.position.set(g-(w?w[2]:0),x-(w?w[3]:0),v-(w?w[4]:0)),a[b]=y,(m?a[m]:this.body).add(y),y.userData.rest=y.position.clone(),y});this.body.scale.setScalar(1),this.root.updateMatrixWorld(!0);let l=this.skel=new sr(o);this.body.scale.setScalar(this.size),this.u=Tg(),this.planes=t.clip?[new $n]:null;let c=this.planes?{clippingPlanes:this.planes,clipShadows:!0}:{};this.meshes=[];let h=(b,m,g)=>{for(let x=0;x<=pf;x+=m?1:3){let v=m?new Ts(b,Nh(this.u,x/pf,void 0,c)):new Ue(b,Nh(this.u,x/pf,void 0,c));m&&(v.bind(l,new Ge),v.frustumCulled=!1),v.castShadow=x===0,v.receiveShadow=!0,g.add(v),this.meshes.push(v)}};h(Fh(e,"body"),!0,this.body);let d=Ai[s].find(b=>b[0]==="jaw"),u=new He;u.position.set(-d[2],-d[3],-d[4]),a.jaw.add(u),h(Fh(e,"jaw"),!1,u),this.face=Ag(n,a.head,a.jaw),this.hat=bf(n.hat);let f=s==="cat"?[0,1.048-.82,-.02]:[0,.97-.79,-.015];a.head.scale.setScalar(this.hs=s==="cat"?1.16:1.12),this.hat.position.set(...f),this.hat.rotation.set(-.16,0,.1),this.hat.scale.setScalar(s==="cat"?.8:.74),a.head.add(this.hat),this.planes&&(this.cut=new Ts(r.cut,new Lt({color:"#a89090",vertexColors:!0,roughness:.62,envMapIntensity:.5,side:en})),this.cut.bind(l,new Ge),this.cut.frustumCulled=!1,this.body.add(this.cut),this.body.traverse(b=>{b.material&&!b.material.clippingPlanes&&b!==this.cut&&(b.material=b.material.clone(),b.material.clippingPlanes=this.planes)})),this.stumps={};let p=(b,m,g,x,v)=>{let y=new Ue(Eg(x),Oh);y.position.set(...g),y.quaternion.setFromUnitVectors(En(0,0,1),En(...v).normalize()),y.visible=!1,a[m].add(y),this.stumps[b]=y};p("head","neck",[0,.035,0],.085,[0,1,.12]),p("armL","chest",[.14,.04,0],.056,[1,-.6,0]),p("armR","chest",[-.14,.04,0],.056,[-1,-.6,0]),this.bonesOnly=this.makeBones(s),this.bonesOnly.forEach(b=>b.visible=!1),this.tube=new Ue(new rt(.105,.105,.34,28,1,!0),new Lt({color:"#7a0a12",roughness:.25,side:un})),this.tube.rotation.x=Math.PI/2,this.tube.position.set(0,.06,0),this.tube.visible=!1,a.spine.add(this.tube),this.grip=new He,a.handR.add(this.grip),this.cur={},this.yaw=0,this.t=Math.random()*9,this.blink=2,this.lost={}}makeBones(e){let t=this.b,n=[],s=f=>{let p=Ai[e].find(b=>b[0]===f);return En(p[2],p[3],p[4])},r=(f,p,b)=>{let m=s(f),g=Mg(En(0,0,0),(p instanceof P?p:s(p)).clone().sub(m),b);t[f].add(g),n.push(g)};for(let f of["L","R"])r("arm"+f,"fore"+f),r("fore"+f,"hand"+f,.012),r("leg"+f,"shin"+f,.017),r("shin"+f,"foot"+f,.013),r("foot"+f,s("foot"+f).add(En(0,-.02,.12)),.011),r("hand"+f,s("hand"+f).add(En(f==="L"?.04:-.04,-.05,.02)),.01);r("hips","spine",.02),r("spine","chest",.02),r("chest","neck",.02),r("neck","head",.018);for(let f=0;f<4;f++)r("tail"+f,"tail"+(f+1),.009);for(let f=0;f<4;f++){let p=new Ue(new cn(.092-f*.008,.009,6,22),Ri);p.rotation.x=Math.PI/2-.15,p.scale.set(1,.75,1),p.position.set(0,-.04+f*.035,.02),t.chest.add(p),n.push(p)}let a=el([Et("h",[0,.92,.01],null,.125,0,"fur",0),Et("h",[0,.855,.1],[0,.85,.16],.06,.042,"fur",0)]),o=(f,p,b)=>Math.max(a(f,p,b),-(Math.hypot(Math.abs(f)-.056,p-.915,b-.125)-.042),-(Math.hypot(f,p-.872,b-.2)-.016)),l=e==="cat"?0:-.05,c=tl(Ih(o,[-.16,.77,-.15],[.16,1.08,.24],.014));c.computeVertexNormals();let h=new Ue(c,Ri),d=Ai[e].find(f=>f[0]==="head");h.position.set(0,-d[3]+l,-d[4]),t.head.add(h),n.push(h),this.skullGeo=c;let u=Mg(En(0,-.02,0),En(0,-.025,.11),.014);return t.jaw.add(u),n.push(u),n}lose(e){this.lost[e]=1,this.stumps[e]&&(this.stumps[e].visible=!0)}reset(){this.lost={},Object.values(this.stumps).forEach(e=>e.visible=!1),this.xray(!1),this.hat.visible=!0,this.tube.visible=!1,this.u.uBurn.value=0,this.u.uHole.value=0,this.u.uSeam.value=0,this.u.uLen.value=1,this.body.scale.setScalar(this.size),this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.root.visible=!0,this.root.rotation.set(0,0,0),this.cur={};for(let e in this.b)this.b[e].scale.setScalar(e==="head"?this.hs:1)}xray(e){this._x!==e&&(this._x=e,this.meshes.forEach(t=>t.visible=!e),this.face.eyes.forEach(t=>t.parent.visible=!e),this.bonesOnly.forEach(t=>t.visible=e))}hole(e){this.u.uHole.value=e,this.u.uHoleC.value.set(0,this.kind==="cat"?.555:.5,0),this.tube.visible=e>0}pose(e,t,n=16){this.t+=t;let s=this.cur,r=1-Math.exp(-n*t),a=this.t,o={hipY:0,hipX:0,hipY2:0,hipZ:0,spX:0,spY:0,spZ:0,chX:0,hdX:0,hdY:0,hdZ:0,jaw:0,lid:.3,tilt:0,aLx:0,aLz:-.55,aLy:0,eL:-.35,aRx:0,aRz:-.55,aRy:0,eR:-.35,lLx:0,lLz:0,kL:0,fL:0,lRx:0,lRz:0,kR:0,fR:0,tail:0,tlX:0,look:0};for(let f in o){let p=e[f]??o[f];s[f]=s[f]===void 0?p:s[f]+(p-s[f])*r}let l=this.b,c=(f,p,b=0,m=0)=>l[f].rotation.set(p,b,m),h=l.hips.userData.rest;l.hips.position.set(h.x,h.y+s.hipY,h.z),c("hips",s.hipX,s.hipY2,s.hipZ),c("spine",s.spX*.5,s.spY*.5,s.spZ*.5),c("chest",s.spX*.5+s.chX+Math.sin(a*2.2)*.015,s.spY*.5,s.spZ*.5),c("neck",s.hdX*.35,s.hdY*.35,s.hdZ*.3),c("head",s.hdX*.65,s.hdY*.65,s.hdZ*.7),c("jaw",s.jaw),c("armL",s.aLx,s.aLy,s.aLz),c("armR",s.aRx,-s.aRy,-s.aRz),c("foreL",s.eL),c("foreR",s.eR),c("legL",s.lLx,0,s.lLz),c("legR",s.lRx,0,-s.lRz),c("shinL",s.kL),c("shinR",s.kR),c("footL",s.fL),c("footR",s.fR);for(let f=0;f<5;f++)c("tail"+f,s.tlX*(f?.5:1)+Math.sin(a*3-f*.8)*.06,Math.sin(a*2.6-f*.7)*(.12+f*.06)*(1+s.tail*2));for(let f in this.lost)l[f==="head"?"head":f].scale.setScalar(.001);this.face.lidMat.color.copy(this.face.lidMat.userData.c).multiplyScalar(1-.96*this.u.uBurn.value),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*4);let d=e.shut||this.blink<0&&!e.wide?1:0,u=d?0:1-Uh(s.lid,0,1);for(let{U:f,D:p,d:b}of this.face.lids)f.rotation.x=-u*1.25+.08,f.rotation.z=s.tilt*b,p.rotation.x=u*.85;for(let f of this.face.eyes)f.rotation.y=f.userData.y0+s.look*.4;this.face.tongue&&(this.face.tongue.scale.z=e.tongue?3:1.8)}clipTo(e){this.root.updateMatrixWorld(!0);let t=this.body.matrixWorld,n=En(e,0,0).transformDirection(t),s=En(0,0,0).applyMatrix4(t);this.planes[0].setFromNormalAndCoplanarPoint(n,s)}copyPose(e){for(let t in e.b)this.b[t].quaternion.copy(e.b[t].quaternion),this.b[t].position.copy(e.b[t].position);this.u.uGore.value=e.u.uGore.value}};function Rg(i,e){let t=new He,n=vr[i],s=Ra(n.kind),r=Fh(i,e);r.computeBoundingBox();let a=r.boundingBox.getCenter(En()),o=Tg(),l=new He;o.uGore.value=.45,l.position.copy(a).negate();for(let d=0;d<=4;d++){let u=new Ue(r,Nh(o,d/4));u.castShadow=!d,l.add(u)}t.add(l);let c=(d,u,f,p,b)=>{let m=new Ue(Eg(p),Oh);m.position.set(d,u,f),m.quaternion.setFromUnitVectors(En(0,0,1),En(...b).normalize()),l.add(m)},h=n.kind==="cat";if(e==="head"){let d=new He,u=new He,f=Ai[n.kind].find(g=>g[0]==="head"),p=Ai[n.kind].find(g=>g[0]==="jaw");d.position.set(f[2],f[3],f[4]),u.position.set(p[2],p[3],p[4]),l.add(d,u);let b=Ag(n,d,u);for(let{U:g,D:x,d:v}of b.lids)g.rotation.x=-.95,g.rotation.z=-.25*v,x.rotation.x=.8;b.eyes.forEach((g,x)=>g.rotation.y+=x?.5:-.5),b.tongue.scale.z=3,u.rotation.x=.5;let m=new He;m.position.copy(u.position).negate(),u.add(m);for(let g=0;g<3;g++)m.add(new Ue(Fh(i,"jaw"),Nh(o,g/3)));c(0,h?.79:.75,.01,.08,[0,-1,-.1])}else e==="arm"?c(h?.235:.21,h?.568:.54,.02,.042,[-.7,.7,0]):e==="leg"?c(.085,h?.4:.34,0,.07,[0,1,0]):c(0,h?.37:.28,-.06,.042,[0,0,1]);return t.scale.setScalar(h?.98:.6),t.userData.look=i,t}var G1=[696,543,390,237],bt=i=>(i-640)/100,Ct=i=>(696-i)/100,Ut=-1.46,Sr=.55,Mr=-.16,Me=(i,e)=>i+Math.random()*(e-i),nl=i=>i[Math.random()*i.length|0],Tt=(i,e,t)=>new P(i,e,t),V1=["#780a0e","#66060a","#8a0d12","#560408"],Cg=["#ff7fa8","#ffd166","#6fe0b0","#7cc8f0","#ffffff"],wf=[],xf=G1.map(Ct),_f=(i,e,t)=>{if(t>Sr)return Mr;for(let n=3;n>=0;n--)if(e>=xf[n]-.05&&Math.abs(i)<(n===3?5.6:6)){if(t>-.3&&t<.32&&wf.some(s=>s[0]===n&&i>s[1]&&i<s[2]))continue;return xf[n]}return Mr};function W1(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#fff";for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=s*256+128,a=n*256+(n===3?62:128),o=n===3?38:Me(44,60);e.beginPath();for(let l=0;l<=40;l++){let c=l/40*6.283,h=o*(1+.22*Math.sin(c*3+s*2+n)+.16*Math.sin(c*7+s)+Me(-.06,.06));e.lineTo(r+Math.cos(c)*h,a+Math.sin(c)*h)}e.fill();for(let l=0;l<26;l++){let c=Me(0,6.28),h=Me(o,n===3?58:112),d=Me(1.5,9)*(1.3-h/130);e.beginPath(),e.ellipse(r+Math.cos(c)*h,a+Math.sin(c)*h,Math.max(.8,d*1.5),Math.max(.8,d),c,0,7),e.fill(),Math.random()<.4&&(e.lineWidth=d*.8,e.strokeStyle="#fff",e.beginPath(),e.moveTo(r+Math.cos(c)*o*.8,a+Math.sin(c)*o*.8),e.lineTo(r+Math.cos(c)*h,a+Math.sin(c)*h),e.stroke())}if(n===3)for(let l=0;l<6;l++){let c=r+Me(-34,34),h=Me(40,150),d=Me(3,7);e.beginPath(),e.roundRect(c-d/2,a,d,h,d/2),e.fill(),e.beginPath(),e.arc(c,a+h,d*.85,0,7),e.fill()}}let t=new qn(i);return t.anisotropy=4,t}var Bh=new Ge,zh=new bn,Pg=Tt(1,1,1),kh=Tt(0,0,0),Hh=Tt(0,1,0),yf=new pe,vf=class{constructor(e,t=900){this.max=t,this.n=0,this.live=[];let n=new An(1,1);this.cell=new ui(new Float32Array(t*2),2),n.setAttribute("cell",this.cell);let s=new Lt({alphaMap:W1(),transparent:!0,depthWrite:!1,roughness:.22,envMapIntensity:1.6,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = (uv + cell) * .25;`)},this.mesh=new Wn(n,s,t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.setColorAt(0,yf.set("#fff")),this.mesh.renderOrder=2,e.add(this.mesh)}add(e,t,n,s,r={}){let a=this.n++%this.max,o=r.wall;this.mesh.count=Math.min(this.n,this.max),this.cell.setXY(a,Math.random()*4|0,o?0:1+(Math.random()*3|0)),this.cell.needsUpdate=!0,zh.setFromUnitVectors(Tt(0,0,1),t);let l=zh.clone().multiply(new bn().setFromAxisAngle(Tt(0,0,1),o?0:Me(0,6.28)));this.mesh.setColorAt(a,yf.set(s)),this.mesh.instanceColor.needsUpdate=!0;let c={i:a,p:e.clone().addScaledVector(t,.003+a%40*12e-5),q:l,s:n,grow:r.grow||.12,t:0,wall:o};this.live=this.live.filter(h=>h.i!==a),this.live.push(c),this.place(c)}place(e){let t=Math.min(1,e.t/e.grow),n=1-(1-t)**3,s=e.s*(e.wall?1:.25+.75*n),r=e.s*(.35+.65*n);kh.copy(e.p),e.wall&&(kh.y+=(e.s-r)*.25*1),Bh.compose(kh,e.q,Pg.set(s,r,1)),this.mesh.setMatrixAt(e.i,Bh),this.mesh.instanceMatrix.needsUpdate=!0}update(e){for(let t of this.live)t.t+=e,this.place(t);this.live=this.live.filter(t=>t.t<t.grow)}clear(){this.n=0,this.live=[],this.mesh.count=0}},Mf=class{constructor(e,t,n=1400){this.fx=t,this.max=n,this.p=[],this.mesh=new Wn(new Ls(1,1),new Lt({roughness:.12}),n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.setColorAt(0,yf.set("#fff")),e.add(this.mesh)}add(e,t,n,s){this.p.length>=this.max&&this.p.shift(),this.p.push({p:e,v:t,r:n,c:new pe(s),col:s,life:5})}update(e){let t=this.fx;for(let s of this.p){let r=s.p.y;if(s.v.y-=11*e,s.p.addScaledVector(s.v,e),s.life-=e,s.p.z<Ut&&s.p.y>0&&Math.abs(s.p.x)<6&&s.p.y<6)s.life=0,Math.random()<.75&&t.decals.add(Tt(s.p.x,s.p.y,Ut+.004),Tt(0,0,1),s.r*Me(18,34),s.col,{wall:s.r>.02,grow:s.r>.02?Me(1,4):.1});else{let a=_f(s.p.x,r,s.p.z);s.p.y<=a&&s.v.y<0&&(s.life=0,Math.random()<.85&&t.decals.add(Tt(s.p.x,a,s.p.z),Hh,s.r*Me(16,32),s.col))}}this.p=this.p.filter(s=>s.life>0);let n=0;for(let s of this.p){let r=s.v.length(),a=1+Math.min(2.6,r*.3);zh.setFromUnitVectors(Hh,kh.copy(s.v).normalize()),Bh.compose(s.p,zh,Pg.set(s.r,s.r*a,s.r)),this.mesh.setMatrixAt(n,Bh),this.mesh.setColorAt(n,s.c),n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Sf=class{constructor(e,t=1600){this.max=t,this.p=[];let n=new To,s=new An(2,2);n.index=s.index,n.setAttribute("position",s.attributes.position),this.a=["a0","a1","a2"].map(r=>{let a=new ui(new Float32Array(t*4),4);return a.setUsage(id),n.setAttribute(r,a),a}),this.g=n,this.mesh=new Ue(n,new Kt({transparent:!0,depthWrite:!1,blending:wc,blendSrc:Ec,blendDst:Co,uniforms:{uT:{value:0}},vertexShader:"attribute vec4 a0,a1,a2; varying vec2 u; varying vec4 c; varying vec4 k; void main(){ u=position.xy; c=a1; k=a2; float s=sin(a2.x), o=cos(a2.x); vec4 m=viewMatrix*vec4(a0.xyz,1.); m.xy += mat2(o,s,-s,o)*(position.xy*vec2(a0.w, a0.w*a2.w)); gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 u; varying vec4 c; varying vec4 k; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ float r=length(u); if(r>1.) discard; float a; if(k.z<.5){ float w=n(u*2.2+k.y)*.6+n(u*5.+k.y*2.)*.4; a=smoothstep(1.,.15,r+(w-.5)*.9); } else a=pow(1.-r,2.2); a*=c.a; gl_FragColor=vec4(c.rgb*a*(k.z<.5?(.7+.5*n(u*3.+k.y)):1.), k.z<.5?a:0.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}add(e,t,n){this.p.length>=this.max&&this.p.shift(),this.p.push({p:e,v:t,r:.2,grow:.6,life:1,drag:2,g:0,add:0,a:.8,ys:1,col:[.3,.3,.3],...n,t:0,rot:Me(0,6.28),seed:Me(0,50),spin:Me(-1,1)})}update(e){let t=0,[n,s,r]=this.a;for(let a of this.p){a.t+=e;let o=Math.exp(-a.drag*e);a.v.multiplyScalar(o),a.v.y+=a.g*e,a.p.addScaledVector(a.v,e),a.r+=a.grow*e,a.rot+=a.spin*e}this.p=this.p.filter(a=>a.t<a.life);for(let a of this.p){let o=a.t/a.life,l=Math.min(1,o*12)*(1-o)**(a.add?1.1:1.6),c=a.cool?[a.col[0],a.col[1]*(1-o*.75),a.col[2]*(1-o)]:a.col;n.setXYZW(t,a.p.x,a.p.y,a.p.z,a.r),s.setXYZW(t,c[0],c[1],c[2],a.a*l),r.setXYZW(t,a.rot,a.seed,a.add?1:0,a.ys),t++}this.g.instanceCount=t;for(let a of this.a)a.needsUpdate=!0}},Nn=(i,e=.5,t={})=>new Lt({color:i,roughness:e,...t}),ds={},q1=(i,e)=>{let t=new Ue(i,e);return t.castShadow=!0,t};function X1(i,e){let t=new He,n=(l,c,h=0,d=0,u=0,f)=>{let p=q1(l,c);return p.position.set(h,d,u),f&&f(p),t.add(p),p},s=ds.meat||=Nn("#8e1420",.25),r=ds.fat||=Nn("#e8c9a0",.4),a=ds.gut||=Nn("#c0606a",.22),o=ds.white||=Nn("#f6f0e6",.15);if(/^(head|arm|leg|tail)$/.test(i))return Rg(e||"ginger",i);if(i==="bone"){n(new rt(.016,.016,.2,8),Ri);for(let l of[-.1,.1])for(let c of[-.017,.017])n(new et(.024,10,8),Ri,c,l)}else if(i==="ribs"){n(new rt(.014,.014,.22,8),Ri);for(let l=0;l<4;l++)n(new cn(.085,.01,6,18,4.6),Ri,0,-.08+l*.05,.07,c=>{c.rotation.set(Math.PI/2,0,.8)});n(new et(.05,10,8),s,0,0,.04)}else if(i==="eye")n(new et(.045,18,14),o),n(new et(.026,14,10),Nn("#b59a10",.1),0,0,.026),n(new et(.013,10,8),Nn("#050303",.1),0,0,.043),n(new ur(new Ps([Tt(0,0,-.04),Tt(.02,.01,-.08),Tt(-.01,-.01,-.13)]),10,.009,6),s);else if(i==="guts"){let l=[];for(let c=0;c<16;c++)l.push(Tt(Math.sin(c*1.7)*.07+c*.012-.09,Math.cos(c*2.1)*.045,Math.sin(c*1.1+1)*.06));n(new ur(new Ps(l),80,.024,8),a)}else if(i==="steak")n(new rt(.085,.08,.03,20),s,0,0,0,l=>l.scale.z=.75),n(new cn(.08,.012,8,26),r,0,0,0,l=>{l.rotation.x=Math.PI/2,l.scale.y=.75}),n(new rt(.018,.018,.034,12),Ri,.03,0,0);else if(i==="sausage")for(let l=0;l<3;l++)n(new or(.03,.1,6,12),ds.saus||=Nn("#a8573f",.3),-.13+l*.13,Math.abs(l-1)*-.02,0,c=>c.rotation.z=Math.PI/2+(l-1)*.4);else if(i==="hat"){let l=bf(e||"#8e1018");t.add(l),l.position.y=-.05}else if(i==="skull"){n(new et(.12,18,14),Ri),n(new lt(.1,.06,.1),Ri,0,-.09,.06);for(let l of[-.045,.045])n(new et(.033,12,10),Nn("#120a08",1),l,-.005,.1)}else if(i==="ash")n(new Ls(Me(.03,.07),0),ds.ash||=Nn("#15120f",1));else if(i==="ice")n(new Ls(.05,0),ds.ice||=Nn("#cfeaff",.05,{transparent:!0,opacity:.7}));else if(i==="candy"){let l=nl(Cg);n(new et(.055,16,12),Nn(l,.15));for(let c of[-1,1])n(new di(.04,.06,10),Nn(l,.3),c*.075,0,0,h=>h.rotation.z=c*Math.PI/2)}else if(i==="cane"){let l=document.createElement("canvas");l.width=64,l.height=8;let c=l.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,64,8),c.fillStyle="#c4101c";for(let u=0;u<8;u++)c.fillRect(u*8,0,4,8);let h=new qn(l);h.colorSpace=Nt;let d=[Tt(0,-.13,0),Tt(0,.08,0)];for(let u=1;u<=6;u++)d.push(Tt(-.05+Math.cos(u/6*Math.PI)*.05,.08+Math.sin(u/6*Math.PI)*.05,0));n(new ur(new Ps(d),40,.018,10),ds.cane||=Nn("#fff",.15,{map:h}))}else if(i==="bauble")n(new et(.06,20,16),Nn(nl(["#a01018","#c8952c","#1c5c9c"]),.08,{metalness:.7})),n(new rt(.016,.016,.02,10),Nn("#c8a040",.3,{metalness:1}),0,.065);else for(let l=0;l<6;l++)n(new Ls(Me(.03,.06),1),ds.fluff||=Nn("#fbf7f2",1),Me(-.05,.05),Me(-.03,.03),Me(-.05,.05));return t}var j1={head:.15,hat:.06,bone:.025,ash:.03,eye:.045},Gh=class{constructor(e){this.scene=e,this.decals=new vf(e),this.drops=new Mf(e,this),this.puffs=new Sf(e),this.bits=[],this.pool={},this.words=[],this.lights=[0,1,2].map(()=>{let t=new Bn("#ffb060",0,9,1.4);return e.add(t),{l:t,t:0,d:1,i:0}}),this.shake=0,this.later=[]}col(){return Opt.nice?nl(Cg):nl(V1)}reset(){this.drops.p=[],this.puffs.p=[];for(let e of this.bits)this.free(e);this.bits=[],this.words=[],this.later=[],this.decals.clear(),gf.value.set(Opt.nice?"#ff9cc4":"#5a0207"),Oh.color.set(Opt.nice?"#ffd9e8":"#ffffff")}blood(e,t,n=20,s={}){let r=s.s||1;n>=40&&this.splash(e,t,n*r,s);for(let a=0;a<n;a++){let o=s.dir!==void 0?s.dir+Me(-1,1)*(s.spread??.5):Me(0,6.28),l=Me(.25,1)*(s.v||420)/100;this.drops.add(Tt(bt(e)+Me(-.04,.04),Ct(t)+Me(-.04,.04),(s.z||0)+Me(-.06,.06)),Tt(Math.cos(o)*l,-Math.sin(o)*l+(s.lift||0)/100,Me(-1,.3)*Math.min(1.9,s.zv??1.6)*Math.min(1,l/3)),Me(.008,.03)*r*(Math.random()<.12?1.6:1),this.col())}}splash(e,t,n,s={}){let r=Math.min(1.5,(s.v||420)/480),a=s.dir===void 0?0:Math.cos(s.dir),o=s.dir===void 0?0:-Math.sin(s.dir),l=bt(e),c=Ct(t);if(!(Math.abs(l)>5.9))for(let h=0;h<Math.min(26,n/5);h++){let d=Me(0,1),u=l+a*d*r+(Me(-1,1)+Me(-1,1))*.34*r,f=c+o*d*.5*r+(Me(-1,1)+Me(-1,1))*.22*r,p=xf.findLast(m=>c>m-.1)??0;if(f<p+.05||f>p+1.32)continue;let b=Math.random()<.35;this.later.push({t:.1+d*.22,p:Tt(u,f,Ut+.012),s:b?Me(.45,.95):Me(.12,.38),big:b,c:this.col()})}}pool_(e,t,n=.5,s=0){let r=_f(bt(e),Ct(t)+.05,s);this.decals.add(Tt(bt(e),r,s),Hh,n*3.6,this.col(),{grow:3.2})}gib(e,t,n,s={}){Opt.nice&&!/^(hat|ash|ice|candy|cane|bauble|stuffing|head)$/.test(e)&&(e=nl(["candy","cane","bauble","stuffing","candy"]));let r=e+(s.data||""),a=(this.pool[r]||=[]).pop()||(()=>{let l=X1(e,s.data);return/^(head|arm|leg|tail)$/.test(e)||Bs(l),l})();this.scene.add(a),a.visible=!0;let o={key:r,o:a,p:Tt(bt(t),Ct(n),(s.z||0)+Me(-.05,.1)),v:Tt((s.vx??Me(-330,330))/100,-(s.vy??Me(-720,-260))/100,s.vz??Me(-.9,1.3)),w:Tt(Me(-9,9),Me(-9,9),Me(-9,9)),r:j1[e]||.04,t:0,life:s.life||14,n:0,drip:!Opt.nice&&!/hat|bone|skull|ash|ice/.test(e),s:s.s||1};return a.userData.base??=a.scale.x,a.scale.setScalar(a.userData.base*o.s),a.rotation.set(Me(0,6),Me(0,6),Me(0,6)),this.bits.push(o),this.bits.length>64&&this.free(this.bits.shift()),o}free(e){this.scene.remove(e.o),this.pool[e.key].push(e.o)}gibs(e,t,n,s=10,r={}){let a=vr[e].kind==="mouse",o=a?["arm","leg","bone","eye","guts","tail","steak","bone"]:["arm","leg","eye","guts","bone","steak","ribs","tail","arm","leg","eye","bone","guts","steak"];for(let l=0;l<s;l++){let c=o[l%o.length];this.gib(c,t+Me(-12,12),n+Me(-25,12),{...r,data:/arm|leg|tail/.test(c)?e:void 0,s:a&&!/arm|leg|tail/.test(c)?.6:1})}}puff(e,t,n=10,s={}){for(let r=0;r<n;r++){let a=Me(0,6.28),o=Me(.2,1)*(s.v||120)/100;this.puffs.add(Tt(bt(e)+Me(-.08,.08),Ct(t)+Me(-.08,.08),(s.z??.1)+Me(-.15,.15)),Tt(Math.cos(a)*o,Math.sin(a)*o+(s.up||30)/100,Me(-.5,.5)*o),{r:Me(.05,.14)*(s.r||1),grow:Me(.2,.5)*(s.r||1),life:Me(.5,1.3)*(s.life||1),col:s.col||[.1,.09,.085],a:s.a||.55,add:s.add||0,cool:s.cool,g:s.g??.4})}}fire(e,t,n=1,s={}){for(let r=0;r<n;r++)this.puffs.add(Tt(bt(e)+Me(-1,1)*(s.w||.1),Ct(t),(s.z||0)+Me(-.08,.08)),Tt((s.vx||0)/100+Me(-.2,.2),Me(.5,1.5)*(s.up||1),(s.vz||0)+Me(-.15,.15)),{r:Me(.07,.15)*(s.r||1),grow:-.03,life:Me(.25,.6),add:1,cool:1,col:[3.2,1.25,.3],a:.8,drag:1,ys:1.5})}spark(e,t,n=10,s={}){for(let r=0;r<n;r++){let a=Me(0,6.28),o=Me(.3,1)*(s.v||380)/100;this.puffs.add(Tt(bt(e),Ct(t),s.z??.1),Tt(Math.cos(a)*o,Math.sin(a)*o,Me(-.6,.6)*o),{r:Me(.012,.03),grow:0,life:Me(.25,.8),add:1,col:s.col||[5,2.6,.8],a:1,drag:1.4,g:-7})}}flash(e,t,n=40,s=.3,r="#ffb060",a=.5){let o=this.lights.reduce((l,c)=>l.i*l.t<c.i*c.t?l:c);o.l.color.set(r),o.l.position.set(bt(e),Ct(t),a),o.i=n,o.t=1,o.d=s}boom(e,t,n=1){Sfx.boom(),this.flash(e,t,90*n,.45),this.shake=Math.max(this.shake,.22*n);for(let s=0;s<26*n;s++)this.puffs.add(Tt(bt(e),Ct(t),Me(-.1,.3)),Tt(Me(-1,1),Me(-.6,1.2),Me(-.6,.9)).normalize().multiplyScalar(Me(1,5.5)*n),{r:Me(.12,.26)*n,grow:.5,life:Me(.25,.6),add:1,cool:1,col:[4.5,1.8,.5],a:.9,drag:5});this.puff(e,t,26*n,{v:330*n,up:90,r:2*n,life:1.6,a:.6}),this.spark(e,t,40*n,{v:800})}word(e,t,n,s={}){this.words.push({s:e,x:t,y:n,t:0,life:s.life||1.3,size:s.size||40,col:s.col||"#f3e3c0",still:s.still}),this.words.length>6&&this.words.shift()}update(e){for(let t of this.later)(t.t-=e)<=0&&this.decals.add(t.p,Tt(0,0,1),t.s,t.c,{wall:t.big,grow:t.big?Me(1.2,4):.1});this.later=this.later.filter(t=>t.t>0),this.drops.update(e),this.decals.update(e),this.puffs.update(e),this.shake=Math.max(0,this.shake-e*.55);for(let t of this.lights)t.t=Math.max(0,t.t-e/t.d),t.l.intensity=t.i*t.t*t.t;for(let t of this.bits){if(t.t+=e,!t.rest){let n=t.p.y;t.v.y-=12*e,t.p.addScaledVector(t.v,e),t.o.rotation.x+=t.w.x*e,t.o.rotation.y+=t.w.y*e,t.o.rotation.z+=t.w.z*e,t.p.z<Ut+t.r&&t.p.y<6&&(t.p.z=Ut+t.r,t.v.z*=-.4,t.drip&&t.n<2&&this.decals.add(Tt(t.p.x,t.p.y,Ut+.004),Tt(0,0,1),Me(.2,.4),this.col(),{wall:1,grow:2})),Math.abs(t.p.x)>5.9&&n>0&&t.p.z<Sr&&(t.p.x=Math.sign(t.p.x)*5.9,t.v.x*=-.5);let s=_f(t.p.x,n,t.p.z)+t.r;t.p.y<s&&t.v.y<0&&(t.p.y=s,t.v.y*=-.36,t.v.x*=.62,t.v.z*=.62,t.w.multiplyScalar(.45),t.n++<2&&t.drip&&(this.decals.add(Tt(t.p.x,s-t.r,t.p.z),Hh,Me(.12,.28),this.col()),t.n===1&&Math.random()<.35&&Sfx.splat()),(t.n>5||Math.abs(t.v.y)<.25)&&(t.rest=1)),t.drip&&t.n<1&&Math.random()<e*22&&this.drops.add(t.p.clone(),t.v.clone().multiplyScalar(.3),Me(.006,.016),this.col())}t.o.position.copy(t.p),t.life-t.t<.6&&t.o.scale.setScalar(Math.max(.001,t.o.userData.base*t.s*(t.life-t.t)/.6))}this.bits=this.bits.filter(t=>t.t<t.life||(this.free(t),!1));for(let t of this.words)t.t+=e;this.words=this.words.filter(t=>t.t<t.life)}};var ot=[696,543,390,237],wr=[{x:330,a:0},{x:960,a:0},{x:150,a:1},{x:660,a:1},{x:1130,a:1},{x:420,a:2},{x:880,a:2}],Gs=[{x:84,f:0},{x:1204,f:2}],Ca=i=>i===3?[150,1130]:[62,1218],Er=[{id:"cannon",f:3,x:215,zone:[330,1130],cool:17,delay:.15,on:.9,name:"CANNON",how:"holed"},{id:"bath",f:2,x:790,zone:[915,1105],cool:12,delay:.5,on:.5,name:"BATH TIME",how:"zap"},{id:"fire",f:1,x:455,zone:[180,355],cool:11,delay:.12,on:.8,name:"GAS TAP",how:"burnt"},{id:"lamp",f:1,x:1045,zone:[735,870],cool:13,delay:.3,on:.1,name:"CHANDELIER",how:"lamped"},{id:"grind",f:0,x:665,zone:[760,885],cool:12,delay:.08,on:.6,name:"TRAPDOOR",how:"minced"}];var zn=(i,e,t)=>new P(i,e,t),ct=(i,e)=>i+Math.random()*(e-i),K1={},Ze=(i,e=.6,t={})=>K1[i+e+JSON.stringify(t)]||=new Lt({color:i,roughness:e,...t}),it=ot.map(Ct),il=1.37,ye=(i,e,t=0,n=0,s=0,r=!0)=>{let a=new Ue(i,e);return a.position.set(t,n,s),a.castShadow=r,a.receiveShadow=!0,a},Y1=["#ff2a18","#ffb020","#28d060","#2a7cff","#ff4ab0"];function Ig(i=70,e=.3,t=.055){let n=[],s=[],r=[],a=(l,c,h)=>{let d=n.length/3;n.push(...l,...c,...h),s.push(d,d+1,d+2)};for(let l=0;l<i;l++){let c=l/i,h=l*2.4,d=t*(1.1-c*.55)*ct(.8,1.15),u=zn(0,0,c*e),f=zn(Math.cos(h)*.8,Math.sin(h)*.55+.12,.75).normalize().multiplyScalar(d),p=zn(-Math.sin(h),Math.cos(h),0).multiplyScalar(.0042);a([u.x-p.x,u.y-p.y,u.z],[u.x+p.x,u.y+p.y,u.z],[u.x+f.x,u.y+f.y,u.z+f.z]);let b=ct(.7,1.2);for(let m=0;m<3;m++)r.push(b*(m===2?1.25:.75),b,b)}a([-.004,0,0],[.004,0,0],[0,0,e]);for(let l=0;l<3;l++)r.push(1.6,.7,.4);let o=new vt;return o.setAttribute("position",new Ve(n,3)),o.setAttribute("color",new Ve(r,3)),o.setIndex(s),o.computeVertexNormals(),o}var Lg=new Lt({color:"#1f4a2a",vertexColors:!0,roughness:.75,side:en}),Ef=class{constructor(){this.l=[]}add(e,t,n,s=.017){this.l.push([e,t,n,s,this.l.length])}build(e){let t=this.m=new Wn(new et(1,10,8),new zt({toneMapped:!0}),this.l.length),n=new Ge;this.c=this.l.map((s,r)=>new pe(Y1[r%5])),this.l.forEach(([s,r,a,o],l)=>{n.makeScale(o,o*1.4,o).setPosition(s,r,a),t.setMatrixAt(l,n),t.setColorAt(l,this.c[l])}),t.frustumCulled=!1,e.add(t)}update(e,t){let n=new pe;for(let s=0;s<this.l.length;s++){let r=Math.sin(e*2.3+s*2.1)>-.35?1:.12;this.m.setColorAt(s,n.copy(this.c[s]).multiplyScalar((r*3.4+.1)*t))}this.m.instanceColor.needsUpdate=!0}},J1=()=>new Kt({transparent:!0,depthWrite:!1,blending:mr,side:en,uniforms:{t:{value:0},k:{value:1},s:{value:Math.random()*9}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float t,k,s; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=u; float w=n(vec2(p.x*4.+s,p.y*3.-t*2.6))*.65+n(vec2(p.x*9.,p.y*7.-t*4.5+s))*.35; float e=1.-abs(p.x-.5)*2.; float a=smoothstep(.0,.55,e*(1.15-p.y)*1.5+(w-.62)*1.3-p.y*.75); vec3 c=mix(vec3(.9,.1,.01),vec3(2.0,1.0,.28),smoothstep(.2,.95,a)); gl_FragColor=vec4(c*a*k,a); }"}),Vh=class{constructor(e){this.s=e,this.t=0,this.con={},this.lamps=[],this.bulbs=new Ef,this.spin=[],this.sprigs=[],this.sprigs2=[],this.dim=1,this.shell(),this.lights(),this.ladders(),this.kitchen(),this.living(),this.bedroom(),this.attic(),this.outside(),this.garlands(),this.levers();let t=Ig(),n=new Wn(t,Lg,this.sprigs.length);this.sprigs.forEach((r,a)=>n.setMatrixAt(a,r)),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,e.add(n);let s=new Wn(Ig(34),Lg,this.sprigs2.length);this.sprigs2.forEach((r,a)=>s.setMatrixAt(a,r)),s.receiveShadow=!0,s.frustumCulled=!1,e.add(s);for(let r of[this.gun,this.duck,this.radio,this.chandO,this.lantern,this.wheel,this.water,this.puddle,this.flakes,...this.flaps,...this.flames,...this.lev.flatMap(a=>[a.arm,a.lamp]),...this.lamps.map(a=>a.b).filter(Boolean)])[this.gun,this.radio,this.chandO,this.lantern].includes(r)&&Bs(r),r.userData.dyn=1;this.stats=Bs(e,{floors:it}),this.bulbs.build(e)}add(e,t=0,n=0,s=0){return e.position.set(t,n,s),this.s.add(e),e}shell(){let e=this.s,t=rn("wood_table_001",.8),n=Ze("#e9e0d0",.5),s=[rn("floor_tiles_06",1.3,{rough:.55}),rn("herringbone_parquet",1.5,{rough:.55}),rn("wood_floor_worn",1.5,{rough:.7}),rn("old_wood_floor",1.6,{tint:"#d8c4ae"})],r=Er.find(b=>b.id==="grind").zone.map(bt);for(let b=0;b<4;b++){let m=it[b]-.07,g=b===3?5.75:6,x=wr.filter(y=>y.a+1===b).map(y=>[bt(y.x)-.27,bt(y.x)+.27]);b===0&&x.push(r),x.sort((y,w)=>y[0]-w[0]),x.forEach(y=>wf.push([b,...y])),e.add(Zt(g*2,.14,1.2,s[b],0,m,-.9)),e.add(Zt(g*2,.14,.23,s[b],0,m,.435));let v=-g;for(let[y,w]of[...x,[g,g]])y-v>.01&&e.add(Zt(y-v,.14,.62,s[b],(y+v)/2,m,.01)),v=w;e.add(Zt(g*2+.1,.16,.035,Ze("#e7dcc6",.45),0,m,Sr+.012)),b&&e.add(Zt(g*2,.03,2,Ze("#cfc4b0",.9),0,m-.085,-.5,{cast:!1}))}let a=(b,m,g,x,v,y=Ut-.05)=>e.add(Zt(m-b,x-g,.1,v,(b+m)/2,(g+x)/2,y)),o=(b,m,g,x,v)=>{a(b,m,it[g],it[g]+x,v,Ut-.035),e.add(Zt(m-b,.035,.05,n,(b+m)/2,it[g]+x,Ut+.01)),e.add(Zt(m-b,.09,.03,n,(b+m)/2,it[g]+.045,Ut+.02))};a(-6,6,it[0],it[0]+1.4,Ze("#7d9484",.92)),o(-6,6,0,.72,rn("long_white_tiles",.8,{rough:.5})),a(-6,6,it[1],it[1]+1.4,lf(rn("floral_jacquard",1.1,{tint:"#d8453c",rough:.9}),2.1)),o(-6,6,1,.42,rn("dark_wooden_planks",1.2,{tint:"#b98a62",rough:.7})),a(-6,.95,it[2],it[2]+1.4,lf(rn("floral_jacquard",.9,{tint:"#86a9c4",rough:.9}),3)),o(-6,.95,2,.3,n),a(.95,6,it[2],it[2]+1.4,rn("rounded_square_tiled_wall",.9,{tint:"#bfe0dc",rough:.4})),o(.95,6,2,.1,n),e.add(Zt(.12,1.4,.75,Ze("#e4dccb",.8),.95,it[2]+.7,-1.12));let l=rn("brown_planks_03",1.6,{tint:"#c9b295"}),c=new ei([[-6.3,0],[6.3,0],[5.06,1.2],[0,1.68],[-5.06,1.2]].map(b=>new ee(...b))),h=new Ds(c);e.add(this.at(ye(h,l,0,it[3],Ut-.001)));let d=rn("red_brick_03",1.1);for(let b of[-1,1])e.add(Zt(.22,it[3]+.3,2.1,d,b*6.11,(it[3]-.3)/2+.1,-.47));let u=rn("dark_wooden_planks",1.4),f=this.snow=rn("snow_02",1.6,{tint:"#f2f6ff",rough:.8}),p=[[-6.45,it[3]-.1],[-5.05,it[3]+1.24],[0,it[3]+1.72],[5.05,it[3]+1.24],[6.45,it[3]-.1]];for(let b=0;b<4;b++){let[m,g]=[p[b],p[b+1]],x=g[0]-m[0],v=g[1]-m[1],y=Math.hypot(x,v),w=Math.atan2(v,x),M=new He;M.position.set((m[0]+g[0])/2,(m[1]+g[1])/2,-.45),M.rotation.z=w,M.add(Zt(y+.04,.09,2.3,u,0,0,0));let _=new lt(y+.12,.2,2.42,60,4,16),S=_.attributes.position;for(let C=0;C<S.count;C++){let A=S.getX(C),L=S.getY(C),U=S.getZ(C),D=Math.sin(A*2.3+b)*.025+Math.sin(A*6.1+U*3)*.014+Math.sin(U*5+A)*.012;L>0?S.setY(C,L+D-(Math.abs(U)>1.1?.06:0)-(Math.abs(A)>y/2?.04:0)):S.setY(C,L+(Math.abs(U)>1.15?-.035+D:0))}_.computeVertexNormals(),M.add(ye(_,f,0,.14,0)),e.add(M)}for(let b=0;b<46;b++){let m=Math.random(),g=m<.5?0:3,x=ct(.02,.95),v=p[g===0?0:3],y=p[g===0?1:4],w=ye(new di(ct(.012,.024),ct(.1,.3),7),this.ice||=new hn({color:"#d8ecff",roughness:.05,transmission:0,transparent:!0,opacity:.6}),v[0]+(y[0]-v[0])*x,v[1]+(y[1]-v[1])*x-.1,.72);w.rotation.x=Math.PI,w.position.y-=.04,e.add(w)}for(let b=0;b<7;b++){let m=-4.6+b*1.53;e.add(Zt(.09,.1,1.05,t,m,it[3]+1.12+(5-Math.abs(m))*.095,-.98))}}at(e){let t=e.geometry.attributes.uv,n=e.geometry.attributes.position;for(let s=0;s<n.count;s++)t.setXY(s,n.getX(s),n.getY(s));return e}lights(){let e=this.s;this.hemi=new wo("#6f8fd0","#2a1a10",.32),e.add(this.hemi);let t=this.moon=new Bi("#9dbcff",.75);t.position.set(-5,9,11),t.target.position.set(0,2.6,0),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-8,right:8,top:6,bottom:-5,near:2,far:28}),t.shadow.bias=-6e-4,t.shadow.normalBias=.02,e.add(t,t.target);let n=(s,r,a,o,l=il-.05,c=.1)=>{let h=new fr(a,o,7,1.38,.5,1.15);h.position.set(r,it[s]+l,c),h.target.position.set(r,it[s],c-.25),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.06,h.shadow.bias=-.002,h.shadow.normalBias=.015,h.shadow.radius=5;let d=new Bn(a,o*.2,6.5,1.25);d.position.set(r,it[s]+il*.62,.42),e.add(h,h.target,d);let u={s:h,p:d,i:o,f:s,on:1,flick:0};return this.lamps.push(u),u};n(0,-3.4,"#ffd9a0",7.5),n(0,2.6,"#ffc988",7.5),n(1,-1.6,"#ffb870",6.5),this.chand=n(1,1.62,"#ffc27a",8,1.02),n(2,-2.9,"#ffcf9a",7),n(2,3.4,"#e8f0ff",5),n(3,.2,"#ffb060",7,1.12);for(let[s,r]of[[0,-3.4],[0,2.6],[1,-1.6],[2,-2.9],[2,3.4]]){let a=new He,o=ye(new rt(.05,.15,.1,24,1,!0),Ze(s?"#c9a15a":"#2f4a3e",.4,{side:en,metalness:.6}),0,0,0,!1),l=ye(new et(.036,12,10),new zt({color:new pe("#ffd9a0").multiplyScalar(4)}),0,-.045,0,!1);a.add(o,l,ye(new rt(.004,.004,.1),Ze("#222"),0,.08,0,!1)),this.add(a,r,it[s]+il-.1,-.32),this.lamps.find(c=>c.f===s&&Math.abs(c.s.position.x-r)<.1).b=l}this.fireL=new Bn("#ff7a2a",7,5,1.5),this.fireL.position.set(-3.7,it[1]+.32,-.35),e.add(this.fireL),this.treeL=new Bn("#ffb0a0",1.6,2.6,1.4),this.treeL.position.set(-1.35,it[1]+.75,-.2),e.add(this.treeL)}ladders(){let e=rn("wood_floor_worn",.7,{tint:"#b98a5c"}),t=Ze("#8e1018",.45);for(let n of wr){let s=new He,r=1.62;for(let a of[-1,1]){s.add(ye(new lt(.035,r,.05),e,a*.19,r/2,0));for(let o=0;o<9;o++){let l=ye(new cn(.031,.008,6,14),t,a*.19,.1+o*.18,0,!1);l.rotation.set(1.25,0,0),s.add(l)}}for(let a=1;a<10;a++){let o=ye(new rt(.016,.016,.37,8),e,0,a*.162,0);o.rotation.z=Math.PI/2,s.add(o)}this.add(s,bt(n.x),it[n.a],-.17)}}window_(e,t,n=.8,s=.72){let r=this.s,a=Ze("#efe6d6",.45);if(!this.view){let h=document.createElement("canvas");h.width=256,h.height=256;let d=h.getContext("2d"),u=d.createLinearGradient(0,0,0,256);u.addColorStop(0,"#0a1533"),u.addColorStop(1,"#33508c"),d.fillStyle=u,d.fillRect(0,0,256,256),d.fillStyle="#fff";for(let p=0;p<90;p++)d.globalAlpha=Math.random(),d.beginPath(),d.arc(ct(0,256),ct(0,256),ct(.5,2.4),0,7),d.fill();d.globalAlpha=1,d.fillStyle="#0c1a2c";for(let p=0;p<9;p++){let b=p*32+ct(-8,8),m=ct(50,110);d.beginPath(),d.moveTo(b-24,256),d.lineTo(b,256-m),d.lineTo(b+24,256),d.fill()}let f=new qn(h);f.colorSpace=Nt,this.view=new Lt({color:"#000",emissive:"#fff",emissiveMap:f,emissiveIntensity:.75,roughness:.1})}r.add(ye(new An(n,s),this.view,e,t,Ut+.012,!1));for(let[h,d,u,f]of[[0,s/2,n+.1,.06],[0,-s/2,n+.1,.06],[-n/2,0,.06,s],[n/2,0,.06,s],[0,0,.03,s],[0,0,n,.03]])r.add(ye(new lt(u,f,.06),a,e+h,t+d,Ut+.03));r.add(ye(new lt(n+.2,.04,.16),a,e,t-s/2-.04,Ut+.08));let o=ye(new et(.5,20,8),this.snow,e,t-s/2+.02,Ut+.02,!1);o.scale.set(n*.98,.1,.06),r.add(o);let l=this.curtain||=rn("velour_velvet",.5,{tint:"#8a2226",side:en});for(let h of[-1,1]){let d=new An(.26,s+.24,26,6),u=d.attributes.position;for(let f=0;f<u.count;f++)u.setZ(f,Math.sin(u.getX(f)*75)*.025),u.getY(f)<0&&u.setX(f,u.getX(f)*(1+u.getY(f)*.35));d.computeVertexNormals(),r.add(this.at(ye(d,l,e+h*(n/2+.08),t-.02,Ut+.1)))}let c=ye(new rt(.013,.013,n+.6,10),Ze("#b58a3a",.3,{metalness:.9}),e,t+s/2+.11,Ut+.11);c.rotation.z=Math.PI/2,r.add(c)}kitchen(){let e=it[0],t=this.s,n=Ze("#c79a4a",.28,{metalness:.9}),s=Ze("#b8c0c6",.28,{metalness:.85}),r=Ze("#8e1018",.35);this.add(pt("electric_stove",{h:.66}),-4.35,e,-1.1),this.add(pt("brass_pot_01",{h:.15}),-4.42,e+.66,-1.05),this.add(pt("vintage_cabinet_01",{h:1.25}),-2.25,e,-1.18),this.add(pt("brass_pan_01",{w:.16}),-4.2,e+.66,-.95);for(let v=0;v<4;v++){let y=pt("brass_pan_01",{w:.15});y.rotation.x=Math.PI/2,this.add(y,-3.95+v*.2,e+1.02,-1.38)}t.add(ye(new lt(.9,.02,.03),n,-3.65,e+1.22,-1.4)),this.add(pt("dining_table",{w:1.5}),-.75,e,-.95);for(let[v,y]of[[-1.5,Math.PI/2],[0,-Math.PI/2]])this.add(pt("dining_chair_02",{h:.74,yaw:y}),v,e,-1);let a=e+1.5/2.26*.88;this.turkey(-.75,a,-.85),this.add(pt("wine_bottles_01",{h:.24}),-.3,a,-1.1),this.add(pt("carrot_cake",{h:.085}),-1.2,a,-.8),this.add(pt("tea_set_01",{h:.07}),-.35,a,-.72);let o=new He,l=Ze("#dfe5df",.22);o.add(ye(new lt(.62,1.22,.55),l,0,.63,0)),o.add(ye(new lt(.6,.4,.03),l,0,1.02,.29),ye(new lt(.6,.74,.03),l,0,.43,.29));for(let v of[.94,.66])o.add(ye(new lt(.025,.16,.04),s,-.24,v,.32));let c=this.label("NO MICE",.24,.12,"#f7f0dc","#8e1018");c.position.set(.08,1.03,.308),c.rotation.z=-.1,o.add(c),this.add(o,5.35,e,-1.12),this.window_(4.25,e+.92,.74,.56);let h=new He;h.add(ye(new rt(.34,.34,.7,28),s,0,.62,0)),h.children[0].rotation.z=Math.PI/2;for(let v of[-.35,.35]){let y=ye(new cn(.34,.03,10,30),n,v,.62,0);y.rotation.y=Math.PI/2,h.add(y)}let d=ye(new rt(.3,.12,.28,24,1,!0),Ze("#b8c0c6",.3,{metalness:.85,side:en}),0,1.05,0);h.add(d);let u=ye(new rt(.07,.11,.26,18),n,.5,.56,.05);u.rotation.z=Math.PI/2,h.add(u);for(let v of[-.22,.22])h.add(ye(new lt(.08,.34,.3),Ze("#3b2a20",.6),v,.16,0));let f=new He;f.add(ye(new cn(.16,.02,8,28),r));for(let v=0;v<3;v++){let y=ye(new lt(.3,.02,.02),r);y.rotation.z=v*Math.PI/3,f.add(y)}f.position.set(-.1,.6,.36),h.add(f),this.wheel=f;let p=this.label("SAUSAGE-O-MATIC",.5,.1,"#d8b25a","#20130a");p.position.set(.12,.86,.34),h.add(p),this.add(h,1.85,e,-.95);let[b,m]=Er.find(v=>v.id==="grind").zone.map(bt),g=(m-b)/2,x=rn("floor_tiles_06",1.3,{rough:.55});this.flaps=[-1,1].map(v=>{let y=new He;return y.add(Zt(g-.008,.05,.6,x,-v*g/2,0,0)),y.add(Zt(.05,.056,.6,Ze("#d9a520",.4),-v*(g-.04),0,0)),this.add(y,v<0?b:m,e-.025,.01)}),t.add(Zt(m-b,.5,.62,new zt({color:"#050203"}),(b+m)/2,e-.42,.01,{cast:!1}))}turkey(e,t,n){let s=new He,r=Ze("#9a5420",.32),a=ye(new rt(.26,.2,.025,32),Ze("#efeadd",.2),0,.013,0);a.scale.z=.7,s.add(a);let o=ye(new et(.15,24,18),r,0,.12,0);o.scale.set(1.15,.78,.88),s.add(o);for(let l of[-1,1]){let c=ye(new or(.05,.07,8,14),r,.13,.12,l*.08);c.rotation.set(0,l*-.4,-1),s.add(c);let h=ye(new rt(.012,.012,.08,8),Ze("#eadfc6",.5),.21,.18,l*.11);h.rotation.z=-1,s.add(h)}this.add(s,e,t,n)}label(e,t,n,s,r){let a=document.createElement("canvas");a.width=512,a.height=512*n/t|0;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,a.width,a.height),o.fillStyle=r;let l=a.height*.8;for(o.font=`bold ${l}px Georgia`;o.measureText(e).width>480;)o.font=`bold ${--l}px Georgia`;o.textAlign="center",o.textBaseline="middle",o.fillText(e,256,a.height*.54);let c=new qn(a);return c.colorSpace=Nt,ye(new An(t,n),new Lt({map:c,roughness:.6}),0,0,0,!1)}living(){let e=it[1],t=this.s,n=rn("red_brick_03",.62),s=Ze("#e6dcc8",.5),r=new He;for(let c of[-1,1])r.add(Zt(.3,1,.42,n,c*.56,.5,0));r.add(Zt(1.42,.34,.42,n,0,.83,0)),r.add(Zt(.9,.7,.05,Ze("#0c0807",1),0,.35,-.17)),r.add(Zt(1.7,.07,.56,s,0,1.03,.03)),r.add(Zt(1.5,.04,.62,s,0,.02,.1));for(let c=0;c<4;c++){let h=ye(new rt(.05,.05,.56,10),rn("brown_planks_03",.3,{tint:"#6a4a34"}),(c%2-.5)*.1,.1+(c>1?.08:0),.02+c%2*.09);h.rotation.set(0,c*.3-.4,Math.PI/2),r.add(h)}this.flames=[0,1,2].map(c=>{let h=ye(new An(.72,.74),J1(),0,.42,-.05+c*.07,!1);return r.add(h),h}),this.add(r,-3.7,e,-1.22),this.add(pt("mantel_clock_01",{h:.15}),-3.7,e+1.065,-1.2);for(let c of[-.62,.62])this.candle(-3.7+c,e+1.065,-1.15);["#8e1018","#1c5a34","#c8a45a","#26457c"].forEach((c,h)=>{let d=new ei;d.moveTo(-.045,0),d.lineTo(.045,0),d.lineTo(.042,-.16),d.quadraticCurveTo(.12,-.17,.11,-.23),d.quadraticCurveTo(.02,-.27,-.04,-.22),d.closePath();let u=ye(new Is(d,{depth:.025,bevelSize:.014,bevelThickness:.014,bevelSegments:3}),Ze(c,.95),-4.12+h*.28,e+.98,-.98);u.rotation.z=(h-1.5)*.05,t.add(u),t.add(ye(new lt(.12,.05,.06),Ze("#f3eee4",1),-4.12+h*.28,e+.98,-.965))}),this.add(pt("vintage_grandfather_clock_01",{h:1.26}),-5.62,e,-1.25),this.tree(-1.35,e,-.86,1.24),this.add(pt("ArmChair_01",{h:.66,yaw:.35}),.55+.42,e,-1.02),this.add(pt("sofa_02",{w:1.35}),2.42,e,-1.02),this.add(pt("Television_01",{h:.33,yaw:-.5}),5.35,e+.42,-1.1),this.add(pt("ClassicNightstand_01",{h:.42}),5.35,e,-1.1),this.add(pt("horse_statue_01",{h:.2}),5.05,e+.42,-1),this.window_(4.1,e+.88,.8,.66),this.art(-2.55,e+.92,.46,"grandpa"),this.art(1.62,e+.98,.5,"cheese"),this.art(.55,e+.86,.32,"cat"),this.art(-4.98,e+.95,.3,"cheese");let a=ye(new An(2.3,.95),rn("velour_velvet",.6,{tint:"#8e3a3a"}),1.7,e+.004,-.25,!1);a.rotation.x=-Math.PI/2,this.at(a),t.add(a);let o=this.chandO=pt("Chandelier_03",{h:.5});this.add(o,1.62,e+il-.5,0),this.chandTop=e+il-.5;let l=new zt({color:new pe("#ffc060").multiplyScalar(5)});for(let c=0;c<8;c++){let h=c/8*6.283,d=ye(new et(.011,8,8),l,Math.cos(h)*.155,.275,Math.sin(h)*.155,!1);d.scale.y=2.2,o.add(d)}}candle(e,t,n){let s=new He;s.add(ye(new rt(.022,.024,.14,12),Ze("#f3ead2",.5),0,.07,0),ye(new rt(.045,.05,.015,16),Ze("#c79a4a",.3,{metalness:.9}),0,.008,0));let r=ye(new et(.012,8,8),new zt({color:new pe("#ffb040").multiplyScalar(6)}),0,.165,0,!1);r.scale.y=2.4,s.add(r),this.add(s,e,t,n)}art(e,t,n,s){let r=document.createElement("canvas");r.width=256,r.height=256;let a=r.getContext("2d"),o=a.createRadialGradient(128,100,10,128,128,190);o.addColorStop(0,s==="cheese"?"#5a4a30":"#6a4a34"),o.addColorStop(1,"#120c08"),a.fillStyle=o,a.fillRect(0,0,256,256);let l=(f,p,b,m,g)=>{a.fillStyle=g,a.beginPath(),a.ellipse(f,p,b,m,0,0,7),a.fill()};if(s==="cheese"){a.fillStyle="#d9a63a",a.beginPath(),a.moveTo(50,170),a.lineTo(200,100),a.lineTo(212,180),a.lineTo(50,190),a.fill(),a.fillStyle="#efc766",a.beginPath(),a.moveTo(50,170),a.lineTo(200,100),a.lineTo(214,130),a.fill();for(let[f,p,b]of[[100,175,8],[150,160,12],[190,165,8]])l(f,p,b,b*.8,"#a87420")}else{let f=s==="grandpa",p=f?"#8d8078":"#b06a2a";l(128,250,80,80,f?"#22262e":p);for(let b of[-1,1])f?(l(128+b*58,78,34,34,p),l(128+b*58,78,24,24,"#b98a80")):(a.fillStyle=p,a.beginPath(),a.moveTo(128+b*60,110),a.lineTo(128+b*54,34),a.lineTo(128+b*12,80),a.fill());l(128,122,58,52,p),l(128,146,26,18,f?"#a89c94":"#e8d2b0"),l(128,136,7,5,"#c0605c");for(let b of[-1,1])l(128+b*24,112,11,12,"#efe6d0"),l(128+b*24,113,f?7:3,f?7:9,"#0a0606");a.strokeStyle="#e8e0d0",a.lineWidth=2,f?(a.strokeStyle="#c8a45a",a.lineWidth=4,a.beginPath(),a.arc(104,112,17,0,7),a.stroke(),a.strokeStyle="#ddd4c8",a.lineWidth=5,a.beginPath(),a.moveTo(128,150),a.quadraticCurveTo(100,152,88,140),a.moveTo(128,150),a.quadraticCurveTo(156,152,168,140),a.stroke()):(a.strokeStyle="#a01018",a.lineWidth=9,a.beginPath(),a.moveTo(30,30),a.lineTo(226,226),a.moveTo(226,30),a.lineTo(30,226),a.stroke())}let c=new qn(r);c.colorSpace=Nt;let h=n*1.05,d=this.s;d.add(ye(new An(n,h),new Lt({map:c,roughness:.45}),e,t,Ut+.03,!1));let u=this.gold||=Ze("#a87c2e",.35,{metalness:.85});for(let[f,p,b,m]of[[0,h/2,n+.08,.05],[0,-h/2,n+.08,.05],[-n/2,0,.05,h],[n/2,0,.05,h]]){let g=ye(new lt(b,m,.05),u,e+f,t+p,Ut+.035);d.add(g)}}tree(e,t,n,s){let r=this.s,a=new Ge,o=new bn,l=new Gn(0,0,0,"YXZ");r.add(ye(new rt(.02,.045,s,10),Ze("#3a2616",.9),e,t+s/2,n)),r.add(ye(new rt(.15,.11,.17,20),Ze("#7a1a1a",.5),e,t+.085,n));let c=Ze("#c8952c",.12,{metalness:.85}),h=Ze("#9a0f18",.1,{metalness:.6}),d=Ze("#cfd6dc",.1,{metalness:.9});for(let f=0;f<330;f++){let p=f/330,b=f*2.39996,m=(1-p)**.9*.47+.03,g=t+.2+p*(s-.22);for(let v=0;v<(p<.5?2:1);v++){let y=v?m*.45:Math.max(0,m-.24);l.set(.28-p*.75+ct(-.12,.12),b+v*.3,ct(-.3,.3)),o.setFromEuler(l);let w=Math.min(1,.5+m*1.3)*ct(.85,1.1);a.compose(zn(e+Math.sin(b)*y,g-y*.12,n+Math.cos(b)*y),o,zn(w,w,w)),this.sprigs.push(a.clone())}let x=Math.cos(b)>-.35;f%7===3&&x&&r.add(ye(new et(.034,16,12),[c,h,d][f%3],e+Math.sin(b)*(m+.015),g-.05,n+Math.cos(b)*(m+.015))),f%4===1&&x&&this.bulbs.add(e+Math.sin(b)*(m+.01),g,n+Math.cos(b)*(m+.01),.013)}let u=new ei;for(let f=0;f<10;f++){let p=f/10*6.283+Math.PI/2,b=f%2?.035:.085;u[f?"lineTo":"moveTo"](Math.cos(p)*b,Math.sin(p)*b)}r.add(ye(new Is(u,{depth:.015,bevelSize:.008,bevelThickness:.012,bevelSegments:2}),new Lt({color:"#d8a83a",metalness:.8,roughness:.2,emissive:"#ffb030",emissiveIntensity:1.1}),e,t+s+.05,n)),[["#7c1420","#d8b25a",-.42,.2],["#1d4a7a","#e8e0d0",-.15,.26],["#1f5a38","#a01018",.34,.22],["#d8c8a8","#7c1420",.12,.15]].forEach(([f,p,b,m])=>r.add(this.parcel(f,p,e+b,t,n+.42+ct(0,.1),m)))}parcel(e,t,n=0,s=0,r=0,a=.24){let o=new He,l=Ze(e,.45),c=Ze(t,.25);o.add(ye(new lt(1,.85,1),l,0,.425,0),ye(new lt(.16,.87,1.02),c,0,.43,0),ye(new lt(1.02,.87,.16),c,0,.43,0));for(let h of[-1,1]){let d=ye(new cn(.17,.045,8,18),c,h*.17,.98,0);d.scale.y=.7,d.rotation.z=h*.5,o.add(d)}return o.scale.setScalar(a),o.position.set(n,s,r),o.rotation.y=ct(-.4,.4),o}bedroom(){let e=it[2],t=this.s;this.add(pt("GothicBed_01",{h:.92,yaw:-Math.PI/2}),-3.55,e,-.98),this.add(pt("ClassicNightstand_01",{h:.4}),-5.35,e,-1.18),this.add(pt("vintage_oil_lamp",{h:.34}),-5.35,e+.4,-1.15),this.add(pt("painted_wooden_cabinet_02",{h:1.28}),-1.1,e,-1.2),this.add(pt("ornate_mirror_01",{h:.62}),.15,e+.55,-1.4),this.window_(-5,e+.95,.56,.5),this.window_(-2-.25,e+.92,.6,.6),this.art(-3.5,e+1.08,.28,"cheese");let n=new He,s=Ze("#f3f0e8",.12),r=[[0,.06],[.2,.06],[.27,.12],[.32,.38],[.36,.42],[.335,.43],[.29,.37],[.24,.15],[0,.12]].map(f=>new ee(...f)),a=ye(new hr(r,40),s);a.scale.set(1.75,1,.95),n.add(a);for(let f of[-.42,.42])for(let p of[-.17,.17])n.add(ye(new et(.05,12,10),Ze("#c79a4a",.25,{metalness:.9}),f,.04,p));this.water=ye(new es(.29,32),new hn({color:"#7fb8c8",roughness:.04,transparent:!0,opacity:.85,emissive:"#5ab0ff",emissiveIntensity:0}),0,.345,0,!1),this.water.rotation.x=-Math.PI/2,this.water.scale.x=1.75,n.add(this.water);let o=Ze("#ffffff",.6);for(let f=0;f<26;f++)n.add(ye(new et(ct(.025,.07),10,8),o,ct(-.42,.05),.355,ct(-.18,.2),!1));let l=pt("rubber_duck_toy",{h:.15});l.position.set(.25,.34,.05),n.add(l),this.duck=l,this.add(n,3.7,e,-.85);let c=Ze("#c79a4a",.25,{metalness:.9}),h=ye(new cn(.13,.02,10,20,Math.PI),c,4.42,e+.62,-1);t.add(h,ye(new rt(.02,.02,.62,10),c,4.55,e+.31,-1));let d=this.radio=new He;d.add(ye(new lt(.26,.16,.1),Ze("#7a1f1a",.35)),ye(new es(.055,20),Ze("#d8c8a0",.7),-.06,0,.051),ye(new An(.08,.05),new zt({color:"#ffb84a"}),.07,.02,.051)),t.add(Zt(.5,.025,.16,Ze("#efe6d6",.5),3.45,e+.98,-1.38)),this.radioY=e+1.075,this.add(d,3.45,this.radioY,-1.36),this.window_(2.05,e+.9,.56,.56);let u=ye(new An(1,.42),Ze("#d8d2c6",1),3.7,e+.005,-.2,!1);u.rotation.x=-Math.PI/2,t.add(u),this.puddle=ye(new es(.5,40),new hn({color:"#a8d8e8",roughness:.02,transparent:!0,opacity:0,emissive:"#6ac0ff",emissiveIntensity:0,depthWrite:!1}),3.7,e+.008,-.05,!1),this.puddle.rotation.x=-Math.PI/2,this.puddle.scale.set(2,.9,1),t.add(this.puddle),this.zapL=new Bn("#7ac4ff",0,5,1.2),this.zapL.position.set(3.7,e+.5,.3),t.add(this.zapL)}attic(){let e=it[3],t=this.gun=pt("cannon_01",{h:.52,yaw:Math.PI/2});this.add(t,-4.05,e,-.62),this.add(pt("treasure_chest",{w:.75,yaw:-.15}),3.55,e,-1.05),this.add(pt("cardboard_box_01",{h:.34,yaw:.2}),-1.5,e,-1.1),this.add(pt("cardboard_box_01",{h:.28,yaw:-.4}),-1.45,e+.34,-1.12),this.add(pt("wooden_crate_01",{w:.7}),-.6,e,-1.12),this.add(pt("concrete_cat_statue",{h:.42,yaw:.3}),-.62,e+.29,-1.1),this.add(pt("Rockingchair_01",{h:.72,yaw:-.6}),.85,e,-1),this.add(pt("vintage_suitcase",{w:.8}),1.65,e,-1.18),this.add(pt("bull_head",{h:.42}),.05,e+1,-1.35),this.add(pt("garden_gnome",{h:.5,yaw:-.3}),2.85,e,-1.1),this.window_(-2.75,e+.72,.55,.5),this.window_(2.2+.35,e+.88,.5,.42);let n=this.lantern=new He,s=pt("Lantern_01",{h:.24});s.position.y=-.42,n.add(s,ye(new rt(.004,.004,.22),Ze("#222"),0,-.1,0,!1));let r=ye(new et(.02,10,8),new zt({color:new pe("#ffa840").multiplyScalar(6)}),0,-.31,0,!1);n.add(r),this.add(n,.2,e+1.62,-.1),this.balls=new He;for(let a=0;a<4;a++)this.balls.add(ye(new et(.075,16,12),Ze("#22222a",.4,{metalness:.7}),a%3*.16+(a===3?.08:0),a===3?.2:.075,a===3?.02:0));this.add(this.balls,-4.95,e,-.95)}outside(){let e=this.s,t=ye(new et(45,32,20),new Kt({side:un,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p; void main(){p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p; float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);} void main(){ float y=p.y; vec3 c=mix(vec3(.05,.08,.17),vec3(.006,.012,.045),smoothstep(-.05,.35,y)); vec2 g=vec2(atan(p.x,-p.z)*90.,y*110.); vec2 i=floor(g),f=fract(g)-.5; float s=step(.965,h(i))*smoothstep(.22,.0,length(f+vec2(h(i+3.)-.5,h(i+7.)-.5)*.6)); c+=s*h(i+1.)*vec3(.8,.9,1.2); gl_FragColor=vec4(c,1.); }"}),0,0,0,!1);t.receiveShadow=!1,e.add(t);let n=ye(new et(1.15,32,24),new zt({color:new pe("#f6ecd0").multiplyScalar(1.35),fog:!1}),9.6,9.4,-26,!1);e.add(n);let s=new An(60,34,90,50),r=s.attributes.position;for(let m=0;m<r.count;m++){let g=r.getX(m),x=r.getY(m);r.setZ(m,Math.abs(g)<6.3&&x<4&&x>-4?-.02:(Math.sin(g*.7)+Math.sin(x*.9+g*.3))*.12+Math.max(0,x-3)*.055+Math.random()*.015)}s.computeVertexNormals();let a=ye(s,this.snow,0,Mr,-2);a.rotation.x=-Math.PI/2,this.at(a),e.add(a);let o=new Ge,l=new bn,c=new Gn(0,0,0,"YXZ"),h=(m,g,x)=>{for(let v=0;v<150;v++){let y=v/150,w=v*2.4,M=(1-y)*x*.33+.05;c.set(.3-y*.6,w,0),l.setFromEuler(c);let _=x*.75*(1.05-y*.5);o.compose(zn(m+Math.sin(w)*Math.max(0,M-.2*x*.5),Mr+.1+y*x,g+Math.cos(w)*Math.max(0,M-.2*x*.5)),l,zn(_,_,_)),this.sprigs2.push(o.clone())}};h(-7.1,-1.6,2.2),h(7.25,-1.9,2.7);for(let m=0;m<9;m++)h(-15+m*3.7+ct(-1,1),-11+ct(-2,2),ct(3,5));this.add(pt("garden_gnome",{h:.42,yaw:.5}),-6.75,Mr,.55);let d=700,u=new vt,f=new Float32Array(d*3);for(let m=0;m<d;m++){let g=ct(-9,9),x=ct(-6,4);Math.abs(g)<6.6&&x>-1.9&&x<1.2&&(x=ct(1.4,4)),f.set([g,ct(0,9),x],m*3)}u.setAttribute("position",new Ft(f,3)),this.flakes=new ar(u,new Cs({color:"#dfe9ff",size:.04,transparent:!0,opacity:.8,depthWrite:!1})),e.add(this.flakes);let p=new He;p.add(Zt(.62,1.05,.6,rn("red_brick_03",.7),0,0,0),Zt(.72,.1,.7,Ze("#9a8f80",.8),0,.52,0));let b=ye(new et(.4,20,10),this.snow,0,.56,0);b.scale.set(.95,.28,.9),p.add(b),this.add(p,-3.7,it[3]+1.62,-.75),this.chimney=[-3.7,it[3]+2.25]}garlands(){let e=new Ge,t=new bn,n=new Gn,s=Ze("#a01018",.4);for(let r=1;r<4;r++){let a=r===3?5.7:5.95;for(let o=0;o<230;o++){let l=o/230,c=-a+l*a*2,h=Math.abs(Math.sin(l*Math.PI*8))*.055;n.set(ct(-.9,.9),(o%2?1:-1)*Math.PI/2+ct(-.4,.4),0),t.setFromEuler(n),e.compose(zn(c,it[r]-.06-h,Sr+.05),t,zn(.55,.55,.55)),this.sprigs2.push(e.clone()),o%5===0&&this.bulbs.add(c,it[r]-.09-h,Sr+.1,.015)}for(let o=0;o<=8;o++)this.bow(-a+o*a/4,it[r]-.045,Sr+.1,s)}for(let r of Gs){let a=bt(r.x),o=it[r.f],l=new ei;l.moveTo(-.2,0),l.lineTo(-.2,.24),l.absarc(0,.24,.2,Math.PI,0,!0),l.lineTo(.2,0);let c=ye(new Ds(l,20),new Lt({color:"#0a0503",roughness:1,emissive:"#ff8a30",emissiveIntensity:.22}),a,o,Ut+.045,!1);this.s.add(c),(this.holeM||=[]).push(c.material);for(let u=0;u<44;u++){let f=Math.PI*u/43,p=Math.cos(f)*.25,b=Math.sin(f)*.25;n.set(ct(-.8,.8),f*0+(u%2?1.2:-1.2),ct(-1,1)),t.setFromEuler(n),e.compose(zn(a+p,o+.24+b,Ut+.07),t,zn(.42,.42,.42)),this.sprigs2.push(e.clone()),u%5===2&&this.bulbs.add(a+p,o+.24+b,Ut+.12,.014)}this.bow(a,o+.5,Ut+.13,s);let h=this.label("HOME",.3,.1,"#c79a4a","#1a0f06");h.position.set(a,o+.68,Ut+.04),this.s.add(h);let d=new Bn("#ff9a40",.9,1.5,1.4);d.position.set(a,o+.25,Ut+.35),this.s.add(d)}}bow(e,t,n,s){let r=new He;for(let a of[-1,1]){let o=ye(new cn(.032,.012,7,16),s,a*.034,0,0);o.scale.set(1.1,.75,1.4),r.add(o);let l=ye(new lt(.018,.09,.006),s,a*.018,-.05,0);l.rotation.z=a*.3,r.add(l)}r.add(ye(new et(.015,8,8),s)),this.add(r,e,t,n)}levers(){let e=Ze("#b58a3a",.28,{metalness:.9}),t=Ze("#241a14",.5),n=Ze("#a01018",.2);this.lev=Er.map(s=>{let r=new He,a=new He;r.add(ye(new lt(.16,.22,.1),t,0,.32,0),ye(new lt(.19,.025,.13),e,0,.435,0),ye(new rt(.018,.018,.22,8),e,0,.11,0),ye(new rt(.07,.08,.02,16),e,0,.01,0)),a.add(ye(new rt(.012,.012,.2,8),e,0,.1,0),ye(new et(.036,16,12),n,0,.21,0)),a.position.set(0,.34,.06),r.add(a);let o=ye(new et(.024,12,10),new zt({color:"#0f0"}),0,.47,0,!1);return r.add(o),this.add(r,bt(s.x),it[s.f],-.42),{id:s.id,g:r,arm:a,lamp:o}})}update(e,t,n,s){this.t+=e;let r=this.t,a=t&&t.mod.dark?1:0;this.dim+=((a?0:1)-this.dim)*Math.min(1,e*3);let o=this.dim;this.hemi.intensity=.035+.3*o,this.moon.intensity=.16+.59*o,this.s.environmentIntensity=.03+.13*o;for(let u of this.lamps){let f=a&&Math.random()<.004?.7:0;u.flick=Math.max(f,u.flick-e*6);let p=Math.max(o,u.flick*.5)*(u.f===3?.92+Math.sin(r*9)*.04:1)*(u===this.chand&&this.chandO.position.y<this.chandTop-.1?.15:1);u.s.intensity=u.i*p,u.p.intensity=u.i*.2*p,u.b&&u.b.material.color.set("#ffd9a0").multiplyScalar(.05+4*p)}let l=.8+Math.sin(r*11)*.1+Math.sin(r*17.3)*.08+Math.sin(r*29)*.05,c=0;this.bulbs.update(r,1),this.lantern.rotation.z=Math.sin(r*1.3)*.12;let h=this.lamps[6];h.s.position.x=.2+Math.sin(this.lantern.rotation.z)*.4;let d=this.flakes.geometry.attributes.position;for(let u=0;u<d.count;u++){let f=d.getY(u)-e*(.35+u%7*.05);f<Mr&&(f=9),d.setY(u,f),d.setX(u,d.getX(u)+Math.sin(r+u)*e*.12)}d.needsUpdate=!0,this.duck.rotation.z=Math.sin(r*1.7)*.08,this.duck.position.y=.34+Math.sin(r*1.3)*.006,Math.random()<e*5&&n.puffs.add(zn(this.chimney[0]+ct(-.1,.1),this.chimney[1],-.75),zn(.12,.5,0),{r:.14,grow:.28,life:3.4,col:[.12,.13,.17],a:.32,drag:.2});for(let u of this.lev){let f=t&&t.cons.find(g=>g.id===u.id),p=!f||f.cool<=0,b=f&&f.hot,m=f&&f.t>=0?f.t:99;if(u.lamp.material.color.set(p?b?Math.sin(r*22)>0?"#ffffff":"#30ff50":"#1aa83a":"#c01010").multiplyScalar(b?5:2.2),u.arm.rotation.z+=((m<.6?-1:.6)-u.arm.rotation.z)*Math.min(1,e*16),u.id==="fire"&&(c=m<.95?Math.sin(Math.min(1,m/.95)*Math.PI):0,c>.1))for(let g=0;g<9;g++)n.puffs.add(zn(-3.7+ct(-.62,.62),it[1]+ct(.12,.6),-.75),zn(ct(-.7,.7),ct(.2,1.6),ct(2.2,4.4)),{r:ct(.12,.24),grow:.3,life:ct(.2,.45),add:1,cool:1,col:[4.2,1.5,.35],a:.85,drag:2.5});if(u.id==="lamp"){let g=this.chandTop,x=it[1]+.02;this.chandO.position.y=m<.3?g-(g-x)*(m/.3)**2:m<2.2?x:m<4?x+(g-x)*(m-2.2)/1.8:g,this.chandO.rotation.z=m>.3&&m<2.2?.12:Math.sin(r*1.1)*.02,f&&m>=.3&&!f.fx&&(f.fx=1,n.shake=.3,Sfx.thud(),Sfx.shatter(),n.spark(802,520,50,{v:600}),n.puff(802,535,16,{v:260}),n.flash(802,480,40,.3)),this.chand.s.position.y=this.chandO.position.y+.52-.02,this.chand.p.position.y=this.chandO.position.y+.4}if(u.id==="bath"){let g=this.radioY,x=it[2]+.36,v=Math.min(1,m/.5);this.radio.position.set(m<6?3.45+v*.1:3.45,m<.5?g+Math.sin(v*3.1)*.1-(g-x)*v*v:m<6?x:g,m<6?-1.36+v*.5:-1.36);let y=m>.5&&m<1.15?1:0,w=m<4?Math.min(1,Math.max(0,m-.4)*5)*Math.min(1,4-m):0;this.puddle.material.opacity=w*.55,this.puddle.material.emissiveIntensity=y*ct(.5,2.5),this.water.material.emissiveIntensity=y*ct(1,4),this.zapL.intensity=y*ct(2,12),f&&m>=.5&&!f.fx&&(f.fx=1,Sfx.zap(),Sfx.splat(),n.shake=.12,n.puff(1010,350,20,{col:[.5,.6,.7],v:200,up:160,a:.35})),y&&n.spark(1010+ct(-95,95),388-ct(0,40),3,{col:[2,4,8],v:260})}if(u.id==="grind"){let g=m<.75?Math.min(1,m*9):Math.max(0,1-(m-.75)*3);this.flaps[0].rotation.z=-g*1.45,this.flaps[1].rotation.z=g*1.45,this.wheel.rotation.z-=e*(m<3?14:.3)}u.id==="cannon"&&(this.gun.position.x=-4.05-(m<1?Math.exp(-m*5)*.35:0),f&&m>=.15&&!f.fx&&(f.fx=1,n.flash(335,200,90,.35),n.shake=.3,Sfx.boom(),n.puff(340,200,34,{v:420,r:1.8,col:[.3,.29,.27]}),n.spark(335,200,40,{v:900})))}this.fireL.intensity=7*l+c*60;for(let u of this.flames)u.material.uniforms.t.value=r,u.material.uniforms.k.value=.55+c*1.5,u.scale.set(1,1+c*.5,1);this.treeL.intensity=1.3+Math.sin(r*2)*.3;for(let u of this.holeM)u.emissiveIntensity=t&&t.mice&&t.mice.some(f=>f.carry)?.9+Math.sin(r*7)*.6:.2}};var bi=(i,e,t)=>new P(i,e,t),ni=(i,e)=>i+Math.random()*(e-i),xn=(i,e,t)=>i<e?e:i>t?t:i,xi=(i,e,t)=>i+(e-i)*t,Dg=i=>1-(1-xn(i,0,1))**3,Fe=Math.sin,ii=Math.cos,$t=(i,e=.5,t={})=>new Lt({color:i,roughness:e,...t}),Ot=(i,e,t=0,n=0,s=0)=>{let r=new Ue(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r},fs=(...i)=>{let e=new He;return i.length&&e.add(...i),e},Z1={},$1=(i,e)=>Z1[i]||=e(),Q1=()=>$1("stripe",()=>{let i=document.createElement("canvas");i.width=32,i.height=128;let e=i.getContext("2d");e.fillStyle="#fbf6ee",e.fillRect(0,0,32,128),e.fillStyle="#a80f1a";for(let n=-1;n<5;n++)e.beginPath(),e.moveTo(0,n*32+32),e.lineTo(32,n*32),e.lineTo(32,n*32+15),e.lineTo(0,n*32+47),e.fill();let t=new qn(i);return t.colorSpace=Nt,t.wrapS=t.wrapT=hi,t.repeat.set(2,2),$t("#fff",.12,{map:t})}),Vs={axe:()=>{let i=pt("wooden_axe_03",{h:.44,yaw:Math.PI/2});return i.children[0].position.y-=.2,fs(i)},spear:()=>fs(Ot(new rt(.022,.022,.72,14),Q1()),Ot(new di(.022,.17,14),$t("#fbf6ee",.08),0,.44)),bomb:()=>{let i=fs(Ot(new et(.095,26,20),$t("#2a120a",.55))),e=Ot(new et(.099,26,12,0,6.3,0,1.05),$t("#f7f1e6",.3)),t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)t.getY(n)<.06&&t.setY(n,t.getY(n)-Math.max(0,Fe(Math.atan2(t.getZ(n),t.getX(n))*5))*.035);return e.geometry.computeVertexNormals(),i.add(e,Ot(new et(.022,10,8),$t("#b00d18",.15),.02,.108,.01),Ot(new rt(.007,.007,.08,6),$t("#c8a878",.9),-.02,.13)),i.add(Ot(new et(.016,8,8),new zt({color:new pe("#ffb040").multiplyScalar(8)}),-.02,.175)),i},lights:()=>{let i=new He;for(let e=0;e<14;e++){let t=e/14*6.28;i.add(Ot(new et(.014,8,8),new zt({color:new pe(["#ff2a18","#ffb020","#28d060","#2a7cff"][e%4]).multiplyScalar(4)}),ii(t)*.075,Fe(t)*.075))}return i.add(Ot(new cn(.075,.006,6,24),$t("#123",.6))),i},cake:()=>{let i=fs(Ot(new rt(.46,.5,.36,40),$t("#3a1a0c",.8),0,.18)),e=Ot(new rt(.47,.485,.16,60,3),$t("#f7f1e6",.35),0,.31),t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)t.getY(n)<-.05&&Math.hypot(t.getX(n),t.getZ(n))>.3&&t.setY(n,t.getY(n)-Math.max(0,Fe(Math.atan2(t.getZ(n),t.getX(n))*9))*.1);e.geometry.computeVertexNormals(),i.add(e);for(let n=0;n<9;n++){let s=n/9*6.28;i.add(Ot(new et(.045,14,10),$t("#a00c16",.12),ii(s)*.33,.42,Fe(s)*.33))}for(let n=0;n<40;n++){let s=ni(0,6.28);i.add(Ot(new et(.02,6,5),$t(["#8a3010","#c89030","#4a6a20"][n%3],.4),ii(s)*.485,ni(.03,.2),Fe(s)*.485))}return i},rocket:()=>{let i=fs(Ot(new rt(.045,.045,.26,18),$t("#a80f1a",.35)),Ot(new di(.06,.12,18),$t("#c8a03a",.25,{metalness:.7}),0,.19),Ot(new rt(.007,.007,.5,6),$t("#a8885a",.8),.04,-.22));for(let e of[-.08,.06])i.add(Ot(new rt(.047,.047,.03,18),$t("#e8d8a0",.3),0,e));return i},saw:()=>{let i=$t("#c8560f",.35),e=$t("#17171a",.5),t=$t("#b8c0c8",.25,{metalness:.9}),n=fs(Ot(new lt(.13,.17,.11),i,0,-.02),Ot(new lt(.05,.09,.1),e,-.07,-.05),Ot(new cn(.06,.013,8,18,3.4),e,0,.07,0)),s=Ot(new lt(.075,.4,.014),t,0,.27);n.add(s,Ot(new rt(.0375,.0375,.014,16),t,0,.47)),n.children.at(-1).rotation.x=Math.PI/2;let r=fs();for(let a=0;a<16;a++)for(let o of[-1,1])r.add(Ot(new lt(.014,.014,.02),e,o*.042,.09+a*.025));return n.add(r),n.userData.teeth=r,n},torch:()=>{let i=pt("brass_blowtorch",{h:.22,yaw:-Math.PI/2});return i.children[0].position.y-=.08,fs(i)},cheese:()=>{let i=new ei([[-.15,0],[.15,0],[.15,.15],[-.15,.03]].map(t=>new ee(...t)));for(let[t,n,s]of[[.08,.06,.022],[-.02,.035,.014],[.11,.11,.013]]){let r=new lr;r.absarc(t,n,s,0,7),i.holes.push(r)}let e=Ot(new Is(i,{depth:.13,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:12}),$t("#e2a21c",.38),0,0,-.065);return fs(e,Ot(new lt(.008,.15,.148),$t("#a8481a",.4),.158,.075))}},Tf=(i,e=1)=>({lLx:-Fe(i)*.95*e,kL:Math.max(0,ii(i))*1.25*e,fL:.1,lRx:Fe(i)*.95*e,kR:Math.max(0,-ii(i))*1.25*e,fR:.1,hipY:Math.abs(ii(i))*.025*e-.012,hipX:.16*e,spY:Fe(i)*.22*e,hdX:-.12*e,aLx:Fe(i)*1*e,aRx:-Fe(i)*1*e,eL:-.95,eR:-.95}),eM={aRx:-1.25,aRz:-.5,eR:-.4};function tM(i,e,t){let n=i.kind==="cat",s=Math.abs(i.vx)>25||Math.abs(i.want)>0,r=s&&i.state==="run"?Tf(i.ph):{tail:.3},a=n?e.mice:e.cats,o=a.find(l=>l.f===i.f&&l.state!=="dead"&&Math.abs(l.x-i.x)<190);if(n?(r.tilt=.38,r.lid=.34,s&&!i.item&&o&&Object.assign(r,{aLx:-1.35+Fe(i.ph)*.2,aRx:-1.35-Fe(i.ph)*.2,eL:-.25,eR:-.25,jaw:.45,hipX:.28,hdX:-.25}),i.ai&&i.ai.lick>0&&Object.assign(r,{aRx:-2,aRz:-.75,eR:-1.5,hdX:.25+Fe(t*9)*.12,hdZ:.25,tongue:1,jaw:.3,lid:.75,tilt:0}),o&&(o.saw>0||o.torch>0)&&Object.assign(r,{lid:0,tilt:-.35,jaw:.6,aLx:-2.6,aRx:-2.6,wide:1})):(r.tilt=o?-.3:.32,r.lid=o?0:.32,o&&(r.jaw=.3),i.carry&&(r.aLx=-2.75,r.aRx=-2.75,r.aLz=-.15,r.aRz=-.15,r.eL=r.eR=-.1)),i.item&&!(i.carry&&!n)&&Object.assign(r,eM),i.saw>0&&Object.assign(r,{aRx:-1.3,eR:-.3,aLx:-1.4,aLy:-.5,eL:-.5,jaw:.55,tilt:.5,lid:.2,spZ:Fe(t*60)*.02}),i.torch>0&&Object.assign(r,{aRx:-1.45,eR:-.1,jaw:.4,tilt:.5}),i.throwT>0&&Object.assign(r,{aRx:-1.9+i.throwT/.25*-1.2,eR:-.1,spY:.4}),i.state==="climb")return{aLx:-2.5+Fe(i.ph)*.45,aRx:-2.5-Fe(i.ph)*.45,aLz:-.25,aRz:-.25,eL:-.5,eR:-.5,lLx:-.7+Fe(i.ph)*.5,lRx:-.7-Fe(i.ph)*.5,kL:1.1-Fe(i.ph)*.4,kR:1.1+Fe(i.ph)*.4,hdX:-.4};if(i.state==="air"&&Object.assign(r,{lLx:-1.1,kL:1.5,lRx:.5,kR:1.2,aLx:-2.4,aLz:.1,jaw:.3,lid:0}),i.state==="windup")return{hipY:-.13,hipX:.75,hipZ:Fe(t*42)*.13,lLx:-1.3,lRx:-1.3,kL:1.7,kR:1.7,fL:-.5,fR:-.5,hdX:-.75,aLx:-.9,aRx:-.9,tilt:.55,lid:.2,tail:1.2,jaw:.15,wide:1};if(i.state==="pounce")return{hipX:1.2,hdX:-.9,aLx:-2.6,aRx:-2.6,aLz:-.3,aRz:-.3,eL:-.1,eR:-.1,lLx:.5,lRx:.7,kL:.3,kR:.4,jaw:.75,tilt:.5,lid:.1};if(i.state==="skid")return{hipX:-.35,lLx:-.7,lRx:-.95,kL:.1,kR:.1,aLx:-2.2+Fe(t*24)*.5,aRx:-2+ii(t*24)*.5,jaw:.5,lid:0,wide:1};if(i.state==="stun")return{hdZ:Fe(t*6)*.3,hdX:.15,lid:.62,jaw:.35,tongue:1,spZ:Fe(t*4)*.12,aLz:-.4,aRz:-.4,look:Fe(t*7)};if(i.state==="eat"){let l=2.5-i.eat;return l<.75?{aRx:-2.75,aRz:-.35,eR:-.35,hdX:-.75,chX:-.15,jaw:1,lid:.1}:l<1.7?{jaw:.12+Math.abs(Fe(t*13))*.35,lid:.55,hdX:-.05,aLx:-.8,eL:-1.4,aRx:-.8,eR:-1.4}:{jaw:l<2?.9:.1,hdX:-.3,lid:.6,aLx:-.55,eL:-1.5,tilt:0}}return!n&&(i.taunt>0||!s&&e.cats.some(l=>l.state==="dead"&&l.t<2.6))&&Object.assign(r,{hdX:-.4+Fe(t*17)*.07,jaw:.5+Fe(t*17)*.25,lid:.7,tilt:0,spX:-.12,aLx:i.taunt>0?-2.2:-.8,eL:i.taunt>0?-.4:-1.4,spZ:Fe(t*17)*.03}),i.pull>0&&(r.aLx=-1.6),!s&&i.state==="run"&&(r.hdY=Fe(t*.9)*.25),r}var Af=class{constructor(e,t){this.look=e,this.scene=t,this.c=new Aa(e,{size:e==="boss"?1.07:1}),t.add(this.c.root),this.husks=null,this.yaw=0,this.held={},this.gore=0,this.z=0,e==="boss"&&this.beard()}beard(){let e=new et(.12,26,20),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getY(s),a=1+.22*Fe(t.getX(s)*90+r*30)*.4;t.setXYZ(s,t.getX(s)*a*(r<0?1+r*3:1),r*(r<0?1.9:.5),t.getZ(s)*.55*a)}e.computeVertexNormals(),this.c.b.head.add(Ot(e,$t("#f4efe6",1),0,-.045,.1));let n=Ot(new cn(.158,.024,8,36),$t("#120c0a",.35),0,.03,.015);n.rotation.x=Math.PI/2,this.c.b.spine.add(n,Ot(new lt(.075,.06,.02),$t("#c8a03a",.2,{metalness:.9}),0,.03,.185))}makeHusks(){this.husks||(this.husks=[1,-1].map(e=>{let t=new Aa(this.look,{clip:1,size:this.look==="boss"?1.07:1});return t.side=e,t.root.visible=!1,this.scene.add(t.root),t}))}hold(e){for(let t in this.held)this.held[t].visible=t===e;if(e&&!this.held[e]){let t=this.held[e]=Vs[e]();e==="cake"&&t.scale.setScalar(.36),t.scale.multiplyScalar(this.c.kind==="cat"?1.05:1.45),t.rotation.set(Math.PI/2,e==="torch"?0:-Math.PI/2,0,"YXZ"),e==="axe"&&(t.quaternion.setFromRotationMatrix(new Ge().makeBasis(bi(0,-1,0),bi(0,0,1),bi(-1,0,0))),t.rotateZ(-.35),t.scale.multiplyScalar(1.3)),(e==="saw"||e==="spear"||e==="rocket")&&t.rotation.set(Math.PI,0,0),t.position.set(0,e==="saw"||e==="spear"?-.05:0,.02),this.c.grip.add(t)}}born(){this.c.reset(),this.gore*=.5,this.husks&&this.husks.forEach(e=>e.root.visible=!1),this.c.u.uGore.value=this.gore,this.seam(0)}seam(){}hide(){this.c.root.visible=!1,this.husks&&this.husks.forEach(e=>e.root.visible=!1)}update(e,t,n,s){let r=this.c,a=r.t,o=e.kind==="cat",l=r.root,c=o?-.03-s*.1:.17-s*.08,h=e.face*(Math.PI/2-.38),d;this.gore=Math.max(0,this.gore-n*.012),r.u.uGore.value=Opt.nice?this.gore*.5:this.gore,l.visible=!(e.inv>0&&e.state!=="stun"&&e.state!=="dead"&&e.state!=="hole"&&Fe(a*34)>.35);for(let p of r.face.eyes)p.material.emissiveIntensity=t.mod.dark&&o?2.6:.06;if(e.state==="dead")return this.dying(e,t,n,c);if(r.body.rotation.set(0,0,0),e.state==="climb"&&(h=Math.PI,c=.1),e.state==="hole"){let p=.9-e.hole;c=xi(c,Ut+.1,Math.min(1,p*5)*(e.hole<.2?e.hole*5:1)),h=e.hole<.35?0:Math.PI,l.visible=!(p>.22&&e.hole>.22),d=Tf(a*14)}if(r.u.uBurn.value=e.sooty?.9:0,d=d||tM(e,t,a),t.over){let p=t.over.why==="cat"===o;h=0,d=p?{hdX:-.35+Fe(a*15)*.08,jaw:.55+Fe(a*15)*.25,lid:.7,spX:-.1,aLx:o?-.6:-2.6,eL:o?-1.5:-.3,aRx:o?-.6:-2.4+Fe(a*9)*.3,eR:o?-1.5:-.3,hipY:Math.abs(Fe(a*7))*.03}:{hdX:.45,lid:.5,tilt:-.4,spX:.2}}r.pose(d,n,e.state==="pounce"||e.throwT>0?30:17);let u=h-this.yaw;for(;u>Math.PI;)u-=6.283;for(;u<-Math.PI;)u+=6.283;this.yaw+=u*(1-Math.exp(-15*n)),l.rotation.set(0,this.yaw,0),this.z+=(c-this.z)*(1-Math.exp(-14*n)),l.position.set(bt(e.x),Ct(e.y),this.z),e.throwT>0&&(e.throwT-=n),e.pull>0&&(e.pull-=n),this.hold(e.saw>0?"saw":e.torch>0?"torch":e.item&&!(e.carry&&!o)&&e.state!=="climb"?e.item.type:null);let f=this.held.saw;f&&f.visible&&(f.position.x=ni(-.004,.004),f.userData.teeth.position.y=a*3%.025),o||(this.cheese||=(()=>{let p=Vs.cheese();return p.scale.setScalar(.85),this.scene.add(p),p})(),this.cheese.visible=e.carry&&l.visible,this.cheese.position.set(bt(e.x),Ct(e.y)+.7+Math.abs(Fe(e.ph))*.02,this.z),this.cheese.rotation.set(0,this.yaw-1.2,Fe(e.ph)*.08))}dying(e,t,n,s){let r=this.c,a=r.root,o=e.t,l=e.how,c=r.size,h={lid:0,wide:1,aLz:-.5,aRz:-.5,hdX:.02,shut:o>.3&&o<.4||o>.62&&o<.7};this.hold(null),this.cheese&&(this.cheese.visible=!1),a.visible=!e.gone&&l!=="shred"&&l!=="gone",a.position.set(bt(e.x),Ct(e.y),this.z);let d=(u,f=14)=>{this.yaw+=(u-this.yaw)*(1-Math.exp(-f*n)),a.rotation.set(0,this.yaw,0)};if(l==="split")if(this.makeHusks(),o<.95)d(.05),r.pose(h,n,14),r.u.uSeam.value=xn((o-.4)/.35,0,1);else{a.visible=!1;let u=xn((o-.95)/.85,0,1),f=u*u;for(let p of this.husks)p.root.visible||(p.root.visible=!0,p.copyPose(r),p.face.lids.forEach((b,m)=>b.U.rotation.copy(r.face.lids[m].U.rotation))),p.root.position.set(bt(e.x)+p.side*(.02+Dg(u)*.16)*c,Ct(e.y)+(u>=1?.05:0),this.z),p.root.rotation.set(0,0,0),p.root.rotation.order="ZYX",p.root.rotation.y=p.side*Dg(u*1.5)*.8,p.root.rotation.z=-p.side*f*1.42,p.clipTo(p.side)}else if(l==="head")r.lost.head||r.lose("head"),r.hat.visible=!1,o<1.8?(d(e.face*1,10),r.pose({...Tf(e.ph,.8),aLx:-1.5+Fe(o*9)*.5,aRx:-1.4+ii(o*11)*.5,aLz:-.3+Fe(o*7)*.4,aRz:-.3+ii(o*8)*.4,eL:-.3,eR:-.3},n)):(r.pose({aLx:-2.4,aRx:-2.2,lLx:.1},n,6),r.body.rotation.x=xn((o-1.8)/.3,0,1)**2*1.5);else if(l==="burnt")d(.1),r.u.uBurn.value=xn(o*6,0,1),r.u.uGlow.value=Math.max(.15,1-o*.5),r.u.uLen.value=.4,r.pose({...h,aLz:-.1,aRz:-.1,shut:o>.5&&o<.6||o>.9&&o<.98||o>1.1&&o<1.18},n,30);else if(l==="flat"||l==="lamped"){let u=1+Fe(o*26)*.12*Math.exp(-o*3);d(.25,40),r.pose({aLx:-1.4,aRx:-1.4,aLz:.3,aRz:.3,lLz:.7,lRz:.7,lid:0,tongue:1,jaw:.5},n,40),r.body.scale.set(c*1.5*u,c*.075/u,c*1.35*u)}else if(l==="zap")d(0),r.xray(Fe(o*62)>0),r.pose({aLz:.9+Fe(o*70)*.1,aRz:.9+ii(o*66)*.1,eL:-.6,eR:-.6,lLz:.35,lRz:.35,jaw:.9,lid:0,wide:1,tail:2,hdZ:Fe(o*55)*.1},n,40);else if(l==="rocket")this.rk||=(()=>{let u=Vs.rocket();return u.scale.setScalar(1.5),this.scene.add(u),u})(),this.rk.visible=!e.gone,this.rk.position.set(bt(e.x)-.05,Ct(e.y)+.35,this.z+.22),d(.1),r.pose({aLz:1.3+Fe(o*22)*.3,aRz:1.3+ii(o*20)*.3,lLx:Fe(o*19)*.7,lRx:-Fe(o*19)*.7,jaw:.95,lid:0,wide:1},n,30),e.gone&&(this.rk.visible=!1);else if(l==="holed")d(0,20),r.u.uHole.value||r.hole(Ng(e)?.105:.1),r.pose({...h,hdX:o>.75&&o<1.35?.75:0,aLx:o>.8&&o<1.7?-.9:0,eL:o>.8&&o<1.7?-1.5:-.35,shut:o>.4&&o<.5||o>1.5&&o<1.6},n,13),r.body.rotation.x=-(xn((o-1.85)/.32,0,1)**2)*1.5;else if(l==="impaled"){let u=xn(o/.26,0,1),f=(e.dir||1)*.95*u,p=xn((o-1.5)/1.1,0,1)**2*.3,b=xn(bt(e.x)+f,-5.6,5.6);e.px=b*100+640,this.sp||=(()=>{let g=Vs.spear();return g.scale.setScalar(1.25),this.scene.add(g),g})(),this.sp.visible=a.visible,a.position.set(b,Ct(e.y)+(Ng(e)?.16:.5)*u-p,xi(this.z,Ut+.24*c,u)),this.yaw=xi(this.yaw,0,u),a.rotation.set(0,this.yaw,(e.dir||1)*-.14*u);let m=Math.exp(-o*1.6);r.pose({aLx:-.3-1.6*m,aRx:-.3-1.6*m,aLz:-.4+Fe(o*31)*.4*m,aRz:-.4+ii(o*29)*.4*m,lLx:Fe(o*27)*.6*m,lRx:-Fe(o*27)*.6*m,hdX:xi(.7,0,m),jaw:.5,lid:o<1?0:.6,tongue:o>1,wide:o<1},n,24),this.sp.position.set(b,a.position.y+.6*c,a.position.z+.16),this.sp.rotation.set(-Math.PI/2+.1,0,(e.dir||1)*.25)}else if(l==="minced")d(0),a.position.z=0,r.pose({aLz:1.7,aRz:1.7,jaw:1,lid:0,wide:1,lLx:Fe(o*30)*.5,lRx:-Fe(o*30)*.5},n,30);else if(l==="eaten"){let u=e.killer,f=o;if(a.visible=f<.95&&!!u,u){let p=xn((f-.45)/.45,0,1);a.position.set(bt(u.x)+u.face*xi(.2,.13,p),Ct(u.y)+xi(1.02,.62,p),.1),a.rotation.set(0,Fe(o*9)*.5,Math.PI),r.body.scale.setScalar(c*xi(1,.55,p)),r.pose({aLz:Fe(o*33)*.9,aRz:ii(o*31)*.9,lLx:Fe(o*28)*.8,lRx:-Fe(o*28)*.8,jaw:.9,lid:0,wide:1},n,30)}}l!=="impaled"&&this.sp&&(this.sp.visible=!1),l==="impaled"&&!a.visible&&(this.sp.visible=!1)}},Ng=i=>i.kind==="cat",Wh=class{constructor(){let e=this.r=new bh({antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=pr,e.toneMapping=br,e.toneMappingExposure=1.12,e.localClippingEnabled=!0,e.domElement.style.gridArea="1/1",document.body.prepend(e.domElement);let t=this.s=new Es;t.fog=new io("#0c1530",24,60),t.environment=new xa(e).fromScene(new Ah,.04).texture,t.environmentIntensity=.16,this.cam=new gn(27,16/9,.5,80),this.at=bi(0,3.12,0),this.pos=bi(0,3.4,15.3),this.zoom=0,this.pup=new Map,this.things=new Map,this.pools={},this.t=0,this.q=1.5,this.ms=12,this.shot=null}build(){this.fx=new Gh(this.s),this.icons={},this.house=new Vh(this.s),this.spare={};for(let e of["ginger","smoke","boss","grey","brown"]){let t=new Af(e,this.s);t.makeHusks(),t.hide(),this.spare[e]=t}this.post()}portraits(){let e=this.r,t=new Es,n=new Bi("#ffe2b8",3.2),s=new gn(24,1,.1,20);t.environment=this.s.environment,t.environmentIntensity=.5,n.position.set(-1.5,2,3),t.add(n);let r=new Bi("#7aa0ff",2.2);r.position.set(2,1,-2),t.add(r),e.setPixelRatio(1),e.setSize(192,192,!1),e.setClearColor(0,0);let a=(o,l,c,h)=>{t.add(l),s.position.set(c.x+h*.35,c.y+h*.05,h),s.lookAt(c),e.render(t,s);let d=document.createElement("canvas");d.width=d.height=192,d.getContext("2d").drawImage(e.domElement,0,0,192,192),this.icons[o]=d,t.remove(l)};for(let o of["ginger","smoke","boss","grey","brown"]){let l=new Aa(o),c=l.kind==="mouse";l.pose({jaw:.35,tilt:.4,lid:.28},.1,99),a(o,l.root,bi(0,c?.575:.96,0),c?1.2:1.4),(o==="ginger"||o==="grey")&&(l.pose({jaw:.1,lid:.55,hdZ:.5,tongue:1,look:.5},.1,99),l.u.uGore.value=.45,a(o+"Dead",l.root,bi(0,c?.575:.96,0),c?1.2:1.4))}for(let o of["axe","spear","bomb","lights","cake","rocket","saw","torch","cheese"]){let l=Vs[o]();l.rotation.set(0,o==="cheese"?-.5:0,o==="cheese"||o==="cake"||o==="bomb"?0:-.7);let c=new vn().setFromObject(l),h=c.getSize(bi()).length();a(o,l,c.getCenter(bi()),h*2.3)}}post(){let e=new ln(8,8,{type:Mn,samples:4}),t=this.comp=new wh(this.r,e);t.addPass(new Eh(this.s,this.cam)),this.bloom=new Ea(new ee(8,8),.34,.5,1.35),t.addPass(this.bloom),t.addPass(new Th),this.grade=new wa({uniforms:{tDiffuse:{value:null},t:{value:0},dim:{value:0},hurt:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse; uniform float t,dim,hurt; varying vec2 u; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);} void main(){ vec2 d=u-.5; float v=dot(d,d); vec3 c; c.r=texture2D(tDiffuse,u+d*v*.006).r; c.g=texture2D(tDiffuse,u).g; c.b=texture2D(tDiffuse,u-d*v*.006).b; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.06); c=mix(c,c*c*(3.-2.*c),.25); c*=1.-v*.85; c+=(h(u*900.)-.5)*.028; c=mix(c,vec3(.35,.0,.01)*l*2.,hurt); c*=1.-dim; gl_FragColor=vec4(c,1.); }"}),t.addPass(this.grade)}fit(){let e=Stage.cv,t=parseFloat(e.style.width),n=parseFloat(e.style.height),s=Math.min(devicePixelRatio||1,this.q);this.fw===t&&this.fh===n&&this.fk===s||(this.fw=t,this.fh=n,this.fk=s,this.r.setPixelRatio(s),this.r.setSize(t,n),this.comp.setPixelRatio(s),this.comp.setSize(t,n))}newGame(e){for(let t of this.pup.values())t.hide();this.pup.clear(),this.fx.reset();for(let[,t]of this.things)this.scrap(t);this.things.clear();for(let t of[...e.mice,...e.cats]){let n=this.spare[t.look];n.gore=0,n.born(),n.yaw=t.face*1.2,this.pup.set(t,n)}this.zoom=0}tell(e,t){if(e==="flame"){for(let n=0;n<3;n++)this.fx.puffs.add(bi(bt(t.x),Ct(t.y),.12),bi(t.face*ni(3,4.6),ni(-.25,.35),ni(-.3,.3)),{r:ni(.04,.07),grow:.42,life:ni(.2,.34),add:1,cool:1,col:[3.4,1.6,.6],a:.8,drag:2});Math.random()<.3&&this.fx.flash(t.x+t.face*60,t.y,9,.2)}if(e==="kill"){this.shot={v:t.v,by:t.by,t:0};for(let[s,r]of this.pup)s!==t.v&&s.f===t.v.f&&Math.abs(s.x-t.v.x)<230&&(r.gore=Math.min(.62,r.gore+.2));let n=this.pup.get(t.v);n&&/shred|split|head|holed|impaled/.test(t.how)&&(n.gore=Math.min(.7,n.gore+.3))}if(e==="born"){let n=this.pup.get(t.v);n&&n.born()}if(e==="limb"){let n=this.pup.get(t.v);n&&(n.c.lose(t.part),n.gore=Math.min(.7,n.gore+.25))}}scrap(e){this.s.remove(e),e.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()})}thing(e,t,n){let s=this.things.get(e);return s||(s=t(),this.s.add(s),this.things.set(e,s)),n.add(e),s}ghostly(e){let t=vr[e].kind,n=new He,s=new Kt({transparent:!0,depthWrite:!1,uniforms:{a:{value:1}},vertexShader:"varying vec3 n,v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v; uniform float a; void main(){ float f=pow(1.-abs(dot(n,v)),1.6); gl_FragColor=vec4(vec3(.55,.75,1.15)*(f*1.8+.12), (f*.8+.1)*a); }"}),r=new Ue(Ra(t).geo,s);Ra(t).geo.userData.keep=1,r.scale.setScalar(t==="cat"?.85:.52);let a=new Ue(new cn(.13,.012,8,30),new zt({color:new pe("#ffd870").multiplyScalar(2.4),transparent:!0}));a.rotation.x=1.35,a.position.y=t==="cat"?1.08:.68,n.add(r,a);for(let o of[-1,1]){let l=new ei;l.moveTo(0,0),l.quadraticCurveTo(.2,.32,.48,.26),l.quadraticCurveTo(.42,.1,.34,.04),l.quadraticCurveTo(.3,-.04,.2,-.08),l.quadraticCurveTo(.1,-.1,0,0);let c=new Ue(new Ds(l,10),s);c.position.set(o*.06,t==="cat"?.6:.36,-.1),c.scale.set(o*(t==="cat"?1:.6),t==="cat"?1:.6,1),c.userData.d=o,n.add(c)}return n.userData.m=s,n}sync(e,t){this.t+=t;let n=this.t,s=new Set,r=0,a=0;for(let[l,c]of this.pup)c.update(l,e,t,l.kind==="cat"?a++:r++);for(let l of e.cheese){let c=this.thing(l,Vs.cheese,s);c.position.set(bt(l.x),Ct(ot[l.f])+.02+Math.abs(Fe(n*2.4+l.x))*.05,.12),c.rotation.y=n*.9+l.x,c.scale.setScalar(.85*Math.min(1,.2+l.t*4))}for(let l of e.gifts){let c=this.thing(l,()=>this.house.parcel(...[["#7c1420","#d8b25a"],["#1d4a7a","#e8e0d0"],["#1f5a38","#a01018"],["#4a2a6a","#d8b25a"],["#b89a5a","#7c1420"]][l.c]),s),h=Math.min(1,l.t*4);c.position.set(bt(l.x),Ct(ot[l.f])+(1-h)*.5,.1),c.scale.set(.27*(.4+.6*h),.27*(1+Fe(n*5+l.x)*.025),.27*(.4+.6*h))}for(let l of e.shots){let c=this.thing(l,()=>l.k==="ball"?Ot(new et(.12,20,16),$t("#22222a",.35,{metalness:.8})):Vs[l.k](),s);c.position.set(bt(l.x),Ct(l.y),.06);let h=Math.sign(l.vx||1);l.k==="axe"?(c.rotation.set(0,h<0?Math.PI:0,-l.t*20),c.scale.setScalar(1.25)):l.k==="stuck"?(c.position.x=xn(bt(l.x),-5.88,5.88),c.rotation.set(0,h<0?Math.PI:0,-1.2+Fe(l.t*45)*.12*Math.exp(-l.t*5))):l.k==="spear"?c.rotation.z=-h*Math.PI/2:l.k==="rocket"?(c.rotation.z=-h*Math.PI/2,c.scale.setScalar(1.35)):l.k==="bomb"?(c.rotation.z-=(l.vx||0)*t*.09,c.scale.setScalar(l.fuse<.3?1.35:1.15),Math.random()<.5&&this.fx.spark(l.x,l.y-16,1,{v:160})):(l.k==="cake"||l.k==="crumbs")&&(c.position.y=l.k==="cake"?Ct(l.y):Ct(ot[l.f])+(l.hit?.07:0),c.visible=l.k!=="cake"||l.t>.45)}for(let l of e.traps)this.thing(l,()=>{let h=Vs.lights();return h.scale.set(4,1.4,1),h.rotation.x=-Math.PI/2+.1,h},s).position.set(bt(l.x),Ct(ot[l.f])+.025,.06),Math.random()<.08&&this.fx.spark(l.x+ni(-30,30),ot[l.f]-4,2,{col:[2,4,8],v:120});for(let l of e.ghosts){let c=this.thing(l,()=>this.ghostly(l.look),s);c.position.set(bt(l.x)+Fe(l.t*2)*.12,Ct(l.y)-.2,.55),c.userData.m.uniforms.a.value=Math.min(1,l.t*2)*xn((5-l.t)/1.5,0,1),c.children.forEach(h=>{h.userData.d&&(h.rotation.y=h.userData.d*Fe(l.t*9)*.7)}),c.rotation.y=Fe(l.t)*.4}for(let[l,c]of this.things)s.has(l)||(this.scrap(c),this.things.delete(l));this.fx.update(t),this.house.update(t,e,this.fx);let o=[0,0,0,0];for(let l of[...e.mice,...e.cats])o[l.f]=1,l.state==="climb"&&(o[Math.min(3,l.f+1)]=o[Math.max(0,l.f-1)]=1);for(let l of this.fx.bits)l.rest||(o[xn(Math.floor((l.p.y+.1)/1.53),0,3)]=1);this.fr=(this.fr||0)+1,this.house.lamps.forEach((l,c)=>{l.s.shadow.autoUpdate=!1,(this.fast?(this.fr+c)%3===0&&o[l.f]:o[l.f]||(this.fr+c)%40===0)&&(l.s.shadow.needsUpdate=!0)}),this.camera(e,t),this.grade.uniforms.t.value=n%7}camera(e,t){let n=[...e.mice,...e.cats].filter(m=>!m.dead),s=e.mode==="cat"?e.cats:e.mice,r=0;for(let m of s)r+=bt(m.x)/s.length;let a=r*.16,o=3.12,l=0,c=this.shot;if(c){c.t+=t;let m={split:2.3,head:2.2,holed:2.5,impaled:2,burnt:1.9,minced:2.4,rocket:1.1,eaten:2.1,zap:1.5}[c.v.how]||1.4,g=e.mode==="demo"?0:[...e.mice,...e.cats].filter(v=>v!==c.v&&v!==c.by&&v.state!=="dead").length,x=xn(c.t*5,0,1)*xn((m-c.t)*3,0,1);if(c.t>m||c.v.state!=="dead")this.shot=null;else{let v=[c.by||c.v].map(S=>bt(S.x)),y=Math.min(bt(c.v.x),...v),w=Math.max(bt(c.v.x),...v),M=Math.max(1,w-y+2.2),_=c.by&&Math.abs(Ct(c.by.y)-Ct(c.v.y))>1.2;l=x*(e.mode==="versus"||e.mode==="coop"||g||_?.24:xn(1.02-M/10,.24,.7)),a=xi(a,(y+w)/2,x),o=xi(o,xn(Ct(ot[c.v.f])+.62,1.15,5.2),x)}}if(e.over){let m=(e.over.why==="cat"?e.cats:e.mice).find(g=>!g.dead)||n[0];if(m){let g=xn(e.over.t/1.2,0,1);l=g*.62,a=xi(a,bt(m.x),g),o=xi(o,xn(Ct(m.y)+(m.kind==="cat"?.75:.5),.9,5.3),g)}}let h=1-Math.exp(-(l>this.zoom?7:4)*t);this.zoom+=(l-this.zoom)*h,this.at.x+=(a-this.at.x)*h,this.at.y+=(o-this.at.y)*h;let d=15.3*(1-this.zoom),u=this.fx.shake,f=6.4*this.zoom,p=xn(this.at.x,-f-1,f+1),b=this.cam;b.position.set(p+r*.13*(1-this.zoom)+ni(-1,1)*u*.3,this.at.y+.35*(1-this.zoom*.5)+ni(-1,1)*u*.3,d),b.lookAt(p+ni(-1,1)*u*.12,this.at.y+ni(-1,1)*u*.12,0)}project(e,t){let n=bi(bt(e),Ct(t),.2).project(this.cam);return[(n.x+1)/2*1280,(1-n.y)/2*720]}setFast(e){this.fast=e,this.q=e?.9:1.5,this.was=null,this.locked=0,this.n=0,this.bloom.enabled=!e;for(let t of[this.comp.renderTarget1,this.comp.renderTarget2])t.samples=e?0:4,t.dispose();this.house.moon.shadow.autoUpdate=!e,this.house.moon.shadow.needsUpdate=!0}adapt(){if(!(this.fast||++this.n<100)){if(this.n=0,this.locked>0){this.locked--;return}this.was?(this.ms>this.was.ms*.93&&(this.q=this.was.q,this.locked=15),this.was=null):this.ms>20.5&&this.q>.9?(this.was={q:this.q,ms:this.ms},this.q=Math.max(.9,this.q-.25)):this.ms<17.2&&this.q<1.75&&(this.was=null,this.q=Math.min(1.75,this.q+.1),this.q>1.6&&(this.locked=10))}}render(){let e=performance.now();this.last&&(this.ms=xi(this.ms,Math.min(60,e-this.last),.04)),this.last=e,this.n||=0,this.adapt(),this.fit(),this.comp.render()}};var If={};r0(If,{EPISODES:()=>rl,G:()=>G,LEVELS:()=>Na,WAYS:()=>ol,WEAPONS:()=>qh,aiCat:()=>Vg,aiMouse:()=>Wg,conFor:()=>Ar,maim:()=>Hn,newGame:()=>Pf,tick:()=>ll,wire:()=>jh});var kt=(i,e)=>i+Math.random()*(e-i),ps=i=>i[Math.random()*i.length|0],Ia=(i,e,t)=>i<e?e:i>t?t:i,nM=i=>i.map(e=>[Math.random(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),qh={axe:{n:3,name:"AXES",w:3},bomb:{n:2,name:"PLUM BOMBS",w:2},spear:{n:2,name:"SHARPENED CANDY CANES",w:2},torch:{n:1,name:"BLOWTORCH",w:1},lights:{n:2,name:"LIVE FAIRY LIGHTS",w:1},cake:{n:1,name:"ONE-TON FRUITCAKE",w:1},rocket:{n:1,name:"FIREWORK",w:1},saw:{n:1,name:"CHAINSAW",w:1}},ol={split:"Cut in half",head:"Beheaded",burnt:"Burnt to a crisp",flat:"Fruitcaked",zap:"Electrocuted",rocket:"Sent up with a firework",shred:"Chainsawed",impaled:"Harpooned with a candy cane",minced:"Made into sausages",holed:"Cannonballed",lamped:"Chandeliered",eaten:"Eaten"},iM={split:["Half-price sale.","He was in two minds about it.","Now a cat of two halves."],head:["Quit while you're a head.","Off the top, please.","He never saw it coming. He still can't."],burnt:["Well done.","Chestnuts roasting.","Smells like Christmas."],flat:["Nobody ever eats the fruitcake.","Stollen from us too soon.","A light dusting of cat."],zap:["Shocking.","Current affairs.","He's all lit up."],rocket:["Up on the housetop.","Gone to a better postcode.","Star of wonder."],shred:["Mince pie, anyone?","Some assembly required.","Pulled puss."],impaled:["Hung with care.","He's stuck on you.","Tacked up nicely."],minced:["Pigs in blankets.","Best not to know what's in them.","The wurst is over."],holed:["He had a hole lot to live for.","Hollow victory.","You can see right through him."],lamped:["Lights out.","Fell for it.","Not the brightest."],eaten:["Dinner is served.","Leftovers till Epiphany.","He went down well."]},rl=[{t:"Jingle Bowels",s:"One cat. One house. How hard can it be?",mod:{}},{t:"Silent Fright",s:"He chewed through the fuse box. Watch for the eyes.",mod:{dark:1}},{t:"In the Bleak Midwinter",s:"Burst pipes. The floors are ice.",mod:{ice:1}},{t:"Two Turtle-Necked Toms",s:"He has brought a friend.",mod:{cats:2}},{t:"Santa Claws Is Coming to Town",s:"He takes three deaths to kill. Aim for the limbs.",mod:{boss:1}}],Fg=[rl[0],{t:"Silent Fright",s:"The power is out.",mod:{dark:1}},{t:"In the Bleak Midwinter",s:"The floors are ice.",mod:{ice:1}},{t:"O Holy Fright",s:"Dark, icy, and somebody dies.",mod:{dark:1,ice:1}}],Na=[{n:"MERRY",cat:-22,lives:5},{n:"GRIM",cat:0,lives:3},{n:"MERCILESS",cat:24,lives:2}],G=null,me=null,Tr=()=>{},jh=(i,e)=>{me=i,Tr=e},sl=(i,e,t,n,s={})=>({kind:i,look:e,x:t,y:ot[n],f:n,vx:0,vy:0,face:i==="mouse"?1:-1,state:"run",t:0,ph:0,inv:2,item:null,saw:0,torch:0,stun:0,cd:0,carry:!1,taunt:0,hp:1,how:null,stage:0,lad:null,block:0,dead:0,...s}),Ci=i=>i.kind==="cat"?G.mice:G.cats,La=()=>[...G.mice,...G.cats];function Pf(i,e=1,t={}){let n=i==="solo"||i==="coop"||i==="demo",s=n?rl[(e-1)%rl.length]:Fg[(e-1)%Fg.length],r={...s.mod};n&&e>rl.length&&(r.cats=2,r.dark=e%2,r.ice=e%3===0?1:r.ice);let a=t.hard??1,o=[sl("mouse","grey",170,0)],l=[sl("cat",r.boss?"boss":"ginger",960,1,r.boss?{hp:3,boss:1}:{})];i==="coop"&&o.push(sl("mouse","brown",240,0)),r.cats===2&&l.push(sl("cat","smoke",500,2)),[...o,...l].forEach(c=>c.ai={t:0,r:0,lazy:kt(5,9),hopc:0}),G={mode:i,level:e,mod:r,hard:a,title:s.t,sub:s.s,need:n?Math.min(10,5+e)+(i==="coop"?2:0):6,got:0,mice:o,cats:l,ml:t.ml??(n?Na[a].lives+(i==="coop"?2:0):3),cl:t.cl??9,cheese:[],gifts:[],shots:[],traps:[],ghosts:[],cons:Er.map(c=>({...c,c,cool:2,t:-1,by:null,fx:0,hot:!1})),giftT:1,t:0,over:null,intro:3.4,bag:[],score:t.score||0,best:{},kills:0,deaths:0,used:new Set};for(let c=0;c<3+(o.length-1);c++)Bg();for(let c=0;c<3;c++)zg();return G}function kg(i=0){for(let e=0;e<80;e++){let t=i+(Math.random()*(4-i)|0),[n,s]=Ca(t),r=kt(n+40,s-40);if([...G.cheese,...G.gifts,...La(),...Gs,...Er].every(o=>o.f!==t||Math.abs(o.x-r)>(o.zone?45:110))&&wr.every(o=>o.a!==t&&o.a+1!==t||Math.abs(o.x-r)>46))return{x:r,f:t}}return{x:640,f:3}}var Bg=()=>G.cheese.push({...kg(1),t:0}),zg=()=>G.gifts.push({...kg(0),t:0,c:Math.random()*5|0}),Rf=(i,e,t,n)=>{G.score+=i,n&&me.word(n,e,t+176,{size:20,col:"#ffd98a",low:1})},Da=()=>G.mode==="cat"||G.mode==="versus";function sM(i){return i.kind==="mouse"?(i.carry?240:274)*(i.saw>0?1.15:1)*(G.mode==="cat"?.84+G.level*.025:1):Da()?264:(182+Math.min(6,G.level)*11+G.got*6+Na[G.hard].cat)*(i.boss?.86:1)+(i.saw>0?45:0)+(i.rage>0?25:0)}function Ug(i,e,t){if(i.t+=t,i.inv=Math.max(0,i.inv-t),i.cd=Math.max(0,i.cd-t),i.taunt=Math.max(0,i.taunt-t),i.rage=Math.max(0,(i.rage||0)-t),i.state==="dead")return lM(i,t);if(i.saw>0&&(i.saw-=t,(i.sT=(i.sT||0)-t)<0&&(i.sT=.08,Sfx.chain())),i.torch>0&&(i.torch-=t,(i.sT=(i.sT||0)-t)<0&&(i.sT=.22,Snd.noise(.3,{f:900,to:1500,v:.25})),oM(i)),i.state==="stun"){i.stun-=t,i.stun<=0&&(i.state="run",i.sooty=0,i.inv=Math.max(i.inv,.9));return}if(i.state==="hole"){i.hole-=t,i.hole<=0&&(i.state="run",i.inv=1.2);return}if(i.state==="eat"){i.eat-=t,i.eat<=0&&(i.state="run");return}let n=sM(i),[s,r]=Ca(i.f),a=G.mod.ice;if(i.state==="windup"){i.vx*=.8,i.wind-=t,i.wind<=0&&(i.state="pounce",i.pt=.34,i.vx=i.face*660,Sfx.whoosh(),Sfx.meow());return}if(i.state==="pounce"||i.state==="skid"){if(i.pt-=t,i.state==="skid"&&(i.vx*=a?.975:.9),i.x+=i.vx*t,(i.x<s||i.x>r)&&(i.x=Ia(i.x,s,r),Math.abs(i.vx)>300)){i.vx*=-.3,i.state="stun",i.stun=.7,i.y=ot[i.f],Sfx.thud(),me.shake=.08,me.word("thud",i.x,i.y-120,{size:28});return}i.y=ot[i.f]-(i.state==="pounce"?Math.sin((1-i.pt/.34)*Math.PI)*22:0),i.pt<=0&&(i.state==="pounce"?(i.state="skid",i.pt=(Da()?.26:.5)+(a?.35:0)):(i.state="run",i.y=ot[i.f]));return}if(i.state==="climb"){let l=i.lad;i.x+=(l.x-i.x)*.35,i.vx=0;let c=e.y||0;i.y+=c*n*.84*t,c&&(i.ph+=t*13),i.climbing=c,i.y<=ot[l.a+1]?(i.y=ot[l.a+1],i.f=l.a+1,i.state="run",i.block=-1):i.y>=ot[l.a]&&(i.y=ot[l.a],i.f=l.a,i.state="run",i.block=1);return}if(e.y||(i.block=0),e.y&&i.block!==e.y){let l=wr.find(c=>Math.abs(i.x-c.x)<33&&(e.y<0&&c.a===i.f||e.y>0&&c.a+1===i.f&&i.state==="run"));if(l){i.state="climb",i.lad=l,i.vy=0;return}}e.hop&&i.state==="run"&&(i.state="air",i.vy=i.kind==="mouse"?-545:-470,Sfx.hop()),i.state==="air"&&(i.vy+=1500*t,i.y+=i.vy*t,i.y>=ot[i.f]&&(i.y=ot[i.f],i.state="run"));let o=a?e.x?640:260:2600;i.vx+=Ia((e.x||0)*n-i.vx,-o*t,o*t),i.x+=i.vx*t,(i.x<s||i.x>r)&&(i.x=Ia(i.x,s,r),i.vx=0),e.x&&(i.face=Math.sign(e.x)),i.ph+=Math.abs(a?e.x*n||0:i.vx)*t*(i.kind==="mouse"?.085:.062),i.want=e.x||0,e.act&&i.cd<=0&&aM(i)}var ms=i=>i.state!=="dead"&&i.state!=="hole",rM=i=>Ci(i).filter(e=>ms(e)).sort((e,t)=>Math.abs(e.f-i.f)*400+Math.abs(e.x-i.x)-Math.abs(t.f-i.f)*400-Math.abs(t.x-i.x))[0]||Ci(i)[0],al=(i,e)=>e.f===i.f&&e.x>i.zone[0]&&e.x<i.zone[1]&&ms(e)&&e.state!=="climb",Ar=i=>G.cons.find(e=>e.f===i.f&&Math.abs(e.x-i.x)<46&&e.cool<=0&&i.state==="run");function aM(i){let e=rM(i),t=i.item,n=Ar(i);if(n&&(!t||Ci(i).some(o=>al(n,o)))){n.cool=n.c.cool,n.t=0,n.by=i,n.fx=0,i.cd=.4,i.pull=.35,Sfx.click(),Sfx.boing(),n.id==="fire"&&Sfx.fire(),n.id==="bath"&&Sfx.whistle(.5),n.id==="grind"&&Sfx.thud();return}if(!t){if(i.kind==="cat")i.state==="run"&&(i.state="windup",i.wind=Da()?.1:.42,i.cd=1,Da()||Sfx.hiss());else{i.cd=.8,i.taunt=.8,Sfx.raspberry(),me.word(ps(["thbbbpt","your mother was a dog","here, kitty kitty"]),i.x,i.y-78,{size:24});for(let o of G.cats)o.f===i.f&&(o.rage=2.5)}return}i.cd=.3;let s=i.y-(i.kind==="cat"?64:34),r=i.f,a={x:i.x+i.face*22,y:s,f:r,by:i,t:0};t.type==="axe"?(G.shots.push({...a,k:"axe",vx:i.face*800}),Sfx.whoosh()):t.type==="spear"?(G.shots.push({...a,k:"spear",vx:i.face*1050}),Sfx.whoosh()):t.type==="bomb"?(G.shots.push({...a,k:"bomb",vx:i.face*330+i.vx*.4,vy:-330,fuse:1.15}),Sfx.hop()):t.type==="lights"?(G.traps.push({x:i.x,f:r,by:i,t:0}),Sfx.bell()):t.type==="cake"?(G.shots.push({k:"cake",x:e.x,tx:e.x,f:e.f,y:-60,t:0,by:i,e}),Sfx.whistle(1),me.word("look up",e.x,e.y-135,{size:28})):t.type==="rocket"?(G.shots.push({...a,k:"rocket",vx:i.face*640}),Sfx.fire(),Sfx.whistle(.6)):t.type==="saw"?(i.saw=5.5,Sfx.laugh()):t.type==="torch"&&(i.torch=4.2,Sfx.fire()),i.throwT=.25,--t.n<=0&&(i.item=null)}function oM(i){let e=i.x+i.face*24,t=i.y-(i.kind==="cat"?66:36);if(Tr("flame",{x:e,y:t,face:i.face}),i.torch<4)for(let n of Ci(i))n.f===i.f&&Math.abs(n.y-i.y)<60&&(n.x-i.x)*i.face>0&&Math.abs(n.x-i.x)<135&&Hn(n,"burnt",i)}function Hg(i){i.carry&&(i.carry=!1,G.cheese.push({x:i.x,f:i.f,t:0}))}function Hn(i,e,t){if(i.state==="dead"||i.inv>0||i.state==="hole"||G.over)return!1;let n=i.kind==="cat";if(i.state==="climb"&&(i.f=Math.abs(i.y-ot[i.lad.a])<76?i.lad.a:i.lad.a+1),i.hp>1){i.hp--,i.state="stun",i.stun=1.5,i.y=ot[i.f],i.item=null,i.saw=i.torch=0;let c=i.hp===2?"armL":"armR";return Tr("limb",{v:i,part:c}),Sfx.chop(),Sfx.scream("cat"),me.word(i.hp===2?"It's only a scratch.":"He's 'armless now.",i.x,i.y-165,{size:32,life:2}),Rf(150,i.x,i.y-120),me.blood(i.x,i.y-75,50,{v:560}),me.gib("arm",i.x,i.y-80,{data:i.look}),me.shake=.2,!0}Hg(i),Object.assign(i,{state:"dead",how:e,t:0,item:null,saw:0,torch:0,vx:0,stage:0,killer:t,x0:i.x}),i.y=ot[i.f],n?G.cl--:G.ml--,n?G.kills++:G.deaths++;let s=i.kind+":"+(i.boss?"boss":e),r=!G.used.has(s);G.used.add(s),Tr("kill",{v:i,how:e,by:t,key:s}),me.word(ps(iM[e]),i.x,i.y-(n?165:105),{size:32,life:2.2}),n&&G.mode!=="cat"&&Rf(r?300:150,i.x,i.y-130,r?"+300  new method":"+150");let a=n?1:.55,o=i.y-60*a,l=t&&Math.sign(i.x-t.x)||1;if(Tr("slow",{t:.5}),e==="split"&&(Sfx.chop(),me.shake=.1),e==="head"&&(Sfx.chop(),Sfx.scream(i.kind),me.shake=.12,me.gib("head",i.x,i.y-95*a,{vx:l*160,vy:-560,vz:1.1,data:i.look}),me.blood(i.x,i.y-80*a,60,{dir:-Math.PI/2,v:560})),e==="burnt"&&(Sfx.scream(i.kind),me.blood(i.x,o,14)),e==="flat"||e==="lamped"){Sfx.thud(),Sfx.splat(.05),e==="flat"&&Sfx.boing(),me.shake=.28;for(let c of[0,Math.PI])me.blood(i.x,i.y-8,45,{dir:c,spread:.45,v:680,lift:60});me.gib("eye",i.x,i.y-20),me.pool_(i.x,i.y,.55*a+.15),me.puff(i.x,i.y,8,{col:[.4,.36,.3]})}if(e==="zap"&&(Sfx.zap(),Sfx.scream(i.kind),me.flash(i.x,o,7,1.1,"#8ac8ff")),e==="rocket"&&Sfx.scream(i.kind),e==="shred"&&(Sfx.scream(i.kind),Sfx.splat(),Sfx.splat(.15),me.shake=.22,me.gibs(i.look,i.x,o,14),me.gib("head",i.x,o-20,{data:i.look}),me.blood(i.x,o,190,{v:720,lift:150,zv:4}),me.gib("hat",i.x,o-40),me.pool_(i.x,i.y,.6*a)),e==="holed"){Sfx.splat(),me.shake=.2,me.blood(i.x,o,90,{dir:0,spread:.35,v:900});for(let c=0;c<4;c++)me.gib(ps(["guts","steak","bone"]),i.x,o,{vx:kt(200,700),vy:kt(-250,-50),s:a})}return e==="impaled"&&(Sfx.chop(),Sfx.scream(i.kind),me.blood(i.x,o,40,{dir:l>0?0:Math.PI,v:620}),i.dir=l),e==="minced"&&(Sfx.scream(i.kind),Sfx.whistle(.4)),e==="eaten"&&(Sfx.scream("mouse"),Object.assign(t,{state:"eat",eat:2.5,vx:0,y:ot[t.f],meal:i,burp:0,crunch:0}),me.shake=.06),n&&setTimeout(Sfx.laugh,900),!0}function lM(i,e){let t=i.kind==="cat",n=t?1:.55,s=i.t,r=i.how,a=2.7,o=(x,v,y)=>{i.stage<x&&s>=v&&(i.stage=x,y())},l=-Math.PI/2;if(r==="split"&&(o(1,.95,()=>{Sfx.splat(),Sfx.scream(i.kind),me.blood(i.x,i.y-80*n,120,{dir:l,spread:.7,v:640,zv:3});for(let x of["guts","guts","steak","eye"])me.gib(x,i.x,i.y-50*n,{s:n,vx:kt(-160,160),vy:kt(-380,-160),vz:kt(.6,1.6)});me.pool_(i.x,i.y,.7*n)}),s>.95&&s<1.8&&me.blood(i.x+kt(-20,20)*n,i.y-kt(30,105)*n,4,{dir:l,spread:.9,v:380,s:t?1:.7}),o(2,1.75,()=>Sfx.thud()),a=3),r==="head"&&(s<1.8&&(i.x=Ia(i.x+Math.sin(s*5)*210*e,...Ca(i.f)),i.face=Math.cos(s*5)>0?1:-1,i.ph+=e*13,Math.random()<.9&&me.blood(i.x,i.y-88*n,3,{dir:l,spread:.3,v:260+260*Math.abs(Math.sin(s*7))})),o(1,2.05,()=>{Sfx.thud(),me.pool_(i.x+30*i.face,i.y,.5*n)}),a=2.9),r==="burnt"&&(Math.random()<.5&&s<2&&me.puff(i.x,i.y-90*n,1,{v:20,up:70}),o(1,1.6,()=>{i.gone=1,Sfx.bones(),me.puff(i.x,i.y-50*n,22,{v:90,up:20});for(let x=0;x<16;x++)me.gib("ash",i.x+kt(-14,14),i.y-kt(4,90)*n,{vx:kt(-60,60),vy:kt(-60,20),s:n*1.2});for(let x of[-1,1])me.gib("eye",i.x+x*6,i.y-95*n,{vx:x*30,vy:-60,s:n});me.gib("hat",i.x,i.y-112*n,{vx:0,vy:0,s:n})})),r==="zap"&&(s<1.15&&me.spark(i.x+kt(-24,24),i.y-kt(10,110)*n,2,{col:[2,4,8]}),o(1,1.15,()=>{i.gone=1,Sfx.bones();for(let x=0;x<11;x++)me.gib("bone",i.x,i.y-kt(20,90)*n,{vx:kt(-90,90),vy:kt(-160,0),s:n});me.gib("ribs",i.x,i.y-60*n,{vx:10,vy:-60,s:n}),me.gib("skull",i.x,i.y-95*n,{vx:25,vy:-160,s:n}),me.gib("hat",i.x,i.y-120*n,{vx:0,vy:-60,s:n}),me.puff(i.x,i.y-50,10)})),r==="rocket"&&!i.gone){if(i.vy2=(i.vy2||160)+1500*e,s>.4&&(i.y-=i.vy2*e),me.fire(i.x,i.y+6,2,{up:-1.4}),me.puff(i.x,i.y+10,1,{v:40}),i.y<-10){i.gone=1,i.vy2=0,me.boom(i.x,0,1.4);for(let x=0;x<5;x++)me.spark(i.x+kt(-90,90),kt(-60,60),60,{v:900,col:[[8,1.5,1],[1.5,7,2],[7,5,1],[2,3,9]][x%4]});me.gibs(i.look,i.x,-10,14,{vy:-200,vz:2.2}),me.gib("head",i.x,-10,{data:i.look,vz:2}),me.gib("hat",i.x,-20),me.blood(i.x,0,160,{v:800,zv:5,z:.6})}a=3}if(r==="rocket"&&(a=3),r==="impaled"&&(s>.3&&s<2.2&&Math.random()<.5&&me.blood(i.px??i.x,i.y-(60-s*12)*n,1,{dir:Math.PI/2,v:80,z:-1.2}),a=2.9),r==="holed"&&(s>.3&&s<1.7&&Math.random()<.5&&me.blood(i.x,i.y-50*n,2,{dir:Math.PI/2,v:160,z:.1}),o(1,2.1,()=>{Sfx.thud(),me.pool_(i.x,i.y,.5*n)}),a=2.9),r==="minced"&&(s<.5&&(i.y+=420*s*e*3),o(1,.42,()=>{i.gone=1,i.y=ot[i.f],Sfx.crunch(),me.shake=.15}),s>.45&&s<1.7&&(me.blood(822,690,7,{dir:l,spread:.22,v:760,zv:2.4}),Math.random()<.14&&(Sfx.chain(),me.gib(ps(["bone","eye","steak","bone"]),822,680,{vx:kt(-200,200),vy:kt(-900,-500),s:n}))),s>1.1&&s<2.6&&Math.random()<e*5&&(Sfx.splat(),me.gib("sausage",880,640,{vx:kt(60,260),vy:-160,vz:kt(.6,1.3)})),a=3.1),s<a)return;if(r!=="eaten"&&r!=="gone"&&G.ghosts.push({x:i.x,y:Math.max(i.y,120),t:0,look:i.look,left:t?G.cl:G.ml,cat:t}),(t?G.cl:G.ml)<=0){i.gone=1,i.dead=1,i.how="gone",i.t=-99,Ci({kind:t?"mouse":"cat"}).some(x=>!x.dead)||Gg(t?"lives":"cat");return}let h=Ci(i).filter(ms),d=h[0]||Ci(i)[0],u={x:640,f:0},f=-1,p=t?[0,1,2,3].flatMap(x=>[250,640,1030].map(v=>({x:v,f:x}))):Gs;for(let x of p){let v=Math.abs(x.f-d.f)*400+Math.abs(x.x-d.x)+kt(0,120);v>f&&(f=v,u=x)}let b=i.ai,m=i.boss?3:1,g=i.boss;for(let x of["gone","vy2","px","killer","dir"])delete i[x];Object.assign(i,sl(i.kind,i.look,u.x,u.f),{ai:b,hp:m,boss:g,inv:t?1:2.2}),Tr("born",{v:i}),me.puff(i.x,i.y-40,12,{col:[.5,.5,.55]}),Sfx.bell()}function Gg(i){if(G.over)return;let e=G.mode==="versus"||i!=="cat"==(G.mode!=="cat");G.over={why:i,t:0,won:e},La().forEach(t=>t.saw=t.torch=0),e&&i!=="cat"&&(G.score+=G.ml*200),Music.stop(),e?Sfx.tada():Sfx.wahwah(),Tr("over",G.over)}function cM(i){for(let e of G.shots){e.t+=i;let[t,n]=Ca(e.f),s=(r,a,o=0)=>{for(let l of Ci(e.by)){let c=l.kind==="cat"?118:62;if(ms(l)&&Math.abs(l.y-ot[e.f])<70&&Math.abs(l.x-e.x)<r&&l.y-c<e.y+14&&e.y<l.y+6&&Hn(l,typeof a=="function"?a(l):a,e.by))return l}};if(e.k==="axe")e.x+=e.vx*i,s(34,()=>Math.random()<.5?"split":"head")?e.dead=1:(e.x<t-26||e.x>n+26)&&(e.k="stuck",e.t=0,Sfx.thud());else if(e.k==="stuck")e.t>2.5&&(e.dead=1);else if(e.k==="spear")e.x+=e.vx*i,(s(36,"impaled")||e.x<t-40||e.x>n+40)&&(e.dead=1);else if(e.k==="bomb"){e.vy+=1300*i,e.x+=e.vx*i,e.y+=e.vy*i;let r=ot[e.f]-13;if(e.y>r&&(e.y=r,e.vy*=-.45,e.vx*=.7),(e.x<t||e.x>n)&&(e.vx*=-1,e.x=Ia(e.x,t,n)),e.fuse-=i,e.fuse<.95)for(let a of Ci(e.by))ms(a)&&a.inv<=0&&Math.abs(a.y-ot[e.f])<70&&Math.abs(a.x-e.x)<26&&(e.fuse=0);e.fuse<=0&&(e.dead=1,Cf(e.x,e.y,e.f,e.by))}else if(e.k==="cake"){e.t<.55&&(e.tx+=(e.e.x-e.tx)*.2,e.f=e.e.f);let r=Ia((e.t-.45)/.55,0,1);e.x=e.tx,e.y=ot[e.f]-145*(1-r*r)-4,r>=1&&(e.k="crumbs",e.t=0,e.hit=Math.abs(e.e.x-e.x)<66&&Math.abs(e.e.y-ot[e.f])<90&&Hn(e.e,"flat",e.by),me.shake=.28,e.hit||(Sfx.thud(),me.word("missed",e.x,e.y-60,{size:26})))}else e.k==="crumbs"?e.t>1.2&&(e.dead=1,me.puff(e.x,ot[e.f]-25,16,{col:[.2,.1,.05],v:160})):e.k==="rocket"&&(e.x+=e.vx*i,me.fire(e.x-Math.sign(e.vx)*24,e.y,1,{vx:-e.vx*.4,up:.2,r:.7}),s(44,"rocket")?e.dead=1:(e.x<t-10||e.x>n+10)&&(e.dead=1,Cf(e.x,e.y,e.f,e.by)))}G.shots=G.shots.filter(e=>!e.dead);for(let e of G.traps)if(e.t+=i,e.t>.3)for(let t of Ci(e.by))!e.dead&&t.f===e.f&&Math.abs(t.x-e.x)<24&&ot[e.f]-t.y<14&&t.state!=="climb"&&Hn(t,"zap",e.by)&&(e.dead=1);G.traps=G.traps.filter(e=>!e.dead);for(let e of G.cons){if(e.cool=Math.max(0,e.cool-i),e.hot=e.cool<=0&&La().some(n=>n.state==="run"&&n.f===e.f&&Math.abs(n.x-e.x)<260&&Ci(n).some(s=>al(e,s))),e.t<0)continue;let t=e.t;if(e.t+=i,e.t>9){e.t=-1;continue}if(e.id==="cannon"){t<.15&&e.t>=.15&&G.shots.push({k:"ball",x:340,y:ot[3]-42,f:3,by:e.by,t:0});continue}if(e.t>e.delay&&t<e.delay+e.on)for(let n of La())n!==e.by&&al(e,n)&&!(e.id==="grind"&&n.state==="air")&&Hn(n,e.how,e.by)}for(let e of G.shots)if(e.k==="ball"){e.x+=1500*i;for(let t of La())t!==e.by&&ms(t)&&t.f===3&&Math.abs(t.x-e.x)<40&&ot[3]-t.y<40&&Hn(t,"holed",e.by);e.x>1160&&(e.dead=1,me.shake=.15,Sfx.thud(),me.puff(1150,ot[3]-42,14,{col:[.3,.22,.15],v:220}))}}function Cf(i,e,t,n){me.boom(i,e-14);for(let s of La())if(!(Math.abs(s.y-ot[t])>80||Math.abs(s.x-i)>125||!ms(s)))if(s.kind===n.kind){if(s.inv>0)continue;s===n&&s.kind==="cat"&&!Da()?Hn(s,"burnt",null):(Hg(s),s.state="stun",s.stun=1.4,s.y=ot[s.f],s.sooty=1,me.word("oops",s.x,s.y-100,{size:30}),Sfx.scream(s.kind))}else Hn(s,"burnt",n)}function Pa(i,e,t){let n=[{f:i.f,x:i.x},{f:e.f,x:e.x}];wr.forEach(h=>n.push({f:h.a,x:h.x,l:h,up:1},{f:h.a+1,x:h.x,l:h,up:0}));let s=n.length,r=Array(s).fill(1e9),a=Array(s).fill(-1),o=Array(s).fill(0);for(r[0]=0;;){let h=-1;for(let u=0;u<s;u++)!o[u]&&(h<0||r[u]<r[h])&&(h=u);if(h<0||r[h]>=1e9||(o[h]=1,h===1))break;let d=n[h];for(let u=1;u<s;u++){if(o[u])continue;let f=n[u],p=1e9;if(d.f===f.f){if(p=Math.abs(d.x-f.x)+1,t)for(let b of t)b.f===d.f&&b.state!=="dead"&&b.x>Math.min(d.x,f.x)-90&&b.x<Math.max(d.x,f.x)+90&&(p+=900)}else d.l&&d.l===f.l&&(p=190);r[h]+p<r[u]&&(r[u]=r[h]+p,a[u]=h)}}let l=1;for(;a[l]>0;)l=a[l];let c=n[l];return l===1||a[l]<0?{cost:r[1],x:e.x}:Math.abs(c.x-i.x)<14?{cost:r[1],x:c.x,y:c.up?-1:1}:{cost:r[1],x:c.x}}var Og=(i,e)=>{let t=e-i.x-(G.mod.ice?i.vx*.18:0);return Math.abs(t)<8?0:Math.sign(t)},Xh=(i,e,t)=>{if(i.state==="climb")return{x:0,y:i.ai.dir||-1};let n=Pa(i,e,t);return n.y?(i.ai.dir=n.y,{x:Og(i,n.x),y:n.y}):{x:Og(i,n.x)}};function Vg(i,e){let t=i.ai,n=G.mice.filter(h=>ms(h)&&h.inv<=.3);if(t.t+=e,t.lick>0)return t.lick-=e,{};let s=n.sort((h,d)=>Pa(i,h).cost-Pa(i,d).cost)[0];if((t.lazy-=e)<0&&i.state==="run"&&i.saw<=0&&(t.lazy=kt(8,14),s&&!(s.f===i.f&&Math.abs(s.x-i.x)<240)))return t.lick=1.2,me.word(ps(["lick lick","ooh, a bauble","yawn","what was I doing?"]),i.x,i.y-140,{size:22}),{};if(!s)return(!t.wander||(t.wt-=e)<0)&&(t.wander=ps(G.cheese)||{x:640,f:1},t.wt=3),Xh(i,t.wander);let r=s.state==="climb"?{x:s.lad.x,f:s.y<(ot[s.lad.a]+ot[s.lad.a+1])/2?s.lad.a+1:s.lad.a}:s;if(s.carry&&i!==G.cats[0]&&s.f!==i.f){let h=Gs.slice().sort((d,u)=>Pa(s,d).cost-Pa(s,u).cost)[0];r={x:h.x+(h.x<640?230:-230),f:h.f}}let a=s.f===i.f&&s.state!=="climb",o=s.x-i.x,l=Xh(i,r);i.state==="climb"&&Math.random()<.004&&(t.dir*=-1);let c=Ar(i);if(c&&G.mice.some(h=>al(c,h))&&Math.random()<.02+G.level*.01&&(l.act=!0),a&&Math.sign(o)===i.face&&i.state==="run"){if(!i.item&&Math.abs(o)<190&&Math.abs(o)>50&&!Ar(i)&&Math.random()<.055+G.level*.006&&(l.act=!0),i.item&&Math.random()<.035){if(/bomb|torch/.test(i.item.type)&&Math.random()<.5){let h=i.item.type;return i.item=null,me.word("wrong end",i.x,i.y-150,{size:28}),h==="bomb"?Cf(i.x,i.y-60,i.f,i):(i.inv=0,Hn(i,"burnt",null)),{}}l.act=!0}}else i.item&&Math.random()<.004&&(l.act=!0);return l}function Wg(i,e){let t=i.ai,n=G.cats.filter(f=>ms(f)),s=n.filter(f=>f.f===i.f&&f.state!=="climb").sort((f,p)=>Math.abs(f.x-i.x)-Math.abs(p.x-i.x))[0],r=s?s.x-i.x:0,a=Math.abs(r);if(t.hopc-=e,t.r-=e,(i.saw>0||i.torch>0)&&n.some(f=>f.inv<=0))return Xh(i,n.find(f=>f.inv<=0));if(i.state==="climb"){let f=n.find(p=>p.state==="climb"&&p.lad===i.lad);return f&&(t.dir=Math.sign(i.y-f.y)||1),{x:0,y:t.dir||-1}}let o=Ar(i);if(o&&G.cats.some(f=>al(o,f)&&f.inv<=0)&&t.r<0&&(t.r=.3,Math.random()<.6))return{act:!0};if(s&&i.item&&a<420&&a>60&&t.r<0){let f=i.item.type;if(t.r=kt(.25,.8),f==="lights"){if(a<300)return{act:!0}}else{if(f==="cake"||f==="saw")return{act:!0};if(!(f==="torch"&&a>200)){if(i.face===Math.sign(r))return{act:!0};t.turn=.1}}}if(t.turn>0)return t.turn-=e,t.r=0,{x:Math.sign(r)};if(i.item&&i.item.type==="cake"&&n.some(f=>f.inv<=0)&&t.r<0)return t.r=1,{act:!0};let l=null,c=1e9,h=G.mice.find(f=>f!==i),d=i.carry?Gs:[...G.cheese.filter(f=>!(h&&h.ai.goal===f&&G.cheese.length>1)),...i.item?[]:G.gifts];for(let f of d){let p=Pa(i,f,n).cost;p<c&&(c=p,l=f)}t.goal=l;let u=l?Xh(i,l,n):{x:0};if(s&&a<150&&t.hopc<0&&(s.state==="pounce"||a<105&&Math.sign(u.x||0)===Math.sign(r))&&Math.random()<.5&&(t.hopc=.7,u.hop=!0,u.x=Math.sign(r)),s&&a<200&&s.state!=="skid"&&i.state==="run"&&Math.sign(u.x||0)===Math.sign(r)&&!u.hop&&!u.y){let[f,p]=Ca(i.f),b=-Math.sign(r);(b<0?i.x-f:p-i.x)>60&&(u.x=b)}return u}function ll(i,e){let t=G;if(t.t+=i,t.intro>0){t.intro-=i;return}t.over&&(t.over.t+=i);let n=t.mice,s=t.cats;if(n.forEach((o,l)=>{o.dead||Ug(o,t.over?{}:e.mice[l]||(t.over?{}:Wg(o,i)),i)}),s.forEach((o,l)=>{o.dead||Ug(o,t.over?{}:e.cats[l]||Vg(o,i),i)}),G!==t)return;cM(i);for(let o of t.cheese)o.t+=i;for(let o of t.gifts)o.t+=i;let r=o=>o.state!=="dead"&&o.state!=="hole"&&o.state!=="stun",a=(o,l,c)=>o.f===l.f&&Math.abs(o.x-l.x)<c&&o.state!=="climb";if(!t.over){for(let o of n)if(r(o))if(o.carry){if(o.state!=="air"){let l=Gs.find(c=>a(o,c,26));l&&(o.carry=!1,t.got++,o.state="hole",o.hole=.9,o.x=l.x,o.vx=0,Sfx.ding(),Sfx.laugh(),Rf(100,l.x,ot[l.f]-105,`${t.got} of ${t.need}`),t.got>=t.need?Gg("cheese"):(Bg(),Music.play(Music.name||"jingle",1+t.got*.045)))}}else{let l=t.cheese.findIndex(c=>a(o,c,34)&&c.t>.4);l>=0&&(t.cheese.splice(l,1),o.carry=!0,Sfx.squeak())}for(let o of[...n,...s])if(r(o)&&o.state!=="eat"){let l=t.gifts.findIndex(c=>a(o,c,34)&&c.t>.5);if(l>=0&&!o.item&&o.saw<=0&&o.torch<=0){let c=t.gifts.splice(l,1)[0],h=o.kind==="cat"&&!Da();if(me.spark(c.x,ot[c.f]-20,14),h&&Math.random()<.45)o.state="stun",o.stun=1.2,me.word(ps(["socks","empty","a gift voucher"]),o.x,o.y-145,{size:28}),Sfx.boing();else{t.bag.length||(t.bag=nM(Object.entries(qh).flatMap(([u,f])=>Array(f.w).fill(u))));let d=t.bag.pop();h&&(d=ps(["axe","bomb","bomb","spear","torch"])),o.item={type:d,n:qh[d].n},me.word(qh[d].name,o.x,o.y-(o.kind==="cat"?150:92),{size:26}),Sfx.bell()}}}(t.giftT-=i)<0&&(t.giftT=3.2,t.gifts.length<4+n.length-1&&zg());for(let o of s)for(let l of n)if(r(l)&&r(o)&&o.state!=="eat"&&Math.abs(l.x-o.x)<40&&o.inv<=0){let c=o.y-l.y;l.saw>0&&Math.abs(c)<80?Hn(o,"shred",l):o.saw>0&&Math.abs(c)<80?Hn(l,"shred",o):c>-40&&c<60&&l.inv<=0&&(o.face=Math.sign(l.x-o.x)||o.face,Hn(l,"eaten",o))}}for(let o of s)if(o.state==="eat"){let l=2.5-o.eat;if(l>.75&&!o.crunch&&(o.crunch=1,Sfx.crunch()),l>.7&&l<1.6&&Math.random()<.5&&me.blood(o.x+o.face*12,o.y-90,3,{v:200,zv:4}),l>1.75&&!o.burp){o.burp=1,Sfx.burp(),me.word("burp",o.x+o.face*40,o.y-130,{size:34});for(let c=0;c<5;c++)me.gib(ps(["bone","bone","eye"]),o.x+o.face*20,o.y-88,{vx:o.face*kt(80,300),vy:kt(-260,-60),s:.6});me.gib("hat",o.x+o.face*20,o.y-88,{vx:o.face*200,vy:-260,s:.7,data:"#14532d"})}}for(let o of t.ghosts)o.t+=i,o.y-=70*i;t.ghosts=t.ghosts.filter(o=>o.t<5)}var hM='"Bodoni 72","Didot","Playfair Display",Georgia,serif',uM='"Avenir Next Condensed","Avenir Next","Helvetica Neue",Arial,sans-serif',ri="#e9c877",Fa="#f6ecd6",xs=(i,e,t)=>i<e?e:i>t?t:i,dn=(i,e,t,n,s,r={})=>txt(i,e,t,n,s,{font:hM,w:"700",lw:0,fill:Fa,...r}),Yt=(i,e,t,n,s,r={})=>txt(i,e,t,n,s,{font:uM,w:"600",lw:0,fill:Fa,...r}),Bt=new Wh,an="load",cl=0,gs=0,hl=Store.get("heist.hard",1),Ua=[0,0],dM=0,bs=null,qg=0,Zg=0,Ir=new Set(Store.get("heist.doors",[])),Kh=[...["split","head","burnt","flat","zap","rocket","shred","impaled","minced","holed","lamped"].map(i=>["cat",i]),...["eaten","split","head","burnt","flat","zap","rocket","shred","impaled","minced","holed","lamped"].map(i=>["mouse",i]),["cat","boss"]],fM=[7,18,3,22,11,15,1,20,9,24,5,13,16,2,21,8,12,19,4,23,10,6,17,14],si={buf:{},st:null,level:0,async init(){for(let i of["cat","mouse"]){let e=Store.get("scream."+i,null);if(e&&Snd.ac&&!this.buf[i])try{let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);this.buf[i]=this.trim(await Snd.ac.decodeAudioData(n.buffer))}catch{Store.set("scream."+i,null)}}},trim(i){let e=i.getChannelData(0),t=0,n=e.length-1,s=0;for(let l of e)s=Math.max(s,Math.abs(l));for(;t<n&&Math.abs(e[t])<s*.08;)t++;for(;n>t&&Math.abs(e[n])<s*.04;)n--;let r=Math.max(2e3,n-t),a=Snd.ac.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let l=0;l<r;l++)o[l]=(e[t+l]||0)/(s||1)*Math.min(1,(r-l)/800);return a},async record(i){if(!this.st){Snd.init();try{this.st={k:i,s:"ask"};let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1}});Music.stop(),this.st={k:i,s:"ready",t:0},await new Promise(l=>setTimeout(l,1300));let t=new MediaRecorder(e),n=[];t.ondataavailable=l=>n.push(l.data);let s=new Promise(l=>t.onstop=l);t.start(),this.st={k:i,s:"rec",t:0},await new Promise(l=>setTimeout(l,1900)),t.stop(),await s,e.getTracks().forEach(l=>l.stop());let r=await new Blob(n).arrayBuffer(),a=new Uint8Array(r),o="";for(let l of a)o+=String.fromCharCode(l);this.buf[i]=this.trim(await Snd.ac.decodeAudioData(r)),Store.set("scream."+i,btoa(o)),this.st=null,Music.play("wish"),this.play(i)}catch(e){this.st=null,FX.toast(e&&e.name==="NotAllowedError"?"The browser said no to the microphone. The built-in scream stays.":"That recording did not work. The built-in scream stays."),Music.play("wish")}}},clear(i){delete this.buf[i],Store.set("scream."+i,null),Sfx.pop&&Sfx.pop(),this.play(i)},play(i){let e=this.buf[i],t=Snd.ac;if(!t)return;if(e){let o=t.createBufferSource(),l=t.createGain();o.buffer=e,o.playbackRate.value=i==="mouse"?rnd(1.35,1.6):rnd(.88,1.12),l.gain.value=.95,o.connect(l),l.connect(Snd.out),o.start();return}let n=i==="mouse",s=(n?2.3:1)*rnd(.9,1.15),r=n?.6:rnd(.75,1.1),a=n?[[1500,.5],[2900,.4],[4300,.2]]:[[820,.8],[1350,.6],[2900,.35]];for(let[o,l]of a)for(let c of[.993,1.008])Snd.tone(390*s*c,r,{type:"sawtooth",path:[[.08,720*s],[.3,860*s],[.6,800*s],[1,300*s]],bp:o,q:4,v:l*.55,vib:[rnd(24,34),38*s],a:.025});Snd.noise(r*.8,{type:"bandpass",f:n?4200:2400,q:1.2,v:.1,a:.05})}};Sfx.scream=i=>si.play(i==="mouse"?"mouse":"cat");FX.reset=()=>Bt.fx&&Bt.fx.reset();var Ws=[{k:"solo",t:"The Mouse",s:"One player. Steal the cheese. Survive the cat. Preferably outlive him."},{k:"cat",t:"The Cat",s:"One player. Eat the mouse three times before he robs you blind."},{k:"versus",t:"Rivals",s:"Two players, one keyboard. One is the mouse, one is the cat."},{k:"coop",t:"Partners",s:"Two players, both mice, against everything the computer has."},{k:"doors",t:"Advent Calendar",s:""},{k:"scream",t:"Record a Scream",s:"Replace the cat's or the mouse's dying words with your own."},{k:"bonus",t:"Bonus Games",s:"Three earlier, sillier, flatter games, including where this one began."}];function qs(i,e=1,t={}){Pf(i,e,{hard:hl,...t}),Bt.newGame(G),Bt.shot=null,bs=null,i!=="demo"&&(an="play",Music.name=null,Music.play(G.mod.dark?"bells":"jingle",1),Snd.out&&(Snd.out.gain.value=Opt.mute?0:.6))}function ul(){qs("demo",1+(Math.random()*5|0)),G.intro=0,an="menu"}function Xg(i){Sfx.bell(),i==="doors"||i==="scream"?(an=i,si.init()):i==="bonus"?goTo("bonus.html"):(Ua=[0,0],qs(i))}jh({get shake(){return Bt.fx.shake},set shake(i){Bt.fx.shake=Math.max(Bt.fx.shake,i)}},()=>{});var Nf=(i,e,t,n,s)=>({x:(Input.key(...e)?1:0)-(Input.key(...i)?1:0),y:(Input.key(...n)?1:0)-(Input.key(...t)?1:0),hop:Input.pressed(...t),act:Input.pressed(...s)}),jg=()=>Nf(["KeyA"],["KeyD"],["KeyW"],["KeyS"],["Space"]),Kg=()=>Nf(["ArrowLeft"],["ArrowRight"],["ArrowUp"],["ArrowDown"],["Enter","NumpadEnter","ShiftRight"]),Yg=()=>Nf(["KeyA","ArrowLeft"],["KeyD","ArrowRight"],["KeyW","ArrowUp"],["KeyS","ArrowDown"],["Space","Enter"]),$g={};function pM(){let i=(e,t)=>$g[e]||t;return G.mode==="solo"?{mice:[Yg()],cats:[]}:G.mode==="cat"?{mice:[],cats:[Yg()]}:G.mode==="versus"?{mice:[i("mouse0",jg())],cats:[i("cat0",Kg())]}:G.mode==="coop"?{mice:[i("mouse0",jg()),i("mouse1",Kg())],cats:[]}:{mice:[],cats:[]}}function mM(i,e){if(Bt.tell(i,e),i==="slow"&&G.mode!=="demo"&&(Stage.slow=Math.max(Stage.slow,e.t)),i==="kill"&&(G.kill1||(G.kill1=1),G.mode!=="demo")){let t=e.key;Ir.has(t)||(Ir.add(t),Store.set("heist.doors",[...Ir]),bs={k:t,t:0})}if(i==="over"&&G.mode==="versus"&&Ua[e.why==="cat"?1:0]++,i==="over"&&G.mode!=="demo"){let t="heist.best."+G.mode;G.score>Store.get(t,0)&&(Store.set(t,G.score),G.record=1)}}var gM=()=>{let i=document,e=i.documentElement;if(i.fullscreenElement||i.webkitFullscreenElement)(i.exitFullscreen||i.webkitExitFullscreen).call(i);else{let t=e.requestFullscreen||e.webkitRequestFullscreen,n=t&&t.call(e);n&&n.catch&&n.catch(()=>{})}};function Pr(i){if(dM+=i,an!=="load"){if(Input.any&&si.init(),Input.pressed("KeyD")&&an==="menu"&&(hl=(hl+1)%3,Store.set("heist.hard",hl),Sfx.click()),Input.pressed("KeyG")&&an==="menu"&&(Store.set("heist.fast",!Bt.fast),Bt.setFast(!Bt.fast),Sfx.click()),Input.pressed("KeyF")&&an==="menu"&&gM(),Store.get("heist.fast",null)===null&&!Bt.fast&&(qg+=i)>5&&(qg=0,Bt.ms>33&&(Bt.setFast(!0),FX.toast("Switched to faster graphics. G on the menu switches back."))),an==="menu"){Snd.out&&!Opt.mute&&(Snd.out.gain.value=.22),Input.any&&!Music.name&&Music.play("wish"),Input.pressed("ArrowDown","KeyS")&&(gs=(gs+1)%Ws.length,Sfx.click()),Input.pressed("ArrowUp","KeyW")&&(gs=(gs+Ws.length-1)%Ws.length,Sfx.click());let e=Ws.findIndex((t,n)=>Input.mx<470&&Math.abs(Input.my-Df(n))<24);if(e>=0&&(Input.mx!==Pr.mx||Input.my!==Pr.my)&&(gs=e),Input.click&&e>=0&&performance.now()>Zg){Xg(Ws[e].k);return}if(Pr.mx=Input.mx,Pr.my=Input.my,Input.pressed("Enter","Space")){Xg(Ws[gs].k);return}ll(i,{mice:[],cats:[]}),G.over&&G.over.t>3&&ul()}else if(an==="doors"||an==="scream"){if((Input.pressed("Escape","KeyB")||an==="doors"&&Input.click)&&(an="menu"),an==="scream"&&!si.st)for(let[e,t]of["cat","mouse"].entries()){let n=330+e*130;Input.click&&Math.abs(Input.my-n)<32&&(Math.abs(Input.mx-640)<95?si.record(t):Math.abs(Input.mx-830)<80?(Snd.init(),si.play(t)):Math.abs(Input.mx-1010)<90&&si.clear(t))}if(ll(i,{mice:[],cats:[]}),G.over&&G.over.t>3){let e=an;ul(),an=e}}else{G.intro>0&&G.intro<2.7&&Input.any&&(G.intro=0,Input.hit.clear());let e=G;if(ll(i,pM()),bs&&(bs.t+=i),e.over&&e.over.t>1.8){if(Input.pressed("Space","Enter")){let t=e.mode==="solo"||e.mode==="coop",n=e.over.won;t?n?qs(e.mode,e.level+1,{cl:e.over.why==="lives"?9:e.cl,score:e.score}):qs(e.mode,e.level):qs(e.mode,e.level+1);return}if(Input.pressed("KeyQ","Escape")){Music.stop(),ul();return}}}Bt.sync(G,i)}}var Df=i=>268+i*45,Cr=(i,e,t,n,s,r=1)=>{let a=Bt.icons[e];a&&(i.save(),i.globalAlpha*=r,i.drawImage(a,t-s/2,n-s/2,s,s),i.restore())},Jg=(i,e,t,n,s)=>{let r=i.createLinearGradient(e,0,t,0);r.addColorStop(0,`rgba(8,5,10,${n})`),r.addColorStop(1,`rgba(8,5,10,${s})`),i.fillStyle=r,i.fillRect(Math.min(e,t),0,Math.abs(t-e),H)},Lf=(i,e,t,n,s=30)=>{i.fillStyle="rgba(246,236,214,.12)",i.strokeStyle="rgba(246,236,214,.75)",i.lineWidth=1.5,i.beginPath(),i.roundRect(e-s/2,t-15,s,30,6),i.fill(),i.stroke(),Yt(i,n,e,t+1,n.length>1?13:17)};function bM(i,e,t,n){let s=(r,a,o,l,c,h,d,u)=>{r&&Yt(i,r,t,u,17,{align:"left",fill:ri});let f=t+(r?92:0)+16;[o,c].forEach((p,b)=>Lf(i,f+b*35,u,p)),Yt(i,"run",f+62,u,16,{align:"left"}),[a,l].forEach((p,b)=>Lf(i,f+116+b*35,u,p)),Yt(i,"climb, hop",f+178,u,16,{align:"left"}),Lf(i,f+306,u,h,d),Yt(i,"use weapon, pull lever"+(e==="cat"||r==="CAT"?", pounce":""),f+312+d/2+6,u,16,{align:"left"})};e==="versus"||e==="coop"?(s(e==="versus"?"MOUSE":"GREY","W","A","S","D","SPACE",66,n),s(e==="versus"?"CAT":"BROWN","\u25B2","\u25C0","\u25BC","\u25B6",RETURN,70,n+40)):s("","W","A","S","D","SPACE",66,n+20)}function xM(i){Jg(i,0,640,.9,0),Jg(i,1280,900,.35,0),i.save(),i.shadowColor="rgba(0,0,0,.9)",i.shadowBlur=18,dn(i,"Slay Bells",60,96,96,{align:"left",fill:Fa}),dn(i,"CHEESE HEIST",66,168,32,{align:"left",fill:"#d8303a"}),i.restore(),Ws.forEach((t,n)=>{let s=n===gs;dn(i,t.t,s?82:66,Df(n),s?36:30,{align:"left",fill:s?ri:"rgba(246,236,214,.72)",w:s?"700":"500"}),t.k==="doors"&&Yt(i,`${Kh.filter(r=>Ir.has(r.join(":"))).length} / 24`,s?352:318,Df(n)+2,17,{align:"left",fill:"rgba(246,236,214,.6)"})}),i.fillStyle="rgba(8,5,10,.72)",i.fillRect(0,574,W,146);let e=Ws[gs];dn(i,e.k==="doors"?"Twenty-four ways to go. Open every door.":e.s,66,616,22,{align:"left",w:"500"}),gs<4&&bM(i,e.k,66,648),[`D  difficulty: ${Na[hl].n}`,`N  ${Opt.nice?"nice (stuffing and sweets)":"naughty (blood and guts)"}`,`G  graphics: ${Bt.fast?"fast":"beautiful"}`,`M  sound ${Opt.mute?"off":"on"}`,"F  full screen"].forEach((t,n)=>Yt(i,t,1220,592+n*22,17,{align:"right",fill:n?Fa:ri})),Yt(i,`Arrows and ${RETURN}, or click`,1220,703,15,{align:"right",fill:"rgba(246,236,214,.55)"})}function _M(i){i.fillStyle="rgba(8,5,10,.86)",i.fillRect(0,0,W,H),dn(i,"Advent Calendar",640,50,48,{fill:ri});let e=Kh.filter(t=>Ir.has(t.join(":"))).length;dn(i,e===24?"Every door open. You are not well.":`${e} of 24 ways to go. Each new death opens a door.`,640,92,20,{w:"500"});for(let t=0;t<24;t++){let n=fM[t]-1,[s,r]=Kh[n],a=Ir.has(s+":"+r),o=125+t%6*206,l=175+(t/6|0)*137;i.fillStyle=a?"rgba(20,12,10,.95)":t%2?"#5a0d14":"#143d26",i.strokeStyle=ri,i.lineWidth=a?2:1,i.beginPath(),i.roundRect(o-94,l-60,188,122,5),i.fill(),i.stroke(),a?(Cr(i,r==="boss"?"boss":s==="cat"?"gingerDead":"greyDead",o,l-14,92),Yt(i,r==="boss"?"Santa Claws, finally":ol[r],o,l+45,ol[r]&&ol[r].length>22?13:15)):(dn(i,String(n+1),o,l-2,54,{fill:ri}),Yt(i,s==="cat"?"a cat":"a mouse",o,l+42,13,{fill:"rgba(246,236,214,.5)"}))}Yt(i,"Click or ESC to go back",640,704,15,{fill:"rgba(246,236,214,.6)"})}function yM(i){i.fillStyle="rgba(8,5,10,.84)",i.fillRect(0,0,W,H),dn(i,"Record a Scream",640,110,58,{fill:ri}),dn(i,"Optional. The built-in screams are perfectly horrible already.",640,168,22,{w:"500"}),dn(i,"Your recording stays in this browser, on this computer. The browser will ask to use the microphone.",640,200,18,{w:"500",fill:"rgba(246,236,214,.65)"});for(let[e,t]of["cat","mouse"].entries()){let n=330+e*130,s=si.st&&si.st.k===t;Cr(i,t==="cat"?"gingerDead":"greyDead",250,n,120),dn(i,t==="cat"?"The cat":"The mouse",330,n-10,32,{align:"left"}),Yt(i,si.buf[t]||Store.get("scream."+t,null)?"your recording":"built-in",332,n+24,16,{align:"left",fill:"rgba(246,236,214,.6)"});let r=(a,o,l,c)=>{i.fillStyle=c?"#a01018":"rgba(246,236,214,.1)",i.strokeStyle=ri,i.lineWidth=1.5,i.beginPath(),i.roundRect(a-o/2,n-28,o,56,8),i.fill(),i.stroke(),Yt(i,l,a,n+1,20)};r(640,190,s?{ask:"allow the mic...",ready:"get ready...",rec:"SCREAM!"}[si.st.s]:"Record",s&&si.st.s==="rec"),r(830,150,"Listen"),r(1010,170,"Use built-in")}Yt(i,"ESC to go back",640,640,17,{fill:"rgba(246,236,214,.6)"})}function vM(i){let e=i.createLinearGradient(0,0,0,78);e.addColorStop(0,"rgba(8,5,10,.8)"),e.addColorStop(1,"rgba(8,5,10,0)"),i.fillStyle=e,i.fillRect(0,0,W,78);let t=G.mode==="versus"||G.mode==="cat"?3:Na[G.hard].lives+(G.mode==="coop"?2:0);for(let r=0;r<Math.max(t,G.ml);r++)Cr(i,"grey",36+r*38,30,48,r<G.ml?1:.18);let n=60+Math.max(t,G.ml)*38;Cr(i,"cheese",n+6,30,46),dn(i,`${G.got} / ${G.need}`,n+34,31,27,{align:"left",fill:ri}),n+=156;for(let r of G.mice)r.item&&(Cr(i,r.item.type,n,30,46),Yt(i,"\xD7"+r.item.n,n+26,36,17,{align:"left"}),n+=76);for(let r=0;r<9;r++)Cr(i,G.cats[0].look,1250-r*30,30,40,8-r<G.cl&&r<9&&9-r<=G.cl?1:.16);let s=950;for(let r of G.cats)r.item&&(Cr(i,r.item.type,s,30,46),s-=54);G.mode!=="cat"?dn(i,G.mode==="versus"?`${Ua[0]} : ${Ua[1]}`:String(G.score),640,28,32):dn(i,"Bon app\xE9tit",640,28,24,{w:"500"});for(let r of[...G.mice,...G.cats]){let a=r.kind==="mouse"==(G.mode!=="cat")||G.mode==="versus",o=a&&Ar(r);if(o){let[l,c]=Bt.project(o.x,ot[o.f]-78),h=G.mode==="versus"?r.kind==="cat"?RETURN:"SPACE":G.mode==="coop"&&r===G.mice[1]?RETURN:"SPACE";i.fillStyle="rgba(8,5,10,.7)",i.beginPath(),i.roundRect(l-62,c-15,124,28,6),i.fill(),Yt(i,`${h}: ${o.name.toLowerCase()}`,l,c,14,{fill:o.hot?"#9dff9d":Fa})}}}function MM(i){for(let e of Bt.fx.words){let[t,n]=Bt.project(e.x,e.y),s=xs(e.t*8,0,1)*xs((e.life-e.t)*3,0,1);i.save(),i.globalAlpha=s,i.shadowColor="rgba(0,0,0,.95)",i.shadowBlur=10;let r=e.s.length*e.size*.24;dn(i,e.s,xs(t,40+r,W-40-r),xs(n-e.t*14,96,690),e.size,{fill:e.col,w:"700",lw:5,stroke:"rgba(10,4,6,.85)"}),i.restore()}}function SM(i){let e=xs(G.intro/.4,0,1),t=xs((3.4-G.intro)/.5,0,1);i.globalAlpha=e,i.fillStyle="rgba(8,4,6,.88)",i.fillRect(0,0,W,H),i.globalAlpha=e*t;let n=G.mode==="solo"||G.mode==="coop";Yt(i,n?"EPISODE "+G.level:"ROUND "+G.level,640,232,22,{fill:"#d8303a"}),dn(i,G.title,640,300,G.title.length>24?58:74,{fill:ri}),dn(i,G.sub,640,366,26,{w:"500"}),i.strokeStyle="rgba(233,200,119,.5)",i.lineWidth=1,i.beginPath(),i.moveTo(520,406),i.lineTo(760,406),i.stroke(),Yt(i,G.mode==="cat"?`Eat the mouse 3 times before ${G.need} cheeses get home.`:G.mode==="versus"?`Mouse: ${G.need} cheeses home. Cat: three mouse dinners.`:`Get ${G.need} cheeses home${G.cl<9?`. The cat has ${G.cl} ${G.cl===1?"life":"lives"} left.`:", or use up all nine of his lives."}`,640,442,22),G.level===1&&Yt(i,"Presents hold weapons. Lamps on the levers turn bright when someone is standing in the wrong place.",640,480,18,{fill:"rgba(246,236,214,.7)"}),i.globalAlpha=1}function wM(i){let e=G.over,t=xs((e.t-.9)*1.6,0,1);if(!t)return;i.globalAlpha=t;let n=i.createLinearGradient(0,380,0,H);n.addColorStop(0,"rgba(8,4,6,0)"),n.addColorStop(.45,"rgba(8,4,6,.86)"),n.addColorStop(1,"rgba(8,4,6,.96)"),i.fillStyle=n,i.fillRect(0,380,W,340);let s=G.mode==="solo"||G.mode==="coop";dn(i,e.why==="cat"?"Dinner Is Served":e.why==="lives"?"Nine Lives, Nine Funerals":s&&G.level===5?"Peace on Earth, for Now":"The Cheese Is Home",640,540,66,{fill:ri}),Yt(i,`Cats: ${G.kills} dead     Mice: ${G.deaths} dead`+(G.mode==="versus"?`     Mouse ${Ua[0]} : ${Ua[1]} Cat`:G.mode!=="cat"?`     ${G.score} points${G.record?", your best yet":""}`:""),640,600,22),Yt(i,`SPACE  ${s?e.won?"next episode":"try again":"next round"}          Q  menu`,640,650,19,{fill:"rgba(246,236,214,.75)"}),i.globalAlpha=1}function EM(i){if(i.clearRect(-50,-50,W+100,H+100),an==="load"){i.fillStyle="#0a0608",i.fillRect(0,0,W,H),dn(i,"Slay Bells",640,310,96,{fill:Fa}),Yt(i,window.failed?"Something broke. Please reload the page, or try Google Chrome.":"Sharpening the candy canes",640,392,20,{fill:"rgba(246,236,214,.6)"}),i.fillStyle="rgba(246,236,214,.15)",i.fillRect(490,430,300,3),i.fillStyle="#d8303a",i.fillRect(490,430,300*cl,3);return}if(Bt.render(),an==="menu")return xM(i);if(an==="doors")return _M(i);if(an==="scream")return yM(i);if(MM(i),G.over||vM(i),bs&&bs.t<3.2&&!G.over){let e=xs(bs.t*4,0,1)*xs((3.2-bs.t)*3,0,1);i.globalAlpha=e,i.fillStyle="rgba(90,13,20,.92)",i.beginPath(),i.roundRect(470,662,340,40,6),i.fill(),Yt(i,`Calendar door ${Kh.findIndex(t=>t.join(":")===bs.k)+1} opened`,640,683,19,{fill:ri}),i.globalAlpha=1}G.intro>0&&SM(i),G.over&&wM(i)}window.Heist={get G(){return G},view:Bt,begin:qs,rules:If,maim:Hn,doors:Ir,set screen(i){an=i},get screen(){return an},Scream:si,Pads:$g};Stage.boot({update:Pr,draw:EM,playing:()=>an==="play"&&!(G&&G.over),drawPaused:i=>{i.fillStyle="rgba(8,4,6,.82)",i.fillRect(0,0,W,H),dn(i,"Paused",640,250,92,{fill:ri}),dn(i,"He is still behind you.",640,322,24,{w:"500"}),Yt(i,"P  carry on          R  start again          ESC  menu",640,410,24),Yt(i,`M  sound ${Opt.mute?"on":"off"}          N  ${Opt.nice?"naughty":"nice"} mode`,640,452,19,{fill:"rgba(246,236,214,.7)"})},quit:()=>{Music.stop(),ul()},again:()=>qs(G.mode,G.level)});Stage.cv.style.gridArea="1/1";Stage.cv.style.position="relative";Stage.cv.style.boxShadow="none";var Rr=window.SlayDoor;xg(i=>{cl=i*.8,Rr&&Rr.progress(cl)}).then(()=>new Promise(i=>setTimeout(i,30))).then(()=>(Bt.build(),cl=.9,Bt.portraits(),Bt.setFast(Store.get("heist.fast",!1)),jh(Bt.fx,mM),Bt.r.compile(Bt.s,Bt.cam),Rr&&Rr.open())).then(()=>{Input.endStep(),Rr&&(Pr.mx=Input.mx,Pr.my=Input.my,Zg=performance.now()+600),ul();let i=new URLSearchParams(location.search);i.has("play")&&qs(i.get("play")||"solo",+i.get("level")||1),window.ready=1}).catch(i=>{console.error(i),cl=0,window.failed=String(i&&i.stack||i),Rr&&Rr.fail(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
