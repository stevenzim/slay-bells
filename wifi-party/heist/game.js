(()=>{var Ug=Object.defineProperty;var Og=(i,e)=>{for(var t in e)Ug(i,t,{get:e[t],enumerable:!0})};var rm=0,Zu=1,am=2;var Mr=1,om=2,Ma=3,Jn=0,pn=1,sn=2,us=0,Sa=1,Sr=2,$u=3,Qu=4,Ic=5;var wr=100,lm=101,cm=102,hm=103,um=104,fm=200,Lc=201,dm=202,pm=203,ef=204,ko=205,mm=206,gm=207,bm=208,xm=209,_m=210,ym=211,vm=212,Mm=213,Sm=214,tc=0,nc=1,ic=2,ia=3,sc=4,rc=5,ac=6,oc=7,Dc=0,wm=1,Em=2,Vi=0,Bo=1,zo=2,Ho=3,Er=4,Go=5,Vo=6,Wo=7,Uu="attached",Tm="detached",tf=300,fs=301,Hs=302,qo=303,Xo=304,fi=1e3,ci=1001,sa=1002,Yt=1003,wa=1004;var jo=1005;var vn=1006,Nc=1007;var Wi=1008;var Zn=1009,nf=1010,sf=1011,Ea=1012,Fc=1013,Ai=1014,Fn=1015,Sn=1016,Uc=1017,Oc=1018,Tr=1020,rf=35902,af=35899,of=1021,lf=1022,mi=1023,ki=1026,qi=1027,kc=1028,Bc=1029,Gs=1030,zc=1031;var Hc=1033,Ko=33776,Yo=33777,Jo=33778,Zo=33779,Gc=35840,Vc=35841,Wc=35842,qc=35843,Xc=36196,jc=37492,Kc=37496,Yc=37488,Jc=37489,$o=37490,Zc=37491,$c=37808,Qc=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,rh=37815,ah=37816,oh=37817,lh=37818,ch=37819,hh=37820,uh=37821,fh=36492,dh=36494,ph=36495,mh=36283,gh=36284,Qo=36285,bh=36286;var lr=2300,cr=2301,Ql=2302,Ou=2303,ku=2400,Bu=2401,zu=2402,Am=2500;var cf=0,el=1,Ta=2,Rm=3200;var tl=0,Cm=1,ds="",Ot="srgb",zn="srgb-linear",lo="linear",Dt="srgb";var ec=7680;var Pm=519,Im=512,Lm=513,Dm=514,hf=515,Nm=516,Fm=517,uf=518,ff=519,df=35044,pf=35048;var mf="300 es",hi=2e3,ra=2001;function kg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Bg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bg.Float16Array=Float16Array);function zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){let i=aa("canvas");return i.style.display="block",i}var hp={},oa=null;function co(...i){let e="THREE."+i.shift();oa?oa("log",e,...i):console.log(e,...i)}function Om(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Om(i);let e="THREE."+i.shift();if(oa)oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Om(i);let e="THREE."+i.shift();if(oa)oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ui(...i){let e=i.join(" ");e in hp||(hp[e]=!0,Be(...i))}function km(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bm={[tc]:tc,[ic]:ac,[sc]:sc,[ia]:rc,[nc]:nc,[ac]:ic,[oc]:oc,[rc]:ia},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=1234567,so=Math.PI/180,hr=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function gf(i,e){return(i%e+e)%e}function Hg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gg(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function Vg(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function Wg(i,e=1){return e-Math.abs(gf(i,e*2)-e)}function qg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kg(i,e){return i+Math.random()*(e-i)}function Yg(i){return i*(.5-Math.random())}function Jg(i){i!==void 0&&(up=i);let e=up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(i){return i*so}function $g(i){return i*hr}function Qg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function eb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _h={DEG2RAD:so,RAD2DEG:hr,generateUUID:Ri,clamp:ft,euclideanModulo:gf,mapLinear:Hg,inverseLerp:Gg,lerp:ro,damp:Vg,pingpong:Wg,smoothstep:qg,smootherstep:Xg,randInt:jg,randFloat:Kg,randFloatSpread:Yg,seededRandom:Jg,degToRad:Zg,radToDeg:$g,isPowerOfTwo:Qg,ceilPowerOfTwo:eb,floorPowerOfTwo:nl,setQuaternionFromProperEuler:tb,normalize:xf,denormalize:bf},wf=class wf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var ee=wf,_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*b;m<0&&(u=-u,d=-d,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);g=Math.sin(g*x)/v,o=Math.sin(o*x)/v,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+b*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ef=class Ef{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ef.prototype.isVector3=!0;var P=Ef,ou=new P,fp=new _n,Tf=class Tf{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],x=s[1],v=s[4],y=s[7],w=s[2],M=s[5],_=s[8];return r[0]=a*b+o*x+l*w,r[3]=a*m+o*v+l*M,r[6]=a*g+o*y+l*_,r[1]=c*b+h*x+f*w,r[4]=c*m+h*v+f*M,r[7]=c*g+h*y+f*_,r[2]=u*b+d*x+p*w,r[5]=u*m+d*v+p*M,r[8]=u*g+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tf.prototype.isMatrix3=!0;var tt=Tf,lu=new tt,dp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nb(){let i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ut=nb();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=aa("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ib=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cu(s[a].image)):r.push(cu(s[a]))}else r=cu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var sb=0,hu=new P,hn=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=vn,a=Wi,o=mi,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Ri(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=tf;hn.DEFAULT_ANISOTROPY=1;var Af=class Af{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(g+1)/2,M=(h+u)/4,_=(f+b)/4,S=(p+m)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-b)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Af.prototype.isVector4=!0;var It=Af,cc=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pc=class Pc{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,b=c*f;t[0]=u+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,b=c*f;t[0]=u-b*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,b=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rb,e,ab)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ts.crossVectors(n,ei),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ts.crossVectors(n,ei)),Ts.normalize(),vl.crossVectors(ei,Ts),s[0]=Ts.x,s[4]=vl.x,s[8]=ei.x,s[1]=Ts.y,s[5]=vl.y,s[9]=ei.y,s[2]=Ts.z,s[6]=vl.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],x=n[3],v=n[7],y=n[11],w=n[15],M=s[0],_=s[4],S=s[8],C=s[12],A=s[1],L=s[5],O=s[9],N=s[13],k=s[2],q=s[6],K=s[10],B=s[14],Q=s[3],j=s[7],ne=s[11],ce=s[15];return r[0]=a*M+o*A+l*k+c*Q,r[4]=a*_+o*L+l*q+c*j,r[8]=a*S+o*O+l*K+c*ne,r[12]=a*C+o*N+l*B+c*ce,r[1]=h*M+f*A+u*k+d*Q,r[5]=h*_+f*L+u*q+d*j,r[9]=h*S+f*O+u*K+d*ne,r[13]=h*C+f*N+u*B+d*ce,r[2]=p*M+b*A+m*k+g*Q,r[6]=p*_+b*L+m*q+g*j,r[10]=p*S+b*O+m*K+g*ne,r[14]=p*C+b*N+m*B+g*ce,r[3]=x*M+v*A+y*k+w*Q,r[7]=x*_+v*L+y*q+w*j,r[11]=x*S+v*O+y*K+w*ne,r[15]=x*C+v*N+y*B+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],b=e[7],m=e[11],g=e[15],x=l*d-c*u,v=o*d-c*f,y=o*u-l*f,w=a*d-c*h,M=a*u-l*h,_=a*f-o*h;return t*(b*x-m*v+g*y)-n*(p*x-m*w+g*M)+s*(p*v-b*w+g*_)-r*(p*y-b*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],b=e[13],m=e[14],g=e[15],x=t*o-n*a,v=t*l-s*a,y=t*c-r*a,w=n*l-s*o,M=n*c-r*o,_=s*c-r*l,S=h*b-f*p,C=h*m-u*p,A=h*g-d*p,L=f*m-u*b,O=f*g-d*b,N=u*g-d*m,k=x*N-v*O+y*L+w*A-M*C+_*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return e[0]=(o*N-l*O+c*L)*q,e[1]=(s*O-n*N-r*L)*q,e[2]=(b*_-m*M+g*w)*q,e[3]=(u*M-f*_-d*w)*q,e[4]=(l*A-a*N-c*C)*q,e[5]=(t*N-s*A+r*C)*q,e[6]=(m*y-p*_-g*v)*q,e[7]=(h*_-u*y+d*v)*q,e[8]=(a*O-o*A+c*S)*q,e[9]=(n*A-t*O-r*S)*q,e[10]=(p*M-b*y+g*x)*q,e[11]=(f*y-h*M-d*x)*q,e[12]=(o*C-a*L-l*S)*q,e[13]=(t*L-n*C+s*S)*q,e[14]=(b*v-p*w-m*x)*q,e[15]=(h*w-f*v+u*x)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,b=a*h,m=a*f,g=o*f,x=l*c,v=l*h,y=l*f,w=n.x,M=n.y,_=n.z;return s[0]=(1-(b+g))*w,s[1]=(d+y)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+g))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(p+v)*_,s[9]=(m-x)*_,s[10]=(1-(u+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===hi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===ra)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Pc.prototype.isMatrix4=!0;var Ge=Pc,Vr=new P,Si=new Ge,rb=new P(0,0,0),ab=new P(1,1,1),Ts=new P,vl=new P,ei=new P,mp=new Ge,gp=new _n,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gp.setFromEuler(this),this.setFromQuaternion(gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ob=0,bp=new P,Wr=new _n,Ji=new Ge,Ml=new P,ja=new P,lb=new P,cb=new _n,xp=new P(1,0,0),_p=new P(0,1,0),yp=new P(0,0,1),vp={type:"added"},hb={type:"removed"},qr={type:"childadded",child:null},uu={type:"childremoved",child:null},fu=!0,du=!0,Qt=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new qn,n=new _n,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new tt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=fu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(xp,e)}rotateY(e){return this.rotateOnAxis(_p,e)}rotateZ(e){return this.rotateOnAxis(yp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xp,e)}translateY(e){return this.translateOnAxis(_p,e)}translateZ(e){return this.translateOnAxis(yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ml.copy(e):Ml.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ja,Ml,this.up):Ji.lookAt(Ml,ja,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),qr.child=e,this.dispatchEvent(qr),qr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hb),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=e}};Qt.DEFAULT_UP=new P(0,1,0);var He=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ub={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ub)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ir={h:0,s:0,l:0};function pu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=gf(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pu(a,r,e+1/3),this.g=pu(a,r,e),this.b=pu(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ut.workingToColorSpace(Nn.copy(this),e),Math.round(ft(Nn.r*255,0,255))*65536+Math.round(ft(Nn.g*255,0,255))*256+Math.round(ft(Nn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Ot){ut.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(ir),wi.s===0&&(wi.h=ir.h),ir.s===0&&(ir.h=wi.h);let n=ro(wi.h,ir.h,t),s=ro(wi.s,ir.s,t),r=ro(wi.l,ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new pe;pe.NAMES=zm;var fo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new P,Zi=new P,mu=new P,$i=new P,Xr=new P,jr=new P,Mp=new P,gu=new P,bu=new P,xu=new P,_u=new It,yu=new It,vu=new It,po=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),Zi.subVectors(n,t),mu.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(Zi),l=Ei.dot(mu),c=Zi.dot(Zi),h=Zi.dot(mu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _u.setScalar(0),yu.setScalar(0),vu.setScalar(0),_u.fromBufferAttribute(e,t),yu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_u,r.x),a.addScaledVector(yu,r.y),a.addScaledVector(vu,r.z),a}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),Zi.subVectors(e,t),Ei.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ei.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xr.subVectors(s,n),jr.subVectors(r,n),gu.subVectors(e,n);let l=Xr.dot(gu),c=jr.dot(gu);if(l<=0&&c<=0)return t.copy(n);bu.subVectors(e,s);let h=Xr.dot(bu),f=jr.dot(bu);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Xr,a);xu.subVectors(e,r);let d=Xr.dot(xu),p=jr.dot(xu);if(p>=0&&d<=p)return t.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Mp.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Mp,o);let g=1/(m+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(Xr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ka),wl.subVectors(this.max,Ka),Kr.subVectors(e.a,Ka),Yr.subVectors(e.b,Ka),Jr.subVectors(e.c,Ka),!Mu(fb,Kr,Yr,Jr,wl)))return!1;As.subVectors(Yr,Kr),Rs.subVectors(Jr,Yr),sr.subVectors(Kr,Jr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-sr.z,sr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,sr.z,0,-sr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-sr.y,sr.x,0];return Mu(t,Kr,Yr,Jr,wl)?(El.crossVectors(As,Rs),t=[El.x,El.y,El.z],Mu(t,Kr,Yr,Jr,wl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new P,new P,new P,new P,new P,new P,new P,new P],Ti=new P,Sl=new Mn,Kr=new P,Yr=new P,Jr=new P,As=new P,Rs=new P,sr=new P,Ka=new P,wl=new P,El=new P,rr=new P,fb=[1,0,0,0,1,0,0,0,1];function Mu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new P,Tl=new ee,db=0,kt=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var ha=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pb=new Mn,Ya=new P,Su=new P,Xn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Su)),this.expandByPoint(Ya.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mb=0,li=new Ge,wu=new Qt,Zr=new P,ti=new Mn,Ja=new Mn,Ni=new P,Al=new P,Rl=new P,Mt=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,ti.min),Rl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ja.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(ti.min,Ja.min),Rl.addVectors(ti.max,Ja.max),ti.expandByPoint(Al),ti.expandByPoint(Rl)):(ti.expandByPoint(Ja.min),ti.expandByPoint(Ja.max))}ti.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ni.fromBufferAttribute(o,c),l&&(Zr.fromBufferAttribute(e,c),Ni.add(Zr)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let h=new P,f=new P,u=new P,d=new ee,p=new ee,b=new ee,m=new P,g=new P;function x(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),b.sub(d);let O=1/(p.x*b.y-b.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(O),o[C].add(m),o[A].add(m),o[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let L=v[C],O=L.start,N=L.count;for(let k=O,q=Math.min(e.count,O+N);k<q;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new P,w=new P,M=new P,_=new P;function S(C){M.fromBufferAttribute(s,C),_.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);let O=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new kt(u,h,f)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=df,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new P,da=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.data.array)}},Eu=new P,gb=new P,bb=new tt,ni=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eu.subVectors(n,t).cross(gb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bb.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xb=0,Hn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Sa,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=ko,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new P,Tu=new P,Cl=new P,Pl=new P,ur=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tu.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=Pl.dot(this.direction),l=-Pl.dot(Cl),c=Pl.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tu).addScaledVector(Cl,u),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,v=n.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),_,S,C,A,L,O,N,k,q,K,B,Q;if(y>=w&&y>=M?(C=l,O=f,q=p,Q=g,l>=0?(_=c,S=h,A=u,L=d,N=b,k=m,K=x,B=v):(_=h,S=c,A=d,L=u,N=m,k=b,K=v,B=x)):w>=M?(C=c,O=u,q=b,Q=x,c>=0?(_=h,S=l,A=d,L=f,N=m,k=p,K=v,B=g):(_=l,S=h,A=f,L=d,N=p,k=m,K=g,B=v)):(C=h,O=d,q=m,Q=v,h>=0?(_=l,S=c,A=f,L=u,N=p,k=b,K=g,B=x):(_=c,S=l,A=u,L=f,N=b,k=p,K=x,B=g)),C===0)return null;let j=_/C,ne=S/C,ce=1/C,Ce=A-j*O,nt=L-ne*O,J=N-j*q,Se=k-ne*q,Ie=K-j*Q,qe=B-ne*Q,we=Ie*Se-qe*J,Xe=Ce*qe-nt*Ie,Jt=J*nt-Se*Ce;if(s){if(we<0||Xe<0||Jt<0)return null}else if((we<0||Xe<0||Jt<0)&&(we>0||Xe>0||Jt>0))return null;let je=we+Xe+Jt;if(je===0)return null;let gt=ce*(we*O+Xe*q+Jt*Q);return(je>0?gt<0:gt>0)?null:this.at(gt/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wp=new Ge,ar=new ur,Il=new Xn,Ep=new P,Ll=new P,Dl=new P,Nl=new P,Tp=new P,Ap=new P,Rp=new P,Fl=new ee,Ul=new ee,Ol=new ee,Au=new It,kl=new It,Cp=new P,Bl=new P,Ue=class extends Qt{constructor(e=new Mt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){kl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Au.fromBufferAttribute(a[c],t),o?kl.addScaledVector(Au,f):kl.addScaledVector(Au.sub(n),f))}n.add(kl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Il.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Il,Ep)===null||ar.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(wp.copy(r).invert(),ar.copy(e.ray).applyMatrix4(wp),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let M=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=zl(this,g,e,n,c,h,f,M,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let x=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=zl(this,a,e,n,c,h,f,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let M=y,_=y+1,S=y+2;s=zl(this,g,e,n,c,h,f,M,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let x=m,v=m+1,y=m+2;s=zl(this,a,e,n,c,h,f,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _b(i,e,t,n,s,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;Bl.copy(o),Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:i}}function zl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ll),i.getVertexAttribute("position",l,Dl),i.getVertexAttribute("position",c,Nl);let h=_b(i,e,t,n,Ll,Dl,Nl,Cp);if(h){let f=new P;po.getBarycoord(Cp,Ll,Dl,Nl,f),s&&(i.getVertexAttribute("uv",o,Fl),i.getVertexAttribute("uv",l,Ul),i.getVertexAttribute("uv",c,Ol),h.uv=new ee().addScaledVector(Fl,f.x).addScaledVector(Ul,f.y).addScaledVector(Ol,f.z)),r&&(i.getVertexAttribute("uv1",o,Fl),i.getVertexAttribute("uv1",l,Ul),i.getVertexAttribute("uv1",c,Ol),h.uv1=new ee().addScaledVector(Fl,f.x).addScaledVector(Ul,f.y).addScaledVector(Ol,f.z)),a&&(i.getVertexAttribute("normal",o,Tp),i.getVertexAttribute("normal",l,Ap),i.getVertexAttribute("normal",c,Rp),h.normal=new P().addScaledVector(Tp,f.x).addScaledVector(Ap,f.y).addScaledVector(Rp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};po.getNormal(Ll,Dl,Nl,u.normal),h.face=u,h.barycoord=f}return h}var Za=new It,Pp=new It,Ip=new It,Lp=new It,$a=new It,Hl=new P,Ru=new Xn,Dp=new Ge,Cu=new ur,Ls=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingBox.expandByPoint(Hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingSphere.expandByPoint(Hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),e.ray.intersectsSphere(Ru)!==!1&&(Dp.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($a.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$a),n.x=$a.x,n.y=$a.y,n.z=$a.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pp.fromBufferAttribute(s.attributes.skinIndex,e),Ip.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Za.copy(t),t.set(0,0,0,0)):(Za.set(t.x,t.y,t.z,1),t.set(0,0,0)),Za.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ip.getComponent(r);if(a!==0){let o=Pp.getComponent(r);Lp.copy(Za).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Lp,a)}}return t.isVector4&&(t.w=Za.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pa=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,h=Yt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new Ge,yb=new Ge,fr=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:yb;Np.multiplyMatrices(o,t[r]),Np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pa(t,e,e,mi,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},di=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Ge,Fp=new Ge,Gl=[],Up=new Mn,vb=new Ge,Qa=new Ue,eo=new Xn,jn=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Up.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),eo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Fp.multiplyMatrices(n,$r),Qa.matrixWorld=Fp,Qa.raycast(e,Gl);for(let a=0,o=Gl.length;a<o;a++){let l=Gl[a];l.instanceId=r,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,kc,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},or=new Xn,Mb=new ee(.5,.5),Vl=new P,Ns=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],x=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-x).normalize(),s[1].setComponents(c+a,d+h,g+p,w+x).normalize(),s[2].setComponents(c+o,d+f,g+b,w+v).normalize(),s[3].setComponents(c-o,d-f,g-b,w-v).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-y).normalize(),t===hi)s[5].setComponents(c+l,d+u,g+m,w+y).normalize();else if(t===ra)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=Mb.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Op=new Ge,uc=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new P,dc=new P,kp=new Ge,to=new ur,Wl=new Xn,Pu=new P,Bp=new P,dr=class extends Qt{constructor(e=new Mt,t=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fc.distanceTo(dc);e.setAttribute("lineDistance",new Ve(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;kp.copy(s).invert(),to.copy(e.ray).applyMatrix4(kp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=h.getX(b),x=h.getX(b+1),v=ql(this,e,to,l,g,x,b);v&&t.push(v)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(d),g=ql(this,e,to,l,b,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=ql(this,e,to,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=ql(this,e,to,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ql(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),dc.fromBufferAttribute(o,r),t.distanceSqToSegment(fc,dc,Pu,Bp)>n)return;Pu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pu);if(!(c<e.near||c>e.far))return{distance:c,point:Bp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zp=new P,Hp=new P,mo=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zp.fromBufferAttribute(t,s),Hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zp.distanceTo(Hp);e.setAttribute("lineDistance",new Ve(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new Ge,Hu=new ur,Xl=new Xn,jl=new P,pr=class extends Qt{constructor(e=new Mt,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;Gp.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(Gp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,b=d;p<b;p++){let m=c.getX(p);jl.fromBufferAttribute(f,m),Vp(jl,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,b=d;p<b;p++)jl.fromBufferAttribute(f,p),Vp(jl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vp(i,e,t,n,s,r,a){let o=Hu.distanceSqToPoint(i);if(o<t){let l=new P;Hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bo=class extends hn{constructor(e=[],t=fs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kn=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends hn{constructor(e,t,n=Ai,s,r,a,o=Yt,l=Yt,c,h=ki,f=1){if(h!==ki&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends is{constructor(e,t=Ai,n=fs,s,r,a=Yt,o=Yt,l,c=ki){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_o=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lt=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function p(b,m,g,x,v,y,w,M,_,S,C){let A=y/_,L=w/S,O=y/2,N=w/2,k=M/2,q=_+1,K=S+1,B=0,Q=0,j=new P;for(let ne=0;ne<K;ne++){let ce=ne*L-N;for(let Ce=0;Ce<q;Ce++){let nt=Ce*A-O;j[b]=nt*x,j[m]=ce*v,j[g]=k,c.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[g]=M>0?1:-1,h.push(j.x,j.y,j.z),f.push(Ce/_),f.push(1-ne/S),B+=1}}for(let ne=0;ne<S;ne++)for(let ce=0;ce<_;ce++){let Ce=u+ce+q*ne,nt=u+ce+q*(ne+1),J=u+(ce+1)+q*(ne+1),Se=u+(ce+1)+q*ne;l.push(Ce,nt,Se),l.push(nt,J,Se),Q+=6}o.addGroup(d,Q,C),d+=Q,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},mr=class i extends Mt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,b=s+1,m=new P,g=new P;for(let x=0;x<=p;x++){let v=0,y=0,w=0,M=0;if(x<=n){let C=x/n,A=C*Math.PI/2;y=-h-e*Math.cos(A),w=e*Math.sin(A),M=-e*Math.cos(A),v=C*f}else if(x<=n+r){let C=(x-n)/r;y=-h+C*t,w=e,M=0,v=f+C*u}else{let C=(x-n-r)/n,A=C*Math.PI/2;y=h+e*Math.sin(A),w=e*Math.cos(A),M=e*Math.sin(A),v=f+u+C*f}let _=Math.max(0,Math.min(1,v/d)),S=0;x===0?S=-.5/s:x===p&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,O=Math.sin(L),N=Math.cos(L);g.x=-w*N,g.y=y,g.z=w*O,o.push(g.x,g.y,g.z),m.set(-w*N,M,w*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,_)}if(x>0){let C=(x-1)*b;for(let A=0;A<s;A++){let L=C+A,O=C+A+1,N=x*b+A,k=x*b+A+1;a.push(L,O,N),a.push(O,k,N)}}}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ss=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},at=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,b=[],m=n/2,g=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function x(){let y=new P,w=new P,M=0,_=(t-e)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,L=A*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,k=N*l+o,q=Math.sin(k),K=Math.cos(k);w.x=L*q,w.y=-A*n+m,w.z=L*K,f.push(w.x,w.y,w.z),y.set(q,_,K).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-A),C.push(p++)}b.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=b[C][S],L=b[C+1][S],O=b[C+1][S+1],N=b[C][S+1];(e>0||C!==0)&&(h.push(A,L,N),M+=3),(t>0||C!==r-1)&&(h.push(L,O,N),M+=3)}c.addGroup(g,M,0),g+=M}function v(y){let w=p,M=new ee,_=new P,S=0,C=y===!0?e:t,A=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let k=O/s*l+o,q=Math.cos(k),K=Math.sin(k);_.x=C*K,_.y=m*A,_.z=C*q,f.push(_.x,_.y,_.z),u.push(0,A,0),M.x=q*.5+.5,M.y=K*.5*A+.5,d.push(M.x,M.y),p++}for(let O=0;O<s;O++){let N=w+O,k=L+O;y===!0?h.push(k,k+1,N):h.push(k+1,k,N),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pi=class i extends at{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pc=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new P,y=new P,w=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],y),d(t[M+2],w),l(v,y,w,x)}function l(x,v,y,w){let M=w+1,_=[];for(let S=0;S<=M;S++){_[S]=[];let C=x.clone().lerp(y,S/M),A=v.clone().lerp(y,S/M),L=M-S;for(let O=0;O<=L;O++)O===0&&S===M?_[S][O]=C:_[S][O]=C.clone().lerp(A,O/L)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let A=Math.floor(C/2);C%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(x){let v=new P;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let x=new P;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;a.push(y,1-w)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],y=a[x+2],w=a[x+4],M=Math.max(v,y,w),_=Math.min(v,y,w);M>.9&&_<.1&&(v<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let x=new P,v=new P,y=new P,w=new P,M=new ee,_=new ee,S=new ee;for(let C=0,A=0;C<r.length;C+=9,A+=6){x.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(x).add(v).add(y).divideScalar(3);let L=m(w);b(M,A+0,x,L),b(_,A+2,v,L),b(S,A+4,y,L)}}function b(x,v,y,w){w<0&&x.x===1&&(a[v]=x.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Ge;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ga=class extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends ga{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wp=new P,qp=new P,Iu=new _f,Lu=new _f,Du=new _f,Us=class extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qp.subVectors(s[0],s[1]).add(s[0]),c=qp);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Iu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,b,m),Lu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,b,m),Du.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Lu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Du.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Iu.calc(l),Lu.calc(l),Du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sb(i,e){let t=1-i;return t*t*e}function wb(i,e){return 2*(1-i)*i*e}function Eb(i,e){return i*i*e}function ao(i,e,t,n){return Sb(i,e)+wb(i,t)+Eb(i,n)}function Tb(i,e){let t=1-i;return t*t*t*e}function Ab(i,e){let t=1-i;return 3*t*t*i*e}function Rb(i,e){return 3*(1-i)*i*i*e}function Cb(i,e){return i*i*i*e}function oo(i,e,t,n,s){return Tb(i,e)+Ab(i,t)+Rb(i,n)+Cb(i,s)}var yo=class extends ii{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,s.x,r.x,a.x,o.x),oo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends ii{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,s.x,r.x,a.x,o.x),oo(e,s.y,r.y,a.y,o.y),oo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends ii{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends ii{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends ii{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ao(e,s.x,r.x,a.x),ao(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends ii{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ao(e,s.x,r.x,a.x),ao(e,s.y,r.y,a.y),ao(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Xp(o,l.x,c.x,h.x,f.x),Xp(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Us,CubicBezierCurve:yo,CubicBezierCurve3:gc,EllipseCurve:ga,LineCurve:vo,LineCurve3:bc,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:So,SplineCurve:wo}),_c=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gr=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Mo(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new yo(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ga(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},si=class extends gr{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gr().fromJSON(s))}return this}};function Pb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fb(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Eo(r,a,t,o,l,c,0),a}function Hm(i,e,t,n,s){let r;if(s===Xb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jp(a/n|0,i[a],i[a+1],r);return r&&ba(r,r.next)&&(Ao(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ba(t,t.next)||nn(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lb(i,n,s,r):Ib(i)){e.push(l.i,i.i,c.i),Ao(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Db(br(i),e),Eo(i,e,t,n,s,r,2)):a===2&&Nb(i,e,t,n,s,r):Eo(br(i),e,t,n,s,r,1);break}}}function Ib(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&no(s,o,r,l,a,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),b=Math.max(o,l,c),m=Math.max(h,f,u),g=Gu(d,p,e,t,n),x=Gu(b,m,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&no(o,h,l,f,c,u,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&no(o,h,l,f,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&no(o,h,l,f,c,u,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&no(o,h,l,f,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Db(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ba(n,s)&&Vm(n,t,t.next,s)&&To(n,s)&&To(s,n)&&(e.push(n.i,t.i,s.i),Ao(t),Ao(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function Nb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vb(a,o)){let l=Wm(a,o);a=br(a,a.next),l=br(l,l.next),Eo(a,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Hm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gb(c))}s.sort(Ub);for(let r=0;r<s.length;r++)t=Ob(s[r],t);return t}function Ub(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ob(i,e){let t=kb(i,e);if(!t)return e;let n=Wm(t,i);return br(n,n.next),br(t,t.next)}function kb(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ba(i,t))return t;do{if(ba(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);To(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Bb(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Bb(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function zb(i,e,t,n){let s=i;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hb(s)}function Hb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function no(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Gm(i,e,t,n,s,r,a,o)}function Vb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wb(i,e)&&(To(i,e)&&To(e,i)&&qb(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||ba(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ba(i,e){return i.x===e.x&&i.y===e.y}function Vm(i,e,t,n){let s=Yl(nn(i,e,t)),r=Yl(nn(i,e,n)),a=Yl(nn(t,n,i)),o=Yl(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&Kl(i,t,e)||r===0&&Kl(i,n,e)||a===0&&Kl(t,i,n)||o===0&&Kl(t,e,n))}function Kl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yl(i){return i>0?1:i<0?-1:0}function Wb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function qb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wm(i,e){let t=Vu(i.i,i.x,i.y),n=Vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jp(i,e,t,n){let s=Vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wu=class{static triangulate(e,t,n=2){return Pb(e,t,n)}},Ui=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kp(e),Yp(n,e);let a=e.length;t.forEach(Kp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yp(n,t[l]);let o=Wu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Os=class i extends Mt{constructor(e=new si([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:jb,v,y=!1,w,M,_,S;if(g){v=g.getSpacedPoints(h),y=!0,u=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),M=new P,_=new P,S=new P}u||(m=0,d=0,p=0,b=0);let C=o.extractPoints(c),A=C.shape,L=C.holes;!Ui.isClockWise(A)&&(A=A.reverse());for(let ie=0,fe=L.length;ie<fe;ie++){let le=L[ie];Ui.isClockWise(le)&&(L[ie]=le.reverse())}function N(ie){let le=10000000000000001e-36,Pe=ie[0];for(let _e=1;_e<=ie.length;_e++){let rt=_e%ie.length,ze=ie[rt],_t=ze.x-Pe.x,St=ze.y-Pe.y,Lt=_t*_t+St*St,U=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Pe.x),Math.abs(Pe.y)),mn=le*U*U;if(Lt<=mn){ie.splice(rt,1),_e--;continue}Pe=ze}}N(A),L.forEach(N);let k=L.length,q=A;for(let ie=0;ie<k;ie++){let fe=L[ie];A=A.concat(fe)}function K(ie,fe,le){return fe||Ye("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,le)}let B=A.length;function Q(ie,fe,le){let Pe,_e,rt,ze=ie.x-fe.x,_t=ie.y-fe.y,St=le.x-ie.x,Lt=le.y-ie.y,U=ze*ze+_t*_t,mn=ze*Lt-_t*St;if(Math.abs(mn)>Number.EPSILON){let yt=Math.sqrt(U),qt=Math.sqrt(St*St+Lt*Lt),he=fe.x-_t/yt,on=fe.y+ze/yt,Ke=le.x-Lt/qt,Qe=le.y+St/qt,R=((Ke-he)*Lt-(Qe-on)*St)/(ze*Lt-_t*St);Pe=he+ze*R-ie.x,_e=on+_t*R-ie.y;let E=Pe*Pe+_e*_e;if(E<=2)return new ee(Pe,_e);rt=Math.sqrt(E/2)}else{let yt=!1;ze>Number.EPSILON?St>Number.EPSILON&&(yt=!0):ze<-Number.EPSILON?St<-Number.EPSILON&&(yt=!0):Math.sign(_t)===Math.sign(Lt)&&(yt=!0),yt?(Pe=-_t,_e=ze,rt=Math.sqrt(U)):(Pe=ze,_e=_t,rt=Math.sqrt(U/2))}return new ee(Pe/rt,_e/rt)}let j=[];for(let ie=0,fe=q.length,le=fe-1,Pe=ie+1;ie<fe;ie++,le++,Pe++)le===fe&&(le=0),Pe===fe&&(Pe=0),j[ie]=Q(q[ie],q[le],q[Pe]);let ne=[],ce,Ce=j.concat();for(let ie=0,fe=k;ie<fe;ie++){let le=L[ie];ce=[];for(let Pe=0,_e=le.length,rt=_e-1,ze=Pe+1;Pe<_e;Pe++,rt++,ze++)rt===_e&&(rt=0),ze===_e&&(ze=0),ce[Pe]=Q(le[Pe],le[rt],le[ze]);ne.push(ce),Ce=Ce.concat(ce)}let nt;if(m===0)nt=Ui.triangulateShape(q,L);else{let ie=[],fe=[];for(let le=0;le<m;le++){let Pe=le/m,_e=d*Math.cos(Pe*Math.PI/2),rt=p*Math.sin(Pe*Math.PI/2)+b;for(let ze=0,_t=q.length;ze<_t;ze++){let St=K(q[ze],j[ze],rt);Xe(St.x,St.y,-_e),Pe===0&&ie.push(St)}for(let ze=0,_t=k;ze<_t;ze++){let St=L[ze];ce=ne[ze];let Lt=[];for(let U=0,mn=St.length;U<mn;U++){let yt=K(St[U],ce[U],rt);Xe(yt.x,yt.y,-_e),Pe===0&&Lt.push(yt)}Pe===0&&fe.push(Lt)}}nt=Ui.triangulateShape(ie,fe)}let J=nt.length,Se=p+b;for(let ie=0;ie<B;ie++){let fe=u?K(A[ie],Ce[ie],Se):A[ie];y?(_.copy(w.normals[0]).multiplyScalar(fe.x),M.copy(w.binormals[0]).multiplyScalar(fe.y),S.copy(v[0]).add(_).add(M),Xe(S.x,S.y,S.z)):Xe(fe.x,fe.y,0)}for(let ie=1;ie<=h;ie++)for(let fe=0;fe<B;fe++){let le=u?K(A[fe],Ce[fe],Se):A[fe];y?(_.copy(w.normals[ie]).multiplyScalar(le.x),M.copy(w.binormals[ie]).multiplyScalar(le.y),S.copy(v[ie]).add(_).add(M),Xe(S.x,S.y,S.z)):Xe(le.x,le.y,f/h*ie)}for(let ie=m-1;ie>=0;ie--){let fe=ie/m,le=d*Math.cos(fe*Math.PI/2),Pe=p*Math.sin(fe*Math.PI/2)+b;for(let _e=0,rt=q.length;_e<rt;_e++){let ze=K(q[_e],j[_e],Pe);Xe(ze.x,ze.y,f+le)}for(let _e=0,rt=L.length;_e<rt;_e++){let ze=L[_e];ce=ne[_e];for(let _t=0,St=ze.length;_t<St;_t++){let Lt=K(ze[_t],ce[_t],Pe);y?Xe(Lt.x,Lt.y+v[h-1].y,v[h-1].x+le):Xe(Lt.x,Lt.y,f+le)}}}Ie(),qe();function Ie(){let ie=s.length/3;if(u){let fe=0,le=B*fe;for(let Pe=0;Pe<J;Pe++){let _e=nt[Pe];Jt(_e[2]+le,_e[1]+le,_e[0]+le)}fe=h+m*2,le=B*fe;for(let Pe=0;Pe<J;Pe++){let _e=nt[Pe];Jt(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let fe=0;fe<J;fe++){let le=nt[fe];Jt(le[2],le[1],le[0])}for(let fe=0;fe<J;fe++){let le=nt[fe];Jt(le[0]+B*h,le[1]+B*h,le[2]+B*h)}}n.addGroup(ie,s.length/3-ie,0)}function qe(){let ie=s.length/3,fe=0;we(q,fe),fe+=q.length;for(let le=0,Pe=L.length;le<Pe;le++){let _e=L[le];we(_e,fe),fe+=_e.length}n.addGroup(ie,s.length/3-ie,1)}function we(ie,fe){let le=ie.length;for(;--le>=0;){let Pe=le,_e=le-1;_e<0&&(_e=ie.length-1);for(let rt=0,ze=h+m*2;rt<ze;rt++){let _t=B*rt,St=B*(rt+1),Lt=fe+Pe+_t,U=fe+_e+_t,mn=fe+_e+St,yt=fe+Pe+St;je(Lt,U,mn,yt)}}}function Xe(ie,fe,le){l.push(ie),l.push(fe),l.push(le)}function Jt(ie,fe,le){gt(ie),gt(fe),gt(le);let Pe=s.length/3,_e=x.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);At(_e[0]),At(_e[1]),At(_e[2])}function je(ie,fe,le,Pe){gt(ie),gt(fe),gt(Pe),gt(fe),gt(le),gt(Pe);let _e=s.length/3,rt=x.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);At(rt[0]),At(rt[1]),At(rt[3]),At(rt[1]),At(rt[2]),At(rt[3])}function gt(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function At(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xc[s.type]().fromJSON(s)),new i(n,e.options)}},jb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-f),new ee(u,1-p),new ee(b,1-g)]:[new ee(o,1-l),new ee(h,1-f),new ee(d,1-p),new ee(m,1-g)]}};function Kb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ks=class i extends pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xr=class i extends Mt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new P,u=new ee,d=new P,p=new P,b=new P,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let x=0;x<=t;x++){let v=n+x*h*s,y=Math.sin(v),w=Math.cos(v);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*w,a.push(f.x,f.y,f.z),u.x=x/t,u.y=M/(e.length-1),o.push(u.x,u.y);let _=l[3*M+0]*y,S=l[3*M+1],C=l[3*M+0]*w;c.push(_,S,C)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,w=y,M=y+e.length,_=y+e.length+1,S=y+1;r.push(w,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let v=0;v<c;v++){let y=v*f-r;p.push(y,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),M=x+1+c*g;d.push(v,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ro=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new P,p=new ee;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let x=g+m,v=x,y=x+n+1,w=x+n+2,M=x+1;o.push(v,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bs=class i extends Mt{constructor(e=new si([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Ui.isClockWise(x)===!0&&(p[m]=x.reverse())}let b=Ui.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=b.length;m<g;m++){let x=b[m],v=x[0]+f,y=x[1]+f,w=x[2]+f;n.push(v,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Yb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Yb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var et=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let x=[],v=g/n,y=a+v*o,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=s+C*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(C+_,1-v),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let v=h[g][x+1],y=h[g][x],w=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&d.push(v,y,M),(g!==n-1||l<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fn=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,v=(s+1)*(b-1)+m,y=(s+1)*b+m;l.push(g,x,y),l.push(x,v,y)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _r=class i extends Mt{constructor(e=new So(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ee,h=new P,f=[],u=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function b(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),x(),g()}function m(v){h=e.getPointAt(v/t,h);let y=a.normals[v],w=a.binormals[v];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+S*w.x,l.y=C*y.y+S*w.y,l.z=C*y.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),_=(s+1)*v+y,S=(s+1)*(v-1)+y;p.push(w,M,S),p.push(M,_,S)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jp(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function Jp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ps={clone:Ar,merge:Un},Zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Jb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xa=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Co=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yc=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function ex(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bu:r=e,o=2*t-n;break;case zu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:a=e,l=2*n-t;break;case zu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,x=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*b+.5*p,y=d*m-d*b;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+x*a[c+w]+v*a[l+w]+y*a[f+w];return r}},Sc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},wc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=d*u+p*2,x=f[g],v=f[g+1],y=e*u+p*2,w=h[y],M=h[y+1],_=nx(n,t,x,w,s);r[p]=qm(_,b,v,M,m)}return r}};function qm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function tx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function nx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=qm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),io(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case Ql:t=this.InterpolantFactoryMethodSmooth;break;case Ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return Ql;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;io(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;io(this.settings)&&(Qp(this.settings.inTangents,e),Qp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ql,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let b=t[f+p];if(b!==t[u+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Qp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=cr;var rs=class extends Yn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=lr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var as=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};as.prototype.ValueTypeName="number";var Tc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},os=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Yn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=lr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};zs.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,n=[],s=Am){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(sx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qb(l);l=Zp(l,1,h),c=Zp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new as(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ix(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return Po;case"quaternion":return os;case"bool":case"boolean":return rs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ix(i.type);if(i.times===void 0){let n=[],s=[];ex(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),io(i.settings)&&(t.settings={inTangents:Ps(i.settings.inTangents,Float32Array),outTangents:Ps(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(em(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!em(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function em(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ac=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new Ac,Hi=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},qu=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ts[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,b=0,m=new ReadableStream({start(g){x();function x(){f.read().then(({done:v,value:y})=>{if(v)g.close();else{b+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let M=0,_=h.length;M<_;M++){let S=h[M];S.onProgress&&S.onProgress(w)}g.enqueue(y),x()}},v=>{g.error(v)})}}});return new Response(m)}else throw new qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Oi.add(`file:${e}`,c);let h=ts[e];delete ts[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=new WeakMap,Rc=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Qr.get(a);f===void 0&&(f=[],Qr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=aa("img");function l(){h(),t&&t(this);let f=Qr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Oi.remove(`image:${e}`);let u=Qr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Lo=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,a=new Rc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Do=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nu=new Ge,tm=new P,nm=new P,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jl=new P,Zl=new _n,Fi=new P,No=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jl,Zl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Zl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Jl,Zl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Zl,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new P,im=new ee,sm=new ee,xn=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,im,sm),t.subVectors(sm,im)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xu=class extends ya{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vr=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ju=class extends ya{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Gn=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ku=class extends ya{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fo=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fu=new WeakMap,Uo=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Fu.has(a)===!0?(s&&s(Fu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Fu.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=-90,ta=1,va=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new xn(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new xn(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new xn(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new xn(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new xn(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Oo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rx(){this._document.hidden===!1&&this.reset()}var vf="\\[\\]\\.:\\/",ax=new RegExp("["+vf+"]","g"),Mf="[^"+vf+"]",ox="[^"+vf.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",Mf),cx=/(WCOD+)?/.source.replace("WCOD",ox),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mf),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mf),fx=new RegExp("^"+lx+cx+hx+ux+"$"),dx=["material","materials","bones","map"],$l=["__proto__","constructor","prototype"],Yu=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(e){let t=fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if($l.includes(n)||$l.includes(t.objectIndex)||$l.includes(s)||$l.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Yu;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lS=new Float32Array(1);var Rf=class Rf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Rf.prototype.isMatrix2=!0;var Ju=Rf;function Sf(i,e,t,n){let s=px(n);switch(t){case of:return i*e;case kc:return i*e/s.components*s.byteLength;case Bc:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case lf:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case Hc:return i*e*4/s.components*s.byteLength;case Ko:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Gc:case Wc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case jc:case Yc:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kc:case $o:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fh:case dh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function px(i){switch(i){case Zn:case nf:return{byteLength:1,components:1};case Ea:case sf:case Sn:return{byteLength:2,components:1};case Uc:case Oc:return{byteLength:2,components:4};case Ai:case Fc:case Fn:return{byteLength:4,components:1};case rf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function p0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gx(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let b=u[d],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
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
}`,s_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l_=`#ifdef USE_ANISOTROPY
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,p_=`uniform sampler2D dfgLUT;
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
}`,m_=`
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T_=`#if defined( USE_POINTS_UV )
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
#endif`,A_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P_=`#if defined( USE_MORPHCOLORS )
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
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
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
#endif`,z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,By=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Gy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:bx,alphahash_pars_fragment:xx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:vx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:wx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Fx,color_fragment:Ux,color_pars_fragment:Ox,color_pars_vertex:kx,color_vertex:Bx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:qx,colorspace_fragment:Xx,colorspace_pars_fragment:jx,envmap_fragment:Kx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Jx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:l_,envmap_vertex:$x,fog_vertex:Qx,fog_pars_vertex:e_,fog_fragment:t_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:s_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:a_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:h_,lights_phong_fragment:u_,lights_phong_pars_fragment:f_,lights_physical_fragment:d_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:b_,lightprobes_pars_fragment:x_,logdepthbuf_fragment:__,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:M_,map_fragment:S_,map_pars_fragment:w_,map_particle_fragment:E_,map_particle_pars_fragment:T_,metalnessmap_fragment:A_,metalnessmap_pars_fragment:R_,morphinstance_vertex:C_,morphcolor_vertex:P_,morphnormal_vertex:I_,morphtarget_pars_vertex:L_,morphtarget_vertex:D_,normal_fragment_begin:N_,normal_fragment_maps:F_,normal_pars_fragment:U_,normal_pars_vertex:O_,normal_vertex:k_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:z_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:V_,opaque_fragment:W_,packing:q_,premultiplied_alpha_fragment:X_,project_vertex:j_,dithering_fragment:K_,dithering_pars_fragment:Y_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:Q_,shadowmap_vertex:ey,shadowmask_pars_fragment:ty,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:ay,specularmap_pars_fragment:oy,tonemapping_fragment:ly,tonemapping_pars_fragment:cy,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:fy,uv_pars_vertex:dy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:by,backgroundCube_vert:xy,backgroundCube_frag:_y,cube_vert:yy,cube_frag:vy,depth_vert:My,depth_frag:Sy,distance_vert:wy,distance_frag:Ey,equirect_vert:Ty,equirect_frag:Ay,linedashed_vert:Ry,linedashed_frag:Cy,meshbasic_vert:Py,meshbasic_frag:Iy,meshlambert_vert:Ly,meshlambert_frag:Dy,meshmatcap_vert:Ny,meshmatcap_frag:Fy,meshnormal_vert:Uy,meshnormal_frag:Oy,meshphong_vert:ky,meshphong_frag:By,meshphysical_vert:zy,meshphysical_frag:Hy,meshtoon_vert:Gy,meshtoon_frag:Vy,points_vert:Wy,points_frag:qy,shadow_vert:Xy,shadow_frag:jy,sprite_vert:Ky,sprite_frag:Yy},rl=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:us});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=vn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new va(1,10,null),this._boxMesh=new Ue(new lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fs||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Km(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Km(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sh(i,e,t){return new rl(i,{minFilter:Wi,generateMipmaps:e,type:Sn,colorSpace:zn,depthBuffer:t})}function Ca(i,e,t){return new $t({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:pn,blending:us,depthTest:!1,depthWrite:!1})}function jm(i){return Ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Km(i){return Ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jy=256,Ym=256,Zy=512,If=class{constructor(e){this._cubeMapGenerator=new Mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nl(6/r),16),Jy),o=Math.min(2*a,Ym),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sh(a,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$y());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fs||e.mapping===Hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nl(s),Ym),Zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $y(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ji={basic:{uniforms:Un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Un([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Un([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Un([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Un([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Un([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Un([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Un([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Un([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Un([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Un([Ae.lights,Ae.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ji.physical={uniforms:Un([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var yh={r:0,b:0,g:0},Qy=new Ge,m0=new tt;m0.set(-1,0,0,0,1,0,0,0,1);function ev(i,e,t,n,s,r){let a=new pe(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function b(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===fs||_===Hs||_===qo||_===Xo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new If(i)),_.renderTarget=p.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let M=!1,_=b(w);_===null?v(a,o):_&&_.isColor&&(v(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,M){let _=b(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ue(new lt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ar(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m0),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Dt,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ue(new Rn(2,2),new $t({name:"BackgroundMaterial",uniforms:Ar(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==Dt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,M){w.getRGB(yh,yf(i)),t.buffers.color.setClear(yh.r,yh.g,yh.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:x,dispose:y}}function tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,N,k,q){let K=!1,B=f(L,k,N,O);r!==B&&(r=B,c(r.object)),K=d(L,k,N,q),K&&p(L,k,N,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(L,O,N,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,O,N,k){let q=k.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let B=L.isInstancedMesh===!0?L.id:0,Q=K[B];Q===void 0&&(Q={},K[B]=Q);let j=Q[N.id];j===void 0&&(j={},Q[N.id]=j);let ne=j[q];return ne===void 0&&(ne=u(l()),j[q]=ne),ne}function u(L){let O=[],N=[],k=[];for(let q=0;q<t;q++)O[q]=0,N[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,O,N,k){let q=r.attributes,K=O.attributes,B=0,Q=N.getAttributes();for(let j in Q)if(Q[j].location>=0){let ce=q[j],Ce=K[j];if(Ce===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),ce===void 0||ce.attribute!==Ce||Ce&&ce.data!==Ce.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function p(L,O,N,k){let q={},K=O.attributes,B=0,Q=N.getAttributes();for(let j in Q)if(Q[j].location>=0){let ce=K[j];ce===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let Ce={};Ce.attribute=ce,ce&&ce.data&&(Ce.data=ce.data),q[j]=Ce,B++}r.attributes=q,r.attributesNum=B,r.index=k}function b(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let N=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;N[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),q[L]!==O&&(i.vertexAttribDivisor(L,O),q[L]=O)}function x(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,k=O.length;N<k;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function v(L,O,N,k,q,K,B){B===!0?i.vertexAttribIPointer(L,O,N,q,K):i.vertexAttribPointer(L,O,N,k,q,K)}function y(L,O,N,k){b();let q=k.attributes,K=N.getAttributes(),B=O.defaultAttributeValues;for(let Q in K){let j=K[Q];if(j.location>=0){let ne=q[Q];if(ne===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ne!==void 0){let ce=ne.normalized,Ce=ne.itemSize,nt=e.get(ne);if(nt===void 0)continue;let J=nt.buffer,Se=nt.type,Ie=nt.bytesPerElement,qe=Se===i.INT||Se===i.UNSIGNED_INT||ne.gpuType===Fc;if(ne.isInterleavedBufferAttribute){let we=ne.data,Xe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Jt=ne.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let je=0;je<j.locationSize;je++)g(j.location+je,we.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let je=0;je<j.locationSize;je++)m(j.location+je);i.bindBuffer(i.ARRAY_BUFFER,J);for(let je=0;je<j.locationSize;je++)v(j.location+je,Ce/j.locationSize,Se,ce,Xe*Ie,(Jt+Ce/j.locationSize*je)*Ie,qe)}else{if(ne.isInstancedBufferAttribute){for(let we=0;we<j.locationSize;we++)g(j.location+we,ne.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<j.locationSize;we++)m(j.location+we);i.bindBuffer(i.ARRAY_BUFFER,J);for(let we=0;we<j.locationSize;we++)v(j.location+we,Ce/j.locationSize,Se,ce,Ce*Ie,Ce/j.locationSize*we*Ie,qe)}}else if(B!==void 0){let ce=B[Q];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(j.location,ce);break;case 3:i.vertexAttrib3fv(j.location,ce);break;case 4:i.vertexAttrib4fv(j.location,ce);break;default:i.vertexAttrib1fv(j.location,ce)}}}}x()}function w(){C();for(let L in n){let O=n[L];for(let N in O){let k=O[N];for(let q in k){let K=k[q];for(let B in K)h(K[B].object),delete K[B];delete k[q]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let k=O[N];for(let q in k){let K=k[q];for(let B in K)h(K[B].object),delete K[B];delete k[q]}}delete n[L.id]}function _(L){for(let O in n){let N=n[O];for(let k in N){let q=N[k];if(q[L.id]===void 0)continue;let K=q[L.id];for(let B in K)h(K[B].object),delete K[B];delete q[L.id]}}}function S(L){for(let O in n){let N=n[O],k=L.isInstancedMesh===!0?L.id:0,q=N[k];if(q!==void 0){for(let K in q){let B=q[K];for(let Q in B)h(B[Q].object),delete B[Q];delete q[K]}delete N[k],Object.keys(N).length===0&&delete n[O]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function nv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==Fn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:M}}function sv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,v=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,v,d);for(let w=0;w!==v;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=d;v!==b;++v,y+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Jm=256,rv=3,av=20,g0=256,b0=16,ov=3,lv=new P,cv=new pe,Ra=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=lv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(cv));let m=new va(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jm,nl(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Hs?this._setSize(e.image.length===0?Jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-rv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ov)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(g0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hv(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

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
	`)}function uv(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function fv(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function dv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qo||d===Xo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new rl(p.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===qo||d===Xo,b=d===fs||d===Hs;if(p||b){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===qo?u.mapping=fs:d===Xo&&(u.mapping=Hs),u}function l(u){let d=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=b!==null?b.count:m.count-1,v=m.count>=65535?ua:ha,y=new v(Math.ceil(x/3)*6,1),w=y.array;if(b!==null){let _=b.array;g=b.version;for(let S=0,C=0;S<x;S+=3){let A=_[S+0],L=_[S+1],O=_[S+2];w[C++]=A,w[C++]=L,w[C++]=L,w[C++]=O,w[C++]=O,w[C++]=A}}else{g=m.version;for(let _=0,S=0;_<x;_+=3){let C=_+0,A=_+1,L=_+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=C}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function gv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),b===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*f),_=new ho(M,y,w,f);_.type=Fn,_.needsUpdate=!0;let S=v*4;for(let A=0;A<f;A++){let L=m[A],O=g[A],N=x[A],k=y*w*4*A;for(let q=0;q<L.count;q++){let K=q*S;d===!0&&(s.fromBufferAttribute(L,q),M[k+K+0]=s.x,M[k+K+1]=s.y,M[k+K+2]=s.z,M[k+K+3]=0),p===!0&&(s.fromBufferAttribute(O,q),M[k+K+4]=s.x,M[k+K+5]=s.y,M[k+K+6]=s.z,M[k+K+7]=0),b===!0&&(s.fromBufferAttribute(N,q),M[k+K+8]=s.x,M[k+K+9]=s.y,M[k+K+10]=s.z,M[k+K+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ee(y,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var yv={[Bo]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[Vo]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function vv(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mt;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,f),d=new cs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,x=null,v=[],y=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<v.length;S++){let C=v[S];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let _=a.width,S=a.height;v.length>0&&o===null&&(o=new un(_,S,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new un(_,S,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new is(_,S),r===!0&&(c.format=qi,c.type=Tr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<v.length;A++){let L=v[A];L.setSize&&L.setSize(_,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Vi&&v.length===0)return!1;if(x=_,_!==null){let S=_.width,C=_.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let C=a,A=o;for(let L=0;L<v.length;L++){let O=v[L];O.enabled!==!1&&(O.render(M,A,C,S),O.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,f.defines={},ut.getTransfer(p)===Dt&&(f.defines.SRGB_TRANSFER="");let L=yv[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var x0=new hn,_0=new is(1,1),y0=new xo(1),v0=new ho,M0=new hc,S0=new bo,Zm=[],$m=[],Qm=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Eh(i,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(wn(t,n))return;t0.set(n),i.uniformMatrix2fv(this.addr,!1,t0),En(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(wn(t,n))return;e0.set(n),i.uniformMatrix3fv(this.addr,!1,e0),En(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(wn(t,n))return;Qm.set(n),i.uniformMatrix4fv(this.addr,!1,Qm),En(t,n)}}function Cv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Th(i){return i.version===0&&(i.compareFunction=ff,i.needsUpdate=!0),i}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(_0):r=x0,t.setTexture2D(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||M0,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(y0):r=S0,t.setTextureCube(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||v0,s)}function Hv(i){switch(i){case 5126:return Mv;case 35664:return Sv;case 35665:return wv;case 35666:return Ev;case 35674:return Tv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Fv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Vv(i,e){let t=Pa(e,this.size,2);i.uniform2fv(this.addr,t)}function Wv(i,e){let t=Pa(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=Pa(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=Pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jv(i,e){let t=Pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=Pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function Zv(i,e){i.uniform3iv(this.addr,e)}function $v(i,e){i.uniform4iv(this.addr,e)}function Qv(i,e){i.uniform1uiv(this.addr,e)}function e1(i,e){i.uniform2uiv(this.addr,e)}function t1(i,e){i.uniform3uiv(this.addr,e)}function n1(i,e){i.uniform4uiv(this.addr,e)}function i1(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Th(_0):a=x0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function s1(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||M0,r[a])}function r1(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Th(y0):a=S0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function a1(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||v0,r[a])}function o1(i){switch(i){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Qv;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}var Lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}},Df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},Nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function n0(i,e){i.seq.push(e),i.map[e.id]=e}function l1(i,e,t){let n=i.name,s=n.length;for(Cf.lastIndex=0;;){let r=Cf.exec(n),a=Cf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){n0(t,c===void 0?new Lf(o,i,e):new Df(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Nf(o),n0(t,f)),t=f}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function i0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c1=37297,h1=0;function u1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var s0=new tt;function f1(i){ut._getMatrix(s0,ut.workingColorSpace,i);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function r0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u1(i.getShaderSource(e),o)}else return r}function d1(i,e){let t=f1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p1={[Bo]:"Linear",[zo]:"Reinhard",[Ho]:"Cineon",[Er]:"ACESFilmic",[Vo]:"AgX",[Wo]:"Neutral",[Go]:"Custom"};function m1(i,e){let t=p1[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vh=new P;function g1(){ut.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),e=vh.y.toFixed(4),t=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function x1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sl(i){return i!==""}function a0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function o0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(i){return i.replace(y1,v1)}function v1(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ff(t)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(M1,S1)}function S1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var w1={[Mr]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function E1(i){return w1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T1={[Hs]:"ENVMAP_MODE_REFRACTION"};function A1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R1={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[wm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function C1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R1[i.combine]||"ENVMAP_BLENDING_NONE"}function P1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=E1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A1(t),f=C1(t),u=b1(t),d=x1(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sl).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(b=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vi?m1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,d1("linearToOutputTexel",t.outputColorSpace),g1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),a=Ff(a),a=a0(a,t),a=o0(a,t),o=Ff(o),o=a0(o,t),o=o0(o,t),a=l0(a),o=l0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+b+a,v=g+m+o,y=i0(s,s.VERTEX_SHADER,x),w=i0(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",k=L.trim(),q=O.trim(),K=N.trim(),B=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let j=r0(s,y,"vertex"),ne=r0(s,w,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+j+`
`+ne)}else k!==""?Be("WebGLProgram: Program Info Log:",k):(q===""||K==="")&&(Q=!1);Q&&(A.diagnostics={runnable:B,programLog:k,vertexShader:{log:q,prefix:b},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Aa(s,p),S=_1(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,c1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var I1=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Of(e),t.set(e,n)),n}},Of=class{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}};function L1(i){return i===Gs||i===$o||i===Qo}function D1(i,e,t,n,s,r){let a=new uo,o=new Uf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,A,L,O){let N=A.fog,k=L.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||q,K),Q=u[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=ne!==void 0?ne.length:0,Ce=0;k.morphAttributes.position!==void 0&&(Ce=1),k.morphAttributes.normal!==void 0&&(Ce=2),k.morphAttributes.color!==void 0&&(Ce=3);let nt,J,Se,Ie;if(Q){let Te=ji[Q];nt=Te.vertexShader,J=Te.fragmentShader}else{nt=_.vertexShader,J=_.fragmentShader;let Te=o.getVertexShaderStage(_),pt=o.getFragmentShaderStage(_);o.update(_,Te,pt),Se=Te.id,Ie=pt.id}let qe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,Jt=L.isBatchedMesh===!0,je=!!_.map,gt=!!_.matcap,At=!!B,ie=At&&B.isPMREMTexture===!0,fe=!!_.aoMap,le=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,rt=!!_.displacementMap,ze=!!_.emissiveMap,_t=!!_.metalnessMap,St=!!_.roughnessMap,Lt=_.anisotropy>0,U=_.clearcoat>0,mn=_.diffuseRoughness>0,yt=_.dispersion>0,qt=_.retroreflectivity>0,he=_.iridescence>0,on=_.sheen>0,Ke=_.transmission>0,Qe=Lt&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,E=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,se=mn&&!!_.diffuseRoughnessMap,te=he&&!!_.iridescenceMap,ue=he&&!!_.iridescenceThicknessMap,ge=on&&!!_.sheenColorMap,Z=on&&!!_.sheenRoughnessMap,$=!!_.specularMap,de=!!_.specularColorMap,Le=!!_.specularIntensityMap,I=Ke&&!!_.transmissionMap,Y=Ke&&!!_.thicknessMap,re=!!_.gradientMap,oe=!!_.alphaMap,ve=_.alphaTest>0,Ee=!!_.alphaHash,Je=!!_.extensions,ae=Vi;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let ht=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ke={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:J,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:Jt,batchingColor:Jt&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:gt,envMap:At,envMapMode:At&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?ht.length-1:null,envMapSize:ie?ht[0].width:null,aoMap:fe,lightMap:le,bumpMap:Pe,normalMap:_e,displacementMap:rt,emissiveMap:ze,normalMapObjectSpace:_e&&_.normalMapType===Cm,normalMapTangentSpace:_e&&_.normalMapType===tl,packedNormalMap:_e&&_.normalMapType===tl&&L1(_.normalMap.format),metalnessMap:_t,roughnessMap:St,anisotropy:Lt,anisotropyMap:Qe,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:mn,diffuseRoughnessMap:se,dispersion:yt,retroreflection:qt,iridescence:he,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:on,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:$,specularColorMap:de,specularIntensityMap:Le,transmission:Ke,transmissionMap:I,thicknessMap:Y,gradientMap:re,opaque:_.transparent===!1&&_.blending===Sa&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Ee,combine:_.combine,mapUv:je&&d(_.map.channel),aoMapUv:fe&&d(_.aoMap.channel),lightMapUv:le&&d(_.lightMap.channel),bumpMapUv:Pe&&d(_.bumpMap.channel),normalMapUv:_e&&d(_.normalMap.channel),displacementMapUv:rt&&d(_.displacementMap.channel),emissiveMapUv:ze&&d(_.emissiveMap.channel),metalnessMapUv:_t&&d(_.metalnessMap.channel),roughnessMapUv:St&&d(_.roughnessMap.channel),anisotropyMapUv:Qe&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:de&&d(_.specularColorMap.channel),specularIntensityMapUv:Le&&d(_.specularIntensityMap.channel),transmissionMapUv:I&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:oe&&d(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||Lt),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(je||oe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===Dt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===Dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||Jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function b(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=u[_.type],C;if(S){let A=ji[S];C=ps.clone(A.uniforms)}else C=_.uniforms;return C}function v(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new P1(i,S,_,s),c.push(C),h.set(S,C)),C}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function N1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function h0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function u0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,b,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=a(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,d,p,b,m,g,x){x.reversedDepth===!0&&(m=-m);let v=o(u,d,p,b,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(u,d,p,b,m,g){let x=o(u,d,p,b,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||F1),n.length>1&&n.sort(d||h0),s.length>1&&s.sort(d||h0)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function U1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new u0,i.set(n,[a])):s>=r.length?(a=new u0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new pe};break;case"SpotLight":t={position:new P,direction:new P,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B1=0;function z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H1(i){let e=new O1,t=k1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ge,a=new Ge;function o(c){let h=0,f=0,u=0,d=0,p=0,b=0,m=0,g=0,x=0,v=0,y=0,w=0,M=0,_=0,S=0,C=0;c.sort(z1);for(let L=0,O=c.length;L<O;L++){let N=c[L],k=N.color,q=N.intensity,K=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Gs?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*q,f+=k.g*q,u+=k.b*q;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,ne=t.get(N);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=B;let ce=j.getViewportCount();for(let Ce=0;Ce<ce;Ce++)n.sunShadowMatrix[b+Ce]=j.getMatrix(Ce),n.sunShadowCascade[b+Ce]=j._cascadeData[Ce];b+=ce,p++}n.sun[d]=Q,d++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,ne=t.get(N);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(k).multiplyScalar(q),Q.distance=K,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[x]=Q;let j=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,j.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,N.castShadow){let ne=t.get(N);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=B,_++}x++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(k).multiplyScalar(q),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=Q,v++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let j=N.shadow,ne=t.get(N);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(q),Q.groundColor.copy(N.groundColor).multiplyScalar(q),n.hemi[y]=Q,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=S,n.version=B1++)}function l(c,h){let f=0,u=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function f0(i){let e=new H1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new f0(i),e.set(s,[o])):r>=a.length?(o=new f0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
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
}`,q1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],X1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],d0=new Ge,il=new P,Pf=new P;function j1(i,e,t){let n=new Ns,s=new ee,r=new ee,a=new It,o=new yc,l=new vc,c={},h=t.maxTextureSize,f={[Jn]:pn,[pn]:Jn,[sn]:sn},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:V1,fragmentShader:W1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===om&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=M.length;k<q;k++){let K=M[k],B=K.shadow;if(B===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ma){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new un(s.x,s.y,{format:Gs,type:Sn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),B.map.texture.name=K.name+".shadowMap",B.map.depthTexture=new is(s.x,s.y,Fn),B.map.depthTexture.name=K.name+".shadowMapDepth",B.map.depthTexture.format=ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt}else K.isPointLight?(B.map=new rl(s.x),B.map.depthTexture=new xo(s.x,Ai)):(B.map=new un(s.x,s.y),B.map.depthTexture=new is(s.x,s.y,Ai)),B.map.depthTexture.name=K.name+".shadowMap",B.map.depthTexture.format=ki,this.type===Mr?(B.map.depthTexture.compareFunction=j?uf:hf,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ne=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();K.isPointLight!==!0&&B.updateMatrices(K,S);let ce=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Ce=0;Ce<ne;Ce++){let nt=B.getCamera(Ce);if(K.isPointLight){let J=B.camera,Se=B.matrix,Ie=K.distance||J.far;Ie!==J.far&&(J.far=Ie,J.updateProjectionMatrix()),il.setFromMatrixPosition(K.matrixWorld),J.position.copy(il),Pf.copy(J.position),Pf.add(q1[Ce]),J.up.copy(X1[Ce]),J.lookAt(Pf),J.updateMatrixWorld(),Se.makeTranslation(-il.x,-il.y,-il.z),d0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(d0,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(B.map),i.clear());let J=B.getViewport(Ce);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=B.getFrustum(Ce),y(_,S,nt,K,ce,this.type)}B.isPointLightShadow!==!0&&this.type===Ma&&x(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,L)};function x(M,_){let S=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new un(s.x,s.y,{format:Gs,type:Sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,d,b,null)}function v(M,_,S,C){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,N=_.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let q=k[N];q===void 0&&(q=A.clone(),k[N]=q,_.addEventListener("dispose",w)),A=q}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Ma?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function y(M,_,S,C,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ma)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),q=M.material;if(Array.isArray(q)){let K=k.groups;for(let B=0,Q=K.length;B<Q;B++){let j=K[B],ne=q[j.materialIndex];if(ne&&ne.visible){let ce=v(M,ne,C,L);M.onBeforeShadow(i,M,_,S,k,ce,j),i.renderBufferDirect(S,null,k,ce,M,j),M.onAfterShadow(i,M,_,S,k,ce,j)}}}else if(q.visible){let K=v(M,q,C,L);M.onBeforeShadow(i,M,_,S,k,K,null),i.renderBufferDirect(S,null,k,K,M,null),M.onAfterShadow(i,M,_,S,k,K,null)}}let N=M.children;for(let k=0,q=N.length;k<q;k++)y(N[k],_,S,C,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function K1(i,e){function t(){let I=!1,Y=new It,re=null,oe=new It(0,0,0,0);return{setMask:function(ve){re!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),re=ve)},setLocked:function(ve){I=ve},setClear:function(ve,Ee,Je,ae,ht){ht===!0&&(ve*=ae,Ee*=ae,Je*=ae),Y.set(ve,Ee,Je,ae),oe.equals(Y)===!1&&(i.clearColor(ve,Ee,Je,ae),oe.copy(Y))},reset:function(){I=!1,re=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,re=null,oe=null,ve=null;return{setReversed:function(Ee){if(Y!==Ee){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Y=Ee;let ae=ve;ve=null,this.setClear(ae)}},getReversed:function(){return Y},setTest:function(Ee){Ee?we(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!I&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(Y&&(Ee=Bm[Ee]),oe!==Ee){switch(Ee){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){ve!==Ee&&(ve=Ee,Y&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){I=!1,re=null,oe=null,ve=null,Y=!1}}}function s(){let I=!1,Y=null,re=null,oe=null,ve=null,Ee=null,Je=null,ae=null,ht=null;return{setTest:function(ke){I||(ke?we(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(ke){Y!==ke&&!I&&(i.stencilMask(ke),Y=ke)},setFunc:function(ke,Te,pt){(re!==ke||oe!==Te||ve!==pt)&&(i.stencilFunc(ke,Te,pt),re=ke,oe=Te,ve=pt)},setOp:function(ke,Te,pt){(Ee!==ke||Je!==Te||ae!==pt)&&(i.stencilOp(ke,Te,pt),Ee=ke,Je=Te,ae=pt)},setLocked:function(ke){I=ke},setClear:function(ke){ht!==ke&&(i.clearStencil(ke),ht=ke)},reset:function(){I=!1,Y=null,re=null,oe=null,ve=null,Ee=null,Je=null,ae=null,ht=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],b=null,m=!1,g=null,x=null,v=null,y=null,w=null,M=null,_=null,S=new pe(0,0,0),C=0,A=!1,L=null,O=null,N=null,k=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=Q>=2);let ne=null,ce={},Ce=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),J=new It().fromArray(Ce),Se=new It().fromArray(nt);function Ie(I,Y,re,oe){let ve=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(I,Ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<re;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Y+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ee}let qe={};qe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(ia),_e(!1),rt(Zu),we(i.CULL_FACE),le(us);function we(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Jt(I,Y){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(i.bindFramebuffer(I,Y),u[I]=Y,!0)}function je(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function gt(I,Y){let re=p,oe=!1;if(I){re=d.get(Y),re===void 0&&(re=[],d.set(Y,re));let ve=I.textures;if(re.length!==ve.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Je=ve.length;Ee<Je;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=ve.length,oe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,oe=!0);oe&&i.drawBuffers(re)}function At(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let ie={[wr]:i.FUNC_ADD,[lm]:i.FUNC_SUBTRACT,[cm]:i.FUNC_REVERSE_SUBTRACT};ie[hm]=i.MIN,ie[um]=i.MAX;let fe={[fm]:i.ZERO,[Lc]:i.ONE,[dm]:i.SRC_COLOR,[ef]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[bm]:i.DST_COLOR,[mm]:i.DST_ALPHA,[pm]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[xm]:i.ONE_MINUS_DST_COLOR,[gm]:i.ONE_MINUS_DST_ALPHA,[ym]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[Mm]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function le(I,Y,re,oe,ve,Ee,Je,ae,ht,ke){if(I===us){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(we(i.BLEND),m=!0),I!==Ic){if(I!==g||ke!==A){if((x!==wr||w!==wr)&&(i.blendEquation(i.FUNC_ADD),x=wr,w=wr),ke)switch(I){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $u:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}v=null,y=null,M=null,_=null,S.set(0,0,0),C=0,g=I,A=ke}return}ve=ve||Y,Ee=Ee||re,Je=Je||oe,(Y!==x||ve!==w)&&(i.blendEquationSeparate(ie[Y],ie[ve]),x=Y,w=ve),(re!==v||oe!==y||Ee!==M||Je!==_)&&(i.blendFuncSeparate(fe[re],fe[oe],fe[Ee],fe[Je]),v=re,y=oe,M=Ee,_=Je),(ae.equals(S)===!1||ht!==C)&&(i.blendColor(ae.r,ae.g,ae.b,ht),S.copy(ae),C=ht),g=I,A=!1}function Pe(I,Y){I.side===sn?Xe(i.CULL_FACE):we(i.CULL_FACE);let re=I.side===pn;Y&&(re=!re),_e(re),I.blending===Sa&&I.transparent===!1?le(us):le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_t(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function rt(I){I!==rm?(we(i.CULL_FACE),I!==O&&(I===Zu?i.cullFace(i.BACK):I===am?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),O=I}function ze(I){I!==N&&(B&&i.lineWidth(I),N=I)}function _t(I,Y,re){I?(we(i.POLYGON_OFFSET_FILL),(k!==Y||q!==re)&&(k=Y,q=re,a.getReversed()&&(Y=-Y,re=-re),i.polygonOffset(Y,re))):Xe(i.POLYGON_OFFSET_FILL)}function St(I){I?we(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Lt(I){I===void 0&&(I=i.TEXTURE0+K-1),ne!==I&&(i.activeTexture(I),ne=I)}function U(I,Y,re){re===void 0&&(ne===null?re=i.TEXTURE0+K-1:re=ne);let oe=ce[re];oe===void 0&&(oe={type:void 0,texture:void 0},ce[re]=oe),(oe.type!==I||oe.texture!==Y)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(I,Y||qe[I]),oe.type=I,oe.texture=Y)}function mn(){let I=ce[ne];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function on(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function se(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function te(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ue(I,Y){f[I]!==Y&&(i.pixelStorei(I,Y),f[I]=Y)}function ge(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){Se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Se.copy(I))}function $(I,Y){let re=c.get(Y);re===void 0&&(re=new WeakMap,c.set(Y,re));let oe=re.get(I);oe===void 0&&(oe=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,oe,oe),re.set(I,oe))}function de(I,Y,re){let ve=c.get(Y).get(I);l[ve]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,re),l[ve]=re)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,ce={},u={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,x=null,v=null,y=null,w=null,M=null,_=null,S=new pe(0,0,0),C=0,A=!1,L=null,O=null,N=null,k=null,q=null,J.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Xe,bindFramebuffer:Jt,getBoundFramebuffer:je,drawBuffers:gt,useProgram:At,setBlending:le,setMaterial:Pe,setFlipSided:_e,setCullFace:rt,setLineWidth:ze,setPolygonOffset:_t,setScissorTest:St,activeTexture:Lt,bindTexture:U,unbindTexture:mn,compressedTexImage2D:yt,compressedTexImage3D:qt,texImage2D:z,texImage3D:se,pixelStorei:ue,getParameter:te,updateUBOMapping:$,uniformBlockBinding:de,texStorage2D:R,texStorage3D:E,texSubImage2D:he,texSubImage3D:on,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Qe,scissor:ge,viewport:Z,reset:Le}}function Y1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):aa("canvas")}function x(R,E,z){let se=1,te=Qe(R);if((te.width>z||te.height>z)&&(se=z/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(se*te.width),ge=Math.floor(se*te.height);u===void 0&&(u=g(ue,ge));let Z=E?g(ue,ge):u;return Z.width=ue,Z.height=ge,Z.getContext("2d").drawImage(R,0,0,ue,ge),Be("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+ge+")."),Z}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function v(R){return R.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,E,z,se,te,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),z===i.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),E===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),z===i.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),z===i.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let $=ue?lo:ut.getTransfer(te);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=$===Dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),z===i.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,E){let z;return R?E===null||E===Ai||E===Tr?z=i.DEPTH24_STENCIL8:E===Fn?z=i.DEPTH32F_STENCIL8:E===Ea&&(z=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===Tr?z=i.DEPTH_COMPONENT24:E===Fn?z=i.DEPTH_COMPONENT32F:E===Ea&&(z=i.DEPTH_COMPONENT16),z}function S(R,E){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),b.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function L(R){N(R.target)}function O(R){k(R.target)}function N(R){R.removeEventListener("dispose",L),A(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function k(R){R.removeEventListener("dispose",O),A(R),Q(R)}function q(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):N(E))}p.clear(),f.clear()}function K(R){let E=n.get(R);if(E.__webglInit===void 0)return;let z=R.source,se=d.get(z);if(se){let te=se[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(R),Object.keys(se).length===0&&d.delete(z)}n.remove(R)}function B(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let z=R.source,se=d.get(z);delete se[E.__cacheKey],a.memory.textures--}function Q(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&N(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ue=0;ue<E.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=R.textures;for(let te=0,ue=se.length;te<ue;te++){let ge=n.get(se[te]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(R)}let j=0;function ne(){j=0}function ce(){return j}function Ce(R){j=R}function nt(){let R=j;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function J(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Se(R,E){let z=n.get(R);if(R.isVideoTexture&&on(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let se=R.image;if(se===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{le(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function Ie(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){le(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function qe(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){le(z,R,E);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function we(R,E){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Pe(z,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let Xe={[fi]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},Jt={[Yt]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Nc]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},je={[Im]:i.NEVER,[ff]:i.ALWAYS,[Lm]:i.LESS,[hf]:i.LEQUAL,[Dm]:i.EQUAL,[uf]:i.GEQUAL,[Nm]:i.GREATER,[Fm]:i.NOTEQUAL};function gt(R,E){let z=E.magFilter,se=E.minFilter;if(E.type===Fn&&E.format!==ki&&E.format!==qi&&e.has("OES_texture_float_linear")===!1&&((z!==Yt||se!==Yt&&se!==wa)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Yt,se=se!==Yt&&se!==vn&&E.mipmaps.length>0?wa:Yt),i.texParameteri(R,i.TEXTURE_WRAP_S,Xe[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xe[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xe[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Jt[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Jt[se]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,je[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==jo&&E.minFilter!==Wi||E.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function At(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));let se=E.source,te=d.get(se);te===void 0&&(te={},d.set(se,te));let ue=J(E);if(ue!==R.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[ue].usedTimes++;let ge=te[R.__cacheKey];ge!==void 0&&(te[R.__cacheKey].usedTimes--,ge.usedTimes===0&&B(E)),R.__cacheKey=ue,R.__webglTexture=te[ue].texture}return z}function ie(R,E,z){return Math.floor(Math.floor(R/z)/E)}function fe(R,E,z,se){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,se,E.data);else{ue.sort((Le,I)=>Le.start-I.start);let ge=0;for(let Le=1;Le<ue.length;Le++){let I=ue[ge],Y=ue[Le],re=I.start+I.count,oe=ie(Y.start,E.width,4),ve=ie(I.start,E.width,4);Y.start<=re+1&&oe===ve&&ie(Y.start+Y.count-1,E.width,4)===oe?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ge,ue[ge]=Y)}ue.length=ge+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Le=0,I=ue.length;Le<I;Le++){let Y=ue[Le],re=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ve=re%E.width,Ee=Math.floor(re/E.width),Je=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ee,Je,ae,z,se,E.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function le(R,E,z){let se=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=i.TEXTURE_3D);let te=At(R,E),ue=E.source;t.bindTexture(se,R.__webglTexture,i.TEXTURE0+z);let ge=n.get(ue);if(ue.version!==ge.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),ht=E.colorSpace===ds?null:ut.getPrimaries(E.colorSpace),ke=E.colorSpace===ds||ae===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=x(E.image,!1,s.maxTextureSize);$=Ke(E,$);let de=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),I=M(E.internalFormat,de,Le,E.normalized,E.colorSpace,E.isVideoTexture);gt(se,E);let Y,re=E.mipmaps,oe=E.isVideoTexture!==!0,ve=ge.__version===void 0||te===!0,Ee=ue.dataReady,Je=S(E,$);if(E.isDepthTexture)I=_(E.format===qi,E.type),ve&&(oe?t.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,de,Le,null));else if(E.isDataTexture)if(re.length>0){oe&&ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,re[0].width,re[0].height);for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,de,Le,Y.data):t.texImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,de,Le,Y.data);E.generateMipmaps=!1}else oe?(ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,$.width,$.height),Ee&&fe(E,$,de,Le)):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,de,Le,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,re[0].width,re[0].height,$.depth);for(let ae=0,ht=re.length;ae<ht;ae++)if(Y=re[ae],E.format!==mi)if(de!==null)if(oe){if(Ee)if(E.layerUpdates.size>0){let ke=Sf(Y.width,Y.height,E.format,E.type);for(let Te of E.layerUpdates){let pt=Y.data.subarray(Te*ke/Y.data.BYTES_PER_ELEMENT,(Te+1)*ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Te,Y.width,Y.height,1,de,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,$.depth,de,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,$.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,$.depth,de,Le,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,I,Y.width,Y.height,$.depth,0,de,Le,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&ve&&t.texStorage2D(i.TEXTURE_2D,Je,I,re[0].width,re[0].height);for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],E.format!==mi?de!==null?oe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,de,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,de,Le,Y.data):t.texImage2D(i.TEXTURE_2D,ae,I,Y.width,Y.height,0,de,Le,Y.data)}else if(E.isDataArrayTexture)if(oe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,$.width,$.height,$.depth),Ee)if(E.layerUpdates.size>0){let ae=Sf($.width,$.height,E.format,E.type);for(let ht of E.layerUpdates){let ke=$.data.subarray(ht*ae/$.data.BYTES_PER_ELEMENT,(ht+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,$.width,$.height,1,de,Le,ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,Le,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,de,Le,$.data);else if(E.isData3DTexture)oe?(ve&&t.texStorage3D(i.TEXTURE_3D,Je,I,$.width,$.height,$.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,Le,$.data)):t.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,de,Le,$.data);else if(E.isFramebufferTexture){if(ve)if(oe)t.texStorage2D(i.TEXTURE_2D,Je,I,$.width,$.height);else{let ae=$.width,ht=$.height;for(let ke=0;ke<Je;ke++)t.texImage2D(i.TEXTURE_2D,ke,I,ae,ht,0,de,Le,null),ae>>=1,ht>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ae){ae.appendChild($),f.add(E),ae.onpaint=pt=>{let gn=pt.changedElements;for(let vi of f)gn.includes(vi.image)&&(vi.needsUpdate=!0)},ae.requestPaint();return}let ht;try{ht=ae.getElementImageDefaultSize($)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ae.requestPaint();return}let ke=Math.ceil(ht.width),Te=Math.ceil(ht.height);if(ke===0||Te===0)return;(ve||R.__width!==ke||R.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ke,R.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ke,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&ve){let ae=Qe(re[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,ae.width,ae.height)}for(let ae=0,ht=re.length;ae<ht;ae++)Y=re[ae],oe?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,Le,Y):t.texImage2D(i.TEXTURE_2D,ae,I,de,Le,Y);E.generateMipmaps=!1}else if(oe){if(ve){let ae=Qe($);t.texStorage2D(i.TEXTURE_2D,Je,I,ae.width,ae.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Le,$)}else t.texImage2D(i.TEXTURE_2D,0,I,de,Le,$);v(E)&&E.mipmapsAutoUpdate===!0&&y(se),ge.__version=ue.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Pe(R,E,z){if(E.image.length!==6)return;let se=At(R,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ue=n.get(te);if(te.version!==ue.__version||se===!0){t.activeTexture(i.TEXTURE0+z);let ge=ut.getPrimaries(ut.workingColorSpace),Z=E.colorSpace===ds?null:ut.getPrimaries(E.colorSpace),$=E.colorSpace===ds||ge===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let de=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!de&&!Le?I[Te]=x(E.image[Te],!0,s.maxCubemapSize):I[Te]=Le?E.image[Te].image:E.image[Te],I[Te]=Ke(E,I[Te]);let Y=I[0],re=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ve=M(E.internalFormat,re,oe,E.normalized,E.colorSpace),Ee=E.isVideoTexture!==!0,Je=ue.__version===void 0||se===!0,ae=te.dataReady,ht=S(E,Y);gt(i.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(ve=_(E.format===qi,E.type),Je)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,Y.width,Y.height,0,re,oe,null)}else if(de){Ee&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ve,Y.width,Y.height);for(let Te=0;Te<6;Te++){ke=I[Te].mipmaps;for(let pt=0;pt<ke.length;pt++){let gn=ke[pt];E.format!==mi?re!==null?Ee?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,0,0,gn.width,gn.height,re,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,ve,gn.width,gn.height,0,gn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,0,0,gn.width,gn.height,re,oe,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,ve,gn.width,gn.height,0,re,oe,gn.data)}}}else{if(ke=E.mipmaps,Ee&&Je){ke.length>0&&ht++;let Te=Qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Le){Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,re,oe,I[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,I[Te].width,I[Te].height,0,re,oe,I[Te].data);for(let pt=0;pt<ke.length;pt++){let vi=ke[pt].image[Te].image;Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,0,0,vi.width,vi.height,re,oe,vi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,ve,vi.width,vi.height,0,re,oe,vi.data)}}else{Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,oe,I[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,re,oe,I[Te]);for(let pt=0;pt<ke.length;pt++){let gn=ke[pt];Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,0,0,re,oe,gn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,ve,re,oe,gn.image[Te])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function _e(R,E,z,se,te,ue){let ge=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),$=M(z.internalFormat,ge,Z,z.normalized,z.colorSpace),de=n.get(E),Le=n.get(z);if(Le.__renderTarget=E,!de.__hasExternalTextures){let I=Math.max(1,E.width>>ue),Y=Math.max(1,E.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,$,I,Y,E.depth,0,ge,Z,null):t.texImage2D(te,ue,$,I,Y,0,ge,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,te,Le.__webglTexture,0,qt(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,te,Le.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let se=E.depthTexture,te=se&&se.isDepthTexture?se.type:null,ue=_(E.stencilBuffer,te),ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(E),ue,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,R)}else{let se=E.textures;for(let te=0;te<se.length;te++){let ue=se[te],ge=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),$=M(ue.internalFormat,ge,Z,ue.normalized,ue.colorSpace);he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(E),$,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,E,z){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let ue=se?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),se?we(E.depthTexture,0):Se(E.depthTexture,0);let ge=te.__webglTexture,Z=qt(E),$=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,de=E.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ki)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,ge,0);else if(E.depthTexture.format===qi)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(R){let E=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=se}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)ze(E.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],R,0):ze(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=i.createRenderbuffer(),rt(E.__webglDepthbuffer[se],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),rt(E.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,E,z){let se=n.get(R);E!==void 0&&_e(se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&_t(R)}function Lt(R){let E=R.texture,z=n.get(R),se=n.get(E);R.addEventListener("dispose",O),C(R);let te=R.textures,ue=R.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=E.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let $=0;$<E.mipmaps.length;$++)z.__webglFramebuffer[Z][$]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let Z=0,$=te.length;Z<$;Z++){let de=n.get(te[Z]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&he(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let $=te[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let de=r.convert($.format,$.colorSpace),Le=r.convert($.type),I=M($.internalFormat,de,Le,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=qt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),gt(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)_e(z.__webglFramebuffer[Z][$],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else _e(z.__webglFramebuffer[Z],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,$=te.length;Z<$;Z++){let de=te[Z],Le=n.get(de),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Le.__webglTexture),gt(I,de),_e(z.__webglFramebuffer,R,de,i.COLOR_ATTACHMENT0+Z,I,0),v(de)&&y(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),gt(Z,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)_e(z.__webglFramebuffer[$],R,E,i.COLOR_ATTACHMENT0,Z,$);else _e(z.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Z,0);v(E)?y(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&_t(R)}function U(R){let E=R.textures;for(let z=0,se=E.length;z<se;z++){let te=E[z];if(v(te)&&te.mipmapsAutoUpdate===!0){let ue=w(R),ge=n.get(te).__webglTexture;t.bindTexture(ue,ge),y(ue),t.unbindTexture()}}}let mn=[];function yt(R){if(R.samples>0){if(he(R)===!1){let E=R.textures,z=R.width,se=R.height,te=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(R),Z=E.length>1;if(Z)for(let de=0;de<E.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<E.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Le=n.get(E[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,z,se,0,0,z,se,te,i.NEAREST),l===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&mn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<E.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Le=n.get(E[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function qt(R){return Math.min(s.maxSamples,R.samples)}function he(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function on(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ke(R,E){let z=R.colorSpace,se=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==zn&&z!==ds&&(ut.getTransfer(z)===Dt?(se!==mi||te!==Zn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",z)),E}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=Ie,this.setTexture3D=qe,this.setTextureCube=we,this.rebindTextures=St,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=he,this.dispose=q}function J1(i,e){function t(n,s=ds){let r,a=ut.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===Ea)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===lf)return i.RGB;if(n===mi)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Ko||n===Yo||n===Jo||n===Zo)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Vc||n===Wc||n===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===jc||n===Kc||n===Yc||n===Jc||n===$o||n===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===jc)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fh||n===dh||n===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fh)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===gh||n===Qo||n===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:Z1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new kf,g={},x=t.getContextAttributes(),v=null,y=null,w=[],M=[],_=new ee,S=null,C=null,A=new xn;A.viewport=new It;let L=new xn;L.viewport=new It;let O=[A,L],N=new Cc,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Se=w[J];return Se===void 0&&(Se=new ca,w[J]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(J){let Se=w[J];return Se===void 0&&(Se=new ca,w[J]=Se),Se.getGripSpace()},this.getHand=function(J){let Se=w[J];return Se===void 0&&(Se=new ca,w[J]=Se),Se.getHandSpace()};function K(J){let Se=M.indexOf(J.inputSource);if(Se===-1)return;let Ie=w[Se];Ie!==void 0&&(Ie.update(J.inputSource,J.frame,c||a),Ie.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<w.length;J++){let Se=M[J];Se!==null&&(M[J]=null,w[J].disconnect(Se))}k=null,q=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,qe=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=x.stencil?qi:ki,qe=x.stencil?Tr:Ai);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new un(u.textureWidth,u.textureHeight,{format:mi,type:Zn,depthTexture:new is(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new un(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let Se=0;Se<J.removed.length;Se++){let Ie=J.removed[Se],qe=M.indexOf(Ie);qe>=0&&(M[qe]=null,w[qe].disconnect(Ie))}for(let Se=0;Se<J.added.length;Se++){let Ie=J.added[Se],qe=M.indexOf(Ie);if(qe===-1){for(let Xe=0;Xe<w.length;Xe++)if(Xe>=M.length){M.push(Ie),qe=Xe;break}else if(M[Xe]===null){M[Xe]=Ie,qe=Xe;break}if(qe===-1)break}let we=w[qe];we&&we.connect(Ie)}}function j(J,Se){Se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Se=J.near,Ie=J.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),N.near=L.near=A.near=Se,N.far=L.far=A.far=Ie,(k!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,q=N.far),N.layers.mask=J.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let qe=J.parent,we=N.cameras;j(N,qe);for(let Xe=0;Xe<we.length;Xe++)j(we[Xe],qe);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,N,qe)};function ne(J,Se,Ie){Ie===null?J.matrix.copy(Se.matrixWorld):(J.matrix.copy(Ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(Se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Se.projectionMatrix),J.projectionMatrixInverse.copy(Se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return g[J]};let ce=null;function Ce(J,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let qe=!1;Ie.length!==N.cameras.length&&(N.cameras.length=0,qe=!0);for(let je=0;je<Ie.length;je++){let gt=Ie[je],At=null;if(d!==null)At=d.getViewport(gt);else{let fe=f.getViewSubImage(u,gt);At=fe.viewport,je===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let ie=O[je];ie===void 0&&(ie=new xn,ie.layers.enable(je),ie.viewport=new It,O[je]=ie),ie.matrix.fromArray(gt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(gt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(At.x,At.y,At.width,At.height),je===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),qe===!0&&N.cameras.push(ie)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let je=f.getDepthInformation(Ie[0]);je&&je.isValid&&je.texture&&m.init(je,s.renderState)}if(we&&we.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let je=0;je<Ie.length;je++){let gt=Ie[je].camera;if(gt){let At=g[gt];At||(At=new _o,g[gt]=At);let ie=f.getCameraImage(gt);At.sourceTexture=ie}}}}for(let Ie=0;Ie<w.length;Ie++){let qe=M[Ie],we=w[Ie];qe!==null&&we!==void 0&&we.update(qe,Se,c||a)}ce&&ce(J,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}let nt=new p0;nt.setAnimationLoop(Ce),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},Q1=new Ge,w0=new tt;w0.set(-1,0,0,0,1,0,0,0,1);function eM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(w0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tM(i,e,t,n){let s={},r={};function a(x,v){let y=v.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,v){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let v=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,_=y.length;M<_;M++){let S=y[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],M,C,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,v,y,w){if(u(x,v,y,w)===!0){let M=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let A=_[C],L=b(A,!0);f(A,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function f(x,v,y){typeof x=="number"||typeof x=="boolean"?v[y]=x:x.isMatrix3?(v[y]=x.elements[0],v[y+1]=x.elements[1],v[y+2]=x.elements[2],v[y+3]=0,v[y+4]=x.elements[3],v[y+5]=x.elements[4],v[y+6]=x.elements[5],v[y+7]=0,v[y+8]=x.elements[6],v[y+9]=x.elements[7],v[y+10]=x.elements[8],v[y+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-y),y):x.toArray(v,y)}function u(x,v,y,w){let M=x.value,_=v+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let S=w[_],C=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(C=!0);return C}return d(M,w,_)}function d(x,v,y){if(v[y]===void 0)return typeof x=="number"||typeof x=="boolean"?v[y]=x:ArrayBuffer.isView(x)?v[y]=x.slice():v[y]=x.clone(),!0;{let w=v[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return v[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let v=x.uniforms,y=0,w=16;for(let _=0,S=v.length;_<S;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let A=0,L=C.length;A<L;A++){let O=C[A],N=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(v[_])||Array.isArray(O.value),q=y;for(let B=0,Q=N.length;B<Q;B++){let j=N[B],ne=b(j,k),ce=y%w,Ce=ce%ne.boundary,nt=ce+Ce;y+=Ce,nt!==0&&w-nt<ne.storage&&(y+=w-nt),B===0&&(q=y),y+=ne.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((y-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let M=y%w;return M>0&&(y+=w-M),x.__size=y,x.__cache={},this}function b(x,v){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let v=x.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function iM(){return Xi===null&&(Xi=new pa(nM,16,16,Gs,Sn),Xi.name="DFG_LUT",Xi.minFilter=vn,Xi.magFilter=vn,Xi.wrapS=ci,Xi.wrapT=ci,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var wh=class{constructor(e={}){let{canvas:t=Um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,m=new Set([Hc,zc,Bc]),g=new Set([Zn,Ai,Ea,Tr,Uc,Oc]),x=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,N=null,k=null,q=null;this._outputColorSpace=Ot;let K=0,B=0,Q=null,j=-1,ne=null,ce=new It,Ce=new It,nt=null,J=new pe(0),Se=0,Ie=t.width,qe=t.height,we=1,Xe=null,Jt=null,je=new It(0,0,Ie,qe),gt=new It(0,0,Ie,qe),At=!1,ie=new Ns,fe=new uc,le=!1,Pe=!1,_e=new Ge,rt=new P,ze=new It,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Lt(){return Q===null?we:1}let U=n;function mn(T,F){return t.getContext(T,F)}let yt,qt,he,on,Ke,Qe,R,E,z,se,te,ue,ge,Z,$,de,Le,I,Y,re,oe,ve,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let F="webgl2";if(U=mn(F,T),U===null)throw mn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ye("WebGLRenderer: "+T.message),T}function Je(){yt=new pv(U),yt.init(),oe=new J1(U,yt),qt=new iv(U,yt,e,oe),he=new K1(U,yt),qt.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),N=U.createFramebuffer(),k=U.createFramebuffer(),q=U.createFramebuffer(),on=new bv(U),Ke=new N1,Qe=new Y1(U,yt,he,Ke,qt,oe,on),R=new dv(A),E=new gx(U),ve=new tv(U,E),z=new mv(U,E,on,ve),se=new _v(U,z,E,ve,on),I=new xv(U,qt,Qe),$=new sv(Ke),te=new D1(A,R,yt,qt,ve,$),ue=new eM(A,Ke),ge=new U1,Z=new G1(yt),Le=new ev(A,R,he,se,p,l),de=new j1(A,se,qt),Ee=new tM(U,on,qt,he),Y=new nv(U,yt,on),re=new gv(U,yt,on),on.programs=te.programs,A.capabilities=qt,A.extensions=yt,A.properties=Ke,A.renderLists=ge,A.shadowMap=de,A.state=he,A.info=on}b!==Zn&&(C=new vv(b,t.width,t.height,o,s,r));let ae=new Bf(A,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(T){T===void 0||T===we||(we=T,this.setSize(Ie,qe,!1))},this.getSize=function(T){return T.set(Ie,qe)},this.setSize=function(T,F,X=!0){if(ae.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=T,qe=F,t.width=Math.floor(T*we),t.height=Math.floor(F*we),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Ie*we,qe*we).floor()},this.setDrawingBufferSize=function(T,F,X){Ie=T,qe=F,we=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(b===Zn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(je)},this.setViewport=function(T,F,X,G){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,F,X,G),he.viewport(ce.copy(je).multiplyScalar(Lt()).round())},this.getScissor=function(T){return T.copy(gt)},this.setScissor=function(T,F,X,G){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,F,X,G),he.scissor(Ce.copy(gt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){he.setScissorTest(At=T)},this.setOpaqueSort=function(T){Xe=T},this.setTransparentSort=function(T){Jt=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let G=0;if(T){let V=!1;if(Q!==null){let be=Q.texture.format;V=m.has(be)}if(V){let be=Q.texture.type,De=g.has(be),xe=Le.getClearColor(),Re=Le.getClearAlpha(),We=xe.r,$e=xe.g,wt=xe.b;De?(x[0]=We,x[1]=$e,x[2]=wt,x[3]=Re,U.clearBufferuiv(U.COLOR,0,x)):(v[0]=We,v[1]=$e,v[2]=wt,v[3]=Re,U.clearBufferiv(U.COLOR,0,v))}else G|=U.COLOR_BUFFER_BIT}F&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Le.dispose(),ge.dispose(),Z.dispose(),Qe.dispose(),Ke.dispose(),R.dispose(),se.dispose(),z.dispose(),ve.dispose(),Ee.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ep),ae.removeEventListener("sessionend",tp),er.stop()};function ht(T){T.preventDefault(),co("WebGLRenderer: Context Lost."),L=!0}function ke(){co("WebGLRenderer: Context Restored."),L=!1;let T=on.autoReset,F=de.enabled,X=de.autoUpdate,G=de.needsUpdate,V=de.type;Je(),on.autoReset=T,de.enabled=F,de.autoUpdate=X,de.needsUpdate=G,de.type=V}function Te(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let F=T.target;F.removeEventListener("dispose",pt),gn(F)}function gn(T){vi(T),Ke.remove(T)}function vi(T){let F=Ke.get(T).programs;F!==void 0&&(F.forEach(function(X){te.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,G,V,be){F===null&&(F=_t);let De=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=Dg(T,F,X,G,V);he.setMaterial(G,De);let Re=X.index,We=1;if(G.wireframe===!0){if(Re=z.getWireframeAttribute(X),Re===void 0)return;We=2}let $e=X.drawRange,wt=X.attributes.position,Oe=$e.start*We,vt=($e.start+$e.count)*We;be!==null&&(Oe=Math.max(Oe,be.start*We),vt=Math.min(vt,(be.start+be.count)*We)),Re!==null?(Oe=Math.max(Oe,0),vt=Math.min(vt,Re.count)):wt!=null&&(Oe=Math.max(Oe,0),vt=Math.min(vt,wt.count));let ln=vt-Oe;if(ln<0||ln===1/0)return;ve.setup(V,G,xe,X,Re);let Kt,Xt=Y;if(Re!==null&&(Kt=E.get(Re),Xt=re,Xt.setIndex(Kt)),V.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*Lt()),Xt.setMode(U.LINES)):Xt.setMode(U.TRIANGLES);else if(V.isLine){let In=G.linewidth;In===void 0&&(In=1),he.setLineWidth(In*Lt()),V.isLineSegments?Xt.setMode(U.LINES):V.isLineLoop?Xt.setMode(U.LINE_LOOP):Xt.setMode(U.LINE_STRIP)}else V.isPoints?Xt.setMode(U.POINTS):V.isSprite&&Xt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let In=V._multiDrawStarts,Ne=V._multiDrawCounts,kn=V._multiDrawCount,Ut=Re?E.get(Re).bytesPerElement:1,tr=Ke.get(G).currentProgram.getUniforms();for(let Ln=0;Ln<kn;Ln++)tr.setValue(U,"_gl_DrawID",Ln),Xt.render(In[Ln]/Ut,Ne[Ln])}else if(V.isInstancedMesh)Xt.renderInstances(Oe,ln,V.count);else if(X.isInstancedBufferGeometry){let In=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ne=Math.min(X.instanceCount,In);Xt.renderInstances(Oe,ln,Ne)}else Xt.render(Oe,ln)};function Qd(T,F,X,G){O!==null&&T.isNodeMaterial&&O.setObject(G,T),le===!0&&$.setState(T,X,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,Xa(T,F,G),T.side=Jn,T.needsUpdate=!0,Xa(T,F,G),T.side=sn):Xa(T,F,G)}this.compile=function(T,F,X=null){X===null&&(X=T),O!==null&&O.renderStart(T,F,X),M=Z.get(X),M.init(F),S.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),T!==X&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Pe=this.localClippingEnabled,le=$.init(this.clippingPlanes,Pe),le===!0&&$.setGlobalState(this.clippingPlanes,F),O!==null&&de.render(M.state.shadowsArray,X,F);let G=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let be=V.material;if(be)if(Array.isArray(be))for(let De=0;De<be.length;De++){let xe=be[De];Qd(xe,X,F,V),G.add(xe)}else Qd(be,X,F,V),G.add(be)}),M=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(T,F,X=null){let G=this.compile(T,F,X);return new Promise(V=>{function be(){if(G.forEach(function(De){let Re=Ke.get(De).currentProgram;(Re===void 0||Re.isReady())&&G.delete(De)}),G.size===0){V(T);return}setTimeout(be,10)}yt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ru=null;function Ig(T){ru&&ru(T)}function ep(){er.stop()}function tp(){er.start()}let er=new p0;er.setAnimationLoop(Ig),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(T){ru=T,ae.setAnimationLoop(T),T===null?er.stop():er.start()},ae.addEventListener("sessionstart",ep),ae.addEventListener("sessionend",tp),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,F);let X=ae.enabled===!0&&ae.isPresenting===!0,G=C!==null&&(Q===null||X)&&C.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,Q),M=Z.get(T,S.length),M.init(F),M.state.textureUnits=Qe.getTextureUnits(),S.push(M),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?fe.setFromArrayCamera(F):ie.setFromProjectionMatrix(_e,hi,F.reversedDepth),Pe=this.localClippingEnabled,le=$.init(this.clippingPlanes,Pe),w=ge.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&au(De,F,-1/0,A.sortObjects)}au(T,F,0,A.sortObjects),w.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Xe,Jt),St=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,St&&Le.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),le===!0&&$.beginShadows();let V=M.state.shadowsArray;if(de.render(V,T,F),le===!0&&$.endShadows(),(G&&C.hasRenderPass())===!1){let De=w.opaque,xe=w.transmissive;if(M.setupLights(),F.isArrayCamera){let Re=F.cameras;if(xe.length>0)for(let We=0,$e=Re.length;We<$e;We++){let wt=Re[We];ip(De,xe,T,wt)}St&&Le.render(T);for(let We=0,$e=Re.length;We<$e;We++){let wt=Re[We];np(w,T,wt,wt.viewport)}}else xe.length>0&&ip(De,xe,T,F),St&&Le.render(T),np(w,T,F)}Q!==null&&B===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),G&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),ve.resetDefaultState(),j=-1,ne=null,S.pop(),S.length>0?(M=S[S.length-1],Qe.setTextureUnits(M.state.textureUnits),le===!0&&$.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function au(T,F,X,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let De=F.isArrayCamera?fe:ie;if(!T.frustumCulled||T.intersectsFrustum(De)){G&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let xe=se.update(T),Re=T.material;Re.visible&&w.push(T,xe,Re,X,ze.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let De=F.isArrayCamera?fe:ie;if(!T.frustumCulled||T.intersectsFrustum(De)){let xe=se.update(T),Re=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ze.copy(xe.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Re)){let We=xe.groups;for(let $e=0,wt=We.length;$e<wt;$e++){let Oe=We[$e],vt=Re[Oe.materialIndex];vt&&vt.visible&&w.push(T,xe,vt,X,ze.z,Oe,F)}}else Re.visible&&w.push(T,xe,Re,X,ze.z,null,F)}}}let be=T.children;for(let De=0,xe=be.length;De<xe;De++)au(be[De],F,X,G)}function np(T,F,X,G){let{opaque:V,transmissive:be,transparent:De}=T;M.setupLightsView(X),le===!0&&$.setGlobalState(A.clippingPlanes,X),G&&he.viewport(ce.copy(G)),V.length>0&&_l(V,F,X),be.length>0&&_l(be,F,X),De.length>0&&_l(De,F,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ip(T,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Oe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new un(1,1,{generateMipmaps:!0,type:Oe?Sn:Zn,minFilter:Wi,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let be=M.state.transmissionRenderTarget[G.id],De=G.viewport||ce;be.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),Re=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(J),Se=A.getClearAlpha(),Se<1&&A.setClearColor(16777215,.5),A.clear(),St&&Le.render(X);let $e=A.toneMapping;A.toneMapping=Vi;let wt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),le===!0&&$.setGlobalState(A.clippingPlanes,G),_l(T,X,G),Qe.updateMultisampleRenderTarget(be),Qe.updateRenderTargetMipmap(be),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let vt=0,ln=F.length;vt<ln;vt++){let Kt=F[vt],{object:Xt,geometry:In,material:Ne,group:kn}=Kt;if(Ne.side===sn&&Xt.layers.test(G.layers)){let Ut=Ne.side;Ne.side=pn,Ne.needsUpdate=!0,sp(Xt,X,G,In,Ne,kn),Ne.side=Ut,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Qe.updateMultisampleRenderTarget(be),Qe.updateRenderTargetMipmap(be))}A.setRenderTarget(xe,Re,We),A.setClearColor(J,Se),wt!==void 0&&(G.viewport=wt),A.toneMapping=$e}function _l(T,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,be=T.length;V<be;V++){let De=T[V],{object:xe,geometry:Re,group:We}=De,$e=De.material;$e.allowOverride===!0&&G!==null&&($e=G),xe.layers.test(X.layers)&&sp(xe,F,X,Re,$e,We)}}function sp(T,F,X,G,V,be){O!==null&&V.isNodeMaterial&&O.setObject(T,V),T.onBeforeRender(A,F,X,G,V,be),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,F,X,G,T,be),V.transparent===!0&&V.side===sn&&V.forceSinglePass===!1?(V.side=pn,V.needsUpdate=!0,A.renderBufferDirect(X,F,G,V,T,be),V.side=Jn,V.needsUpdate=!0,A.renderBufferDirect(X,F,G,V,T,be),V.side=sn):A.renderBufferDirect(X,F,G,V,T,be),T.onAfterRender(A,F,X,G,V,be)}function rp(T){let F=0;for(let X of T)X.texture!==null&&F++;return F}function Xa(T,F,X){F.isScene!==!0&&(F=_t);let G=Ke.get(T),V=M.state.lights,be=M.state.shadowsArray,De=V.state.version,xe=te.getParameters(T,V.state,be,F,X,M.state.lightProbeGridArray),Re=te.getProgramCacheKey(xe),We=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",pt),We=new Map,G.programs=We,G.programVariants=new Map);let wt=We.get(Re);if(wt!==void 0){if(G.currentProgram===wt&&G.lightsStateVersion===De)return op(T,xe),wt}else xe.uniforms=te.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,X,xe),T.onBeforeCompile(xe,A),wt=te.acquireProgram(xe,Re),We.set(Re,wt),G.uniforms=xe.uniforms;let Oe=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=$.uniform),op(T,xe),G.needsLights=Fg(T),G.lightsStateVersion=De,G.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.sunLights.value=V.state.sun,Oe.sunLightShadows.value=V.state.sunShadow,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.sunShadowMatrix.value=V.state.sunShadowMatrix,Oe.sunShadowCascade.value=V.state.sunShadowCascade,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=rp(M.state.lightProbeGridArray),G.currentProgram=wt,G.uniformsList=null,wt}function Lg(T,F,X,G,V){let be=Ke.get(T),De=be.currentProgram.id+","+G+","+V,xe=be.programVariants.get(De);return xe===void 0?(xe=Xa(T,F,X),be.programVariants.set(De,xe)):(be.currentProgram=xe,be.uniformsList=null,be.outputColorSpace=G,be.toneMapping=V),xe}function ap(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Aa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function op(T,F){let X=Ke.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Dg(T,F,X,G,V){F.isScene!==!0&&(F=_t),Qe.resetTextureUnits();let be=F.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,xe=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,We=R.get(G.envMap||De,Re),$e=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,wt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Oe=!!X.morphAttributes.position,vt=!!X.morphAttributes.normal,ln=!!X.morphAttributes.color,Kt=Vi;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Kt=A.toneMapping);let Xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,In=Xt!==void 0?Xt.length:0,Ne=Ke.get(G),kn=M.state.lights;if(le===!0&&(Pe===!0||T!==ne)){let Zt=T===ne&&G.id===j;$.setState(G,T,Zt)}let Ut=!1,tr=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==kn.state.version||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==We||G.fog===!0&&Ne.fog!==be||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==wt||Ne.morphTargets!==Oe||Ne.morphNormals!==vt||Ne.morphColors!==ln||Ne.morphTargetsCount!==In||Ne.numLightProbeGrids!==rp(M.state.lightProbeGridArray)?Ut=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Kt)&&(tr=!0):(Ut=!0,Ne.__version=G.version);let Ln=Ne.currentProgram;(Ut===!0||tr===!0)&&(Ln=tr===!0?Lg(G,F,V,xe,Kt):Xa(G,F,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Ln,Ne));let yl=!1,Es=!1,nr=!1,Pt=Ln.getUniforms(),An=Ne.uniforms;if(he.useProgram(Ln.program)&&(yl=!0,Es=!0,nr=!0),G.id!==j&&(j=G.id,Es=!0),yl||ne!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Pt.setValue(U,"projectionMatrix",T.projectionMatrix),Pt.setValue(U,"viewMatrix",T.matrixWorldInverse);let yn=Pt.map.cameraPosition;yn!==void 0&&yn.setValue(U,rt.setFromMatrixPosition(T.matrixWorld)),qt.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),ne!==T&&(ne=T,Es=!0,nr=!0)}if(Ne.needsLights&&(kn.state.sunShadowMap.length>0&&Pt.setValue(U,"sunShadowMap",kn.state.sunShadowMap,Qe),kn.state.directionalShadowMap.length>0&&Pt.setValue(U,"directionalShadowMap",kn.state.directionalShadowMap,Qe),kn.state.spotShadowMap.length>0&&Pt.setValue(U,"spotShadowMap",kn.state.spotShadowMap,Qe),kn.state.pointShadowMap.length>0&&Pt.setValue(U,"pointShadowMap",kn.state.pointShadowMap,Qe)),V.isSkinnedMesh){Pt.setOptional(U,V,"bindMatrix"),Pt.setOptional(U,V,"bindMatrixInverse");let Zt=V.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Pt.setValue(U,"boneTexture",Zt.boneTexture,Qe))}V.isBatchedMesh&&(Pt.setOptional(U,V,"batchingTexture"),Pt.setValue(U,"batchingTexture",V._matricesTexture,Qe),Pt.setOptional(U,V,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",V._indirectTexture,Qe),Pt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",V._colorsTexture,Qe));let Mi=X.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&I.update(V,X,Ln),(Es||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Pt.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=iM()),Es){if(Pt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Ng(An,nr),be&&G.fog===!0&&ue.refreshFogUniforms(An,be),ue.refreshMaterialUniforms(An,G,we,qe,M.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Zt=y,yn=0;for(let Di of M.state.lightProbeGridArray)Di.texture!==null&&(Zt.textures[yn]=Di.texture,Zt.min[yn]=Di.boundingBox.min,Zt.max[yn]=Di.boundingBox.max,Zt.resolution[yn]=Di.resolution,Zt.intensity[yn]=Di.intensity,yn++);for(let Di in Zt)Zt[Di].length=yn;An.probesSH.value=Zt.textures,An.probesMin.value=Zt.min,An.probesMax.value=Zt.max,An.probesResolution.value=Zt.resolution,An.probesIntensity.value=Zt.intensity}Aa.upload(U,ap(Ne),An,Qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Aa.upload(U,ap(Ne),An,Qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Pt.setValue(U,"center",V.center),Pt.setValue(U,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(U,"normalMatrix",V.normalMatrix),Pt.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Zt=G.uniformsGroups;for(let yn=0,Di=Zt.length;yn<Di;yn++){let cp=Zt[yn];Ee.update(cp,Ln),Ee.bind(cp,Ln)}}return Ln}function Ng(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Fg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,F,X){let G=Ke.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ke.get(T.texture).__webglTexture=F,Ke.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let X=Ke.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,X=0){Q=T,K=F,B=X;let G=null,V=!1,be=!1;if(T){let xe=Ke.get(T);if(xe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),ce.copy(T.viewport),Ce.copy(T.scissor),nt=T.scissorTest,he.viewport(ce),he.scissor(Ce),he.setScissorTest(nt),j=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(xe.__hasExternalTextures)Qe.rebindTextures(T,Ke.get(T.texture).__webglTexture,Ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(xe.__boundDepthTexture!==$e){if($e!==null&&Ke.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let We=Ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[F])?G=We[F][X]:G=We[F],V=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?G=Ke.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[X]:G=We,ce.copy(T.viewport),Ce.copy(T.scissor),nt=T.scissorTest}else ce.copy(je).multiplyScalar(we).round(),Ce.copy(gt).multiplyScalar(we).round(),nt=At;if(X!==0&&(G=N),he.bindFramebuffer(U.FRAMEBUFFER,G)&&he.drawBuffers(T,G),he.viewport(ce),he.scissor(Ce),he.setScissorTest(nt),V){let xe=Ke.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,X)}else if(be){let xe=F;for(let Re=0;Re<T.textures.length;Re++){let We=Ke.get(T.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,We.__webglTexture,X,xe)}}else if(T!==null&&X!==0){let xe=Ke.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,X)}j=-1};function lp(T){let F=Ke.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=qt.textureFormatReadable(T.format),F.__typeReadable=qt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,X,G,V,be,De,xe=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let We=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Re);try{let $e=T.textures[xe],wt=$e.format,Oe=$e.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let vt=lp($e);if(vt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&X>=0&&X<=T.height-V&&U.readPixels(F,X,G,V,oe.convert(wt),oe.convert(Oe),be)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,G,V,be,De,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(F>=0&&F<=T.width-G&&X>=0&&X<=T.height-V){let We=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let $e=T.textures[xe],wt=$e.format,Oe=$e.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let vt=lp($e);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ln),U.bufferData(U.PIXEL_PACK_BUFFER,be.byteLength,U.STREAM_READ),U.readPixels(F,X,G,V,oe.convert(wt),oe.convert(Oe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,We);let Kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await km(U,Kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ln),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,be),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ln),U.deleteSync(Kt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){let G=Math.pow(2,-X),V=Math.floor(T.image.width*G),be=Math.floor(T.image.height*G),De=F!==null?F.x:0,xe=F!==null?F.y:0;Qe.setTexture2D(T,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,De,xe,V,be),he.unbindTexture()},this.copyTextureToTexture=function(T,F,X=null,G=null,V=0,be=0){let De,xe,Re,We,$e,wt,Oe,vt,ln,Kt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(X!==null)De=X.max.x-X.min.x,xe=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,We=X.min.x,$e=X.min.y,wt=X.isBox3?X.min.z:0;else{let Pt=Math.pow(2,-V);De=Math.floor(T.width*Pt),xe=Math.floor(T.height*Pt),T.isDataArrayTexture?Re=Kt.depth:T.isData3DTexture?Re=Math.floor(Kt.depth*Pt):Re=1,We=0,$e=0,wt=0}G!==null?(Oe=G.x,vt=G.y,ln=G.z):(Oe=0,vt=0,ln=0);let Xt=oe.convert(F.format),In=oe.convert(F.type),Ne;F.isData3DTexture?(Qe.setTexture3D(F,0),Ne=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Qe.setTexture2DArray(F,0),Ne=U.TEXTURE_2D_ARRAY):(Qe.setTexture2D(F,0),Ne=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let kn=he.getParameter(U.UNPACK_ROW_LENGTH),Ut=he.getParameter(U.UNPACK_IMAGE_HEIGHT),tr=he.getParameter(U.UNPACK_SKIP_PIXELS),Ln=he.getParameter(U.UNPACK_SKIP_ROWS),yl=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,Kt.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,We),he.pixelStorei(U.UNPACK_SKIP_ROWS,$e),he.pixelStorei(U.UNPACK_SKIP_IMAGES,wt);let Es=T.isDataArrayTexture||T.isData3DTexture,nr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Pt=Ke.get(T),An=Ke.get(F),Mi=Ke.get(Pt.__renderTarget),Zt=Ke.get(An.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,Mi.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let yn=0;yn<Re;yn++)Es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.get(T).__webglTexture,V,wt+yn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,be,ln+yn)),U.blitFramebuffer(We,$e,We+De,$e+xe,Oe,vt,Oe+De,vt+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ke.has(T)){let Pt=Ke.get(T),An=Ke.get(F);he.bindFramebuffer(U.READ_FRAMEBUFFER,k),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let Mi=0;Mi<Re;Mi++)Es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,V,wt+Mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,V),nr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,An.__webglTexture,be,ln+Mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,An.__webglTexture,be),V!==0?U.blitFramebuffer(We,$e,We+De,$e+xe,Oe,vt,Oe+De,vt+xe,U.COLOR_BUFFER_BIT,U.NEAREST):nr?U.copyTexSubImage3D(Ne,be,Oe,vt,ln+Mi,We,$e,De,xe):U.copyTexSubImage2D(Ne,be,Oe,vt,We,$e,De,xe);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else nr?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ne,be,Oe,vt,ln,De,xe,Re,Xt,In,Kt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,be,Oe,vt,ln,Kt.width,Kt.height,Re,Xt,Kt.data):U.texSubImage3D(Ne,be,Oe,vt,ln,De,xe,Re,Xt,In,Kt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,be,Oe,vt,De,xe,Xt,In,Kt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,be,Oe,vt,Kt.width,Kt.height,Xt,Kt.data):U.texSubImage2D(U.TEXTURE_2D,be,Oe,vt,De,xe,Xt,In,Kt);he.pixelStorei(U.UNPACK_ROW_LENGTH,kn),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut),he.pixelStorei(U.UNPACK_SKIP_PIXELS,tr),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),he.pixelStorei(U.UNPACK_SKIP_IMAGES,yl),be===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),he.unbindTexture()},this.initRenderTarget=function(T){Ke.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){K=0,B=0,Q=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function zf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=E0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][u]);let p=E0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function E0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new kt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let b=h.getComponent(u,p);o.setComponent(u+f,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var sM=new Float64Array(1),kE=new Int32Array(sM.buffer);function Hf(i,e){if(e===cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ta||e===el){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ta)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function T0(i){let e=new Map,t=new Map,n=i.clone();return A0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function A0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)A0(i.children[n],e.children[n],t)}var Ah=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Rh(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ld(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=hs.extractUrlBase(e);a=hs.resolveURL(c,this.path)}else a=hs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _a(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===L0){try{a[bt.KHR_BINARY_GLTF]=new cd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case bt.KHR_MATERIALS_UNLIT:a[f]=new Xf;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[f]=new hd(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[f]=new ud;break;case bt.KHR_MESH_QUANTIZATION:a[f]=new fd;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qf=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],zn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gn(h),c.distance=f;break;case"spot":c=new vr(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Xf=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(r,r)}return Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],zn),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ad=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},od=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},ld=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==gi.TRIANGLES&&c.mode!==gi.TRIANGLE_STRIP&&c.mode!==gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let b=new Ge,m=new P,g=new _n,x=new P(1,1,1),v=new jn(p.geometry,p.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),v.setMatrixAt(w,b.compose(m,g,x));let y=null;for(let w in l)if(w==="_COLOR_0"){let M=l[w];v.instanceColor=new di(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let _=v.geometry;y=new Mt,y.name=_.name;for(let S in _.attributes)y.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),v.geometry=y}let M=l[w];y.setAttribute(w,new di(M.array,M.itemSize,M.normalized))}Qt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},L0="glTF",al=12,R0={JSON:1313821514,BIN:5130562},cd=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==L0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-al,r=new DataView(e,al),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===R0.JSON){let c=new Uint8Array(e,al+a,o);this.content=n.decode(c)}else if(l===R0.BIN){let c=al+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=pd[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=pd[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=La[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}f(d)},o,c,zn,u)})})}},ud=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fd=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Ch=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,b=p-c,m=-2*d+3*u,g=d-u,x=1-m,v=g-u+f;for(let y=0;y!==o;y++){let w=a[b+y+o],M=a[b+y+l]*h,_=a[p+y+o],S=a[p+y]*h;r[y]=x*w+v*M+m*_+g*S}return r}},aM=new _n,dd=class extends Ch{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return aM.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},La={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},C0={9728:Yt,9729:vn,9984:wa,9985:Nc,9986:jo,9987:Wi},P0={33071:ci,33648:sa,10497:fi},Gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function hM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wf(t.attributes):e=i.indices+":"+Wf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wf(i.targets[n]);return e}function Wf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function md(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dM=new Ge,gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _a(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rr(r,o,s),Ki(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(hs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Gf[s.type],o=La[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new kt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Gf[s.type],c=La[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(d&&d!==f){let g=Math.floor(u/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(x);v||(b=new c(o,g*d,s.count*d/h),v=new fa(b,d/h),t.cache.add(x,v)),m=new da(v,l,u%d/h,p)}else o===null?b=new c(s.count*l):b=new c(o,u,s.count*l),m=new kt(b,l,p);if(s.sparse!==void 0){let g=Gf.SCALAR,x=La[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new x(a[1],v,s.sparse.count*g),M=new c(a[2],y,s.sparse.count*l);o!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=w.length;_<S;_++){let C=w[_];if(m.setX(C,M[_*l]),l>=2&&m.setY(C,M[_*l+1]),l>=3&&m.setZ(C,M[_*l+2]),l>=4&&m.setW(C,M[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=C0[u.magFilter]||vn,h.minFilter=C0[u.minFilter]||Wi,h.wrapS=P0[u.wrapS]||fi,h.wrapT=P0[u.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==vn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let g=new hn(m);g.needsUpdate=!0,d(g)}),t.load(hs.resolveURL(u,r.path),b,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),Ki(u,a),u.userData.mimeType=a.mimeType||fM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Fs,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ma,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let f=s[bt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],zn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Ot)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);let h=r.alphaMode||Vf.OPAQUE;if(h===Vf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Vf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ee(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Vt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vt){let f=r.emissiveFactor;o.emissive=new pe().setRGB(f[0],f[1],f[2],zn)}return r.emissiveTexture!==void 0&&a!==Vt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ki(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rr(s,f,r),f})}createUniqueName(e){let t=jt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return I0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=uM(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=I0(new Mt,c,t),c.mode===gi.TRIANGLE_STRIP?u=u.then(d=>Hf(d,el)):c.mode===gi.TRIANGLE_FAN&&(u=u.then(d=>Hf(d,Ta))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?lM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],m=a[d],g,x=c[d];if(m.mode===gi.TRIANGLES||m.mode===gi.TRIANGLE_STRIP||m.mode===gi.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&y?new Ls(b,x):new Ue(b,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===gi.LINES)g=new mo(b,x);else if(m.mode===gi.LINE_STRIP)g=new dr(b,x);else if(m.mode===gi.LINE_LOOP)g=new go(b,x);else if(m.mode===gi.POINTS)g=new pr(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ki(g,r),m.extensions&&Rr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rr(s,f[0],r),f[0];let u=new He;r.extensions&&Rr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(_h.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Ge;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],b=d.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],b=f[3],m=f[4],g=[];for(let v=0,y=u.length;v<y;v++){let w=u[v],M=d[v],_=p[v],S=b[v],C=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,M,_,S,C);if(A)for(let L=0;L<A.length;L++)g.push(A[L])}let x=new Io(r,void 0,g);return Ki(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,dM)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ds:c.length>1?h=new He:c.length===1?h=c[0]:h=new Qt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Ki(h,r),r.extensions&&Rr(n,h,r),r.matrix!==void 0){let f=new Ge;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new He;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&Rr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(T0(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Hn||u instanceof hn)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Vs[r.path]===Vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Vs[r.path]){case Vs.weights:h=as;break;case Vs.rotation:h=os;break;case Vs.translation:case Vs.scale:h=zs;break;default:n.itemSize===1?h=as:h=zs;break}let f=s.interpolation!==void 0?oM[s.interpolation]:cr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let b=new h(l[d]+"."+Vs[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=md(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof os?dd:Ch;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=md(La[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let b=md(La[u.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Xn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function I0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=pd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Ki(i,e),pM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cM(i,e.targets,t):i})}var D0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),v=0;v<g.length;++v){var y=g.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var w=0,v=0;v<g.length;++v)x[w++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function l(g,x,v,y,w,M,_){var S=g.exports.sbrk,C=y+3&-4,A=S(C*w),L=S(M.length),O=new Uint8Array(g.exports.memory.buffer);O.set(M,L);var N=x(A,y,w,L,M.length);if(N==0&&_&&_(A,C,w),v.set(O.subarray(A,A+y*w)),S(A-S(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),w=f.length;w<g;++w)f[w]=d(y);for(var w=g;w<f.length;++w)f[w].object.postMessage({});f.length=g,URL.revokeObjectURL(y)}function b(g,x,v,y,w){for(var M=f[0],_=1;_<f.length;++_)f[_].pending<M.pending&&(M=f[_]);return new Promise(function(S,C){var A=new Uint8Array(v),L=++u;M.pending+=g,M.requests[L]={resolve:S,reject:C},M.object.postMessage({id:L,count:g,size:x,source:A,mode:y,filter:w},[A.buffer])})}function m(g){var x=g.data;self.ready.then(function(v){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(v,v.exports[x.mode],y,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,x,v,y,w){l(r,r.exports.meshopt_decodeVertexBuffer,g,x,v,y,r.exports[c[w]])},decodeIndexBuffer:function(g,x,v,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,x,v,y)},decodeIndexSequence:function(g,x,v,y){l(r,r.exports.meshopt_decodeIndexSequence,g,x,v,y)},decodeGltfBuffer:function(g,x,v,y,w,M){l(r,r.exports[h[w]],g,x,v,y,r.exports[c[M]])},decodeGltfBufferAsync:function(g,x,v,y,w){return f.length>0?b(g,x,v,h[y],c[w]):a.then(function(){var M=new Uint8Array(g*x);return l(r,r.exports[h[y]],M,g,x,v,r.exports[c[w]]),M})}}})();var mM=i=>{if(typeof i!="string")return i.slice();let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t},N0={},F0={};async function U0(i){let e=await window.SLAY_ASSETS,t=new Ah().setMeshoptDecoder(D0),n=[],s=0,r=Object.keys(e.models).length+Object.keys(e.tex).length,a=()=>i&&i(++s/r);for(let[o,l]of Object.entries(e.tex))n.push(new Promise((c,h)=>{let f=new Image;f.onload=()=>{let u=new hn(f);u.wrapS=u.wrapT=fi,u.anisotropy=8,o.endsWith("_d")&&(u.colorSpace=Ot),u.needsUpdate=!0,F0[o]=u,a(),c()},f.onerror=()=>h(new Error("texture "+o)),f.src=typeof l=="string"?"data:image/webp;base64,"+l:URL.createObjectURL(new Blob([l],{type:"image/webp"}))}));for(let[o,l]of Object.entries(e.models))n.push(t.parseAsync(mM(l).buffer,"").then(c=>{let h=[];c.scene.traverse(f=>{f.isSkinnedMesh&&h.push(f)});for(let f of h){let u=new Ue(f.geometry,f.material);u.position.copy(f.position),u.quaternion.copy(f.quaternion),u.scale.copy(f.scale),u.geometry.deleteAttribute("skinIndex"),u.geometry.deleteAttribute("skinWeight"),f.parent.add(u),f.removeFromParent()}c.scene.traverse(f=>{f.isMesh&&(f.geometry.userData.keep=1,f.castShadow=f.receiveShadow=!0,f.material.map&&(f.material.map.anisotropy=4))}),N0[o]=c.scene,a()}));await Promise.all(n),delete window.SLAY_ASSETS}function mt(i,{h:e,w:t,yaw:n=0,tint:s}={}){let r=N0[i];if(!r)throw new Error("no model "+i);let a=r.clone(!0),o=new He,l=new He;l.rotation.y=n,l.add(a),o.add(l),l.updateMatrixWorld(!0);let c=new Mn().setFromObject(l),h=e?e/(c.max.y-c.min.y):t?t/(c.max.x-c.min.x):1;a.position.set(0,0,0);let f=c.getCenter(new P),u=new He;return u.add(l),l.position.set(-f.x,-c.min.y,-f.z),u.scale.setScalar(h),o.add(u),s&&a.traverse(d=>{d.isMesh&&(d.material=d.material.clone(),d.material.color.set(s))}),o}var bd={};function cn(i,e=1,{tint:t,rough:n=1,normal:s=1,side:r}={}){let a=[i,e,t,n,s,r].join();if(bd[a])return bd[a];let o=c=>{let h=F0[i+c].clone();return h.repeat.set(1/e,1/e),h.needsUpdate=!0,h},l=o("_a");return bd[a]=new Nt({map:o("_d"),normalMap:o("_n"),roughnessMap:l,roughness:n,metalness:0,color:t||"#ffffff",normalScale:new ee(s,s),side:r??Jn})}var xd=(i,e)=>{let t=i.clone();return t.color.multiplyScalar(e),t};function en(i,e,t,n,s=0,r=0,a=0,o={}){let l=new lt(i,e,t),c=l.attributes.position,h=l.attributes.normal,f=l.attributes.uv;for(let d=0;d<c.count;d++){let p=c.getX(d)+s,b=c.getY(d)+r,m=c.getZ(d)+a;Math.abs(h.getY(d))>.5?f.setXY(d,p,m):Math.abs(h.getX(d))>.5?f.setXY(d,m,b):f.setXY(d,p,b),o.turn&&f.setXY(d,f.getY(d),f.getX(d))}let u=new Ue(l,n);return u.position.set(s,r,a),u.castShadow=o.cast??!0,u.receiveShadow=!0,u}var Da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gM=new cs(-1,1,1,-1,0,1),_d=class extends Mt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},bM=new _d,Ws=class{constructor(e){this._mesh=new Ue(bM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Na=class extends ri{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ps.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ws(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ol=class extends ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ph=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ih=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Na(Da),this.copyPass.material.blending=us,this.timer=new Oo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ol!==void 0&&(a instanceof ol?n=!0:a instanceof Ph&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lh=class extends ri{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var O0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fa=class i extends ri{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new un(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new un(r,a,{type:Sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=O0;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(Da.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader,premultipliedAlpha:!0,blending:Sr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pe,this._oldClearAlpha=1,this._basic=new Vt,this._fsQuad=new Ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new $t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fa.BlurDirectionX=new ee(1,0);Fa.BlurDirectionY=new ee(0,1);var ll={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Dh=class extends ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=ps.clone(ll.uniforms),this.material=new xa({name:ll.name,uniforms:this.uniforms,vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader}),this._fsQuad=new Ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nh=class extends Is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new lt;e.deleteAttribute("uv");let t=new Nt({side:pn}),n=new Nt,s=new Gn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new jn(e,n,6),o=new Qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ue(e,Ua(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ue(e,Ua(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ue(e,Ua(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Ue(e,Ua(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new Ue(e,Ua(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new Ue(e,Ua(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ua(i){return new Co({color:0,emissive:16777215,emissiveIntensity:i})}ot.lights_fragment_begin=ot.lights_fragment_begin.replaceAll("RE_Direct( directLight","if ( directLight.visible ) RE_Direct( directLight");var xM=["position","normal","uv","color"];function qs(i,{floors:e}={}){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[],r=o=>{if(!(o.userData.dyn||o!==i&&o.visible===!1)){if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&!o.material.isShaderMaterial){let l=xM.filter(h=>o.geometry.attributes[h]&&(h!=="color"||o.material.vertexColors)&&(h!=="uv"||o.material.map||o.material.normalMap||o.material.emissiveMap||o.material.roughnessMap)),c=[o.material.uuid,o.castShadow,o.receiveShadow,l.join()].join("|");n.has(c)||n.set(c,{m:o.material,c:o.castShadow,r:o.receiveShadow,need:l,l:[]}),n.get(c).l.push(o),s.push(o)}for(let l of o.children)r(l)}};r(i);let a=[];for(let{m:o,c:l,r:c,need:h,l:f}of n.values()){let u=f.map(b=>{let m=b.geometry,g=new Mt;for(let y of h){let w=m.attributes[y],M=new Float32Array(w.count*w.itemSize);for(let _=0;_<w.count;_++)for(let S=0;S<w.itemSize;S++)M[_*w.itemSize+S]=w.getComponent(_,S);g.setAttribute(y,new kt(M,w.itemSize))}let x=m.attributes.position.count;g.setIndex(m.index?Array.from(m.index.array):Array.from({length:x},(y,w)=>w));let v=t.clone().multiply(b.matrixWorld);if(v.determinant()<0){let y=g.index.array;for(let w=0;w<y.length;w+=3){let M=y[w];y[w]=y[w+1],y[w+1]=M}}return g.applyMatrix4(v),g}),d=zf(u);if(!d)continue;let p=new Ue(d,o);p.castShadow=l,p.receiveShadow=c,a.push(p)}if(e){let o=new Mn,l=new P,c=e.map(()=>[]);for(let f of s)if(f.castShadow){o.setFromObject(f).getCenter(l);let u=0;e.forEach((b,m)=>{l.y>b-.1&&(u=m)});let d=new Mt,p=f.geometry;d.setAttribute("position",new kt(Float32Array.from({length:p.attributes.position.count*3},(b,m)=>p.attributes.position.getComponent(m/3|0,m%3)),3)),d.setIndex(p.index?Array.from(p.index.array):Array.from({length:p.attributes.position.count},(b,m)=>m)),c[u].push(d.applyMatrix4(f.matrixWorld))}for(let f of a)f.castShadow=!1;let h=new Vt({colorWrite:!1,depthWrite:!1,side:sn});for(let f of c)if(f.length){let u=new Ue(zf(f),h);u.castShadow=!0,u.renderOrder=-5,a.push(u)}}for(let o of s)o.removeFromParent();for(let o of a)i.add(o);return[s.length,a.length]}var Tn=(i,e,t)=>new P(i,e,t),Vh=(i,e,t)=>i<e?e:i>t?t:i,Fh=(i,e,t)=>i+(e-i)*t,$n=(i,e,t)=>(t=Vh((t-i)/(e-i),0,1),t*t*(3-2*t)),Xs=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function js(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=f=>f*f*(3-2*f),o=a(i-n),l=a(e-s),c=a(t-r),h=(f,u,d)=>f+(u-f)*d;return h(h(h(Xs(n,s,r),Xs(n+1,s,r),o),h(Xs(n,s+1,r),Xs(n+1,s+1,r),o),l),h(h(Xs(n,s,r+1),Xs(n+1,s,r+1),o),h(Xs(n,s+1,r+1),Xs(n+1,s+1,r+1),o),l),c)}var bi=(i,e,t,n,s)=>[[i+"L",e[0]==="*"?e.slice(1):e+"L",t,n,s],[i+"R",e[0]==="*"?e.slice(1):e+"R",-t,n,s]],Ci={cat:[["hips",null,0,.37,0],["spine","hips",0,.5,0],["chest","spine",0,.64,.01],["neck","chest",0,.755,.02],["head","neck",0,.82,.03],["jaw","head",0,.815,.06],...bi("arm","*chest",.125,.69,0),...bi("fore","arm",.245,.555,.02),...bi("hand","fore",.345,.43,.05),...bi("leg","*hips",.085,.33,0),...bi("shin","leg",.1,.19,.03),...bi("foot","shin",.1,.055,0),["tail0","hips",0,.36,-.11],["tail1","tail0",0,.33,-.26],["tail2","tail1",0,.4,-.4],["tail3","tail2",0,.53,-.47],["tail4","tail3",0,.67,-.46]],mouse:[["hips",null,0,.33,0],["spine","hips",0,.46,.01],["chest","spine",0,.62,.02],["neck","chest",0,.73,.03],["head","neck",0,.79,.03],["jaw","head",0,.79,.1],...bi("arm","*chest",.11,.65,.02),...bi("fore","arm",.22,.53,.04),...bi("hand","fore",.31,.42,.07),...bi("leg","*hips",.1,.27,0),...bi("shin","leg",.12,.15,.04),...bi("foot","shin",.12,.045,-.01),["tail0","hips",0,.26,-.17],["tail1","tail0",0,.16,-.34],["tail2","tail1",0,.12,-.54],["tail3","tail2",0,.16,-.74],["tail4","tail3",0,.27,-.9]]},k0={cat:[0,.8,-.38],mouse:[0,.43,-1]},Rt=(i,e,t,n,s,r,a,o={})=>({bone:i,a:e,b:t||e,ra:n,rb:s??n,col:r,fur:a,k:o.k??.05,s:o.s,part:o.part||i}),xi=(i,e,t,n,s,r,a,o)=>[Rt(i+"L",e,t,n,s,r,a,o),Rt(i+"R",[-e[0],e[1],e[2]],t&&[-t[0],t[1],t[2]],n,s,r,a,o)],H0={cat:[Rt("hips",[0,.385,-.005],[0,.4,0],.135,.14,"fur",.034),Rt("spine",[0,.43,.025],[0,.56,.02],.145,.125,"fur",.034),Rt("chest",[0,.62,.01],[0,.69,0],.12,.1,"fur",.036),Rt("neck",[0,.72,.01],[0,.8,.02],.078,.08,"fur",.034),...xi("leg",[.085,.33,0],[.1,.19,.035],.085,.055,"fur",.024),...xi("shin",[.1,.19,.035],[.1,.055,0],.05,.038,"fur",.02),...xi("foot",[.1,.038,-.005],[.108,.034,.115],.038,.044,"cream",.012,{k:.025}),...xi("arm",[.115,.69,0],[.245,.555,.02],.058,.044,"fur",.024),...xi("fore",[.245,.555,.02],[.345,.43,.05],.044,.036,"fur",.022),...xi("hand",[.352,.42,.055],[.385,.378,.078],.045,.04,"cream",.012,{k:.02}),Rt("head",[0,.915,.02],[0,.915,.035],.158,.15,"fur",.024,{s:[1.06,.92,1]}),...[1,-1].flatMap(i=>[Rt("head",[i*.075,.862,.085],null,.078,0,"fur",.026,{part:"head"}),Rt("head",[i*.034,.851,.166],null,.045,0,"cream",.01,{k:.022,part:"head"}),Rt("head",[i*.118,.985,.005],[i*.182,1.115,-.005],.062,.008,"fur",.01,{k:.03,s:[1,1,.4],part:"head"})]),Rt("head",[0,.884,.197],null,.02,0,"nose",0,{k:.012}),Rt("tail0",[0,.36,-.1],[0,.33,-.26],.045,.042,"fur",.04),Rt("tail1",[0,.33,-.26],[0,.4,-.4],.042,.04,"fur",.042),Rt("tail2",[0,.4,-.4],[0,.53,-.47],.04,.038,"fur",.044),Rt("tail3",[0,.53,-.47],[0,.67,-.46],.038,.036,"fur",.046),Rt("tail4",[0,.67,-.46],k0.cat,.036,.026,"fur",.05)],mouse:[Rt("hips",[0,.31,0],[0,.33,.01],.18,.185,"fur",.024),Rt("spine",[0,.4,.03],[0,.54,.03],.175,.125,"fur",.024),Rt("chest",[0,.6,.02],[0,.66,.015],.11,.09,"fur",.024),Rt("neck",[0,.7,.02],[0,.77,.03],.078,.085,"fur",.024),...xi("leg",[.1,.27,.01],[.12,.15,.05],.095,.058,"fur",.02),...xi("shin",[.12,.15,.05],[.12,.045,-.01],.042,.026,"pink",.004),...xi("foot",[.12,.026,-.03],[.14,.024,.16],.026,.036,"pink",0,{k:.02}),...xi("arm",[.1,.65,.02],[.22,.53,.04],.046,.034,"fur",.016),...xi("fore",[.22,.53,.04],[.31,.42,.07],.032,.022,"fur",.01),...xi("hand",[.317,.412,.075],[.347,.372,.1],.03,.026,"pink",0,{k:.015}),Rt("head",[0,.86,.01],[0,.86,.04],.135,.128,"fur",.02),Rt("head",[0,.85,.08],[0,.826,.25],.098,.034,"fur",.012),...[1,-1].flatMap(i=>[Rt("head",[i*.05,.832,.15],null,.055,0,"fur",.014,{part:"head"}),Rt("head",[i*.165,1.02,-.02],null,.125,0,"ear",.004,{k:.02,s:[1,1,.15],part:"head"})]),Rt("head",[0,.842,.278],null,.025,0,"nose",0,{k:.01}),Rt("tail0",[0,.27,-.14],[0,.16,-.34],.034,.022,"pink",0),Rt("tail1",[0,.16,-.34],[0,.12,-.54],.022,.018,"pink",0),Rt("tail2",[0,.12,-.54],[0,.16,-.74],.018,.015,"pink",0),Rt("tail3",[0,.16,-.74],[0,.27,-.9],.015,.012,"pink",0),Rt("tail4",[0,.27,-.9],k0.mouse,.012,.006,"pink",0)]},G0={cat:[.068,.925,.142,.053],mouse:[.078,.9,.115,.048]},zh={cat:{c:[0,.802,.15],r:[.062,.03,.09]},mouse:{c:[0,.776,.17],r:[.042,.024,.09]}},Uh={cat:[Rt("jaw",[0,.795,.06],[0,.79,.158],.052,.036,"cream",.012)],mouse:[Rt("jaw",[0,.772,.08],[0,.768,.2],.042,.02,"fur",.008)]},Cr={ginger:{kind:"cat",fur:"#c07a35",dark:"#6a3412",cream:"#f0dcbc",pink:"#d98a86",nose:"#c96f6a",ear:"#d98a86",iris:"#d9c21a",hat:"#8e1018",stripes:1},smoke:{kind:"cat",fur:"#5b5f66",dark:"#1d1f24",cream:"#c9ccd0",pink:"#b08080",nose:"#5a4040",ear:"#b08080",iris:"#7fc94a",hat:"#8e1018",stripes:1},boss:{kind:"cat",fur:"#2a2524",dark:"#0f0c0c",cream:"#d8d2c8",pink:"#8a5a5a",nose:"#33201f",ear:"#8a5a5a",iris:"#ff8a1a",hat:"#a00c16",stripes:.3},grey:{kind:"mouse",fur:"#8d8682",dark:"#5d5753",cream:"#d9d2ca",pink:"#d59a92",nose:"#c66f6c",ear:"#d3a096",iris:"#1b0f08",hat:"#14532d",stripes:0},snow:{kind:"cat",fur:"#e6ddd0",dark:"#b9a58e",cream:"#fbf6ee",pink:"#e0a09a",nose:"#d58a86",ear:"#e0a09a",iris:"#4aa8e0",hat:"#8e1018",stripes:.5},tux:{kind:"cat",fur:"#26262b",dark:"#121215",cream:"#f4efe6",pink:"#c08a88",nose:"#8a5a58",ear:"#b88a88",iris:"#e6c21a",hat:"#8e1018",stripes:0},white:{kind:"mouse",fur:"#e4ddd4",dark:"#bdb2a6",cream:"#fbf6ee",pink:"#e2a49c",nose:"#d8807c",ear:"#e2a49c",iris:"#5a0d14",hat:"#6a2f9a",stripes:0},black:{kind:"mouse",fur:"#35322f",dark:"#1c1a18",cream:"#8a837b",pink:"#c08a84",nose:"#a86a66",ear:"#b88a82",iris:"#1b0f08",hat:"#c99a12",stripes:0},sand:{kind:"mouse",fur:"#c9a468",dark:"#94703a",cream:"#f1e2c4",pink:"#dba092",nose:"#c67a70",ear:"#dba092",iris:"#1b0f08",hat:"#c85a10",stripes:0},russet:{kind:"mouse",fur:"#a04a24",dark:"#642a12",cream:"#ecc8a6",pink:"#d99a8a",nose:"#b8605a",ear:"#d0907e",iris:"#1b0f08",hat:"#0f7a78",stripes:0},brown:{kind:"mouse",fur:"#7a5230",dark:"#4a2f1a",cream:"#dcc3a0",pink:"#d59a92",nose:"#b5605e",ear:"#c98f82",iris:"#1b0f08",hat:"#1d3f8a",stripes:0}},Ed=(i,e,t,n)=>{let s=i.a[0],r=i.a[1],a=i.a[2],o=1,l=1,c=1,h=1;i.s&&([o,l,c]=i.s,h=Math.min(o,l,c));let f=(e-s)/o,u=(t-r)/l,d=(n-a)/c,p=(i.b[0]-s)/o,b=(i.b[1]-r)/l,m=(i.b[2]-a)/c,g=p*p+b*b+m*m,x=g?Vh((f*p+u*b+d*m)/g,0,1):0,v=f-p*x,y=u-b*x,w=d-m*x;return(Math.sqrt(v*v+y*y+w*w)-(i.ra+(i.rb-i.ra)*x))*(i.s?Fh(h,1,.35):1)};function cl(i,e){return(t,n,s)=>{let r=9;for(let a of i){let o=Ed(a,t,n,s);if(o>r+a.k)continue;let l=Math.max(0,a.k-Math.abs(r-o))/a.k;r=Math.min(r,o)-l*l*a.k*.25}if(e){let a=e.c,o=e.r,l=Math.hypot((t-a[0])/o[0],(n-a[1])/o[1],(s-a[2])/o[2]);r=Math.max(r,-(l-1)*o[1])}return r}}function Oh(i,e){let t=[9,9,9],n=[-9,-9,-9];for(let s of i)for(let[r,a]of[[s.a,s.ra],[s.b,s.rb]])for(let o=0;o<3;o++)t[o]=Math.min(t[o],r[o]-a-e),n[o]=Math.max(n[o],r[o]+a+e);return[t,n]}function kh(i,e,t,n){let s=[0,1,2].map(b=>Math.ceil((t[b]-e[b])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=(b,m,g)=>b+r*(m+a*g);for(let b=0;b<o;b++)for(let m=0;m<a;m++)for(let g=0;g<r;g++)l[c(g,m,b)]=i(e[0]+g*n,e[1]+m*n,e[2]+b*n);let h=new Int32Array(l.length).fill(-1),f=[],u=[],d=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let b=0;b<o-1;b++)for(let m=0;m<a-1;m++)for(let g=0;g<r-1;g++){let x=[],v=0;for(let S=0;S<8;S++)x[S]=l[c(g+(S&1),m+(S>>1&1),b+(S>>2))],x[S]<0&&(v|=1<<S);if(!v||v===255)continue;let y=0,w=0,M=0,_=0;for(let[S,C]of d)if(x[S]<0!=x[C]<0){let A=x[S]/(x[S]-x[C]);y+=Fh(S&1,C&1,A),w+=Fh(S>>1&1,C>>1&1,A),M+=Fh(S>>2,C>>2,A),_++}h[c(g,m,b)]=f.length/3,f.push(e[0]+(g+y/_)*n,e[1]+(m+w/_)*n,e[2]+(b+M/_)*n)}let p=(b,m,g,x,v)=>{b<0||m<0||g<0||x<0||(v?u.push(b,g,m,m,g,x):u.push(b,m,g,m,x,g))};for(let b=1;b<o-1;b++)for(let m=1;m<a-1;m++)for(let g=1;g<r-1;g++){let x=l[c(g,m,b)]<0;x!==l[c(g+1,m,b)]<0&&p(h[c(g,m-1,b-1)],h[c(g,m,b-1)],h[c(g,m-1,b)],h[c(g,m,b)],!x),x!==l[c(g,m+1,b)]<0&&p(h[c(g-1,m,b-1)],h[c(g,m,b-1)],h[c(g-1,m,b)],h[c(g,m,b)],x),x!==l[c(g,m,b+1)]<0&&p(h[c(g-1,m-1,b)],h[c(g,m-1,b)],h[c(g-1,m,b)],h[c(g,m,b)],!x)}return{pos:new Float32Array(f),idx:u}}function Bh(i,e,t,n){let s=i.attributes.position,r=s.count,a=new Float32Array(r*3),o=new Float32Array(r),l=new Uint16Array(r*4),c=new Float32Array(r*4),h=.004;for(let f=0;f<r;f++){let u=s.getX(f),d=s.getY(f),p=s.getZ(f),b=Tn(t(u+h,d,p)-t(u-h,d,p),t(u,d+h,p)-t(u,d-h,p),t(u,d,p+h)-t(u,d,p-h)).normalize();a.set([b.x,b.y,b.z],f*3);let m=0,g=0,x={};for(let _ of e){let S=Math.max(0,Ed(_,u,d,p)),C=Math.exp(-S*90);m+=C*_.fur,g+=C;let A=Math.exp(-S*42);x[_.bone]=Math.max(x[_.bone]||0,A)}let v=G0[e===H0.mouse||e.some(_=>_.col==="ear")?"mouse":"cat"],y=Math.hypot(Math.abs(u)-v[0],d-v[1],p-v[2]);o[f]=(g?m/g:0)*$n(v[3]*1.05,v[3]*1.75,y);let w=Object.entries(x).sort((_,S)=>S[1]-_[1]).slice(0,4),M=w.reduce((_,S)=>_+S[1]**2,0)||1;w.forEach(([_,S],C)=>{l[f*4+C]=n.indexOf(_),c[f*4+C]=S*S/M})}return i.setAttribute("normal",new kt(a,3)),i.setAttribute("fur",new kt(o,1)),i.setAttribute("skinIndex",new kt(l,4)),i.setAttribute("skinWeight",new kt(c,4)),i}function hl(i){let e=new Mt;return e.setAttribute("position",new kt(i.pos,3)),e.setIndex(i.idx),e}function yd(i,e,t,n){let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*3),o=Object.fromEntries(["fur","dark","cream","pink","nose","ear"].map(u=>[u,new pe(t[u])])),l=t.kind==="cat",c=new pe,h=new pe;for(let u=0;u<s.count;u++){let d=s.getX(u),p=s.getY(u),b=s.getZ(u),m=r.getZ(u),g=0;c.setRGB(0,0,0);let x=null,v=9;for(let S of e){let C=Math.max(0,Ed(S,d,p,b)),A=Math.exp(-C*130);C<v&&(v=C,x=S),g+=A,h.copy(o[S.col==="ear"?m>.1?"ear":"fur":S.col]),c.r+=h.r*A,c.g+=h.g*A,c.b+=h.b*A}c.multiplyScalar(1/g);let y=js(d*9,p*9,b*9),w=js(d*60,p*60,b*60),M=0;if(x.col==="fur"||x.col==="ear"){if(l&&t.stripes){let C=/arm|fore|leg|shin/.test(x.bone),A=/tail/.test(x.bone),L=x.bone==="head";L?M=p>.93&&b>-.05?$n(.25,.75,Math.sin(d*105+(y-.5)*2))*$n(.93,.97,p):$n(.5,.9,Math.sin(p*85+y*4))*$n(.07,.14,Math.abs(d)):C?M=$n(.3,.8,Math.sin((p-Math.abs(d)*.4)*75+y*3)):A?M=$n(.1,.6,Math.sin((p*.7-b)*42)):M=$n(.25,.75,Math.sin(p*52+Math.abs(d)*14+y*4))*$n(.06,0,b),L&&b>.1&&Math.abs(d)>.05&&p<.9&&p>.84&&(M*=.3),A&&p>.76&&(M=1),c.lerp(o.dark,M*t.stripes*.85),L&&m>.25&&p>1&&Math.abs(d)>.085&&c.lerp(o.pink,.75)}else c.lerp(o.dark,$n(.05,-.12,b)*.55);let S=$n(.1,.06,Math.abs(d))*$n(.3,.7,m)*$n(.26,.34,p)*$n(.78,.7,p)*(/hips|spine|chest|neck/.test(x.bone)?1:0);c.lerp(o.cream,S)}let _=.82+w*.36;c.multiplyScalar(_),n&&Math.hypot((d-n.c[0])/n.r[0],(p-n.c[1])/n.r[1],(b-n.c[2])/n.r[2])<1.12&&c.setRGB(.13,.012,.015),a.set([c.r,c.g,c.b],u*3)}let f=i.clone();return f.setAttribute("color",new kt(a,3)),f}function _M(i,e,t,n){let[s,r]=Oh(e,.02),a=.0085,o=Math.ceil((r[1]-s[1])/a),l=Math.ceil((r[2]-s[2])/a),c=[],h=[],f=[],u=new Map,d=Ci[i],p=v=>d.find(y=>y[0]===v),b=["hips","spine","chest","neck","head"].map(p).map(v=>[v[3],v[4]-.045]),m=(v,y)=>{let w=v*4096+y;if(u.has(w))return u.get(w);let M=s[1]+v*a,_=s[2]+y*a,S=t(0,M,_);if(S>0){let B=(t(0,M+.003,_)-t(0,M-.003,_))/.006,Q=(t(0,M,_+.003)-t(0,M,_-.003))/(2*.003),j=B*B+Q*Q||1;M-=B*S/j,_-=Q*S/j,S=0}let C=-S,A=new pe,L=js(M*60,_*60,3),O=p("head")[3]+.075,N=M>p("head")[3]+.01,k=9;for(let K=0;K<4;K++){let[B,Q]=b[K],[j,ne]=b[K+1],ce=Vh(((M-B)*(j-B)+(_-Q)*(ne-Q))/((j-B)**2+(ne-Q)**2),0,1);k=Math.min(k,Math.hypot(M-B-(j-B)*ce,_-Q-(ne-Q)*ce))}C<.008?A.set("#e9b9a2"):C<.018?A.set("#e8c98d"):N&&Math.hypot(M-.93,_-.005)<.122?C<.034?A.set("#f1e8d2"):A.set(js(M*45,_*45,1)>.5?"#d99a9a":"#b86d72"):k<.02?A.set(Math.sin(M*170)>-.3?"#f1e8d2":"#a03030"):C>.045&&M<p("chest")[3]+.02?A.set(L>.55?"#c96a5e":L>.4?"#8d2f3a":"#6e1420"):A.set(L>.5?"#a01620":"#7d0d16");let q=c.length/3;return c.push(0,M,_),h.push(A.r,A.g,A.b),u.set(w,q),q};for(let v=0;v<o;v++)for(let y=0;y<l;y++){let w=s[1]+(v+.5)*a,M=s[2]+(y+.5)*a;if(t(0,w,M)<a*.3){let _=m(v,y),S=m(v+1,y),C=m(v,y+1),A=m(v+1,y+1);f.push(_,S,C,S,A,C)}}let g=hl({pos:new Float32Array(c),idx:f});g.setAttribute("color",new kt(new Float32Array(h),3)),Bh(g,e,t,n);let x=g.attributes.normal;for(let v=0;v<x.count;v++)x.setXYZ(v,1,0,0);return g}var Td={value:new pe("#5a0207")};function Hh(i,e,t,n={}){let s=new Nt({vertexColors:!0,roughness:e?.92:.8,metalness:0,side:t??Jn,...n});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,i,{uShell:{value:e}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
 totalEmissiveRadiance += vec3(1.6,.32,.03) * ember * uGlow;`)},s.customProgramCacheKey=()=>"skin"+(t??0)+(n.clippingPlanes?"c":""),s}var ms=(i,e=.6,t={})=>new Nt({color:i,roughness:e,...t}),vd={};function B0(i,e){let t=i+e;if(vd[t])return vd[t];let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.fillStyle=e?"#f3ecd8":"#efe9e2",s.fillRect(0,0,256,128),s.strokeStyle="rgba(170,40,30,.35)";for(let o=0;o<26;o++){s.beginPath();let l=o/26*6.28;s.moveTo(64+Math.cos(l)*60,64+Math.sin(l)*60),s.lineTo(64+Math.cos(l+.1)*34,64+Math.sin(l+.1)*34),s.stroke()}let r=s.createRadialGradient(64,64,4,64,64,e?33:30);r.addColorStop(0,i),r.addColorStop(.75,i),r.addColorStop(1,"#1a1206"),s.fillStyle=r,s.beginPath(),s.arc(64,64,e?33:30,0,7),s.fill(),s.fillStyle="#050304",s.beginPath(),e?s.ellipse(64,64,8,27,0,0,7):s.arc(64,64,22,0,7),s.fill();let a=new Kn(n);return a.colorSpace=Ot,vd[t]=a}function Ad(i){let e=new He,t=[];for(let c=0;c<=14;c++){let h=c/14;t.push(new ee(.128*(1-h)**.75+.012,h*.3))}let n=new xr(t,22),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getY(c),f=h/.3,u=f*f;s.setXYZ(c,s.getX(c)+u*.03+(js(s.getX(c)*30,h*30,1)-.5)*.012,h*(1-u*.55)+(js(h*25,s.getZ(c)*25,4)-.5)*.012,s.getZ(c)-u*.17)}n.computeVertexNormals();let r=new Ue(n,ms(i,.95));r.castShadow=!0,e.add(r);let a=(c,h)=>{let f=c.attributes.position,u=Tn(),d=c.attributes.normal;for(let p=0;p<f.count;p++){u.fromBufferAttribute(f,p);let b=(js(u.x*120+5,u.y*120,u.z*120)-.35)*h;f.setXYZ(p,u.x+d.getX(p)*b,u.y+d.getY(p)*b,u.z+d.getZ(p)*b)}return c.computeVertexNormals(),new Ue(c,ms("#f1ece2",1))},o=a(new fn(.132,.03,20,90),.034);o.rotation.x=Math.PI/2,o.castShadow=!0,e.add(o);let l=a(new et(.04,26,20),.03);return l.position.set(.03,.13,-.18),e.add(l),qs(e),e}function z0(i,e,t=.014){let n=e.clone().sub(i),s=n.length(),r=new He,a=Pi,o=new Ue(new at(t,t,s*.9,8),a);o.position.y=s/2,r.add(o);for(let l of[.03*s,s*.97])for(let c of[-1,1]){let h=new Ue(new et(t*1.25,8,6),a);h.position.set(c*t*.8,l,0),r.add(h)}return r.quaternion.setFromUnitVectors(Tn(0,1,0),n.normalize()),r.position.copy(i),r}var Pi=ms("#e9dfc6",.55,{emissive:"#e9dfc6",emissiveIntensity:.05}),RT=ms("#7a0a12",.3);function V0(i){let e=new ss(i,24,0),t=new Ro(1e-4,i,26,7),n=t.attributes.position,s=[];for(let r=0;r<n.count;r++){let a=Math.hypot(n.getX(r),n.getY(r))/i,o=new pe(a<.3?"#f1e8d2":a<.36?"#a03030":a>.9?"#e8b59c":js(n.getX(r)*90,n.getY(r)*90,2)>.5?"#9d1420":"#74101a");s.push(o.r,o.g,o.b),n.setZ(r,(1-a*a)*i*.28)}return e.dispose(),t.setAttribute("color",new Ve(s,3)),t.computeVertexNormals(),t}var Wh=new Nt({vertexColors:!0,roughness:.28,side:sn}),Md={};function ka(i){if(Md[i])return Md[i];let e=H0[i],t=Ci[i].map(u=>u[0]),n=cl(e,zh[i]),[s,r]=Oh(e,.02),a=Bh(hl(kh(n,s,r,.0165)),e,n,t),o=cl(Uh[i]),l=Oh(Uh[i],.015),c=Bh(hl(kh(o,...l,.011)),Uh[i],o,["jaw"]),h={blobs:e,order:t,geo:a,jaw:c,f:n,cut:_M(i,e,cl(e),t),bits:{}},f=(u,d,p=[])=>{let b=[...e.filter(d),...p],m=cl(b,u==="head"?zh[i]:null),g=Oh(b,.02),x=Bh(hl(kh(m,...g,.0165)),b,m,t);h.bits[u]={geo:x,blobs:b}};return f("head",u=>u.bone==="head"),f("arm",u=>/^(fore|hand)L/.test(u.bone)),f("leg",u=>/^(shin|foot|leg)L/.test(u.bone)),f("tail",u=>/^tail/.test(u.bone)),Md[i]=h}var Sd={},Gh=(i,e)=>{let t=i+e;if(Sd[t])return Sd[t];let n=Cr[i],s=ka(n.kind);return Sd[t]=e==="body"?yd(s.geo,s.blobs,n,zh[n.kind]):e==="jaw"?yd(s.jaw,Uh[n.kind],n):yd(s.bits[e].geo,s.bits[e].blobs,n,e==="head"?zh[n.kind]:null)},W0=()=>({uLen:{value:1},uGore:{value:0},uBurn:{value:0},uGlow:{value:1},uHole:{value:0},uSeam:{value:0},uHoleC:{value:Tn(0,.5,0)},uGoreC:Td});function q0(i,e,t,n={}){let s=i.kind==="cat",r=(y,w,M,_,S)=>(y.position.set(w-S[0],M-S[1],_-S[2]),y),a=Ci[i.kind].find(y=>y[0]==="head").slice(2),o=Ci[i.kind].find(y=>y[0]==="jaw").slice(2),l={eyes:[],lids:[],lidMat:null},[c,h,f,u]=G0[i.kind],d=new et(u,24,18),p=new et(u*1.09,20,10,0,Math.PI*2,0,Math.PI/2),b=ms(i.fur,.9);b.color.multiplyScalar(.62),l.lidMat=b,b.userData.c=b.color.clone();for(let y of[1,-1]){let w=new Ue(d,new dn({map:B0(i.iris,s),roughness:.12,clearcoat:1,clearcoatRoughness:.05,emissive:new pe(i.iris),emissiveMap:B0(i.iris,s),emissiveIntensity:.06}));r(w,y*c,h,f,a),w.rotation.set(-.04,y*(s?.16:.5),0);let M=new He;M.position.copy(w.position),w.position.set(0,0,0),M.add(w),e.add(M),w.userData.y0=w.rotation.y;let _=new Ue(p,b),S=new Ue(p,b),C=new He,A=new He;C.add(_),A.add(S),S.rotation.x=Math.PI,C.rotation.y=A.rotation.y=y*(s?.16:.45),M.add(C,A),l.eyes.push(w),l.lids.push({U:C,D:A,d:y})}let m=ms("#f4eedc",.25),g=(y,w,M,_,S,C,A,L)=>{let O=new Ue(new pi(S,C,8),m);r(O,w,M,_,A),L||(O.rotation.x=Math.PI),y.add(O)};if(s)for(let y of[1,-1]){g(e,y*.032,.817,.176,.009,.042,a),g(t,y*.024,.826,.165,.007,.03,o,1);for(let w of[.013,0])g(e,y*w,.824,.186,.005,.014,a)}else for(let y of[1,-1]){let w=new Ue(new lt(.017,.044,.008),ms("#efe0b0",.3));r(w,y*.0095,.783,.252,a),e.add(w)}let x=new Ue(new et(.03,14,10),ms("#b8434e",.35));x.scale.set(s?.95:.6,.35,1.8),r(x,0,s?.822:.792,s?.12:.16,o),t.add(x),l.tongue=x;let v=ms(s?"#f7f3ea":"#3a3330",.5);for(let y of[1,-1])for(let w=0;w<5;w++){let M=(s?.19:.15)*(.8+w%3*.12),_=new Ue(new at(6e-4,.0018,M,4),v),S=Tn(y,(w-2)*.14-.05,-.12+w%2*.12).normalize();_.quaternion.setFromUnitVectors(Tn(0,1,0),S),r(_,y*(s?.055:.035),(s?.855:.835)+(w-2)*.006,s?.185:.235,a),_.position.addScaledVector(S,M/2),e.add(_)}for(let y of[e,t]){let w=new He;for(let M of[...y.children])M.isMesh&&M!==x&&w.add(M);qs(w),y.add(w)}return l}var wd=9,Oa=class{constructor(e,t={}){let n=this.L=Cr[e],s=this.kind=n.kind,r=ka(s);this.look=e,this.root=new He,this.body=new He,this.root.add(this.body),this.size=(s==="cat"?.98:.6)*(t.size||1),this.body.scale.setScalar(this.size);let a=this.b={},o=Ci[s].map(([b,m,g,x,v])=>{let y=new Ds;y.name=b;let w=m&&Ci[s].find(M=>M[0]===m);return y.position.set(g-(w?w[2]:0),x-(w?w[3]:0),v-(w?w[4]:0)),a[b]=y,(m?a[m]:this.body).add(y),y.userData.rest=y.position.clone(),y});this.body.scale.setScalar(1),this.root.updateMatrixWorld(!0);let l=this.skel=new fr(o);this.body.scale.setScalar(this.size),this.u=W0(),this.planes=t.clip?[new ni]:null;let c=this.planes?{clippingPlanes:this.planes,clipShadows:!0}:{};this.meshes=[];let h=(b,m,g)=>{for(let x=0;x<=wd;x+=m?1:3){let v=m?new Ls(b,Hh(this.u,x/wd,void 0,c)):new Ue(b,Hh(this.u,x/wd,void 0,c));m&&(v.bind(l,new Ge),v.frustumCulled=!1),v.castShadow=x===0,v.receiveShadow=!0,g.add(v),this.meshes.push(v)}};h(Gh(e,"body"),!0,this.body);let f=Ci[s].find(b=>b[0]==="jaw"),u=new He;u.position.set(-f[2],-f[3],-f[4]),a.jaw.add(u),h(Gh(e,"jaw"),!1,u),this.face=q0(n,a.head,a.jaw),this.hat=Ad(n.hat);let d=s==="cat"?[0,1.048-.82,-.02]:[0,.97-.79,-.015];a.head.scale.setScalar(this.hs=s==="cat"?1.16:1.12),this.hat.position.set(...d),this.hat.rotation.set(-.16,0,.1),this.hat.scale.setScalar(s==="cat"?.8:.74),a.head.add(this.hat),this.planes&&(this.cut=new Ls(r.cut,new Nt({color:"#a89090",vertexColors:!0,roughness:.62,envMapIntensity:.5,side:sn})),this.cut.bind(l,new Ge),this.cut.frustumCulled=!1,this.body.add(this.cut),this.body.traverse(b=>{b.material&&!b.material.clippingPlanes&&b!==this.cut&&(b.material=b.material.clone(),b.material.clippingPlanes=this.planes)})),this.stumps={};let p=(b,m,g,x,v)=>{let y=new Ue(V0(x),Wh);y.position.set(...g),y.quaternion.setFromUnitVectors(Tn(0,0,1),Tn(...v).normalize()),y.visible=!1,a[m].add(y),this.stumps[b]=y};p("head","neck",[0,.035,0],.085,[0,1,.12]),p("armL","chest",[.14,.04,0],.056,[1,-.6,0]),p("armR","chest",[-.14,.04,0],.056,[-1,-.6,0]),this.bonesOnly=this.makeBones(s),this.bonesOnly.forEach(b=>b.visible=!1),this.tube=new Ue(new at(.105,.105,.34,28,1,!0),new Nt({color:"#7a0a12",roughness:.25,side:pn})),this.tube.rotation.x=Math.PI/2,this.tube.position.set(0,.06,0),this.tube.visible=!1,a.spine.add(this.tube),this.grip=new He,a.handR.add(this.grip),this.cur={},this.yaw=0,this.t=Math.random()*9,this.blink=2,this.lost={}}makeBones(e){let t=this.b,n=[],s=d=>{let p=Ci[e].find(b=>b[0]===d);return Tn(p[2],p[3],p[4])},r=(d,p,b)=>{let m=s(d),g=z0(Tn(0,0,0),(p instanceof P?p:s(p)).clone().sub(m),b);t[d].add(g),n.push(g)};for(let d of["L","R"])r("arm"+d,"fore"+d),r("fore"+d,"hand"+d,.012),r("leg"+d,"shin"+d,.017),r("shin"+d,"foot"+d,.013),r("foot"+d,s("foot"+d).add(Tn(0,-.02,.12)),.011),r("hand"+d,s("hand"+d).add(Tn(d==="L"?.04:-.04,-.05,.02)),.01);r("hips","spine",.02),r("spine","chest",.02),r("chest","neck",.02),r("neck","head",.018);for(let d=0;d<4;d++)r("tail"+d,"tail"+(d+1),.009);for(let d=0;d<4;d++){let p=new Ue(new fn(.092-d*.008,.009,6,22),Pi);p.rotation.x=Math.PI/2-.15,p.scale.set(1,.75,1),p.position.set(0,-.04+d*.035,.02),t.chest.add(p),n.push(p)}let a=cl([Rt("h",[0,.92,.01],null,.125,0,"fur",0),Rt("h",[0,.855,.1],[0,.85,.16],.06,.042,"fur",0)]),o=(d,p,b)=>Math.max(a(d,p,b),-(Math.hypot(Math.abs(d)-.056,p-.915,b-.125)-.042),-(Math.hypot(d,p-.872,b-.2)-.016)),l=e==="cat"?0:-.05,c=hl(kh(o,[-.16,.77,-.15],[.16,1.08,.24],.014));c.computeVertexNormals();let h=new Ue(c,Pi),f=Ci[e].find(d=>d[0]==="head");h.position.set(0,-f[3]+l,-f[4]),t.head.add(h),n.push(h),this.skullGeo=c;let u=z0(Tn(0,-.02,0),Tn(0,-.025,.11),.014);return t.jaw.add(u),n.push(u),n}lose(e){this.lost[e]=1,this.stumps[e]&&(this.stumps[e].visible=!0)}reset(){this.lost={},Object.values(this.stumps).forEach(e=>e.visible=!1),this.xray(!1),this.hat.visible=!0,this.tube.visible=!1,this.u.uBurn.value=0,this.u.uHole.value=0,this.u.uSeam.value=0,this.u.uLen.value=1,this.body.scale.setScalar(this.size),this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.root.visible=!0,this.root.rotation.set(0,0,0),this.cur={};for(let e in this.b)this.b[e].scale.setScalar(e==="head"?this.hs:1)}xray(e){this._x!==e&&(this._x=e,this.meshes.forEach(t=>t.visible=!e),this.face.eyes.forEach(t=>t.parent.visible=!e),this.bonesOnly.forEach(t=>t.visible=e))}hole(e){this.u.uHole.value=e,this.u.uHoleC.value.set(0,this.kind==="cat"?.555:.5,0),this.tube.visible=e>0}pose(e,t,n=16){this.t+=t;let s=this.cur,r=1-Math.exp(-n*t),a=this.t,o={hipY:0,hipX:0,hipY2:0,hipZ:0,spX:0,spY:0,spZ:0,chX:0,hdX:0,hdY:0,hdZ:0,jaw:0,lid:.3,tilt:0,aLx:0,aLz:-.55,aLy:0,eL:-.35,aRx:0,aRz:-.55,aRy:0,eR:-.35,lLx:0,lLz:0,kL:0,fL:0,lRx:0,lRz:0,kR:0,fR:0,tail:0,tlX:0,look:0};for(let d in o){let p=e[d]??o[d];s[d]=s[d]===void 0?p:s[d]+(p-s[d])*r}let l=this.b,c=(d,p,b=0,m=0)=>l[d].rotation.set(p,b,m),h=l.hips.userData.rest;l.hips.position.set(h.x,h.y+s.hipY,h.z),c("hips",s.hipX,s.hipY2,s.hipZ),c("spine",s.spX*.5,s.spY*.5,s.spZ*.5),c("chest",s.spX*.5+s.chX+Math.sin(a*2.2)*.015,s.spY*.5,s.spZ*.5),c("neck",s.hdX*.35,s.hdY*.35,s.hdZ*.3),c("head",s.hdX*.65,s.hdY*.65,s.hdZ*.7),c("jaw",s.jaw),c("armL",s.aLx,s.aLy,s.aLz),c("armR",s.aRx,-s.aRy,-s.aRz),c("foreL",s.eL),c("foreR",s.eR),c("legL",s.lLx,0,s.lLz),c("legR",s.lRx,0,-s.lRz),c("shinL",s.kL),c("shinR",s.kR),c("footL",s.fL),c("footR",s.fR);for(let d=0;d<5;d++)c("tail"+d,s.tlX*(d?.5:1)+Math.sin(a*3-d*.8)*.06,Math.sin(a*2.6-d*.7)*(.12+d*.06)*(1+s.tail*2));for(let d in this.lost)l[d==="head"?"head":d].scale.setScalar(.001);this.face.lidMat.color.copy(this.face.lidMat.userData.c).multiplyScalar(1-.96*this.u.uBurn.value),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*4);let f=e.shut||this.blink<0&&!e.wide?1:0,u=f?0:1-Vh(s.lid,0,1);for(let{U:d,D:p,d:b}of this.face.lids)d.rotation.x=-u*1.25+.08,d.rotation.z=s.tilt*b,p.rotation.x=u*.85;for(let d of this.face.eyes)d.rotation.y=d.userData.y0+s.look*.4;this.face.tongue&&(this.face.tongue.scale.z=e.tongue?3:1.8)}clipTo(e){this.root.updateMatrixWorld(!0);let t=this.body.matrixWorld,n=Tn(e,0,0).transformDirection(t),s=Tn(0,0,0).applyMatrix4(t);this.planes[0].setFromNormalAndCoplanarPoint(n,s)}copyPose(e){for(let t in e.b)this.b[t].quaternion.copy(e.b[t].quaternion),this.b[t].position.copy(e.b[t].position);this.u.uGore.value=e.u.uGore.value}};function X0(i,e){let t=new He,n=Cr[i],s=ka(n.kind),r=Gh(i,e);r.computeBoundingBox();let a=r.boundingBox.getCenter(Tn()),o=W0(),l=new He;o.uGore.value=.45,l.position.copy(a).negate();for(let f=0;f<=4;f++){let u=new Ue(r,Hh(o,f/4));u.castShadow=!f,l.add(u)}t.add(l);let c=(f,u,d,p,b)=>{let m=new Ue(V0(p),Wh);m.position.set(f,u,d),m.quaternion.setFromUnitVectors(Tn(0,0,1),Tn(...b).normalize()),l.add(m)},h=n.kind==="cat";if(e==="head"){let f=new He,u=new He,d=Ci[n.kind].find(g=>g[0]==="head"),p=Ci[n.kind].find(g=>g[0]==="jaw");f.position.set(d[2],d[3],d[4]),u.position.set(p[2],p[3],p[4]),l.add(f,u);let b=q0(n,f,u);for(let{U:g,D:x,d:v}of b.lids)g.rotation.x=-.95,g.rotation.z=-.25*v,x.rotation.x=.8;b.eyes.forEach((g,x)=>g.rotation.y+=x?.5:-.5),b.tongue.scale.z=3,u.rotation.x=.5;let m=new He;m.position.copy(u.position).negate(),u.add(m);for(let g=0;g<3;g++)m.add(new Ue(Gh(i,"jaw"),Hh(o,g/3)));c(0,h?.79:.75,.01,.08,[0,-1,-.1])}else e==="arm"?c(h?.235:.21,h?.568:.54,.02,.042,[-.7,.7,0]):e==="leg"?c(.085,h?.4:.34,0,.07,[0,1,0]):c(0,h?.37:.28,-.06,.042,[0,0,1]);return t.scale.setScalar(h?.98:.6),t.userData.look=i,t}var yM=[696,543,390,237],xt=i=>(i-640)/100,Tt=i=>(696-i)/100,zt=-1.46,Ir=.55,Pr=-.16,Me=(i,e)=>i+Math.random()*(e-i),ul=i=>i[Math.random()*i.length|0],Ct=(i,e,t)=>new P(i,e,t),vM=["#780a0e","#66060a","#8a0d12","#560408"],j0=["#ff7fa8","#ffd166","#6fe0b0","#7cc8f0","#ffffff"],Nd=[],Rd=yM.map(Tt),Cd=(i,e,t)=>{if(t>Ir)return Pr;for(let n=3;n>=0;n--)if(e>=Rd[n]-.05&&Math.abs(i)<(n===3?5.6:6)){if(t>-.3&&t<.32&&Nd.some(s=>s[0]===n&&i>s[1]&&i<s[2]))continue;return Rd[n]}return Pr};function MM(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#fff";for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=s*256+128,a=n*256+(n===3?62:128),o=n===3?38:Me(44,60);e.beginPath();for(let l=0;l<=40;l++){let c=l/40*6.283,h=o*(1+.22*Math.sin(c*3+s*2+n)+.16*Math.sin(c*7+s)+Me(-.06,.06));e.lineTo(r+Math.cos(c)*h,a+Math.sin(c)*h)}e.fill();for(let l=0;l<26;l++){let c=Me(0,6.28),h=Me(o,n===3?58:112),f=Me(1.5,9)*(1.3-h/130);e.beginPath(),e.ellipse(r+Math.cos(c)*h,a+Math.sin(c)*h,Math.max(.8,f*1.5),Math.max(.8,f),c,0,7),e.fill(),Math.random()<.4&&(e.lineWidth=f*.8,e.strokeStyle="#fff",e.beginPath(),e.moveTo(r+Math.cos(c)*o*.8,a+Math.sin(c)*o*.8),e.lineTo(r+Math.cos(c)*h,a+Math.sin(c)*h),e.stroke())}if(n===3)for(let l=0;l<6;l++){let c=r+Me(-34,34),h=Me(40,150),f=Me(3,7);e.beginPath(),e.roundRect(c-f/2,a,f,h,f/2),e.fill(),e.beginPath(),e.arc(c,a+h,f*.85,0,7),e.fill()}}let t=new Kn(i);return t.anisotropy=4,t}var Xh=new Ge,jh=new _n,K0=Ct(1,1,1),qh=Ct(0,0,0),Kh=Ct(0,1,0),Pd=new pe,Id=class{constructor(e,t=900){this.max=t,this.n=0,this.live=[];let n=new Rn(1,1);this.cell=new di(new Float32Array(t*2),2),n.setAttribute("cell",this.cell);let s=new Nt({alphaMap:MM(),transparent:!0,depthWrite:!1,roughness:.22,envMapIntensity:1.6,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = (uv + cell) * .25;`)},this.mesh=new jn(n,s,t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.setColorAt(0,Pd.set("#fff")),this.mesh.renderOrder=2,e.add(this.mesh)}add(e,t,n,s,r={}){let a=this.n++%this.max,o=r.wall;this.mesh.count=Math.min(this.n,this.max),this.cell.setXY(a,Math.random()*4|0,o?0:1+(Math.random()*3|0)),this.cell.needsUpdate=!0,jh.setFromUnitVectors(Ct(0,0,1),t);let l=jh.clone().multiply(new _n().setFromAxisAngle(Ct(0,0,1),o?0:Me(0,6.28)));this.mesh.setColorAt(a,Pd.set(s)),this.mesh.instanceColor.needsUpdate=!0;let c={i:a,p:e.clone().addScaledVector(t,.003+a%40*12e-5),q:l,s:n,grow:r.grow||.12,t:0,wall:o};this.live=this.live.filter(h=>h.i!==a),this.live.push(c),this.place(c)}place(e){let t=Math.min(1,e.t/e.grow),n=1-(1-t)**3,s=e.s*(e.wall?1:.25+.75*n),r=e.s*(.35+.65*n);qh.copy(e.p),e.wall&&(qh.y+=(e.s-r)*.25*1),Xh.compose(qh,e.q,K0.set(s,r,1)),this.mesh.setMatrixAt(e.i,Xh),this.mesh.instanceMatrix.needsUpdate=!0}update(e){for(let t of this.live)t.t+=e,this.place(t);this.live=this.live.filter(t=>t.t<t.grow)}clear(){this.n=0,this.live=[],this.mesh.count=0}},Ld=class{constructor(e,t,n=1400){this.fx=t,this.max=n,this.p=[],this.mesh=new jn(new ks(1,1),new Nt({roughness:.12}),n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.setColorAt(0,Pd.set("#fff")),e.add(this.mesh)}add(e,t,n,s){this.p.length>=this.max&&this.p.shift(),this.p.push({p:e,v:t,r:n,c:new pe(s),col:s,life:5})}update(e){let t=this.fx;for(let s of this.p){let r=s.p.y;if(s.v.y-=11*e,s.p.addScaledVector(s.v,e),s.life-=e,s.p.z<zt&&s.p.y>0&&Math.abs(s.p.x)<6&&s.p.y<6)s.life=0,Math.random()<.75&&t.decals.add(Ct(s.p.x,s.p.y,zt+.004),Ct(0,0,1),s.r*Me(18,34),s.col,{wall:s.r>.02,grow:s.r>.02?Me(1,4):.1});else{let a=Cd(s.p.x,r,s.p.z);s.p.y<=a&&s.v.y<0&&(s.life=0,Math.random()<.85&&t.decals.add(Ct(s.p.x,a,s.p.z),Kh,s.r*Me(16,32),s.col))}}this.p=this.p.filter(s=>s.life>0);let n=0;for(let s of this.p){let r=s.v.length(),a=1+Math.min(2.6,r*.3);jh.setFromUnitVectors(Kh,qh.copy(s.v).normalize()),Xh.compose(s.p,jh,K0.set(s.r,s.r*a,s.r)),this.mesh.setMatrixAt(n,Xh),this.mesh.setColorAt(n,s.c),n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Dd=class{constructor(e,t=1600){this.max=t,this.p=[];let n=new Fo,s=new Rn(2,2);n.index=s.index,n.setAttribute("position",s.attributes.position),this.a=["a0","a1","a2"].map(r=>{let a=new di(new Float32Array(t*4),4);return a.setUsage(pf),n.setAttribute(r,a),a}),this.g=n,this.mesh=new Ue(n,new $t({transparent:!0,depthWrite:!1,blending:Ic,blendSrc:Lc,blendDst:ko,uniforms:{uT:{value:0}},vertexShader:"attribute vec4 a0,a1,a2; varying vec2 u; varying vec4 c; varying vec4 k; void main(){ u=position.xy; c=a1; k=a2; float s=sin(a2.x), o=cos(a2.x); vec4 m=viewMatrix*vec4(a0.xyz,1.); m.xy += mat2(o,s,-s,o)*(position.xy*vec2(a0.w, a0.w*a2.w)); gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 u; varying vec4 c; varying vec4 k; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ float r=length(u); if(r>1.) discard; float a; if(k.z<.5){ float w=n(u*2.2+k.y)*.6+n(u*5.+k.y*2.)*.4; a=smoothstep(1.,.15,r+(w-.5)*.9); } else a=pow(1.-r,2.2); a*=c.a; gl_FragColor=vec4(c.rgb*a*(k.z<.5?(.7+.5*n(u*3.+k.y)):1.), k.z<.5?a:0.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}add(e,t,n){this.p.length>=this.max&&this.p.shift(),this.p.push({p:e,v:t,r:.2,grow:.6,life:1,drag:2,g:0,add:0,a:.8,ys:1,col:[.3,.3,.3],...n,t:0,rot:Me(0,6.28),seed:Me(0,50),spin:Me(-1,1)})}update(e){let t=0,[n,s,r]=this.a;for(let a of this.p){a.t+=e;let o=Math.exp(-a.drag*e);a.v.multiplyScalar(o),a.v.y+=a.g*e,a.p.addScaledVector(a.v,e),a.r+=a.grow*e,a.rot+=a.spin*e}this.p=this.p.filter(a=>a.t<a.life);for(let a of this.p){let o=a.t/a.life,l=Math.min(1,o*12)*(1-o)**(a.add?1.1:1.6),c=a.cool?[a.col[0],a.col[1]*(1-o*.75),a.col[2]*(1-o)]:a.col;n.setXYZW(t,a.p.x,a.p.y,a.p.z,a.r),s.setXYZW(t,c[0],c[1],c[2],a.a*l),r.setXYZW(t,a.rot,a.seed,a.add?1:0,a.ys),t++}this.g.instanceCount=t;for(let a of this.a)a.needsUpdate=!0}},On=(i,e=.5,t={})=>new Nt({color:i,roughness:e,...t}),gs={},SM=(i,e)=>{let t=new Ue(i,e);return t.castShadow=!0,t};function wM(i,e){let t=new He,n=(l,c,h=0,f=0,u=0,d)=>{let p=SM(l,c);return p.position.set(h,f,u),d&&d(p),t.add(p),p},s=gs.meat||=On("#8e1420",.25),r=gs.fat||=On("#e8c9a0",.4),a=gs.gut||=On("#c0606a",.22),o=gs.white||=On("#f6f0e6",.15);if(/^(head|arm|leg|tail)$/.test(i))return X0(e||"ginger",i);if(i==="bone"){n(new at(.016,.016,.2,8),Pi);for(let l of[-.1,.1])for(let c of[-.017,.017])n(new et(.024,10,8),Pi,c,l)}else if(i==="ribs"){n(new at(.014,.014,.22,8),Pi);for(let l=0;l<4;l++)n(new fn(.085,.01,6,18,4.6),Pi,0,-.08+l*.05,.07,c=>{c.rotation.set(Math.PI/2,0,.8)});n(new et(.05,10,8),s,0,0,.04)}else if(i==="eye")n(new et(.045,18,14),o),n(new et(.026,14,10),On("#b59a10",.1),0,0,.026),n(new et(.013,10,8),On("#050303",.1),0,0,.043),n(new _r(new Us([Ct(0,0,-.04),Ct(.02,.01,-.08),Ct(-.01,-.01,-.13)]),10,.009,6),s);else if(i==="guts"){let l=[];for(let c=0;c<16;c++)l.push(Ct(Math.sin(c*1.7)*.07+c*.012-.09,Math.cos(c*2.1)*.045,Math.sin(c*1.1+1)*.06));n(new _r(new Us(l),80,.024,8),a)}else if(i==="steak")n(new at(.085,.08,.03,20),s,0,0,0,l=>l.scale.z=.75),n(new fn(.08,.012,8,26),r,0,0,0,l=>{l.rotation.x=Math.PI/2,l.scale.y=.75}),n(new at(.018,.018,.034,12),Pi,.03,0,0);else if(i==="sausage")for(let l=0;l<3;l++)n(new mr(.03,.1,6,12),gs.saus||=On("#a8573f",.3),-.13+l*.13,Math.abs(l-1)*-.02,0,c=>c.rotation.z=Math.PI/2+(l-1)*.4);else if(i==="hat"){let l=Ad(e||"#8e1018");t.add(l),l.position.y=-.05}else if(i==="skull"){n(new et(.12,18,14),Pi),n(new lt(.1,.06,.1),Pi,0,-.09,.06);for(let l of[-.045,.045])n(new et(.033,12,10),On("#120a08",1),l,-.005,.1)}else if(i==="ash")n(new ks(Me(.03,.07),0),gs.ash||=On("#15120f",1));else if(i==="ice")n(new ks(.05,0),gs.ice||=On("#cfeaff",.05,{transparent:!0,opacity:.7}));else if(i==="candy"){let l=ul(j0);n(new et(.055,16,12),On(l,.15));for(let c of[-1,1])n(new pi(.04,.06,10),On(l,.3),c*.075,0,0,h=>h.rotation.z=c*Math.PI/2)}else if(i==="cane"){let l=document.createElement("canvas");l.width=64,l.height=8;let c=l.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,64,8),c.fillStyle="#c4101c";for(let u=0;u<8;u++)c.fillRect(u*8,0,4,8);let h=new Kn(l);h.colorSpace=Ot;let f=[Ct(0,-.13,0),Ct(0,.08,0)];for(let u=1;u<=6;u++)f.push(Ct(-.05+Math.cos(u/6*Math.PI)*.05,.08+Math.sin(u/6*Math.PI)*.05,0));n(new _r(new Us(f),40,.018,10),gs.cane||=On("#fff",.15,{map:h}))}else if(i==="bauble")n(new et(.06,20,16),On(ul(["#a01018","#c8952c","#1c5c9c"]),.08,{metalness:.7})),n(new at(.016,.016,.02,10),On("#c8a040",.3,{metalness:1}),0,.065);else for(let l=0;l<6;l++)n(new ks(Me(.03,.06),1),gs.fluff||=On("#fbf7f2",1),Me(-.05,.05),Me(-.03,.03),Me(-.05,.05));return t}var EM={head:.15,hat:.06,bone:.025,ash:.03,eye:.045},Yh=class{constructor(e){this.scene=e,this.decals=new Id(e),this.drops=new Ld(e,this),this.puffs=new Dd(e),this.bits=[],this.pool={},this.words=[],this.lights=[0,1,2].map(()=>{let t=new Gn("#ffb060",0,9,1.4);return e.add(t),{l:t,t:0,d:1,i:0}}),this.shake=0,this.later=[]}col(){return Opt.nice?ul(j0):ul(vM)}reset(){this.drops.p=[],this.puffs.p=[];for(let e of this.bits)this.free(e);this.bits=[],this.words=[],this.later=[],this.decals.clear(),Td.value.set(Opt.nice?"#ff9cc4":"#5a0207"),Wh.color.set(Opt.nice?"#ffd9e8":"#ffffff")}blood(e,t,n=20,s={}){let r=s.s||1;n>=40&&this.splash(e,t,n*r,s);for(let a=0;a<n;a++){let o=s.dir!==void 0?s.dir+Me(-1,1)*(s.spread??.5):Me(0,6.28),l=Me(.25,1)*(s.v||420)/100;this.drops.add(Ct(xt(e)+Me(-.04,.04),Tt(t)+Me(-.04,.04),(s.z||0)+Me(-.06,.06)),Ct(Math.cos(o)*l,-Math.sin(o)*l+(s.lift||0)/100,Me(-1,.3)*Math.min(1.9,s.zv??1.6)*Math.min(1,l/3)),Me(.008,.03)*r*(Math.random()<.12?1.6:1),this.col())}}splash(e,t,n,s={}){let r=Math.min(1.5,(s.v||420)/480),a=s.dir===void 0?0:Math.cos(s.dir),o=s.dir===void 0?0:-Math.sin(s.dir),l=xt(e),c=Tt(t);if(!(Math.abs(l)>5.9))for(let h=0;h<Math.min(26,n/5);h++){let f=Me(0,1),u=l+a*f*r+(Me(-1,1)+Me(-1,1))*.34*r,d=c+o*f*.5*r+(Me(-1,1)+Me(-1,1))*.22*r,p=Rd.findLast(m=>c>m-.1)??0;if(d<p+.05||d>p+1.32)continue;let b=Math.random()<.35;this.later.push({t:.1+f*.22,p:Ct(u,d,zt+.012),s:b?Me(.45,.95):Me(.12,.38),big:b,c:this.col()})}}pool_(e,t,n=.5,s=0){let r=Cd(xt(e),Tt(t)+.05,s);this.decals.add(Ct(xt(e),r,s),Kh,n*3.6,this.col(),{grow:3.2})}gib(e,t,n,s={}){Opt.nice&&!/^(hat|ash|ice|candy|cane|bauble|stuffing|head)$/.test(e)&&(e=ul(["candy","cane","bauble","stuffing","candy"]));let r=e+(s.data||""),a=(this.pool[r]||=[]).pop()||(()=>{let l=wM(e,s.data);return/^(head|arm|leg|tail)$/.test(e)||qs(l),l})();this.scene.add(a),a.visible=!0;let o={key:r,o:a,p:Ct(xt(t),Tt(n),(s.z||0)+Me(-.05,.1)),v:Ct((s.vx??Me(-330,330))/100,-(s.vy??Me(-720,-260))/100,s.vz??Me(-.9,1.3)),w:Ct(Me(-9,9),Me(-9,9),Me(-9,9)),r:EM[e]||.04,t:0,life:s.life||14,n:0,drip:!Opt.nice&&!/hat|bone|skull|ash|ice/.test(e),s:s.s||1};return a.userData.base??=a.scale.x,a.scale.setScalar(a.userData.base*o.s),a.rotation.set(Me(0,6),Me(0,6),Me(0,6)),this.bits.push(o),this.bits.length>64&&this.free(this.bits.shift()),o}free(e){this.scene.remove(e.o),this.pool[e.key].push(e.o)}gibs(e,t,n,s=10,r={}){let a=Cr[e].kind==="mouse",o=a?["arm","leg","bone","eye","guts","tail","steak","bone"]:["arm","leg","eye","guts","bone","steak","ribs","tail","arm","leg","eye","bone","guts","steak"];for(let l=0;l<s;l++){let c=o[l%o.length];this.gib(c,t+Me(-12,12),n+Me(-25,12),{...r,data:/arm|leg|tail/.test(c)?e:void 0,s:a&&!/arm|leg|tail/.test(c)?.6:1})}}puff(e,t,n=10,s={}){for(let r=0;r<n;r++){let a=Me(0,6.28),o=Me(.2,1)*(s.v||120)/100;this.puffs.add(Ct(xt(e)+Me(-.08,.08),Tt(t)+Me(-.08,.08),(s.z??.1)+Me(-.15,.15)),Ct(Math.cos(a)*o,Math.sin(a)*o+(s.up||30)/100,Me(-.5,.5)*o),{r:Me(.05,.14)*(s.r||1),grow:Me(.2,.5)*(s.r||1),life:Me(.5,1.3)*(s.life||1),col:s.col||[.1,.09,.085],a:s.a||.55,add:s.add||0,cool:s.cool,g:s.g??.4})}}fire(e,t,n=1,s={}){for(let r=0;r<n;r++)this.puffs.add(Ct(xt(e)+Me(-1,1)*(s.w||.1),Tt(t),(s.z||0)+Me(-.08,.08)),Ct((s.vx||0)/100+Me(-.2,.2),Me(.5,1.5)*(s.up||1),(s.vz||0)+Me(-.15,.15)),{r:Me(.07,.15)*(s.r||1),grow:-.03,life:Me(.25,.6),add:1,cool:1,col:[3.2,1.25,.3],a:.8,drag:1,ys:1.5})}spark(e,t,n=10,s={}){for(let r=0;r<n;r++){let a=Me(0,6.28),o=Me(.3,1)*(s.v||380)/100;this.puffs.add(Ct(xt(e),Tt(t),s.z??.1),Ct(Math.cos(a)*o,Math.sin(a)*o,Me(-.6,.6)*o),{r:Me(.012,.03),grow:0,life:Me(.25,.8),add:1,col:s.col||[5,2.6,.8],a:1,drag:1.4,g:-7})}}flash(e,t,n=40,s=.3,r="#ffb060",a=.5){let o=this.lights.reduce((l,c)=>l.i*l.t<c.i*c.t?l:c);o.l.color.set(r),o.l.position.set(xt(e),Tt(t),a),o.i=n,o.t=1,o.d=s}boom(e,t,n=1){Sfx.boom(),this.flash(e,t,90*n,.45),this.shake=Math.max(this.shake,.22*n);for(let s=0;s<26*n;s++)this.puffs.add(Ct(xt(e),Tt(t),Me(-.1,.3)),Ct(Me(-1,1),Me(-.6,1.2),Me(-.6,.9)).normalize().multiplyScalar(Me(1,5.5)*n),{r:Me(.12,.26)*n,grow:.5,life:Me(.25,.6),add:1,cool:1,col:[4.5,1.8,.5],a:.9,drag:5});this.puff(e,t,26*n,{v:330*n,up:90,r:2*n,life:1.6,a:.6}),this.spark(e,t,40*n,{v:800})}word(e,t,n,s={}){this.words.push({s:e,x:t,y:n,t:0,life:s.life||1.3,size:s.size||40,col:s.col||"#f3e3c0",still:s.still}),this.words.length>6&&this.words.shift()}update(e){for(let t of this.later)(t.t-=e)<=0&&this.decals.add(t.p,Ct(0,0,1),t.s,t.c,{wall:t.big,grow:t.big?Me(1.2,4):.1});this.later=this.later.filter(t=>t.t>0),this.drops.update(e),this.decals.update(e),this.puffs.update(e),this.shake=Math.max(0,this.shake-e*.55);for(let t of this.lights)t.t=Math.max(0,t.t-e/t.d),t.l.intensity=t.i*t.t*t.t;for(let t of this.bits){if(t.t+=e,!t.rest){let n=t.p.y;t.v.y-=12*e,t.p.addScaledVector(t.v,e),t.o.rotation.x+=t.w.x*e,t.o.rotation.y+=t.w.y*e,t.o.rotation.z+=t.w.z*e,t.p.z<zt+t.r&&t.p.y<6&&(t.p.z=zt+t.r,t.v.z*=-.4,t.drip&&t.n<2&&this.decals.add(Ct(t.p.x,t.p.y,zt+.004),Ct(0,0,1),Me(.2,.4),this.col(),{wall:1,grow:2})),Math.abs(t.p.x)>5.9&&n>0&&t.p.z<Ir&&(t.p.x=Math.sign(t.p.x)*5.9,t.v.x*=-.5);let s=Cd(t.p.x,n,t.p.z)+t.r;t.p.y<s&&t.v.y<0&&(t.p.y=s,t.v.y*=-.36,t.v.x*=.62,t.v.z*=.62,t.w.multiplyScalar(.45),t.n++<2&&t.drip&&(this.decals.add(Ct(t.p.x,s-t.r,t.p.z),Kh,Me(.12,.28),this.col()),t.n===1&&Math.random()<.35&&Sfx.splat()),(t.n>5||Math.abs(t.v.y)<.25)&&(t.rest=1)),t.drip&&t.n<1&&Math.random()<e*22&&this.drops.add(t.p.clone(),t.v.clone().multiplyScalar(.3),Me(.006,.016),this.col())}t.o.position.copy(t.p),t.life-t.t<.6&&t.o.scale.setScalar(Math.max(.001,t.o.userData.base*t.s*(t.life-t.t)/.6))}this.bits=this.bits.filter(t=>t.t<t.life||(this.free(t),!1));for(let t of this.words)t.t+=e;this.words=this.words.filter(t=>t.t<t.life)}};var it=[696,543,390,237],Lr=[{x:330,a:0},{x:960,a:0},{x:150,a:1},{x:660,a:1},{x:1130,a:1},{x:420,a:2},{x:880,a:2}],Ks=[{x:84,f:0},{x:1204,f:2}],Ba=i=>i===3?[150,1130]:[62,1218],Dr=[{id:"cannon",f:3,x:215,zone:[330,1130],cool:17,delay:.15,on:.9,name:"CANNON",how:"holed"},{id:"bath",f:2,x:790,zone:[915,1105],cool:12,delay:.5,on:.5,name:"BATH TIME",how:"zap"},{id:"fire",f:1,x:455,zone:[180,355],cool:11,delay:.12,on:.8,name:"GAS TAP",how:"burnt"},{id:"lamp",f:1,x:1045,zone:[735,870],cool:13,delay:.3,on:.1,name:"CHANDELIER",how:"lamped"},{id:"grind",f:0,x:665,zone:[760,885],cool:12,delay:.08,on:.6,name:"TRAPDOOR",how:"minced"}];var Vn=(i,e,t)=>new P(i,e,t),ct=(i,e)=>i+Math.random()*(e-i),TM={},Ze=(i,e=.6,t={})=>TM[i+e+JSON.stringify(t)]||=new Nt({color:i,roughness:e,...t}),st=it.map(Tt),fl=1.37,ye=(i,e,t=0,n=0,s=0,r=!0)=>{let a=new Ue(i,e);return a.position.set(t,n,s),a.castShadow=r,a.receiveShadow=!0,a},AM=["#ff2a18","#ffb020","#28d060","#2a7cff","#ff4ab0"];function Y0(i=70,e=.3,t=.055){let n=[],s=[],r=[],a=(l,c,h)=>{let f=n.length/3;n.push(...l,...c,...h),s.push(f,f+1,f+2)};for(let l=0;l<i;l++){let c=l/i,h=l*2.4,f=t*(1.1-c*.55)*ct(.8,1.15),u=Vn(0,0,c*e),d=Vn(Math.cos(h)*.8,Math.sin(h)*.55+.12,.75).normalize().multiplyScalar(f),p=Vn(-Math.sin(h),Math.cos(h),0).multiplyScalar(.0042);a([u.x-p.x,u.y-p.y,u.z],[u.x+p.x,u.y+p.y,u.z],[u.x+d.x,u.y+d.y,u.z+d.z]);let b=ct(.7,1.2);for(let m=0;m<3;m++)r.push(b*(m===2?1.25:.75),b,b)}a([-.004,0,0],[.004,0,0],[0,0,e]);for(let l=0;l<3;l++)r.push(1.6,.7,.4);let o=new Mt;return o.setAttribute("position",new Ve(n,3)),o.setAttribute("color",new Ve(r,3)),o.setIndex(s),o.computeVertexNormals(),o}var J0=new Nt({color:"#1f4a2a",vertexColors:!0,roughness:.75,side:sn}),Fd=class{constructor(){this.l=[]}add(e,t,n,s=.017){this.l.push([e,t,n,s,this.l.length])}build(e){let t=this.m=new jn(new et(1,10,8),new Vt({toneMapped:!0}),this.l.length),n=new Ge;this.c=this.l.map((s,r)=>new pe(AM[r%5])),this.l.forEach(([s,r,a,o],l)=>{n.makeScale(o,o*1.4,o).setPosition(s,r,a),t.setMatrixAt(l,n),t.setColorAt(l,this.c[l])}),t.frustumCulled=!1,e.add(t)}update(e,t){let n=new pe;for(let s=0;s<this.l.length;s++){let r=Math.sin(e*2.3+s*2.1)>-.35?1:.12;this.m.setColorAt(s,n.copy(this.c[s]).multiplyScalar((r*3.4+.1)*t))}this.m.instanceColor.needsUpdate=!0}},RM=()=>new $t({transparent:!0,depthWrite:!1,blending:Sr,side:sn,uniforms:{t:{value:0},k:{value:1},s:{value:Math.random()*9}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float t,k,s; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 p=u; float w=n(vec2(p.x*4.+s,p.y*3.-t*2.6))*.65+n(vec2(p.x*9.,p.y*7.-t*4.5+s))*.35; float e=1.-abs(p.x-.5)*2.; float a=smoothstep(.0,.55,e*(1.15-p.y)*1.5+(w-.62)*1.3-p.y*.75); vec3 c=mix(vec3(.9,.1,.01),vec3(2.0,1.0,.28),smoothstep(.2,.95,a)); gl_FragColor=vec4(c*a*k,a); }"}),Jh=class{constructor(e){this.s=e,this.t=0,this.con={},this.lamps=[],this.bulbs=new Fd,this.spin=[],this.sprigs=[],this.sprigs2=[],this.dim=1,this.shell(),this.lights(),this.ladders(),this.kitchen(),this.living(),this.bedroom(),this.attic(),this.outside(),this.garlands(),this.levers();let t=Y0(),n=new jn(t,J0,this.sprigs.length);this.sprigs.forEach((r,a)=>n.setMatrixAt(a,r)),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,e.add(n);let s=new jn(Y0(34),J0,this.sprigs2.length);this.sprigs2.forEach((r,a)=>s.setMatrixAt(a,r)),s.receiveShadow=!0,s.frustumCulled=!1,e.add(s);for(let r of[this.gun,this.duck,this.radio,this.chandO,this.lantern,this.wheel,this.water,this.puddle,this.flakes,...this.flaps,...this.flames,...this.lev.flatMap(a=>[a.arm,a.lamp]),...this.lamps.map(a=>a.b).filter(Boolean)])[this.gun,this.radio,this.chandO,this.lantern].includes(r)&&qs(r),r.userData.dyn=1;this.stats=qs(e,{floors:st}),this.bulbs.build(e)}add(e,t=0,n=0,s=0){return e.position.set(t,n,s),this.s.add(e),e}shell(){let e=this.s,t=cn("wood_table_001",.8),n=Ze("#e9e0d0",.5),s=[cn("floor_tiles_06",1.3,{rough:.55}),cn("herringbone_parquet",1.5,{rough:.55}),cn("wood_floor_worn",1.5,{rough:.7}),cn("old_wood_floor",1.6,{tint:"#d8c4ae"})],r=Dr.find(b=>b.id==="grind").zone.map(xt);for(let b=0;b<4;b++){let m=st[b]-.07,g=b===3?5.75:6,x=Lr.filter(y=>y.a+1===b).map(y=>[xt(y.x)-.27,xt(y.x)+.27]);b===0&&x.push(r),x.sort((y,w)=>y[0]-w[0]),x.forEach(y=>Nd.push([b,...y])),e.add(en(g*2,.14,1.2,s[b],0,m,-.9)),e.add(en(g*2,.14,.23,s[b],0,m,.435));let v=-g;for(let[y,w]of[...x,[g,g]])y-v>.01&&e.add(en(y-v,.14,.62,s[b],(y+v)/2,m,.01)),v=w;e.add(en(g*2+.1,.16,.035,Ze("#e7dcc6",.45),0,m,Ir+.012)),b&&e.add(en(g*2,.03,2,Ze("#cfc4b0",.9),0,m-.085,-.5,{cast:!1}))}let a=(b,m,g,x,v,y=zt-.05)=>e.add(en(m-b,x-g,.1,v,(b+m)/2,(g+x)/2,y)),o=(b,m,g,x,v)=>{a(b,m,st[g],st[g]+x,v,zt-.035),e.add(en(m-b,.035,.05,n,(b+m)/2,st[g]+x,zt+.01)),e.add(en(m-b,.09,.03,n,(b+m)/2,st[g]+.045,zt+.02))};a(-6,6,st[0],st[0]+1.4,Ze("#7d9484",.92)),o(-6,6,0,.72,cn("long_white_tiles",.8,{rough:.5})),a(-6,6,st[1],st[1]+1.4,xd(cn("floral_jacquard",1.1,{tint:"#d8453c",rough:.9}),2.1)),o(-6,6,1,.42,cn("dark_wooden_planks",1.2,{tint:"#b98a62",rough:.7})),a(-6,.95,st[2],st[2]+1.4,xd(cn("floral_jacquard",.9,{tint:"#86a9c4",rough:.9}),3)),o(-6,.95,2,.3,n),a(.95,6,st[2],st[2]+1.4,cn("rounded_square_tiled_wall",.9,{tint:"#bfe0dc",rough:.4})),o(.95,6,2,.1,n),e.add(en(.12,1.4,.75,Ze("#e4dccb",.8),.95,st[2]+.7,-1.12));let l=cn("brown_planks_03",1.6,{tint:"#c9b295"}),c=new si([[-6.3,0],[6.3,0],[5.06,1.2],[0,1.68],[-5.06,1.2]].map(b=>new ee(...b))),h=new Bs(c);e.add(this.at(ye(h,l,0,st[3],zt-.001)));let f=cn("red_brick_03",1.1);for(let b of[-1,1])e.add(en(.22,st[3]+.3,2.1,f,b*6.11,(st[3]-.3)/2+.1,-.47));let u=cn("dark_wooden_planks",1.4),d=this.snow=cn("snow_02",1.6,{tint:"#f2f6ff",rough:.8}),p=[[-6.45,st[3]-.1],[-5.05,st[3]+1.24],[0,st[3]+1.72],[5.05,st[3]+1.24],[6.45,st[3]-.1]];for(let b=0;b<4;b++){let[m,g]=[p[b],p[b+1]],x=g[0]-m[0],v=g[1]-m[1],y=Math.hypot(x,v),w=Math.atan2(v,x),M=new He;M.position.set((m[0]+g[0])/2,(m[1]+g[1])/2,-.45),M.rotation.z=w,M.add(en(y+.04,.09,2.3,u,0,0,0));let _=new lt(y+.12,.2,2.42,60,4,16),S=_.attributes.position;for(let C=0;C<S.count;C++){let A=S.getX(C),L=S.getY(C),O=S.getZ(C),N=Math.sin(A*2.3+b)*.025+Math.sin(A*6.1+O*3)*.014+Math.sin(O*5+A)*.012;L>0?S.setY(C,L+N-(Math.abs(O)>1.1?.06:0)-(Math.abs(A)>y/2?.04:0)):S.setY(C,L+(Math.abs(O)>1.15?-.035+N:0))}_.computeVertexNormals(),M.add(ye(_,d,0,.14,0)),e.add(M)}for(let b=0;b<46;b++){let m=Math.random(),g=m<.5?0:3,x=ct(.02,.95),v=p[g===0?0:3],y=p[g===0?1:4],w=ye(new pi(ct(.012,.024),ct(.1,.3),7),this.ice||=new dn({color:"#d8ecff",roughness:.05,transmission:0,transparent:!0,opacity:.6}),v[0]+(y[0]-v[0])*x,v[1]+(y[1]-v[1])*x-.1,.72);w.rotation.x=Math.PI,w.position.y-=.04,e.add(w)}for(let b=0;b<7;b++){let m=-4.6+b*1.53;e.add(en(.09,.1,1.05,t,m,st[3]+1.12+(5-Math.abs(m))*.095,-.98))}}at(e){let t=e.geometry.attributes.uv,n=e.geometry.attributes.position;for(let s=0;s<n.count;s++)t.setXY(s,n.getX(s),n.getY(s));return e}lights(){let e=this.s;this.hemi=new Do("#6f8fd0","#2a1a10",.32),e.add(this.hemi);let t=this.moon=new Gi("#9dbcff",.75);t.position.set(-5,9,11),t.target.position.set(0,2.6,0),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-8,right:8,top:6,bottom:-5,near:2,far:28}),t.shadow.bias=-6e-4,t.shadow.normalBias=.02,e.add(t,t.target);let n=(s,r,a,o,l=fl-.05,c=.1)=>{let h=new vr(a,o,7,1.38,.5,1.15);h.position.set(r,st[s]+l,c),h.target.position.set(r,st[s],c-.25),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.06,h.shadow.bias=-.002,h.shadow.normalBias=.015,h.shadow.radius=5;let f=new Gn(a,o*.2,6.5,1.25);f.position.set(r,st[s]+fl*.62,.42),e.add(h,h.target,f);let u={s:h,p:f,i:o,f:s,on:1,flick:0};return this.lamps.push(u),u};n(0,-3.4,"#ffd9a0",7.5),n(0,2.6,"#ffc988",7.5),n(1,-1.6,"#ffb870",6.5),this.chand=n(1,1.62,"#ffc27a",8,1.02),n(2,-2.9,"#ffcf9a",7),n(2,3.4,"#e8f0ff",5),n(3,.2,"#ffb060",7,1.12);for(let[s,r]of[[0,-3.4],[0,2.6],[1,-1.6],[2,-2.9],[2,3.4]]){let a=new He,o=ye(new at(.05,.15,.1,24,1,!0),Ze(s?"#c9a15a":"#2f4a3e",.4,{side:sn,metalness:.6}),0,0,0,!1),l=ye(new et(.036,12,10),new Vt({color:new pe("#ffd9a0").multiplyScalar(4)}),0,-.045,0,!1);a.add(o,l,ye(new at(.004,.004,.1),Ze("#222"),0,.08,0,!1)),this.add(a,r,st[s]+fl-.1,-.32),this.lamps.find(c=>c.f===s&&Math.abs(c.s.position.x-r)<.1).b=l}this.fireL=new Gn("#ff7a2a",7,5,1.5),this.fireL.position.set(-3.7,st[1]+.32,-.35),e.add(this.fireL),this.treeL=new Gn("#ffb0a0",1.6,2.6,1.4),this.treeL.position.set(-1.35,st[1]+.75,-.2),e.add(this.treeL)}ladders(){let e=cn("wood_floor_worn",.7,{tint:"#b98a5c"}),t=Ze("#8e1018",.45);for(let n of Lr){let s=new He,r=1.62;for(let a of[-1,1]){s.add(ye(new lt(.035,r,.05),e,a*.19,r/2,0));for(let o=0;o<9;o++){let l=ye(new fn(.031,.008,6,14),t,a*.19,.1+o*.18,0,!1);l.rotation.set(1.25,0,0),s.add(l)}}for(let a=1;a<10;a++){let o=ye(new at(.016,.016,.37,8),e,0,a*.162,0);o.rotation.z=Math.PI/2,s.add(o)}this.add(s,xt(n.x),st[n.a],-.17)}}window_(e,t,n=.8,s=.72){let r=this.s,a=Ze("#efe6d6",.45);if(!this.view){let h=document.createElement("canvas");h.width=256,h.height=256;let f=h.getContext("2d"),u=f.createLinearGradient(0,0,0,256);u.addColorStop(0,"#0a1533"),u.addColorStop(1,"#33508c"),f.fillStyle=u,f.fillRect(0,0,256,256),f.fillStyle="#fff";for(let p=0;p<90;p++)f.globalAlpha=Math.random(),f.beginPath(),f.arc(ct(0,256),ct(0,256),ct(.5,2.4),0,7),f.fill();f.globalAlpha=1,f.fillStyle="#0c1a2c";for(let p=0;p<9;p++){let b=p*32+ct(-8,8),m=ct(50,110);f.beginPath(),f.moveTo(b-24,256),f.lineTo(b,256-m),f.lineTo(b+24,256),f.fill()}let d=new Kn(h);d.colorSpace=Ot,this.view=new Nt({color:"#000",emissive:"#fff",emissiveMap:d,emissiveIntensity:.75,roughness:.1})}r.add(ye(new Rn(n,s),this.view,e,t,zt+.012,!1));for(let[h,f,u,d]of[[0,s/2,n+.1,.06],[0,-s/2,n+.1,.06],[-n/2,0,.06,s],[n/2,0,.06,s],[0,0,.03,s],[0,0,n,.03]])r.add(ye(new lt(u,d,.06),a,e+h,t+f,zt+.03));r.add(ye(new lt(n+.2,.04,.16),a,e,t-s/2-.04,zt+.08));let o=ye(new et(.5,20,8),this.snow,e,t-s/2+.02,zt+.02,!1);o.scale.set(n*.98,.1,.06),r.add(o);let l=this.curtain||=cn("velour_velvet",.5,{tint:"#8a2226",side:sn});for(let h of[-1,1]){let f=new Rn(.26,s+.24,26,6),u=f.attributes.position;for(let d=0;d<u.count;d++)u.setZ(d,Math.sin(u.getX(d)*75)*.025),u.getY(d)<0&&u.setX(d,u.getX(d)*(1+u.getY(d)*.35));f.computeVertexNormals(),r.add(this.at(ye(f,l,e+h*(n/2+.08),t-.02,zt+.1)))}let c=ye(new at(.013,.013,n+.6,10),Ze("#b58a3a",.3,{metalness:.9}),e,t+s/2+.11,zt+.11);c.rotation.z=Math.PI/2,r.add(c)}kitchen(){let e=st[0],t=this.s,n=Ze("#c79a4a",.28,{metalness:.9}),s=Ze("#b8c0c6",.28,{metalness:.85}),r=Ze("#8e1018",.35);this.add(mt("electric_stove",{h:.66}),-4.35,e,-1.1),this.add(mt("brass_pot_01",{h:.15}),-4.42,e+.66,-1.05),this.add(mt("vintage_cabinet_01",{h:1.25}),-2.25,e,-1.18),this.add(mt("brass_pan_01",{w:.16}),-4.2,e+.66,-.95);for(let v=0;v<4;v++){let y=mt("brass_pan_01",{w:.15});y.rotation.x=Math.PI/2,this.add(y,-3.95+v*.2,e+1.02,-1.38)}t.add(ye(new lt(.9,.02,.03),n,-3.65,e+1.22,-1.4)),this.add(mt("dining_table",{w:1.5}),-.75,e,-.95);for(let[v,y]of[[-1.5,Math.PI/2],[0,-Math.PI/2]])this.add(mt("dining_chair_02",{h:.74,yaw:y}),v,e,-1);let a=e+1.5/2.26*.88;this.turkey(-.75,a,-.85),this.add(mt("wine_bottles_01",{h:.24}),-.3,a,-1.1),this.add(mt("carrot_cake",{h:.085}),-1.2,a,-.8),this.add(mt("tea_set_01",{h:.07}),-.35,a,-.72);let o=new He,l=Ze("#dfe5df",.22);o.add(ye(new lt(.62,1.22,.55),l,0,.63,0)),o.add(ye(new lt(.6,.4,.03),l,0,1.02,.29),ye(new lt(.6,.74,.03),l,0,.43,.29));for(let v of[.94,.66])o.add(ye(new lt(.025,.16,.04),s,-.24,v,.32));let c=this.label("NO MICE",.24,.12,"#f7f0dc","#8e1018");c.position.set(.08,1.03,.308),c.rotation.z=-.1,o.add(c),this.add(o,5.35,e,-1.12),this.window_(4.25,e+.92,.74,.56);let h=new He;h.add(ye(new at(.34,.34,.7,28),s,0,.62,0)),h.children[0].rotation.z=Math.PI/2;for(let v of[-.35,.35]){let y=ye(new fn(.34,.03,10,30),n,v,.62,0);y.rotation.y=Math.PI/2,h.add(y)}let f=ye(new at(.3,.12,.28,24,1,!0),Ze("#b8c0c6",.3,{metalness:.85,side:sn}),0,1.05,0);h.add(f);let u=ye(new at(.07,.11,.26,18),n,.5,.56,.05);u.rotation.z=Math.PI/2,h.add(u);for(let v of[-.22,.22])h.add(ye(new lt(.08,.34,.3),Ze("#3b2a20",.6),v,.16,0));let d=new He;d.add(ye(new fn(.16,.02,8,28),r));for(let v=0;v<3;v++){let y=ye(new lt(.3,.02,.02),r);y.rotation.z=v*Math.PI/3,d.add(y)}d.position.set(-.1,.6,.36),h.add(d),this.wheel=d;let p=this.label("SAUSAGE-O-MATIC",.5,.1,"#d8b25a","#20130a");p.position.set(.12,.86,.34),h.add(p),this.add(h,1.85,e,-.95);let[b,m]=Dr.find(v=>v.id==="grind").zone.map(xt),g=(m-b)/2,x=cn("floor_tiles_06",1.3,{rough:.55});this.flaps=[-1,1].map(v=>{let y=new He;return y.add(en(g-.008,.05,.6,x,-v*g/2,0,0)),y.add(en(.05,.056,.6,Ze("#d9a520",.4),-v*(g-.04),0,0)),this.add(y,v<0?b:m,e-.025,.01)}),t.add(en(m-b,.5,.62,new Vt({color:"#050203"}),(b+m)/2,e-.42,.01,{cast:!1}))}turkey(e,t,n){let s=new He,r=Ze("#9a5420",.32),a=ye(new at(.26,.2,.025,32),Ze("#efeadd",.2),0,.013,0);a.scale.z=.7,s.add(a);let o=ye(new et(.15,24,18),r,0,.12,0);o.scale.set(1.15,.78,.88),s.add(o);for(let l of[-1,1]){let c=ye(new mr(.05,.07,8,14),r,.13,.12,l*.08);c.rotation.set(0,l*-.4,-1),s.add(c);let h=ye(new at(.012,.012,.08,8),Ze("#eadfc6",.5),.21,.18,l*.11);h.rotation.z=-1,s.add(h)}this.add(s,e,t,n)}label(e,t,n,s,r){let a=document.createElement("canvas");a.width=512,a.height=512*n/t|0;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,a.width,a.height),o.fillStyle=r;let l=a.height*.8;for(o.font=`bold ${l}px Georgia`;o.measureText(e).width>480;)o.font=`bold ${--l}px Georgia`;o.textAlign="center",o.textBaseline="middle",o.fillText(e,256,a.height*.54);let c=new Kn(a);return c.colorSpace=Ot,ye(new Rn(t,n),new Nt({map:c,roughness:.6}),0,0,0,!1)}living(){let e=st[1],t=this.s,n=cn("red_brick_03",.62),s=Ze("#e6dcc8",.5),r=new He;for(let c of[-1,1])r.add(en(.3,1,.42,n,c*.56,.5,0));r.add(en(1.42,.34,.42,n,0,.83,0)),r.add(en(.9,.7,.05,Ze("#0c0807",1),0,.35,-.17)),r.add(en(1.7,.07,.56,s,0,1.03,.03)),r.add(en(1.5,.04,.62,s,0,.02,.1));for(let c=0;c<4;c++){let h=ye(new at(.05,.05,.56,10),cn("brown_planks_03",.3,{tint:"#6a4a34"}),(c%2-.5)*.1,.1+(c>1?.08:0),.02+c%2*.09);h.rotation.set(0,c*.3-.4,Math.PI/2),r.add(h)}this.flames=[0,1,2].map(c=>{let h=ye(new Rn(.72,.74),RM(),0,.42,-.05+c*.07,!1);return r.add(h),h}),this.add(r,-3.7,e,-1.22),this.add(mt("mantel_clock_01",{h:.15}),-3.7,e+1.065,-1.2);for(let c of[-.62,.62])this.candle(-3.7+c,e+1.065,-1.15);["#8e1018","#1c5a34","#c8a45a","#26457c"].forEach((c,h)=>{let f=new si;f.moveTo(-.045,0),f.lineTo(.045,0),f.lineTo(.042,-.16),f.quadraticCurveTo(.12,-.17,.11,-.23),f.quadraticCurveTo(.02,-.27,-.04,-.22),f.closePath();let u=ye(new Os(f,{depth:.025,bevelSize:.014,bevelThickness:.014,bevelSegments:3}),Ze(c,.95),-4.12+h*.28,e+.98,-.98);u.rotation.z=(h-1.5)*.05,t.add(u),t.add(ye(new lt(.12,.05,.06),Ze("#f3eee4",1),-4.12+h*.28,e+.98,-.965))}),this.add(mt("vintage_grandfather_clock_01",{h:1.26}),-5.62,e,-1.25),this.tree(-1.35,e,-.86,1.24),this.add(mt("ArmChair_01",{h:.66,yaw:.35}),.55+.42,e,-1.02),this.add(mt("sofa_02",{w:1.35}),2.42,e,-1.02),this.add(mt("Television_01",{h:.33,yaw:-.5}),5.35,e+.42,-1.1),this.add(mt("ClassicNightstand_01",{h:.42}),5.35,e,-1.1),this.add(mt("horse_statue_01",{h:.2}),5.05,e+.42,-1),this.window_(4.1,e+.88,.8,.66),this.art(-2.55,e+.92,.46,"grandpa"),this.art(1.62,e+.98,.5,"cheese"),this.art(.55,e+.86,.32,"cat"),this.art(-4.98,e+.95,.3,"cheese");let a=ye(new Rn(2.3,.95),cn("velour_velvet",.6,{tint:"#8e3a3a"}),1.7,e+.004,-.25,!1);a.rotation.x=-Math.PI/2,this.at(a),t.add(a);let o=this.chandO=mt("Chandelier_03",{h:.5});this.add(o,1.62,e+fl-.5,0),this.chandTop=e+fl-.5;let l=new Vt({color:new pe("#ffc060").multiplyScalar(5)});for(let c=0;c<8;c++){let h=c/8*6.283,f=ye(new et(.011,8,8),l,Math.cos(h)*.155,.275,Math.sin(h)*.155,!1);f.scale.y=2.2,o.add(f)}}candle(e,t,n){let s=new He;s.add(ye(new at(.022,.024,.14,12),Ze("#f3ead2",.5),0,.07,0),ye(new at(.045,.05,.015,16),Ze("#c79a4a",.3,{metalness:.9}),0,.008,0));let r=ye(new et(.012,8,8),new Vt({color:new pe("#ffb040").multiplyScalar(6)}),0,.165,0,!1);r.scale.y=2.4,s.add(r),this.add(s,e,t,n)}art(e,t,n,s){let r=document.createElement("canvas");r.width=256,r.height=256;let a=r.getContext("2d"),o=a.createRadialGradient(128,100,10,128,128,190);o.addColorStop(0,s==="cheese"?"#5a4a30":"#6a4a34"),o.addColorStop(1,"#120c08"),a.fillStyle=o,a.fillRect(0,0,256,256);let l=(d,p,b,m,g)=>{a.fillStyle=g,a.beginPath(),a.ellipse(d,p,b,m,0,0,7),a.fill()};if(s==="cheese"){a.fillStyle="#d9a63a",a.beginPath(),a.moveTo(50,170),a.lineTo(200,100),a.lineTo(212,180),a.lineTo(50,190),a.fill(),a.fillStyle="#efc766",a.beginPath(),a.moveTo(50,170),a.lineTo(200,100),a.lineTo(214,130),a.fill();for(let[d,p,b]of[[100,175,8],[150,160,12],[190,165,8]])l(d,p,b,b*.8,"#a87420")}else{let d=s==="grandpa",p=d?"#8d8078":"#b06a2a";l(128,250,80,80,d?"#22262e":p);for(let b of[-1,1])d?(l(128+b*58,78,34,34,p),l(128+b*58,78,24,24,"#b98a80")):(a.fillStyle=p,a.beginPath(),a.moveTo(128+b*60,110),a.lineTo(128+b*54,34),a.lineTo(128+b*12,80),a.fill());l(128,122,58,52,p),l(128,146,26,18,d?"#a89c94":"#e8d2b0"),l(128,136,7,5,"#c0605c");for(let b of[-1,1])l(128+b*24,112,11,12,"#efe6d0"),l(128+b*24,113,d?7:3,d?7:9,"#0a0606");a.strokeStyle="#e8e0d0",a.lineWidth=2,d?(a.strokeStyle="#c8a45a",a.lineWidth=4,a.beginPath(),a.arc(104,112,17,0,7),a.stroke(),a.strokeStyle="#ddd4c8",a.lineWidth=5,a.beginPath(),a.moveTo(128,150),a.quadraticCurveTo(100,152,88,140),a.moveTo(128,150),a.quadraticCurveTo(156,152,168,140),a.stroke()):(a.strokeStyle="#a01018",a.lineWidth=9,a.beginPath(),a.moveTo(30,30),a.lineTo(226,226),a.moveTo(226,30),a.lineTo(30,226),a.stroke())}let c=new Kn(r);c.colorSpace=Ot;let h=n*1.05,f=this.s;f.add(ye(new Rn(n,h),new Nt({map:c,roughness:.45}),e,t,zt+.03,!1));let u=this.gold||=Ze("#a87c2e",.35,{metalness:.85});for(let[d,p,b,m]of[[0,h/2,n+.08,.05],[0,-h/2,n+.08,.05],[-n/2,0,.05,h],[n/2,0,.05,h]]){let g=ye(new lt(b,m,.05),u,e+d,t+p,zt+.035);f.add(g)}}tree(e,t,n,s){let r=this.s,a=new Ge,o=new _n,l=new qn(0,0,0,"YXZ");r.add(ye(new at(.02,.045,s,10),Ze("#3a2616",.9),e,t+s/2,n)),r.add(ye(new at(.15,.11,.17,20),Ze("#7a1a1a",.5),e,t+.085,n));let c=Ze("#c8952c",.12,{metalness:.85}),h=Ze("#9a0f18",.1,{metalness:.6}),f=Ze("#cfd6dc",.1,{metalness:.9});for(let d=0;d<330;d++){let p=d/330,b=d*2.39996,m=(1-p)**.9*.47+.03,g=t+.2+p*(s-.22);for(let v=0;v<(p<.5?2:1);v++){let y=v?m*.45:Math.max(0,m-.24);l.set(.28-p*.75+ct(-.12,.12),b+v*.3,ct(-.3,.3)),o.setFromEuler(l);let w=Math.min(1,.5+m*1.3)*ct(.85,1.1);a.compose(Vn(e+Math.sin(b)*y,g-y*.12,n+Math.cos(b)*y),o,Vn(w,w,w)),this.sprigs.push(a.clone())}let x=Math.cos(b)>-.35;d%7===3&&x&&r.add(ye(new et(.034,16,12),[c,h,f][d%3],e+Math.sin(b)*(m+.015),g-.05,n+Math.cos(b)*(m+.015))),d%4===1&&x&&this.bulbs.add(e+Math.sin(b)*(m+.01),g,n+Math.cos(b)*(m+.01),.013)}let u=new si;for(let d=0;d<10;d++){let p=d/10*6.283+Math.PI/2,b=d%2?.035:.085;u[d?"lineTo":"moveTo"](Math.cos(p)*b,Math.sin(p)*b)}r.add(ye(new Os(u,{depth:.015,bevelSize:.008,bevelThickness:.012,bevelSegments:2}),new Nt({color:"#d8a83a",metalness:.8,roughness:.2,emissive:"#ffb030",emissiveIntensity:1.1}),e,t+s+.05,n)),[["#7c1420","#d8b25a",-.42,.2],["#1d4a7a","#e8e0d0",-.15,.26],["#1f5a38","#a01018",.34,.22],["#d8c8a8","#7c1420",.12,.15]].forEach(([d,p,b,m])=>r.add(this.parcel(d,p,e+b,t,n+.42+ct(0,.1),m)))}parcel(e,t,n=0,s=0,r=0,a=.24){let o=new He,l=Ze(e,.45),c=Ze(t,.25);o.add(ye(new lt(1,.85,1),l,0,.425,0),ye(new lt(.16,.87,1.02),c,0,.43,0),ye(new lt(1.02,.87,.16),c,0,.43,0));for(let h of[-1,1]){let f=ye(new fn(.17,.045,8,18),c,h*.17,.98,0);f.scale.y=.7,f.rotation.z=h*.5,o.add(f)}return o.scale.setScalar(a),o.position.set(n,s,r),o.rotation.y=ct(-.4,.4),o}bedroom(){let e=st[2],t=this.s;this.add(mt("GothicBed_01",{h:.92,yaw:-Math.PI/2}),-3.55,e,-.98),this.add(mt("ClassicNightstand_01",{h:.4}),-5.35,e,-1.18),this.add(mt("vintage_oil_lamp",{h:.34}),-5.35,e+.4,-1.15),this.add(mt("painted_wooden_cabinet_02",{h:1.28}),-1.1,e,-1.2),this.add(mt("ornate_mirror_01",{h:.62}),.15,e+.55,-1.4),this.window_(-5,e+.95,.56,.5),this.window_(-2-.25,e+.92,.6,.6),this.art(-3.5,e+1.08,.28,"cheese");let n=new He,s=Ze("#f3f0e8",.12),r=[[0,.06],[.2,.06],[.27,.12],[.32,.38],[.36,.42],[.335,.43],[.29,.37],[.24,.15],[0,.12]].map(d=>new ee(...d)),a=ye(new xr(r,40),s);a.scale.set(1.75,1,.95),n.add(a);for(let d of[-.42,.42])for(let p of[-.17,.17])n.add(ye(new et(.05,12,10),Ze("#c79a4a",.25,{metalness:.9}),d,.04,p));this.water=ye(new ss(.29,32),new dn({color:"#7fb8c8",roughness:.04,transparent:!0,opacity:.85,emissive:"#5ab0ff",emissiveIntensity:0}),0,.345,0,!1),this.water.rotation.x=-Math.PI/2,this.water.scale.x=1.75,n.add(this.water);let o=Ze("#ffffff",.6);for(let d=0;d<26;d++)n.add(ye(new et(ct(.025,.07),10,8),o,ct(-.42,.05),.355,ct(-.18,.2),!1));let l=mt("rubber_duck_toy",{h:.15});l.position.set(.25,.34,.05),n.add(l),this.duck=l,this.add(n,3.7,e,-.85);let c=Ze("#c79a4a",.25,{metalness:.9}),h=ye(new fn(.13,.02,10,20,Math.PI),c,4.42,e+.62,-1);t.add(h,ye(new at(.02,.02,.62,10),c,4.55,e+.31,-1));let f=this.radio=new He;f.add(ye(new lt(.26,.16,.1),Ze("#7a1f1a",.35)),ye(new ss(.055,20),Ze("#d8c8a0",.7),-.06,0,.051),ye(new Rn(.08,.05),new Vt({color:"#ffb84a"}),.07,.02,.051)),t.add(en(.5,.025,.16,Ze("#efe6d6",.5),3.45,e+.98,-1.38)),this.radioY=e+1.075,this.add(f,3.45,this.radioY,-1.36),this.window_(2.05,e+.9,.56,.56);let u=ye(new Rn(1,.42),Ze("#d8d2c6",1),3.7,e+.005,-.2,!1);u.rotation.x=-Math.PI/2,t.add(u),this.puddle=ye(new ss(.5,40),new dn({color:"#a8d8e8",roughness:.02,transparent:!0,opacity:0,emissive:"#6ac0ff",emissiveIntensity:0,depthWrite:!1}),3.7,e+.008,-.05,!1),this.puddle.rotation.x=-Math.PI/2,this.puddle.scale.set(2,.9,1),t.add(this.puddle),this.zapL=new Gn("#7ac4ff",0,5,1.2),this.zapL.position.set(3.7,e+.5,.3),t.add(this.zapL)}attic(){let e=st[3],t=this.gun=mt("cannon_01",{h:.52,yaw:Math.PI/2});this.add(t,-4.05,e,-.62),this.add(mt("treasure_chest",{w:.75,yaw:-.15}),3.55,e,-1.05),this.add(mt("cardboard_box_01",{h:.34,yaw:.2}),-1.5,e,-1.1),this.add(mt("cardboard_box_01",{h:.28,yaw:-.4}),-1.45,e+.34,-1.12),this.add(mt("wooden_crate_01",{w:.7}),-.6,e,-1.12),this.add(mt("concrete_cat_statue",{h:.42,yaw:.3}),-.62,e+.29,-1.1),this.add(mt("Rockingchair_01",{h:.72,yaw:-.6}),.85,e,-1),this.add(mt("vintage_suitcase",{w:.8}),1.65,e,-1.18),this.add(mt("bull_head",{h:.42}),.05,e+1,-1.35),this.add(mt("garden_gnome",{h:.5,yaw:-.3}),2.85,e,-1.1),this.window_(-2.75,e+.72,.55,.5),this.window_(2.2+.35,e+.88,.5,.42);let n=this.lantern=new He,s=mt("Lantern_01",{h:.24});s.position.y=-.42,n.add(s,ye(new at(.004,.004,.22),Ze("#222"),0,-.1,0,!1));let r=ye(new et(.02,10,8),new Vt({color:new pe("#ffa840").multiplyScalar(6)}),0,-.31,0,!1);n.add(r),this.add(n,.2,e+1.62,-.1),this.balls=new He;for(let a=0;a<4;a++)this.balls.add(ye(new et(.075,16,12),Ze("#22222a",.4,{metalness:.7}),a%3*.16+(a===3?.08:0),a===3?.2:.075,a===3?.02:0));this.add(this.balls,-4.95,e,-.95)}outside(){let e=this.s,t=ye(new et(45,32,20),new $t({side:pn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p; void main(){p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p; float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);} void main(){ float y=p.y; vec3 c=mix(vec3(.05,.08,.17),vec3(.006,.012,.045),smoothstep(-.05,.35,y)); vec2 g=vec2(atan(p.x,-p.z)*90.,y*110.); vec2 i=floor(g),f=fract(g)-.5; float s=step(.965,h(i))*smoothstep(.22,.0,length(f+vec2(h(i+3.)-.5,h(i+7.)-.5)*.6)); c+=s*h(i+1.)*vec3(.8,.9,1.2); gl_FragColor=vec4(c,1.); }"}),0,0,0,!1);t.receiveShadow=!1,e.add(t);let n=ye(new et(1.15,32,24),new Vt({color:new pe("#f6ecd0").multiplyScalar(1.35),fog:!1}),9.6,9.4,-26,!1);e.add(n);let s=new Rn(60,34,90,50),r=s.attributes.position;for(let m=0;m<r.count;m++){let g=r.getX(m),x=r.getY(m);r.setZ(m,Math.abs(g)<6.3&&x<4&&x>-4?-.02:(Math.sin(g*.7)+Math.sin(x*.9+g*.3))*.12+Math.max(0,x-3)*.055+Math.random()*.015)}s.computeVertexNormals();let a=ye(s,this.snow,0,Pr,-2);a.rotation.x=-Math.PI/2,this.at(a),e.add(a);let o=new Ge,l=new _n,c=new qn(0,0,0,"YXZ"),h=(m,g,x)=>{for(let v=0;v<150;v++){let y=v/150,w=v*2.4,M=(1-y)*x*.33+.05;c.set(.3-y*.6,w,0),l.setFromEuler(c);let _=x*.75*(1.05-y*.5);o.compose(Vn(m+Math.sin(w)*Math.max(0,M-.2*x*.5),Pr+.1+y*x,g+Math.cos(w)*Math.max(0,M-.2*x*.5)),l,Vn(_,_,_)),this.sprigs2.push(o.clone())}};h(-7.1,-1.6,2.2),h(7.25,-1.9,2.7);for(let m=0;m<9;m++)h(-15+m*3.7+ct(-1,1),-11+ct(-2,2),ct(3,5));this.add(mt("garden_gnome",{h:.42,yaw:.5}),-6.75,Pr,.55);let f=700,u=new Mt,d=new Float32Array(f*3);for(let m=0;m<f;m++){let g=ct(-9,9),x=ct(-6,4);Math.abs(g)<6.6&&x>-1.9&&x<1.2&&(x=ct(1.4,4)),d.set([g,ct(0,9),x],m*3)}u.setAttribute("position",new kt(d,3)),this.flakes=new pr(u,new Fs({color:"#dfe9ff",size:.04,transparent:!0,opacity:.8,depthWrite:!1})),e.add(this.flakes);let p=new He;p.add(en(.62,1.05,.6,cn("red_brick_03",.7),0,0,0),en(.72,.1,.7,Ze("#9a8f80",.8),0,.52,0));let b=ye(new et(.4,20,10),this.snow,0,.56,0);b.scale.set(.95,.28,.9),p.add(b),this.add(p,-3.7,st[3]+1.62,-.75),this.chimney=[-3.7,st[3]+2.25]}garlands(){let e=new Ge,t=new _n,n=new qn,s=Ze("#a01018",.4);for(let r=1;r<4;r++){let a=r===3?5.7:5.95;for(let o=0;o<230;o++){let l=o/230,c=-a+l*a*2,h=Math.abs(Math.sin(l*Math.PI*8))*.055;n.set(ct(-.9,.9),(o%2?1:-1)*Math.PI/2+ct(-.4,.4),0),t.setFromEuler(n),e.compose(Vn(c,st[r]-.06-h,Ir+.05),t,Vn(.55,.55,.55)),this.sprigs2.push(e.clone()),o%5===0&&this.bulbs.add(c,st[r]-.09-h,Ir+.1,.015)}for(let o=0;o<=8;o++)this.bow(-a+o*a/4,st[r]-.045,Ir+.1,s)}for(let r of Ks){let a=xt(r.x),o=st[r.f],l=new si;l.moveTo(-.2,0),l.lineTo(-.2,.24),l.absarc(0,.24,.2,Math.PI,0,!0),l.lineTo(.2,0);let c=ye(new Bs(l,20),new Nt({color:"#0a0503",roughness:1,emissive:"#ff8a30",emissiveIntensity:.22}),a,o,zt+.045,!1);this.s.add(c),(this.holeM||=[]).push(c.material);for(let u=0;u<44;u++){let d=Math.PI*u/43,p=Math.cos(d)*.25,b=Math.sin(d)*.25;n.set(ct(-.8,.8),d*0+(u%2?1.2:-1.2),ct(-1,1)),t.setFromEuler(n),e.compose(Vn(a+p,o+.24+b,zt+.07),t,Vn(.42,.42,.42)),this.sprigs2.push(e.clone()),u%5===2&&this.bulbs.add(a+p,o+.24+b,zt+.12,.014)}this.bow(a,o+.5,zt+.13,s);let h=this.label("HOME",.3,.1,"#c79a4a","#1a0f06");h.position.set(a,o+.68,zt+.04),this.s.add(h);let f=new Gn("#ff9a40",.9,1.5,1.4);f.position.set(a,o+.25,zt+.35),this.s.add(f)}}bow(e,t,n,s){let r=new He;for(let a of[-1,1]){let o=ye(new fn(.032,.012,7,16),s,a*.034,0,0);o.scale.set(1.1,.75,1.4),r.add(o);let l=ye(new lt(.018,.09,.006),s,a*.018,-.05,0);l.rotation.z=a*.3,r.add(l)}r.add(ye(new et(.015,8,8),s)),this.add(r,e,t,n)}levers(){let e=Ze("#b58a3a",.28,{metalness:.9}),t=Ze("#241a14",.5),n=Ze("#a01018",.2);this.lev=Dr.map(s=>{let r=new He,a=new He;r.add(ye(new lt(.16,.22,.1),t,0,.32,0),ye(new lt(.19,.025,.13),e,0,.435,0),ye(new at(.018,.018,.22,8),e,0,.11,0),ye(new at(.07,.08,.02,16),e,0,.01,0)),a.add(ye(new at(.012,.012,.2,8),e,0,.1,0),ye(new et(.036,16,12),n,0,.21,0)),a.position.set(0,.34,.06),r.add(a);let o=ye(new et(.024,12,10),new Vt({color:"#0f0"}),0,.47,0,!1);return r.add(o),this.add(r,xt(s.x),st[s.f],-.42),{id:s.id,g:r,arm:a,lamp:o}})}update(e,t,n,s){this.t+=e;let r=this.t,a=t&&t.mod.dark?1:0;this.dim+=((a?0:1)-this.dim)*Math.min(1,e*3);let o=this.dim;this.hemi.intensity=.035+.3*o,this.moon.intensity=.16+.59*o,this.s.environmentIntensity=.03+.13*o;for(let u of this.lamps){let d=a&&Math.random()<.004?.7:0;u.flick=Math.max(d,u.flick-e*6);let p=Math.max(o,u.flick*.5)*(u.f===3?.92+Math.sin(r*9)*.04:1)*(u===this.chand&&this.chandO.position.y<this.chandTop-.1?.15:1);u.s.intensity=u.i*p,u.p.intensity=u.i*.2*p,u.b&&u.b.material.color.set("#ffd9a0").multiplyScalar(.05+4*p)}let l=.8+Math.sin(r*11)*.1+Math.sin(r*17.3)*.08+Math.sin(r*29)*.05,c=0;this.bulbs.update(r,1),this.lantern.rotation.z=Math.sin(r*1.3)*.12;let h=this.lamps[6];h.s.position.x=.2+Math.sin(this.lantern.rotation.z)*.4;let f=this.flakes.geometry.attributes.position;for(let u=0;u<f.count;u++){let d=f.getY(u)-e*(.35+u%7*.05);d<Pr&&(d=9),f.setY(u,d),f.setX(u,f.getX(u)+Math.sin(r+u)*e*.12)}f.needsUpdate=!0,this.duck.rotation.z=Math.sin(r*1.7)*.08,this.duck.position.y=.34+Math.sin(r*1.3)*.006,Math.random()<e*5&&n.puffs.add(Vn(this.chimney[0]+ct(-.1,.1),this.chimney[1],-.75),Vn(.12,.5,0),{r:.14,grow:.28,life:3.4,col:[.12,.13,.17],a:.32,drag:.2});for(let u of this.lev){let d=t&&t.cons.find(g=>g.id===u.id),p=!d||d.cool<=0,b=d&&d.hot,m=d&&d.t>=0?d.t:99;if(u.lamp.material.color.set(p?b?Math.sin(r*22)>0?"#ffffff":"#30ff50":"#1aa83a":"#c01010").multiplyScalar(b?5:2.2),u.arm.rotation.z+=((m<.6?-1:.6)-u.arm.rotation.z)*Math.min(1,e*16),u.id==="fire"&&(c=m<.95?Math.sin(Math.min(1,m/.95)*Math.PI):0,c>.1))for(let g=0;g<9;g++)n.puffs.add(Vn(-3.7+ct(-.62,.62),st[1]+ct(.12,.6),-.75),Vn(ct(-.7,.7),ct(.2,1.6),ct(2.2,4.4)),{r:ct(.12,.24),grow:.3,life:ct(.2,.45),add:1,cool:1,col:[4.2,1.5,.35],a:.85,drag:2.5});if(u.id==="lamp"){let g=this.chandTop,x=st[1]+.02;this.chandO.position.y=m<.3?g-(g-x)*(m/.3)**2:m<2.2?x:m<4?x+(g-x)*(m-2.2)/1.8:g,this.chandO.rotation.z=m>.3&&m<2.2?.12:Math.sin(r*1.1)*.02,d&&m>=.3&&!d.fx&&(d.fx=1,n.shake=.3,Sfx.thud(),Sfx.shatter(),n.spark(802,520,50,{v:600}),n.puff(802,535,16,{v:260}),n.flash(802,480,40,.3)),this.chand.s.position.y=this.chandO.position.y+.52-.02,this.chand.p.position.y=this.chandO.position.y+.4}if(u.id==="bath"){let g=this.radioY,x=st[2]+.36,v=Math.min(1,m/.5);this.radio.position.set(m<6?3.45+v*.1:3.45,m<.5?g+Math.sin(v*3.1)*.1-(g-x)*v*v:m<6?x:g,m<6?-1.36+v*.5:-1.36);let y=m>.5&&m<1.15?1:0,w=m<4?Math.min(1,Math.max(0,m-.4)*5)*Math.min(1,4-m):0;this.puddle.material.opacity=w*.55,this.puddle.material.emissiveIntensity=y*ct(.5,2.5),this.water.material.emissiveIntensity=y*ct(1,4),this.zapL.intensity=y*ct(2,12),d&&m>=.5&&!d.fx&&(d.fx=1,Sfx.zap(),Sfx.splat(),n.shake=.12,n.puff(1010,350,20,{col:[.5,.6,.7],v:200,up:160,a:.35})),y&&n.spark(1010+ct(-95,95),388-ct(0,40),3,{col:[2,4,8],v:260})}if(u.id==="grind"){let g=m<.75?Math.min(1,m*9):Math.max(0,1-(m-.75)*3);this.flaps[0].rotation.z=-g*1.45,this.flaps[1].rotation.z=g*1.45,this.wheel.rotation.z-=e*(m<3?14:.3)}u.id==="cannon"&&(this.gun.position.x=-4.05-(m<1?Math.exp(-m*5)*.35:0),d&&m>=.15&&!d.fx&&(d.fx=1,n.flash(335,200,90,.35),n.shake=.3,Sfx.boom(),n.puff(340,200,34,{v:420,r:1.8,col:[.3,.29,.27]}),n.spark(335,200,40,{v:900})))}this.fireL.intensity=7*l+c*60;for(let u of this.flames)u.material.uniforms.t.value=r,u.material.uniforms.k.value=.55+c*1.5,u.scale.set(1,1+c*.5,1);this.treeL.intensity=1.3+Math.sin(r*2)*.3;for(let u of this.holeM)u.emissiveIntensity=t&&t.mice&&t.mice.some(d=>d.carry)?.9+Math.sin(r*7)*.6:.2}};var _i=(i,e,t)=>new P(i,e,t),Qn=(i,e)=>i+Math.random()*(e-i),an=(i,e,t)=>i<e?e:i>t?t:i,yi=(i,e,t)=>i+(e-i)*t,Z0=i=>1-(1-an(i,0,1))**3,Fe=Math.sin,ai=Math.cos,tn=(i,e=.5,t={})=>new Nt({color:i,roughness:e,...t}),Ht=(i,e,t=0,n=0,s=0)=>{let r=new Ue(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r},bs=(...i)=>{let e=new He;return i.length&&e.add(...i),e},CM={},PM=(i,e)=>CM[i]||=e(),IM=()=>PM("stripe",()=>{let i=document.createElement("canvas");i.width=32,i.height=128;let e=i.getContext("2d");e.fillStyle="#fbf6ee",e.fillRect(0,0,32,128),e.fillStyle="#a80f1a";for(let n=-1;n<5;n++)e.beginPath(),e.moveTo(0,n*32+32),e.lineTo(32,n*32),e.lineTo(32,n*32+15),e.lineTo(0,n*32+47),e.fill();let t=new Kn(i);return t.colorSpace=Ot,t.wrapS=t.wrapT=fi,t.repeat.set(2,2),tn("#fff",.12,{map:t})}),Ys={axe:()=>{let i=mt("wooden_axe_03",{h:.44,yaw:Math.PI/2});return i.children[0].position.y-=.2,bs(i)},spear:()=>bs(Ht(new at(.022,.022,.72,14),IM()),Ht(new pi(.022,.17,14),tn("#fbf6ee",.08),0,.44)),bomb:()=>{let i=bs(Ht(new et(.095,26,20),tn("#2a120a",.55))),e=Ht(new et(.099,26,12,0,6.3,0,1.05),tn("#f7f1e6",.3)),t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)t.getY(n)<.06&&t.setY(n,t.getY(n)-Math.max(0,Fe(Math.atan2(t.getZ(n),t.getX(n))*5))*.035);return e.geometry.computeVertexNormals(),i.add(e,Ht(new et(.022,10,8),tn("#b00d18",.15),.02,.108,.01),Ht(new at(.007,.007,.08,6),tn("#c8a878",.9),-.02,.13)),i.add(Ht(new et(.016,8,8),new Vt({color:new pe("#ffb040").multiplyScalar(8)}),-.02,.175)),i},lights:()=>{let i=new He;for(let e=0;e<14;e++){let t=e/14*6.28;i.add(Ht(new et(.014,8,8),new Vt({color:new pe(["#ff2a18","#ffb020","#28d060","#2a7cff"][e%4]).multiplyScalar(4)}),ai(t)*.075,Fe(t)*.075))}return i.add(Ht(new fn(.075,.006,6,24),tn("#123",.6))),i},cake:()=>{let i=bs(Ht(new at(.46,.5,.36,40),tn("#3a1a0c",.8),0,.18)),e=Ht(new at(.47,.485,.16,60,3),tn("#f7f1e6",.35),0,.31),t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)t.getY(n)<-.05&&Math.hypot(t.getX(n),t.getZ(n))>.3&&t.setY(n,t.getY(n)-Math.max(0,Fe(Math.atan2(t.getZ(n),t.getX(n))*9))*.1);e.geometry.computeVertexNormals(),i.add(e);for(let n=0;n<9;n++){let s=n/9*6.28;i.add(Ht(new et(.045,14,10),tn("#a00c16",.12),ai(s)*.33,.42,Fe(s)*.33))}for(let n=0;n<40;n++){let s=Qn(0,6.28);i.add(Ht(new et(.02,6,5),tn(["#8a3010","#c89030","#4a6a20"][n%3],.4),ai(s)*.485,Qn(.03,.2),Fe(s)*.485))}return i},rocket:()=>{let i=bs(Ht(new at(.045,.045,.26,18),tn("#a80f1a",.35)),Ht(new pi(.06,.12,18),tn("#c8a03a",.25,{metalness:.7}),0,.19),Ht(new at(.007,.007,.5,6),tn("#a8885a",.8),.04,-.22));for(let e of[-.08,.06])i.add(Ht(new at(.047,.047,.03,18),tn("#e8d8a0",.3),0,e));return i},saw:()=>{let i=tn("#c8560f",.35),e=tn("#17171a",.5),t=tn("#b8c0c8",.25,{metalness:.9}),n=bs(Ht(new lt(.13,.17,.11),i,0,-.02),Ht(new lt(.05,.09,.1),e,-.07,-.05),Ht(new fn(.06,.013,8,18,3.4),e,0,.07,0)),s=Ht(new lt(.075,.4,.014),t,0,.27);n.add(s,Ht(new at(.0375,.0375,.014,16),t,0,.47)),n.children.at(-1).rotation.x=Math.PI/2;let r=bs();for(let a=0;a<16;a++)for(let o of[-1,1])r.add(Ht(new lt(.014,.014,.02),e,o*.042,.09+a*.025));return n.add(r),n.userData.teeth=r,n},torch:()=>{let i=mt("brass_blowtorch",{h:.22,yaw:-Math.PI/2});return i.children[0].position.y-=.08,bs(i)},cheese:()=>{let i=new si([[-.15,0],[.15,0],[.15,.15],[-.15,.03]].map(t=>new ee(...t)));for(let[t,n,s]of[[.08,.06,.022],[-.02,.035,.014],[.11,.11,.013]]){let r=new gr;r.absarc(t,n,s,0,7),i.holes.push(r)}let e=Ht(new Os(i,{depth:.13,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:12}),tn("#e2a21c",.38),0,0,-.065);return bs(e,Ht(new lt(.008,.15,.148),tn("#a8481a",.4),.158,.075))}},Ud=(i,e=1)=>({lLx:-Fe(i)*.95*e,kL:Math.max(0,ai(i))*1.25*e,fL:.1,lRx:Fe(i)*.95*e,kR:Math.max(0,-ai(i))*1.25*e,fR:.1,hipY:Math.abs(ai(i))*.025*e-.012,hipX:.16*e,spY:Fe(i)*.22*e,hdX:-.12*e,aLx:Fe(i)*1*e,aRx:-Fe(i)*1*e,eL:-.95,eR:-.95}),LM={aRx:-1.25,aRz:-.5,eR:-.4};function DM(i,e,t){let n=i.kind==="cat",s=Math.abs(i.vx)>25||Math.abs(i.want)>0,r=s&&i.state==="run"?Ud(i.ph):{tail:.3},a=n?e.mice:e.cats,o=a.find(l=>l.f===i.f&&l.state!=="dead"&&Math.abs(l.x-i.x)<190);if(n?(r.tilt=.38,r.lid=.34,s&&!i.item&&o&&Object.assign(r,{aLx:-1.35+Fe(i.ph)*.2,aRx:-1.35-Fe(i.ph)*.2,eL:-.25,eR:-.25,jaw:.45,hipX:.28,hdX:-.25}),i.ai&&i.ai.lick>0&&Object.assign(r,{aRx:-2,aRz:-.75,eR:-1.5,hdX:.25+Fe(t*9)*.12,hdZ:.25,tongue:1,jaw:.3,lid:.75,tilt:0}),o&&(o.saw>0||o.torch>0)&&Object.assign(r,{lid:0,tilt:-.35,jaw:.6,aLx:-2.6,aRx:-2.6,wide:1})):(r.tilt=o?-.3:.32,r.lid=o?0:.32,o&&(r.jaw=.3),i.carry&&(r.aLx=-2.75,r.aRx=-2.75,r.aLz=-.15,r.aRz=-.15,r.eL=r.eR=-.1)),i.item&&!(i.carry&&!n)&&Object.assign(r,LM),i.saw>0&&Object.assign(r,{aRx:-1.3,eR:-.3,aLx:-1.4,aLy:-.5,eL:-.5,jaw:.55,tilt:.5,lid:.2,spZ:Fe(t*60)*.02}),i.torch>0&&Object.assign(r,{aRx:-1.45,eR:-.1,jaw:.4,tilt:.5}),i.throwT>0&&Object.assign(r,{aRx:-1.9+i.throwT/.25*-1.2,eR:-.1,spY:.4}),i.state==="climb")return{aLx:-2.5+Fe(i.ph)*.45,aRx:-2.5-Fe(i.ph)*.45,aLz:-.25,aRz:-.25,eL:-.5,eR:-.5,lLx:-.7+Fe(i.ph)*.5,lRx:-.7-Fe(i.ph)*.5,kL:1.1-Fe(i.ph)*.4,kR:1.1+Fe(i.ph)*.4,hdX:-.4};if(i.state==="air"&&Object.assign(r,{lLx:-1.1,kL:1.5,lRx:.5,kR:1.2,aLx:-2.4,aLz:.1,jaw:.3,lid:0}),i.state==="windup")return{hipY:-.13,hipX:.75,hipZ:Fe(t*42)*.13,lLx:-1.3,lRx:-1.3,kL:1.7,kR:1.7,fL:-.5,fR:-.5,hdX:-.75,aLx:-.9,aRx:-.9,tilt:.55,lid:.2,tail:1.2,jaw:.15,wide:1};if(i.state==="pounce")return{hipX:1.2,hdX:-.9,aLx:-2.6,aRx:-2.6,aLz:-.3,aRz:-.3,eL:-.1,eR:-.1,lLx:.5,lRx:.7,kL:.3,kR:.4,jaw:.75,tilt:.5,lid:.1};if(i.state==="skid")return{hipX:-.35,lLx:-.7,lRx:-.95,kL:.1,kR:.1,aLx:-2.2+Fe(t*24)*.5,aRx:-2+ai(t*24)*.5,jaw:.5,lid:0,wide:1};if(i.state==="stun")return{hdZ:Fe(t*6)*.3,hdX:.15,lid:.62,jaw:.35,tongue:1,spZ:Fe(t*4)*.12,aLz:-.4,aRz:-.4,look:Fe(t*7)};if(i.state==="eat"){let l=2.5-i.eat;return l<.75?{aRx:-2.75,aRz:-.35,eR:-.35,hdX:-.75,chX:-.15,jaw:1,lid:.1}:l<1.7?{jaw:.12+Math.abs(Fe(t*13))*.35,lid:.55,hdX:-.05,aLx:-.8,eL:-1.4,aRx:-.8,eR:-1.4}:{jaw:l<2?.9:.1,hdX:-.3,lid:.6,aLx:-.55,eL:-1.5,tilt:0}}return!n&&(i.taunt>0||!s&&e.cats.some(l=>l.state==="dead"&&l.t<2.6))&&Object.assign(r,{hdX:-.4+Fe(t*17)*.07,jaw:.5+Fe(t*17)*.25,lid:.7,tilt:0,spX:-.12,aLx:i.taunt>0?-2.2:-.8,eL:i.taunt>0?-.4:-1.4,spZ:Fe(t*17)*.03}),i.pull>0&&(r.aLx=-1.6),!s&&i.state==="run"&&(r.hdY=Fe(t*.9)*.25),r}var Od=class{constructor(e,t){this.look=e,this.scene=t,this.c=new Oa(e,{size:e==="boss"?1.07:1}),t.add(this.c.root),this.husks=null,this.yaw=0,this.held={},this.gore=0,this.z=0,e==="boss"&&this.beard()}beard(){let e=new et(.12,26,20),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getY(s),a=1+.22*Fe(t.getX(s)*90+r*30)*.4;t.setXYZ(s,t.getX(s)*a*(r<0?1+r*3:1),r*(r<0?1.9:.5),t.getZ(s)*.55*a)}e.computeVertexNormals(),this.c.b.head.add(Ht(e,tn("#f4efe6",1),0,-.045,.1));let n=Ht(new fn(.158,.024,8,36),tn("#120c0a",.35),0,.03,.015);n.rotation.x=Math.PI/2,this.c.b.spine.add(n,Ht(new lt(.075,.06,.02),tn("#c8a03a",.2,{metalness:.9}),0,.03,.185))}makeHusks(){this.husks||(this.husks=[1,-1].map(e=>{let t=new Oa(this.look,{clip:1,size:this.look==="boss"?1.07:1});return t.side=e,t.root.visible=!1,this.scene.add(t.root),t}))}hold(e){for(let t in this.held)this.held[t].visible=t===e;if(e&&!this.held[e]){let t=this.held[e]=Ys[e]();e==="cake"&&t.scale.setScalar(.36),t.scale.multiplyScalar(this.c.kind==="cat"?1.05:1.45),t.rotation.set(Math.PI/2,e==="torch"?0:-Math.PI/2,0,"YXZ"),e==="axe"&&(t.quaternion.setFromRotationMatrix(new Ge().makeBasis(_i(0,-1,0),_i(0,0,1),_i(-1,0,0))),t.rotateZ(-.35),t.scale.multiplyScalar(1.3)),(e==="saw"||e==="spear"||e==="rocket")&&t.rotation.set(Math.PI,0,0),t.position.set(0,e==="saw"||e==="spear"?-.05:0,.02),this.c.grip.add(t)}}born(){this.c.reset(),this.gore*=.5,this.husks&&this.husks.forEach(e=>e.root.visible=!1),this.c.u.uGore.value=this.gore,this.seam(0)}seam(){}hide(){this.c.root.visible=!1,this.husks&&this.husks.forEach(e=>e.root.visible=!1)}update(e,t,n,s){let r=this.c,a=r.t,o=e.kind==="cat",l=r.root,c=o?-.03-s*.1:.17-s*.08,h=e.face*(Math.PI/2-.38),f;this.gore=Math.max(0,this.gore-n*.012),r.u.uGore.value=Opt.nice?this.gore*.5:this.gore,l.visible=!(e.inv>0&&e.state!=="stun"&&e.state!=="dead"&&e.state!=="hole"&&Fe(a*34)>.35);for(let p of r.face.eyes)p.material.emissiveIntensity=t.mod.dark&&o?2.6:.06;if(e.state==="dead")return this.dying(e,t,n,c);if(r.body.rotation.set(0,0,0),e.state==="climb"&&(h=Math.PI,c=.1),e.state==="hole"){let p=.9-e.hole;c=yi(c,zt+.1,Math.min(1,p*5)*(e.hole<.2?e.hole*5:1)),h=e.hole<.35?0:Math.PI,l.visible=!(p>.22&&e.hole>.22),f=Ud(a*14)}if(r.u.uBurn.value=e.sooty?.9:0,f=f||DM(e,t,a),t.over){let p=t.over.why==="cat"===o;h=0,f=p?{hdX:-.35+Fe(a*15)*.08,jaw:.55+Fe(a*15)*.25,lid:.7,spX:-.1,aLx:o?-.6:-2.6,eL:o?-1.5:-.3,aRx:o?-.6:-2.4+Fe(a*9)*.3,eR:o?-1.5:-.3,hipY:Math.abs(Fe(a*7))*.03}:{hdX:.45,lid:.5,tilt:-.4,spX:.2}}r.pose(f,n,e.state==="pounce"||e.throwT>0?30:17);let u=h-this.yaw;for(;u>Math.PI;)u-=6.283;for(;u<-Math.PI;)u+=6.283;this.yaw+=u*(1-Math.exp(-15*n)),l.rotation.set(0,this.yaw,0),this.z+=(c-this.z)*(1-Math.exp(-14*n)),l.position.set(xt(e.x),Tt(e.y),this.z),e.throwT>0&&(e.throwT-=n),e.pull>0&&(e.pull-=n),this.hold(e.saw>0?"saw":e.torch>0?"torch":e.item&&!(e.carry&&!o)&&e.state!=="climb"?e.item.type:null);let d=this.held.saw;d&&d.visible&&(d.position.x=Qn(-.004,.004),d.userData.teeth.position.y=a*3%.025),o||(this.cheese||=(()=>{let p=Ys.cheese();return p.scale.setScalar(.85),this.scene.add(p),p})(),this.cheese.visible=e.carry&&l.visible,this.cheese.position.set(xt(e.x),Tt(e.y)+.7+Math.abs(Fe(e.ph))*.02,this.z),this.cheese.rotation.set(0,this.yaw-1.2,Fe(e.ph)*.08))}dying(e,t,n,s){let r=this.c,a=r.root,o=e.t,l=e.how,c=r.size,h={lid:0,wide:1,aLz:-.5,aRz:-.5,hdX:.02,shut:o>.3&&o<.4||o>.62&&o<.7};this.hold(null),this.cheese&&(this.cheese.visible=!1),a.visible=!e.gone&&l!=="shred"&&l!=="gone",a.position.set(xt(e.x),Tt(e.y),this.z);let f=(u,d=14)=>{this.yaw+=(u-this.yaw)*(1-Math.exp(-d*n)),a.rotation.set(0,this.yaw,0)};if(l==="split")if(this.makeHusks(),o<.95)f(.05),r.pose(h,n,14),r.u.uSeam.value=an((o-.4)/.35,0,1);else{a.visible=!1;let u=an((o-.95)/.85,0,1),d=u*u;for(let p of this.husks)p.root.visible||(p.root.visible=!0,p.copyPose(r),p.face.lids.forEach((b,m)=>b.U.rotation.copy(r.face.lids[m].U.rotation))),p.root.position.set(xt(e.x)+p.side*(.02+Z0(u)*.16)*c,Tt(e.y)+(u>=1?.05:0),this.z),p.root.rotation.set(0,0,0),p.root.rotation.order="ZYX",p.root.rotation.y=p.side*Z0(u*1.5)*.8,p.root.rotation.z=-p.side*d*1.42,p.clipTo(p.side)}else if(l==="head")r.lost.head||r.lose("head"),r.hat.visible=!1,o<1.8?(f(e.face*1,10),r.pose({...Ud(e.ph,.8),aLx:-1.5+Fe(o*9)*.5,aRx:-1.4+ai(o*11)*.5,aLz:-.3+Fe(o*7)*.4,aRz:-.3+ai(o*8)*.4,eL:-.3,eR:-.3},n)):(r.pose({aLx:-2.4,aRx:-2.2,lLx:.1},n,6),r.body.rotation.x=an((o-1.8)/.3,0,1)**2*1.5);else if(l==="burnt")f(.1),r.u.uBurn.value=an(o*6,0,1),r.u.uGlow.value=Math.max(.15,1-o*.5),r.u.uLen.value=.4,r.pose({...h,aLz:-.1,aRz:-.1,shut:o>.5&&o<.6||o>.9&&o<.98||o>1.1&&o<1.18},n,30);else if(l==="flat"||l==="lamped"){let u=1+Fe(o*26)*.12*Math.exp(-o*3);f(.25,40),r.pose({aLx:-1.4,aRx:-1.4,aLz:.3,aRz:.3,lLz:.7,lRz:.7,lid:0,tongue:1,jaw:.5},n,40),r.body.scale.set(c*1.5*u,c*.075/u,c*1.35*u)}else if(l==="zap")f(0),r.xray(Fe(o*62)>0),r.pose({aLz:.9+Fe(o*70)*.1,aRz:.9+ai(o*66)*.1,eL:-.6,eR:-.6,lLz:.35,lRz:.35,jaw:.9,lid:0,wide:1,tail:2,hdZ:Fe(o*55)*.1},n,40);else if(l==="rocket")this.rk||=(()=>{let u=Ys.rocket();return u.scale.setScalar(1.5),this.scene.add(u),u})(),this.rk.visible=!e.gone,this.rk.position.set(xt(e.x)-.05,Tt(e.y)+.35,this.z+.22),f(.1),r.pose({aLz:1.3+Fe(o*22)*.3,aRz:1.3+ai(o*20)*.3,lLx:Fe(o*19)*.7,lRx:-Fe(o*19)*.7,jaw:.95,lid:0,wide:1},n,30),e.gone&&(this.rk.visible=!1);else if(l==="holed")f(0,20),r.u.uHole.value||r.hole($0(e)?.105:.1),r.pose({...h,hdX:o>.75&&o<1.35?.75:0,aLx:o>.8&&o<1.7?-.9:0,eL:o>.8&&o<1.7?-1.5:-.35,shut:o>.4&&o<.5||o>1.5&&o<1.6},n,13),r.body.rotation.x=-(an((o-1.85)/.32,0,1)**2)*1.5;else if(l==="impaled"){let u=an(o/.26,0,1),d=(e.dir||1)*.95*u,p=an((o-1.5)/1.1,0,1)**2*.3,b=an(xt(e.x)+d,-5.6,5.6);e.px=b*100+640,this.sp||=(()=>{let g=Ys.spear();return g.scale.setScalar(1.25),this.scene.add(g),g})(),this.sp.visible=a.visible,a.position.set(b,Tt(e.y)+($0(e)?.16:.5)*u-p,yi(this.z,zt+.24*c,u)),this.yaw=yi(this.yaw,0,u),a.rotation.set(0,this.yaw,(e.dir||1)*-.14*u);let m=Math.exp(-o*1.6);r.pose({aLx:-.3-1.6*m,aRx:-.3-1.6*m,aLz:-.4+Fe(o*31)*.4*m,aRz:-.4+ai(o*29)*.4*m,lLx:Fe(o*27)*.6*m,lRx:-Fe(o*27)*.6*m,hdX:yi(.7,0,m),jaw:.5,lid:o<1?0:.6,tongue:o>1,wide:o<1},n,24),this.sp.position.set(b,a.position.y+.6*c,a.position.z+.16),this.sp.rotation.set(-Math.PI/2+.1,0,(e.dir||1)*.25)}else if(l==="minced")f(0),a.position.z=0,r.pose({aLz:1.7,aRz:1.7,jaw:1,lid:0,wide:1,lLx:Fe(o*30)*.5,lRx:-Fe(o*30)*.5},n,30);else if(l==="eaten"){let u=e.killer,d=o;if(a.visible=d<.95&&!!u,u){let p=an((d-.45)/.45,0,1);a.position.set(xt(u.x)+u.face*yi(.2,.13,p),Tt(u.y)+yi(1.02,.62,p),.1),a.rotation.set(0,Fe(o*9)*.5,Math.PI),r.body.scale.setScalar(c*yi(1,.55,p)),r.pose({aLz:Fe(o*33)*.9,aRz:ai(o*31)*.9,lLx:Fe(o*28)*.8,lRx:-Fe(o*28)*.8,jaw:.9,lid:0,wide:1},n,30)}}l!=="impaled"&&this.sp&&(this.sp.visible=!1),l==="impaled"&&!a.visible&&(this.sp.visible=!1)}},$0=i=>i.kind==="cat",Zh=class{constructor(){let e=this.r=new wh({antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Mr,e.toneMapping=Er,e.toneMappingExposure=1.12,e.localClippingEnabled=!0,e.domElement.style.gridArea="1/1",document.body.prepend(e.domElement);let t=this.s=new Is;t.fog=new fo("#0c1530",24,60),t.environment=new Ra(e).fromScene(new Nh,.04).texture,t.environmentIntensity=.16,this.cam=new xn(27,16/9,.5,80),this.at=_i(0,3.12,0),this.pos=_i(0,3.4,15.3),this.zoom=0,this.pup=new Map,this.things=new Map,this.pools={},this.t=0,this.q=1.5,this.ms=12,this.shot=null}build(){this.fx=new Yh(this.s),this.icons={},this.house=new Jh(this.s),this.spare={};for(let e of["ginger","smoke","boss","grey","brown"])this.puppet(e);this.post()}puppet(e){if(!this.spare[e]){let t=this.spare[e]=new Od(e,this.s);t.makeHusks(),t.hide()}return this.spare[e]}portraits(e=["ginger","smoke","boss","grey","brown"]){let t=this.r,n=new Is,s=new Gi("#ffe2b8",3.2),r=new xn(24,1,.1,20);n.environment=this.s.environment,n.environmentIntensity=.5,s.position.set(-1.5,2,3),n.add(s);let a=new Gi("#7aa0ff",2.2);a.position.set(2,1,-2),n.add(a),t.setPixelRatio(1),t.setSize(192,192,!1),t.setClearColor(0,0);let o=(l,c,h,f)=>{n.add(c),r.position.set(h.x+f*.35,h.y+f*.05,f),r.lookAt(h),t.render(n,r);let u=document.createElement("canvas");u.width=u.height=192,u.getContext("2d").drawImage(t.domElement,0,0,192,192),this.icons[l]=u,n.remove(c)};for(let l of e){let c=new Oa(l),h=c.kind==="mouse";c.pose({jaw:.35,tilt:.4,lid:.28},.1,99),o(l,c.root,_i(0,h?.575:.96,0),h?1.2:1.4),(l==="ginger"||l==="grey")&&(c.pose({jaw:.1,lid:.55,hdZ:.5,tongue:1,look:.5},.1,99),c.u.uGore.value=.45,o(l+"Dead",c.root,_i(0,h?.575:.96,0),h?1.2:1.4))}for(let l of["axe","spear","bomb","lights","cake","rocket","saw","torch","cheese"]){let c=Ys[l]();c.rotation.set(0,l==="cheese"?-.5:0,l==="cheese"||l==="cake"||l==="bomb"?0:-.7);let h=new Mn().setFromObject(c),f=h.getSize(_i()).length();o(l,c,h.getCenter(_i()),f*2.3)}}post(){let e=new un(8,8,{type:Sn,samples:4}),t=this.comp=new Ih(this.r,e);t.addPass(new Lh(this.s,this.cam)),this.bloom=new Fa(new ee(8,8),.34,.5,1.35),t.addPass(this.bloom),t.addPass(new Dh),this.grade=new Na({uniforms:{tDiffuse:{value:null},t:{value:0},dim:{value:0},hurt:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse; uniform float t,dim,hurt; varying vec2 u; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);} void main(){ vec2 d=u-.5; float v=dot(d,d); vec3 c; c.r=texture2D(tDiffuse,u+d*v*.006).r; c.g=texture2D(tDiffuse,u).g; c.b=texture2D(tDiffuse,u-d*v*.006).b; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.06); c=mix(c,c*c*(3.-2.*c),.25); c*=1.-v*.85; c+=(h(u*900.)-.5)*.028; c=mix(c,vec3(.35,.0,.01)*l*2.,hurt); c*=1.-dim; gl_FragColor=vec4(c,1.); }"}),t.addPass(this.grade)}fit(){let e=Stage.cv,t=parseFloat(e.style.width),n=parseFloat(e.style.height),s=Math.min(devicePixelRatio||1,this.q);this.fw===t&&this.fh===n&&this.fk===s||(this.fw=t,this.fh=n,this.fk=s,this.r.setPixelRatio(s),this.r.setSize(t,n),this.comp.setPixelRatio(s),this.comp.setSize(t,n))}newGame(e){for(let t of this.pup.values())t.hide();this.pup.clear(),this.fx.reset();for(let[,t]of this.things)this.scrap(t);this.things.clear();for(let t of[...e.mice,...e.cats]){let n=this.puppet(t.look);n.gore=0,n.born(),n.yaw=t.face*1.2,this.pup.set(t,n)}this.zoom=0}tell(e,t){if(e==="flame"){for(let n=0;n<3;n++)this.fx.puffs.add(_i(xt(t.x),Tt(t.y),.12),_i(t.face*Qn(3,4.6),Qn(-.25,.35),Qn(-.3,.3)),{r:Qn(.04,.07),grow:.42,life:Qn(.2,.34),add:1,cool:1,col:[3.4,1.6,.6],a:.8,drag:2});Math.random()<.3&&this.fx.flash(t.x+t.face*60,t.y,9,.2)}if(e==="kill"){this.shot={v:t.v,by:t.by,t:0};for(let[s,r]of this.pup)s!==t.v&&s.f===t.v.f&&Math.abs(s.x-t.v.x)<230&&(r.gore=Math.min(.62,r.gore+.2));let n=this.pup.get(t.v);n&&/shred|split|head|holed|impaled/.test(t.how)&&(n.gore=Math.min(.7,n.gore+.3))}if(e==="born"){let n=this.pup.get(t.v);n&&n.born()}if(e==="limb"){let n=this.pup.get(t.v);n&&(n.c.lose(t.part),n.gore=Math.min(.7,n.gore+.25))}}scrap(e){this.s.remove(e),e.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&t.geometry.dispose()})}thing(e,t,n){let s=this.things.get(e);return s||(s=t(),this.s.add(s),this.things.set(e,s)),n.add(e),s}ghostly(e){let t=Cr[e].kind,n=new He,s=new $t({transparent:!0,depthWrite:!1,uniforms:{a:{value:1}},vertexShader:"varying vec3 n,v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v; uniform float a; void main(){ float f=pow(1.-abs(dot(n,v)),1.6); gl_FragColor=vec4(vec3(.55,.75,1.15)*(f*1.8+.12), (f*.8+.1)*a); }"}),r=new Ue(ka(t).geo,s);ka(t).geo.userData.keep=1,r.scale.setScalar(t==="cat"?.85:.52);let a=new Ue(new fn(.13,.012,8,30),new Vt({color:new pe("#ffd870").multiplyScalar(2.4),transparent:!0}));a.rotation.x=1.35,a.position.y=t==="cat"?1.08:.68,n.add(r,a);for(let o of[-1,1]){let l=new si;l.moveTo(0,0),l.quadraticCurveTo(.2,.32,.48,.26),l.quadraticCurveTo(.42,.1,.34,.04),l.quadraticCurveTo(.3,-.04,.2,-.08),l.quadraticCurveTo(.1,-.1,0,0);let c=new Ue(new Bs(l,10),s);c.position.set(o*.06,t==="cat"?.6:.36,-.1),c.scale.set(o*(t==="cat"?1:.6),t==="cat"?1:.6,1),c.userData.d=o,n.add(c)}return n.userData.m=s,n}sync(e,t){this.t+=t;let n=this.t,s=new Set,r=0,a=0;for(let[l,c]of this.pup)c.update(l,e,t,l.kind==="cat"?a++:r++);for(let l of e.cheese){let c=this.thing(l,Ys.cheese,s);c.position.set(xt(l.x),Tt(it[l.f])+.02+Math.abs(Fe(n*2.4+l.x))*.05,.12),c.rotation.y=n*.9+l.x,c.scale.setScalar(.85*Math.min(1,.2+l.t*4))}for(let l of e.gifts){let c=this.thing(l,()=>this.house.parcel(...[["#7c1420","#d8b25a"],["#1d4a7a","#e8e0d0"],["#1f5a38","#a01018"],["#4a2a6a","#d8b25a"],["#b89a5a","#7c1420"]][l.c]),s),h=Math.min(1,l.t*4);c.position.set(xt(l.x),Tt(it[l.f])+(1-h)*.5,.1),c.scale.set(.27*(.4+.6*h),.27*(1+Fe(n*5+l.x)*.025),.27*(.4+.6*h))}for(let[l,c]of this.pup)c.pressed&&(c.pressed=0,l.state!=="dead"&&c.c.body.scale.setScalar(c.c.size));for(let l of e.shots){let c=this.thing(l,()=>l.k==="ball"?Ht(new et(.12,20,16),tn("#22222a",.35,{metalness:.8})):Ys[{stuck:"axe",crumbs:"cake"}[l.k]||l.k](),s);c.position.set(xt(l.x),Tt(l.y),.06);let h=Math.sign(l.vx||1);if(l.k==="axe")c.rotation.set(0,h<0?Math.PI:0,-l.t*20),c.scale.setScalar(1.25);else if(l.k==="stuck")c.position.x=an(xt(l.x),-5.88,5.88),c.rotation.set(0,h<0?Math.PI:0,-1.2+Fe(l.t*45)*.12*Math.exp(-l.t*5));else if(l.k==="spear")c.rotation.z=-h*Math.PI/2;else if(l.k==="rocket")c.rotation.z=-h*Math.PI/2,c.scale.setScalar(1.35);else if(l.k==="bomb")c.rotation.z-=(l.vx||0)*t*.09,c.scale.setScalar(l.fuse<.3?1.35:1.15),Math.random()<.5&&this.fx.spark(l.x,l.y-16,1,{v:160});else if(l.k==="cake"||l.k==="crumbs")if(c.position.y=l.k==="cake"?Tt(l.y):Tt(it[l.f])+(l.hit?.07:0),c.visible=l.k!=="cake"||l.t>.45,l.k==="cake"){let f=an((l.t-.45)/.55,0,1),u=l.e,d=this.pup.get(u);if(c.rotation.z=Fe(l.t*16)*.16*(1-f),c.scale.set(1-.1*f,an((Tt(it[l.f])+1.51-c.position.y)/.47,.05,1+.18*f),1-.1*f),l.t>.4&&l.t<.62&&this.fx.puff(l.x+Qn(-45,45),it[l.f]-140,1,{col:[.5,.45,.38],v:60,up:-40,z:.5}),d&&u.f===l.f&&u.state!=="dead"&&!(u.inv>0)&&Math.abs(u.x-l.x)<66){let p=u.kind==="cat"?1:.58,b=an((c.position.y-Tt(u.y))/p,.1,1),m=d.c.size;d.c.body.scale.set(m*(1+(1-b)*.4),m*b,m),d.pressed=1}}else{let f=Math.cos(l.t*26)*.3*Math.exp(-l.t*6);c.rotation.z=0,c.scale.set(1+f,1-f,1+f)}}for(let l of e.traps)this.thing(l,()=>{let h=Ys.lights();return h.scale.set(4,1.4,1),h.rotation.x=-Math.PI/2+.1,h},s).position.set(xt(l.x),Tt(it[l.f])+.025,.06),Math.random()<.08&&this.fx.spark(l.x+Qn(-30,30),it[l.f]-4,2,{col:[2,4,8],v:120});for(let l of e.ghosts){let c=this.thing(l,()=>this.ghostly(l.look),s);c.position.set(xt(l.x)+Fe(l.t*2)*.12,Tt(l.y)-.2,.55),c.userData.m.uniforms.a.value=Math.min(1,l.t*2)*an((5-l.t)/1.5,0,1),c.children.forEach(h=>{h.userData.d&&(h.rotation.y=h.userData.d*Fe(l.t*9)*.7)}),c.rotation.y=Fe(l.t)*.4}for(let[l,c]of this.things)s.has(l)||(this.scrap(c),this.things.delete(l));this.fx.update(t),this.house.update(t,e,this.fx);let o=[0,0,0,0];for(let l of[...e.mice,...e.cats])o[l.f]=1,l.state==="climb"&&(o[Math.min(3,l.f+1)]=o[Math.max(0,l.f-1)]=1);for(let l of this.fx.bits)l.rest||(o[an(Math.floor((l.p.y+.1)/1.53),0,3)]=1);this.fr=(this.fr||0)+1,this.house.lamps.forEach((l,c)=>{l.s.shadow.autoUpdate=!1,(this.fast?(this.fr+c)%3===0&&o[l.f]:o[l.f]||(this.fr+c)%40===0)&&(l.s.shadow.needsUpdate=!0)}),this.camera(e,t),this.grade.uniforms.t.value=n%7}camera(e,t){let n=[...e.mice,...e.cats].filter(m=>!m.dead),s=e.mode==="cat"?e.cats:e.mice,r=0;for(let m of s)r+=xt(m.x)/s.length;let a=r*.16,o=3.12,l=0,c=this.shot;if(c){c.t+=t;let m={split:2.3,head:2.2,holed:2.5,impaled:2,burnt:1.9,minced:2.4,rocket:1.1,eaten:2.1,zap:1.5}[c.v.how]||1.4,g=e.mode==="demo"?0:[...e.mice,...e.cats].filter(v=>v!==c.v&&v!==c.by&&v.state!=="dead").length,x=an(c.t*5,0,1)*an((m-c.t)*3,0,1);if(c.t>m||c.v.state!=="dead")this.shot=null;else{let v=[c.by||c.v].map(S=>xt(S.x)),y=Math.min(xt(c.v.x),...v),w=Math.max(xt(c.v.x),...v),M=Math.max(1,w-y+2.2),_=c.by&&Math.abs(Tt(c.by.y)-Tt(c.v.y))>1.2;l=x*(e.mode==="versus"||e.mode==="coop"||g||_?.24:an(1.02-M/10,.24,.7)),a=yi(a,(y+w)/2,x),o=yi(o,an(Tt(it[c.v.f])+.62,1.15,5.2),x)}}if(e.over){let m=(e.over.why==="cat"?e.cats:e.mice).find(g=>!g.dead)||n[0];if(m){let g=an(e.over.t/1.2,0,1);l=g*.62,a=yi(a,xt(m.x),g),o=yi(o,an(Tt(m.y)+(m.kind==="cat"?.75:.5),.9,5.3),g)}}let h=1-Math.exp(-(l>this.zoom?7:4)*t);this.zoom+=(l-this.zoom)*h,this.at.x+=(a-this.at.x)*h,this.at.y+=(o-this.at.y)*h;let f=15.3*(1-this.zoom),u=this.fx.shake,d=6.4*this.zoom,p=an(this.at.x,-d-1,d+1),b=this.cam;b.position.set(p+r*.13*(1-this.zoom)+Qn(-1,1)*u*.3,this.at.y+.35*(1-this.zoom*.5)+Qn(-1,1)*u*.3,f),b.lookAt(p+Qn(-1,1)*u*.12,this.at.y+Qn(-1,1)*u*.12,0)}project(e,t){let n=_i(xt(e),Tt(t),.2).project(this.cam);return[(n.x+1)/2*1280,(1-n.y)/2*720]}setFast(e){this.fast=e,this.q=e?.9:1.5,this.was=null,this.locked=0,this.n=0,this.bloom.enabled=!e;for(let t of[this.comp.renderTarget1,this.comp.renderTarget2])t.samples=e?0:4,t.dispose();this.house.moon.shadow.autoUpdate=!e,this.house.moon.shadow.needsUpdate=!0}adapt(){if(!(this.fast||++this.n<100)){if(this.n=0,this.locked>0){this.locked--;return}this.was?(this.ms>this.was.ms*.93&&(this.q=this.was.q,this.locked=15),this.was=null):this.ms>20.5&&this.q>.9?(this.was={q:this.q,ms:this.ms},this.q=Math.max(.9,this.q-.25)):this.ms<17.2&&this.q<1.75&&(this.was=null,this.q=Math.min(1.75,this.q+.1),this.q>1.6&&(this.locked=10))}}render(){let e=performance.now();this.last&&(this.ms=yi(this.ms,Math.min(60,e-this.last),.04)),this.last=e,this.n||=0,this.adapt(),this.fit(),this.comp.render()}};var Hd={};Og(Hd,{EPISODES:()=>dl,G:()=>D,LEVELS:()=>Or,WAYS:()=>Ur,WEAPONS:()=>$h,aiCat:()=>og,aiMouse:()=>lg,conFor:()=>Js,maim:()=>Wn,newGame:()=>zd,tick:()=>Wa,wire:()=>eu});var Gt=(i,e)=>i+Math.random()*(e-i),xs=i=>i[Math.random()*i.length|0],Ha=(i,e,t)=>i<e?e:i>t?t:i,NM=i=>i.map(e=>[Math.random(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),$h={axe:{n:3,name:"AXES",w:3},bomb:{n:2,name:"PLUM BOMBS",w:2},spear:{n:2,name:"SHARPENED CANDY CANES",w:2},torch:{n:1,name:"BLOWTORCH",w:1},lights:{n:2,name:"LIVE FAIRY LIGHTS",w:1},cake:{n:1,name:"ONE-TON FRUITCAKE",w:1},rocket:{n:1,name:"FIREWORK",w:1},saw:{n:1,name:"CHAINSAW",w:1}},Ur={split:"Cut in half",head:"Beheaded",burnt:"Burnt to a crisp",flat:"Fruitcaked",zap:"Electrocuted",rocket:"Sent up with a firework",shred:"Chainsawed",impaled:"Harpooned with a candy cane",minced:"Made into sausages",holed:"Cannonballed",lamped:"Chandeliered",eaten:"Eaten"},FM={split:["Half-price sale.","He was in two minds about it.","Now a cat of two halves."],head:["Quit while you're a head.","Off the top, please.","He never saw it coming. He still can't."],burnt:["Well done.","Chestnuts roasting.","Smells like Christmas."],flat:["Nobody ever eats the fruitcake.","Stollen from us too soon.","A light dusting of cat."],zap:["Shocking.","Current affairs.","He's all lit up."],rocket:["Up on the housetop.","Gone to a better postcode.","Star of wonder."],shred:["Mince pie, anyone?","Some assembly required.","Pulled puss."],impaled:["Hung with care.","He's stuck on you.","Tacked up nicely."],minced:["Pigs in blankets.","Best not to know what's in them.","The wurst is over."],holed:["He had a hole lot to live for.","Hollow victory.","You can see right through him."],lamped:["Lights out.","Fell for it.","Not the brightest."],eaten:["Dinner is served.","Leftovers till Epiphany.","He went down well."]},dl=[{t:"Jingle Bowels",s:"One cat. One house. How hard can it be?",mod:{}},{t:"Silent Fright",s:"He chewed through the fuse box. Watch for the eyes.",mod:{dark:1}},{t:"In the Bleak Midwinter",s:"Burst pipes. The floors are ice.",mod:{ice:1}},{t:"Two Turtle-Necked Toms",s:"He has brought a friend.",mod:{cats:2}},{t:"Santa Claws Is Coming to Town",s:"He takes three deaths to kill. Aim for the limbs.",mod:{boss:1}}],Q0=[dl[0],{t:"Silent Fright",s:"The power is out.",mod:{dark:1}},{t:"In the Bleak Midwinter",s:"The floors are ice.",mod:{ice:1}},{t:"O Holy Fright",s:"Dark, icy, and somebody dies.",mod:{dark:1,ice:1}}],Or=[{n:"MERRY",cat:-22,lives:5},{n:"GRIM",cat:0,lives:3},{n:"MERCILESS",cat:24,lives:2}],UM=(i,e)=>({need:6+Math.round((e===1?5:4.5)*(i-1)/e**.8),ml:e===1?3:3+Math.round((i-1)*(e>2?1:.6))+2*Math.max(0,e-i),boost:1+.07*Math.max(0,i/e-1)}),D=null,me=null,Fr=()=>{},eu=(i,e)=>{me=i,Fr=e},Nr=(i,e,t,n,s={})=>({kind:i,look:e,x:t,y:it[n],f:n,vx:0,vy:0,face:i==="mouse"?1:-1,state:"run",t:0,ph:0,inv:2,item:null,saw:0,torch:0,stun:0,cd:0,carry:!1,taunt:0,hp:1,how:null,stage:0,lad:null,block:0,dead:0,...s}),Ii=i=>i.kind==="cat"?D.mice:D.cats,Ga=()=>[...D.mice,...D.cats];function zd(i,e=1,t={}){let n=i==="solo"||i==="coop"||i==="demo",s=n?dl[(e-1)%dl.length]:Q0[(e-1)%Q0.length],r={...s.mod};n&&e>dl.length&&(r.cats=2,r.dark=e%2,r.ice=e%3===0?1:r.ice);let a=t.hard??1,o=t.party,l=o?.mice.length||0,c=o?.cats.length||0,h=(d,p,b,m)=>Nr(d,p.look,b,m,{seat:p,name:p.name});o&&!c&&(r.cats=Math.max(r.cats||1,Math.ceil(l/2)));let f=l?o.mice.map((d,p)=>h("mouse",d,150+p*62,0)):[Nr("mouse","grey",170,0)],u=c?o.cats.map((d,p)=>h("cat",d,960-p*120,1+p%2)):[Nr("cat",r.boss?"boss":"ginger",960,1,r.boss?{hp:3,boss:1}:{})];if(i==="coop"&&!o&&f.push(Nr("mouse","brown",240,0)),c>1&&!l&&f.push(Nr("mouse","brown",240,0)),!c)for(let d=1;d<(r.cats||1);d++)u.push(Nr("cat",["smoke","tux","snow"][d-1],d%2?500:1100,d%2?2:3));[...f,...u].forEach(d=>d.ai={t:0,r:0,lazy:Gt(5,9),hopc:0}),D={mode:i,level:e,mod:r,hard:a,title:s.t,sub:s.s,need:(n?Math.min(10,5+e)+(i==="coop"?2:0):6)+(i==="versus"?0:2*Math.max(0,l-2)),party:o||null,got:0,mice:f,cats:u,ml:t.ml??(n?Or[a].lives+(i==="coop"?2:0):3)+(i==="versus"?0:Math.max(0,l-2))+(i==="cat"?2*Math.max(0,c-1):0),cl:t.cl??9,cheese:[],gifts:[],shots:[],traps:[],ghosts:[],cons:Dr.map(d=>({...d,c:d,cool:2,t:-1,by:null,fx:0,hot:!1})),giftT:1,t:0,over:null,intro:3.4,bag:[],score:t.score||0,best:{},kills:0,deaths:0,used:new Set},l&&c&&Object.assign(D,UM(l,c));for(let d=0;d<3+(f.length-1);d++)ig();for(let d=0;d<3;d++)sg();return D}function ng(i=0){for(let e=0;e<80;e++){let t=i+(Math.random()*(4-i)|0),[n,s]=Ba(t),r=Gt(n+40,s-40);if([...D.cheese,...D.gifts,...Ga(),...Ks,...Dr].every(o=>o.f!==t||Math.abs(o.x-r)>(o.zone?45:110))&&Lr.every(o=>o.a!==t&&o.a+1!==t||Math.abs(o.x-r)>46))return{x:r,f:t}}return{x:640,f:3}}var ig=()=>D.cheese.push({...ng(1),t:0}),sg=()=>D.gifts.push({...ng(0),t:0,c:Math.random()*5|0}),kd=(i,e,t,n)=>{D.score+=i,n&&me.word(n,e,t+176,{size:20,col:"#ffd98a",low:1})},Va=()=>D.mode==="cat"||D.mode==="versus";function OM(i){return i.kind==="mouse"?(i.carry?240:274)*(i.saw>0?1.15:1)*(D.mode==="cat"?.84+D.level*.025:1):Va()?264*(D.boost||1):(182+Math.min(6,D.level)*11+D.got*6+Or[D.hard].cat)*(i.boss?.86:1)+(i.saw>0?45:0)+(i.rage>0?25:0)}function eg(i,e,t){if(i.t+=t,i.inv=Math.max(0,i.inv-t),i.cd=Math.max(0,i.cd-t),i.taunt=Math.max(0,i.taunt-t),i.rage=Math.max(0,(i.rage||0)-t),i.state==="dead")return HM(i,t);if(i.saw>0&&(i.saw-=t,(i.sT=(i.sT||0)-t)<0&&(i.sT=.08,Sfx.chain())),i.torch>0&&(i.torch-=t,(i.sT=(i.sT||0)-t)<0&&(i.sT=.22,Snd.noise(.3,{f:900,to:1500,v:.25})),zM(i)),i.state==="stun"){i.stun-=t,i.stun<=0&&(i.state="run",i.sooty=0,i.inv=Math.max(i.inv,.9));return}if(i.state==="hole"){i.hole-=t,i.hole<=0&&(i.state="run",i.inv=1.2);return}if(i.state==="eat"){i.eat-=t,i.eat<=0&&(i.state="run");return}let n=OM(i),[s,r]=Ba(i.f),a=D.mod.ice;if(i.state==="windup"){i.vx*=.8,i.wind-=t,i.wind<=0&&(i.state="pounce",i.pt=.34,i.vx=i.face*660,Sfx.whoosh(),Sfx.meow());return}if(i.state==="pounce"||i.state==="skid"){if(i.pt-=t,i.state==="skid"&&(i.vx*=a?.975:.9),i.x+=i.vx*t,(i.x<s||i.x>r)&&(i.x=Ha(i.x,s,r),Math.abs(i.vx)>300)){i.vx*=-.3,i.state="stun",i.stun=.7,i.y=it[i.f],Sfx.thud(),me.shake=.08,me.word("thud",i.x,i.y-120,{size:28});return}i.y=it[i.f]-(i.state==="pounce"?Math.sin((1-i.pt/.34)*Math.PI)*22:0),i.pt<=0&&(i.state==="pounce"?(i.state="skid",i.pt=(Va()?.26:.5)+(a?.35:0)):(i.state="run",i.y=it[i.f]));return}if(i.state==="climb"){let l=i.lad;i.x+=(l.x-i.x)*.35,i.vx=0;let c=e.y||0;i.y+=c*n*.84*t,c&&(i.ph+=t*13),i.climbing=c,i.y<=it[l.a+1]?(i.y=it[l.a+1],i.f=l.a+1,i.state="run",i.block=-1):i.y>=it[l.a]&&(i.y=it[l.a],i.f=l.a,i.state="run",i.block=1);return}if(e.y||(i.block=0),e.y&&i.block!==e.y){let l=Lr.find(c=>Math.abs(i.x-c.x)<33&&(e.y<0&&c.a===i.f||e.y>0&&c.a+1===i.f&&i.state==="run"));if(l){i.state="climb",i.lad=l,i.vy=0;return}}e.hop&&i.state==="run"&&(i.state="air",i.vy=i.kind==="mouse"?-545:-470,Sfx.hop()),i.state==="air"&&(i.vy+=1500*t,i.y+=i.vy*t,i.y>=it[i.f]&&(i.y=it[i.f],i.state="run"));let o=a?e.x?640:260:2600;i.vx+=Ha((e.x||0)*n-i.vx,-o*t,o*t),i.x+=i.vx*t,(i.x<s||i.x>r)&&(i.x=Ha(i.x,s,r),i.vx=0),e.x&&(i.face=Math.sign(e.x)),i.ph+=Math.abs(a?e.x*n||0:i.vx)*t*(i.kind==="mouse"?.085:.062),i.want=e.x||0,e.act&&i.cd<=0&&BM(i)}var _s=i=>i.state!=="dead"&&i.state!=="hole",kM=i=>Ii(i).filter(e=>_s(e)).sort((e,t)=>Math.abs(e.f-i.f)*400+Math.abs(e.x-i.x)-Math.abs(t.f-i.f)*400-Math.abs(t.x-i.x))[0]||Ii(i)[0],pl=(i,e)=>e.f===i.f&&e.x>i.zone[0]&&e.x<i.zone[1]&&_s(e)&&e.state!=="climb",Js=i=>D.cons.find(e=>e.f===i.f&&Math.abs(e.x-i.x)<46&&e.cool<=0&&i.state==="run");function BM(i){let e=kM(i),t=i.item,n=Js(i);if(n&&(!t||Ii(i).some(o=>pl(n,o)))){n.cool=n.c.cool,n.t=0,n.by=i,n.fx=0,i.cd=.4,i.pull=.35,Sfx.click(),Sfx.boing(),n.id==="fire"&&Sfx.fire(),n.id==="bath"&&Sfx.whistle(.5),n.id==="grind"&&Sfx.thud();return}if(!t){if(i.kind==="cat")i.state==="run"&&(i.state="windup",i.wind=Va()?.1:.42,i.cd=1,Va()||Sfx.hiss());else{i.cd=.8,i.taunt=.8,Sfx.raspberry(),me.word(xs(["thbbbpt","your mother was a dog","here, kitty kitty"]),i.x,i.y-78,{size:24});for(let o of D.cats)o.f===i.f&&(o.rage=2.5)}return}i.cd=.3;let s=i.y-(i.kind==="cat"?64:34),r=i.f,a={x:i.x+i.face*22,y:s,f:r,by:i,t:0};t.type==="axe"?(D.shots.push({...a,k:"axe",vx:i.face*800}),Sfx.whoosh()):t.type==="spear"?(D.shots.push({...a,k:"spear",vx:i.face*1050}),Sfx.whoosh()):t.type==="bomb"?(D.shots.push({...a,k:"bomb",vx:i.face*330+i.vx*.4,vy:-330,fuse:1.15}),Sfx.hop()):t.type==="lights"?(D.traps.push({x:i.x,f:r,by:i,t:0}),Sfx.bell()):t.type==="cake"?(D.shots.push({k:"cake",x:e.x,tx:e.x,f:e.f,y:-60,t:0,by:i,e}),Sfx.whistle(1),me.word("look up",e.x,e.y-135,{size:28})):t.type==="rocket"?(D.shots.push({...a,k:"rocket",vx:i.face*640}),Sfx.fire(),Sfx.whistle(.6)):t.type==="saw"?(i.saw=5.5,Sfx.laugh()):t.type==="torch"&&(i.torch=4.2,Sfx.fire()),i.throwT=.25,--t.n<=0&&(i.item=null)}function zM(i){let e=i.x+i.face*24,t=i.y-(i.kind==="cat"?66:36);if(Fr("flame",{x:e,y:t,face:i.face}),i.torch<4)for(let n of Ii(i))n.f===i.f&&Math.abs(n.y-i.y)<60&&(n.x-i.x)*i.face>0&&Math.abs(n.x-i.x)<135&&Wn(n,"burnt",i)}function rg(i){i.carry&&(i.carry=!1,D.cheese.push({x:i.x,f:i.f,t:0}))}function Wn(i,e,t){if(i.state==="dead"||i.inv>0||i.state==="hole"||D.over)return!1;let n=i.kind==="cat";if(i.state==="climb"&&(i.f=Math.abs(i.y-it[i.lad.a])<76?i.lad.a:i.lad.a+1),i.hp>1){i.hp--,i.state="stun",i.stun=1.5,i.y=it[i.f],i.item=null,i.saw=i.torch=0;let c=i.hp===2?"armL":"armR";return Fr("limb",{v:i,part:c}),Sfx.chop(),Sfx.scream("cat"),me.word(i.hp===2?"It's only a scratch.":"He's 'armless now.",i.x,i.y-165,{size:32,life:2}),kd(150,i.x,i.y-120),me.blood(i.x,i.y-75,50,{v:560}),me.gib("arm",i.x,i.y-80,{data:i.look}),me.shake=.2,!0}rg(i),Object.assign(i,{state:"dead",how:e,t:0,item:null,saw:0,torch:0,vx:0,stage:0,killer:t,x0:i.x}),i.y=it[i.f],n?D.cl--:D.ml--,n?D.kills++:D.deaths++,i.nDead=(i.nDead||0)+1,t&&t!==i&&(t.nKill=(t.nKill||0)+1);let s=i.kind+":"+(i.boss?"boss":e),r=!D.used.has(s);D.used.add(s),Fr("kill",{v:i,how:e,by:t,key:s}),me.word(xs(FM[e]),i.x,i.y-(n?165:105),{size:32,life:2.2}),n&&D.mode!=="cat"&&kd(r?300:150,i.x,i.y-130,r?"+300  new method":"+150");let a=n?1:.55,o=i.y-60*a,l=t&&Math.sign(i.x-t.x)||1;if(Fr("slow",{t:.5}),e==="split"&&(Sfx.chop(),me.shake=.1),e==="head"&&(Sfx.chop(),Sfx.scream(i.kind),me.shake=.12,me.gib("head",i.x,i.y-95*a,{vx:l*160,vy:-560,vz:1.1,data:i.look}),me.blood(i.x,i.y-80*a,60,{dir:-Math.PI/2,v:560})),e==="burnt"&&(Sfx.scream(i.kind),me.blood(i.x,o,14)),e==="flat"||e==="lamped"){Sfx.thud(),Sfx.splat(.05),e==="flat"&&Sfx.boing(),me.shake=.28;for(let c of[0,Math.PI])me.blood(i.x,i.y-8,45,{dir:c,spread:.45,v:680,lift:60});me.gib("eye",i.x,i.y-20),me.pool_(i.x,i.y,.55*a+.15),me.puff(i.x,i.y,8,{col:[.4,.36,.3]})}if(e==="zap"&&(Sfx.zap(),Sfx.scream(i.kind),me.flash(i.x,o,7,1.1,"#8ac8ff")),e==="rocket"&&Sfx.scream(i.kind),e==="shred"&&(Sfx.scream(i.kind),Sfx.splat(),Sfx.splat(.15),me.shake=.22,me.gibs(i.look,i.x,o,14),me.gib("head",i.x,o-20,{data:i.look}),me.blood(i.x,o,190,{v:720,lift:150,zv:4}),me.gib("hat",i.x,o-40),me.pool_(i.x,i.y,.6*a)),e==="holed"){Sfx.splat(),me.shake=.2,me.blood(i.x,o,90,{dir:0,spread:.35,v:900});for(let c=0;c<4;c++)me.gib(xs(["guts","steak","bone"]),i.x,o,{vx:Gt(200,700),vy:Gt(-250,-50),s:a})}return e==="impaled"&&(Sfx.chop(),Sfx.scream(i.kind),me.blood(i.x,o,40,{dir:l>0?0:Math.PI,v:620}),i.dir=l),e==="minced"&&(Sfx.scream(i.kind),Sfx.whistle(.4)),e==="eaten"&&(Sfx.scream("mouse"),Object.assign(t,{state:"eat",eat:2.5,vx:0,y:it[t.f],meal:i,burp:0,crunch:0}),me.shake=.06),n&&setTimeout(Sfx.laugh,900),!0}function HM(i,e){let t=i.kind==="cat",n=t?1:.55,s=i.t,r=i.how,a=2.7,o=(x,v,y)=>{i.stage<x&&s>=v&&(i.stage=x,y())},l=-Math.PI/2;if(r==="split"&&(o(1,.95,()=>{Sfx.splat(),Sfx.scream(i.kind),me.blood(i.x,i.y-80*n,120,{dir:l,spread:.7,v:640,zv:3});for(let x of["guts","guts","steak","eye"])me.gib(x,i.x,i.y-50*n,{s:n,vx:Gt(-160,160),vy:Gt(-380,-160),vz:Gt(.6,1.6)});me.pool_(i.x,i.y,.7*n)}),s>.95&&s<1.8&&me.blood(i.x+Gt(-20,20)*n,i.y-Gt(30,105)*n,4,{dir:l,spread:.9,v:380,s:t?1:.7}),o(2,1.75,()=>Sfx.thud()),a=3),r==="head"&&(s<1.8&&(i.x=Ha(i.x+Math.sin(s*5)*210*e,...Ba(i.f)),i.face=Math.cos(s*5)>0?1:-1,i.ph+=e*13,Math.random()<.9&&me.blood(i.x,i.y-88*n,3,{dir:l,spread:.3,v:260+260*Math.abs(Math.sin(s*7))})),o(1,2.05,()=>{Sfx.thud(),me.pool_(i.x+30*i.face,i.y,.5*n)}),a=2.9),r==="burnt"&&(Math.random()<.5&&s<2&&me.puff(i.x,i.y-90*n,1,{v:20,up:70}),o(1,1.6,()=>{i.gone=1,Sfx.bones(),me.puff(i.x,i.y-50*n,22,{v:90,up:20});for(let x=0;x<16;x++)me.gib("ash",i.x+Gt(-14,14),i.y-Gt(4,90)*n,{vx:Gt(-60,60),vy:Gt(-60,20),s:n*1.2});for(let x of[-1,1])me.gib("eye",i.x+x*6,i.y-95*n,{vx:x*30,vy:-60,s:n});me.gib("hat",i.x,i.y-112*n,{vx:0,vy:0,s:n})})),r==="zap"&&(s<1.15&&me.spark(i.x+Gt(-24,24),i.y-Gt(10,110)*n,2,{col:[2,4,8]}),o(1,1.15,()=>{i.gone=1,Sfx.bones();for(let x=0;x<11;x++)me.gib("bone",i.x,i.y-Gt(20,90)*n,{vx:Gt(-90,90),vy:Gt(-160,0),s:n});me.gib("ribs",i.x,i.y-60*n,{vx:10,vy:-60,s:n}),me.gib("skull",i.x,i.y-95*n,{vx:25,vy:-160,s:n}),me.gib("hat",i.x,i.y-120*n,{vx:0,vy:-60,s:n}),me.puff(i.x,i.y-50,10)})),r==="rocket"&&!i.gone){if(i.vy2=(i.vy2||160)+1500*e,s>.4&&(i.y-=i.vy2*e),me.fire(i.x,i.y+6,2,{up:-1.4}),me.puff(i.x,i.y+10,1,{v:40}),i.y<-10){i.gone=1,i.vy2=0,me.boom(i.x,0,1.4);for(let x=0;x<5;x++)me.spark(i.x+Gt(-90,90),Gt(-60,60),60,{v:900,col:[[8,1.5,1],[1.5,7,2],[7,5,1],[2,3,9]][x%4]});me.gibs(i.look,i.x,-10,14,{vy:-200,vz:2.2}),me.gib("head",i.x,-10,{data:i.look,vz:2}),me.gib("hat",i.x,-20),me.blood(i.x,0,160,{v:800,zv:5,z:.6})}a=3}if(r==="rocket"&&(a=3),r==="impaled"&&(s>.3&&s<2.2&&Math.random()<.5&&me.blood(i.px??i.x,i.y-(60-s*12)*n,1,{dir:Math.PI/2,v:80,z:-1.2}),a=2.9),r==="holed"&&(s>.3&&s<1.7&&Math.random()<.5&&me.blood(i.x,i.y-50*n,2,{dir:Math.PI/2,v:160,z:.1}),o(1,2.1,()=>{Sfx.thud(),me.pool_(i.x,i.y,.5*n)}),a=2.9),r==="minced"&&(s<.5&&(i.y+=420*s*e*3),o(1,.42,()=>{i.gone=1,i.y=it[i.f],Sfx.crunch(),me.shake=.15}),s>.45&&s<1.7&&(me.blood(822,690,7,{dir:l,spread:.22,v:760,zv:2.4}),Math.random()<.14&&(Sfx.chain(),me.gib(xs(["bone","eye","steak","bone"]),822,680,{vx:Gt(-200,200),vy:Gt(-900,-500),s:n}))),s>1.1&&s<2.6&&Math.random()<e*5&&(Sfx.splat(),me.gib("sausage",880,640,{vx:Gt(60,260),vy:-160,vz:Gt(.6,1.3)})),a=3.1),s<a)return;if(r!=="eaten"&&r!=="gone"&&D.ghosts.push({x:i.x,y:Math.max(i.y,120),t:0,look:i.look,left:t?D.cl:D.ml,cat:t}),(t?D.cl:D.ml)<=0){i.gone=1,i.dead=1,i.how="gone",i.t=-99,Ii({kind:t?"mouse":"cat"}).some(x=>!x.dead)||ag(t?"lives":"cat");return}let h=Ii(i).filter(_s),f=h[0]||Ii(i)[0],u={x:640,f:0},d=-1,p=t?[0,1,2,3].flatMap(x=>[250,640,1030].map(v=>({x:v,f:x}))):Ks;for(let x of p){let v=Math.abs(x.f-f.f)*400+Math.abs(x.x-f.x)+Gt(0,120);v>d&&(d=v,u=x)}let b=i.ai,m=i.boss?3:1,g=i.boss;for(let x of["gone","vy2","px","killer","dir"])delete i[x];Object.assign(i,Nr(i.kind,i.look,u.x,u.f),{ai:b,hp:m,boss:g,inv:t?1:2.2}),Fr("born",{v:i}),me.puff(i.x,i.y-40,12,{col:[.5,.5,.55]}),Sfx.bell()}function ag(i){if(D.over)return;let e=D.mode==="versus"||i!=="cat"==(D.mode!=="cat");D.over={why:i,t:0,won:e},Ga().forEach(t=>t.saw=t.torch=0),e&&i!=="cat"&&(D.score+=D.ml*200),Music.stop(),e?Sfx.tada():Sfx.wahwah(),Fr("over",D.over)}function GM(i){for(let e of D.shots){e.t+=i;let[t,n]=Ba(e.f),s=(r,a,o=0)=>{for(let l of Ii(e.by)){let c=l.kind==="cat"?118:62;if(_s(l)&&Math.abs(l.y-it[e.f])<70&&Math.abs(l.x-e.x)<r&&l.y-c<e.y+14&&e.y<l.y+6&&Wn(l,typeof a=="function"?a(l):a,e.by))return l}};if(e.k==="axe")e.x+=e.vx*i,s(34,()=>Math.random()<.5?"split":"head")?e.dead=1:(e.x<t-26||e.x>n+26)&&(e.k="stuck",e.t=0,Sfx.thud());else if(e.k==="stuck")e.t>2.5&&(e.dead=1);else if(e.k==="spear")e.x+=e.vx*i,(s(36,"impaled")||e.x<t-40||e.x>n+40)&&(e.dead=1);else if(e.k==="bomb"){e.vy+=1300*i,e.x+=e.vx*i,e.y+=e.vy*i;let r=it[e.f]-13;if(e.y>r&&(e.y=r,e.vy*=-.45,e.vx*=.7),(e.x<t||e.x>n)&&(e.vx*=-1,e.x=Ha(e.x,t,n)),e.fuse-=i,e.fuse<.95)for(let a of Ii(e.by))_s(a)&&a.inv<=0&&Math.abs(a.y-it[e.f])<70&&Math.abs(a.x-e.x)<26&&(e.fuse=0);e.fuse<=0&&(e.dead=1,Bd(e.x,e.y,e.f,e.by))}else if(e.k==="cake"){e.t<.55&&(e.tx+=(e.e.x-e.tx)*.2,e.f=e.e.f);let r=Ha((e.t-.45)/.55,0,1);e.x=e.tx,e.y=it[e.f]-145*(1-r*r)-4,r>=1&&(e.k="crumbs",e.t=0,e.hit=Math.abs(e.e.x-e.x)<66&&Math.abs(e.e.y-it[e.f])<90&&Wn(e.e,"flat",e.by),me.shake=.28,e.hit||(Sfx.thud(),me.word("missed",e.x,e.y-60,{size:26})))}else e.k==="crumbs"?e.t>1.2&&(e.dead=1,me.puff(e.x,it[e.f]-25,16,{col:[.2,.1,.05],v:160})):e.k==="rocket"&&(e.x+=e.vx*i,me.fire(e.x-Math.sign(e.vx)*24,e.y,1,{vx:-e.vx*.4,up:.2,r:.7}),s(44,"rocket")?e.dead=1:(e.x<t-10||e.x>n+10)&&(e.dead=1,Bd(e.x,e.y,e.f,e.by)))}D.shots=D.shots.filter(e=>!e.dead);for(let e of D.traps)if(e.t+=i,e.t>.3)for(let t of Ii(e.by))!e.dead&&t.f===e.f&&Math.abs(t.x-e.x)<24&&it[e.f]-t.y<14&&t.state!=="climb"&&Wn(t,"zap",e.by)&&(e.dead=1);D.traps=D.traps.filter(e=>!e.dead);for(let e of D.cons){if(e.cool=Math.max(0,e.cool-i),e.hot=e.cool<=0&&Ga().some(n=>n.state==="run"&&n.f===e.f&&Math.abs(n.x-e.x)<260&&Ii(n).some(s=>pl(e,s))),e.t<0)continue;let t=e.t;if(e.t+=i,e.t>9){e.t=-1;continue}if(e.id==="cannon"){t<.15&&e.t>=.15&&D.shots.push({k:"ball",x:340,y:it[3]-42,f:3,by:e.by,t:0});continue}if(e.t>e.delay&&t<e.delay+e.on)for(let n of Ga())n!==e.by&&pl(e,n)&&!(e.id==="grind"&&n.state==="air")&&Wn(n,e.how,e.by)}for(let e of D.shots)if(e.k==="ball"){e.x+=1500*i;for(let t of Ga())t!==e.by&&_s(t)&&t.f===3&&Math.abs(t.x-e.x)<40&&it[3]-t.y<40&&Wn(t,"holed",e.by);e.x>1160&&(e.dead=1,me.shake=.15,Sfx.thud(),me.puff(1150,it[3]-42,14,{col:[.3,.22,.15],v:220}))}}function Bd(i,e,t,n){me.boom(i,e-14);for(let s of Ga())if(!(Math.abs(s.y-it[t])>80||Math.abs(s.x-i)>125||!_s(s)))if(s.kind===n.kind){if(s.inv>0)continue;s===n&&s.kind==="cat"&&!Va()?Wn(s,"burnt",null):(rg(s),s.state="stun",s.stun=1.4,s.y=it[s.f],s.sooty=1,me.word("oops",s.x,s.y-100,{size:30}),Sfx.scream(s.kind))}else Wn(s,"burnt",n)}function za(i,e,t){let n=[{f:i.f,x:i.x},{f:e.f,x:e.x}];Lr.forEach(h=>n.push({f:h.a,x:h.x,l:h,up:1},{f:h.a+1,x:h.x,l:h,up:0}));let s=n.length,r=Array(s).fill(1e9),a=Array(s).fill(-1),o=Array(s).fill(0);for(r[0]=0;;){let h=-1;for(let u=0;u<s;u++)!o[u]&&(h<0||r[u]<r[h])&&(h=u);if(h<0||r[h]>=1e9||(o[h]=1,h===1))break;let f=n[h];for(let u=1;u<s;u++){if(o[u])continue;let d=n[u],p=1e9;if(f.f===d.f){if(p=Math.abs(f.x-d.x)+1,t)for(let b of t)b.f===f.f&&b.state!=="dead"&&b.x>Math.min(f.x,d.x)-90&&b.x<Math.max(f.x,d.x)+90&&(p+=900)}else f.l&&f.l===d.l&&(p=190);r[h]+p<r[u]&&(r[u]=r[h]+p,a[u]=h)}}let l=1;for(;a[l]>0;)l=a[l];let c=n[l];return l===1||a[l]<0?{cost:r[1],x:e.x}:Math.abs(c.x-i.x)<14?{cost:r[1],x:c.x,y:c.up?-1:1}:{cost:r[1],x:c.x}}var tg=(i,e)=>{let t=e-i.x-(D.mod.ice?i.vx*.18:0);return Math.abs(t)<8?0:Math.sign(t)},Qh=(i,e,t)=>{if(i.state==="climb")return{x:0,y:i.ai.dir||-1};let n=za(i,e,t);return n.y?(i.ai.dir=n.y,{x:tg(i,n.x),y:n.y}):{x:tg(i,n.x)}};function og(i,e){let t=i.ai,n=D.mice.filter(h=>_s(h)&&h.inv<=.3);if(t.t+=e,t.lick>0)return t.lick-=e,{};let s=n.sort((h,f)=>za(i,h).cost-za(i,f).cost)[0];if((t.lazy-=e)<0&&i.state==="run"&&i.saw<=0&&(t.lazy=Gt(8,14),s&&!(s.f===i.f&&Math.abs(s.x-i.x)<240)))return t.lick=1.2,me.word(xs(["lick lick","ooh, a bauble","yawn","what was I doing?"]),i.x,i.y-140,{size:22}),{};if(!s)return(!t.wander||(t.wt-=e)<0)&&(t.wander=xs(D.cheese)||{x:640,f:1},t.wt=3),Qh(i,t.wander);let r=s.state==="climb"?{x:s.lad.x,f:s.y<(it[s.lad.a]+it[s.lad.a+1])/2?s.lad.a+1:s.lad.a}:s;if(s.carry&&i!==D.cats[0]&&s.f!==i.f){let h=Ks.slice().sort((f,u)=>za(s,f).cost-za(s,u).cost)[0];r={x:h.x+(h.x<640?230:-230),f:h.f}}let a=s.f===i.f&&s.state!=="climb",o=s.x-i.x,l=Qh(i,r);i.state==="climb"&&Math.random()<.004&&(t.dir*=-1);let c=Js(i);if(c&&D.mice.some(h=>pl(c,h))&&Math.random()<.02+D.level*.01&&(l.act=!0),a&&Math.sign(o)===i.face&&i.state==="run"){if(!i.item&&Math.abs(o)<190&&Math.abs(o)>50&&!Js(i)&&Math.random()<.055+D.level*.006&&(l.act=!0),i.item&&Math.random()<.035){if(/bomb|torch/.test(i.item.type)&&Math.random()<.5){let h=i.item.type;return i.item=null,me.word("wrong end",i.x,i.y-150,{size:28}),h==="bomb"?Bd(i.x,i.y-60,i.f,i):(i.inv=0,Wn(i,"burnt",null)),{}}l.act=!0}}else i.item&&Math.random()<.004&&(l.act=!0);return l}function lg(i,e){let t=i.ai,n=D.cats.filter(d=>_s(d)),s=n.filter(d=>d.f===i.f&&d.state!=="climb").sort((d,p)=>Math.abs(d.x-i.x)-Math.abs(p.x-i.x))[0],r=s?s.x-i.x:0,a=Math.abs(r);if(t.hopc-=e,t.r-=e,(i.saw>0||i.torch>0)&&n.some(d=>d.inv<=0))return Qh(i,n.find(d=>d.inv<=0));if(i.state==="climb"){let d=n.find(p=>p.state==="climb"&&p.lad===i.lad);return d&&(t.dir=Math.sign(i.y-d.y)||1),{x:0,y:t.dir||-1}}let o=Js(i);if(o&&D.cats.some(d=>pl(o,d)&&d.inv<=0)&&t.r<0&&(t.r=.3,Math.random()<.6))return{act:!0};if(s&&i.item&&a<420&&a>60&&t.r<0){let d=i.item.type;if(t.r=Gt(.25,.8),d==="lights"){if(a<300)return{act:!0}}else{if(d==="cake"||d==="saw")return{act:!0};if(!(d==="torch"&&a>200)){if(i.face===Math.sign(r))return{act:!0};t.turn=.1}}}if(t.turn>0)return t.turn-=e,t.r=0,{x:Math.sign(r)};if(i.item&&i.item.type==="cake"&&n.some(d=>d.inv<=0)&&t.r<0)return t.r=1,{act:!0};let l=null,c=1e9,h=D.mice.find(d=>d!==i),f=i.carry?Ks:[...D.cheese.filter(d=>!(h&&h.ai.goal===d&&D.cheese.length>1)),...i.item?[]:D.gifts];for(let d of f){let p=za(i,d,n).cost;p<c&&(c=p,l=d)}t.goal=l;let u=l?Qh(i,l,n):{x:0};if(s&&a<150&&t.hopc<0&&(s.state==="pounce"||a<105&&Math.sign(u.x||0)===Math.sign(r))&&Math.random()<.5&&(t.hopc=.7,u.hop=!0,u.x=Math.sign(r)),s&&a<200&&s.state!=="skid"&&i.state==="run"&&Math.sign(u.x||0)===Math.sign(r)&&!u.hop&&!u.y){let[d,p]=Ba(i.f),b=-Math.sign(r);(b<0?i.x-d:p-i.x)>60&&(u.x=b)}return u}function Wa(i,e){let t=D;if(t.t+=i,t.intro>0){t.intro-=i;return}t.over&&(t.over.t+=i);let n=t.mice,s=t.cats;if(n.forEach((o,l)=>{o.dead||eg(o,t.over?{}:e.mice[l]||(t.over?{}:lg(o,i)),i)}),s.forEach((o,l)=>{o.dead||eg(o,t.over?{}:e.cats[l]||og(o,i),i)}),D!==t)return;GM(i);for(let o of t.cheese)o.t+=i;for(let o of t.gifts)o.t+=i;let r=o=>o.state!=="dead"&&o.state!=="hole"&&o.state!=="stun",a=(o,l,c)=>o.f===l.f&&Math.abs(o.x-l.x)<c&&o.state!=="climb";if(!t.over){for(let o of n)if(r(o))if(o.carry){if(o.state!=="air"){let l=Ks.find(c=>a(o,c,26));l&&(o.carry=!1,t.got++,o.nHome=(o.nHome||0)+1,o.state="hole",o.hole=.9,o.x=l.x,o.vx=0,Sfx.ding(),Sfx.laugh(),kd(100,l.x,it[l.f]-105,`${t.got} of ${t.need}`),t.got>=t.need?ag("cheese"):(ig(),Music.play(Music.name||"jingle",1+t.got*.045)))}}else{let l=t.cheese.findIndex(c=>a(o,c,34)&&c.t>.4);l>=0&&(t.cheese.splice(l,1),o.carry=!0,Sfx.squeak())}for(let o of[...n,...s])if(r(o)&&o.state!=="eat"){let l=t.gifts.findIndex(c=>a(o,c,34)&&c.t>.5);if(l>=0&&!o.item&&o.saw<=0&&o.torch<=0){let c=t.gifts.splice(l,1)[0],h=o.kind==="cat"&&!Va();if(me.spark(c.x,it[c.f]-20,14),h&&Math.random()<.45)o.state="stun",o.stun=1.2,me.word(xs(["socks","empty","a gift voucher"]),o.x,o.y-145,{size:28}),Sfx.boing();else{t.bag.length||(t.bag=NM(Object.entries($h).flatMap(([u,d])=>Array(d.w).fill(u))));let f=t.bag.pop();h&&(f=xs(["axe","bomb","bomb","spear","torch"])),o.item={type:f,n:$h[f].n},me.word($h[f].name,o.x,o.y-(o.kind==="cat"?150:92),{size:26}),Sfx.bell()}}}(t.giftT-=i)<0&&(t.giftT=3.2,t.gifts.length<4+n.length-1&&sg());for(let o of s)for(let l of n)if(r(l)&&r(o)&&o.state!=="eat"&&Math.abs(l.x-o.x)<40&&o.inv<=0){let c=o.y-l.y;l.saw>0&&Math.abs(c)<80?Wn(o,"shred",l):o.saw>0&&Math.abs(c)<80?Wn(l,"shred",o):c>-40&&c<60&&l.inv<=0&&(o.face=Math.sign(l.x-o.x)||o.face,Wn(l,"eaten",o))}}for(let o of s)if(o.state==="eat"){let l=2.5-o.eat;if(l>.75&&!o.crunch&&(o.crunch=1,Sfx.crunch()),l>.7&&l<1.6&&Math.random()<.5&&me.blood(o.x+o.face*12,o.y-90,3,{v:200,zv:4}),l>1.75&&!o.burp){o.burp=1,Sfx.burp(),me.word("burp",o.x+o.face*40,o.y-130,{size:34});for(let c=0;c<5;c++)me.gib(xs(["bone","bone","eye"]),o.x+o.face*20,o.y-88,{vx:o.face*Gt(80,300),vy:Gt(-260,-60),s:.6});me.gib("hat",o.x+o.face*20,o.y-88,{vx:o.face*200,vy:-260,s:.7,data:"#14532d"})}}for(let o of t.ghosts)o.t+=i,o.y-=70*i;t.ghosts=t.ghosts.filter(o=>o.t<5)}var cg=100,VM=190,fg=["x","y","f","vx","vy","face","state","t","ph","inv","item","saw","torch","stun","cd","carry","taunt","hp","how","stage","lad","block","dead","eat","wind","pt","want","gone","vy2","px","killer","dir","x0","meal","burp","crunch","sooty","hole","rage","throwT","pull","climbing"],WM={shred:9,holed:8,minced:8,rocket:8,split:7,impaled:7,head:7,flat:6,lamped:6,zap:5,burnt:5,eaten:4},hg=i=>{let e={};for(let t of fg)e[t]=i[t];return e.item=i.item&&{...i.item},e.lick=i.ai?i.ai.lick:0,e},ug=(i,e)=>{for(let t of fg)e[t]===void 0?delete i[t]:i[t]=e[t];i.item=e.item&&{...e.item},i.ai&&(i.ai.lick=e.lick)},tu=class{constructor(e){this.view=e,this.ring=[],this.best=null,this.calls=[],this.deep=0,this.busy=!1,this.on=!1}listen(e){let t=this,n=(r,a,o,l)=>{t.busy&&!t.deep&&t.calls.push([r,a,l]),t.deep++;try{return o(...l)}finally{t.deep--}};for(let r of Object.keys(Sfx)){let a=Sfx[r];typeof a=="function"&&(Sfx[r]=(...o)=>n(0,r,a,o))}let s={get shake(){return e.shake},set shake(r){t.busy&&!t.deep&&t.calls.push([2,"shake",[r]]),e.shake=Math.max(e.shake,r)}};for(let r of["word","blood","gib","gibs","puff","boom","spark","fire","flash","pool_"])s[r]=(...a)=>n(1,r,(...o)=>e[r](...o),a);return s}fresh(){this.ring=[],this.best=null,this.on=!1,this.calls=[]}tell(e,t){if(!this.busy||e==="slow"||e==="over"||(this.calls.push([3,e,[t]]),e!=="kill"))return;let n=t.v,s=(n.kind==="cat"?D.cl:D.ml)<=0,r=this.last&&D.t-this.last<1.3;this.last=D.t;let a=(WM[t.how]||3)+(n.seat?2:0)+(t.by&&t.by.seat?1:0)+(r?4:0)+(s?2:0)+(n.boss?2:0)+Math.random()*2;(!this.best||a>this.best.worth)&&(this.best={worth:a,v:n,how:t.how,by:t.by&&t.by!==n?t.by:null,frames:this.ring.slice(-cg),left:VM,at:0})}step(e,t){if(D.mode==="demo")return t();let n=D;this.g!==n&&(this.g=n,this.fresh(),this.last=0,this.ids=new Map),this.calls=[],this.busy=n.intro<=0;try{t()}finally{this.busy=!1}if(D!==n||n.intro>0)return;let s={dt:e,calls:this.calls,A:[...n.mice,...n.cats].map(hg),L:["cheese","gifts","shots","traps","ghosts"].map(a=>n[a].map(o=>[o,{...o}])),C:n.cons.map(a=>({t:a.t,cool:a.cool,hot:a.hot}))};this.ring.push(s),this.ring.length>cg&&this.ring.shift();let r=this.best;r&&r.left>0&&(r.frames.push(s),r.left--)}title(){let e=this.best,t=n=>n.name||(n.boss?"Santa Claws":n.kind==="cat"?n.look==="ginger"?"Mangles":"The other cat":n.look==="grey"?"Gouda":"The other mouse");return[t(e.v),Ur[e.how].toLowerCase()+(e.by?" by "+t(e.by):""),e.v,e.by]}play(){let e=this.best,t=this.g;if(!e||e.frames.length<40||t!==D)return!1;this.on=!0,this.i=0,this.u=0,this.t=0,this.all=[...t.mice,...t.cats],this.end=this.all.map(hg),this.same=new Map,this.R={...t,over:null,intro:0,mode:"demo",cons:t.cons.map(n=>({...n,t:-1,fx:0}))},this.kill=e.frames.findIndex(n=>n.calls.some(s=>s[0]===3&&s[1]==="kill"&&s[2][0].v===e.v)),this.view.shot=null,this.view.fx.reset();for(let[,n]of this.view.pup)n.born(),n.gore=0;return!0}run(e){let t=this.best,n=this.view,s=this.i-this.kill,r=s>-14&&s<30?.3:s<0?.75:.6;this.t+=e,this.u+=e*r;let a=0;for(;this.i<t.frames.length&&this.u>=t.frames[this.i].dt;){let o=t.frames[this.i++];this.u-=o.dt,a+=o.dt,this.all.forEach((l,c)=>{ug(l,o.A[c]),l.inv=0}),["cheese","gifts","shots","traps","ghosts"].forEach((l,c)=>{this.R[l]=o.L[c].map(([h,f])=>{let u=this.same.get(h);return u||this.same.set(h,u={}),Object.assign(u,f)})}),o.C.forEach((l,c)=>{let h=this.R.cons[c];l.t<h.t&&(h.fx=0),Object.assign(h,l)});for(let[l,c,h]of o.calls)l===0?Sfx[c](...h):l===1?n.fx[c](...h):l===2?n.fx.shake=Math.max(n.fx.shake,h[0]):n.tell(c,h[0])}return t.frames[this.i-1]||(a=0),n.sync(this.R,e*r),this.i>=t.frames.length?(this.stop(),!1):!0}stop(){if(this.on){this.on=!1,this.all.forEach((e,t)=>ug(e,this.end[t])),this.view.shot=null,this.view.fx.reset();for(let[e,t]of this.view.pup)t.born(),(e.state==="dead"||e.dead)&&t.hide()}}};var dg=["grey","brown","white","black","sand","russet"],pg=["ginger","smoke","snow","tux"];var mg={grey:"#46c06e",brown:"#5f97ff",white:"#c98bff",black:"#ffd23f",sand:"#ff9a3c",russet:"#35d4cc",ginger:"#ff5f52",smoke:"#a9bccf",snow:"#ff9ad5",tux:"#f4f1ea"};var gg=window.SLAY_PARTY,ys=new Map,ml=new Map,qM={axe:"Throw an axe",spear:"Throw a candy cane",bomb:"Throw a plum bomb",lights:"Lay fairy lights",cake:"Drop the fruitcake",rocket:"Light the firework",torch:"Blowtorch",saw:"Start the chainsaw"},XM=3e3,kr=null,bg=0,dt={game:()=>null,lever:()=>null,on:!!gg,live:!1,moved:!1,room:null,players:[],scene:()=>({scr:"lobby"}),go:()=>{},colour:i=>mg[i]||"#e9c877",since:0,stopped(){return this.on&&!this.live&&performance.now()-this.since>3e3},present(){return this.players.some(i=>i.on||i.kb)?this.players:[]},tell(i){kr&&kr.readyState===1&&kr.send(JSON.stringify(i))},connect(){this.moved||(kr=new WebSocket(`ws://${location.host}/host?key=${gg.key}`),kr.onopen=()=>{this.live=!0,bg=0,ml.clear(),this.phase=null},kr.onclose=()=>{this.live&&(this.since=performance.now()),this.live=!1,this.moved||setTimeout(()=>this.connect(),Math.min(4e3,500+500*bg++))},kr.onmessage=i=>{let e=JSON.parse(i.data),t=performance.now();if(e.t==="i"){let n=ys.get(e.n);if(!n)return;let s=e.h-n.h,r=e.a-n.a;n.x=e.x,n.y=e.y,n.h=e.h,n.a=e.a,n.at=t,s>0&&s<4&&(n.hop=t),r>0&&r<4&&(n.act=t)}else if(e.t==="p"){this.tell({t:"pong",n:e.n,k:e.k});let n=ys.get(e.n);n&&(n.rtt=e.r)}else if(e.t==="who"){this.players=e.players;for(let n of e.players){let s=ys.get(n.n);s?n.on&&s.off?(s.off=0,s.x=s.y=0,s.h=s.a=1e9,ml.delete(n.n)):!n.on&&!s.off&&(s.off=t,s.x=s.y=0):ys.set(n.n,{x:0,y:0,h:1e9,a:1e9,at:0,hop:0,act:0,rtt:0,off:n.on?0:t})}for(let n of ys.keys())e.players.some(s=>s.n===n)||(ys.delete(n),ml.delete(n))}else e.t==="room"?this.room=e:e.t==="moved"?(this.moved=!0,this.live=!1):e.t==="go"&&this.go(e.what,this.players.find(n=>n.n===e.n))})},away(i){if(i.kb)return!1;let e=ys.get(i.n);return!e||e.off>0&&performance.now()-e.off>XM},rtt(i){return ys.get(i)?.rtt||0},command(i){let e=ys.get(i.seat.n),t=performance.now();if(this.away(i.seat))return null;let n=!e.off&&t-e.at<900,s={x:n?e.x:0,y:n?e.y:0};return e.hop&&t-e.hop<150?i.state==="run"&&(s.hop=!0,e.hop=0):e.hop=0,e.act&&t-e.act<150?i.cd<=0&&(i.state==="run"||i.state==="air")&&(s.act=!0,e.act=0):e.act=0,s},status(i){let e=this.game(),t=this.scene(),n={scr:t.scr,art:t.art||"art",nice:Opt.nice?1:0,col:this.colour(i.look),team:i.team,name:i.name,look:i.look,can:this.present().length>0?1:0,plan:t.plan||""};if(t.scr==="lobby"||t.scr==="load"||!e)return n;let s=[...e.mice,...e.cats].find(h=>h.seat&&h.seat.n===i.n);if(!s)return{...n,scr:"wait"};let r=s.kind==="mouse",a=s.item,o=this.lever(s),l=r?e.cats:e.mice,c=o&&(!a||l.some(h=>h.f===o.f&&h.x>o.zone[0]&&h.x<o.zone[1]&&h.state!=="dead"));return Object.assign(n,{got:e.got,need:e.need,ml:Math.max(0,e.ml),cl:Math.max(0,e.cl),carry:s.carry?1:0,item:a?a.type:s.saw>0?"saw":s.torch>0?"torch":"",n:a?a.n:0,duel:e.duel?[...e.mice,...e.cats].filter(h=>!h.out&&!h.lost).length:0,st:s.dead||s.out||s.lost?"out":s.state==="dead"?"dead":s.state==="stun"?"stun":s.state==="eat"?"eat":"ok",how:s.state==="dead"?s.how:"",hot:c&&o.hot?1:0,home:s.nHome||0,kill:s.nKill||0,dead:s.nDead||0}),n.act=s.saw>0?"Brrrrm":s.torch>0?"Burn!":c?"Pull: "+o.name.toLowerCase():a?qM[a.type]:r?"Blow a raspberry":"Pounce",e.over&&Object.assign(n,{last:e.over.who?e.over.who.name:"",won:e.over.who?e.over.who===s?1:0:e.over.why==="cat"==(s.kind==="cat")?1:0,camp:t.camp,next:e.over.won?1:0,award:Gd(e,s),again:t.again}),n},push(){if(!this.live)return;let i=this.scene(),e=i.scr==="play"||i.scr==="pause"?"play":"lobby";e!==this.phase&&(this.phase=e,this.tell({t:"phase",phase:e}));for(let t of this.players)if(!t.kb&&t.on){let n=this.status(t),s=JSON.stringify(n);ml.get(t.n)!==s&&(ml.set(t.n,s),this.tell({t:"st",n:t.n,s:n}))}},keyboard(i){let e=this.players.find(t=>t.kb===i);this.tell({t:"kb",kb:i,team:e?e.team==="mouse"?"cat":null:"mouse"})}};dt.on&&(dt.connect(),setInterval(()=>dt.push(),70));var gl=null,xg="";function nu(i,e,t,n,s){if(i.fillStyle="#fff",i.beginPath(),i.roundRect(t,n,s,s,10),i.fill(),!e)return;if(xg!==e.bits){xg=e.bits,gl=document.createElement("canvas"),gl.width=gl.height=e.n*16;let a=gl.getContext("2d");for(let o=0;o<e.n;o++)for(let l=0;l<e.n;l++)e.bits[o*e.n+l]==="1"&&a.fillRect(l*16,o*16,16,16)}let r=s*e.n/(e.n+7);i.drawImage(gl,t+(s-r)/2,n+(s-r)/2,r,r)}function Gd(i,e){if(i.over&&i.over.who===e)return`Last ${e.kind} standing`;let t=[...i.mice,...i.cats].filter(l=>l.seat),n=t.filter(l=>l.kind===e.kind),s=e.nHome||0,r=e.nKill||0,a=e.nDead||0,o=(l,c=n)=>(e[l]||0)>0&&c.every(h=>(h[l]||0)<=(e[l]||0));return e.kind==="cat"?o("nKill")?"Fat cat":r?"Good appetite":o("nDead")?"Nine lives? Used them.":a?"Went hungry":"Slept through it":o("nHome")&&n.length>1?"The big cheese":o("nKill",t)?"Serial griller":o("nDead")&&a>1?"Cat food":s?"Honest thief":r?"Not so mousy":a?"Brave, briefly":"Decoration"}var Vd=i=>[492+i%2*372,150+(i/2|0)*92,356,80];function Wd(i,{T:e,N:t,img:n,GOLD:s,CREAM:r,plan:a,hard:o,other:l,back:c}){let h=dt.room,f="rgba(246,236,214,.65)",u=dt.players;if(c?c(i):(i.fillStyle="rgba(8,5,10,.88)",i.fillRect(0,0,W,H)),e(i,"Slay Bells",60,66,64,{align:"left"}),e(i,"THE PARTY",63,114,24,{align:"left",fill:"#e8404a"}),!dt.live){e(i,dt.moved?"The party has moved to another window.":"The party server has stopped.",640,330,40,{fill:s}),t(i,dt.moved?"You can close this one.":'Double-click "Start party" again. The phones come back by themselves.',640,380,22);return}nu(i,h&&h.qr,60,150,330),h&&h.address?(t(i,"Scan this with the phone\u2019s camera",225,508,21,{fill:s}),t(i,"or type  "+h.address,225,540,21),t(i,"code",128,578,19,{fill:f}),e(i,[...h.code].join(" "),238,577,38,{fill:r})):e(i,"No Wi-Fi found",225,310,34,{fill:"#8f0f19"}),e(i,u.length?"Who is playing":"Nobody here yet",492,116,34,{align:"left",fill:s}),t(i,`${u.length} of 8`,1220,118,19,{align:"right",fill:f});for(let d=0;d<8;d++){let p=u[d],[b,m,g,x]=Vd(d),v=p&&!p.on;if(i.beginPath(),i.roundRect(b,m,g,x,9),i.fillStyle=p?"rgba(246,236,214,.09)":"rgba(246,236,214,.025)",i.fill(),!p)continue;let y=dt.colour(p.look);i.globalAlpha=v?.45:1,i.fillStyle=y,i.beginPath(),i.roundRect(b,m,7,x,3),i.fill(),n(i,p.look,b+52,m+40,78),e(i,p.name,b+100,m+29,28,{align:"left",fill:y});let w=dt.rtt(p.n);t(i,p.team+(p.kb?p.kb===1?",  keys A D W S and SPACE":`,  arrow keys and ${RETURN}`:v?",  phone asleep or gone":w?`,  delay ${w} ms`:""),b+100,m+57,17,{align:"left",fill:f}),i.globalAlpha=1,t(i,"\xD7",b+g-16,m+16,19,{fill:f})}e(i,a||"Scan the code to join. The first one in can start.",492,548,25,{align:"left",fill:r}),a&&t(i,`Start the round with ${RETURN} here, or with the button on any phone.`,492,580,19,{align:"left",fill:s}),i.fillStyle="rgba(246,236,214,.18)",i.fillRect(60,616,1160,1),t(i,`1  2  keyboard players      C  ${l}${o?`      D  ${o}`:""}      N  ${Opt.nice?"nice":"naughty"}      M  sound ${Opt.mute?"off":"on"}      F  full screen${h&&h.more?"      A  other address":""}      ESC  menu`,60,644,18,{align:"left"}),t(i,"Does the page not open on the phone? The phone and this computer must be in the same Wi-Fi, and not a guest network. Otherwise switch on a hotspot on one phone and connect the computer to it.",60,678,15.5,{align:"left",fill:f})}var Eg='"Bodoni 72","Didot","Playfair Display",Georgia,serif',Jd='"Avenir Next Condensed","Avenir Next","Helvetica Neue",Arial,sans-serif',Pn="#e9c877",Ss="#f6ecd6",Yi=(i,e,t)=>i<e?e:i>t?t:i,Wt=(i,e,t,n,s,r={})=>txt(i,e,t,n,s,{font:Eg,w:"700",lw:0,fill:Ss,...r}),Et=(i,e,t,n,s,r={})=>txt(i,e,t,n,s,{font:Jd,w:"600",lw:0,fill:Ss,...r}),Bt=new Zh,Ft="load",bl=0,Zs=0,vs=Store.get("heist.hard",1),Qs=[0,0],jM=0,Ms=null,_g=0,Tg=0,Hr=new Set(Store.get("heist.doors",[])),iu=[...["split","head","burnt","flat","zap","rocket","shred","impaled","minced","holed","lamped"].map(i=>["cat",i]),...["eaten","split","head","burnt","flat","zap","rocket","shred","impaled","minced","holed","lamped"].map(i=>["mouse",i]),["cat","boss"]],KM=[7,18,3,22,11,15,1,20,9,24,5,13,16,2,21,8,12,19,4,23,10,6,17,14],oi={buf:{},st:null,level:0,async init(){for(let i of["cat","mouse"]){let e=Store.get("scream."+i,null);if(e&&Snd.ac&&!this.buf[i])try{let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);this.buf[i]=this.trim(await Snd.ac.decodeAudioData(n.buffer))}catch{Store.set("scream."+i,null)}}},trim(i){let e=i.getChannelData(0),t=0,n=e.length-1,s=0;for(let l of e)s=Math.max(s,Math.abs(l));for(;t<n&&Math.abs(e[t])<s*.08;)t++;for(;n>t&&Math.abs(e[n])<s*.04;)n--;let r=Math.max(2e3,n-t),a=Snd.ac.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let l=0;l<r;l++)o[l]=(e[t+l]||0)/(s||1)*Math.min(1,(r-l)/800);return a},async record(i){if(!this.st){Snd.init();try{this.st={k:i,s:"ask"};let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1}});Music.stop(),this.st={k:i,s:"ready",t:0},await new Promise(l=>setTimeout(l,1300));let t=new MediaRecorder(e),n=[];t.ondataavailable=l=>n.push(l.data);let s=new Promise(l=>t.onstop=l);t.start(),this.st={k:i,s:"rec",t:0},await new Promise(l=>setTimeout(l,1900)),t.stop(),await s,e.getTracks().forEach(l=>l.stop());let r=await new Blob(n).arrayBuffer(),a=new Uint8Array(r),o="";for(let l of a)o+=String.fromCharCode(l);this.buf[i]=this.trim(await Snd.ac.decodeAudioData(r)),Store.set("scream."+i,btoa(o)),this.st=null,Music.play("wish"),this.play(i)}catch(e){this.st=null,FX.toast(e&&e.name==="NotAllowedError"?"The browser said no to the microphone. The built-in scream stays.":"That recording did not work. The built-in scream stays."),Music.play("wish")}}},clear(i){delete this.buf[i],Store.set("scream."+i,null),Sfx.pop&&Sfx.pop(),this.play(i)},play(i){let e=this.buf[i],t=Snd.ac;if(!t)return;if(e){let o=t.createBufferSource(),l=t.createGain();o.buffer=e,o.playbackRate.value=i==="mouse"?rnd(1.35,1.6):rnd(.88,1.12),l.gain.value=.95,o.connect(l),l.connect(Snd.out),o.start();return}let n=i==="mouse",s=(n?2.3:1)*rnd(.9,1.15),r=n?.6:rnd(.75,1.1),a=n?[[1500,.5],[2900,.4],[4300,.2]]:[[820,.8],[1350,.6],[2900,.35]];for(let[o,l]of a)for(let c of[.993,1.008])Snd.tone(390*s*c,r,{type:"sawtooth",path:[[.08,720*s],[.3,860*s],[.6,800*s],[1,300*s]],bp:o,q:4,v:l*.55,vib:[rnd(24,34),38*s],a:.025});Snd.noise(r*.8,{type:"bandpass",f:n?4200:2400,q:1.2,v:.1,a:.05})}};Sfx.scream=i=>oi.play(i==="mouse"?"mouse":"cat");FX.reset=()=>Bt.fx&&Bt.fx.reset();var $s=[...dt.on?[{k:"party",t:"Party with Phones",s:"Up to eight. Everyone in the room plays on their own phone."}]:[],{k:"solo",t:"The Mouse",s:"One player. Steal the cheese. Survive the cat. Preferably outlive him."},{k:"cat",t:"The Cat",s:"One player. Eat the mouse three times before he robs you blind."},{k:"versus",t:"Rivals",s:"Two players, one keyboard. One is the mouse, one is the cat."},{k:"coop",t:"Partners",s:"Two players, both mice, against everything the computer has."},{k:"doors",t:"Advent Calendar",s:""},{k:"scream",t:"Record a Scream",s:"Replace the cat's or the mouse's dying words with your own."},{k:"bonus",t:"The Other Games",s:"The cartoon Cheese Heist, where all this began, and two more."}];function ws(i,e=1,t={}){Cn.stop(),zd(i,e,{hard:vs,...t}),Bt.newGame(D),Bt.shot=null,Ms=null,i!=="demo"&&(Ft="play",Music.name=null,Music.play(D.mod.dark?"bells":"jingle",1),Snd.out&&(Snd.out.gain.value=Opt.mute?0:.6))}function qa(){ws("demo",1+(Math.random()*5|0)),D.intro=0,Ft="menu"}function yg(i){Sfx.bell(),i==="party"?xl():i==="doors"||i==="scream"?(Ft=i,oi.init()):i==="bonus"?goTo("index.html"):(Qs=[0,0],ws(i))}var Ag=()=>{let i=dt.present(),e=i.filter(n=>n.team==="mouse"),t=i.filter(n=>n.team==="cat");return{mice:e,cats:t,mode:e.length&&t.length?"versus":t.length?"cat":e.length>1?"coop":e.length?"solo":null}},vg=(i,e,t)=>`${["No","One","Two","Three","Four","Five","Six","Seven","Eight"][i]} ${i===1?e:t}`,Zd=()=>{let{mice:i,cats:e,mode:t}=Ag(),n=vg(i.length,"mouse","mice"),s=vg(e.length,"cat","cats");return t?t==="versus"?`${n} against ${s.toLowerCase()}.`:t==="cat"?`${s}, and the computer is the mouse.`:`${n}, and the computer is the cat.`:""};function xl(){Music.stop(),Stage.paused=!1,(!D||D.mode!=="demo")&&qa(),Ft="party",Music.play("wish")}function su(i=1,e={}){let{mice:t,cats:n,mode:s}=Ag();if(!s)return xl();e.mode&&e.mode!==s&&(i=1,e={},Qs=[0,0]),ws(s,i,{cl:e.cl,score:e.score,party:{mice:t.map(r=>({...r})),cats:n.map(r=>({...r}))}}),Object.keys(D.mod).some(r=>r!=="cats"&&D.mod[r])||(D.sub=Zd())}var Rg=()=>{Music.stop();let i=D&&D.party;qa(),i&&xl()};function Cg(){let i=D,e=i.mode==="solo"||i.mode==="coop",t={cl:i.over.why==="lives"?9:i.cl,score:i.score},n=i.over.won;if(i.party)return su(e&&!n?i.level:i.level+1,{mode:i.mode,...e&&n?t:{}});e?n?ws(i.mode,i.level+1,t):ws(i.mode,i.level):ws(i.mode,i.level+1)}dt.game=()=>D;dt.lever=Js;dt.scene=()=>({scr:Ft!=="play"?Ft==="load"?"load":"lobby":D.over?D.over.t>1.8?"over":"play":Stage.paused?"pause":"play",plan:Zd(),camp:D&&(D.mode==="solo"||D.mode==="coop")?1:0,again:Cn.best?1:0});dt.go=i=>{let e=dt.scene().scr;i==="start"&&e==="lobby"?(Qs=[0,0],su(1)):i==="next"&&e==="over"?Cg():i==="pause"&&(e==="play"||e==="pause")&&!D.over?Stage.paused=!Stage.paused:i==="lobby"&&(e==="over"||e==="pause")?xl():i==="replay"&&e==="over"&&!Cn.on&&(Kd=!0)};eu({get shake(){return Bt.fx.shake},set shake(i){Bt.fx.shake=Math.max(Bt.fx.shake,i)}},()=>{});var $d=(i,e,t,n,s)=>({x:(Input.key(...e)?1:0)-(Input.key(...i)?1:0),y:(Input.key(...n)?1:0)-(Input.key(...t)?1:0),hop:Input.pressed(...t),act:Input.pressed(...s)}),Xd=()=>$d(["KeyA"],["KeyD"],["KeyW"],["KeyS"],["Space"]),jd=()=>$d(["ArrowLeft"],["ArrowRight"],["ArrowUp"],["ArrowDown"],["Enter","NumpadEnter","ShiftRight"]),Mg=()=>$d(["KeyA","ArrowLeft"],["KeyD","ArrowRight"],["KeyW","ArrowUp"],["KeyS","ArrowDown"],["Space","Enter"]),Pg={},Sg=i=>i.seat?i.seat.kb===1?Xd():i.seat.kb===2?jd():dt.command(i):null;function YM(){if(D.party)return{mice:D.mice.map(Sg),cats:D.cats.map(Sg)};let i=(e,t)=>Pg[e]||t;return D.mode==="solo"?{mice:[Mg()],cats:[]}:D.mode==="cat"?{mice:[],cats:[Mg()]}:D.mode==="versus"?{mice:[i("mouse0",Xd())],cats:[i("cat0",jd())]}:D.mode==="coop"?{mice:[i("mouse0",Xd()),i("mouse1",jd())],cats:[]}:{mice:[],cats:[]}}var Cn=new tu(Bt),Kd=!1;function JM(i,e){if(Bt.tell(i,e),Cn.tell(i,e),i==="slow"&&D.mode!=="demo"&&(Stage.slow=Math.max(Stage.slow,e.t)),i==="kill"&&(D.kill1||(D.kill1=1),D.mode!=="demo")){let t=e.key;Hr.has(t)||(Hr.add(t),Store.set("heist.doors",[...Hr]),Ms={k:t,t:0})}if(i==="over"&&D.mode==="versus"&&Qs[e.why==="cat"?1:0]++,i==="over"&&D.mode!=="demo"&&!D.party){let t="heist.best."+D.mode;D.score>Store.get(t,0)&&(Store.set(t,D.score),D.record=1)}}function zr(i){if(jM+=i,Ft!=="load"){if(Input.any&&oi.init(),Input.pressed("KeyD")&&Ft==="menu"&&(vs=(vs+1)%3,Store.set("heist.hard",vs),Sfx.click()),Input.pressed("KeyG")&&Ft==="menu"&&(Store.set("heist.fast",!Bt.fast),Bt.setFast(!Bt.fast),Sfx.click()),Input.pressed("KeyF")&&Ft==="menu"&&fullScreen(),Store.get("heist.fast",null)===null&&!Bt.fast&&(_g+=i)>5&&(_g=0,Bt.ms>33&&(Bt.setFast(!0),FX.toast("Switched to faster graphics. G on the menu switches back."))),Ft==="menu"){Snd.out&&!Opt.mute&&(Snd.out.gain.value=.22),Input.any&&!Music.name&&Music.play("wish"),Input.pressed("ArrowDown","KeyS")&&(Zs=(Zs+1)%$s.length,Sfx.click()),Input.pressed("ArrowUp","KeyW")&&(Zs=(Zs+$s.length-1)%$s.length,Sfx.click());let e=$s.findIndex((t,n)=>Input.mx<470&&Math.abs(Input.my-Yd(n))<24);if(e>=0&&(Input.mx!==zr.mx||Input.my!==zr.my)&&(Zs=e),Input.click&&e>=0&&performance.now()>Tg){yg($s[e].k);return}if(zr.mx=Input.mx,zr.my=Input.my,Input.pressed("Enter","Space")){yg($s[Zs].k);return}Wa(i,{mice:[],cats:[]}),D.over&&D.over.t>3&&qa()}else if(Ft==="party"){if(dt.stopped()){Music.stop(),Input.pressed("Escape")&&(Ft="menu");return}if(Snd.out&&!Opt.mute&&(Snd.out.gain.value=.22),Input.any&&!Music.name&&Music.play("wish"),Input.pressed("Escape")&&(Ft="menu"),Input.pressed("Digit1","Numpad1")&&dt.keyboard(1),Input.pressed("Digit2","Numpad2")&&dt.keyboard(2),Input.pressed("KeyA")&&dt.tell({t:"address"}),Input.pressed("KeyF")&&fullScreen(),Input.pressed("KeyC")){location.href="./";return}if(Input.pressed("KeyD")&&(vs=(vs+1)%3,Store.set("heist.hard",vs),Sfx.click()),Input.click&&dt.players.forEach((e,t)=>{let[n,s,r]=Vd(t);Math.hypot(Input.mx-n-r+16,Input.my-s-16)<17&&dt.tell(e.kb?{t:"kb",kb:e.kb,team:null}:{t:"kick",n:e.n})}),Input.pressed("Enter","NumpadEnter")){dt.go("start");return}Wa(i,{mice:[],cats:[]}),D.over&&D.over.t>3&&(qa(),Ft="party")}else if(Ft==="doors"||Ft==="scream"){if((Input.pressed("Escape","KeyB")||Ft==="doors"&&Input.click)&&(Ft="menu"),Ft==="scream"&&!oi.st)for(let[e,t]of["cat","mouse"].entries()){let n=330+e*130;Input.click&&Math.abs(Input.my-n)<32&&(Math.abs(Input.mx-640)<95?oi.record(t):Math.abs(Input.mx-830)<80?(Snd.init(),oi.play(t)):Math.abs(Input.mx-1010)<90&&oi.clear(t))}if(Wa(i,{mice:[],cats:[]}),D.over&&D.over.t>3){let e=Ft;qa(),Ft=e}}else{D.intro>0&&D.intro<2.7&&Input.any&&(D.intro=0,Input.hit.clear());let e=D;if(Cn.on||e.over&&e.over.t>4.4&&!e.over.seen&&!Store.get("heist.noreplay",!1)||e.over&&e.over.t>1.8&&(Kd||Input.pressed("KeyV"))){if(Kd=!1,Cn.on){if(Input.pressed("Space","Enter","Escape","KeyQ","KeyV")||Input.click){Cn.stop();return}}else if(e.over.seen=1,e.over.t=Math.max(e.over.t,4.5),!Cn.play())return;Cn.run(i)||(e.over.t=4.5);return}if(Cn.step(i,()=>Wa(i,YM())),Ms&&(Ms.t+=i),e.over&&e.over.t>1.8){if(Input.pressed("Space","Enter")){Cg();return}if(Input.pressed("KeyQ","Escape")){Rg();return}}}Bt.sync(D,i)}}var Yd=i=>dt.on?252+i*42:268+i*45,Li=(i,e,t,n,s,r=1)=>{let a=Bt.icons[e];a&&(i.save(),i.globalAlpha*=r,i.drawImage(a,t-s/2,n-s/2,s,s),i.restore())},wg=(i,e,t,n,s)=>{let r=i.createLinearGradient(e,0,t,0);r.addColorStop(0,`rgba(8,5,10,${n})`),r.addColorStop(1,`rgba(8,5,10,${s})`),i.fillStyle=r,i.fillRect(Math.min(e,t),0,Math.abs(t-e),H)},qd=(i,e,t,n,s=30)=>{i.fillStyle="rgba(246,236,214,.12)",i.strokeStyle="rgba(246,236,214,.75)",i.lineWidth=1.5,i.beginPath(),i.roundRect(e-s/2,t-15,s,30,6),i.fill(),i.stroke(),Et(i,n,e,t+1,n.length>1?13:17)};function ZM(i,e,t,n){let s=(r,a,o,l,c,h,f,u)=>{r&&Et(i,r,t,u,17,{align:"left",fill:Pn});let d=t+(r?92:0)+16;[o,c].forEach((p,b)=>qd(i,d+b*35,u,p)),Et(i,"run",d+62,u,16,{align:"left"}),[a,l].forEach((p,b)=>qd(i,d+116+b*35,u,p)),Et(i,"climb, hop",d+178,u,16,{align:"left"}),qd(i,d+306,u,h,f),Et(i,"use weapon, pull lever"+(e==="cat"||r==="CAT"?", pounce":""),d+312+f/2+6,u,16,{align:"left"})};e==="versus"||e==="coop"?(s(e==="versus"?"MOUSE":"GREY","W","A","S","D","SPACE",66,n),s(e==="versus"?"CAT":"BROWN","\u25B2","\u25C0","\u25BC","\u25B6",RETURN,70,n+40)):s("","W","A","S","D","SPACE",66,n+20)}function $M(i){wg(i,0,640,.9,0),wg(i,1280,900,.35,0),i.save(),i.shadowColor="rgba(0,0,0,.9)",i.shadowBlur=18,Wt(i,"Slay Bells",60,96,96,{align:"left",fill:Ss}),Wt(i,"CHEESE HEIST",66,168,32,{align:"left",fill:"#d8303a"}),i.restore(),$s.forEach((t,n)=>{let s=n===Zs;Wt(i,t.t,s?82:66,Yd(n),s?36:30,{align:"left",fill:s?Pn:"rgba(246,236,214,.72)",w:s?"700":"500"}),t.k==="doors"&&Et(i,`${iu.filter(r=>Hr.has(r.join(":"))).length} / 24`,s?352:318,Yd(n)+2,17,{align:"left",fill:"rgba(246,236,214,.6)"})}),i.fillStyle="rgba(8,5,10,.72)",i.fillRect(0,574,W,146);let e=$s[Zs];Wt(i,e.k==="doors"?"Twenty-four ways to go. Open every door.":e.s,66,616,22,{align:"left",w:"500"}),["solo","cat","versus","coop"].includes(e.k)&&ZM(i,e.k,66,648),[`D  difficulty: ${Or[vs].n}`,`N  ${Opt.nice?"nice (stuffing and sweets)":"naughty (blood and guts)"}`,`G  graphics: ${Bt.fast?"fast":"beautiful"}`,`M  sound ${Opt.mute?"off":"on"}`,"F  full screen"].forEach((t,n)=>Et(i,t,1220,592+n*22,17,{align:"right",fill:n?Ss:Pn})),Et(i,`Arrows and ${RETURN}, or click`,1220,703,15,{align:"right",fill:"rgba(246,236,214,.55)"})}function QM(i){i.fillStyle="rgba(8,5,10,.86)",i.fillRect(0,0,W,H),Wt(i,"Advent Calendar",640,50,48,{fill:Pn});let e=iu.filter(t=>Hr.has(t.join(":"))).length;Wt(i,e===24?"Every door open. You are not well.":`${e} of 24 ways to go. Each new death opens a door.`,640,92,20,{w:"500"});for(let t=0;t<24;t++){let n=KM[t]-1,[s,r]=iu[n],a=Hr.has(s+":"+r),o=125+t%6*206,l=175+(t/6|0)*137;i.fillStyle=a?"rgba(20,12,10,.95)":t%2?"#5a0d14":"#143d26",i.strokeStyle=Pn,i.lineWidth=a?2:1,i.beginPath(),i.roundRect(o-94,l-60,188,122,5),i.fill(),i.stroke(),a?(Li(i,r==="boss"?"boss":s==="cat"?"gingerDead":"greyDead",o,l-14,92),Et(i,r==="boss"?"Santa Claws, finally":Ur[r],o,l+45,Ur[r]&&Ur[r].length>22?13:15)):(Wt(i,String(n+1),o,l-2,54,{fill:Pn}),Et(i,s==="cat"?"a cat":"a mouse",o,l+42,13,{fill:"rgba(246,236,214,.5)"}))}Et(i,"Click or ESC to go back",640,704,15,{fill:"rgba(246,236,214,.6)"})}function eS(i){i.fillStyle="rgba(8,5,10,.84)",i.fillRect(0,0,W,H),Wt(i,"Record a Scream",640,110,58,{fill:Pn}),Wt(i,"Optional. The built-in screams are perfectly horrible already.",640,168,22,{w:"500"}),Wt(i,"Your recording stays in this browser, on this computer. The browser will ask to use the microphone.",640,200,18,{w:"500",fill:"rgba(246,236,214,.65)"});for(let[e,t]of["cat","mouse"].entries()){let n=330+e*130,s=oi.st&&oi.st.k===t;Li(i,t==="cat"?"gingerDead":"greyDead",250,n,120),Wt(i,t==="cat"?"The cat":"The mouse",330,n-10,32,{align:"left"}),Et(i,oi.buf[t]||Store.get("scream."+t,null)?"your recording":"built-in",332,n+24,16,{align:"left",fill:"rgba(246,236,214,.6)"});let r=(a,o,l,c)=>{i.fillStyle=c?"#a01018":"rgba(246,236,214,.1)",i.strokeStyle=Pn,i.lineWidth=1.5,i.beginPath(),i.roundRect(a-o/2,n-28,o,56,8),i.fill(),i.stroke(),Et(i,l,a,n+1,20)};r(640,190,s?{ask:"allow the mic...",ready:"get ready...",rec:"SCREAM!"}[oi.st.s]:"Record",s&&oi.st.s==="rec"),r(830,150,"Listen"),r(1010,170,"Use built-in")}Et(i,"ESC to go back",640,640,17,{fill:"rgba(246,236,214,.6)"})}function tS(i){let e=i.createLinearGradient(0,0,0,78);e.addColorStop(0,"rgba(8,5,10,.8)"),e.addColorStop(1,"rgba(8,5,10,0)"),i.fillStyle=e,i.fillRect(0,0,W,78);let t=D.mode==="versus"||D.mode==="cat"?3:Or[D.hard].lives+(D.mode==="coop"?2:0);for(let r=0;r<Math.max(t,D.ml);r++)Li(i,"grey",36+r*38,30,48,r<D.ml?1:.18);let n=60+Math.max(t,D.ml)*38;if(Li(i,"cheese",n+6,30,46),Wt(i,`${D.got} / ${D.need}`,n+34,31,27,{align:"left",fill:Pn}),n+=156,!D.party)for(let r of D.mice)r.item&&(Li(i,r.item.type,n,30,46),Et(i,"\xD7"+r.item.n,n+26,36,17,{align:"left"}),n+=76);for(let r=0;r<9;r++)Li(i,D.cats[0].look,1250-r*30,30,40,8-r<D.cl&&r<9&&9-r<=D.cl?1:.16);let s=950;if(!D.party)for(let r of D.cats)r.item&&(Li(i,r.item.type,s,30,46),s-=54);if(D.mode!=="cat"?Wt(i,D.mode==="versus"?`${Qs[0]} : ${Qs[1]}`:String(D.score),640,28,32):Wt(i,"Bon app\xE9tit",640,28,24,{w:"500"}),D.party){let r=[];for(let a of[...D.mice,...D.cats].filter(o=>o.seat&&!o.dead&&o.state!=="hole"&&!(o.state==="dead"&&o.t>.6)).sort((o,l)=>l.y-o.y||o.x-l.x)){let[o,l]=Bt.project(a.x,a.y-(a.kind==="cat"?158:a.carry?112:92)),c=dt.away(a.seat),h=a.name+(c?" (computer)":""),f=a.item;i.font=`600 16px ${Jd}`;let u=i.measureText(h).width,d=u/2+8+(f?17:0),p=l;for(let b=0;b<8;b++){let m=r.find(g=>Math.abs(g.x-o)<g.w+d+3&&Math.abs(g.y-p)<25);if(!m)break;p=m.y-25}r.push({x:o,y:p,w:d}),i.globalAlpha=c?.6:1,i.fillStyle="rgba(8,5,10,.7)",i.beginPath(),i.roundRect(o-d,p-12,d*2,24,6),i.fill(),Et(i,h,o-d+8,p+1,16,{align:"left",fill:dt.colour(a.look)}),f&&(Li(i,f.type,o+d-17,p-1,34),f.n>1&&Et(i,String(f.n),o+d-4,p+8,12)),i.globalAlpha=1}}for(let r of[...D.mice,...D.cats]){let a=D.party?!!r.seat:r.kind==="mouse"==(D.mode!=="cat")||D.mode==="versus",o=a&&Js(r);if(o){let[l,c]=Bt.project(o.x,it[o.f]-78),h=D.party?r.seat.kb===1?"SPACE":r.seat.kb===2?RETURN:"":D.mode==="versus"?r.kind==="cat"?RETURN:"SPACE":D.mode==="coop"&&r===D.mice[1]?RETURN:"SPACE";i.fillStyle="rgba(8,5,10,.7)",i.beginPath(),i.roundRect(l-62,c-15,124,28,6),i.fill(),Et(i,h?`${h}: ${o.name.toLowerCase()}`:o.name.toLowerCase(),l,c,14,{fill:o.hot?"#9dff9d":Ss})}}}function nS(i){for(let e of Bt.fx.words){let[t,n]=Bt.project(e.x,e.y),s=Yi(e.t*8,0,1)*Yi((e.life-e.t)*3,0,1);i.save(),i.globalAlpha=s,i.shadowColor="rgba(0,0,0,.95)",i.shadowBlur=10;let r=e.s.length*e.size*.24;Wt(i,e.s,Yi(t,40+r,W-40-r),Yi(n-e.t*14,96,690),e.size,{fill:e.col,w:"700",lw:5,stroke:"rgba(10,4,6,.85)"}),i.restore()}}function iS(i){let e=Yi(D.intro/.4,0,1),t=Yi((3.4-D.intro)/.5,0,1);i.globalAlpha=e,i.fillStyle="rgba(8,4,6,.88)",i.fillRect(0,0,W,H),i.globalAlpha=e*t;let n=D.mode==="solo"||D.mode==="coop";Et(i,n?"EPISODE "+D.level:"ROUND "+D.level,640,232,22,{fill:"#d8303a"}),Wt(i,D.title,640,300,D.title.length>24?58:74,{fill:Pn}),Wt(i,D.sub,640,366,26,{w:"500"}),i.strokeStyle="rgba(233,200,119,.5)",i.lineWidth=1,i.beginPath(),i.moveTo(520,406),i.lineTo(760,406),i.stroke(),Et(i,D.mode==="cat"?`Eat the mouse ${D.ml} times before ${D.need} cheeses get home.`:D.mode==="versus"?`Mouse: ${D.need} cheeses home. Cat: ${D.ml===3?"three":D.ml} mouse dinners.`:`Get ${D.need} cheeses home${D.cl<9?`. The cat has ${D.cl} ${D.cl===1?"life":"lives"} left.`:", or use up all nine of his lives."}`,640,442,22),D.level===1&&Et(i,"Presents hold weapons. Lamps on the levers turn bright when someone is standing in the wrong place.",640,480,18,{fill:"rgba(246,236,214,.7)"}),i.globalAlpha=1}function sS(i){let[e,t,n]=Cn.title(),s=Yi(Cn.t*3,0,1);i.globalAlpha=s,i.fillStyle="rgba(8,4,6,.92)",i.fillRect(0,0,W,64),i.fillRect(0,672,W,48),Wt(i,"The best death of the round",640,33,28,{fill:Pn}),Wt(i,`${e}, ${t}`,640,696,26,{fill:n.seat?dt.colour(n.look):Ss}),Math.sin(Cn.t*5)>-.3&&(i.fillStyle="#d8303a",i.beginPath(),i.arc(60,33,8,0,7),i.fill()),Et(i,"REPLAY",80,34,18,{align:"left"}),Et(i,"SPACE  enough",1220,34,16,{align:"right",fill:"rgba(246,236,214,.6)"}),i.globalAlpha=1}function rS(i){let e=D.over,t=Yi((e.t-.9)*1.6,0,1);if(!t)return;i.globalAlpha=t;let n=i.createLinearGradient(0,380,0,H);if(n.addColorStop(0,"rgba(8,4,6,0)"),n.addColorStop(.45,"rgba(8,4,6,.86)"),n.addColorStop(1,"rgba(8,4,6,.96)"),i.fillStyle=n,i.fillRect(0,380,W,340),D.party){let r=[...D.mice,...D.cats].filter(o=>o.seat),a=Math.min(210,1240/r.length);r.forEach((o,l)=>{let c=640+(l-(r.length-1)/2)*a,h=dt.colour(o.look),f=(u,d,p,b,m)=>{i.font=`600 ${b}px ${u===Wt?Eg:Jd}`;let g=i.measureText(d).width*(u===Wt?1.08:1);u(i,d,c,p,Math.min(b,b*(a-24)/g),m)};i.fillStyle="rgba(8,4,6,.82)",i.beginPath(),i.roundRect(c-a/2+4,12,a-8,178,9),i.fill(),i.fillStyle=h,i.fillRect(c-a/2+4,12,a-8,5),Li(i,o.look,c,54,72),f(Wt,o.name,104,24,{fill:h}),f(Et,Gd(D,o),130,17,{fill:Pn}),o.kind==="mouse"&&f(Et,`${o.nHome||0} cheese${o.nHome===1?"":"s"} home`,152,15),f(Et,`${o.nKill||0} killed, ${o.nDead?o.nDead===1?"died once":`died ${o.nDead} times`:"never died"}`,o.kind==="mouse"?172:158,15)}),r.length<8&&dt.room&&dt.room.qr&&(nu(i,dt.room.qr,1112,548,128),Et(i,"Room for more",1176,694,15))}let s=D.mode==="solo"||D.mode==="coop";Wt(i,e.why==="cat"?"Dinner Is Served":e.why==="lives"?"Nine Lives, Nine Funerals":s&&D.level===5?"Peace on Earth, for Now":"The Cheese Is Home",640,540,66,{fill:Pn}),Et(i,`Cats: ${D.kills} dead     Mice: ${D.deaths} dead`+(D.mode==="versus"?`     Mouse ${Qs[0]} : ${Qs[1]} Cat`:D.mode!=="cat"?`     ${D.score} points${D.record?", your best yet":""}`:""),640,600,22),Et(i,`SPACE  ${s?e.won?"next episode":"try again":"next round"}          Q  ${D.party?"lobby          or the buttons on any phone":"menu"}${Cn.best&&!D.party?"          V  the best death again":""}`,640,650,19,{fill:"rgba(246,236,214,.75)"}),i.globalAlpha=1}function aS(i){if(i.clearRect(-50,-50,W+100,H+100),Ft==="load"){i.fillStyle="#0a0608",i.fillRect(0,0,W,H),Wt(i,"Slay Bells",640,310,96,{fill:Ss}),Et(i,window.failed?"Something broke. Please reload the page, or try Google Chrome.":"Sharpening the candy canes",640,392,20,{fill:"rgba(246,236,214,.6)"}),i.fillStyle="rgba(246,236,214,.15)",i.fillRect(490,430,300,3),i.fillStyle="#d8303a",i.fillRect(490,430,300*bl,3);return}if(Ft==="party"&&dt.stopped())return Wd(i,{T:Wt,N:Et,img:Li,GOLD:Pn,CREAM:Ss,plan:"",other:""});if(Bt.render(),Ft==="menu")return $M(i);if(Ft==="doors")return QM(i);if(Ft==="scream")return eS(i);if(Ft==="party")return Wd(i,{T:Wt,N:Et,img:Li,GOLD:Pn,CREAM:Ss,plan:Zd(),hard:Or[vs].n,other:"cartoon version"});if(nS(i),Cn.on)return sS(i);if(D.over||tS(i),Ms&&Ms.t<3.2&&!D.over){let e=Yi(Ms.t*4,0,1)*Yi((3.2-Ms.t)*3,0,1);i.globalAlpha=e,i.fillStyle="rgba(90,13,20,.92)",i.beginPath(),i.roundRect(470,662,340,40,6),i.fill(),Et(i,`Calendar door ${iu.findIndex(t=>t.join(":")===Ms.k)+1} opened`,640,683,19,{fill:Pn}),i.globalAlpha=1}D.intro>0&&iS(i),D.over&&rS(i)}window.Heist={replay:Cn,Party:dt,beginParty:su,get G(){return D},view:Bt,begin:ws,rules:Hd,maim:Wn,doors:Hr,set screen(i){Ft=i},get screen(){return Ft},Scream:oi,Pads:Pg};Stage.boot({update:zr,draw:aS,playing:()=>Ft==="play"&&!(D&&D.over),party:()=>Ft==="party"||!!(D&&D.party),drawPaused:i=>{i.fillStyle="rgba(8,4,6,.82)",i.fillRect(0,0,W,H),Wt(i,"Paused",640,250,92,{fill:Pn}),Wt(i,"He is still behind you.",640,322,24,{w:"500"}),Et(i,"P  carry on          R  start again          ESC  "+(D.party?"lobby":"menu"),640,410,24),D.party&&dt.room&&dt.room.qr&&(nu(i,dt.room.qr,1070,520,160),Et(i,"Join with the camera",1150,698,15)),Et(i,`M  sound ${Opt.mute?"on":"off"}          N  ${Opt.nice?"naughty":"nice"} mode`,640,452,19,{fill:"rgba(246,236,214,.7)"})},quit:Rg,again:()=>D.party?su(D.level):ws(D.mode,D.level)});Stage.cv.style.gridArea="1/1";Stage.cv.style.position="relative";Stage.cv.style.boxShadow="none";var Br=window.SlayDoor;U0(i=>{bl=i*.8,Br&&Br.progress(bl)}).then(()=>new Promise(i=>setTimeout(i,30))).then(()=>(Bt.build(),bl=.9,Bt.portraits(dt.on?[...dg,...pg,"boss"]:void 0),Bt.setFast(Store.get("heist.fast",!1)),eu(Cn.listen(Bt.fx),JM),Bt.r.compile(Bt.s,Bt.cam),Br&&Br.open())).then(()=>{Input.endStep(),Br&&(zr.mx=Input.mx,zr.my=Input.my,Tg=performance.now()+600),qa();let i=new URLSearchParams(location.search);i.has("play")?ws(i.get("play")||"solo",+i.get("level")||1):dt.on&&xl(),window.ready=1}).catch(i=>{console.error(i),bl=0,window.failed=String(i&&i.stack||i),Br&&Br.fail(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
