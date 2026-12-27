/* land3d — plot models. Includes three.js r188 (MIT, threejs.org) */
(()=>{var Gh=0,Yl=1,Vh=2;var ki=1,kh=2,ws=3,bi=0,Ne=1,Ke=2,Hi=0,Ts=1,Zl=2,Jl=3,Kl=4,vr=5;var Wi=100,Hh=101,Wh=102,Xh=103,Yh=104,jo=200,Ei=201,Zh=202,Jh=203,$l=204,ql=205,Kh=206,$h=207,qh=208,jh=209,Qh=210,tu=211,eu=212,nu=213,iu=214,So=0,bo=1,Eo=2,ps=3,Ao=4,wo=5,To=6,Co=7,jl=0,su=1,ru=2,Wn=0,Ql=1,tc=2,ec=3,nc=4,yr=5,ic=6,sc=7;var rc=300,si=301,Ai=302,Mr=303,Sr=304,zi=1e3,zn=1001,Ro=1002,xe=1003,Qo=1004;var oc=1005;var Me=1006,ou=1007;var Rn=1008;var Pe=1009,ac=1010,lc=1011,Cs=1012,ta=1013,In=1014,on=1015,Pn=1016,ea=1017,na=1018,Xi=1020,cc=35902,hc=35899,uc=1021,dc=1022,He=1023,Vn=1026,Xn=1027,Rs=1028,ia=1029,wi=1030,sa=1031;var ra=1033,br=33776,Er=33777,Ar=33778,wr=33779,oa=35840,aa=35841,la=35842,ca=35843,ha=36196,ua=37492,da=37496,fa=37488,pa=37489,Tr=37490,ma=37491,ga=37808,xa=37809,_a=37810,va=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,Ea=37816,Aa=37817,wa=37818,Ta=37819,Ca=37820,Ra=37821,Ia=36492,Pa=36494,Da=36495,Fa=36283,La=36284,Cr=36285,Na=36286;var Js=2300,Io=2301,vo=2302,Ul=2303,Ol=2400,Bl=2401,zl=2402;var au=3200;var Ua=0,lu=1,Dn="",Fe="srgb",Ks="srgb-linear",$s="linear",re="srgb";var yo=7680;var cu=519,hu=512,uu=513,du=514,fc=515,fu=516,pu=517,pc=518,mc=519,mu=35044;var gc="300 es",fn=2e3,ms=2001;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=gs("canvas");return i.style.display="block",i}var lh={},xs=null;function xc(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=xu(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=xu(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in lh||(lh[t]=!0,Ot(...i))}function _u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vu={[So]:So,[Eo]:To,[Ao]:Ao,[ps]:wo,[bo]:bo,[To]:Eo,[Co]:Co,[wo]:ps},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,Po=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function fl(i,t,e){return(1-e)*i+e*t}function Oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bc=class bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var Gt=bc,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],g=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==g||h!==p){let d=l*f+c*g+h*p+u*_;d<0&&(f=-f,g=-g,p=-p,_=-_,d=-d);let m=1-a;if(d<.9995){let v=Math.acos(d),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+f*a,c=c*m+g*a,h=h*m+p*a,u=u*m+_*a}else{l=l*m+f*a,c=c*m+g*a,h=h*m+p*a,u=u*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],g=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*g-c*f,t[e+1]=l*p+h*f+c*u-a*g,t[e+2]=c*p+h*g+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),g=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u-f*g*p;break;case"YXZ":this._x=f*h*u+c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u+f*g*p;break;case"ZXY":this._x=f*h*u-c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u-f*g*p;break;case"ZYX":this._x=f*h*u-c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u+f*g*p;break;case"YZX":this._x=f*h*u+c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u-f*g*p;break;case"XZY":this._x=f*h*u-c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u+f*g*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ec=class Ec{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;var V=Ec,pl=new V,ch=new qe,Ac=class Ac{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],g=n[5],p=n[8],_=s[0],d=s[3],m=s[6],v=s[1],E=s[4],y=s[7],w=s[2],M=s[5],x=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*d+a*E+l*M,r[6]=o*m+a*y+l*x,r[1]=c*_+h*v+u*w,r[4]=c*d+h*E+u*M,r[7]=c*m+h*y+u*x,r[2]=f*_+g*v+p*w,r[5]=f*d+g*E+p*M,r[8]=f*m+g*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,g=c*r-o*l,p=e*u+n*f+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Bt=Ac,ml=new Bt,hh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Jt=nf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=gs("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gl(s[o].image)):r.push(gl(s[o]))}else r=gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var rf=0,xl=new V,Je=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Me,o=Rn,a=He,l=Pe,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Rr(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=rc;Je.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],g=l[5],p=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+d)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(g+1)/2,w=(m+1)/2,M=(h+f)/4,x=(u+_)/4,S=(p+d)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-p)*(d-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var le=wc,Fo=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qo=class qo{constructor(t,e,n,s,r,o,a,l,c,h,u,f,g,p,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,g,p,_,d)}set(t,e,n,s,r,o,a,l,c,h,u,f,g,p,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=g,m[7]=p,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+g*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,g=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,g=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,g=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-g,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=g*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,g=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=g*u-p,e[2]=p*u-g,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,af)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ui.crossVectors(n,tn),ui.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ui.crossVectors(n,tn)),ui.normalize(),Wr.crossVectors(tn,ui),s[0]=ui.x,s[4]=Wr.x,s[8]=tn.x,s[1]=ui.y,s[5]=Wr.y,s[9]=tn.y,s[2]=ui.z,s[6]=Wr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],g=n[13],p=n[2],_=n[6],d=n[10],m=n[14],v=n[3],E=n[7],y=n[11],w=n[15],M=s[0],x=s[4],S=s[8],R=s[12],T=s[1],D=s[5],F=s[9],P=s[13],U=s[2],G=s[6],k=s[10],O=s[14],K=s[3],X=s[7],Z=s[11],et=s[15];return r[0]=o*M+a*T+l*U+c*K,r[4]=o*x+a*D+l*G+c*X,r[8]=o*S+a*F+l*k+c*Z,r[12]=o*R+a*P+l*O+c*et,r[1]=h*M+u*T+f*U+g*K,r[5]=h*x+u*D+f*G+g*X,r[9]=h*S+u*F+f*k+g*Z,r[13]=h*R+u*P+f*O+g*et,r[2]=p*M+_*T+d*U+m*K,r[6]=p*x+_*D+d*G+m*X,r[10]=p*S+_*F+d*k+m*Z,r[14]=p*R+_*P+d*O+m*et,r[3]=v*M+E*T+y*U+w*K,r[7]=v*x+E*D+y*G+w*X,r[11]=v*S+E*F+y*k+w*Z,r[15]=v*R+E*P+y*O+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],g=t[14],p=t[3],_=t[7],d=t[11],m=t[15],v=l*g-c*f,E=a*g-c*u,y=a*f-l*u,w=o*g-c*h,M=o*f-l*h,x=o*u-a*h;return e*(_*v-d*E+m*y)-n*(p*v-d*w+m*M)+s*(p*E-_*w+m*x)-r*(p*y-_*M+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],g=t[11],p=t[12],_=t[13],d=t[14],m=t[15],v=e*a-n*o,E=e*l-s*o,y=e*c-r*o,w=n*l-s*a,M=n*c-r*a,x=s*c-r*l,S=h*_-u*p,R=h*d-f*p,T=h*m-g*p,D=u*d-f*_,F=u*m-g*_,P=f*m-g*d,U=v*P-E*F+y*D+w*T-M*R+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(a*P-l*F+c*D)*G,t[1]=(s*F-n*P-r*D)*G,t[2]=(_*x-d*M+m*w)*G,t[3]=(f*M-u*x-g*w)*G,t[4]=(l*T-o*P-c*R)*G,t[5]=(e*P-s*T+r*R)*G,t[6]=(d*y-p*x-m*E)*G,t[7]=(h*x-f*y+g*E)*G,t[8]=(o*F-a*T+c*S)*G,t[9]=(n*T-e*F-r*S)*G,t[10]=(p*M-_*y+m*v)*G,t[11]=(u*y-h*M-g*v)*G,t[12]=(a*R-o*D-l*S)*G,t[13]=(e*D-n*R+s*S)*G,t[14]=(_*E-p*w-d*v)*G,t[15]=(h*w-u*E+f*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,g=r*h,p=r*u,_=o*h,d=o*u,m=a*u,v=l*c,E=l*h,y=l*u,w=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(g+y)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(g-y)*M,s[5]=(1-(f+m))*M,s[6]=(d+v)*M,s[7]=0,s[8]=(p+E)*x,s[9]=(d-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),l=Qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Sn.copy(this);let c=1/o,h=1/a,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=fn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===fn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ms)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===fn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ms)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;var ne=qo,Qi=new V,Sn=new ne,of=new V(0,0,0),af=new V(1,1,1),ui=new V,Wr=new V,tn=new V,dh=new ne,fh=new qe,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,ph=new V,ts=new qe,Jn=new ne,Xr=new V,Vs=new V,cf=new V,hf=new qe,mh=new V(1,0,0),gh=new V(0,1,0),xh=new V(0,0,1),_h={type:"added"},uf={type:"removed"},es={type:"childadded",child:null},_l={type:"childremoved",child:null},vl=!0,yl=!0,je=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ei,n=new qe,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Bt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Vs,Xr,this.up):Jn.lookAt(Xr,Vs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Jn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),es.child=t,this.dispatchEvent(es),es.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=t}};je.DEFAULT_UP=new V(0,1,0);var Qn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(df)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Li={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Qd(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ml(o,r,t+1/3),this.g=Ml(o,r,t),this.b=Ml(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Jt.workingToColorSpace(Ve.copy(this),t),Math.round(Kt(Ve.r*255,0,255))*65536+Math.round(Kt(Ve.g*255,0,255))*256+Math.round(Kt(Ve.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Fe){Jt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(Li),bn.s===0&&(bn.h=Li.h),Li.s===0&&(Li.h=bn.h);let n=fl(bn.h,Li.h,e),s=fl(bn.s,Li.s,e),r=fl(bn.l,Li.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Pt;Pt.NAMES=yu;var ys=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new V,Kn=new V,Sl=new V,$n=new V,ns=new V,is=new V,vh=new V,bl=new V,El=new V,Al=new V,wl=new le,Tl=new le,Cl=new le,Qs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Kn.subVectors(n,e),Sl.subVectors(t,e);let o=En.dot(En),a=En.dot(Kn),l=En.dot(Sl),c=Kn.dot(Kn),h=Kn.dot(Sl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,g=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wl.setScalar(0),Tl.setScalar(0),Cl.setScalar(0),wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Kn.subVectors(t,e),En.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),bl.subVectors(t,n);let l=ns.dot(bl),c=is.dot(bl);if(l<=0&&c<=0)return e.copy(n);El.subVectors(t,s);let h=ns.dot(El),u=is.dot(El);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ns,o);Al.subVectors(t,r);let g=ns.dot(Al),p=is.dot(Al);if(p>=0&&g<=p)return e.copy(r);let _=g*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(is,a);let d=h*p-g*u;if(d<=0&&u-h>=0&&g-p>=0)return vh.subVectors(r,s),a=(u-h)/(u-h+(g-p)),e.copy(s).addScaledVector(vh,a);let m=1/(d+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Zr.subVectors(this.max,ks),ss.subVectors(t.a,ks),rs.subVectors(t.b,ks),os.subVectors(t.c,ks),!Rl(ff,ss,rs,os,Zr)))return!1;di.subVectors(rs,ss),fi.subVectors(os,rs),Ni.subVectors(ss,os);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,fi.z,0,-fi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ni.y,Ni.x,0];return Rl(e,ss,rs,os,Zr)?(Jr.crossVectors(di,fi),e=[Jr.x,Jr.y,Jr.z],Rl(e,ss,rs,os,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new V,new V,new V,new V,new V,new V,new V,new V],An=new V,Yr=new Hn,ss=new V,rs=new V,os=new V,di=new V,fi=new V,Ni=new V,ks=new V,Zr=new V,Jr=new V,Ui=new V,ff=[1,0,0,0,1,0,0,0,1];function Rl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ee=new V,Kr=new Gt,pf=0,Tn=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var tr=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mf=new Hn,Hs=new V,Il=new V,mi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Il)),this.expandByPoint(Hs.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gf=0,dn=new ne,Pl=new je,as=new V,en=new Hn,Ws=new Hn,On=new V,$r=new V,qr=new V,ke=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,en.min),qr.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?($r.addVectors(en.min,Ws.min),qr.addVectors(en.max,Ws.max),en.expandByPoint($r),en.expandByPoint(qr)):(en.expandByPoint(Ws.min),en.expandByPoint(Ws.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),On.add(as)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new V,l[R]=new V;let h=new V,u=new V,f=new V,g=new Gt,p=new Gt,_=new Gt,d=new V,m=new V;function v(R,T,D){c[R]=c[T]=c[D]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),g.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(g),_.sub(g);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(F),a[R].add(d),a[T].add(d),a[D].add(d),l[R].add(m),l[T].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,T=E.length;R<T;++R){let D=E[R],F=D.start,P=D.count;for(let U=F,G=Math.min(t.count,F+P);U<G;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new V,w=new V,M=new V,x=new V;function S(R){M.fromBufferAttribute(s,R),x.copy(M);let T=a[R];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,T);let F=w.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,F)}for(let R=0,T=n.count;R<T;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let p=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),g=0,p=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?g=l[_]*a.data.stride+a.offset:g=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[g++]}return new Tn(f,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,g=u.length;f<g;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new V,xf=new V,_f=new Bt,wn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dl.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vf=0,gi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Ts,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=ql,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new V,Fl=new V,jr=new V,Qr=new V,No=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Qr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=Qr.dot(this.direction),l=-Qr.dot(jr),c=Qr.lengthSq(),h=Math.abs(1-o*o),u,f,g,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,g=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(jr,f),g}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,g=t.z-o.z,p=e.x-o.x,_=e.y-o.y,d=e.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),x,S,R,T,D,F,P,U,G,k,O,K;if(y>=w&&y>=M?(R=l,F=u,G=p,K=m,l>=0?(x=c,S=h,T=f,D=g,P=_,U=d,k=v,O=E):(x=h,S=c,T=g,D=f,P=d,U=_,k=E,O=v)):w>=M?(R=c,F=f,G=_,K=v,c>=0?(x=h,S=l,T=g,D=u,P=d,U=p,k=E,O=m):(x=l,S=h,T=u,D=g,P=p,U=d,k=m,O=E)):(R=h,F=g,G=d,K=E,h>=0?(x=l,S=c,T=u,D=f,P=p,U=_,k=m,O=v):(x=c,S=l,T=f,D=u,P=_,U=p,k=v,O=m)),R===0)return null;let X=x/R,Z=S/R,et=1/R,ot=T-X*F,It=D-Z*F,q=P-X*G,ht=U-Z*G,xt=k-X*K,Ct=O-Z*K,z=xt*ht-Ct*q,rt=ot*Ct-It*xt,At=q*It-ht*ot;if(s){if(z<0||rt<0||At<0)return null}else if((z<0||rt<0||At<0)&&(z>0||rt>0||At>0))return null;let ut=z+rt+At;if(ut===0)return null;let Nt=et*(z*F+rt*G+At*K);return(ut>0?Nt<0:Nt>0)?null:this.at(Nt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new ne,Oi=new No,to=new mi,Mh=new V,eo=new V,no=new V,io=new V,Sh=new V,bh=new V,Eh=new V,so=new Gt,ro=new Gt,oo=new Gt,Ll=new le,ao=new le,Ah=new V,lo=new V,ye=class extends je{constructor(t=new ke,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ao.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ll.fromBufferAttribute(o[c],e),a?ao.addScaledVector(Ll,u):ao.addScaledVector(Ll.sub(n),u))}n.add(ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(to.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(to,Mh)===null||Oi.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let d=f[p],m=o[d.materialIndex],v=Math.max(d.start,g.start),E=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let y=v,w=E;y<w;y+=3){let M=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=co(this,m,t,n,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let d=p,m=_;d<m;d+=3){let v=a.getX(d),E=a.getX(d+1),y=a.getX(d+2);s=co(this,o,t,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let d=f[p],m=o[d.materialIndex],v=Math.max(d.start,g.start),E=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let y=v,w=E;y<w;y+=3){let M=y,x=y+1,S=y+2;s=co(this,m,t,n,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let d=p,m=_;d<m;d+=3){let v=d,E=d+1,y=d+2;s=co(this,o,t,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function yf(i,t,e,n,s,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,eo),i.getVertexAttribute("position",l,no),i.getVertexAttribute("position",c,io);let h=yf(i,t,e,n,eo,no,io,Ah);if(h){let u=new V;Qs.getBarycoord(Ah,eo,no,io,u),s&&(i.getVertexAttribute("uv",a,so),i.getVertexAttribute("uv",l,ro),i.getVertexAttribute("uv",c,oo),h.uv=new Gt().addScaledVector(so,u.x).addScaledVector(ro,u.y).addScaledVector(oo,u.z)),r&&(i.getVertexAttribute("uv1",a,so),i.getVertexAttribute("uv1",l,ro),i.getVertexAttribute("uv1",c,oo),h.uv1=new Gt().addScaledVector(so,u.x).addScaledVector(ro,u.y).addScaledVector(oo,u.z)),o&&(i.getVertexAttribute("normal",a,Sh),i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",c,Eh),h.normal=new V().addScaledVector(Sh,u.x).addScaledVector(bh,u.y).addScaledVector(Eh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Qs.getNormal(eo,no,io,f.normal),h.face=f,h.barycoord=u}return h}var Cn=class extends Je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xe,h=xe,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new ne,wh=new ne,ho=[],Th=new Hn,Mf=new ne,Xs=new ye,Ys=new mi,Gi=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Th.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Th)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ys.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),wh.multiplyMatrices(n,ls),Xs.matrixWorld=wh,Xs.raycast(t,ho);for(let o=0,a=ho.length;o<a;o++){let l=ho[o];l.instanceId=r,l.object=this,e.push(l)}ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(s*this.count),s,this.count,Rs,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bi=new mi,Sf=new Gt(.5,.5),uo=new V,xi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],g=r[7],p=r[8],_=r[9],d=r[10],m=r[11],v=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,g-h,m-p,w-v).normalize(),s[1].setComponents(c+o,g+h,m+p,w+v).normalize(),s[2].setComponents(c+a,g+u,m+_,w+E).normalize(),s[3].setComponents(c-a,g-u,m-_,w-E).normalize(),n)s[4].setComponents(l,f,d,y).normalize(),s[5].setComponents(c-l,g-f,m-d,w-y).normalize();else if(s[4].setComponents(c-l,g-f,m-d,w-y).normalize(),e===fn)s[5].setComponents(c+l,g+f,m+d,w+y).normalize();else if(e===ms)s[5].setComponents(l,f,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new ne,Uo=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ir=class extends Je{constructor(t=[],e=si,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ii=class extends Je{constructor(t,e,n=In,s,r,o,a=xe,l=xe,c,h=Vn,u=1){if(h!==Vn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sr=class extends ii{constructor(t,e=In,n=si,s,r,o=xe,a=xe,l,c=Vn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,g=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(_,d,m,v,E,y,w,M,x,S,R){let T=y/x,D=w/S,F=y/2,P=w/2,U=M/2,G=x+1,k=S+1,O=0,K=0,X=new V;for(let Z=0;Z<k;Z++){let et=Z*D-P;for(let ot=0;ot<G;ot++){let It=ot*T-F;X[_]=It*v,X[d]=et*E,X[m]=U,c.push(X.x,X.y,X.z),X[_]=0,X[d]=0,X[m]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(ot/x),u.push(1-Z/S),O+=1}}for(let Z=0;Z<S;Z++)for(let et=0;et<x;et++){let ot=f+et+G*Z,It=f+et+G*(Z+1),q=f+(et+1)+G*(Z+1),ht=f+(et+1)+G*Z;l.push(ot,It,ht),l.push(It,q,ht),K+=6}a.addGroup(g,K,R),g+=K,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var or=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],g=[],p=0,_=[],d=n/2,m=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(g,2));function v(){let y=new V,w=new V,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],T=S/r,D=T*(e-t)+t;for(let F=0;F<=s;F++){let P=F/s,U=P*l+a,G=Math.sin(U),k=Math.cos(U);w.x=D*G,w.y=-T*n+d,w.z=D*k,u.push(w.x,w.y,w.z),y.set(G,x,k).normalize(),f.push(y.x,y.y,y.z),g.push(P,1-T),R.push(p++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let T=_[R][S],D=_[R+1][S],F=_[R+1][S+1],P=_[R][S+1];(t>0||R!==0)&&(h.push(T,D,P),M+=3),(e>0||R!==r-1)&&(h.push(D,F,P),M+=3)}c.addGroup(m,M,0),m+=M}function E(y){let w=p,M=new Gt,x=new V,S=0,R=y===!0?t:e,T=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,d*T,0),f.push(0,T,0),g.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let U=F/s*l+a,G=Math.cos(U),k=Math.sin(U);x.x=R*k,x.y=d*T,x.z=R*G,u.push(x.x,x.y,x.z),f.push(0,T,0),M.x=G*.5+.5,M.y=k*.5*T+.5,g.push(M.x,M.y),p++}for(let F=0;F<s;F++){let P=w+F,U=D+F;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function bf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Cf(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let g=i[f],p=i[f+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ar(r,o,e,a,l,c,0),o}function Mu(i,t,e,n,s){let r;if(s===zf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(cr(r),r=r.next),r}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||ge(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ff(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Af(i,n,s,r):Ef(i)){t.push(l.i,i.i,c.i),cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wf(Vi(i),t),ar(i,t,e,n,s,r,2)):o===2&&Tf(i,t,e,n,s,r):ar(Vi(i),t,e,n,s,r,1);break}}}function Ef(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),g=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=g&&Zs(s,a,r,l,o,c,p.x,p.y)&&ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Af(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,g=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),d=Math.max(h,u,f),m=Gl(g,p,t,e,n),v=Gl(_,d,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=v;){if(E.x>=g&&E.x<=_&&E.y>=p&&E.y<=d&&E!==s&&E!==o&&Zs(a,h,l,u,c,f,E.x,E.y)&&ge(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=g&&y.x<=_&&y.y>=p&&y.y<=d&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=g&&E.x<=_&&E.y>=p&&E.y<=d&&E!==s&&E!==o&&Zs(a,h,l,u,c,f,E.x,E.y)&&ge(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=g&&y.x<=_&&y.y>=p&&y.y<=d&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ss(n,s)&&bu(n,e,e.next,s)&&lr(n,s)&&lr(s,n)&&(t.push(n.i,e.i,s.i),cr(e),cr(e.next),e=i=s),e=e.next}while(e!==i);return Vi(e)}function Tf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uf(o,a)){let l=Eu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),ar(o,t,e,n,s,r,0),ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nf(c))}s.sort(Rf);for(let r=0;r<s.length;r++)e=If(s[r],e);return e}function Rf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function If(i,t){let e=Pf(i,t);if(!e)return t;let n=Eu(e,i);return Vi(n,n.next),Vi(e,e.next)}function Pf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Su(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);lr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Df(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Df(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function Ff(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lf(s)}function Lf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Su(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Su(i,t,e,n,s,r,o,a)}function Uf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Of(i,t)&&(lr(i,t)&&lr(t,i)&&Bf(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Ss(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function bu(i,t,e,n){let s=po(ge(i,t,e)),r=po(ge(i,t,n)),o=po(ge(e,n,i)),a=po(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&fo(i,e,t)||r===0&&fo(i,n,t)||o===0&&fo(e,i,n)||a===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Of(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function Bf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Eu(i,t){let e=Vl(i.i,i.x,i.y),n=Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){let s=Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kl=class{static triangulate(t,e,n=2){return bf(t,e,n)}},_i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Ph(n,t);let o=t.length;e.forEach(Ih);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ph(n,e[l]);let a=kl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vi=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,g=[],p=[],_=[],d=[];for(let m=0;m<h;m++){let v=m*f-o;for(let E=0;E<c;E++){let y=E*u-r;p.push(y,-v,0),_.push(0,0,1),d.push(E/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,y=v+c*(m+1),w=v+1+c*(m+1),M=v+1+c*m;g.push(E,y,M),g.push(y,w,M)}this.setIndex(g),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hr=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,g=[],p=[],_=[],d=[];for(let m=0;m<=n;m++){let v=[],E=m/n,y=o+E*a,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,T=s+R*r;u.x=-M*Math.cos(T),u.y=w,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),d.push(R+x,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let E=h[m][v+1],y=h[m][v],w=h[m+1][v],M=h[m+1][v+1];(m!==0||o>0)&&g.push(E,y,M),(m!==n-1||l<Math.PI)&&g.push(y,w,M)}this.setIndex(g),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new V,g=new V,p=new V;for(let _=0;_<=n;_++){let d=o+_/n*a;for(let m=0;m<=s;m++){let v=m/s*r;g.x=(t+e*Math.cos(d))*Math.cos(v),g.y=(t+e*Math.cos(d))*Math.sin(v),g.z=e*Math.sin(d),c.push(g.x,g.y,g.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(g,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let m=(s+1)*_+d-1,v=(s+1)*(_-1)+d-1,E=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(m,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Au={clone:Yi,merge:We},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bs=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bl:r=t,a=2*e-n;break;case zl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:o=t,l=2*n-e;break;case zl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,g=this._weightNext,p=(n-e)/(s-e),_=p*p,d=_*p,m=-f*d+2*f*_-f*p,v=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*p+1,E=(-1-g)*d+(1.5+g)*_+.5*p,y=g*d-g*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+E*o[l+w]+y*o[u+w];return r}},Go=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Vo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*_+o[l+d]*p;return r}let f=a*2,g=t-1;for(let p=0;p!==a;++p){let _=o[c+p],d=o[l+p],m=g*f+p*2,v=u[m],E=u[m+1],y=t*f+p*2,w=h[y],M=h[y+1],x=Wf(n,e,v,w,s);r[p]=wu(x,_,E,M,d)}return r}};function wu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),mo(t.settings)&&(n.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;mo(this.settings)&&(Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;mo(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Lt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,g=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[g+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Io;var Mi=class extends rn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Js;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},dr=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends rn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Js;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let g=c[u],p=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new Zo,Es=class{constructor(t){this.manager=t!==void 0?t:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,Jo=class extends Es{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Mo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=hs.get(o);u===void 0&&(u=[],hs.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=gs("img");function l(){h(),e&&e(this);let u=hs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onLoad&&g.onLoad(this)}hs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Mo.remove(`image:${t}`);let f=hs.get(this)||[];for(let g=0;g<f.length;g++){let p=f[g];p.onError&&p.onError(u)}hs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var fr=class extends Es{constructor(t){super(t)}load(t,e,n,s){let r=new Je,o=new Jo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},pr=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mr=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nl=new ne,Uh=new V,Oh=new V,Ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Pe,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ms||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new V,xo=new qe,Bn=new V,gr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,xo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new V,Bh=new Gt,zh=new Gt,Ze=class extends gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hl=class extends Ko{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Hl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var us=-90,ds=1,As=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new Ze(us,ds,t,e);r.layers=this.layers,this.add(r);let o=new Ze(us,ds,t,e);o.layers=this.layers,this.add(o);let a=new Ze(us,ds,t,e);a.layers=this.layers,this.add(a);let l=new Ze(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new Ze(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$o=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",Xf=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",Yf="[^"+yc.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Jf=/(WCOD+)?/.source.replace("WCOD",Yf),Kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),qf=new RegExp("^"+Zf+Jf+Kf+$f+"$"),jf=["material","materials","bones","map"],_o=["__proto__","constructor","prototype"],Wl=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xf,"")}static parseTrackName(t){let e=qf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(_o.includes(n)||_o.includes(e.objectIndex)||_o.includes(s)||_o.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Wl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var Tc=class Tc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Tc.prototype.isMatrix2=!0;var Xl=Tc;function Sc(i,t,e,n){let s=Qf(n);switch(e){case uc:return i*t;case Rs:return i*t/s.components*s.byteLength;case ia:return i*t/s.components*s.byteLength;case wi:return i*t*2/s.components*s.byteLength;case sa:return i*t*2/s.components*s.byteLength;case dc:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case ra:return i*t*4/s.components*s.byteLength;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case oa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ha:case ua:case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case Tr:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Pa:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qf(i){switch(i){case Pe:case ac:return{byteLength:1,components:1};case Cs:case lc:case Pn:return{byteLength:2,components:1};case ea:case na:return{byteLength:2,components:4};case In:case ta:case on:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ku(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ep(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let g=0;for(let p=1;p<f.length;p++){let _=f[g],d=f[p];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++g,f[g]=d)}f.length=g+1;for(let p=0,_=f.length;p<_;p++){let d=f[p];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zp=`#ifdef USE_ANISOTROPY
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Qp=`uniform sampler2D dfgLUT;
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform float backgroundBlurriness;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,C0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:dp,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:vp,clipping_planes_vertex:yp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:bp,color_vertex:Ep,common:Ap,defaultnormal_vertex:wp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Ip,colorspace_fragment:Pp,colorspace_pars_fragment:Dp,envmap_fragment:Fp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Np,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Zp,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:Gp,fog_pars_fragment:Vp,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:Yp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:$p,lights_phong_pars_fragment:qp,lights_physical_fragment:jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,lightprobes_pars_fragment:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Dm,dithering_fragment:Fm,dithering_pars_fragment:Lm,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:km,skinning_vertex:Hm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:$m,uv_pars_fragment:qm,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:t0,background_vert:e0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:o0,depth_vert:a0,depth_frag:l0,distance_vert:c0,distance_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:v0,meshmatcap_frag:y0,meshnormal_vert:M0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:E0,meshphysical_vert:A0,meshphysical_frag:w0,meshtoon_vert:T0,meshtoon_frag:C0,points_vert:R0,points_frag:I0,shadow_vert:P0,shadow_frag:D0,sprite_vert:F0,sprite_frag:L0},Dr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Hi});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Rn&&(e.minFilter=Me),new As(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ga=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new As(1,10,null),this._boxMesh=new ye(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Va(i,t,e){return new Dr(i,{minFilter:Rn,generateMipmaps:t,type:Pn,colorSpace:Ks,depthBuffer:e})}function Ds(i,t,e){return new sn({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Ne,blending:Hi,depthTest:!1,depthWrite:!1})}function Cu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N0=256,Iu=256,U0=512,Ic=class{constructor(t){this._cubeMapGenerator=new Ga(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Oa(6/r),16),N0),a=Math.min(2*o,Iu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Va(o,!1,!1),n.texture.minFilter=Me);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===si||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),Iu),U0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Va(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function O0(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Zn={basic:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:We([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:We([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:We([yt.points,yt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:We([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:We([yt.common,yt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:We([yt.sprite,yt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:We([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:We([yt.lights,yt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Zn.physical={uniforms:We([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Ba={r:0,b:0,g:0},B0=new ne,$u=new Bt;$u.set(-1,0,0,0,1,0,0,0,1);function z0(i,t,e,n,s,r){let o=new Pt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,g=new WeakMap,p=null;function _(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let x=M.mapping;(x===si||x===Ai||x===Mr||x===Sr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(w):M=t.get(M)}return M}function d(w){let M=w.background,x=g.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Ic(i)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let M=!1,x=_(w);x===null?E(o,a):x&&x.isColor&&(E(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new ye(new Ms(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Yi(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($u),c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==re,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ye(new vi(2,2),new sn({name:"BackgroundMaterial",uniforms:Yi(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,M){w.getRGB(Ba,vc(i)),e.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:m,addToRenderList:v,dispose:y}}function G0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,F,P,U,G){let k=!1,O=u(D,U,P,F);r!==O&&(r=O,c(r.object)),k=g(D,U,P,G),k&&p(D,U,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(D,F,P,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,F,P,U){let G=U.wireframe===!0,k=n[F.id];k===void 0&&(k={},n[F.id]=k);let O=D.isInstancedMesh===!0?D.id:0,K=k[O];K===void 0&&(K={},k[O]=K);let X=K[P.id];X===void 0&&(X={},K[P.id]=X);let Z=X[G];return Z===void 0&&(Z=f(l()),X[G]=Z),Z}function f(D){let F=[],P=[],U=[];for(let G=0;G<e;G++)F[G]=0,P[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:U,object:D,attributes:{},index:null}}function g(D,F,P,U){let G=r.attributes,k=F.attributes,O=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let et=G[X],ot=k[X];if(ot===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function p(D,F,P,U){let G={},k=F.attributes,O=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let et=k[X];et===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),G[X]=ot,O++}r.attributes=G,r.attributesNum=O,r.index=U}function _(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function d(D){m(D,0)}function m(D,F){let P=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;P[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),G[D]!==F&&(i.vertexAttribDivisor(D,F),G[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,U=F.length;P<U;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function E(D,F,P,U,G,k,O){O===!0?i.vertexAttribIPointer(D,F,P,G,k):i.vertexAttribPointer(D,F,P,U,G,k)}function y(D,F,P,U){_();let G=U.attributes,k=P.getAttributes(),O=F.defaultAttributeValues;for(let K in k){let X=k[K];if(X.location>=0){let Z=G[K];if(Z===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let et=Z.normalized,ot=Z.itemSize,It=t.get(Z);if(It===void 0)continue;let q=It.buffer,ht=It.type,xt=It.bytesPerElement,Ct=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===ta;if(Z.isInterleavedBufferAttribute){let z=Z.data,rt=z.isInterleavedBuffer===!0?z.stride:z.itemSize,At=Z.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)m(X.location+ut,z.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ut=0;ut<X.locationSize;ut++)d(X.location+ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ut=0;ut<X.locationSize;ut++)E(X.location+ut,ot/X.locationSize,ht,et,rt*xt,(At+ot/X.locationSize*ut)*xt,Ct)}else{if(Z.isInstancedBufferAttribute){for(let z=0;z<X.locationSize;z++)m(X.location+z,Z.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let z=0;z<X.locationSize;z++)d(X.location+z);i.bindBuffer(i.ARRAY_BUFFER,q);for(let z=0;z<X.locationSize;z++)E(X.location+z,ot/X.locationSize,ht,et,ot*xt,ot/X.locationSize*z*xt,Ct)}}else if(O!==void 0){let et=O[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}v()}function w(){R();for(let D in n){let F=n[D];for(let P in F){let U=F[P];for(let G in U){let k=U[G];for(let O in k)h(k[O].object),delete k[O];delete U[G]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let U=F[P];for(let G in U){let k=U[G];for(let O in k)h(k[O].object),delete k[O];delete U[G]}}delete n[D.id]}function x(D){for(let F in n){let P=n[F];for(let U in P){let G=P[U];if(G[D.id]===void 0)continue;let k=G[D.id];for(let O in k)h(k[O].object),delete k[O];delete G[D.id]}}}function S(D){for(let F in n){let P=n[F],U=D.isInstancedMesh===!0?D.id:0,G=P[U];if(G!==void 0){for(let k in G){let O=G[k];for(let K in O)h(O[K].object),delete O[K];delete G[k]}delete P[U],Object.keys(P).length===0&&delete n[F]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function V0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==He&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pe&&x!==on&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:M}}function H0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let g=u.length!==0||f||n!==0||s;return s=f,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,g){let p=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,E=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,E,g);for(let w=0;w!==E;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,g,p){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,p!==!0||d===null){let m=g+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let E=0,y=g;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var Pu=256,W0=3,X0=20,qu=256,ju=16,Y0=3,Z0=new V,J0=new Pt,Ps=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ga(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(J0));let d=new As(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pu,Oa(t))}_fromTexture(t,e){t.mapping===si||t.mapping===Ai?this._setSize(t.image.length===0?Pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Va(t,!1,!1),n=Math.log2(t)-W0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Va(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K0(),this._integrationMaterial=$0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ju);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=q0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function K0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function $0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ju}},`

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
	`)}function q0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function j0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Mr||g===Sr)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Dr(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,p=g===Mr||g===Sr,_=g===si||g===Ai;if(p||_){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ps(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ps(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,g){return g===Mr?f.mapping=si:g===Sr&&(f.mapping=Ai),f}function l(f){let g=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&g++;return g===p}function c(f){let g=f.target;g.removeEventListener("dispose",c);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function u(p){let _=p.index,d=p.attributes.position,m=0;if(d===void 0)return;let v=_!==null?_.count:d.count-1,E=d.count>=65535?er:tr,y=new E(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,R=0;S<v;S+=3){let T=x[S+0],D=x[S+1],F=x[S+2];w[R++]=T,w[R++]=D,w[R++]=D,w[R++]=F,w[R++]=F,w[R++]=T}}else{m=d.version;for(let x=0,S=0;x<v;x+=3){let R=x+0,T=x+1,D=x+2;w[S++]=R,w[S++]=T,w[S++]=T,w[S++]=D,w[S++]=D,w[S++]=R}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let _=r.get(p);if(_){let d=p.index;d!==null&&_.version<d.version&&u(p)}else u(p);return r.get(p)}function g(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function eg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let _=0;for(let d=0;d<g;d++)_+=f[d];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;g===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),x=new qs(M,y,w,u);x.type=on,x.needsUpdate=!0;let S=E*4;for(let T=0;T<u;T++){let D=d[T],F=m[T],P=v[T],U=y*w*4*T;for(let G=0;G<D.count;G++){let k=G*S;g===!0&&(s.fromBufferAttribute(D,G),M[U+k+0]=s.x,M[U+k+1]=s.y,M[U+k+2]=s.z,M[U+k+3]=0),p===!0&&(s.fromBufferAttribute(F,G),M[U+k+4]=s.x,M[U+k+5]=s.y,M[U+k+6]=s.z,M[U+k+7]=0),_===!0&&(s.fromBufferAttribute(P,G),M[U+k+8]=s.x,M[U+k+9]=s.y,M[U+k+10]=s.z,M[U+k+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Gt(y,w)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let p=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function sg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var rg={[Ql]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[ec]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[ic]:"AGX_TONE_MAPPING",[sc]:"NEUTRAL_TONE_MAPPING",[yr]:"CUSTOM_TONE_MAPPING"};function og(i,t,e,n,s,r){let o=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ke;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,u),g=new xr(-1,1,1,-1,0,1),p=null,_=null,d=!1,m,v=null,E=[],y=!1,w=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<E.length;S++){let R=E[S];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let x=o.width,S=o.height;E.length>0&&a===null&&(a=new nn(x,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(x,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ii(x,S),r===!0&&(c.format=Xn,c.type=Xi)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(x,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,x){if(d||M.toneMapping===Wn&&E.length===0)return!1;if(v=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Wn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,d=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let R=o,T=a;for(let D=0;D<E.length;D++){let F=E[D];F.enabled!==!1&&(F.render(M,T,R,S),F.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},Jt.getTransfer(p)===re&&(u.defines.SRGB_TRANSFER="");let D=rg[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(f,g),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qu=new Je,td=new ii(1,1),ed=new sr(1),nd=new qs,id=new Lo,sd=new ir,Du=[],Fu=[],Lu=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Re(e,n)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),Re(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),Re(e,n)}}function pg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Wa(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wa(td):r=Qu,e.setTexture2D(t||r,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wa(ed):r=sd,e.setTextureCube(t||r,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function wg(i){switch(i){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Tg(i,t){i.uniform1fv(this.addr,t)}function Cg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Rg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Ng(i,t){i.uniform2iv(this.addr,t)}function Ug(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Bg(i,t){i.uniform1uiv(this.addr,t)}function zg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wa(td):o=Qu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||id,r[o])}function Wg(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wa(ed):o=sd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Xg(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nd,r[o])}function Yg(i){switch(i){case 5126:return Tg;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Dg;case 35676:return Fg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Ou(i,t){i.seq.push(t),i.map[t.id]=t}function Zg(i,t,e){let n=i.name,s=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ou(e,c===void 0?new Pc(a,i,t):new Dc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fc(a),Ou(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jg=37297,Kg=0;function $g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zu=new Bt;function qg(i){Jt._getMatrix(zu,Jt.workingColorSpace,i);let t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),a)}else return r}function jg(i,t){let e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qg={[Ql]:"Linear",[tc]:"Reinhard",[ec]:"Cineon",[nc]:"ACESFilmic",[ic]:"AgX",[sc]:"Neutral",[yr]:"Custom"};function tx(i,t){let e=Qg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new V;function ex(){Jt.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function Vu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(rx,ox)}function ox(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(ax,lx)}function lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cx={[ki]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function hx(i){return cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[Ai]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fx={[jl]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fx[i.combine]||"ENVMAP_BLENDING_NONE"}function mx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dx(e),u=px(e),f=nx(e),g=ix(r),p=s.createProgram(),_,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),d.length>0&&(d+=`
`)):(_=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),d=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=Lc(o),o=Vu(o,e),o=ku(o,e),a=Lc(a),a=Vu(a,e),a=ku(a,e),o=Hu(o),a=Hu(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+_+o,E=m+d+a,y=Bu(s,s.VERTEX_SHADER,v),w=Bu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(w)||"",U=D.trim(),G=F.trim(),k=P.trim(),O=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let X=Gu(s,y,"vertex"),Z=Gu(s,w,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+X+`
`+Z)}else U!==""?Ot("WebGLProgram: Program Info Log:",U):(G===""||k==="")&&(K=!1);K&&(T.diagnostics={runnable:O,programLog:U,vertexShader:{log:G,prefix:_},fragmentShader:{log:k,prefix:d}})}s.deleteShader(y),s.deleteShader(w),x=new Is(s,p),S=sx(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Jg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var gx=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uc(t),e.set(t,n)),n}},Uc=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(i){return i===wi||i===Tr||i===Cr}function _x(i,t,e,n,s,r){let o=new js,a=new Nc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,T,D,F){let P=T.fog,U=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||G,k),K=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=Z!==void 0?Z.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let It,q,ht,xt;if(K){let vt=Zn[K];It=vt.vertexShader,q=vt.fragmentShader}else{It=x.vertexShader,q=x.fragmentShader;let vt=a.getVertexShaderStage(x),Xt=a.getFragmentShaderStage(x);a.update(x,vt,Xt),ht=vt.id,xt=Xt.id}let Ct=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),rt=D.isInstancedMesh===!0,At=D.isBatchedMesh===!0,ut=!!x.map,Nt=!!x.matcap,qt=!!O,kt=qt&&O.isPMREMTexture===!0,Ae=!!x.aoMap,_e=!!x.lightMap,ln=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,vn=!!x.displacementMap,De=!!x.emissiveMap,Qe=!!x.metalnessMap,cn=!!x.roughnessMap,hn=x.anisotropy>0,B=x.clearcoat>0,un=x.diffuseRoughness>0,fe=x.dispersion>0,pe=x.retroreflectivity>0,dt=x.iridescence>0,we=x.sheen>0,Dt=x.transmission>0,zt=hn&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,nt=un&&!!x.diffuseRoughnessMap,tt=dt&&!!x.iridescenceMap,lt=dt&&!!x.iridescenceThicknessMap,ft=we&&!!x.sheenColorMap,j=we&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ct=!!x.specularColorMap,St=!!x.specularIntensityMap,L=Dt&&!!x.transmissionMap,$=Dt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,gt=x.alphaTest>0,_t=!!x.alphaHash,Ft=!!x.extensions,st=Wn;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let Wt=kt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Tt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:q,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:At,batchingColor:At&&D._colorsTexture!==null,instancing:rt,instancingColor:rt&&D.instanceColor!==null,instancingMorph:rt&&D.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:Nt,envMap:qt,envMapMode:qt&&O.mapping,envMapPMREM:kt,envMapMaxLod:kt?Wt.length-1:null,envMapSize:kt?Wt[0].width:null,aoMap:Ae,lightMap:_e,bumpMap:ln,normalMap:de,displacementMap:vn,emissiveMap:De,normalMapObjectSpace:de&&x.normalMapType===lu,normalMapTangentSpace:de&&x.normalMapType===Ua,packedNormalMap:de&&x.normalMapType===Ua&&xx(x.normalMap.format),metalnessMap:Qe,roughnessMap:cn,anisotropy:hn,anisotropyMap:zt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:un,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:pe,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:we,sheenColorMap:ft,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ct,specularIntensityMap:St,transmission:Dt,transmissionMap:L,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===Ts&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:_t,combine:x.combine,mapUv:ut&&g(x.map.channel),aoMapUv:Ae&&g(x.aoMap.channel),lightMapUv:_e&&g(x.lightMap.channel),bumpMapUv:ln&&g(x.bumpMap.channel),normalMapUv:de&&g(x.normalMap.channel),displacementMapUv:vn&&g(x.displacementMap.channel),emissiveMapUv:De&&g(x.emissiveMap.channel),metalnessMapUv:Qe&&g(x.metalnessMap.channel),roughnessMapUv:cn&&g(x.roughnessMap.channel),anisotropyMapUv:zt&&g(x.anisotropyMap.channel),clearcoatMapUv:I&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(x.sheenRoughnessMap.channel),specularMapUv:Q&&g(x.specularMap.channel),specularColorMapUv:ct&&g(x.specularColorMap.channel),specularIntensityMapUv:St&&g(x.specularIntensityMap.channel),transmissionMapUv:L&&g(x.transmissionMap.channel),thicknessMapUv:$&&g(x.thicknessMap.channel),alphaMapUv:at&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(de||hn),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(ut||at),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===re,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===Ne,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=f[x.type],R;if(S){let T=Zn[S];R=Au.clone(T.uniforms)}else R=x.uniforms;return R}function E(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new mx(i,S,x,s),c.push(R),h.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function vx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,p,_,d,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:g,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=g,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=d,v.group=m),t++,v}function l(f,g,p,_,d,m,v){v.reversedDepth===!0&&(d=-d);let E=a(f,g,p,_,d,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(f,g,p,_,d,m){let v=a(f,g,p,_,d,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,g){e.length>1&&e.sort(f||yx),n.length>1&&n.sort(g||Xu),s.length>1&&s.sort(g||Xu)}function u(){for(let f=t,g=i.length;f<g;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Pt};break;case"SpotLight":e={position:new V,direction:new V,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i){let t=new Sx,e=bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ne,o=new ne;function a(c){let h=0,u=0,f=0,g=0,p=0,_=0,d=0,m=0,v=0,E=0,y=0,w=0,M=0,x=0,S=0,R=0;c.sort(Ax);for(let D=0,F=c.length;D<F;D++){let P=c[D],U=P.color,G=P.intensity,k=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===wi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*G,u+=U.g*G,f+=U.b*G;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=e.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=O;let et=X.getViewportCount();for(let ot=0;ot<et;ot++)n.sunShadowMatrix[_+ot]=X.getMatrix(ot),n.sunShadowCascade[_+ot]=X._cascadeData[ot];_+=et,p++}n.sun[g]=K,g++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=e.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=P.shadow.matrix,w++}n.directional[d]=K,d++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(U).multiplyScalar(G),K.distance=k,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[v]=K;let X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=O,x++}v++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(U).multiplyScalar(G),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=K,E++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let X=P.shadow,Z=e.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=K,m++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(G),K.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[y]=K,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==g||T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==E||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=d,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,T.sunLength=g,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=E,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=S,n.version=Ex++)}function l(c,h){let u=0,f=0,g=0,p=0,_=0,d=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:n}}function Zu(i){let t=new wx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zu(i),t.set(s,[a])):r>=o.length?(a=new Zu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`,Ix=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Px=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ju=new ne,Ir=new V,Rc=new V;function Dx(i,t,e){let n=new xi,s=new Gt,r=new Gt,o=new le,a=new bs,l=new Bo,c={},h=e.maxTextureSize,u={[bi]:Ne,[Ne]:bi,[Ke]:Ke},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let m=this.type;this.render=function(M,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===kh&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=M.length;U<G;U++){let k=M[U],O=k.shadow;if(O===void 0){Ot("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ws){if(k.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nn(s.x,s.y,{format:wi,type:Pn,minFilter:Me,magFilter:Me,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ii(s.x,s.y,on),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Vn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=xe,O.map.depthTexture.magFilter=xe}else k.isPointLight?(O.map=new Dr(s.x),O.map.depthTexture=new sr(s.x,In)):(O.map=new nn(s.x,s.y),O.map.depthTexture=new ii(s.x,s.y,In)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Vn,this.type===ki?(O.map.depthTexture.compareFunction=X?pc:fc,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=xe,O.map.depthTexture.magFilter=xe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,S);let et=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ot=0;ot<Z;ot++){let It=O.getCamera(ot);if(k.isPointLight){let q=O.camera,ht=O.matrix,xt=k.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),Ir.setFromMatrixPosition(k.matrixWorld),q.position.copy(Ir),Rc.copy(q.position),Rc.add(Ix[ot]),q.up.copy(Px[ot]),q.lookAt(Rc),q.updateMatrixWorld(),ht.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Ju.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ju,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(ot);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(o)}n=O.getFrustum(ot),y(x,S,It,k,et,this.type)}O.isPointLightShadow!==!0&&this.type===ws&&v(O,S),O.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,T,D)};function v(M,x){let S=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:wi,type:Pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,g,_,null)}function E(M,x,S,R){let T=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=T.uuid,P=x.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let G=U[P];G===void 0&&(G=T.clone(),U[P]=G,x.addEventListener("dispose",w)),T=G}if(T.visible=x.visible,T.wireframe=x.wireframe,R===ws?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=S}return T}function y(M,x,S,R,T,D){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===ws)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let U=t.update(M),G=M.material;if(Array.isArray(G)){let k=U.groups;for(let O=0,K=k.length;O<K;O++){let X=k[O],Z=G[X.materialIndex];if(Z&&Z.visible){let et=E(M,Z,R,D);M.onBeforeShadow(i,M,x,S,U,et,X),i.renderBufferDirect(S,null,U,et,M,X),M.onAfterShadow(i,M,x,S,U,et,X)}}}else if(G.visible){let k=E(M,G,R,D);M.onBeforeShadow(i,M,x,S,U,k,null),i.renderBufferDirect(S,null,U,k,M,null),M.onAfterShadow(i,M,x,S,U,k,null)}}let P=M.children;for(let U=0,G=P.length;U<G;U++)y(P[U],x,S,R,T,D)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Fx(i,t){function e(){let L=!1,$=new le,it=null,at=new le(0,0,0,0);return{setMask:function(gt){it!==gt&&!L&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){L=gt},setClear:function(gt,_t,Ft,st,Wt){Wt===!0&&(gt*=st,_t*=st,Ft*=st),$.set(gt,_t,Ft,st),at.equals($)===!1&&(i.clearColor(gt,_t,Ft,st),at.copy($))},reset:function(){L=!1,it=null,at.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,it=null,at=null,gt=null;return{setReversed:function(_t){if($!==_t){let Ft=t.get("EXT_clip_control");_t?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(_t){_t?z(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(_t){it!==_t&&!L&&(i.depthMask(_t),it=_t)},setFunc:function(_t){if($&&(_t=vu[_t]),at!==_t){switch(_t){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){L=_t},setClear:function(_t){gt!==_t&&(gt=_t,$&&(_t=1-_t),i.clearDepth(_t))},reset:function(){L=!1,it=null,at=null,gt=null,$=!1}}}function s(){let L=!1,$=null,it=null,at=null,gt=null,_t=null,Ft=null,st=null,Wt=null;return{setTest:function(Tt){L||(Tt?z(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!L&&(i.stencilMask(Tt),$=Tt)},setFunc:function(Tt,vt,Xt){(it!==Tt||at!==vt||gt!==Xt)&&(i.stencilFunc(Tt,vt,Xt),it=Tt,at=vt,gt=Xt)},setOp:function(Tt,vt,Xt){(_t!==Tt||Ft!==vt||st!==Xt)&&(i.stencilOp(Tt,vt,Xt),_t=Tt,Ft=vt,st=Xt)},setLocked:function(Tt){L=Tt},setClear:function(Tt){Wt!==Tt&&(i.clearStencil(Tt),Wt=Tt)},reset:function(){L=!1,$=null,it=null,at=null,gt=null,_t=null,Ft=null,st=null,Wt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},g=new WeakMap,p=[],_=null,d=!1,m=null,v=null,E=null,y=null,w=null,M=null,x=null,S=new Pt(0,0,0),R=0,T=!1,D=null,F=null,P=null,U=null,G=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=K>=2);let Z=null,et={},ot=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),q=new le().fromArray(ot),ht=new le().fromArray(It);function xt(L,$,it,at){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(L,_t),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<it;Ft++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D($+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let Ct={};Ct[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(ps),de(!1),vn(Yl),z(i.CULL_FACE),_e(Hi);function z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function rt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function At(L,$){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(i.bindFramebuffer(L,$),f[L]=$,!0)}function ut(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function Nt(L,$){let it=p,at=!1;if(L){it=g.get($),it===void 0&&(it=[],g.set($,it));let gt=L.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ft=gt.length;_t<Ft;_t++)it[_t]=i.COLOR_ATTACHMENT0+_t;it.length=gt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function qt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let kt={[Wi]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};kt[Xh]=i.MIN,kt[Yh]=i.MAX;let Ae={[jo]:i.ZERO,[Ei]:i.ONE,[Zh]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[Jh]:i.ONE_MINUS_SRC_COLOR,[ql]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[tu]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(L,$,it,at,gt,_t,Ft,st,Wt,Tt){if(L===Hi){d===!0&&(rt(i.BLEND),d=!1);return}if(d===!1&&(z(i.BLEND),d=!0),L!==vr){if(L!==m||Tt!==T){if((v!==Wi||w!==Wi)&&(i.blendEquation(i.FUNC_ADD),v=Wi,w=Wi),Tt)switch(L){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",L);break}E=null,y=null,M=null,x=null,S.set(0,0,0),R=0,m=L,T=Tt}return}gt=gt||$,_t=_t||it,Ft=Ft||at,($!==v||gt!==w)&&(i.blendEquationSeparate(kt[$],kt[gt]),v=$,w=gt),(it!==E||at!==y||_t!==M||Ft!==x)&&(i.blendFuncSeparate(Ae[it],Ae[at],Ae[_t],Ae[Ft]),E=it,y=at,M=_t,x=Ft),(st.equals(S)===!1||Wt!==R)&&(i.blendColor(st.r,st.g,st.b,Wt),S.copy(st),R=Wt),m=L,T=!1}function ln(L,$){L.side===Ke?rt(i.CULL_FACE):z(i.CULL_FACE);let it=L.side===Ne;$&&(it=!it),de(it),L.blending===Ts&&L.transparent===!1?_e(Hi):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;a.setTest(at),at&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function vn(L){L!==Gh?(z(i.CULL_FACE),L!==F&&(L===Yl?i.cullFace(i.BACK):L===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),F=L}function De(L){L!==P&&(O&&i.lineWidth(L),P=L)}function Qe(L,$,it){L?(z(i.POLYGON_OFFSET_FILL),(U!==$||G!==it)&&(U=$,G=it,o.getReversed()&&($=-$,it=-it),i.polygonOffset($,it))):rt(i.POLYGON_OFFSET_FILL)}function cn(L){L?z(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function hn(L){L===void 0&&(L=i.TEXTURE0+k-1),Z!==L&&(i.activeTexture(L),Z=L)}function B(L,$,it){it===void 0&&(Z===null?it=i.TEXTURE0+k-1:it=Z);let at=et[it];at===void 0&&(at={type:void 0,texture:void 0},et[it]=at),(at.type!==L||at.texture!==$)&&(Z!==it&&(i.activeTexture(it),Z=it),i.bindTexture(L,$||Ct[L]),at.type=L,at.texture=$)}function un(){let L=et[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function dt(){try{i.texSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function we(){try{i.texSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function tt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function lt(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function ft(L){q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function j(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function Q(L,$){let it=c.get($);it===void 0&&(it=new WeakMap,c.set($,it));let at=it.get(L);at===void 0&&(at=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,at,at),it.set(L,at))}function ct(L,$,it){let gt=c.get($).get(L);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,et={},f={},l={},g=new WeakMap,p=[],_=null,d=!1,m=null,v=null,E=null,y=null,w=null,M=null,x=null,S=new Pt(0,0,0),R=0,T=!1,D=null,F=null,P=null,U=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:rt,bindFramebuffer:At,getBoundFramebuffer:ut,drawBuffers:Nt,useProgram:qt,setBlending:_e,setMaterial:ln,setFlipSided:de,setCullFace:vn,setLineWidth:De,setPolygonOffset:Qe,setScissorTest:cn,activeTexture:hn,bindTexture:B,unbindTexture:un,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:H,texImage3D:nt,pixelStorei:lt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:ct,texStorage2D:I,texStorage3D:b,texSubImage2D:dt,texSubImage3D:we,compressedTexSubImage2D:Dt,compressedTexSubImage3D:zt,scissor:ft,viewport:j,reset:St}}function Lx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u=new Set,f,g=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return d?new OffscreenCanvas(I,b):gs("canvas")}function v(I,b,H){let nt=1,tt=zt(I);if((tt.width>H||tt.height>H)&&(nt=H/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(nt*tt.width),ft=Math.floor(nt*tt.height);f===void 0&&(f=m(lt,ft));let j=b?m(lt,ft):f;return j.width=lt,j.height=ft,j.getContext("2d").drawImage(I,0,0,lt,ft),Ot("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ft+")."),j}else return"data"in I&&Ot("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function E(I){return I.type===on&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,b,H,nt,tt,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&ft&&(j=ft.R16_EXT),H===i.SHORT&&ft&&(j=ft.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),b===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&ft&&(j=ft.RG16_EXT),H===i.SHORT&&ft&&(j=ft.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&ft&&(j=ft.RGB16_EXT),H===i.SHORT&&ft&&(j=ft.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=lt?$s:Jt.getTransfer(tt);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===re?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ft&&(j=ft.RGBA16_EXT),H===i.SHORT&&ft&&(j=ft.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,b){let H;return I?b===null||b===In||b===Xi?H=i.DEPTH24_STENCIL8:b===on?H=i.DEPTH32F_STENCIL8:b===Cs&&(H=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===In||b===Xi?H=i.DEPTH_COMPONENT24:b===on?H=i.DEPTH_COMPONENT32F:b===Cs&&(H=i.DEPTH_COMPONENT16),H}function S(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==xe&&I.minFilter!==Me?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){let b=new WeakRef(I);n.get(I).__ref=b,p.add(b),_.register(I,b,b)}function T(I){let b=n.get(I).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function D(I){P(I.target)}function F(I){U(I.target)}function P(I){I.removeEventListener("dispose",D),T(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",F),T(I),K(I)}function G(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):P(b))}p.clear(),u.clear()}function k(I){let b=n.get(I);if(b.__webglInit===void 0)return;let H=I.source,nt=g.get(H);if(nt){let tt=nt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(I),Object.keys(nt).length===0&&g.delete(H)}n.remove(I)}function O(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let H=I.source,nt=g.get(H);delete nt[b.__cacheKey],o.memory.textures--}function K(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&P(H),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let lt=0;lt<b.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=I.textures;for(let tt=0,lt=nt.length;tt<lt;tt++){let ft=n.get(nt[tt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(I)}let X=0;function Z(){X=0}function et(){return X}function ot(I){X=I}function It(){let I=X;return I>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function q(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ht(I,b){let H=n.get(I);if(I.isVideoTexture&&we(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let nt=I.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(H,I,b);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function xt(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){_e(H,I,b);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Ct(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){_e(H,I,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function z(I,b){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ln(H,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let rt={[zi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},At={[xe]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[ou]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},ut={[hu]:i.NEVER,[mc]:i.ALWAYS,[uu]:i.LESS,[fc]:i.LEQUAL,[du]:i.EQUAL,[pc]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function Nt(I,b){let H=b.magFilter,nt=b.minFilter;if(b.type===on&&b.format!==Vn&&b.format!==Xn&&t.has("OES_texture_float_linear")===!1&&((H!==xe||nt!==xe&&nt!==Qo)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=xe,nt=nt!==xe&&nt!==Me&&b.mipmaps.length>0?Qo:xe),i.texParameteri(I,i.TEXTURE_WRAP_S,rt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,rt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,rt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,At[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,At[nt]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xe||b.minFilter!==oc&&b.minFilter!==Rn||b.type===on&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qt(I,b){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D),R(b));let nt=b.source,tt=g.get(nt);tt===void 0&&(tt={},g.set(nt,tt));let lt=q(b);if(lt!==I.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[lt].usedTimes++;let ft=tt[I.__cacheKey];ft!==void 0&&(tt[I.__cacheKey].usedTimes--,ft.usedTimes===0&&O(b)),I.__cacheKey=lt,I.__webglTexture=tt[lt].texture}return H}function kt(I,b,H){return Math.floor(Math.floor(I/H)/b)}function Ae(I,b,H,nt){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,nt,b.data);else{lt.sort((St,L)=>St.start-L.start);let ft=0;for(let St=1;St<lt.length;St++){let L=lt[ft],$=lt[St],it=L.start+L.count,at=kt($.start,b.width,4),gt=kt(L.start,b.width,4);$.start<=it+1&&at===gt&&kt($.start+$.count-1,b.width,4)===at?L.count=Math.max(L.count,$.start+$.count-L.start):(++ft,lt[ft]=$)}lt.length=ft+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let St=0,L=lt.length;St<L;St++){let $=lt[St],it=Math.floor($.start/4),at=Math.ceil($.count/4),gt=it%b.width,_t=Math.floor(it/b.width),Ft=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,Ft,st,H,nt,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function _e(I,b,H){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=qt(I,b),lt=b.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+H);let ft=n.get(lt);if(lt.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=Jt.getPrimaries(Jt.workingColorSpace),Wt=b.colorSpace===Dn?null:Jt.getPrimaries(b.colorSpace),Tt=b.colorSpace===Dn||st===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=Dt(b,Q);let ct=r.convert(b.format,b.colorSpace),St=r.convert(b.type),L=M(b.internalFormat,ct,St,b.normalized,b.colorSpace,b.isVideoTexture);Nt(nt,b);let $,it=b.mipmaps,at=b.isVideoTexture!==!0,gt=ft.__version===void 0||tt===!0,_t=lt.dataReady,Ft=S(b,Q);if(b.isDepthTexture)L=x(b.format===Xn,b.type),gt&&(at?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ct,St,null));else if(b.isDataTexture)if(it.length>0){at&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,L,it[0].width,it[0].height);for(let st=0,Wt=it.length;st<Wt;st++)$=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,St,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ct,St,$.data);b.generateMipmaps=!1}else at?(gt&&e.texStorage2D(i.TEXTURE_2D,Ft,L,Q.width,Q.height),_t&&Ae(b,Q,ct,St)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ct,St,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,L,it[0].width,it[0].height,Q.depth);for(let st=0,Wt=it.length;st<Wt;st++)if($=it[st],b.format!==He)if(ct!==null)if(at){if(_t)if(b.layerUpdates.size>0){let Tt=Sc($.width,$.height,b.format,b.type);for(let vt of b.layerUpdates){let Xt=$.data.subarray(vt*Tt/$.data.BYTES_PER_ELEMENT,(vt+1)*Tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,vt,$.width,$.height,1,ct,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Q.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Q.depth,0,$.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Q.depth,ct,St,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Q.depth,0,ct,St,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,L,it[0].width,it[0].height);for(let st=0,Wt=it.length;st<Wt;st++)$=it[st],b.format!==He?ct!==null?at?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,$.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,St,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ct,St,$.data)}else if(b.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,L,Q.width,Q.height,Q.depth),_t)if(b.layerUpdates.size>0){let st=Sc(Q.width,Q.height,b.format,b.type);for(let Wt of b.layerUpdates){let Tt=Q.data.subarray(Wt*st/Q.data.BYTES_PER_ELEMENT,(Wt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Q.width,Q.height,1,ct,St,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,St,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ct,St,Q.data);else if(b.isData3DTexture)at?(gt&&e.texStorage3D(i.TEXTURE_3D,Ft,L,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,St,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ct,St,Q.data);else if(b.isFramebufferTexture){if(gt)if(at)e.texStorage2D(i.TEXTURE_2D,Ft,L,Q.width,Q.height);else{let st=Q.width,Wt=Q.height;for(let Tt=0;Tt<Ft;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,L,st,Wt,0,ct,St,null),st>>=1,Wt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),u.add(b),st.onpaint=Xt=>{let be=Xt.changedElements;for(let yn of u)be.includes(yn.image)&&(yn.needsUpdate=!0)},st.requestPaint();return}let Wt;try{Wt=st.getElementImageDefaultSize(Q)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;st.requestPaint();return}let Tt=Math.ceil(Wt.width),vt=Math.ceil(Wt.height);if(Tt===0||vt===0)return;(gt||I.__width!==Tt||I.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Tt,I.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Tt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&gt){let st=zt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ft,L,st.width,st.height)}for(let st=0,Wt=it.length;st<Wt;st++)$=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,St,$):e.texImage2D(i.TEXTURE_2D,st,L,ct,St,$);b.generateMipmaps=!1}else if(at){if(gt){let st=zt(Q);e.texStorage2D(i.TEXTURE_2D,Ft,L,st.width,st.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,St,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,ct,St,Q);E(b)&&b.mipmapsAutoUpdate===!0&&y(nt),ft.__version=lt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ln(I,b,H){if(b.image.length!==6)return;let nt=qt(I,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let lt=n.get(tt);if(tt.version!==lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let ft=Jt.getPrimaries(Jt.workingColorSpace),j=b.colorSpace===Dn?null:Jt.getPrimaries(b.colorSpace),Q=b.colorSpace===Dn||ft===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,L=[];for(let vt=0;vt<6;vt++)!ct&&!St?L[vt]=v(b.image[vt],!0,s.maxCubemapSize):L[vt]=St?b.image[vt].image:b.image[vt],L[vt]=Dt(b,L[vt]);let $=L[0],it=r.convert(b.format,b.colorSpace),at=r.convert(b.type),gt=M(b.internalFormat,it,at,b.normalized,b.colorSpace),_t=b.isVideoTexture!==!0,Ft=lt.__version===void 0||nt===!0,st=tt.dataReady,Wt=S(b,$);Nt(i.TEXTURE_CUBE_MAP,b);let Tt;if(b.isDepthTexture){if(gt=x(b.format===Xn,b.type),Ft)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,$.width,$.height,0,it,at,null)}else if(ct){_t&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,$.width,$.height);for(let vt=0;vt<6;vt++){Tt=L[vt].mipmaps;for(let Xt=0;Xt<Tt.length;Xt++){let be=Tt[Xt];b.format!==He?it!==null?_t?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,be.width,be.height,it,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,gt,be.width,be.height,0,be.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,be.width,be.height,it,at,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,gt,be.width,be.height,0,it,at,be.data)}}}else{if(Tt=b.mipmaps,_t&&Ft){Tt.length>0&&Wt++;let vt=zt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(St){_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,L[vt].width,L[vt].height,it,at,L[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,L[vt].width,L[vt].height,0,it,at,L[vt].data);for(let Xt=0;Xt<Tt.length;Xt++){let yn=Tt[Xt].image[vt].image;_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,yn.width,yn.height,it,at,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,gt,yn.width,yn.height,0,it,at,yn.data)}}else{_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,at,L[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,it,at,L[vt]);for(let Xt=0;Xt<Tt.length;Xt++){let be=Tt[Xt];_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,it,at,be.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,gt,it,at,be.image[vt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function de(I,b,H,nt,tt,lt){let ft=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=M(H.internalFormat,ft,j,H.normalized,H.colorSpace),ct=n.get(b),St=n.get(H);if(St.__renderTarget=b,!ct.__hasExternalTextures){let L=Math.max(1,b.width>>lt),$=Math.max(1,b.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,Q,L,$,b.depth,0,ft,j,null):e.texImage2D(tt,lt,Q,L,$,0,ft,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,St.__webglTexture,0,pe(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,St.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(I,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let nt=b.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,lt=x(b.stencilBuffer,tt),ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(b),lt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(b),lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,I)}else{let nt=b.textures;for(let tt=0;tt<nt.length;tt++){let lt=nt[tt],ft=r.convert(lt.format,lt.colorSpace),j=r.convert(lt.type),Q=M(lt.internalFormat,ft,j,lt.normalized,lt.colorSpace);dt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(b),Q,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(I,b,H){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let lt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||lt.width!==b.width||lt.height!==b.height)&&(lt.width=b.width,lt.height=b.height,b.depthTexture.needsUpdate=!0),nt?z(b.depthTexture,0):ht(b.depthTexture,0);let ft=tt.__webglTexture,j=pe(b),Q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ct=b.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Vn)dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,ft,0);else if(b.depthTexture.format===Xn)dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(I){let b=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=nt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let nt=0;nt<6;nt++)De(b.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?De(b.__webglFramebuffer[0],I,0):De(b.__webglFramebuffer,I,0);else if(H){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),vn(b.__webglDepthbuffer[nt],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),vn(b.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(I,b,H){let nt=n.get(I);b!==void 0&&de(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Qe(I)}function hn(I){let b=I.texture,H=n.get(I),nt=n.get(b);I.addEventListener("dispose",F),R(I);let tt=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,o.memory.textures++),lt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ft)for(let j=0,Q=tt.length;j<Q;j++){let ct=n.get(tt[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&dt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ct=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),L=M(Q.internalFormat,ct,St,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),$=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)de(H.__webglFramebuffer[j][Q],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else de(H.__webglFramebuffer[j],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let j=0,Q=tt.length;j<Q;j++){let ct=tt[j],St=n.get(ct),L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),Nt(L,ct),de(H.__webglFramebuffer,I,ct,i.COLOR_ATTACHMENT0+j,L,0),E(ct)&&y(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),Nt(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)de(H.__webglFramebuffer[Q],I,b,i.COLOR_ATTACHMENT0,j,Q);else de(H.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,j,0);E(b)?y(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Qe(I)}function B(I){let b=I.textures;for(let H=0,nt=b.length;H<nt;H++){let tt=b[H];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let lt=w(I),ft=n.get(tt).__webglTexture;e.bindTexture(lt,ft),y(lt),e.unbindTexture()}}}let un=[];function fe(I){if(I.samples>0){if(dt(I)===!1){let b=I.textures,H=I.width,nt=I.height,tt=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(I),j=b.length>1;if(j)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let St=n.get(b[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,H,nt,0,0,H,nt,tt,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&un.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let St=n.get(b[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Dt(I,b){let H=I.colorSpace,nt=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ks&&H!==Dn&&(Jt.getTransfer(H)===re?(nt!==He||tt!==Pe)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",H)),b}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=Z,this.getTextureUnits=et,this.setTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=xt,this.setTexture3D=Ct,this.setTextureCube=z,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=dt,this.dispose=G}function Nx(i,t){function e(n,s=Dn){let r,o=Jt.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===lc)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===dc)return i.RGB;if(n===He)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===Rs)return i.RED;if(n===ia)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===sa)return i.RG_INTEGER;if(n===ra)return i.RGBA_INTEGER;if(n===br||n===Er||n===Ar||n===wr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===Tr||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ha||n===ua)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fa)return r.COMPRESSED_R11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ea||n===Aa||n===wa||n===Ta||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Pa||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fa||n===La||n===Cr||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Ux,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,g=null,p=null,_=typeof XRWebGLBinding<"u",d=new Oc,m={},v=e.getContextAttributes(),E=null,y=null,w=[],M=[],x=new Gt,S=null,R=null,T=new Ze;T.viewport=new le;let D=new Ze;D.viewport=new le;let F=[T,D],P=new $o,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ht=w[q];return ht===void 0&&(ht=new vs,w[q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(q){let ht=w[q];return ht===void 0&&(ht=new vs,w[q]=ht),ht.getGripSpace()},this.getHand=function(q){let ht=w[q];return ht===void 0&&(ht=new vs,w[q]=ht),ht.getHandSpace()};function k(q){let ht=M.indexOf(q.inputSource);if(ht===-1)return;let xt=w[ht];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let q=0;q<w.length;q++){let ht=M[q];ht!==null&&(M[q]=null,w[q].disconnect(ht))}U=null,G=null,d.reset();for(let q in m)delete m[q];if(t.setRenderTarget(E),g=null,f=null,u=null,s=null,y=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ct=null,z=null;v.depth&&(z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Xn:Vn,Ct=v.stencil?Xi:In);let rt={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new nn(f.textureWidth,f.textureHeight,{format:He,type:Pe,depthTexture:new ii(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new nn(g.framebufferWidth,g.framebufferHeight,{format:He,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(q){for(let ht=0;ht<q.removed.length;ht++){let xt=q.removed[ht],Ct=M.indexOf(xt);Ct>=0&&(M[Ct]=null,w[Ct].disconnect(xt))}for(let ht=0;ht<q.added.length;ht++){let xt=q.added[ht],Ct=M.indexOf(xt);if(Ct===-1){for(let rt=0;rt<w.length;rt++)if(rt>=M.length){M.push(xt),Ct=rt;break}else if(M[rt]===null){M[rt]=xt,Ct=rt;break}if(Ct===-1)break}let z=w[Ct];z&&z.connect(xt)}}function X(q,ht){ht===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ht.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ht=q.near,xt=q.far;d.texture!==null&&(d.depthNear>0&&(ht=d.depthNear),d.depthFar>0&&(xt=d.depthFar)),P.near=D.near=T.near=ht,P.far=D.far=T.far=xt,(U!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,G=P.far),P.layers.mask=q.layers.mask|6,T.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Ct=q.parent,z=P.cameras;X(P,Ct);for(let rt=0;rt<z.length;rt++)X(z[rt],Ct);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,P,Ct)};function Z(q,ht,xt){xt===null?q.matrix.copy(ht.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ht.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ht.projectionMatrix),q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Po*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let et=null;function ot(q,ht){if(h=ht.getViewerPose(c||o),p=ht,h!==null){let xt=h.views;g!==null&&(t.setRenderTargetFramebuffer(y,g.framebuffer),t.setRenderTarget(y));let Ct=!1;xt.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let ut=0;ut<xt.length;ut++){let Nt=xt[ut],qt=null;if(g!==null)qt=g.getViewport(Nt);else{let Ae=u.getViewSubImage(f,Nt);qt=Ae.viewport,ut===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(y))}let kt=F[ut];kt===void 0&&(kt=new Ze,kt.layers.enable(ut),kt.viewport=new le,F[ut]=kt),kt.matrix.fromArray(Nt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Nt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(qt.x,qt.y,qt.width,qt.height),ut===0&&(P.matrix.copy(kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(kt)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ut=u.getDepthInformation(xt[0]);ut&&ut.isValid&&ut.texture&&d.init(ut,s.renderState)}if(z&&z.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<xt.length;ut++){let Nt=xt[ut].camera;if(Nt){let qt=m[Nt];qt||(qt=new rr,m[Nt]=qt);let kt=u.getCameraImage(Nt);qt.sourceTexture=kt}}}}for(let xt=0;xt<w.length;xt++){let Ct=M[xt],z=w[xt];Ct!==null&&z!==void 0&&z.update(Ct,ht,c||o)}et&&et(q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let It=new Ku;It.setAnimationLoop(ot),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Bx=new ne,rd=new Bt;rd.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,vc(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&g(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),p(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,v,E):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ne&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ne&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,y=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(rd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,E){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=E*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function g(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ne&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,t,e,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",d));let w=E.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)h(S[R],M,R,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,w){if(f(v,E,y,w)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let T=x[R],D=_(T,!0);u(T,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function f(v,E,y,w){let M=v.value,x=E+"_"+y;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let S=w[x],R=!1;for(let T=0;T<M.length;T++)g(M[T],S,T)===!0&&(R=!0);return R}return g(M,w,x)}function g(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let E=v.uniforms,y=0,w=16;for(let x=0,S=E.length;x<S;x++){let R=Array.isArray(E[x])?E[x]:[E[x]];for(let T=0,D=R.length;T<D;T++){let F=R[T],P=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(E[x])||Array.isArray(F.value),G=y;for(let O=0,K=P.length;O<K;O++){let X=P[O],Z=_(X,U),et=y%w,ot=et%Z.boundary,It=et+ot;y+=ot,It!==0&&w-It<Z.storage&&(y+=w-It),O===0&&(G=y),y+=Z.storage}let k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((y-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function _(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(v){let E=v.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function kx(){return Yn===null&&(Yn=new Cn(Vx,16,16,wi,Pn),Yn.name="DFG_LUT",Yn.minFilter=Me,Yn.magFilter=Me,Yn.wrapS=zn,Yn.wrapT=zn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var ka=class{constructor(t={}){let{canvas:e=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Pe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=g,d=new Set([ra,sa,ia]),m=new Set([Pe,In,Cs,Xi,ea,na]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,F=null,P=null,U=null,G=null;this._outputColorSpace=Fe;let k=0,O=0,K=null,X=-1,Z=null,et=new le,ot=new le,It=null,q=new Pt(0),ht=0,xt=e.width,Ct=e.height,z=1,rt=null,At=null,ut=new le(0,0,xt,Ct),Nt=new le(0,0,xt,Ct),qt=!1,kt=new xi,Ae=new Uo,_e=!1,ln=!1,de=new ne,vn=new V,De=new le,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return K===null?z:1}let B=n;function un(A,N){return e.getContext(A,N)}let fe,pe,dt,we,Dt,zt,I,b,H,nt,tt,lt,ft,j,Q,ct,St,L,$,it,at,gt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let N="webgl2";if(B=un(N,A),B===null)throw un(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Lt("WebGLRenderer: "+A.message),A}function Ft(){fe=new Q0(B),fe.init(),at=new Nx(B,fe),pe=new k0(B,fe,t,at),dt=new Fx(B,fe),pe.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),G=B.createFramebuffer(),we=new ng(B),Dt=new vx,zt=new Lx(B,fe,dt,Dt,pe,at,we),I=new j0(T),b=new ep(B),gt=new G0(B,b),H=new tg(B,b,we,gt),nt=new sg(B,H,b,gt,we),L=new ig(B,pe,zt),Q=new H0(Dt),tt=new _x(T,I,fe,pe,gt,Q),lt=new zx(T,Dt),ft=new Mx,j=new Tx(fe),St=new z0(T,I,dt,nt,p,l),ct=new Dx(T,nt,pe),_t=new Gx(B,we,pe,dt),$=new V0(B,fe,we),it=new eg(B,fe,we),we.programs=tt.programs,T.capabilities=pe,T.extensions=fe,T.properties=Dt,T.renderLists=ft,T.shadowMap=ct,T.state=dt,T.info=we}_!==Pe&&(R=new og(_,e.width,e.height,a,s,r));let st=new Bc(T,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A===void 0||A===z||(z=A,this.setSize(xt,Ct,!1))},this.getSize=function(A){return A.set(xt,Ct)},this.setSize=function(A,N,J=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,Ct=N,e.width=Math.floor(A*z),e.height=Math.floor(N*z),J===!0&&(e.style.width=A+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(xt*z,Ct*z).floor()},this.setDrawingBufferSize=function(A,N,J){xt=A,Ct=N,z=J,e.width=Math.floor(A*J),e.height=Math.floor(N*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(_===Pe){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(et)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,N,J,W){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,N,J,W),dt.viewport(et.copy(ut).multiplyScalar(hn()).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,N,J,W){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,N,J,W),dt.scissor(ot.copy(Nt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(A){dt.setScissorTest(qt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){At=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,J=!0){let W=0;if(A){let Y=!1;if(K!==null){let pt=K.texture.format;Y=d.has(pt)}if(Y){let pt=K.texture.type,bt=m.has(pt),mt=St.getClearColor(),Mt=St.getClearAlpha(),Rt=mt.r,Ut=mt.g,Zt=mt.b;bt?(v[0]=Rt,v[1]=Ut,v[2]=Zt,v[3]=Mt,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Rt,E[1]=Ut,E[2]=Zt,E[3]=Mt,B.clearBufferiv(B.COLOR,0,E))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),St.dispose(),ft.dispose(),j.dispose(),zt.dispose(),Dt.dispose(),I.dispose(),nt.dispose(),H.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",jc),st.removeEventListener("sessionend",Qc),Pi.stop()};function Wt(A){A.preventDefault(),xc("WebGLRenderer: Context Lost."),D=!0}function Tt(){xc("WebGLRenderer: Context Restored."),D=!1;let A=we.autoReset,N=ct.enabled,J=ct.autoUpdate,W=ct.needsUpdate,Y=ct.type;Ft(),we.autoReset=A,ct.enabled=N,ct.autoUpdate=J,ct.needsUpdate=W,ct.type=Y}function vt(A){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xt(A){let N=A.target;N.removeEventListener("dispose",Xt),be(N)}function be(A){yn(A),Dt.remove(A)}function yn(A){let N=Dt.get(A).programs;N!==void 0&&(N.forEach(function(J){tt.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,J,W,Y,pt){N===null&&(N=Qe);let bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=Zd(A,N,J,W,Y);dt.setMaterial(W,bt);let Mt=J.index,Rt=1;if(W.wireframe===!0){if(Mt=H.getWireframeAttribute(J),Mt===void 0)return;Rt=2}let Ut=J.drawRange,Zt=J.attributes.position,wt=Ut.start*Rt,Yt=(Ut.start+Ut.count)*Rt;pt!==null&&(wt=Math.max(wt,pt.start*Rt),Yt=Math.min(Yt,(pt.start+pt.count)*Rt)),Mt!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,Mt.count)):Zt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Zt.count));let ve=Yt-wt;if(ve<0||ve===1/0)return;gt.setup(Y,W,mt,J,Mt);let ae,oe=$;if(Mt!==null&&(ae=b.get(Mt),oe=it,oe.setIndex(ae)),Y.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*hn()),oe.setMode(B.LINES)):oe.setMode(B.TRIANGLES);else if(Y.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),dt.setLineWidth(Be*hn()),Y.isLineSegments?oe.setMode(B.LINES):Y.isLineLoop?oe.setMode(B.LINE_LOOP):oe.setMode(B.LINE_STRIP)}else Y.isPoints?oe.setMode(B.POINTS):Y.isSprite&&oe.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))oe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Be=Y._multiDrawStarts,Et=Y._multiDrawCounts,Ye=Y._multiDrawCount,ee=Mt?b.get(Mt).bytesPerElement:1,Di=Dt.get(W).currentProgram.getUniforms();for(let ze=0;ze<Ye;ze++)Di.setValue(B,"_gl_DrawID",ze),oe.render(Be[ze]/ee,Et[ze])}else if(Y.isInstancedMesh)oe.renderInstances(wt,ve,Y.count);else if(J.isInstancedBufferGeometry){let Be=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,Be);oe.renderInstances(wt,ve,Et)}else oe.render(wt,ve)};function qc(A,N,J,W){F!==null&&A.isNodeMaterial&&F.setObject(W,A),_e===!0&&Q.setState(A,J,!1),A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=Ne,A.needsUpdate=!0,Gs(A,N,W),A.side=bi,A.needsUpdate=!0,Gs(A,N,W),A.side=Ke):Gs(A,N,W)}this.compile=function(A,N,J=null){J===null&&(J=A),F!==null&&F.renderStart(A,N,J),M=j.get(J),M.init(N),S.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),ln=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,ln),_e===!0&&Q.setGlobalState(this.clippingPlanes,N),F!==null&&ct.render(M.state.shadowsArray,J,N);let W=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){let mt=pt[bt];qc(mt,J,N,Y),W.add(mt)}else qc(pt,J,N,Y),W.add(pt)}),M=S.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(A,N,J=null){let W=this.compile(A,N,J);return new Promise(Y=>{function pt(){if(W.forEach(function(bt){let Mt=Dt.get(bt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(bt)}),W.size===0){Y(A);return}setTimeout(pt,10)}fe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let hl=null;function Xd(A){hl&&hl(A)}function jc(){Pi.stop()}function Qc(){Pi.start()}let Pi=new Ku;Pi.setAnimationLoop(Xd),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){hl=A,st.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},st.addEventListener("sessionstart",jc),st.addEventListener("sessionend",Qc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(A,N);let J=st.enabled===!0&&st.isPresenting===!0,W=R!==null&&(K===null||J)&&R.begin(T,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,N,K),M=j.get(A,S.length),M.init(N),M.state.textureUnits=zt.getTextureUnits(),S.push(M),de.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ae.setFromArrayCamera(N):kt.setFromProjectionMatrix(de,fn,N.reversedDepth),ln=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,ln),w=ft.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let bt=T.xr.getDepthSensingMesh();bt!==null&&ul(bt,N,-1/0,T.sortObjects)}ul(A,N,0,T.sortObjects),w.finish(),F!==null&&F.updateLights(M.state.lightsArray),T.sortObjects===!0&&w.sort(rt,At),cn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,cn&&St.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Q.beginShadows();let Y=M.state.shadowsArray;if(ct.render(Y,A,N),_e===!0&&Q.endShadows(),(W&&R.hasRenderPass())===!1){let bt=w.opaque,mt=w.transmissive;if(M.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(mt.length>0)for(let Rt=0,Ut=Mt.length;Rt<Ut;Rt++){let Zt=Mt[Rt];eh(bt,mt,A,Zt)}cn&&St.render(A);for(let Rt=0,Ut=Mt.length;Rt<Ut;Rt++){let Zt=Mt[Rt];th(w,A,Zt,Zt.viewport)}}else mt.length>0&&eh(bt,mt,A,N),cn&&St.render(A),th(w,A,N)}K!==null&&O===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),W&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,N),gt.resetDefaultState(),X=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],zt.setTextureUnits(M.state.textureUnits),_e===!0&&Q.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function ul(A,N,J,W){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let bt=N.isArrayCamera?Ae:kt;if(!A.frustumCulled||A.intersectsFrustum(bt)){W&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let mt=nt.update(A),Mt=A.material;Mt.visible&&w.push(A,mt,Mt,J,De.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let bt=N.isArrayCamera?Ae:kt;if(!A.frustumCulled||A.intersectsFrustum(bt)){let mt=nt.update(A),Mt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),De.copy(mt.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Mt)){let Rt=mt.groups;for(let Ut=0,Zt=Rt.length;Ut<Zt;Ut++){let wt=Rt[Ut],Yt=Mt[wt.materialIndex];Yt&&Yt.visible&&w.push(A,mt,Yt,J,De.z,wt,N)}}else Mt.visible&&w.push(A,mt,Mt,J,De.z,null,N)}}}let pt=A.children;for(let bt=0,mt=pt.length;bt<mt;bt++)ul(pt[bt],N,J,W)}function th(A,N,J,W){let{opaque:Y,transmissive:pt,transparent:bt}=A;M.setupLightsView(J),_e===!0&&Q.setGlobalState(T.clippingPlanes,J),W&&dt.viewport(et.copy(W)),Y.length>0&&kr(Y,N,J),pt.length>0&&kr(pt,N,J),bt.length>0&&kr(bt,N,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function eh(A,N,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let wt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:wt?Pn:Pe,minFilter:Rn,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let pt=M.state.transmissionRenderTarget[W.id],bt=W.viewport||et;pt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);let mt=T.getRenderTarget(),Mt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(q),ht=T.getClearAlpha(),ht<1&&T.setClearColor(16777215,.5),T.clear(),cn&&St.render(J);let Ut=T.toneMapping;T.toneMapping=Wn;let Zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),_e===!0&&Q.setGlobalState(T.clippingPlanes,W),kr(A,J,W),zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,ve=N.length;Yt<ve;Yt++){let ae=N[Yt],{object:oe,geometry:Be,material:Et,group:Ye}=ae;if(Et.side===Ke&&oe.layers.test(W.layers)){let ee=Et.side;Et.side=Ne,Et.needsUpdate=!0,nh(oe,J,W,Be,Et,Ye),Et.side=ee,Et.needsUpdate=!0,wt=!0}}wt===!0&&(zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt))}T.setRenderTarget(mt,Mt,Rt),T.setClearColor(q,ht),Zt!==void 0&&(W.viewport=Zt),T.toneMapping=Ut}function kr(A,N,J){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,pt=A.length;Y<pt;Y++){let bt=A[Y],{object:mt,geometry:Mt,group:Rt}=bt,Ut=bt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),mt.layers.test(J.layers)&&nh(mt,N,J,Mt,Ut,Rt)}}function nh(A,N,J,W,Y,pt){F!==null&&Y.isNodeMaterial&&F.setObject(A,Y),A.onBeforeRender(T,N,J,W,Y,pt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,N,J,W,A,pt),Y.transparent===!0&&Y.side===Ke&&Y.forceSinglePass===!1?(Y.side=Ne,Y.needsUpdate=!0,T.renderBufferDirect(J,N,W,Y,A,pt),Y.side=bi,Y.needsUpdate=!0,T.renderBufferDirect(J,N,W,Y,A,pt),Y.side=Ke):T.renderBufferDirect(J,N,W,Y,A,pt),A.onAfterRender(T,N,J,W,Y,pt)}function ih(A){let N=0;for(let J of A)J.texture!==null&&N++;return N}function Gs(A,N,J){N.isScene!==!0&&(N=Qe);let W=Dt.get(A),Y=M.state.lights,pt=M.state.shadowsArray,bt=Y.state.version,mt=tt.getParameters(A,Y.state,pt,N,J,M.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(mt),Rt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",Xt),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let Zt=Rt.get(Mt);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===bt)return rh(A,mt),Zt}else mt.uniforms=tt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,J,mt),A.onBeforeCompile(mt,T),Zt=tt.acquireProgram(mt,Mt),Rt.set(Mt,Zt),W.uniforms=mt.uniforms;let wt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=Q.uniform),rh(A,mt),W.needsLights=Kd(A),W.lightsStateVersion=bt,W.needsLights&&(wt.ambientLightColor.value=Y.state.ambient,wt.sunLights.value=Y.state.sun,wt.sunLightShadows.value=Y.state.sunShadow,wt.directionalLights.value=Y.state.directional,wt.directionalLightShadows.value=Y.state.directionalShadow,wt.spotLights.value=Y.state.spot,wt.spotLightShadows.value=Y.state.spotShadow,wt.rectAreaLights.value=Y.state.rectArea,wt.ltc_1.value=Y.state.rectAreaLTC1,wt.ltc_2.value=Y.state.rectAreaLTC2,wt.pointLights.value=Y.state.point,wt.pointLightShadows.value=Y.state.pointShadow,wt.hemisphereLights.value=Y.state.hemi,wt.sunShadowMatrix.value=Y.state.sunShadowMatrix,wt.sunShadowCascade.value=Y.state.sunShadowCascade,wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,wt.spotLightMatrix.value=Y.state.spotLightMatrix,wt.spotLightMap.value=Y.state.spotLightMap,wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=ih(M.state.lightProbeGridArray),W.currentProgram=Zt,W.uniformsList=null,Zt}function Yd(A,N,J,W,Y){let pt=Dt.get(A),bt=pt.currentProgram.id+","+W+","+Y,mt=pt.programVariants.get(bt);return mt===void 0?(mt=Gs(A,N,J),pt.programVariants.set(bt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=Y),mt}function sh(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Is.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function rh(A,N){let J=Dt.get(A);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Zd(A,N,J,W,Y){N.isScene!==!0&&(N=Qe),zt.resetTextureUnits();let pt=N.fog,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,mt=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Jt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=I.get(W.envMap||bt,Mt),Ut=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!J.morphAttributes.position,Yt=!!J.morphAttributes.normal,ve=!!J.morphAttributes.color,ae=Wn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ae=T.toneMapping);let oe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Be=oe!==void 0?oe.length:0,Et=Dt.get(W),Ye=M.state.lights;if(_e===!0&&(ln===!0||A!==Z)){let ce=A===Z&&W.id===X;Q.setState(W,A,ce)}let ee=!1,Di=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ye.state.version||Y.isBatchedMesh&&Et.batching===!1||!Y.isBatchedMesh&&Et.batching===!0||Y.isBatchedMesh&&Et.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Et.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Et.instancing===!1||!Y.isInstancedMesh&&Et.instancing===!0||Y.isSkinnedMesh&&Et.skinning===!1||!Y.isSkinnedMesh&&Et.skinning===!0||Y.isInstancedMesh&&Et.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Et.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Et.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Et.instancingMorph===!1&&Y.morphTexture!==null||Et.envMap!==Rt||W.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Ut||Et.vertexTangents!==Zt||Et.morphTargets!==wt||Et.morphNormals!==Yt||Et.morphColors!==ve||Et.morphTargetsCount!==Be||Et.numLightProbeGrids!==ih(M.state.lightProbeGridArray)?ee=!0:(Et.outputColorSpace!==mt||Et.toneMapping!==ae)&&(Di=!0):(ee=!0,Et.__version=W.version);let ze=Et.currentProgram;(ee===!0||Di===!0)&&(ze=Di===!0?Yd(W,N,Y,mt,ae):Gs(W,N,Y),F&&W.isNodeMaterial&&F.onUpdateProgram(W,ze,Et));let Hr=!1,hi=!1,Fi=!1,jt=ze.getUniforms(),Ie=Et.uniforms;if(dt.useProgram(ze.program)&&(Hr=!0,hi=!0,Fi=!0),W.id!==X&&(X=W.id,hi=!0),Hr||Z!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),jt.setValue(B,"projectionMatrix",A.projectionMatrix),jt.setValue(B,"viewMatrix",A.matrixWorldInverse);let Te=jt.map.cameraPosition;Te!==void 0&&Te.setValue(B,vn.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&jt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&jt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,hi=!0,Fi=!0)}if(Et.needsLights&&(Ye.state.sunShadowMap.length>0&&jt.setValue(B,"sunShadowMap",Ye.state.sunShadowMap,zt),Ye.state.directionalShadowMap.length>0&&jt.setValue(B,"directionalShadowMap",Ye.state.directionalShadowMap,zt),Ye.state.spotShadowMap.length>0&&jt.setValue(B,"spotShadowMap",Ye.state.spotShadowMap,zt),Ye.state.pointShadowMap.length>0&&jt.setValue(B,"pointShadowMap",Ye.state.pointShadowMap,zt)),Y.isSkinnedMesh){jt.setOptional(B,Y,"bindMatrix"),jt.setOptional(B,Y,"bindMatrixInverse");let ce=Y.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),jt.setValue(B,"boneTexture",ce.boneTexture,zt))}Y.isBatchedMesh&&(jt.setOptional(B,Y,"batchingTexture"),jt.setValue(B,"batchingTexture",Y._matricesTexture,zt),jt.setOptional(B,Y,"batchingIdTexture"),jt.setValue(B,"batchingIdTexture",Y._indirectTexture,zt),jt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&jt.setValue(B,"batchingColorTexture",Y._colorsTexture,zt));let Mn=J.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&L.update(Y,J,ze),(hi||Et.receiveShadow!==Y.receiveShadow)&&(Et.receiveShadow=Y.receiveShadow,jt.setValue(B,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Ie.envMapIntensity.value=N.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=kx()),hi){if(jt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Et.needsLights&&Jd(Ie,Fi),pt&&W.fog===!0&&lt.refreshFogUniforms(Ie,pt),lt.refreshMaterialUniforms(Ie,W,z,Ct,M.state.transmissionRenderTarget[A.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ce=y,Te=0;for(let Un of M.state.lightProbeGridArray)Un.texture!==null&&(ce.textures[Te]=Un.texture,ce.min[Te]=Un.boundingBox.min,ce.max[Te]=Un.boundingBox.max,ce.resolution[Te]=Un.resolution,ce.intensity[Te]=Un.intensity,Te++);for(let Un in ce)ce[Un].length=Te;Ie.probesSH.value=ce.textures,Ie.probesMin.value=ce.min,Ie.probesMax.value=ce.max,Ie.probesResolution.value=ce.resolution,Ie.probesIntensity.value=ce.intensity}Is.upload(B,sh(Et),Ie,zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Is.upload(B,sh(Et),Ie,zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&jt.setValue(B,"center",Y.center),jt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),jt.setValue(B,"normalMatrix",Y.normalMatrix),jt.setValue(B,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let ce=W.uniformsGroups;for(let Te=0,Un=ce.length;Te<Un;Te++){let ah=ce[Te];_t.update(ah,ze),_t.bind(ah,ze)}}return ze}function Jd(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Kd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,N,J){let W=Dt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(A.texture).__webglTexture=N,Dt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let J=Dt.get(A);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,J=0){K=A,k=N,O=J;let W=null,Y=!1,pt=!1;if(A){let mt=Dt.get(A);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(A.viewport),ot.copy(A.scissor),It=A.scissorTest,dt.viewport(et),dt.scissor(ot),dt.setScissorTest(It),X=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(A);else if(mt.__hasExternalTextures)zt.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ut=A.depthTexture;if(mt.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(A.width!==Ut.image.width||A.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let Rt=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?W=Rt[N][J]:W=Rt[N],Y=!0):A.samples>0&&zt.useMultisampledRTT(A)===!1?W=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[J]:W=Rt,et.copy(A.viewport),ot.copy(A.scissor),It=A.scissorTest}else et.copy(ut).multiplyScalar(z).round(),ot.copy(Nt).multiplyScalar(z).round(),It=qt;if(J!==0&&(W=P),dt.bindFramebuffer(B.FRAMEBUFFER,W)&&dt.drawBuffers(A,W),dt.viewport(et),dt.scissor(ot),dt.setScissorTest(It),Y){let mt=Dt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,J)}else if(pt){let mt=N;for(let Mt=0;Mt<A.textures.length;Mt++){let Rt=Dt.get(A.textures[Mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,J,mt)}}else if(A!==null&&J!==0){let mt=Dt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,J)}X=-1};function oh(A){let N=Dt.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=pe.textureFormatReadable(A.format),N.__typeReadable=pe.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,J,W,Y,pt,bt,mt=0){if(!(A&&A.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Rt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);try{let Ut=A.textures[mt],Zt=Ut.format,wt=Ut.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Yt=oh(Ut);if(Yt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-W&&J>=0&&J<=A.height-Y&&B.readPixels(N,J,W,Y,at.convert(Zt),at.convert(wt),pt)}finally{dt.bindFramebuffer(B.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,N,J,W,Y,pt,bt,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=A.width-W&&J>=0&&J<=A.height-Y){let Rt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);let Ut=A.textures[mt],Zt=Ut.format,wt=Ut.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Yt=oh(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),B.readPixels(N,J,W,Y,at.convert(Zt),at.convert(wt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(B.READ_FRAMEBUFFER,Rt);let ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _u(B,ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ve),B.deleteSync(ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(A.image.width*W),pt=Math.floor(A.image.height*W),bt=N!==null?N.x:0,mt=N!==null?N.y:0;zt.setTexture2D(A,0),dt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,bt,mt,Y,pt),dt.unbindTexture()},this.copyTextureToTexture=function(A,N,J=null,W=null,Y=0,pt=0){let bt,mt,Mt,Rt,Ut,Zt,wt,Yt,ve,ae=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(J!==null)bt=J.max.x-J.min.x,mt=J.max.y-J.min.y,Mt=J.isBox3?J.max.z-J.min.z:1,Rt=J.min.x,Ut=J.min.y,Zt=J.isBox3?J.min.z:0;else{let jt=Math.pow(2,-Y);bt=Math.floor(A.width*jt),mt=Math.floor(A.height*jt),A.isDataArrayTexture?Mt=ae.depth:A.isData3DTexture?Mt=Math.floor(ae.depth*jt):Mt=1,Rt=0,Ut=0,Zt=0}W!==null?(wt=W.x,Yt=W.y,ve=W.z):(wt=0,Yt=0,ve=0);let oe=at.convert(N.format),Be=at.convert(N.type),Et;N.isData3DTexture?(zt.setTexture3D(N,0),Et=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Et=B.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Et=B.TEXTURE_2D),dt.activeTexture(B.TEXTURE0),dt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),dt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),dt.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Ye=dt.getParameter(B.UNPACK_ROW_LENGTH),ee=dt.getParameter(B.UNPACK_IMAGE_HEIGHT),Di=dt.getParameter(B.UNPACK_SKIP_PIXELS),ze=dt.getParameter(B.UNPACK_SKIP_ROWS),Hr=dt.getParameter(B.UNPACK_SKIP_IMAGES);dt.pixelStorei(B.UNPACK_ROW_LENGTH,ae.width),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae.height),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),dt.pixelStorei(B.UNPACK_SKIP_ROWS,Ut),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Zt);let hi=A.isDataArrayTexture||A.isData3DTexture,Fi=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let jt=Dt.get(A),Ie=Dt.get(N),Mn=Dt.get(jt.__renderTarget),ce=Dt.get(Ie.__renderTarget);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<Mt;Te++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,Y,Zt+Te),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,pt,ve+Te)),B.blitFramebuffer(Rt,Ut,Rt+bt,Ut+mt,wt,Yt,wt+bt,Yt+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Dt.has(A)){let jt=Dt.get(A),Ie=Dt.get(N);dt.bindFramebuffer(B.READ_FRAMEBUFFER,U),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Mn=0;Mn<Mt;Mn++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.__webglTexture,Y,Zt+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jt.__webglTexture,Y),Fi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.__webglTexture,pt,ve+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,pt),Y!==0?B.blitFramebuffer(Rt,Ut,Rt+bt,Ut+mt,wt,Yt,wt+bt,Yt+mt,B.COLOR_BUFFER_BIT,B.NEAREST):Fi?B.copyTexSubImage3D(Et,pt,wt,Yt,ve+Mn,Rt,Ut,bt,mt):B.copyTexSubImage2D(Et,pt,wt,Yt,Rt,Ut,bt,mt);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fi?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Et,pt,wt,Yt,ve,bt,mt,Mt,oe,Be,ae.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,pt,wt,Yt,ve,ae.width,ae.height,Mt,oe,ae.data):B.texSubImage3D(Et,pt,wt,Yt,ve,bt,mt,Mt,oe,Be,ae):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,wt,Yt,bt,mt,oe,Be,ae.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,wt,Yt,ae.width,ae.height,oe,ae.data):B.texSubImage2D(B.TEXTURE_2D,pt,wt,Yt,bt,mt,oe,Be,ae);dt.pixelStorei(B.UNPACK_ROW_LENGTH,Ye),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Di),dt.pixelStorei(B.UNPACK_SKIP_ROWS,ze),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Hr),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),dt.unbindTexture()},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?zt.setTextureCube(A,0):A.isData3DTexture?zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?zt.setTexture2DArray(A,0):zt.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){k=0,O=0,K=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function ue(i){let t=i>>>0||1,e=()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.r=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var ie={uRing:{value:1e4},uGate:{value:new Gt},uGlow:{value:0},uAOa:{value:null},uAOb:{value:null},uAOr:{value:[0,0,1,1]},uNight:{value:0},uSunC:{value:new Pt(1,1,1)},uTime:{value:0},uR:{value:1e4},uS:{value:1},uDir:{value:new Gt(1,0)},uNoise:{value:null},uSplat:{value:null},uSplatR:{value:[0,0,1,1]}};function Hx(i=256){let t=ue(7),e=new Uint8Array(i*i),n=new Float32Array(i*i),s=1,r=0;for(let a=8;a<=128;a*=2){let l=new Float32Array(a*a).map(()=>t());for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*a,f=c/i*a,g=Math.floor(u),p=Math.floor(f),_=u-g,d=f-p;_=_*_*(3-2*_),d=d*d*(3-2*d);let m=l[p*a+g],v=l[p*a+(g+1)%a],E=l[(p+1)%a*a+g],y=l[(p+1)%a*a+(g+1)%a];n[c*i+h]+=s*(m+(v-m)*_+(E-m)*d+(m-v-E+y)*_*d)}r+=s,s*=.72}for(let a=0;a<e.length;a++)e[a]=Math.max(0,Math.min(255,(n[a]/r-.5)*2.2*127+127));let o=new Cn(e,i,i,Rs,Pe);return o.wrapS=o.wrapT=zi,o.magFilter=Me,o.minFilter=Rn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Wx(i=256){let t=i*2,e=new Float32Array(t*t),n=new Float32Array(t*t).fill(.86),s=ue(21);function r(p,_,d,m,v,E,y,w){let M=Math.cos(v),x=Math.sin(v),S=Math.ceil(E)+1;for(let R=Math.floor(m-S);R<=m+S;R++)for(let T=Math.floor(d-S);T<=d+S;T++){if(T<1||R<1||T>=i-1||R>=i-1)continue;let D=T-d,F=R-m,P=(D*M+F*x)/E,U=(-D*x+F*M)/y;if(Math.abs(P)>1)continue;let G=Math.sin((P+1)*Math.PI/2)**.8,k=G-Math.abs(U);if(k<=-.12)continue;let O=Math.min(1,(k+.12)/.24),K=(R+_)*t+T+p;(O>.5||e[K]<O)&&(n[K]=w*(.9+.16*(Math.abs(U)<.1?1:.35))),e[K]=Math.max(e[K],O)}}for(let p=0;p<3;p++){let _=p%2*i,d=(p>>1)*i,m=74;for(let v=0;v<m;v++){let E=v/m,y=i*.4*Math.sqrt(1-E*.98)*s.r(.75,1.02),w=v*2.39996+s.r(-.3,.3);r(_,d,i/2+Math.cos(w)*y,i/2+Math.sin(w)*y,w+s.r(-.9,.9),i*s.r(.075,.12),i*s.r(.032,.046),s.r(.72,1))}}for(let p=0;p<30;p++){let _=p/29,d=i*(.04+.92*_),m=i*.42*Math.sin(Math.PI*(.16+.8*_))**.7;for(let v of[-1,1])r(i,i,i/2+v*m*.52,d+i*.03,v>0?.42:Math.PI-.42,m*.56,i*.017,.82+.16*((p+(v>0))%2))}for(let p=4;p<i-4;p++)for(let _=i/2-2;_<=i/2+2;_++)e[(p+i)*t+_+i]=1,n[(p+i)*t+_+i]=.95;let o=[],a=e,l=n,c=t,h=.5,u=(p,_)=>{let d=0;for(let m=0;m<p.length;m++)p[m]*_>h&&d++;return d/p.length},f=u(e,1);for(;;){let p=1;if(c<t){let E=.5,y=6;for(let w=0;w<12;w++)p=(E+y)/2,u(a,p)>f?y=p:E=p}let _=new Uint8Array(c*c*4);for(let E=0;E<c*c;E++){let y=Math.round(255*l[E]);_[E*4]=_[E*4+1]=_[E*4+2]=y,_[E*4+3]=Math.min(255,Math.round(255*a[E]*p))}if(o.push({data:_,width:c,height:c}),c===1)break;let d=c>>1,m=new Float32Array(d*d),v=new Float32Array(d*d);for(let E=0;E<d;E++)for(let y=0;y<d;y++){let w=E*2*c+y*2,M=E*d+y;m[M]=(a[w]+a[w+1]+a[w+c]+a[w+c+1])/4,v[M]=(l[w]+l[w+1]+l[w+c]+l[w+c+1])/4}a=m,l=v,c=d}let g=new Cn(o[0].data,t,t,He,Pe);return g.mipmaps=o,g.generateMipmaps=!1,g.magFilter=Me,g.minFilter=Rn,g.anisotropy=4,g.needsUpdate=!0,g}function Xx(){let t=new Uint8Array(1024);for(let n=0;n<4;n++)for(let s=0;s<64;s++){let r=s/64,o=r<.1?168:r<.18?255:r<.22?232:244,a=(n*64+s)*4;t[a]=t[a+1]=t[a+2]=o,t[a+3]=255}let e=new Cn(t,64,4,He,Pe);return e.wrapS=e.wrapT=zi,e.magFilter=Me,e.minFilter=Rn,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=Fe,e.needsUpdate=!0,e}var Xa=null;function Gc(){return Xa||(Xa={noise:Hx(),leaf:Wx(),rib:Xx()},ie.uNoise.value=Xa.noise),Xa}var Vc=`
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uTime; uniform float uS;
varying vec3 vW; varying float vGrow;
#ifndef USE_INSTANCING
attribute vec3 aPv;
#endif
float growAt(vec2 p){
  float d = distance(p, uGate);
  if (uMode > .5) { float t = clamp((uRing - d) / (34. * uS), 0., 1.); float c = 1.9; float s = t - 1.; return t <= 0. ? 0. : 1. + (c + 1.) * s * s * s + c * s * s; }
  if (uMode < -.5) { float t = clamp((uRing - d + 16. * uS) / (16. * uS), 0., 1.); return 1. - t * t * (3. - 2. * t); }
  return 1.;
}
`,kc=`
vec3 transformed = position;
#ifdef USE_INSTANCING
  vGrow = growAt(instanceMatrix[3].xz);
  transformed *= max(vGrow, 0.);
  #ifdef SWAY
    float sw = sin(uTime * 1.3 + instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17) * .010 + sin(uTime * 2.9 + position.x * 1.7 + instanceMatrix[3].z) * .006;
    transformed.x += sw * position.y; transformed.z += sw * .6 * position.y;
  #endif
#else
  #ifdef GROUND
    vGrow = 1.;
  #else
    vGrow = growAt(aPv.xy);
    float gw = mix(.55, 1., min(vGrow, 1.));
    transformed = vec3(mix(aPv.x, position.x, gw), mix(aPv.z, position.y, vGrow), mix(aPv.y, position.z, gw));
    if (vGrow <= .002) transformed = vec3(aPv.x, -60., aPv.y);
  #endif
#endif
{ vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
  wq = instanceMatrix * wq;
#endif
  vW = (modelMatrix * wq).xyz; }
`,Yx=`
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uGlow; uniform float uNight; uniform float uTime; uniform float uR; uniform float uS; uniform vec2 uDir; uniform vec3 uSunC;
uniform sampler2D uAOa; uniform sampler2D uAOb; uniform vec4 uAOr; uniform sampler2D uNoise; uniform sampler2D uSplat; uniform vec4 uSplatR;
varying vec3 vW; varying float vGrow;
#ifdef GROUND
varying float vKind;
#endif
`;function Fn(i,t,e={}){e.clip&&(i.alphaToCoverage=!0),i.defines={...i.defines||{},...e.ground?{GROUND:1}:{},...e.sway?{SWAY:1}:{},...e.clip?{CLIPR:1}:{},...e.foliage?{FOLIAGE:1}:{},...e.water?{WATER:1}:{},...e.glass?{GLASS:1}:{}},i.onBeforeCompile=s=>{for(let r in ie)s.uniforms[r]=ie[r];s.uniforms.uMode=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Vc+(e.ground?"attribute float aKind; varying float vKind;":"")).replace("#include <begin_vertex>",kc+(e.ground?"vKind = aKind;":"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Yx).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float dG = distance(vW.xz, uGate);
        #ifdef CLIPR
          float cd = uR - length(vW.xz); if (cd < -.4) discard;
        #endif
        #ifdef GROUND
          if (uMode > .5 && dG > uRing) discard;
          if (uMode < -.5 && dG < uRing) discard;
        #endif`).replace("#include <color_fragment>",`#include <color_fragment>
        #ifdef GROUND
          float n1 = texture2D(uNoise, vW.xz * .021).r - .5, n2 = texture2D(uNoise, vW.zx * .13 + .37).r - .5, n3 = texture2D(uNoise, vW.xz * .61).r - .5;
          if (vKind < .5) { diffuseColor.rgb *= 1. + n1 * .10 + n3 * .08; }
          else if (vKind < 1.5) {                          // the real ground, from the owner's drone photo
            vec3 sp = texture2D(uSplat, (vW.xz - uSplatR.xy) * uSplatR.zw).rgb;
            diffuseColor.rgb = sp * (1. + n2 * .16 + n3 * .34);
          }
          else if (vKind < 2.5) { float m = sin(dot(vW.xz, uDir) * 1.2 / uS); diffuseColor.rgb *= 1. + smoothstep(-.12, .12, m) * .055 - .027 + n1 * .20 + n2 * .16 + n3 * .20; }
          else if (vKind < 3.5) { diffuseColor.rgb *= 1. + n1 * .16 + n2 * .13 + n3 * .24; }   // rough field
          else if (vKind < 4.5) { float w = n3 * .5 + n2 * .3; diffuseColor.rgb *= 1. + w; }
          else {                                           // crop rows; the fraction is the direction (0\u20261 = 0\u2026180\xB0 from east)
            float an = fract(vKind) * 3.14159, ph = dot(vec2(vW.x, -vW.z), vec2(-sin(an), cos(an))) * 1.9 / uS, fa = clamp(1.25 - fwidth(ph) * .55, 0., 1.);
            diffuseColor.rgb *= 1. + sin(ph) * .065 * fa + n1 * .22 + n2 * .12 + n3 * .14;
          }
        #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        #ifdef WATER
          roughnessFactor = .07;
        #endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        #ifdef WATER
          { vec2 wv = vW.xz * .16; float a1 = texture2D(uNoise, wv + uTime * .012).r - texture2D(uNoise, wv + vec2(.013, 0.) + uTime * .012).r, a2 = texture2D(uNoise, wv * 1.7 - uTime * .015).r - texture2D(uNoise, wv * 1.7 + vec2(0., .013) - uTime * .015).r;
            normal = normalize(normal + (viewMatrix * vec4(a1, 0., a2, 0.)).xyz * .7); }
        #endif`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        { vec3 wn = inverseTransformDirection(normal, viewMatrix);
          vec2 auv = (vW.xz + wn.xz * 1.7 - uAOr.xy) * uAOr.zw;
          float k = smoothstep(dG - 9., dG + 9., uRing);
          vec2 st = mix(texture2D(uAOa, auv).rg, texture2D(uAOb, auv).rg, k);
          float side = mix(.60, 1., smoothstep(-.2, 4.2, vW.y));
          #ifdef FOLIAGE
            float ao = mix(.62, 1., smoothstep(0., 5., vW.y));
          #else
            float up = smoothstep(.35, .8, wn.y), ao = mix(side, st.r, up);
            ao *= 1. - .52 * up * smoothstep(.9, 2.4, st.g * 20. - vW.y);      // under a roof
          #endif
          reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao;
          reflectedLight.directDiffuse *= mix(1., ao, .28);
          #ifdef FOLIAGE
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uSunC * mix(.045, .075, smoothstep(0., 6., vW.y));     // light through the leaves
          #endif
          #ifdef WATER
            totalEmissiveRadiance += vec3(.03, .42, .50) * uNight * smoothstep(.22, .34, vColor.b);      // lit pool
          #endif
          #ifdef GLASS
            float room = step(.34, fract(sin(dot(floor(vW.xz * .22) + floor(vW.y * .3), vec2(12.98, 78.23))) * 43758.5));
            totalEmissiveRadiance += vec3(1., .72, .38) * uNight * (room * 1.35 + .12);
          #endif
        }`).replace("#include <opaque_fragment>",`
        #ifdef GROUND
          { float e = (dG - uRing) / uS; outgoingLight += vec3(1., .74, .34) * uGlow * (exp(-e * e * .9) * 1.5 + exp(-abs(e) * .16) * .28); }
        #else
          { float e = (dG - uRing) / uS; outgoingLight += vec3(1., .74, .34) * uGlow * exp(-abs(e) * .14) * .10; }
        #endif
        #include <opaque_fragment>
        #ifdef CLIPR
          gl_FragColor.a *= clamp(cd / fwidth(cd) + .5, 0., 1.);      // smooth cut along the round edge
        #endif`)};let n="k"+JSON.stringify(i.defines);return i.customProgramCacheKey=()=>n,i}function od(i,t={},e=null){let n=new bs({side:Ke});return e&&(n.map=e,n.alphaTest=.5),t.sway&&(n.defines={SWAY:1}),n.onBeforeCompile=s=>{for(let r of["uRing","uGate","uTime","uS"])s.uniforms[r]=ie[r];s.uniforms.uMode=i,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Vc).replace("#include <begin_vertex>",kc)},n.customProgramCacheKey=()=>"d"+(e?1:0)+(t.sway?1:0),n}var ad=new Map;function C(i,t=1){let e=i+"|"+t,n=ad.get(e);return n||(n=new Pt(i),n.multiplyScalar(t),ad.set(e,n)),n}var Zi=class i{constructor(t,e,n){this.o=t,this.a=e,this.b=n}p(t,e){return[this.o[0]+t*this.a[0]+e*this.b[0],this.o[1]+t*this.a[1]+e*this.b[1]]}sub(t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),{a,b:l}=this;return new i(this.p(t,e),[r*a[0]+o*l[0],r*a[1]+o*l[1]],[-o*a[0]+r*l[0],-o*a[1]+r*l[1]])}},Zx=new Zi([0,0],[1,0],[0,1]),Qt=(i,t,e)=>new V(i,t,e),Ji=class{constructor(t){this.c=t,this.f=Zx,this.buf={},this.pv=[0,0,0],this.trees=[],this.solids=[]}in(t,e){let n=this.f;return this.f=t,e(this),this.f=n,this}at(t,e,n,s){return this.in(this.f.sub(t,e,n),s)}w(t,e,n=0){let s=this.f.p(t,e);return Qt(s[0]-this.c[0],n,-(s[1]-this.c[1]))}obj(t,e,n=0){let s=this.w(t,e);return this.pv=[s.x,s.z,n],this}b(t){return this.buf[t]||(this.buf[t]={p:[],n:[],c:[],t:[],v:[],k:[]})}tri(t,e,n,s,r,o=0){let a=this.b(t);for(let l=0;l<3;l++){a.p.push(e[l].x,e[l].y,e[l].z);let c=n[l]||n[0];a.n.push(c.x,c.y,c.z);let h=s[l]||s[0];a.c.push(h.r,h.g,h.b),a.t.push(r?r[l][0]:0,r?r[l][1]:0),a.v.push(...this.pv),a.k.push(o)}}face(t,e,n,s,r){let o=e.map(f=>this.w(f[0],f[1],f[2])),a=new V,l=new V;for(let f=1;f<o.length-1;f++)a.add(l.copy(o[f]).sub(o[0]).cross(Qt(0,0,0).copy(o[f+1]).sub(o[0])));a.normalize();let c=this.w(s[0],s[1],s[2]||0),h=l.copy(o[0]).sub(c).dot(a)<0;h&&a.negate();let u=Array.isArray(n)?n:null;for(let f=1;f<o.length-1;f++){let g=h?[0,f+1,f]:[0,f,f+1];this.tri(t,g.map(p=>o[p]),[a],u?g.map(p=>u[p]):[n],r&&g.map(p=>r[p]))}return this}wall(t,e,n,s,r,o,a,l){let c=Math.hypot(n[0]-e[0],n[1]-e[1]);return this.face(t,[[e[0],e[1],s],[n[0],n[1],s],[n[0],n[1],r],[e[0],e[1],r]],o,[a[0],a[1],(s+r)/2],l?[[0,0],[c,0],[c,r-s],[0,r-s]]:null)}box(t,e,n,s,r,o,a={}){let l=a.y||0,c=l+r,h=a.mat||"m",u=a.top||o,f=n/2,g=s/2,p=[t,e,(l+c)/2],_=[[t-f,e-g],[t+f,e-g],[t+f,e+g],[t-f,e+g]];for(let d=0;d<4;d++)this.wall(h,_[d],_[(d+1)%4],l,c,o,p,a.ribs);return this.face(a.topMat||h,_.map(d=>[d[0],d[1],c]),u,p),(l>.05||a.bottom)&&this.face(h,_.map(d=>[d[0],d[1],l]),o,p),this}prism(t,e,n,s={}){let r=s.y||0,o=r+e,a=s.mat||"m",l=t.length,c=_i.area(t.map(h=>new Gt(h[0],h[1])));if(e>.001)for(let h=0;h<l;h++){let u=t[h],f=t[(h+1)%l],g=(u[0]+f[0])/2,p=(u[1]+f[1])/2,_=Math.hypot(f[0]-u[0],f[1]-u[1])||1,d=c>0?1:-1,m=(f[1]-u[1])/_*d,v=-(f[0]-u[0])/_*d;this.wall(s.sideMat||a,u,f,r,o,s.side||n,[g-m,p-v])}return this.patch(t,o,s.top||n,{mat:s.topMat||a,kind:s.kind,holes:s.holes}),this}patch(t,e,n,s={}){let r=t.map(h=>new Gt(h[0],h[1])),o=(s.holes||[]).map(h=>h.map(u=>new Gt(u[0],u[1])));_i.area(r)<0&&r.reverse(),o.forEach(h=>{_i.area(h)>0&&h.reverse()});let a=r.concat(...o),l=[Qt(0,1,0)],c=Array.isArray(n)?n:[n];for(let h of _i.triangulateShape(r,o)){let u=h.map(f=>this.w(a[f].x,a[f].y,e));Qt(0,0,0).copy(u[1]).sub(u[0]).cross(Qt(0,0,0).copy(u[2]).sub(u[0])).y<0&&(u=[u[0],u[2],u[1]]),this.tri(s.mat||"gnd",u,l,c,null,s.kind||0)}return this}strip(t,e,n,s,r={}){let o=t.length,a=[],l=[],c=e/2;for(let h=0;h<o;h++){let u=t[h],f=t[Math.max(0,h-1)],g=t[Math.min(o-1,h+1)],p=g[0]-f[0],_=g[1]-f[1],d=Math.hypot(p,_)||1;p/=d,_/=d;let m=1;if(h>0&&h<o-1){let v=u[0]-f[0],E=u[1]-f[1],y=Math.hypot(v,E)||1;m=1/Math.max(.5,Math.abs((v*p+E*_)/y))}a.push([u[0]-_*c*m,u[1]+p*c*m]),l.push([u[0]+_*c*m,u[1]-p*c*m])}if(r.h){for(let h=0;h<o-1;h++)this.prism([a[h],a[h+1],l[h+1],l[h]],r.h,s,{y:n,mat:r.mat,top:r.top});return this}for(let h=0;h<o-1;h++)this.patch([a[h],a[h+1],l[h+1],l[h]],n,s,r);return this}gable(t,e,n,s,r,o,a={}){let l=a.axis==="u"?(F,P)=>[t+P,e+F]:(F,P)=>[t+F,e+P],c=a.axis==="u"?s:n,h=a.axis==="u"?n:s,u=c/2,f=h/2,g=a.over??.6,p=a.overEnd??g,_=a.th??.16,d=a.wall||C("#F7F5F0"),m=a.roof||C("#4A4D52"),v=a.wallMat||"m",E=a.roofMat||"r",y=a.y||0,w=[t,e,(r+y)/2],M=(F,P,U)=>[...l(F,P),U];if(a.walls!==!1){this.wall(v,l(-u,-f),l(-u,f),y,r,d,w,a.wallRibs),this.wall(v,l(u,-f),l(u,f),y,r,d,w,a.wallRibs);for(let F of[-1,1])this.face(a.endMat||v,[M(-u,F*f,y),M(u,F*f,y),M(u,F*f,r),M(0,F*f,o-_),M(-u,F*f,r)],a.end||d,w)}let x=(o-r)/u,S=u+g,R=r-x*g,T=f+p,D=Math.hypot(S,o-R);for(let F of[-1,1]){let P=[M(0,-T,o),M(0,T,o),M(F*S,T,R),M(F*S,-T,R)],U=P.map(O=>[O[0],O[1],O[2]-_]),G=[...l(F*S*.4,0),r-40],k=[[0,0],[2*T,0],[2*T,D],[0,D]];if(a.vary){let O=Math.max(2,Math.round(2*T/(a.sheet||3))),K=ue(Math.round(Math.abs(t*7+e*13))+(F>0?5:9)+O);for(let X=0;X<O;X++){let Z=X/O,et=(X+1)/O,ot=(It,q,ht)=>[0,1,2].map(xt=>It[xt]+(q[xt]-It[xt])*ht);this.face(E,[ot(P[0],P[1],Z),ot(P[0],P[1],et),ot(P[3],P[2],et),ot(P[3],P[2],Z)],K.pick(a.vary),G,[[Z,0],[et,0],[et,D],[Z,D]].map(It=>[It[0]*2*T/(a.rib||.9),It[1]]))}}else this.face(E,P,m,G,k.map(O=>[O[0]/(a.rib||.9),O[1]]));this.face("m",U,a.soffit||C("#CFC9BE"),[...l(F*S*.4,0),o+40]),this.face("m",[P[3],P[2],U[2],U[3]],a.edge||m,[...l(0,0),R]);for(let O of[0,1])this.face("m",[P[O],P[O?2:3],U[O?2:3],U[O]],a.edge||m,[...l(F*S/2,0),(o+R)/2])}return this}hip(t,e,n,s,r,o,a={}){let l=a.over??.5,c=n/2+l,h=s/2+l,u=a.th??.14,f=Math.max(0,h-c),g=Math.max(0,c-h),p=a.roof,_=[t,e,r-40],d=[[t-c,e-h,r],[t+c,e-h,r],[t+c,e+h,r],[t-c,e+h,r]],m=[t-g,e-f,o],v=[t+g,e+f,o],E=a.roofMat||"m";f>0?(this.face(E,[d[0],d[1],m],p,_),this.face(E,[d[1],d[2],v,m],p,_),this.face(E,[d[2],d[3],v],p,_),this.face(E,[d[3],d[0],m,v],p,_)):(this.face(E,[d[0],d[1],v,m],p,_),this.face(E,[d[1],d[2],v],p,_),this.face(E,[d[2],d[3],m,v],p,_),this.face(E,[d[3],d[0],m],p,_));for(let y=0;y<4;y++){let w=d[y],M=d[(y+1)%4];this.face("m",[w,M,[M[0],M[1],r-u],[w[0],w[1],r-u]],a.edge||p,[t,e,r])}return this.face("m",d.map(y=>[y[0],y[1],r-u]),a.soffit||C("#CFC9BE"),[t,e,r+40]),this}tunnel(t,e,n,s,r,o,a,l={}){let h=[];for(let g=0;g<=9;g++){let p=Math.PI*g/9;h.push([-Math.cos(p)*n/2,o+Math.sin(p)*(r-o)])}let u=[[-n/2,0],...h,[n/2,0]],f=l.mat||"f";for(let g=0;g<u.length-1;g++)this.face(f,[[t+u[g][0],e-s/2,u[g][1]],[t+u[g+1][0],e-s/2,u[g+1][1]],[t+u[g+1][0],e+s/2,u[g+1][1]],[t+u[g][0],e+s/2,u[g][1]]],a,[t,e,o*.6]);for(let g of[-1,1])this.face(f,u.map(p=>[t+p[0],e+g*s/2,p[1]]),a,[t,e,o*.6]);for(let g=0;g<=Math.round(s/4);g++){let p=e-s/2+g*s/Math.round(s/4);for(let _=1;_<u.length-2;_++){let d=u[_],m=u[_+1],v=.05;this.face("m",[[t+d[0]*1.006,p-v,d[1]+.02],[t+m[0]*1.006,p-v,m[1]+.02],[t+m[0]*1.006,p+v,m[1]+.02],[t+d[0]*1.006,p+v,d[1]+.02]],l.hoop||C("#F4F4F0"),[t,e,0])}}return this}cyl(t,e,n,s,r,o,a,l={}){let c=l.n||14,h=l.mat||"m",u=this.w(t,e),f=[];for(let p=0;p<=c;p++){let _=p/c*Math.PI*2;f.push([Math.cos(_),Math.sin(_)])}let g=(n-s)/Math.max(.01,o-r);for(let p=0;p<c;p++){let[_,d]=f[p],[m,v]=f[p+1],E=Qt(_,g,d).normalize(),y=Qt(m,g,v).normalize(),w=Qt(u.x+_*n,r,u.z+d*n),M=Qt(u.x+m*n,r,u.z+v*n),x=Qt(u.x+m*s,o,u.z+v*s),S=Qt(u.x+_*s,o,u.z+d*s);this.tri(h,[w,x,M],[E,y,y],[a]),this.tri(h,[w,S,x],[E,E,y],[a]),s>.01&&l.cap!==!1&&this.tri(h,[Qt(u.x,o,u.z),x,S].map(R=>R),[Qt(0,1,0)],[l.top||a])}return this}bar(t,e,n,s,r="m"){let o=this.w(...t),a=this.w(...e),l=Qt(0,0,0).copy(a).sub(o).normalize(),c=Math.abs(l.y)>.9?Qt(1,0,0):Qt(0,1,0),h=Qt(0,0,0).copy(l).cross(c).normalize().multiplyScalar(n/2),u=Qt(0,0,0).copy(h).cross(l).normalize().multiplyScalar(n/2),f=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([g,p])=>Qt(0,0,0).addScaledVector(h,g).addScaledVector(u,p));for(let g=0;g<4;g++){let p=(g+1)%4,_=Qt(0,0,0).copy(f[g]).add(f[p]).normalize(),d=[o.clone().add(f[g]),o.clone().add(f[p]),a.clone().add(f[p]),a.clone().add(f[g])],m=Qt(0,0,0).copy(d[1]).sub(d[0]).cross(Qt(0,0,0).copy(d[2]).sub(d[0])).dot(_)<0;this.tri(r,m?[d[0],d[2],d[1]]:[d[0],d[1],d[2]],[_],[s]),this.tri(r,m?[d[0],d[3],d[2]]:[d[0],d[2],d[3]],[_],[s])}return this}tree(t,e,n,s=1,r,o=0){let a=this.w(e,n,o);return this.trees.push({type:t,x:a.x,y:o,z:a.z,s,tint:r}),this}glow(t,e,n,s=.12,r=.6){let o=this.w(t,e,s),a=this.b("glow"),l=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[c,h]of l)a.p.push(o.x+c*n,s,o.z+h*n),a.n.push(0,1,0),a.c.push(r,.7*r,.36*r),a.t.push(c,h),a.v.push(...this.pv),a.k.push(0);return this}build(t,{env:e,clip:n=!1,foliage:s=1,name:r=""}={}){let o=Gc(),a=new Qn;a.name=r;let l={m:()=>Fn(new Le({vertexColors:!0,roughness:.86,metalness:0}),t,{clip:n}),r:()=>Fn(new Le({vertexColors:!0,roughness:.52,metalness:.08,map:o.rib}),t,{clip:n}),g:()=>Fn(new Le({vertexColors:!0,roughness:.12,metalness:0,envMap:e,envMapIntensity:1.25}),t,{clip:n,glass:!0}),w:()=>Fn(new Le({vertexColors:!0,roughness:.08,metalness:0,envMap:e,envMapIntensity:.85}),t,{clip:n,water:!0}),f:()=>Fn(new Le({vertexColors:!0,roughness:.32,metalness:0,transparent:!0,opacity:.5,side:Ke,depthWrite:!1,envMap:e,envMapIntensity:.5,emissive:new Pt("#F3E7A6"),emissiveIntensity:0}),t,{clip:n}),gnd:()=>Fn(new Le({vertexColors:!0,roughness:.95,metalness:0}),t,{clip:n,ground:!0}),e:()=>Fn(new Le({vertexColors:!0,roughness:.6,emissive:new Pt("#FFB765"),emissiveIntensity:0}),t,{clip:n})};for(let h in this.buf){let u=this.buf[h],f=new ke;f.setAttribute("position",new $t(u.p,3)),f.setAttribute("normal",new $t(u.n,3)),f.setAttribute("color",new $t(u.c,3)),(h==="r"||h==="glow")&&f.setAttribute("uv",new $t(u.t,2)),h==="gnd"&&f.setAttribute("aKind",new $t(u.k,1)),f.setAttribute("aPv",new $t(u.v,3));let g;h==="glow"?(g=new ye(f,Jx(t)),g.renderOrder=3):(g=new ye(f,l[h]()),g.receiveShadow=h!=="f",g.castShadow=h!=="gnd"&&h!=="w"&&h!=="f",g.castShadow&&(g.customDepthMaterial=od(t)),h==="f"&&(g.renderOrder=2)),g.frustumCulled=!1,g.name=r+":"+h,a.add(g)}let c={};for(let h of this.trees)(c[h.type]||(c[h.type]=[])).push(h);for(let h in c)for(let u of $x(h)){let f=c[h],g=u.leaf?Fn(new Le({vertexColors:!0,map:o.leaf,alphaTest:.5,alphaToCoverage:!0,side:Ke,roughness:.92,blending:vr,blendSrc:Ei,blendDst:jo,blendSrcAlpha:Ei,blendDstAlpha:Ei}),t,{clip:n,foliage:!0,sway:!0}):Fn(new Le({vertexColors:!0,roughness:.95}),t,{clip:n}),p=new Gi(u.geo,g,f.length),_=new ne,d=new qe,m=ue(f.length*131+h.length),v=Qt(0,1,0);f.forEach((E,y)=>{let w=E.s*m.r(.92,1.08);d.setFromAxisAngle(v,m()*6.283),_.compose(Qt(E.x,E.y,E.z),d,Qt(w,w*m.r(.92,1.1),w)),p.setMatrixAt(y,_),p.setColorAt(y,u.leaf?(E.tint||Ci[h.replace(/^\w+-/,"")]||Ci.broad)[Math.floor(m()*3)]:E.tint&&E.tint.trunk||C("#7C6650"))}),p.castShadow=p.receiveShadow=!0,p.customDepthMaterial=od(t,u.leaf?{sway:!0}:{},u.leaf?o.leaf:null),p.frustumCulled=!1,p.name=r+":tree:"+h+(u.leaf?":leaf":":trunk"),a.add(p)}return a}};function Jx(i){let t=new ni({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ke,blending:vr,blendSrc:Ei,blendDst:Ei});return t.onBeforeCompile=e=>{for(let n of["uRing","uGate","uTime","uNight","uS"])e.uniforms[n]=ie[n];e.uniforms.uMode=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Vc+"varying vec2 vq;").replace("#include <begin_vertex>",kc+"vq = uv;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float uNight; varying float vGrow;`).replace("#include <opaque_fragment>",`float gr = clamp(1. - length(vq), 0., 1.); outgoingLight *= gr * gr * uNight * .85 * clamp(vGrow, 0., 1.);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"glow",t}var Ti=(...i)=>i.map(t=>C(t)),Ci={broad:Ti("#5F8A45","#55803F","#6B954C"),round:Ti("#6E9A4C","#7AA653","#648F47"),tall:Ti("#4F7B42","#5A8648","#47723C"),palm:Ti("#6F9A4F","#7BA556","#658F48"),bush:Ti("#6B9449","#7CA453","#5D8743"),fruit:Ti("#5C8C40","#679748","#548239"),flower:Ti("#D98AA6","#E7A3B6","#F1E4DE")};Ci.ctx=Object.assign(Ti("#C3CCB0","#CDD4BC","#B9C4A5"),{trunk:C("#D6CDBC")});var zc={};function Fr(i,t,e,n,s={}){let r=ue(n),o=[],a=[],l=[],c=[],h=i.reduce((M,x)=>M+x[3]*x[3],0),u=1e9,f=-1e9,g=0,p=0;i.forEach(M=>{u=Math.min(u,M[1]-M[3]),f=Math.max(f,M[1]+M[3])});let _=(u+f)/2,d=Qt(0,0,0),m=Qt(0,0,0),v=Qt(0,0,0),E=Qt(0,0,0),y=Qt(0,0,0),w=Qt(0,0,0);for(let M=0;M<t;M++){let x=r()*h,S=i[0];for(let z of i)if(x-=z[3]*z[3],x<=0){S=z;break}let R=r.r(-.55,1),T=r()*6.283,D=Math.sqrt(1-R*R);d.set(Math.cos(T)*D,R,Math.sin(T)*D);let F=S[3]*r.r(.68,1),P=S[0]+d.x*F,U=S[1]+d.y*F*(s.flat||.82),G=S[2]+d.z*F;m.copy(d).add(Qt(r.r(-.7,.7),r.r(-.5,.9),r.r(-.7,.7))).normalize(),v.set(-m.z,0,m.x),v.lengthSq()<1e-4&&v.set(1,0,0),v.normalize(),E.copy(m).cross(v);let k=r()*6.283,O=Math.cos(k),K=Math.sin(k),X=e*r.r(.78,1.2)/2,Z=Math.floor(r()*3),et=Z%2*.5,ot=(Z>>1)*.5,It=(F/S[3]-.68)/.32,q=(U-u)/(f-u),ht=(.62+.42*Math.pow(Math.max(0,q),.8))*(.8+.22*It)*r.r(.9,1.1),xt=s.soft?.72+.3*ht:ht,Ct=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[z,rt]of Ct){let At=z*O-rt*K,ut=z*K+rt*O;y.set(P+(v.x*At+E.x*ut)*X,U+(v.y*At+E.y*ut)*X,G+(v.z*At+E.z*ut)*X),o.push(y.x,y.y,y.z),w.set(y.x-g,(y.y-_)*1.1+.25*(f-u),y.z-p).normalize().multiplyScalar(.72).addScaledVector(d,.45).normalize(),a.push(w.x,w.y,w.z),l.push(xt,xt,xt),c.push(et+(z+1)/4,ot+(rt+1)/4)}}return Hc(o,a,l,c)}function Hc(i,t,e,n){let s=new ke;return s.setAttribute("position",new $t(i,3)),s.setAttribute("normal",new $t(t,3)),s.setAttribute("color",new $t(e,3)),n&&s.setAttribute("uv",new $t(n,2)),s}function Lr(i,t=6){let e=[],n=[],s=[];for(let r of i)for(let o=0;o<r.length-1;o++){let a=r[o],l=r[o+1];for(let c=0;c<t;c++){let h=c/t*6.2832,u=(c+1)/t*6.2832,f=(d,m)=>[d[0]+Math.cos(m)*d[3],d[1],d[2]+Math.sin(m)*d[3]],g=d=>[Math.cos(d),.1,Math.sin(d)],p=[f(a,h),f(l,u),f(a,u),f(a,h),f(l,h),f(l,u)],_=[g(h),g(u),g(u),g(h),g(h),g(u)];for(let d=0;d<6;d++){e.push(...p[d]),n.push(..._[d]);let m=.72+.28*Math.min(1,p[d][1]/1.5);s.push(m,m,m)}}}return Hc(e,n,s)}function Kx(i,t){let e=ue(t),n=[],s=[],r=[],o=[],a=13;for(let l=0;l<a;l++){let c=l/a*6.283+e.r(-.15,.15),h=l%3===0?.95:l%3===1?.5:.12,u=e.r(2.5,3),f=5,g=.62,p=Math.cos(c),_=Math.sin(c),d=0,m=i,v=h,E=[];for(let y=0;y<=f;y++){E.push([d,m]);let w=u/f,M=Math.atan(v);d+=Math.cos(M)*w,m+=Math.sin(M)*w,v-=.42}for(let y=0;y<f;y++)for(let w of[-1,1]){let[M,x]=E[y],[S,R]=E[y+1],T=.5+y/f*.5,D=.5+(y+1)/f*.5,F=.24,P=[p*M,x,_*M],U=[p*S,R,_*S],G=[P[0]-_*g*w,x-F,P[2]+p*g*w],k=[U[0]-_*g*w,R-F,U[2]+p*g*w],O=.75+w*.25,K=[[P,.75,T],[U,.75,D],[k,O,D],[P,.75,T],[k,O,D],[G,O,T]],X=.78+.3*(y/f)*e.r(.8,1);for(let[Z,et,ot]of K)n.push(...Z),s.push(p*.35,.93,_*.35),r.push(X,X,X),o.push(et,ot)}}return Hc(n,s,r,o)}function $x(i){if(zc[i])return zc[i];let t=i.replace(/^(ctx|lo|xlo|cxl)-/,""),e=i===t?"":i.split("-")[0],n={"":1,ctx:.42,lo:.3,xlo:.13,cxl:.13}[e],s=l=>Math.round(l*1.55*n),r=l=>l*{"":.84,ctx:1.12,lo:1.26,xlo:1.85,cxl:1.85}[e],o=e[0]==="c"?{soft:1}:{},a;return t==="broad"?a=[{leaf:1,geo:Fr([[0,5.1,0,2.5],[1.9,4.5,.4,1.9],[-1.7,4.6,.9,1.9],[.3,4.4,-1.9,1.9],[-.5,4.3,1.9,1.7],[.2,6.5,.1,1.7]],s(190),r(1.75),11,o)},{geo:Lr([[[0,0,0,.27],[.05,1.4,.02,.2],[.02,3.2,0,.15]],[[.04,2,0,.12],[1.1,3.8,.2,.06]],[[.04,2.3,0,.12],[-1,3.9,.5,.06]],[[.04,2.5,0,.1],[.2,4,-1.1,.05]]])}]:t==="tall"?a=[{leaf:1,geo:Fr([[0,5.2,0,1.9],[.9,6.6,.3,1.7],[-.8,7.2,-.4,1.7],[.1,8.7,.1,1.5],[.2,4,.9,1.4],[-.4,4.2,-1,1.4]],s(180),r(1.6),12,o)},{geo:Lr([[[0,0,0,.24],[0,3,0,.17],[0,7,0,.07]]])}]:t==="round"||t==="flower"?a=[{leaf:1,geo:Fr([[0,2.7,0,1.35],[.6,2.3,.3,1],[-.5,2.4,.4,1],[0,2.3,-.6,1]],s(96),r(1.15),13,o)},{geo:Lr([[[0,0,0,.12],[0,1.8,0,.08]]],5)}]:t==="fruit"?a=[{leaf:1,geo:Fr([[0,2.5,0,1.75],[.7,2.2,.5,1.25],[-.8,2.3,-.4,1.25]],s(110),r(1.3),14,o)},{geo:Lr([[[0,0,0,.15],[0,1.4,0,.1]]],5)}]:t==="bush"?a=[{leaf:1,geo:Fr([[0,.55,0,.85],[.5,.5,.2,.6],[-.45,.5,-.25,.62]],s(44),r(1),15,o)}]:a=[{leaf:1,geo:Kx(6.2,16)},{geo:Lr([[[0,0,0,.24],[.06,1,0,.16],[.12,3.4,0,.13],[0,6.25,0,.12]]],7)}],zc[i]=a}Vt.tonemapping_pars_fragment=Vt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { c *= toneMappingExposure; float p = max( c.r, max( c.g, c.b ) ); if ( p < .72 ) return c; float n = 1. - .0784 / ( p + .28 - .72 ); c *= n / p; float g = 1. - 1. / ( .18 * ( p - n ) + 1. ); return mix( c, vec3( n ), g ); }");var Za=Math.PI/180,Wc=(i,t,e)=>Math.min(e,Math.max(t,i)),pn=(i,t,e)=>i+(t-i)*e,qx=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function jx(i,t,e,n){let s=Math.floor((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-Date.UTC(i.getFullYear(),0,0))/864e5),r=2*Math.PI/365*(s-1+(t-12)/24),o=.006918-.399912*Math.cos(r)+.070257*Math.sin(r)-.006758*Math.cos(2*r)+907e-6*Math.sin(2*r)-.002697*Math.cos(3*r)+.00148*Math.sin(3*r),a=229.18*(75e-6+.001868*Math.cos(r)-.032077*Math.sin(r)-.014615*Math.cos(2*r)-.040849*Math.sin(2*r)),l=((t*60+a+4*n-420)/4-180)*Za,c=e*Za;return{el:Math.asin(Math.sin(c)*Math.sin(o)+Math.cos(c)*Math.cos(o)*Math.cos(l)),az:Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(o)*Math.cos(c))+Math.PI}}var Ya=[{e:-10,sun:"#A9BEF2",si:.62,sky:"#5A72B4",gr:"#363A55",hi:1.25,b0:"#0B1B3C",b1:"#1A3364",n:1,ex:1.2},{e:-4,sun:"#C3B4DC",si:.5,sky:"#7F8CC4",gr:"#6A6480",hi:1.3,b0:"#1C2F5F",b1:"#454F80",n:1,ex:1.12},{e:-1.4,sun:"#E0AFAE",si:.6,sky:"#A6A2C8",gr:"#9A8088",hi:1.4,b0:"#2E4274",b1:"#665F86",n:.9,ex:1.06},{e:.2,sun:"#FF9A5C",si:1.4,sky:"#CDB9CB",gr:"#BD9A8C",hi:1.5,b0:"#D6BFC4",b1:"#F7D3B2",n:.6,ex:1.03},{e:3.5,sun:"#FFA45E",si:2.5,sky:"#D6C6CF",gr:"#C6A893",hi:1.45,b0:"#DDCBC4",b1:"#FAE0BE",n:.34,ex:1.02},{e:12,sun:"#FFCB8E",si:3.1,sky:"#D3DBEA",gr:"#C4B49D",hi:1.2,b0:"#EBDFCF",b1:"#FAF1E0",n:0,ex:1},{e:34,sun:"#FFF0DA",si:3.5,sky:"#DFE9F6",gr:"#D2C6B0",hi:1.32,b0:"#EEE8DC",b1:"#FBFAF6",n:0,ex:1}].map(i=>({...i,sun:new Pt(i.sun),sky:new Pt(i.sky),gr:new Pt(i.gr),c0:new Pt(i.b0),c1:new Pt(i.b1)})),Ja=class{constructor(t){this.o=t;let{canvas:e,site:n}=t;this.site=n,this.P=n.PLOT;let s=this.r=new ka({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.keep});s.shadowMap.enabled=!0,s.shadowMap.type=ki,s.shadowMap.autoUpdate=!1,s.toneMapping=yr,s.setClearColor(0,0),this.scene=new ys,this.cam=new Ze(26,1,40,1600),this.sun=new _r(16777215,3),this.hemi=new mr(16777215,16777215,1),this.scene.add(this.sun,this.sun.target,this.hemi),this.sun.castShadow=!0;let r=this.P.R,o=this.K=r/170,a=this.sun.shadow;a.mapSize.set(t.shadow||2048,t.shadow||2048),a.radius=t.shadow>2048?3.2:2.4,a.bias=-8e-4,a.normalBias=.14*o,ie.uS.value=o;let l=a.camera;l.left=l.bottom=-r,l.right=l.top=r,l.near=r*1.4,l.far=r*4,l.updateProjectionMatrix();let c=this.P.dir||[1,0];ie.uDir.value.set(c[0],c[1]);let[h,u]=this.P.center,f=this.P.gate;ie.uGate.value.set(f[0]-h,-(f[1]-u)),ie.uR.value=r,this.maxRing=0;for(let[v,E]of n.outline)this.maxRing=Math.max(this.maxRing,Math.hypot(v-f[0],E-f[1]));this.maxRing+=40*o,Gc(),this.white=ld(255),ie.uAOa.value=ie.uAOb.value=this.white,ie.uSplat.value=ld(110);let g=n.aoRect;ie.uAOr.value=[g[0],g[1],1/g[2],1/g[2]];let p=n.splatRect;p&&(ie.uSplatR.value=[p[0],p[1],1/p[2],1/p[3]]),this.env=this.makeEnv(),this.ao={},this.groups=[],this.modes=[],this.state=0,this.tr=null,this.t=9.5,this.date=t.date||new Date,this.th=2.1,this.ph=1,this.zoom=1,this.tgt=new V(0,0,0),this.go=null,this.base={d:700,x:0,y:0},this.w=this.h=100,this.auto=!t.still,this.sway=this.swT=this.swA=0,this.vx=0;let _=this.bg=new ye(new vi(2,2),new sn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new Pt},b:{value:new Pt},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 q;uniform vec3 a,b;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float t=smoothstep(0.,1.,q.y);vec3 c=mix(b,a,t);c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}"}));_.frustumCulled=!1,_.renderOrder=-10,this.scene.add(_),this.buildContext(),this.ensure(0),this.groups[0].visible=!0,this.labels=[].map.call(t.root?t.root.querySelectorAll("[data-at]"):[],v=>{let[E,y,w]=v.getAttribute("data-at").split(",").map(Number);return{el:v,m:v.getAttribute("data-mode").split(" "),p:new V(E-h,w||0,-(y-u)),on:!1}}),this.markLabels(),this.north=t.root&&t.root.querySelector(".l3d-north svg");let d=1+(n.splat&&!t.noAO?1:0),m=()=>{!--d&&t.onReady&&t.onReady()};this.setTime(this.t),this.loadAO(0,m),n.splat&&!t.noAO&&this.tex(n.splat,v=>{v.colorSpace=Fe,ie.uSplat.value=v,this.dirty(),m()})}tex(t,e){new fr().load(this.o.assets+t,n=>{n.colorSpace=Dn,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,e(n)})}loadAO(t,e){let n=this.site.keys[t];if(this.ao[n]){e&&e();return}if(this.o.noAO){this.ao[n]=this.white,e&&e();return}this.tex(this.site.aoFile(n),s=>{this.ao[n]=s,this.state===t&&!this.tr&&(ie.uAOa.value=ie.uAOb.value=s),this.dirty(),e&&e()})}makeEnv(){let t=new ys,e=new sn({side:Ne,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float h=normalize(d).y;vec3 c=h>0.?mix(vec3(.96,.93,.87),vec3(.42,.60,.86),pow(h,.55)):mix(vec3(.80,.76,.68),vec3(.55,.52,.47),pow(-h,.5));c+=vec3(1.,.9,.7)*1.6*pow(max(0.,dot(normalize(d),normalize(vec3(.5,.55,.6)))),40.);gl_FragColor=vec4(c,1.);}"});t.add(new ye(new hr(50,32,16),e));let n=new Ps(this.r),s=n.fromScene(t,0,1,100).texture;return n.dispose(),s}buildContext(){let t={value:0},e=this.P,n=new Ji(e.center);this.site.context(n);let s=n.build(t,{env:this.env,clip:!0,name:"ctx"});this.ctxGroup=s,this.scene.add(s);let r=e.R,o=this.K,a=new ye(new or(r,r-1.2*o,7*o,160,1,!0),new Le({color:"#E5DCCB",roughness:.9}));a.position.y=-3.5*o-.02,a.receiveShadow=!1,this.scene.add(a);let l=this.rim=new ye(new ur(r+.05*o,.62*o,8,220),new Le({color:"#C9A45C",roughness:.34,metalness:.55,envMap:this.env,envMapIntensity:1.1}));l.rotation.x=Math.PI/2,l.position.y=-.1*o,this.scene.add(l);let c=this.under=new ye(new vi(r*3.1,r*3.1),new ni({transparent:!0,depthWrite:!1,toneMapped:!1}));c.material.onBeforeCompile=w=>{w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq=uv;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <opaque_fragment>","float d=length(vq-.5)*2.*1.55;float a=(1.-smoothstep(.80,1.5,d));gl_FragColor=vec4(diffuse,a*a*.34);")},c.material.color.set("#5b4c37"),c.rotation.x=-Math.PI/2,c.position.y=-7.4*o,c.renderOrder=-2,this.scene.add(c);let h=new Ji(e.center),u=this.site.outline,f=u.length,g=C("#CDA04C"),p=C("#E2B964");for(let w=0;w<f;w++){let M=(this.site.frontEdge+w)%f,x=w===0,S=u[M],R=u[(M+1)%f],T=(x?1.3:.62)*o,D=x?.24:this.site.wallTop||2.2,F=Math.hypot(R[0]-S[0],R[1]-S[1]),P=(R[0]-S[0])/F,U=(R[1]-S[1])/F,G=Math.ceil(F/(3*o)),k=T/2;for(let O=0;O<G;O++){let K=O/G*F-(O?0:k),X=(O+1)/G*F+(O===G-1?k:0),Z=(et,ot)=>[S[0]+P*et-U*ot,S[1]+U*et+P*ot];h.patch([Z(K,-k),Z(X,-k),Z(X,k),Z(K,k)],D,x?p:g,{mat:"line"})}}this.line=new ye(cd(h.buf.line),new ni({vertexColors:!0,toneMapped:!1})),this.line.renderOrder=1,this.scene.add(this.line);let _=new Ji([0,0]);this.site.car(_,0,0,0,"#FFFFFF"),_.patch([[-2.4,-1.05],[2.4,-1.05],[2.4,1.05],[-2.4,1.05]],.03,C("#A79F92"),{mat:"m"});let d=cd(_.buf.m),m=Fn(new Le({vertexColors:!0,roughness:.4}),t,{clip:!0}),v=["#FFFFFF","#F2F0EA","#4A4E55","#D9D6CF","#8C2F2C","#FFFFFF","#6B7A88"],E=ue(77);this.traffic=[];for(let w of this.site.traffic||[]){let M=Qx(w.path);for(let x=0;x<w.n;x++){let S=w.off[x%w.off.length];this.traffic.push({path:M,off:S,dir:S>=0?1:-1,s:E()*M.L,v:E.r(w.v[0],w.v[1])})}}let y=this.cars=new Gi(d,m,Math.max(1,this.traffic.length));y.frustumCulled=!1,y.receiveShadow=!0,y.visible=this.traffic.length>0,this.traffic.forEach((w,M)=>y.setColorAt(M,new Pt(v[M%v.length]))),this.moveCars(0),this.scene.add(y)}lineAt(t){let e=this.line.geometry.attributes.position.count/6;this.line.geometry.setDrawRange(0,Math.round(e*t)*6),this.dirty()}moveCars(t){let e=new ne,n=new qe,s=new V(0,1,0),r=new V(1,1,1),[o,a]=this.P.center;this.traffic.forEach((l,c)=>{l.s=(l.s+t*l.v)%l.path.L;let h=l.dir>0?l.s:l.path.L-l.s,[u,f,g,p]=l.path.at(h),_=u-p*l.off-o,d=f+g*l.off-a;n.setFromAxisAngle(s,Math.atan2(p*l.dir,g*l.dir)),e.compose(new V(_,.1,-d),n,r),this.cars.setMatrixAt(c,e)}),this.cars.instanceMatrix.needsUpdate=!0}ensure(t){if(this.groups[t])return this.groups[t];let e=this.modes[t]={value:0},n=new Ji(this.P.center);this.site.states[t](n);let s=n.build(e,{env:this.env,name:this.site.keys[t]});return s.visible=!1,this.scene.add(s),this.groups[t]=s,this.night!=null&&this.dimAll(),s}show(t,e){if(t===this.state&&!this.tr||(this.tr&&this.finish(),t===this.state))return;let n=this.state,s=t;this.ensure(s);let r=()=>{this.state=s,ie.uAOa.value=this.ao[this.site.keys[n]]||this.white,ie.uAOb.value=this.ao[this.site.keys[s]]||this.white,this.modes[n].value=-1,this.modes[s].value=1,this.groups[s].visible=!0,ie.uRing.value=0,this.tr={a:n,b:s,t:0},this.markLabels(),e&&this.finish(),this.dirty()};if(this.loadAO(s,r),this.touched=!1,this.auto=!this.o.still,!e){let o=this.state;this.state=s;let a=this.view(s);this.frameUp2(a,o)}}frameUp2(t,e){let n={...this.base},s=this.th+this.swA,r=this.ph,o=this.zoom,a=this.tgt.x,l=this.tgt.z;this.go={},this.frameUp();let c=this.base;this.base=n,this.state=e,this.th=s,this.sway=0,this.swT=0,this.swA=0,this.ph=r,this.zoom=o,this.tgt.set(a,0,l),this.fly(t,2.3),this.go.base=[n,c]}finish(){let t=this.tr;t&&(this.groups[t.a].visible=!1,this.modes[t.a].value=0,this.modes[t.b].value=0,ie.uRing.value=1e4,ie.uGlow.value=0,ie.uAOa.value=ie.uAOb.value,this.tr=null,this.r.shadowMap.needsUpdate=!0)}fly(t,e=2.2){let n=t.th??this.th;for(;n-this.th>Math.PI;)n-=2*Math.PI;for(;n-this.th<-Math.PI;)n+=2*Math.PI;this.go={t:0,d:e,a:[this.th,this.ph,this.zoom,this.tgt.x,this.tgt.z],b:[n,t.ph??this.ph,t.zoom??1,t.x??0,t.z??0]},this.dirty()}setTime(t){this.t=t;let e=jx(this.date,t,this.P.lat,this.P.lon),n=e.el/Za,s=0;for(;s<Ya.length-2&&n>Ya[s+1].e;)s++;let r=Ya[s],o=Ya[s+1],a=Wc((n-r.e)/(o.e-r.e),0,1),l=f=>r[f].clone().lerp(o[f],a),c=f=>pn(r[f],o[f],a);this.sun.color.copy(l("sun")),this.sun.intensity=c("si"),this.hemi.color.copy(l("sky")),this.hemi.groundColor.copy(l("gr")),this.hemi.intensity=c("hi"),this.r.toneMappingExposure=c("ex"),ie.uNight.value=c("n"),ie.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let h=e.el,u=e.az;if(n<1.2){let f=Wc((1.2-n)/4,0,1);h=pn(Math.max(e.el,.05),.75,f)}h=Math.max(h,.055),this.sun.position.set(Math.sin(u)*Math.cos(h),Math.sin(h),-Math.cos(u)*Math.cos(h)).multiplyScalar(this.P.R*2.7),this.night=ie.uNight.value,this.dimAll(),this.bg.material.uniforms.a.value.copy(l("c0")).convertLinearToSRGB(),this.bg.material.uniforms.b.value.copy(l("c1")).convertLinearToSRGB(),this.under.material.opacity=1,this.under.material.color.set(n>0?"#5b4c37":"#050c1e"),this.r.shadowMap.needsUpdate=!0,this.o.onTone&&this.o.onTone({top:"#"+l("c0").getHexString(),bottom:"#"+l("c1").getHexString(),dark:n<-.55,el:n}),this.dirty()}dimAll(){this.scene.traverse(t=>{var n;let e=t.material;e&&(t.name.endsWith(":e")&&(e.emissiveIntensity=this.night*2.4),t.name.endsWith(":f")&&(e.emissiveIntensity=this.night*.62),e.envMap&&((n=e.userData).env??(n.env=e.envMapIntensity),e.envMapIntensity=e.userData.env*(1-.86*this.night)))})}resize(t,e,n,s){this.w=t,this.h=e,this.free=s||{x0:0,y0:0,x1:t,y1:e},this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.frameUp(),this.dirty()}wide(){let t=this.free;return t.wide?1:Wc(((t.x1-t.x0)/(t.y1-t.y0)-1.02)/.42,0,1)}view(t){let e=this.site.views[t],n=this.wide(),s=e.tall,r=e.wide;return{th:pn(s.th,r.th,n),ph:pn(s.ph,r.ph,n),zoom:1,x:0,z:0}}frameUp(){let t=this.free,e=this.w,n=this.h,s=this.wide(),r=this.view(this.state),o=this.P.R,[a,l]=this.P.center,c={x:(t.x0+t.x1)/e-1,y:1-(t.y0+t.y1)/n,w:(t.x1-t.x0)/e*2,h:(t.y1-t.y0)/n*2},h=[];for(let d=0;d<28;d++){let m=d/28*6.2832;h.push(new V(Math.cos(m)*o,2,Math.sin(m)*o))}let u=this.site.outline.map(([d,m])=>new V((d-a)*1.045,3,-(m-l)*1.045)),f=(d,m)=>{let v=700,E=null,y=new V;this.cam.projectionMatrix.identity(),this.cam.updateProjectionMatrix();for(let w=0;w<7;w++){this.eye(r.th,r.ph,v,0,0);let M=9,x=-9,S=9,R=-9;for(let D of d)y.copy(D).project(this.cam),M=Math.min(M,y.x),x=Math.max(x,y.x),S=Math.min(S,y.y),R=Math.max(R,y.y);E=[(M+x)/2,(S+R)/2];let T=Math.max((x-M)/(c.w*m),(R-S)/(c.h*m));if(v*=T,Math.abs(T-1)<.002)break}return{d:v,x:c.x-E[0],y:c.y-E[1]}},g=s<1?f(u,.95):null,p=s>0?f(h,.985):null,_=g&&p?{d:Math.exp(pn(Math.log(g.d),Math.log(p.d),s)),x:pn(g.x,p.x,s),y:pn(g.y,p.y,s)}:g||p;this.base=_,!this.touched&&!this.go&&(this.th=r.th,this.ph=r.ph,this.zoom=1,this.tgt.set(0,0,0))}eye(t,e,n,s,r){let o=Math.sin(e),a=Math.cos(e);this.cam.position.set(s+n*o*Math.sin(t),n*a,r+n*o*Math.cos(t)),this.cam.near=Math.max(4,n*a*.35,n-this.P.R*2.7),this.cam.far=n+this.P.R*3.8,this.cam.updateProjectionMatrix(),this.cam.lookAt(s,0,r),this.cam.updateMatrixWorld()}place(){this.eye(this.th+this.swA,this.ph,this.base.d/this.zoom,this.tgt.x,this.tgt.z);let t=1/Math.max(1,this.zoom),e=this.cam.projectionMatrix.elements;e[8]-=this.base.x*(.35+.65*t),e[9]-=this.base.y*(.35+.65*t),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}pick(t,e){let n=new V(t/this.w*2-1,1-e/this.h*2,.5).unproject(this.cam).sub(this.cam.position);if(n.y>-1e-4)return null;let s=-this.cam.position.y/n.y;return{x:this.cam.position.x+n.x*s,z:this.cam.position.z+n.z*s}}markLabels(){let t=this.site.keys[this.state];this.labels.forEach(e=>{let n=e.m.includes("all")||e.m.includes(this.dims?"dim":t);n!==e.on&&(e.on=n,e.el.classList.toggle("on",n))}),this.spreadNow=!0}spread(){this.spreadNow=!1;let t=[],e=this.labels.filter(n=>n.on&&!n.out&&n.x!=null).sort((n,s)=>s.y-n.y);for(let n of e){let s=n.w||(n.w=n.el.firstElementChild.offsetWidth),r=0;for(let o=0;o<5;o++){let a=n.y-40-r,l=t.find(c=>Math.abs(c.x-n.x)<(c.w+s)/2+6&&Math.abs(c.c-a)<32);if(!l)break;r=n.y-40-l.c+32.5}r=Math.round(r),t.push({x:n.x,w:s,c:n.y-40-r}),n.up!==r&&(n.up=r,n.el.style.setProperty("--l",r+"px"))}}setDims(t){this.dims=t,this.line.visible=!0,this.markLabels(),this.dirty()}dirty(){this.need=!0,this.onNeed&&this.onNeed()}frame(t,e=!0){let n=!1;if(ie.uTime.value+=t,this.tr){let r=this.tr;r.t=Math.min(1,r.t+t/2.5);let o=1-(1-r.t)**1.7;ie.uRing.value=o*(this.maxRing+36*this.K),ie.uGlow.value=Math.min(1,r.t*8)*(1-r.t**4),this.r.shadowMap.needsUpdate=!0,r.t>=1&&this.finish(),n=!0}if(this.go){let r=this.go;r.t=Math.min(1,r.t+t/r.d);let o=qx(r.t),a=l=>pn(r.a[l],r.b[l],o);if(this.th=a(0),this.ph=a(1),this.zoom=Math.exp(pn(Math.log(r.a[2]),Math.log(r.b[2]),o)),this.tgt.set(a(3),0,a(4)),r.base){let[l,c]=r.base;this.base={d:Math.exp(pn(Math.log(l.d),Math.log(c.d),o)),x:pn(l.x,c.x,o),y:pn(l.y,c.y,o)}}r.t>=1&&(this.go=null),n=!0}Math.abs(this.vx)>1e-4&&!this.drag&&(this.th+=this.vx*t,this.vx*=Math.exp(-t*4.2),n=!0);let s=this.auto&&!this.drag&&!this.go&&e?1:0;if(this.sway+=(s-this.sway)*Math.min(1,t*.9),s&&(this.swT+=t),this.swA=this.sway*.17*Math.sin(this.swT*.24),e&&(this.moveCars(t),n=!0),this.place(),this.r.render(this.scene,this.cam),this.need=!1,this.labels.length){let r=new V;for(let o of this.labels){if(!o.on)continue;r.copy(o.p).project(this.cam);let a=(r.x+1)/2*this.w,l=(1-r.y)/2*this.h,c=r.z>1||a<4||a>this.w-4||l<this.free.y0+44||l>this.free.y1+30;o.el.classList.toggle("off",c),o.el.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,o.x=a,o.y=l,o.out=c}(this.spreadNow||(this.nf=(this.nf||0)+1)%14===0)&&this.spread()}return this.north&&(this.north.style.transform=`rotate(${((this.th+this.swA)/Za).toFixed(1)}deg)`),n}};function ld(i){let t=new Cn(new Uint8Array([i,128,i,255]),1,1,He);return t.magFilter=t.minFilter=Me,t.needsUpdate=!0,t}function cd(i){let t=new ke;return t.setAttribute("position",new $t(i.p,3)),t.setAttribute("normal",new $t(i.n,3)),t.setAttribute("color",new $t(i.c,3)),t}function Qx(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{L:t[t.length-1],at(e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=i[n-1],r=i[n],o=t[n]-t[n-1],a=(e-t[n-1])/o;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,(r[0]-s[0])/o,(r[1]-s[1])/o]}}}function mn(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function t1(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/(n*n+s*s||1)));return Math.hypot(i[0]-t[0]-r*n,i[1]-t[1]-r*s)}var gn=(i,t,e)=>{let n=1e9;for(let s=0;s<t.length-(e?0:1);s++)n=Math.min(n,t1(i,t[s],t[(s+1)%t.length]));return n};function $e(i,t,e,n,s){let r=[],o=0;for(;r.length<e&&o++<e*40;){let a=[i.r(t[0],t[2]),i.r(t[1],t[3])];s(a)&&(r.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<n)||r.push(a))}return r}function me(i,t,e=0,n=0){let s=[],r=n;for(let o=0;o<i.length-1;o++){let[a,l]=[i[o],i[o+1]],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=(l[0]-a[0])/c,u=(l[1]-a[1])/c,f=r;for(;f<c;f+=t)s.push([a[0]+h*f-u*e,a[1]+u*f+h*e,h,u]);r=f-c}return s}var Nr=(i,t,e,n,s=1,r=30,o=.16)=>{let a=ue(s),l=a()*6,c=a()*6;return Array.from({length:r},(h,u)=>{let f=u/r*Math.PI*2,g=1+o*Math.sin(2*f+l)+o*.6*Math.sin(3*f+c);return[i+Math.cos(f)*e*g,t+Math.sin(f)*n*g]})},Ki=(i,t,e,n=36)=>Array.from({length:n},(s,r)=>[i+Math.cos(r/n*6.28319)*e,t+Math.sin(r/n*6.28319)*e]),ri=(i,t=6)=>{let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=c*c,u=h*c;e.push([0,1].map(f=>.5*(2*r[f]+(o[f]-s[f])*c+(2*s[f]-5*r[f]+4*o[f]-a[f])*h+(3*r[f]-s[f]-3*o[f]+a[f])*u)))}}return e.push(i[i.length-1]),e},Or=(i,t)=>{let e=i.length,n=i.reduce((r,o,a)=>r+o[0]*i[(a+1)%e][1]-i[(a+1)%e][0]*o[1],0),s=n>0?1:-1;return i.map((r,o)=>{let a=i[(o+e-1)%e],l=i[(o+1)%e],c=(g,p)=>{let _=Math.hypot(p[0]-g[0],p[1]-g[1]);return[-(p[1]-g[1])/_*s,(p[0]-g[0])/_*s]},h=c(a,r),u=c(r,l),f=t/Math.max(.35,1+h[0]*u[0]+h[1]*u[1]);return[r[0]+(h[0]+u[0])*f,r[1]+(h[1]+u[1])*f]})};function Ht(i,t,e,n,s="#F2F2F0",r){i.at(t,e,n,o=>{let a=C("#23262B"),l=C(s),c=.3;if(r){o.box(-.4,0,4.6,2.1,2.5,C("#F3F2EE"),{y:.75}),o.box(2.75,0,1.5,2,1.9,l,{y:.45}),o.box(3.35,0,.35,1.8,.75,a,{y:1.5});for(let p of[-1.8,2.6])for(let _ of[-1,1])o.box(p,_*.92,.85,.28,.85,a);return}o.box(0,0,4.35,1.78,.62,l,{y:c});let h=[[-1.55,.92],[-1,1.42],[.55,1.42],[1.25,.92]],u=.8,f=.68,g=h.map(([p,_])=>[p,_>1?f:u,_]);for(let p of[-1,1])o.face("m",g.map(([_,d,m])=>[_,p*d,m]),a,[0,0,1]);for(let p=0;p<3;p++)o.face("m",[[g[p][0],-g[p][1],g[p][2]],[g[p+1][0],-g[p+1][1],g[p+1][2]],[g[p+1][0],g[p+1][1],g[p+1][2]],[g[p][0],g[p][1],g[p][2]]],p===1?l:a,[0,0,.5]);for(let p of[-1.35,1.35])for(let _ of[-1,1])o.box(p,_*.82,.62,.2,.6,a)})}var ud="#93B269",dd="#E9E1D2",Ls="#B98C62",an="#F8F6F1",Se="#A77B53",$i="#3E4247",Ln="#2C3B44";function fd(i,t,e,n,s){i.obj(t,e),i.box(t,e,n+1.6,s+1.6,.22,C("#F1ECE1")),i.patch([[t-n/2,e-s/2],[t+n/2,e-s/2],[t+n/2,e+s/2],[t-n/2,e+s/2]],.24,C("#2F98AB"),{mat:"w"})}function Ri(i,t,e,n,s,r){i.obj(t,e),i.prism(Nr(t,e,n+.9,s+.9,r),.14,C("#D9CFB8"),{mat:"m",topMat:"gnd",y:0}),i.patch(Nr(t,e,n,s,r),.17,C("#3E716C"),{mat:"w"})}function pd(i,t,e,n){i.at(t,e,n,s=>{s.box(0,0,1.9,.7,.32,C("#FBFAF6"),{y:.12}),s.box(-.75,0,.5,.7,.55,C("#FBFAF6"),{y:.3})})}function Ur(i,t,e,n="#FBF8F0"){i.obj(t,e),i.box(t,e,.1,.1,2.5,C("#CFC9BE")),i.cyl(t,e,1.7,.05,2.4,3.05,C(n),{n:8,cap:!1})}function Ns(i,t,e,n,s){i.obj(t,e),i.box(t,e,n,s,.35,C(Ls));for(let r of[-1,1])for(let o of[-1,1])i.box(t+r*(n/2-.35),e+o*(s/2-.35),.24,.24,2.9,C(Se));i.hip(t,e,n,s,2.9,4.9,{roof:C($i),over:.8,edge:C("#2F3236"),soffit:C(Se)}),i.glow(t,e,6)}function Nn(i,t,e){i.obj(t,e),i.box(t,e,.12,.12,.75,C("#4A4D50")),i.box(t,e,.22,.22,.2,C("#FFE9C4"),{y:.75,mat:"e"}),i.glow(t,e,3.6,.12,.26)}function Us(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=s.w||9,a=s.d||13.5,l=C(an),c=C(s.roof||$i);r.obj(0,0),r.box(-.8,0,o+4.2,a+1.6,.35,C("#E7DFD0")),r.box(-o/2-1.5,0,2.7,a-1,.4,C(Ls)),r.gable(0,0,o,a,3.5,6.3,{axis:"v",y:.35,wall:l,roof:c,over:1,overEnd:.8,soffit:C(Se),edge:C("#2F3236")}),r.box(-o/2-.02,.4,.12,a-3,2.45,C(Ln),{y:.45,mat:"g"});for(let h=0;h<5;h++)r.box(-o/2-.06,.4-(a-3)/2+h*(a-3)/4,.16,.12,2.5,C("#4B4E52"),{y:.42});for(let h of[-1,1])r.box(0,h*a/2,o*.42,.12,2.2,C(Ln),{y:.6,mat:"g"});r.box(o/2,-a*.2,.12,2.6,1.3,C(Ln),{y:1.5,mat:"g"}),r.box(o/2,a*.24,.12,2.6,1.3,C(Ln),{y:1.5,mat:"g"}),r.gable(-o/2-1.5,0,3,a-1,2.95,3.3,{axis:"v",walls:!1,roof:c,over:.1,soffit:C(Se),edge:C("#2F3236")});for(let h of[-1,-.33,.33,1])r.box(-o/2-2.8,h*(a/2-.7),.18,.18,2.9,C(Se));r.glow(-o/2-2,0,8)})}var Br=(i,t,e,n,s,r,o)=>i.in(i.f.sub(t,e,n).sub(-s,-r),o);function md(i,t,e,n=0){Br(i,t,e,n,75,50,s=>{let r=C(an),o=C("#FDFCF8"),a=C(Ln),l=C(Se);s.obj(75,50),s.box(76,50,19,35,.4,C("#E9E2D4")),s.box(75,50,12,30,3.3,r,{y:.4}),s.box(80.4,38.5,9,9,3.3,r,{y:.4}),s.box(80.4,38.5,11,11,.36,o,{y:3.7}),s.box(75,50,15.4,33.4,.38,o,{y:3.7}),s.box(75.6,47,10.4,21,3.1,l,{y:4.08}),s.box(75.6,47,13.2,24,.36,o,{y:7.18}),s.box(75.6,47,12.2,23,.05,C("#DAD3C6"),{y:7.54});for(let c of[40,44.5,49])s.box(77.8,c,2.2,2.2,.34,C("#F4F1EA"),{y:7.56,topMat:"g",top:C("#7E95A3")});s.box(72.4,54.5,3,4,.5,C("#C9C3B8"),{y:7.56}),s.box(80.4,38.5,10,10,.05,C("#DAD3C6"),{y:4.06}),s.box(75,61.6,14.2,8.6,.05,C("#DAD3C6"),{y:4.08}),s.box(68.98,44,.14,13,2.5,a,{y:.7,mat:"g"}),s.box(68.98,59.5,.14,8,2.5,a,{y:.7,mat:"g"}),s.box(81.05,54,.14,19,2.7,a,{y:.6,mat:"g"}),s.box(70.36,47,.14,16,2.1,a,{y:4.6,mat:"g"}),s.box(80.84,47,.14,17,2.3,a,{y:4.5,mat:"g"});for(let c=0;c<17;c++)s.box(70.1,39.6+c*.95,.24,.12,2.9,C("#8F6845"),{y:4.15});for(let c=0;c<8;c++)s.box(81.16,45+c*2.6,.16,.14,2.8,C("#4B4E52"),{y:.5});for(let c of[35.1,64.9])s.box(75,c,6,.14,2.3,a,{y:.8,mat:"g"});s.box(65.4,51,5.4,7.4,.3,o,{y:3.3});for(let c of[-1,1])s.box(63.4,51+c*3.2,.3,.3,3.3,l);s.box(69,51,.3,2.4,2.7,l,{y:.4}),s.glow(64,51,9),s.box(88,50,8.6,30,.36,C(Ls)),s.glow(84,54,13),fd(s,97.4,50,7.4,21),s.glow(97.4,50,14);for(let c=0;c<4;c++)s.obj(89.6,42+c*5),pd(s,89.8,41+c*5.2,0);Ur(s,89.4,43.6),Ur(s,89.4,54)})}function gd(i,t,e,n=0){Br(i,t,e,n,76,46,s=>{let r=C("#3A3E43"),o=C(Se),a=C(Ln),l=C(an);s.obj(76,46),s.box(77,46,16,37,.45,C("#E9E2D4")),s.gable(76,44,10.5,31,3.9,9.2,{axis:"v",y:.45,wall:o,roof:r,over:.7,overEnd:1.5,soffit:C("#C79B70"),edge:C("#2A2D31")});for(let c of[-1,1]){let h=44+c*15.56;s.face("g",[[71.6,h,.6],[80.4,h,.6],[80.4,h,4],[76,h,8.5],[71.6,h,4]],a,[76,44,3]);for(let u of[71.6,73.8,76,78.2,80.4])s.box(u,h+c*.05,.14,.14,u===76?8.3:Math.abs(u-76)>4?3.6:6,C("#4B4E52"),{y:.45})}s.box(81.3,42,.14,21,2.9,a,{y:.6,mat:"g"});for(let c=0;c<9;c++)s.box(81.4,32+c*2.5,.16,.14,3,C("#4B4E52"),{y:.5});s.box(70.72,40,.14,9,1.6,a,{y:1.7,mat:"g"}),s.box(70.72,52,.14,4.6,2.8,a,{y:.5,mat:"g"}),s.gable(87,63,19,8.5,3.6,7.6,{axis:"u",y:.3,wall:l,roof:r,over:.7,overEnd:1.1,soffit:C("#C79B70"),edge:C("#2A2D31")}),s.box(87,63,18,9.5,.3,C("#E9E2D4")),s.box(87,58.7,14,.14,2.7,a,{y:.5,mat:"g"}),s.face("g",[[96.56,60,.6],[96.56,66,.6],[96.56,66,3.6],[96.56,63,6.6],[96.56,60,3.6]],a,[87,63,3]),s.box(78.6,50,1.2,1.6,10.4,C("#B9B1A4")),s.box(87,42.5,11.6,29,.42,C(Ls)),s.glow(85,44,16),s.glow(76,28,10),fd(s,95.5,41,5,24),s.glow(95.5,41,14);for(let c=0;c<3;c++)pd(s,89.6,34+c*4.6,0);Ur(s,89,50.5),Ur(s,89,36.4)})}function xd(i,t,e,n=0){Br(i,t,e,n,22,70,s=>{s.obj(20,69),s.box(20,69,20,25,.25,C("#E9E2D4")),s.gable(22,70,12,19,4.1,8,{axis:"v",y:.25,wall:C(an),roof:C($i),over:.7,soffit:C(Se),edge:C("#2F3236")}),s.box(15.96,70,.14,15,3,C(Ln),{y:.5,mat:"g"});for(let r=0;r<7;r++)s.box(15.9,63+r*2.33,.18,.16,3.1,C(Se),{y:.4});for(let r of[-1,1])s.box(22,70+r*9.55,6,.14,4.6,C(Ln),{y:.5,mat:"g"});s.box(12.4,70,6.4,18,.2,C(Se),{y:3.2});for(let r of[61.6,66,70.4,74.8,78.4])s.box(9.6,r,.2,.2,3.2,C(Se));s.glow(12,70,13);for(let[r,o]of[[7,60.5],[7,66],[7,78]])Ur(s,r,o,"#EBD9A8");s.box(33,72,6,9,3,C(an),{top:C("#E5DECF")})})}function _d(i,t,e,n=0){Br(i,t,e,n,150.5,70,s=>{s.obj(149.5,69),s.box(149,69,24,24,.2,C("#D9D2C3")),s.gable(150.5,70,15,19,5.2,7.2,{axis:"v",y:.2,wall:C(an),roof:C("#EDEBE4"),over:.8,edge:C("#D5D1C7")});for(let r=0;r<3;r++)s.box(142.96,64+r*6,.12,4,3.6,C("#6D8B57"),{y:.25});for(let r of[-1,1])for(let o=0;o<4;o++)for(let a=0;a<2;a++){let l=1+a*3.2,c=l+2.9,h=f=>7.2-f*2/7.5+.16,u=62.4+o*4.3;s.face("m",[[150.5+r*l,u,h(l)],[150.5+r*c,u,h(c)],[150.5+r*c,u+3.9,h(c)],[150.5+r*l,u+3.9,h(l)]],C("#2B4473"),[150.5,u+2,0]);for(let f of[1.3,2.6])s.face("m",[[150.5+r*l,u+f-.04,h(l)+.03],[150.5+r*c,u+f-.04,h(c)+.03],[150.5+r*c,u+f+.04,h(c)+.03],[150.5+r*l,u+f+.04,h(l)+.03]],C("#8FA3C6"),[150.5,u+2,0])}})}function vd(i,t,e,n=0){Br(i,t,e,n,113.3,26,s=>{for(let r=0;r<4;r++){let o=102.5+r*7.2;s.obj(113,26),s.gable(o,26,7.2,36,3.6,5.4,{axis:"v",wall:C("#F6FAF8"),roof:C("#F6FAF8"),roofMat:"f",wallMat:"f",over:0,overEnd:0,th:.05,edge:C("#F4F4F0"),soffit:C("#F4F4F0"),endMat:"f"});for(let a=0;a<=9;a++){let l=8+a*4;s.bar([o-3.6,l,3.6],[o,l,5.4],.1,C("#FBFBF8")),s.bar([o+3.6,l,3.6],[o,l,5.4],.1,C("#FBFBF8")),s.box(o-3.6,l,.12,.12,3.6,C("#FBFBF8")),r===3&&s.box(o+3.6,l,.12,.12,3.6,C("#FBFBF8"))}for(let a=0;a<3;a++)s.box(o-2.2+a*2.2,26,1.3,33.5,.95,C("#EFEFEA"),{topMat:"gnd",top:C(["#86B34A","#A4C95A","#739F3F"][(r+a)%3])})}})}function yd(i,t,e,n=0,s=0,r=26.4){i.at(t,e,n,o=>{o.obj(0,0),o.patch([[-4,-r/2+.2],[4,-r/2+.2],[4,r/2-.2],[-4,r/2-.2]],.07,C("#B79A78"),{kind:4});for(let a=0;a<4;a++)o.box(-2.85+a*1.9,0,1.15,r-2,.55,C("#8B6B4C"),{topMat:"gnd",top:C(["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B"][(s+a)%5])});o.tunnel(0,0,8.2,r,4.3,1.5,C("#FBFCFA"))})}function Ka(i,t,e,n=1.9,s=4.4,r="#D7DBDD"){i.obj(t,e),i.cyl(t,e,n,n,0,s,C(r),{n:20}),i.cyl(t,e,n,.2,s,s+n*.37,C("#C5CACD"),{n:20})}var e1={wall:"#F4EEE2",wall2:"#EFE8DA",roof:"#FBF8F0",roof2:"#EAE3D4",road:"#D8CFC0",verge:"#E3DBCD",line:"#FBF8F1",ground:"#EDE6D8",field:"#DDDFC9",field2:"#E2E0CC",water:"#D3DCD6",pole:"#DED5C5"},hd=(i,t)=>i.map((e,n,s)=>{let r=s[Math.min(n+1,s.length-1)],o=s[Math.max(0,n-1)],a=Math.hypot(r[0]-o[0],r[1]-o[1]);return[e[0]-(r[1]-o[1])/a*t,e[1]+(r[0]-o[0])/a*t]});function $a(i,t){let[e,n]=t.center,s=t.R,r=e1,o=C(r.wall),a=C(r.wall2),l=ue(t.seed||5),c=s/170;i.obj(e,n),i.patch(Ki(e,n,s+.6,120),0,C(t.ground||r.ground),{kind:0,mat:"gnd"}),(t.fields||[]).forEach((p,_)=>i.patch(p.p,.03+_*.002,C(p.c||r.field),{kind:p.kind??3}));for(let p of t.water||[])i.patch(p,.05,C(r.water),{mat:"gnd"});for(let p of t.roads||[]){p.verge!==0&&i.strip(p.l,p.w+(p.verge||1.8),.06,C(r.verge)),i.strip(p.l,p.w,.09,C(p.c||r.road)),p.median&&i.strip(p.l,p.median,.1,C("#F3EDE1"),{h:.22,mat:"m"});for(let _ of p.dash||[])for(let[d,m,v,E]of me(p.l,7.5*c,_))i.in(new i.f.constructor([d,m],[v,E],[-E,v]),y=>y.patch([[-1.4*c,-.09*c],[1.4*c,-.09*c],[1.4*c,.09*c],[-1.4*c,.09*c]],.125,C(p.dashC||r.line)));for(let _ of p.edge||[])i.strip(hd(p.l,_),.15*c,.125,C(r.line))}for(let p of t.rails||[]){i.strip(p,4.6,.07,C("#DCD3C3"));for(let _ of[-.55,.55])i.strip(hd(p,_),.2,.16,C("#B8AE9D"),{h:.12,mat:"m"})}let h=(p,_,d,m,v)=>{let E=v*Math.PI/180,y=Math.cos(E),w=Math.sin(E),M=()=>{let R=0;for(let T of[-1,1])for(let D of[-1,1])R=Math.max(R,Math.hypot(p+y*T*d/2-w*D*m/2-e,_+w*T*d/2+y*D*m/2-n));return R},x=d,S=m;for(;M()>s-2.2*c;){let R=(p-e)*y+(_-n)*w,T=-(p-e)*w+(_-n)*y;if((Math.abs(R)>=Math.abs(T)?d>x*.45:m<=S*.45)?(d-=.8,p-=y*.4*Math.sign(R),_-=w*.4*Math.sign(R)):(m-=.8,p+=w*.4*Math.sign(T),_-=y*.4*Math.sign(T)),d<x*.4||m<S*.4)return null}return[p,_,d,m]},u=[];for(let[p,_,d,m,v,E,y,w]of t.houses||[]){let M=h(p,_,d,m,E||0);if(!M)continue;let[x,S,R,T]=M,D=C(w?r.roof2:r.roof);u.push([x,S,Math.hypot(R,T)/2+2]),i.at(x,S,E||0,F=>{F.obj(0,0),y?F.gable(0,0,R,T,v,v+y,{axis:R>T?"u":"v",wall:o,roof:D,over:.5,edge:a,rib:1.2}):F.box(0,0,R,T,v,o,{top:D})})}let f=[...(t.roads||[]).map(p=>[p.l,p.w/2+3]),...(t.rails||[]).map(p=>[p,4])];for(let p of t.trees||[]){let _=m=>Math.hypot(m[0]-e,m[1]-n)<s-4*c&&!mn(t.outline,m[0],m[1])&&gn(m,t.outline,!0)>(p.off??4)&&f.every(([v,E])=>gn(m,v)>E)&&!u.some(v=>Math.hypot(m[0]-v[0],m[1]-v[1])<v[2])&&(!p.in||mn(p.in,m[0],m[1]))&&!(p.not||[]).some(v=>mn(v,m[0],m[1])),d=p.box||(p.in?[Math.min(...p.in.map(m=>m[0])),Math.min(...p.in.map(m=>m[1])),Math.max(...p.in.map(m=>m[0])),Math.max(...p.in.map(m=>m[1]))]:[e-s,n-s,e+s,n+s]);for(let m of $e(l,d,p.n,p.gap||7,_))i.tree((p.lod||"ctx")+"-"+l.pick(p.t||["broad","tall","round"]),m[0],m[1],l.r(...p.s||[.85,1.25]),Ci.ctx)}let g=C(r.pole);for(let p of t.poles||[])for(let[_,d,m,v]of me(p.l,p.step||28,p.off||5,8))Math.hypot(_-e,d-n)>s-3||(i.obj(_,d),i.box(_,d,.32,.32,p.h||9,g),i.bar([_-v*1.1,d+m*1.1,(p.h||9)-.7],[_+v*1.1,d-m*1.1,(p.h||9)-.7],.16,g))}function xn(i,t,e,n,s,r,o){let a=t.length,l=o?a:a-1;for(let c=0;c<l;c++){let h=t[c],u=t[(c+1)%a],f=Math.hypot(u[0]-h[0],u[1]-h[1]),g=Math.max(1,Math.round(f/12));for(let p=0;p<g;p++){let _=[h[0]+(u[0]-h[0])*p/g,h[1]+(u[1]-h[1])*p/g],d=[h[0]+(u[0]-h[0])*(p+1)/g,h[1]+(u[1]-h[1])*(p+1)/g];i.obj((_[0]+d[0])/2,(_[1]+d[1])/2),i.strip([_,d],n,0,C(s),{h:e,mat:"m",top:C(r||s)})}}}function Xe(i,t,e,n,s,r=[.85,1.12],o){for(let a of me(t,e,0,e/2))i.tree(s.pick(n),a[0],a[1],s.r(...r),o)}function Ii(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??2.7,c=o.ridge??l+s*.2,h=C(o.post||"#D9D4CA"),u=C("#CFC9BE");a.obj(0,0),a.box(0,0,n,s,.22,u),a.gable(0,0,n,s,l,c,{axis:"u",walls:!1,roof:C(o.roof||"#C9CDCF"),vary:o.vary&&o.vary.map(d=>C(d)),sheet:o.sheet||3,over:.9,overEnd:.6,th:.1,edge:C(o.edge||o.roof||"#B9BDBF"),soffit:C("#8B8780")});let f=o.wall==="shut",g=C(f?o.side||"#E6E2D8":o.net||"#57544D"),p=f?.9:.75;for(let d of[-1,1])a.box(0,d*(s/2-.2),n-.4,.14,p,C(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&a.box(0,d*(s/2-.2),n-.4,.06,l-p-.25,g,{y:.2+p});for(let d of[-1,1]){let m=d*(n/2-.2),v=s/2-.2;a.box(m,0,.14,s-.4,p,C(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&(a.box(m,0,.06,s-.4,l-p-.2,g,{y:.2+p}),a.face("m",[[m+d*.04,-v,l],[m+d*.04,v,l],[m+d*.04,0,c-.15]],C(o.gable||"#B8A88E"),[0,0,l])),a.box(m+d*.05,0,.1,2.6,Math.min(2.3,l-.3),C("#8F877A"),{y:.2})}let _=Math.max(2,Math.round(n/4.2));for(let d=0;d<=_;d++)for(let m of[-1,1])a.box(-n/2+.2+(n-.4)*d/_,m*(s/2-.12),.2,.2,l,h);if(o.vent){let d=Math.round(n/5);for(let m=0;m<d;m++)a.box(-n/2+(m+.5)*n/d,0,1.5,.9,.42,C(o.vent===!0?"#F1EFE9":o.vent),{y:c-.12})}if(o.ridgeCap&&a.box(0,0,n*.94,1.5,.4,C(o.ridgeCap),{y:c-.1}),o.fans)for(let d of[-1,0,1])a.box(n/2+.15,d*s*.27,.3,1.5,1.5,C("#8E9498"),{y:.7});o.solar&&Md(a,n,s,l,c,o.solar===2?[-1,1]:[o.solar===-1?-1:1]),a.glow(0,0,s*.8,.12,.12)})}function Md(i,t,e,n,s,r){let o=e/2,a=c=>s-(s-n)*c/o+.16,l=Math.floor((t-2)/4.4);for(let c of r)for(let h=0;h<l;h++)for(let[u,f]of[[o*.14,o*.5],[o*.56,o*.92]]){let g=-t/2+1+(t-2-l*4.4)/2+h*4.4,p=g+4.1;i.face("m",[[g,c*u,a(u)],[p,c*u,a(u)],[p,c*f,a(f)],[g,c*f,a(f)]],C("#2B4473"),[0,0,0]),i.face("m",[[(g+p)/2-.05,c*u,a(u)+.03],[(g+p)/2+.05,c*u,a(u)+.03],[(g+p)/2+.05,c*f,a(f)+.03],[(g+p)/2-.05,c*f,a(f)+.03]],C("#8FA3C6"),[0,0,0])}}function oi(i,t,e,n="#E3E6E7"){i.obj(t,e);for(let s of[-1,1])for(let r of[-1,1])i.box(t+s*.8,e+r*.8,.14,.14,2.2,C("#9A9FA2"));i.cyl(t,e,.25,1.35,1.3,3,C(n),{n:14,cap:!1}),i.cyl(t,e,1.35,1.35,3,6.6,C(n),{n:14}),i.cyl(t,e,1.35,.15,6.6,7.4,C("#CFD3D5"),{n:14})}function _n(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??5,c=o.ridge??l+s*.13;a.obj(0,0),a.box(0,0,n+1,s+1,.2,C("#D5CFC4")),a.gable(0,0,n,s,l,c,{axis:o.axis||"u",y:.2,wall:C(o.wall||"#EDEAE2"),roof:C(o.roof||"#E6E8E8"),vary:o.vary&&o.vary.map(u=>C(u)),over:o.over??.7,edge:C(o.edge||o.roof||"#D2D5D5"),end:o.end&&C(o.end)});let h=o.doors??2;for(let u=0;u<h;u++)a.box(-n/2+(u+.5)*n/h,-s/2-.04,Math.min(4,n/h*.6),.1,Math.min(3.6,l-.8),C(o.door||"#8D9499"),{y:.2});o.solar&&Md(a,n,s,l,c,o.solar===2?[-1,1]:[1])})}function Xc(i,t,e,n,s,r={}){let o=r.w||5.4,a=r.d||12,l=r.floors||3,c=3.3;i.at(t,e,s,h=>{h.obj(0,0);let u=n*o;h.box(0,-a/2-1.6,u,3.2,.16,C("#DDD6C9"));for(let f=0;f<n;f++){let g=-u/2+(f+.5)*o,p=C((r.tones||["#F7F4ED","#EFE8DB","#F7F4ED","#E3D9C8"])[f%(r.tones?r.tones.length:4)]),_=l*c+.3;h.box(g,0,o-.06,a,_,p),h.box(g,-a/2-.03,o-.9,.1,2.5,C(Ln),{y:.25,mat:"g"}),h.box(g,-a/2-.75,o-.3,1.5,.14,C(["#A77B53","#4C5A63","#C9A961","#6D8B57"][(f+(r.seed||0))%4]),{y:2.95});for(let d=1;d<l;d++)for(let m of[-1,1])h.box(g,m*(a/2+.02),o*.62,.1,1.7,C(Ln),{y:d*c+.75,mat:"g"}),m<0&&h.box(g,-a/2-.35,o*.72,.7,.12,p,{y:d*c+.35});h.box(g,0,o-.7,a-.7,.06,C("#D6CFC2"),{y:_}),h.box(g+o*.18,a*.22,1.5,1.2,.9,C("#E9E6DF"),{y:_}),f%3===1&&h.box(g-o*.12,-a*.12,2.6,3.4,.12,C("#2B4473"),{y:_+.25}),f<n&&h.box(-u/2+f*o,0,.22,a+.3,_+.45,C("#FBF9F4"))}h.box(u/2,0,.22,a+.3,l*c+.75,C("#FBF9F4")),h.glow(-u/4,-a/2-2,9,.18,.4),h.glow(u/4,-a/2-2,9,.18,.4)})}function Sd(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=C(s.wall||an),a=C(s.roof||$i),l=C(Ln);r.obj(0,0),r.box(0,0,10.6,9.4,.3,C("#E2DACB")),r.box(-.6,0,8,8,3.1,o,{y:.3}),r.gable(-.6,0,8,8,6.3,8.6,{axis:s.axis||"v",y:3.4,wall:s.upper?C(s.upper):o,roof:a,over:.6,soffit:C(Se),edge:C("#2F3236")}),r.box(5,-.4,3.6,6.6,.24,a,{y:2.7});for(let c of[-1,1])r.box(6.5,-.4+c*3,.18,.18,2.7,C(Se));Ht(r,5,-.6,90,s.car||"#DAD7D0"),r.box(-1.6,-4.02,3.6,.1,2.2,l,{y:.5,mat:"g"}),r.box(1.9,-4.02,1.1,.12,2.2,C(Se),{y:.35});for(let c of[-2.6,1.2])for(let h of[-1,1])r.box(c,h*4.02,1.9,.1,1.4,l,{y:4.1,mat:"g"});r.box(-.6,4.02,4.4,.1,2.2,l,{y:.5,mat:"g"}),r.box(-4.62,.4,.1,2.4,1.3,l,{y:4.2,mat:"g"}),r.glow(0,-6,7,.12,.4)})}var zr=[[9.73,3.34],[0,6.12],[9.73,75.22],[50.89,71.33],[60.9,136.67],[75.36,131.67],[233.86,87.73],[203.13,4.17],[49.91,47.83],[31,17.8],[19.05,0]],qi=new Zi([203.13,4.17],[-.9617,.2741],[.2741,.9617]),bd=([i,t])=>{let e=i-203.13,n=t-4.17;return[e*-.9617+n*.2741,e*.2741+n*.9617]},ai=zr.map(bd),Ue={center:[117,70],R:170,dir:[.2741,-.9617],lat:13.8037,lon:100.2726,gate:qi.p(-3,52),hwy:[[-152,199.6],[-40,195.6],[48,192],[150,186.2],[248,180],[373,173.4]],front:[[250.8,172],[246,140],[241.4,104],[238.6,85.6],[231.2,65],[220.8,36.6],[208.5,2.8],[196,-30],[183,-62],[170,-94]]},qa=i=>Or(ai,i);function Ed(i){let t=C("#F4EEE2"),e=C("#EFE8DA"),n=C("#FBF8F0"),s=C("#EAE3D4"),r=C("#D8CFC0"),o=C("#FBF8F1"),a=ue(5),l=Ue.R,c=Ue.center[0],h=Ue.center[1],u=96,f=Ki(c,h,l+.6,u);i.obj(c,h),i.patch(f,0,C("#EDE6D8"),{kind:0,mat:"gnd"}),i.patch([[62.5,140],[77,135.4],[236.6,91.4],[244.5,142],[246.5,168.5],[150,174.4],[66,178.6],[54,160]],.03,C("#DDDFC9"),{kind:3}),i.patch([[236,52],[300,74],[300,-20],[222,-4],[219,6]],.03,C("#E2E0CC"),{kind:3}),i.patch([[-60,178],[40,176],[40,80],[8,78],[-3,6],[-60,-10]],.03,C("#DCDFCA"),{kind:3}),i.patch([[-10,-4],[22,-3],[60,-20],[110,-44],[110,-110],[-10,-110]],.03,C("#DCDFCA"),{kind:3}),i.patch([[95,206],[250,199],[250,250],[95,250]],.03,C("#DDE0CB"),{kind:3}),i.strip(Ue.hwy,21,.05,C("#E3DBCD")),i.strip(Ue.hwy,18.6,.09,r),i.strip(Ue.hwy,1.5,.1,C("#F3EDE1"),{h:.22,mat:"m"});for(let R of[-4.95,4.95])for(let[T,D,F,P]of me(Ue.hwy,9,R))i.in(new Zi([T,D],[F,P],[-P,F]),U=>U.patch([[-1.7,-.1],[1.7,-.1],[1.7,.1],[-1.7,.1]],.12,o));for(let R of[-8.7,8.7,-1.3,1.3])i.strip(Ue.hwy.map((T,D,F)=>{let P=F[Math.min(D+1,F.length-1)],U=F[Math.max(0,D-1)],G=Math.hypot(P[0]-U[0],P[1]-U[1]);return[T[0]-(P[1]-U[1])/G*R,T[1]+(P[0]-U[0])/G*R]}),.16,.12,o);i.strip(Ue.front,9.6,.05,C("#E3DBCD")),i.strip(Ue.front,7.8,.085,r);for(let[R,T,D,F]of me(Ue.front,7,0))i.in(new Zi([R,T],[D,F],[-F,D]),P=>P.patch([[-1.3,-.08],[1.3,-.08],[1.3,.08],[-1.3,.08]],.115,C("#F3E3B8")));i.strip([[212,-5],[262,-15],[345,-32]],4.6,.06,C("#E1D8C8"));let g=(R,T,D,F,P,U,G,k,O)=>{let K=(P-F)/k;for(let X=0;X<k;X++)i.in(qi,Z=>{Z.obj((T+D)/2,(F+P)/2),Z.gable((T+D)/2,F+K*(X+.5),D-T,K,U,G,{axis:"u",wall:t,roof:O||n,over:.3,edge:e,rib:1.6})})};g(i,84,155,-24,-5,7.6,9.2,2),g(i,120,166,-42,-30.5,6.6,8.2,1,s),g(i,69,116,-41,-29.5,6.6,8.2,1),g(i,16,65,-40,-28.5,6.2,7.8,1,s),g(i,40,71,-15.5,-5,4.6,5.6,1),i.in(qi,R=>{R.box(76,-14,12,17,5.2,t,{top:s}),R.patch([[4,-23],[40,-23],[40,-4],[4,-4]],.05,C("#E6DECF")),R.patch([[40,-27.5],[150,-28],[150,-25],[40,-24.5]],.05,C("#E6DECF")),R.patch([[94,-46],[172,-47],[172,-58],[94,-56]],.04,C("#D3DCD6"),{mat:"gnd"});for(let T=0;T<8;T++)Ht(R,9+T*3.7,-9.5,90,["#E9E3D7","#F6F2E9","#DDD5C6"][T%3],T%3!==1);R.gable(73,-54,26,10,3.6,5,{axis:"u",wall:t,roof:s,over:.4,edge:e}),R.box(46,-52,14,9,4.6,t,{top:n}),R.gable(30,-53,9,9,4.6,6.4,{axis:"v",wall:t,roof:s,edge:e})});let p=(R,T,D,F,P)=>{let U=P*Math.PI/180,G=Math.cos(U),k=Math.sin(U),O=()=>{let Z=0;for(let et of[-1,1])for(let ot of[-1,1])Z=Math.max(Z,Math.hypot(R+G*et*D/2-k*ot*F/2-c,T+k*et*D/2+G*ot*F/2-h));return Z},K=D,X=F;for(;O()>l-2.2;){let Z=(R-c)*G+(T-h)*k,et=-(R-c)*k+(T-h)*G;if((Math.abs(Z)>=Math.abs(et)?D>K*.45:F<=X*.45)?(D-=.8,R-=G*.4*Math.sign(Z),T-=k*.4*Math.sign(Z)):(F-=.8,R+=k*.4*Math.sign(et),T-=G*.4*Math.sign(et)),D<K*.4||F<X*.4)return null}return[R,T,D,F]},_=(R,T,D,F,P,U,G,k)=>{let O=p(R,T,D,F,U);if(!O)return;let[K,X,Z,et]=O;i.at(K,X,U,ot=>{ot.obj(0,0),G?ot.gable(0,0,Z,et,P,P+G,{axis:Z>et?"u":"v",wall:t,roof:k||n,over:.5,edge:e,rib:1.2}):ot.box(0,0,Z,et,P,t,{top:k||n})})};for(let R=0;R<4;R++)_(212+R*11.83,-32-R*4.35,38,10,4.2,69.8,1.6,R%2?s:n);_(252,98.5,13,15,4.6,-12,1.6),_(277,93,34,13,5,-12,1.8,s),_(265,152,11,12,5.8,-10,2.2),_(279,148,11,14,6,-10,2.2,s),_(262,128,10,9,3.6,-10,1.6),_(50.5,224,34,30,9,-3,0),_(86,230,30,26,7,-3,0,s),_(86,208.5,18,8,4.2,-3,1.6),_(116,211.5,8,12,4,-3,1.6,s),_(130,210,7,11,4.4,-3,1.6),_(146,210.5,10,13,4.4,-3,1.8,s),_(31,170,20,13,5.2,-6,2.4),_(-2,170,18,15,5,-6,2.2,s),_(27,152,13,11,4.6,-6,2),_(1,147,15,14,4.8,-6,2,s),_(-12,118,36,13,4.6,-4,1.8),_(28,119,15,13,4.2,-4,1.8,s),_(-32,176,20,16,5.4,-4,2),_(44,128,12,9,3.6,-6,1.4),_(-40,146,11,9,4,8,1.8),_(-36,36,13,11,4,12,1.8,s);let d=Ue.hwy,m=Ue.front,v=Ci.ctx,E=[[31,170,13],[-2,170,13],[27,152,10],[1,147,12],[-12,118,20],[28,119,11],[-32,176,14],[44,128,9],[-40,146,9],[-36,36,10],[50,224,26],[86,230,24],[86,208,11],[116,211,9],[130,210,8],[146,210,9],[252,98,12],[277,93,20],[265,152,10],[279,148,11],[262,128,8],[212,-32,22],[224,-36,22],[236,-40,22],[248,-45,22]],y=R=>Math.hypot(R[0]-c,R[1]-h)<l-4&&!mn(zr,R[0],R[1])&&gn(R,zr,!0)>4.5&&gn(R,d)>14.5&&gn(R,m)>7.5&&!E.some(T=>Math.hypot(R[0]-T[0],R[1]-T[1])<T[2]),w=R=>bd(R),M=R=>{let[T,D]=w(R);return D<0&&D>-62&&T>0&&T<172};for(let R of $e(a,[-56,-100,62,180],150,6.6,T=>y(T)&&!M(T)&&T[0]<56))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-broad","ctx-round","ctx-palm"]),R[0],R[1],a.r(.85,1.3),v);for(let R of $e(a,[20,-100,176,-30],70,7,T=>y(T)&&!M(T)))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-round"]),R[0],R[1],a.r(.85,1.25),v);let x=[[78,150,15],[101,141,10],[118,160,14],[146,137,11],[160,158,13],[186,125,12],[205,150,15],[228,118,11],[222,163,10],[92,166,9],[176,168,8],[132,124,7],[232,140,8]];for(let R of $e(a,[60,92,244,176],210,3.1,T=>y(T)&&T[1]>90&&T[0]<242&&x.some(D=>Math.hypot(T[0]-D[0],(T[1]-D[1])*1.4)<D[2]*a.r(.55,1))))i.tree(a()<.24?"ctx-round":"ctx-bush",R[0],R[1],a.r(1.1,2.2),v);for(let R of $e(a,[236,-20,290,86],34,7,T=>y(T)))i.tree(a.pick(["ctx-bush","ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.2),v);for(let R of $e(a,[240,86,290,172],26,7.5,T=>y(T)))i.tree(a.pick(["ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.05),v);for(let R of $e(a,[90,200,250,240],34,7.5,T=>y(T)))i.tree(a.pick(["ctx-round","ctx-broad","ctx-bush"]),R[0],R[1],a.r(.8,1.15),v);let S=C("#DED5C5");for(let[R,T,D,F]of me(m,27,5.4,8))Math.hypot(R-c,T-h)>l-2||(i.obj(R,T),i.box(R,T,.32,.32,9,S),i.bar([R-F*1.1,T+D*1.1,8.3],[R+F*1.1,T-D*1.1,8.3],.16,S));for(let[R,T,D,F]of me(d,32,0,6))Math.hypot(R-c,T-h)>l-3||(i.obj(R,T),i.box(R,T,.24,.24,9.5,S),i.bar([R-F*2.6,T+D*2.6,9.5],[R+F*2.6,T-D*2.6,9.5],.14,S))}var Os=ai.slice(6,8),te=i=>Os[1][0]+(Os[0][0]-Os[1][0])*(i-Os[1][1])/(Os[0][1]-Os[1][1]);function ja(i,t,e,n,s){let r=ai.length;for(let o=0;o<r;o++){if(o===6)continue;let a=ai[o],l=ai[(o+1)%r],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.max(1,Math.round(c/12));for(let u=0;u<h;u++){let f=[a[0]+(l[0]-a[0])*u/h,a[1]+(l[1]-a[1])*u/h],g=[a[0]+(l[0]-a[0])*(u+1)/h,a[1]+(l[1]-a[1])*(u+1)/h];i.obj((f[0]+g[0])/2,(f[1]+g[1])/2),i.strip([f,g],e,0,n,{h:t,mat:"m",top:s||n})}}}function Ad(i){let t=C("#F3F2EE"),e=C("#BDB8AF"),n=C("#B0613F"),s=C("#2B2D30"),r=C("#7A3A37"),o=ue(9);i.in(qi,l=>{l.obj(80,44),l.patch(ai,.05,C("#AC8673"),{kind:1}),ja(l,2.15,.2,e,C("#CFCAC1"));let c=(d,m)=>{let v=Math.hypot(m[0]-d[0],m[1]-d[1]),E=Math.max(1,Math.round(v/3.1));for(let y=0;y<=E;y++){let w=[d[0]+(m[0]-d[0])*y/E,d[1]+(m[1]-d[1])*y/E];if(l.obj(w[0],w[1]),l.box(w[0],w[1],.32,.32,1.75,t),y<E){let M=[d[0]+(m[0]-d[0])*(y+1)/E,d[1]+(m[1]-d[1])*(y+1)/E];l.strip([w,M],.22,0,t,{h:.55,mat:"m"}),l.strip([w,M],.07,.62,r,{h:.9,mat:"m"}),l.strip([w,M],.2,1.52,t,{h:.12,mat:"m"})}}};c([te(0)+.5,.4],[te(36),36]),c([te(36),36],[4.6,42.5]),c([4.6,42.5],[4.6,60.5]),c([4.6,65.5],[te(66),66]),c([te(66),66],[te(88)+.4,88.2]),l.obj(0,50),l.patch([[te(36.5),36.5],[4.3,42.8],[4.3,65.2],[te(65.5),65.5]],.09,C("#A9A8A5"),{kind:0}),l.obj(1.2,62.4),l.box(1.2,62.4,5,5.4,.85,t),l.box(1.2,62.4,3.2,3.2,2.7,t,{y:.85}),l.box(1.2,62.4,3.3,3.3,1.05,s,{y:1.75,mat:"g"}),l.hip(1.2,62.4,3.6,3.6,3.6,4.9,{roof:C("#2E7DBD"),over:.75,edge:C("#256AA3")}),Ht(l,.9,44.6,74,"#F5F5F3"),Ht(l,.9,49.2,90,"#F0F1F2"),Ht(l,.7,54.4,84,"#3A3D42");let h=(d,m,v,E)=>{l.obj(d,m),l.box(d,m,v,E,.18,C("#C8C4BB")),l.gable(d,m,v,E,5.1,6.9,{axis:"v",walls:!1,roof:C("#EDEEEE"),over:.5,th:.12,edge:C("#DADBDB"),soffit:C("#A9ABAD")});let y=[[d-v/2+.3,m-E/2+.3],[d+v/2-.3,m-E/2+.3],[d+v/2-.3,m+E/2-.3],[d-v/2+.3,m+E/2-.3]];for(let w=0;w<4;w++){let M=y[w],x=y[(w+1)%4],S=Math.hypot(x[0]-M[0],x[1]-M[1]),R=Math.round(S/4.6);for(let T=0;T<R;T++){let D=[M[0]+(x[0]-M[0])*T/R,M[1]+(x[1]-M[1])*T/R],F=[M[0]+(x[0]-M[0])*(T+1)/R,M[1]+(x[1]-M[1])*(T+1)/R];l.box(D[0],D[1],.36,.36,5.05,t),w%2===1&&T%3===1||l.strip([D,F],.16,0,n,{h:1.9,mat:"m",top:C("#C98261")}),l.strip([D,F],.2,4.75,t,{h:.3,mat:"m"})}}for(let w=1;w<5;w++){let M=m-E/2+E*w/5;l.bar([d-v/2,M,5],[d+v/2,M,5],.16,C("#8E8F90")),l.bar([d-v/2,M,5],[d,M,6.7],.14,C("#8E8F90")),l.bar([d+v/2,M,5],[d,M,6.7],.14,C("#8E8F90"))}};h(80.8,40.8,19.4,26.6),h(60.6,36.6,19.6,23),l.obj(61.8,58.4),l.box(61.8,58.4,21.6,14.4,2.1,n),l.box(61.8,58.4,21.2,14,1.5,s,{y:2.1}),l.box(61.8,58.4,21.8,14.6,.75,t,{y:3.6});for(let d=0;d<=5;d++)for(let m of[-1,1])l.box(61.8-10.8+d*4.32,58.4+m*7.2,.4,.4,4.2,t);for(let d=1;d<4;d++)for(let m of[-1,1])l.box(61.8+m*10.8,58.4-7.2+d*3.6,.4,.4,4.2,t);l.gable(61.8,58.4,21.8,14.6,4.35,6.3,{axis:"v",y:4.2,wall:C("#A9ABAC"),roof:C("#6A6B6D"),over:.9,edge:C("#7E7F80")});let u=C("#6B4F41"),f=C("#C2BCB2"),g=[C("#57524E"),C("#4C4744"),C("#665C55"),C("#5F4E45"),C("#767069")],p=(d,m,v,E,y,w,M)=>{let x=D=>3.5+1.7*(1-Math.abs((D-(v+E)/2)/((E-v)/2)));l.obj((d+m)/2,(v+E)/2),l.box((d+m)/2,(v+E)/2,m-d,E-v,.12,C("#A7A098"));for(let D=0;D<=y;D++){let F=d+(m-d)*D/y;for(let P=0;P<=w;P++){let U=v+(E-v)*P/w;(P===0||P===w||D%2===0)&&l.box(F,U,.32,.32,x(U)-.1,f),P<w&&l.bar([F,U,x(U)],[F,v+(E-v)*(P+1)/w,x(v+(E-v)*(P+1)/w)],.2,u)}}let S=w*2;for(let D=0;D<=S;D++){let F=v+(E-v)*D/S;l.bar([d,F,x(F)+.12],[m,F,x(F)+.12],.13,u)}let R=Math.round((m-d)/1.9),T=w*2;for(let D=0;D<R;D++)for(let F=0;F<T;F++){if(o()>M)continue;let P=d+(m-d)*D/R,U=d+(m-d)*(D+1)/R,G=v+(E-v)*F/T,k=v+(E-v)*(F+1)/T,O=.22+o()*.08;l.face("m",[[P,G,x(G)+O],[U,G,x(G)+O],[U,k,x(k)+O],[P,k,x(k)+O]],o.pick(g),[(P+U)/2,(G+k)/2,-20])}};p(94,130,38.5,56,7,4,.74),p(92.5,107,28.6,38.3,3,2,.4),l.obj(105,31.5),l.gable(104.6,31.6,6,6.6,3,3.8,{axis:"v",wall:C("#D9D3C8"),roof:C("#E9E6DF"),over:.3}),l.obj(104,61),l.patch([[95,57.2],[130,57.2],[130,65],[95,65]],.09,C("#8B9468"),{kind:2}),l.patch(Nr(108,61.2,8.5,2.1,3),.11,C("#7D8C7A"),{mat:"w"});let _=(d,m,v)=>{let E=Math.hypot(m[0]-d[0],m[1]-d[1]),y=Math.round(E/4.4);l.obj((d[0]+m[0])/2,(d[1]+m[1])/2),l.strip([d,m],v,3,C("#7C7D7E"),{h:.16,mat:"m",top:C("#88898A")}),l.strip([d,m],v-.6,.02,C("#B8B2A8"),{h:.12,mat:"m"});for(let w=0;w<=y;w++)for(let M of[-1,1]){let x=w/y,S=(m[0]-d[0])/E,R=(m[1]-d[1])/E;l.box(d[0]+S*E*x-R*M*(v/2-.25),d[1]+R*E*x+S*M*(v/2-.25),.22,.22,3,C("#DEDAD2"))}};_([75,67.2],[133,67.2],3.3),_([132,65.6],[132,57],3),l.at(162.6,69,7.4,d=>{d.obj(0,0),d.gable(0,0,8,23.6,3.1,3.9,{axis:"v",wall:C("#E9E7E1"),roof:C("#F1F1EF"),over:.4,edge:C("#D9D9D6")});for(let m=0;m<5;m++)d.box(-4.02,-9+m*4.5,.08,2.4,2.1,C("#8D9196"),{y:.1})}),l.obj(92.9,82.4),l.cyl(92.9,82.4,1.25,.9,0,.8,C("#4A4D52")),l.cyl(92.9,82.4,.42,.34,.8,10.6,t,{cap:!1}),l.cyl(92.9,82.4,.34,1.75,10.6,12.2,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,1.75,12.2,12.9,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,.5,12.9,13.9,t,{n:18}),l.obj(87.6,81.2),l.box(87.6,81.2,2.6,2.6,2.4,C("#8C8880"),{top:C("#6F6B65")});for(let[d,m]of[[14,24],[30,75],[40,12],[118,80],[146,12],[150,84]])l.obj(d,m),l.box(d,m,.18,.18,7,C("#A9A59D")),l.bar([d,m,7],[d+1.3,m,7.2],.12,C("#A9A59D"))});let a=[["broad",184.5,89,1.12],["broad",195.5,86.5,1.1],["tall",188.5,80,.98],["broad",185,76.5,1],["broad",190,69.8,1],["broad",199.4,71.4,1.16],["tall",183,64,1.05],["broad",186.4,58.6,1.18],["round",184.5,51,1.35],["round",194.6,56,1.2],["round",195.5,47,1.5],["broad",166.4,36.6,1.3],["broad",173,37.6,.95],["round",193.5,34.5,1.45],["round",180.6,47.6,1.4],["palm",177.4,91.2,1],["palm",190.4,92.4,.92],["palm",176.3,55.2,1.08],["palm",179.6,58.2,1],["palm",174.8,51.4,.95],["bush",178.8,52.4,1.3],["bush",88.6,108,1.4],["bush",94,114,1.2],["bush",27,44,1.6],["round",76.5,127,1.5]];for(let[l,c,h,u]of a)i.tree(l,c,h,u)}function Yc(i,t,e){let n=e[0],s=e[1],r=(o,a)=>{let l=Math.max(1,Math.round((a-o)/10));for(let c=0;c<l;c++){let h=o+(a-o)*c/l,u=o+(a-o)*(c+1)/l;i.obj(te((h+u)/2),(h+u)/2),i.strip([[te(h)+.4,h],[te(u)+.4,u]],.3,0,C(an),{h:1.7,mat:"m"})}};r(.3,n),r(s,88.3);for(let o of e)i.obj(te(o),o),i.box(te(o)+.4,o,1.1,1.1,2.7,C(t)),i.box(te(o)+.4,o,1.3,1.3,.16,C(an),{y:2.7}),i.glow(te(o),o,5)}var n1=(i,t,e,n,s,r=3.2)=>{let o=qa(r),a=o.length;for(let l=0;l<a;l++){if(l===6)continue;let c=o[l],h=o[(l+1)%a];for(let u of me([c,h],n,0,n/2))t.tree(e.pick(s),u[0],u[1],e.r(.85,1.12))}};function wd(i){let t=ue(31);i.in(qi,e=>{e.obj(80,44),e.patch(ai,.05,C(ud),{kind:2}),ja(e,2.15,.24,C(an)),Yc(e,Se,[46.5,55.5]);let n=C(dd),s=ri([[52,62],[57,75],[70,81],[100,82],[136,81.5],[152,76],[156,60],[156.5,34],[163,14],[177,4],[186,-12],[187,-34]],5);e.obj(20,51),e.patch([[te(47.5),47.5],[40,47.6],[40,54.4],[te(54.5),54.5]],.08,n),e.patch(Ki(48,51,12.4,44),.085,n),e.strip(s,4,.08,n),e.obj(48,51),e.prism(Ki(48,51,4.6,30),.35,C("#EFE9DC"),{mat:"m",topMat:"gnd",top:C("#86A860"),kind:2}),e.tree("broad",48,51,1.25,null,.3);for(let a=0;a<10;a++)e.tree("bush",48+Math.cos(a*.628)*3.5,51+Math.sin(a*.628)*3.5,.62,Ci.flower,.3);for(let a=0;a<6;a++)for(let l of[-1,1])e.tree("palm",3+a*6.2,51+l*5.8,1.06),Nn(e,6+a*6.2,51+l*4.3);md(e,75,50);let r=C(an),o=C("#FDFCF8");Ns(e,98,68.5,6.6,6.6),e.strip(ri([[93,60.5],[95.5,63],[98,65]],4),1.8,.08,n),e.obj(55,74),e.box(47.5,73.6,15,9.4,3.1,r),e.box(47.5,73.6,17,11,.32,o,{y:3.1}),e.box(47.5,73.6,15.8,9.8,.16,o,{y:3.42,topMat:"gnd",top:C("#8DA968")});for(let a=0;a<3;a++)e.box(42.6+a*4.8,68.85,3.9,.12,2.5,C("#6F665C"),{y:.1});e.patch([[40,68.9],[55,68.9],[54,62],[44,62]],.082,n),Ht(e,44,65.6,88,"#2F3338"),Ht(e,57.4,53,60,"#F4F4F2"),Ri(e,121,27,11.5,13,8),e.strip(ri([[98,38],[106,30],[106.5,16],[116,8.5],[130,9],[136,20],[136,34],[126,44],[112,46],[102.5,45]],6),1.9,.075,n),Ns(e,134.5,12.5,5,5);for(let[a,l]of[[106,24],[122,8],[136.5,27],[119,45],[104,36]])Nn(e,a,l);Us(e,144,66,0),Us(e,144,44,0),Us(e,144,22,0,{roof:"#5A4B40"}),Us(e,178,-20.5,189,{roof:$i}),Us(e,176.5,-40,189,{roof:"#5A4B40"});for(let a of[66,44,22])e.obj(152,a),e.strip([[149.5,a+5],[156,a+5]],3,.078,n);Ht(e,153.5,70.6,95,"#D9D7D2"),Ht(e,153.4,26.6,95,"#7B1F22");for(let a=0;a<5;a++)e.obj(184,9),e.box(189+a*2.4-6,9,1.4,7,.4,C("#A98A63"),{top:C(["#7FA64B","#A5C45C","#6E9A44","#8FAF4F","#9DBB57"][a])});for(let[a,l,c,h]of[["broad",16,20,1.15],["broad",28,12,1.05],["tall",36,26,1],["broad",12,74,1.1],["broad",24,80,1.05],["round",22,30,1.2],["flower",10,36,1.3],["flower",30,38,1.2],["flower",14,62,1.2],["flower",30,64,1.3],["broad",62,18,1.2],["broad",74,12,1],["tall",88,18,1],["round",96,28,1.3],["flower",100,34,1.2],["broad",108,58,1.15],["broad",118,66,1.1],["tall",128,58,1],["flower",110,72,1.3],["round",124,74,1.3],["broad",131,40,.95],["flower",112,40,1.1],["round",100,12,1.4],["palm",86,66.5,1],["palm",89,69.5,.9],["palm",92,33,1],["palm",88,31,.92],["broad",170,4,1.05],["flower",194,-2,1.2],["round",190,-46,1.4],["broad",180,-48.5,.95],["round",169,-30,1.2],["flower",62,66,1.1],["round",34,74,1.2]])e.tree(a,l,c,h);for(let a=0;a<9;a++)e.tree("bush",67.2,37+a*1.3,.75),e.tree("bush",67.2,57+a*1.1,.75);n1(i,e,t,7.2,["tall","broad","round"]);for(let a of me([[te(3)+2.6,3],[te(44)+2.6,44]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of me([[te(58)+2.6,58],[te(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}function Td(i){let t=ue(47);i.in(qi,e=>{let n=C("#E3D8C1"),s=C("#B79A78");e.obj(80,44),e.patch(ai,.05,C("#A3B878"),{kind:2}),ja(e,2.15,.2,C("#EAE4D7")),Yc(e,"#6D8B57",[46,56]),e.obj(70,51),e.patch([[te(47),47],[158,47.6],[158,53.2],[te(55),55]],.08,n),e.patch([[38,53],[43,53],[43,85.5],[38,85.5]],.078,n),e.patch([[38,4],[42,4],[42,48],[38,48]],.078,n),e.patch([[93,4],[97,4],[97,48],[93,48]],.078,n),e.strip(ri([[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]],6),3.6,.079,n),xd(e,22,70),e.obj(18,26),e.patch([[2,10],[33,10],[33,44.5],[2,44.5]],.075,C("#D5CDBE"));for(let a=0;a<=9;a++)for(let l of[7.5,27.5])e.patch([[l-2.6,12+a*3.3-.06],[l+2.6,12+a*3.3-.06],[l+2.6,12+a*3.3+.06],[l-2.6,12+a*3.3+.06]],.09,C("#FBF8F1"));e.box(17.5,26.5,2.6,28,.2,C("#F0EADC"),{top:C("#8FAE66")}),[[0,7.5,"#F2F2F0"],[1,7.5,"#3A3D42"],[3,7.5,"#7B1F22"],[4,7.5,"#E5E3DD"],[6,7.5,"#5D6B78"],[0,27.5,"#F4F4F2"],[2,27.5,"#DAD7D0"],[3,27.5,"#2F3338"],[7,27.5,"#F0F0EE"],[5,27.5,"#8E9AA3"]].forEach(([a,l,c])=>Ht(e,l,13.65+a*3.3,l<10?180:0,c));for(let a=0;a<10;a++)yd(e,51+a*9.7,69.5,0,a);let r=["#6F9A3E","#8DB34A","#A9C75F","#7B4A57","#9DBF55","#5F8C3C","#C3CF6B"];for(let a=0;a<23;a++){let l=45.6+a*2.06;e.obj(l,25),e.box(l,25.5,1.35,41,.36,C("#9C7B58"),{topMat:"gnd",top:C(r[(Math.floor(a/3)*2+(a%3===1?1:0))%7])})}vd(e,113.3,26),_d(e,150.5,70),Ht(e,139.4,66,178,"#6D8B57",!0),Ht(e,139.4,75,182,"#F2F2EE",!0);for(let[a,l]of[[133.5,58.5],[133.5,63.3]])e.obj(a,l),e.cyl(a,l,1.9,1.9,0,4.4,C("#D7DBDD"),{n:20}),e.cyl(a,l,1.9,.2,4.4,5.1,C("#C5CACD"),{n:20});Ri(e,146,25,9.5,14,4),e.box(146,41.5,3,2.4,2,C(an),{top:C($i)});let o=qa(4.2);for(let a=164;a<206;a+=6)for(let l=-52;l<24;l+=6)mn(o,a,l)&&gn([a,l],[[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]])>3.6&&e.tree("fruit",a+t.r(-.3,.3),l+t.r(-.3,.3),t.r(.95,1.15));for(let[a,l,c,h]of[["broad",34.5,60,.95],["round",36,84,1.3],["broad",8,84,1],["round",17.5,14,1.15],["round",17.5,20.5,1.15],["round",17.5,27,1.15],["round",17.5,33.5,1.15],["round",17.5,39.5,1.15],["tall",160,82,.95],["round",158,10,1.3],["flower",5,57.5,1.1],["flower",30,56.5,1.1]])e.tree(a,l,c,h);for(let a of me([[te(3)+2.4,3],[te(44)+2.4,44]],1.9))e.tree("bush",a[0],a[1],.85);for(let a of me([[te(58)+2.4,58],[te(86)+2.4,86]],1.9))e.tree("bush",a[0],a[1],.85);for(let a=0;a<9;a++)Nn(e,8+a*17,46.4)})}function Cd(i){let t=ue(63);i.in(qi,e=>{let n=C("#E6DDC9"),s=ri([[te(52),52],[8,53],[22,60],[38,63],[52,58],[60,52]],7);e.obj(80,44),e.patch(ai,.05,C("#97B46D"),{kind:2}),ja(e,2.15,.24,C("#EFEADF")),Yc(e,"#5A4B40",[48.5,56]),e.obj(30,56),e.strip(s,4.4,.08,n),e.patch(Ki(60,51,8,36),.082,n),gd(e,76,46),e.obj(62,68),e.box(59.5,69.5,9,7,.24,C("#4A4D51"),{y:2.7});for(let a of[-1,1])for(let l of[-1,1])e.box(59.5+a*4.1,69.5+l*3.1,.2,.2,2.7,C(Se));e.patch([[54.5,65.5],[64.5,65.5],[64.5,73.5],[54.5,73.5]],.079,n),Ht(e,57.4,69.4,88,"#F2F2F0"),Ht(e,61.8,69.4,92,"#34404A"),Ri(e,117,38,11,19,12),e.obj(108,33),e.box(107.5,33,9,1.7,.4,C(Ls)),Ns(e,105,14.5,6,6),e.obj(117,36),e.prism(Nr(118.5,45,3,2.6,5,18),.4,C("#D9CFB8"),{mat:"m",topMat:"gnd",top:C("#8FAE66"),kind:2}),e.tree("broad",118.5,45,.85,null,.3),e.strip(ri([[98,27],[103,19],[112,13],[126,13],[132,26],[131.5,48],[126,61],[112,64],[100,60]],6),1.7,.075,n);let r=qa(5);for(let a=138;a<206;a+=6.4)for(let l=-52;l<86;l+=6.4)mn(r,a,l)&&Math.hypot(a-183,l+38)>11&&e.tree("fruit",a+t.r(-.25,.25),l+t.r(-.25,.25),t.r(.98,1.18));e.obj(183,-38),e.patch(Ki(183,-38,7,30),.078,n);for(let a=0;a<8;a++)e.box(183+Math.cos(a*.785)*4.4,-38+Math.sin(a*.785)*4.4,1,1,.45,C(Se));e.cyl(183,-38,.9,.9,0,.45,C("#6E6961")),e.glow(183,-38,9,.12,.26);let o=a=>mn(qa(3.4),a[0],a[1])&&gn(a,s)>4.4&&Math.hypot(a[0]-60,a[1]-51)>10.5&&!(a[0]>52&&a[1]>62&&a[1]<76);for(let a of $e(t,[0,2,66,87],46,5.6,o))e.tree(t.pick(["broad","tall","broad","round","flower","tall"]),a[0],a[1],t.r(.9,1.25));for(let a of $e(t,[66,2,134,26],15,6.5,l=>o(l)&&Math.hypot(l[0]-105,l[1]-14.5)>7&&gn(l,[[98,27],[112,13],[126,13],[132,26]])>3&&Math.hypot(l[0]-117,l[1]-30)>17))e.tree(t.pick(["broad","tall","flower"]),a[0],a[1],t.r(.9,1.15));for(let a of $e(t,[70,70,134,87],16,6.5,l=>o(l)&&gn(l,[[87,63],[96,63]])>8))e.tree(t.pick(["broad","tall","round","flower"]),a[0],a[1],t.r(.9,1.15));for(let[a,l,c,h]of[["palm",84.5,25.5,1],["palm",88,24,.95],["palm",97,56,1],["palm",100,54,.92],["flower",69,26,1.2],["flower",84,71,1.2],["bush",68.8,34,1],["bush",68.8,36,1],["bush",68.8,47,1],["bush",68.8,58,1]])e.tree(a,l,c,h);for(let a of me(s,7,3.2,4))Nn(e,a[0],a[1]);for(let a of me([[te(3)+2.6,3],[te(46)+2.6,46]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of me([[te(58)+2.6,58],[te(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}var zs=[[50.65,150.06],[25.17,163.73],[47.74,200.02],[53.88,197.96],[122.13,167.54],[89.15,0],[5.65,58.68],[0,67.2],[38.7,131.3]],el=[[-211,99.9],[-152,91],[-93,76.4],[-34.5,58.7],[12.5,36.6],[53.7,14],[83,-5],[112.5,-22.7],[142,-41.8],[168,-64]],nl={center:[60,97],R:142,lat:14.0459,lon:99.5138,gate:[30,41],dir:[.85,.53]},Bs=[[29.6,41.4],[35,51],[41.4,62.9],[52.1,82.9],[62.9,102.9],[70.7,118.6],[79.3,135.7],[85,152.9],[89.3,167.1],[92.6,177.6]],i1=[[-211,63],[-93,36.6],[-22.8,10.2],[24.3,-13.4],[71.4,-38.4],[110,-70]],s1=[[-33,64],[-40.4,92.5],[-55,139.6],[-67,186.6],[-77,239.6],[-82,269]];function Rd(i){$a(i,{center:nl.center,R:nl.R,outline:zs,seed:11,fields:[{p:[[97,-8],[128,168],[132,240],[260,240],[260,-60],[120,-60]],c:"#E3DFC8",kind:5.955},{p:[[52,204],[124,173],[130,260],[-30,260],[-28,232],[22,214]],c:"#E3DFC8",kind:5.955},{p:[[-31,66],[-3,68],[36,133],[48,151],[23,165],[46,203],[20,214],[-30,232],[-70,236],[-64,180],[-52,138],[-38,92]],c:"#D9DDC6"}],water:[[[111.6,212],[121.4,211],[118,186],[107,187]]],roads:[{l:el,w:9,dash:[0],edge:[-4,4]},{l:s1,w:6.4},{l:[[94,-6],[103.5,40],[116,104],[127.4,163],[131,200],[136,250]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[115.5,-10],[186,204],[198,250]],w:1.6,verge:0,c:"#D5CAB4"},{l:[[162,-51],[212,240]],w:1.6,verge:0,c:"#D5CAB4"}],rails:[i1],houses:[[8.6,49.6,33,8.2,2.9,-38,1.3,1],[25,5.6,62,12,4.4,-28.4,1.7],[68.5,-22.5,40,13,4.4,-37,1.7,1],[103,-45,40,13,4.4,-36,1.7],[-28,-10,58,34,7,-28,2.4],[28,-40,46,28,7,-28,2.4,1],[-64.5,124,23,33,6.4,17,2.4],[-60,84,30,9,3.4,-13,1.3,1],[-57,207,14,10,3.4,32,1.4,1],[-38,189,15,9,3.4,32,1.4],[-34,113,12,9,3,24,1.2,1],[-14,109,10,7,3,60,1],[-18,143,9,8,3,20,1.1]],trees:[{in:[[-31,68],[-2,70],[36,133],[46,150],[22,165],[44,203],[18,214],[-30,230],[-66,232],[-60,180],[-50,138],[-38,92]],n:96,gap:7,t:["broad","broad","tall","round"],s:[.95,1.4],off:5},{in:[[-40,60],[10,34],[50,10],[40,0],[-20,28],[-70,48]],n:16,gap:7,t:["broad","round"]},{in:[[125,172],[131,172],[137,240],[130,240]],n:9,gap:6,t:["round","bush"],s:[1,1.6]},{in:[[-110,260],[-80,250],[-70,190],[-58,145],[-90,140],[-120,200]],n:16,gap:8},{in:[[95,-10],[130,-36],[150,-60],[110,-70],[60,-46]],n:14,gap:7,t:["broad","round","bush"]}],poles:[{l:el,off:6.4,step:30}]})}var Qa=["#C9CED1","#BFC5C8","#D3D7D9","#C4CACD"],Gr=["#7E4037","#884A3E","#743A33","#935548"],tl=["#8A493D","#A3705F","#7B4036","#C0A093","#95594B"],Id=["#6A6E72","#74787C","#606468"],Pd=[[18.2,63.9,32,13.2,-31.5,Qa],[30.9,83.8,34,13,-30,Qa],[42.1,103,32,13,-30.4,Qa],[53.4,121.4,32,10.6,-27.3,Qa],[61.6,139.2,29.5,12,-20.3,Gr],[69.6,155.8,26.5,15.5,-22.6,Gr],[44.6,170.2,27.5,11.6,-25,Gr],[66.2,182.2,48,12.2,-20.5,Gr],[69.6,51.6,49,12,-33,["#F2F2EE","#EDEEEA"],1],[74.5,66.9,44.5,12.6,-30.4,Id],[80.6,81.6,37,12.6,-30,tl],[88.6,103.6,33,14.2,-24.5,tl],[93.6,124.4,27.6,13,-18.3,tl],[99,145,24.6,12.4,-18.9,Gr],[104.6,165.6,22,11.6,-20.5,tl]],Zc=[[[33,120.6],[62.5,104.4]],[[36,185.6],[82,167.5]],[[73,99.5],[101,85.5]],[[78,119.8],[106,108.6]],[[84,139.6],[109.5,131]],[[92,159.4],[113.5,151.6]],[[23,98],[44,86]]];function Jc(i,t,e){i.obj(60,97),i.patch(zs,.05,C(t),{kind:e})}function Dd(i){let t=ue(21);Jc(i,"#BBAA90",4),i.obj(60,100);for(let e of Zc)i.strip(e,4.4,.065,C("#8F9A62"),{kind:3});i.strip(Bs,5.4,.085,C("#CBC6BC")),i.patch([[24,46.4],[42,33.6],[48.5,42],[33,53]],.08,C("#CBC6BC"),{kind:0}),i.patch([[60,21.6],[87.6,2.6],[90,12],[66,26]],.08,C("#C6C0B4"),{kind:0}),Pd.forEach(([e,n,s,r,o,a,l],c)=>Ii(i,e,n,s,r,o,{roof:a[0],vary:a,vent:l&&"#9BA0A3",wall:c%4===1?"shut":"net",side:"#CFC8BA",eave:2.8,ridge:2.8+r*.23})),_n(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.2,doors:3,wall:"#EFEDE6"}),i.at(41.6,38.8,-35,e=>{e.obj(0,0),e.box(0,0,16,4.6,.16,C("#5C97CC"),{y:3.3});for(let n of[-7.6,-2.5,2.5,7.6])e.box(n,-2,.2,.2,3.3,C("#E9E6DE"))}),_n(i,61.6,36.4,16.5,16.5,-33,{roof:"#6A6E72",vary:Id,eave:4.2,ridge:6.4,doors:2,wall:"#D9D4C9"}),_n(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F1EFE8",edge:"#DDE0DF"});for(let[e,n,s,r]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["round",84.6,8,1.3],["broad",52,155,1],["round",48.4,153,1.2],["tall",33,164,.9],["broad",38,160.4,.9],["round",22,79.5,1.3],["bush",26,77.6,1.5],["round",33,97,1.2],["bush",90,176.5,1.6],["round",86.4,181,1.3],["bush",100.5,175,1.5]])i.tree(e,n,s,r);for(let e of Zc)Xe(i,e,2.5,["bush","bush","round","palm","round"],t,[.75,1.15]);Xe(i,[[93.4,14],[104,68],[119,145],[120.4,163]],3.1,["bush","round","bush","palm"],t,[.7,1.15]),Xe(i,[[56,194.6],[84,182.6],[118,167.6]],3.4,["bush","round","broad"],t,[.7,1]),xn(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7]],1.7,.16,"#C9C3B7"),xn(i,[[50.4,150],[38.6,131.4],[.5,67.3]],1.7,.16,"#C9C3B7"),Ht(i,68.2,121.6,152,"#F5F5F3"),Ht(i,81.6,142,72,"#F2F2EE",!0),Ht(i,35.6,45.4,58,"#E5E3DD"),Ht(i,72,17.6,-34,"#F2F2EE",!0),oi(i,57.4,88.4),oi(i,66.5,108),oi(i,82,129.5);for(let[e,n]of[[46,75],[66,107.6],[82,145]])i.obj(e,n),i.box(e,n,.2,.2,7.5,C("#A9A59D"))}function Fd(i){let t=ue(22),e=["#DCE1E2","#D5DBDD","#E3E7E7"];Jc(i,"#9CB375",2),i.obj(60,100),i.strip(Bs,6.2,.085,C("#DAD5CA")),i.patch([[24,46.4],[44,32.4],[50,41],[33,54]],.08,C("#DAD5CA"),{kind:0}),i.patch([[62,20.6],[88,2.4],[90.5,13],[68,27]],.08,C("#DAD5CA"),{kind:0}),Pd.forEach(([n,s,r,o,a],l)=>Ii(i,n,s,r,o,a,{roof:e[0],vary:e,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:2.9+o*.22,fans:1,solar:l%3===2?0:-1})),_n(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.4,doors:3,wall:"#F7F5EF",door:"#2C3B44"}),i.at(41.6,38.8,-35,n=>{n.obj(0,0),n.box(0,0,16,4.6,.2,C(Se),{y:3.4});for(let s of[-7.6,-2.5,2.5,7.6])n.box(s,-2,.22,.22,3.4,C("#F7F5EF"));n.glow(0,-2,9)}),_n(i,61.6,36.4,16.5,16.5,-33,{roof:e[0],vary:e,eave:4.4,ridge:6.6,doors:2,wall:"#F7F5EF",door:"#6D8B57"}),_n(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F7F5EF",door:"#6D8B57",solar:1});for(let[n,s]of[[36.4,69.4],[47.5,89.4],[58,108.6],[67,90.6],[76,111.6],[84,131.6]])oi(i,n,s,"#EEF0F0");for(let[n,s]of[[80,13.5],[84,11]])oi(i,n,s,"#EEF0F0");for(let n of Zc)Xe(i,n,4.4,["round","broad","round"],t,[.85,1.05]);Xe(i,[[93.6,14],[104,68],[119,145],[120,162]],5,["tall","round","broad"],t,[.8,1]),Xe(i,[[56,194.6],[84,182.6],[118,167.6]],5,["tall","broad"],t,[.8,1]);for(let[n,s,r,o]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["broad",52,155,1],["tall",33,164,.95],["broad",38,160.4,.95],["flower",27.4,51,1.3],["flower",30.6,56.4,1.2],["flower",23,53,1.2],["round",90,176,1.3]])i.tree(n,s,r,o);xn(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7],[50.4,150],[38.6,131.4],[.5,67.3],[6,58.8],[26,44.6]],1.9,.2,"#F1ECE1"),xn(i,[[34.6,38.6],[60,20.8]],1.2,.2,"#F1ECE1"),Ht(i,46.4,72.4,62,"#6D8B57",!0),Ht(i,72.5,17.6,-34,"#F2F2EE",!0),Ht(i,81.6,142,72,"#F2F2EE",!0);for(let[n,s]of[[30.5,46.6],[33,45],[35.6,43.2]])Ht(i,n,s,56,"#E5E3DD");for(let[n,s]of me(Bs,21,3.8,14))Nn(i,n,s)}function Ld(i){let t=ue(23);Jc(i,"#97B46D",2);let e=C("#DDD6C9");i.obj(60,97),i.strip(Bs,7,.085,e),i.patch([[5.8,59],[89,.6],[92.6,18],[15.5,74]],.075,C("#D8D0C1"),{kind:0}),Xc(i,23.4,60,4,-35,{d:11,seed:1}),Xc(i,67.6,31.4,8,-35,{d:12,seed:0});let n=(l,c,h,u)=>Ht(i,l,c,h,u);for(let l=0;l<15;l++){let c=l/14,h=40+44*c,u=31.6-30.6*c;t()<.62&&n(h+1.8,u+2.6,55,t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78"]))}_n(i,80,55.6,26,15,-34,{axis:"u",roof:"#3E4247",wall:"#EFE8DB",eave:5.4,ridge:8.8,doors:4,door:"#2C3B44",over:1.6}),i.glow(74,47,13);let s=[["#3E4247"],["#5A4B40"],["#3E4247",Se],["#6B5648"]],r=[],o=(l,c,h,u)=>{let[f,g]=s[u%4];r.push([l,c]),Sd(i,l,c,h,{roof:f,upper:g,car:t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22"])})};[[39.5,82,0],[27.6,88.6,1],[50,101.6,2],[37.5,108.4,3],[59,120.4,0],[47.6,126.6,1],[69.6,139.6,2],[57.6,144.2,3]].forEach(([l,c,h])=>o(l,c,60,h)),[[78,156.5,1],[66.4,160.6,0],[54.6,164.6,2],[42.6,168.6,3]].forEach(([l,c,h])=>o(l,c,160,h)),[[62,184.4,0],[74.4,180,1],[50.4,188.6,2]].forEach(([l,c,h])=>o(l,c,-20,h)),[[79.4,92,1],[87.4,110.6,0],[95.4,129.4,3],[101.6,148.4,2],[106.6,164.4,1]].forEach(([l,c,h])=>o(l,c,-114,h)),[[93.6,86.6,2],[100.6,105.6,1]].forEach(([l,c,h])=>o(l,c,66,h)),i.strip([[33,95.6],[18,77.6]],4.6,.08,e),i.strip([[86.4,158],[60,173.6],[38,180]],5.4,.08,e),Ri(i,66,82.6,6.4,4.4,6),Ns(i,60.6,73.4,4.6,4.6),i.strip(ri([[56,87],[62,76.6],[70,75.6],[75.6,81],[72,89.4],[64,91]],5),1.6,.075,C("#E9E1D2"));let a=l=>mn(Or(zs,3),l[0],l[1])&&gn(l,Bs)>5&&r.every(c=>Math.hypot(c[0]-l[0],c[1]-l[1])>7.6)&&!(l[1]<74-l[0]*.62+8)&&Math.hypot(l[0]-80,l[1]-55.6)>17&&Math.hypot(l[0]-66,l[1]-82.6)>8.5;for(let l of $e(t,[0,0,122,200],92,4.4,a))i.tree(t.pick(["broad","round","tall","flower","round"]),l[0],l[1],t.r(.65,1));for(let[l,c]of me([[36,36.6],[87,1.6]],6.4,1.4,3))i.tree("round",l,c,1.05);for(let[l,c]of me(Bs,15,4.2,20))Nn(i,l,c);Xe(i,Or(zs,1.5).slice(0,6),2.4,["bush"],t,[.8,1])}var al=[[256.01,208.21],[233.34,0],[0,15.24],[35.39,220.46]],sl=[[29,347],[35,293],[33,240],[27.6,205],[12,110],[-4.6,15],[-17,-53],[-32,-108]],o1=[[-6,21],[-60,33.7],[-143.7,53],[-243.7,126]],rl={center:[124,110],R:208,lat:14.0503,lon:99.5598,gate:[20,113.6],dir:[.12,.99]},li=82.7,ll=[[17,113.8],[60,112],[150,107.8],[252,103.4]],Oe=[[97.2,158.6],[126,158],[155.2,156.6],[184.5,155.5],[212.9,154.4],[241.4,153.7]],se=[[53.5,60.6],[82.4,59],[110.7,58],[139.1,56.5],[168.9,55.5],[197.9,54.3]],cl=(i,t,e,n)=>{let s=Math.cos(li*Math.PI/180),r=Math.sin(li*Math.PI/180),o=(a,l)=>[i+s*a-r*l,t+r*a+s*l];return[o(-n,-e),o(n,-e),o(n,e),o(-n,e)]},ol=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2];function Ud(i){$a(i,{center:rl.center,R:rl.R,outline:al,seed:31,fields:[{p:[[-150,40],[-8,26],[10,110],[26,206],[30,250],[-60,262],[-150,220]],c:"#D6DBC3"},{p:[[-6,10],[-18,-50],[-34,-110],[-160,-110],[-160,40],[-60,28]],c:"#E2DEC9"},{p:[[2,8],[180,-4],[176,-110],[-20,-110],[-10,-50]],c:"#E3DFC8",kind:5.52},{p:[[240,-2],[262,210],[352,200],[352,-40],[250,-60]],c:"#DADDC6"},{p:[[40,228],[252,217],[262,262],[36,262]],c:"#DFE0CB"},{p:[[262,214],[352,208],[352,330],[250,330]],c:"#E3DFC9"}],roads:[{l:sl,w:6.6,dash:[0]},{l:o1,w:5.6},{l:[[256,103],[282,102],[276,60],[282,10]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[34,252],[110,249],[170,246]],w:3,verge:0,c:"#DCD0BB"}],houses:[[86.6,268,9,15,3.2,-4,1.6],[104,272,9,7,3,0,1.2,1],[148,265,12,17,3.4,4,1.8,1],[131,318,10,16,3.4,-20,1.6],[150,312,12,11,3.2,-10,1.6,1],[-116,166,24,13,4.4,-62,2,1],[-128,140,26,12,4.4,-62,2],[-104,188,24,11,4,-62,1.8],[-122,116,14,11,3.6,-30,1.6]],trees:[{in:[[-140,46],[-12,32],[6,110],[22,204],[26,246],[-60,256],[-140,220]],n:330,gap:5.6,t:["broad","tall","round"],s:[.7,1.15],lod:"cxl",off:7},{in:[[238,-4],[260,208],[346,196],[346,-40],[250,-60],[186,-46],[190,-4]],n:110,gap:7.5,t:["broad","broad","round","tall"],s:[.9,1.5],lod:"cxl"},{in:[[8,9],[180,-3],[180,-14],[6,-4]],n:20,gap:7,t:["round","bush","broad"],s:[.8,1.2],lod:"cxl",off:3},{in:[[40,226],[250,215],[262,330],[36,330]],n:60,gap:9,t:["broad","round","bush"],s:[.8,1.3],lod:"cxl",not:[[[40,226],[180,219],[180,244],[40,250]]]},{in:[[-160,30],[-14,6],[-40,-110],[-160,-110]],n:26,gap:14,t:["broad","round"],s:[.9,1.4],lod:"cxl"},{in:[[-10,-10],[180,-20],[170,-108],[-24,-108]],n:10,gap:18,t:["round","bush"],s:[.8,1.2],lod:"cxl"}],poles:[{l:sl,off:-5.2,step:34}]})}var il=["#5F5A57","#69635F","#57524F","#716B66"],a1=["#43454C","#3B3D44","#4C4E55"],Nd=["#DCE1E2","#D5DBDD","#E3E7E7"],Od=(i,t,e)=>{i.obj(124,110),i.patch(al,.05,C(t),{kind:e})};function Bd(i,t){i.obj(124,110),i.strip(ll,8,.085,C(t)),i.strip([[33,14.6],[120,9],[214,3.2]],3.6,.08,C(t)),i.strip([[42,211.5],[140,206],[250,199.6]],3.6,.08,C(t)),i.strip([[36.8,14],[48.5,107.5]],5.4,.08,C(t)),i.strip([[81.6,113],[93.6,207]],4.2,.08,C(t));for(let e of[...Oe,...se]){let n=cl(e[0],e[1],.1,46);i.strip([[n[0][0]-8.7,n[0][1]+1.1],[n[1][0]-8.7,n[1][1]+1.1]],2.6,.078,C(t))}}function l1(i){i.at(66.4,111.6,-2.6,t=>{t.obj(0,0);for(let e of[-1,1])t.box(0,e*3,5,.35,5.2,C("#F4F5F5"));t.gable(0,0,5.4,6.6,5.2,6.8,{axis:"u",walls:!1,roof:C("#EDF1F4"),over:.6,edge:C("#7FB2DF")});for(let e of[-1,1])t.face("m",[[e*2.72,-3.2,5.2],[e*2.72,3.2,5.2],[e*2.72,0,6.7]],C("#7FB2DF"),[0,0,5])})}function Kc(i,t){_n(i,49.4,197.6,21,16.4,li,{roof:t?"#E3E7E7":"#DCE4EC",wall:"#F1EFE8",eave:4.4,ridge:6.6,doors:3}),_n(i,20.6,43.8,41,19,77,{roof:t?"#D5DEE8":"#C3D1E6",wall:"#E9ECEF",eave:5.6,ridge:8.2,doors:4,solar:t?1:0}),i.at(64,126.6,-4,e=>{e.obj(0,0),e.hip(0,0,9,7,3.3,5.2,{roof:C("#4F7FB5"),over:1}),e.box(0,0,8.6,6.6,3.1,C("#F6F4EE"),{y:.2}),e.box(0,-3.34,5,.1,1.5,C("#2C3B44"),{y:1.1,mat:"g"}),e.glow(0,-5,7)}),l1(i);for(let[e,n]of[[19.6,118.6],[18,108.6]])i.obj(e,n),i.box(e,n,1,1,2.6,C("#D9D3C7"))}function zd(i){let t=ue(41);Od(i,"#CBB592",4),Bd(i,"#C9C4B9"),Kc(i),i.obj(64,128),i.patch([[52,118.6],[79,117.4],[82,131],[72,139],[60,137]],.07,C("#7FA05A"),{kind:2}),Oe.forEach((s,r)=>Ii(i,s[0],s[1],91,13,li,{roof:il[0],vary:il,sheet:6,net:"#5C5A52",eave:2.7,ridge:5.2,gable:"#9A948A"})),se.forEach((s,r)=>Ii(i,s[0],s[1],90,12.6,li,{roof:il[0],vary:[1,3,4].includes(r)?a1:il,sheet:6,net:"#5C5A52",wall:[1,3,4].includes(r)?"shut":"net",side:"#4C4E55",eave:2.7,ridge:5.2,gable:"#9A948A"}));let e=(s,r,o,a,l=5,c=[.75,1.1])=>{let[h,u]=ol(s,r),f=cl(h+1.6,u,l,42);i.obj(h,u),i.patch(f,.066,C("#8E9B5E"),{kind:3});for(let g of $e(t,[h-16,u-46,h+16,u+46],o,2.2,p=>mn(f,p[0],p[1])))i.tree("lo-"+t.pick(a),g[0],g[1],t.r(...c))},n=["palm","palm","bush","round"];e(se[0],se[1],62,n,4.4),e(se[1],se[2],74,n,5),e(se[2],se[3],74,n,5),e(se[4],se[5],58,n,4),e([197.9,54.3],[224,52.6],40,n,2.6),e(Oe[4],Oe[5],34,["bush","round"],3.6);for(let[s,r,o,a]of[["broad",45,177.6,1.95],["broad",77.6,185,1.75],["round",78.6,199,1.3],["round",83.6,158,1.5],["round",81.6,147,1.3],["broad",34,160,1],["round",32,146,1.4],["round",30.6,132,1.5],["broad",33.6,153,.9],["round",138,193,1.6],["round",137.4,171,1.1],["round",136,157,1.2],["round",135,147,1.1],["round",134.6,134,1.4],["round",134,123.6,1.3],["round",114.6,195.6,1.2],["broad",172,193,1],["round",167,156,1.4],["broad",163,133,.9],["round",162.6,125,1.4],["broad",201,183,1.05],["round",156,88,1.3],["round",157.6,96,1.2],["round",153,42,1.4],["round",38,60,1.2],["broad",226,191,.8],["palm",27,119.6,1],["palm",31,119,1.05],["palm",35,118.6,.98],["palm",27,106.6,1.02],["palm",31,106.2,.96],["palm",43,120,1],["broad",12,11.6,1.1]])i.tree(s,r,o,a);i.at(133.4,114.6,-3,s=>{s.obj(0,0),s.box(0,0,8,5,.14,C("#4C6FC0"),{y:2.6});for(let r of[-1,1])for(let o of[-1,1])s.box(r*3.7,o*2.2,.12,.12,2.6,C("#D9D4CA"))}),xn(i,[[33.6,219],[18.6,117.4]],1.8,.2,"#CFC8BC"),xn(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.6,.16,"#CFC8BC"),Ht(i,40,111,-3,"#F5F5F3"),Ht(i,52,199,80,"#F2F2EE",!0),Ht(i,31,78,78,"#F2F2EE",!0),Ka(i,88,109.6,1.2,3);for(let[s,r]of me(ll,34,5,30))i.obj(s,r),i.box(s,r,.2,.2,7.5,C("#A9A59D"))}function Gd(i,t,e){Od(i,"#9DB573",2),Bd(i,"#DAD5CA"),[...Oe,...se].forEach((n,s)=>{Ii(i,n[0],n[1],91,12.8,li,{roof:Nd[0],vary:Nd,sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:5.5,fans:1,solar:e(s)});let r=s<6?-1:1,[o,a]=n;oi(i,o+r*6-7.4,a+r*47.6,"#EEF0F0")})}function Vd(i){let t=ue(42);Gd(i,t,e=>e%2?0:-1),Kc(i,1);for(let[e,n]of[[se[0],se[1]],[se[1],se[2]],[se[2],se[3]],[se[3],se[4]],[se[4],se[5]],[Oe[0],Oe[1]],[Oe[1],Oe[2]],[Oe[2],Oe[3]],[Oe[3],Oe[4]],[Oe[4],Oe[5]]]){let s=cl(...ol(e,n),.1,40);Xe(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad","lo-round"],t,[.85,1.05])}c1(i,t),i.obj(224,52),Xe(i,[[212,8],[222,94]],6,["lo-broad","lo-round"],t,[.9,1.1]),Xe(i,[[222,8],[231,92]],6,["lo-broad","lo-tall"],t,[.9,1.1])}function c1(i,t){i.obj(58,150),Ri(i,58,158,11,13,7);for(let[e,n,s,r]of[["broad",45,178,1.5],["broad",77.6,186,1.4],["flower",45,143,1.4],["flower",71,145,1.4],["round",74,168,1.4],["broad",38,160,1],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",34,88,1.1],["flower",41,96,1.3],["broad",12.6,12.6,1]])i.tree(e,n,s,r);xn(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),xn(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),Xe(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),Xe(i,[[18.6,102],[14,74]],3.4,["bush","round"],t,[.9,1.1]),Ht(i,45,111.2,-3,"#F2F2EE",!0),Ht(i,100,109.4,177,"#6D8B57",!0),Ht(i,180,106,-3,"#F2F2EE",!0);for(let e=0;e<4;e++)Ht(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of me(ll,26,5.2,18))Nn(i,e,n)}function kd(i){let t=ue(43);Gd(i,t,e=>e<6?2:-1),Kc(i,1),i.at(59,160,li,e=>{_n(e,0,0,40,18,0,{roof:"#3E4247",wall:"#F4F1E9",eave:7,ridge:9.6,doors:4,door:"#6D8B57"}),e.obj(26,0);for(let[n,s]of[[25,-5],[25,1.6],[31.6,-5],[31.6,1.6]])e.cyl(n,s,3,3,0,12.6,C("#E6E9EA"),{n:24}),e.cyl(n,s,3,.3,12.6,14.4,C("#D2D7D9"),{n:24});e.box(28.3,-1.6,1.4,1.4,17,C("#C9CED1")),e.bar([28.3,-1.6,16.6],[12,0,9.6],.8,C("#C9CED1"))}),i.at(33,86,80,e=>{e.obj(0,0),e.patch([[-14,-8],[14,-8],[14,8],[-14,8]],.08,C("#DAD5CA"),{kind:0}),Ka(e,-8,0,4.6,4.6,"#7E9B77"),Ka(e,3,0,4.6,4.6,"#7E9B77")}),Ii(i,224.6,52.4,88,12.8,li,{roof:"#A9C08B",vary:["#A9C08B","#B3C897","#A1B983"],sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",eave:2.9,ridge:5.5,fans:1,solar:-1}),oi(i,222.6,99.4,"#EEF0F0");for(let e=0;e<5;e++){let[n,s]=ol(Oe[e],Oe[e+1]);i.at(n+1.4,s,li,r=>{for(let o=0;o<9;o++){let a=-38+o*9.4;r.obj(a,0),r.face("m",[[a,-3.4,.7],[a+6.4,-3.4,.7],[a+6.4,3.4,2.1],[a,3.4,2.1]],C("#2B4473"),[a+3,0,-9]),r.face("m",[[a,-3.4,.66],[a+6.4,-3.4,.66],[a+6.4,3.4,2.06],[a,3.4,2.06]],C("#B9BEC2"),[a+3,0,99]);for(let l of[.9,5.5])r.box(a+l,1.6,.14,.14,1.7,C("#9A9FA2"));for(let l of[2.13,4.26])r.face("m",[[a+l-.05,-3.4,.74],[a+l+.05,-3.4,.74],[a+l+.05,3.4,2.14],[a+l-.05,3.4,2.14]],C("#8FA3C6"),[a+3,0,-9])}})}for(let[e,n]of[[se[0],se[1]],[se[1],se[2]],[se[2],se[3]],[se[3],se[4]],[se[4],se[5]]]){let s=cl(...ol(e,n),.1,40);Xe(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad"],t,[.85,1.05])}for(let[e,n,s,r]of[["broad",77.6,190,1.2],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",12.6,12.6,1],["flower",78,128,1.4],["round",34,206,1.3]])i.tree(e,n,s,r);xn(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),xn(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),Xe(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),Ht(i,45,111.2,-3,"#F2F2EE",!0),Ht(i,100,109.4,177,"#6D8B57",!0),Ht(i,180,106,-3,"#F2F2EE",!0),Ht(i,44,150,80,"#F2F2EE",!0);for(let e=0;e<4;e++)Ht(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of me(ll,26,5.2,18))Nn(i,e,n)}var Hd={salaya:{PLOT:Ue,outline:zr,frontEdge:6,context:Ed,car:Ht,traffic:[{path:Ue.hwy,off:[3.1,6.8,-3.1,-6.8],n:10,v:[15,21]},{path:Ue.front,off:[2,-2],n:3,v:[8,11]}],keys:["now","family","farm","holiday"],states:[Ad,wd,Td,Cd],aoRect:[-172,-172,344],aoFile:i=>`salaya-ao-${i}.webp`,splat:"salaya-soil.webp",splatRect:[-125,-76,254,154],views:[{wide:{th:2.12,ph:.92},tall:{th:1.66,ph:.8}},{wide:{th:1.98,ph:.92},tall:{th:1.6,ph:.8}},{wide:{th:2.02,ph:.9},tall:{th:1.62,ph:.78}},{wide:{th:2.2,ph:.92},tall:{th:1.72,ph:.8}}]},farm1:{PLOT:nl,outline:zs,frontEdge:5,wallTop:2,context:Rd,car:Ht,traffic:[{path:el,off:[2.1,-2.1],n:6,v:[11,15]}],keys:["now","renewed","town"],states:[Dd,Fd,Ld],aoRect:[-144,-144,288],aoFile:i=>`farm1-ao-${i}.webp`,views:[{wide:{th:.52,ph:.9},tall:{th:.42,ph:.8}},{wide:{th:.5,ph:.9},tall:{th:.4,ph:.8}},{wide:{th:.34,ph:.92},tall:{th:.36,ph:.82}}]},farm3:{PLOT:rl,outline:al,frontEdge:2,wallTop:2,context:Ud,car:Ht,traffic:[{path:sl,off:[1.6,-1.6],n:4,v:[9,13]}],keys:["now","renewed","complete"],states:[zd,Vd,kd],aoRect:[-210,-210,420],aoFile:i=>`farm3-ao-${i}.webp`,views:[{wide:{th:-.62,ph:.9},tall:{th:-.5,ph:.72}},{wide:{th:-.55,ph:.9},tall:{th:-.46,ph:.72}},{wide:{th:-.8,ph:.9},tall:{th:-.6,ph:.72}}]}};var Vr=(i,t)=>i.querySelector(t),$c=(i,t)=>[].slice.call(i.querySelectorAll(t)),ci=(i,t,e)=>Math.min(e,Math.max(t,i)),Wd=i=>{let t=Math.round(i*60/5)*5;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};function u1(i,t={}){let e=Hd[i.getAttribute("data-l3d")];if(!e||i.__l3d)return!!e;let n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=Math.min(screen.width,screen.height)<700,r=Vr(i,".l3d-view"),o=Vr(i,".l3d-space"),a=document.createElement("canvas");a.className="l3d-canvas",a.setAttribute("aria-hidden","true"),r.insertBefore(a,Vr(i,".l3d-labels"));let l=i.getAttribute("data-ver"),c=Vr(i,".l3d-range"),h=Vr(i,".l3d-clock"),u,f={...e,aoFile:z=>e.aoFile(z)+"?v="+l,splat:e.splat+"?v="+l};try{u=new Ja({canvas:a,root:r,site:f,assets:"/assets/land3d/",shadow:s?2048:4096,still:n||t.still,keep:t.keep,date:t.date,onReady:D,onTone:z=>{i.style.setProperty("--a",z.top),i.style.setProperty("--b",z.bottom),i.classList.toggle("is-night",z.dark)}})}catch{return a.remove(),!1}i.__l3d=u,a.addEventListener("webglcontextlost",z=>{z.preventDefault(),i.classList.remove("is-live")});let g=0,p=0,_=!1,d=!1,m=Math.min(devicePixelRatio||1,2),v=0,E=0,y=-1e9,w=n||t.still?1:0,M=9,x=6.45,S=()=>{!g&&d&&(g=requestAnimationFrame(R))};u.onNeed=S,u.setTime(w?M:x),u.lineAt(w),F();function R(z){if(g=0,!d)return;let rt=z-p;if(!n&&w>=1&&z-y>9e3&&!u.go&&!u.tr&&rt<30){S();return}let At=ci(rt/1e3,.001,.12);if(p=z,_&&w<1){w=Math.min(1,w+At/3);let Nt=1-(1-w)**3;u.setTime(x+(M-x)*Nt),u.lineAt(Math.min(1,w*1.25)),F()}let ut=u.frame(At,!n);rt<200&&++E>12&&(v+=rt,E===60&&(v/48>(z-y>9e3?46:27)&&m>1&&(m=Math.max(1,m*.8),T()),E=0,v=0)),(ut||u.need||w<1)&&S()}function T(){let z=r.getBoundingClientRect(),rt=o.getBoundingClientRect();if(z.width<10||z.height<10)return;let At=rt.left-z.left>60,ut=rt.width,Nt=At?Math.min(ut*.26,Math.max(0,780-ut)*.55):0;u.resize(Math.round(z.width),Math.round(z.height),m,{wide:At,x0:rt.left-z.left-(At?12:0),y0:rt.top-z.top+(At?26:0),x1:rt.right-z.left+Nt,y1:rt.bottom-z.top-(At?34:0)})}function D(){if(u.frame(0,!1),i.classList.add("is-live"),t.still)return;let z=1,rt=()=>{z<e.keys.length&&(u.ensure(z),u.loadAO(z),z++,setTimeout(At,350))},At=()=>"requestIdleCallback"in window?requestIdleCallback(rt,{timeout:1500}):rt();setTimeout(At,3200)}new ResizeObserver(()=>{T(),S()}).observe(r),T(),new IntersectionObserver(z=>{d=z[z.length-1].isIntersecting,p=performance.now(),E=0,v=0,d&&S()},{rootMargin:"80px"}).observe(r),new IntersectionObserver((z,rt)=>{z[z.length-1].isIntersecting&&(_=!0,rt.disconnect(),S())},{threshold:.35}).observe(r),document.addEventListener("visibilitychange",()=>{p=performance.now(),S()});function F(){c&&(c.value=u.t,c.style.setProperty("--p",(u.t-c.min)/(c.max-c.min)*100+"%"),c.setAttribute("aria-valuetext",Wd(u.t))),h&&(h.textContent=Wd(u.t))}let P=$c(i,".l3d-tab"),U=$c(i,".l3d-cap");function G(z){let rt=e.keys.indexOf(z);rt<0||(P.forEach(At=>{let ut=At.getAttribute("data-mode")===z;At.classList.toggle("on",ut),At.setAttribute("aria-selected",ut?"true":"false")}),U.forEach(At=>At.classList.toggle("on",At.getAttribute("data-mode")===z)),k(),u.show(rt,n),S())}i.pick=G;let k=()=>{y=performance.now()},O=()=>{u.touched=!0,u.auto=!1,w<1&&(w=1,u.lineAt(1)),u.go=null,k()};P.forEach((z,rt)=>{z.addEventListener("click",()=>G(z.getAttribute("data-mode"))),z.addEventListener("keydown",At=>{let ut=At.key==="ArrowRight"?1:At.key==="ArrowLeft"?-1:0;if(ut){let Nt=P[(rt+ut+P.length)%P.length];Nt.focus(),G(Nt.getAttribute("data-mode"))}})}),c&&c.addEventListener("input",()=>{w<1&&(w=1,u.lineAt(1)),k(),u.setTime(+c.value),F(),S()});let K={dims:z=>{let rt=!u.dims;u.setDims(rt),z.classList.toggle("on",rt),z.setAttribute("aria-pressed",rt?"true":"false"),i.classList.toggle("has-dims",rt)},in:()=>X(1.5),out:()=>X(1/1.5),full:()=>Ct(!i.classList.contains("is-full"))};$c(i,"[data-act]").forEach(z=>z.addEventListener("click",()=>{K[z.getAttribute("data-act")](z),k(),S()}));function X(z,rt){O();let At=ci(u.zoom*z,.8,7),ut=At<1.12;u.fly({th:u.th,ph:u.ph,zoom:ut?1:At,x:ut?0:rt?rt.x:u.tgt.x,z:ut?0:rt?rt.z:u.tgt.z},.7),S()}let Z=new Map,et=null,ot=0,It=null,q=()=>{let z=[...Z.values()],rt=z.reduce((ut,Nt)=>ut+Nt.x,0)/z.length,At=z.reduce((ut,Nt)=>ut+Nt.y,0)/z.length;return{x:rt,y:At,d:z.length>1?Math.hypot(z[0].x-z[1].x,z[0].y-z[1].y):0}};r.addEventListener("pointerdown",z=>{if(!z.target.closest("button,a,input")){Z.set(z.pointerId,{x:z.clientX,y:z.clientY}),Z.size===1&&(ot=0),et=q(),u.drag=!0,u.vx=0;try{r.setPointerCapture(z.pointerId)}catch{}}}),r.addEventListener("pointermove",z=>{if(!Z.has(z.pointerId))return;Z.set(z.pointerId,{x:z.clientX,y:z.clientY});let rt=q(),At=rt.x-et.x,ut=rt.y-et.y;if(ot+=Math.abs(At)+Math.abs(ut)+Math.abs(rt.d-et.d),ot<5){et=rt;return}if(u.touched||(u.th+=u.swA,u.sway=u.swA=0,O()),k(),Z.size===1&&(z.buttons&2||z.shiftKey)){let Nt=u.base.d/u.zoom*62e-5,qt=Math.sin(u.th),kt=Math.cos(u.th);u.tgt.x=ci(u.tgt.x-(At*kt+ut*qt)*Nt,-140,140),u.tgt.z=ci(u.tgt.z+(At*qt-ut*kt)*Nt,-140,140)}else{let Nt=Math.max(320,Math.min(u.w,1100)),qt=-At/Nt*3.4;u.th+=qt;let kt=performance.now(),Ae=Math.max(8,kt-(et.t||kt-16));u.vx=u.vx*.6+qt/Ae*1e3*.4,(z.pointerType==="mouse"||Z.size>1||i.classList.contains("is-full"))&&(u.ph=ci(u.ph-ut/520,.12,1.3)),Z.size>1&&et.d&&(u.zoom=ci(u.zoom*rt.d/et.d,.8,7))}et=rt,et.t=performance.now(),S()});let ht=z=>{if(Z.delete(z.pointerId)){if(et=Z.size?q():null,u.drag=Z.size>0,et&&performance.now()-(et.t||0)>90&&(u.vx=0),!Z.size&&z.type==="pointerup"&&ot<5){let rt=r.getBoundingClientRect(),At=z.clientX-rt.left,ut=z.clientY-rt.top,Nt=performance.now();if(It&&Nt-It.t<340&&Math.hypot(It.x-At,It.y-ut)<26){It=null;let qt=u.pick(At,ut);u.zoom>1.7?X(.01):qt&&Math.hypot(qt.x,qt.z)<e.PLOT.R&&X(2.5/u.zoom,qt)}else It={t:Nt,x:At,y:ut}}else ot>=5&&(It=null);Math.abs(u.vx)>3&&(u.vx=3*Math.sign(u.vx)),S()}};["pointerup","pointercancel"].forEach(z=>r.addEventListener(z,ht)),r.addEventListener("contextmenu",z=>z.preventDefault()),["gesturestart","gesturechange"].forEach(z=>r.addEventListener(z,rt=>rt.preventDefault())),r.addEventListener("wheel",z=>{(z.ctrlKey||z.metaKey||i.classList.contains("is-full"))&&(z.preventDefault(),O(),u.zoom=ci(u.zoom*Math.exp(-z.deltaY*(z.ctrlKey?.01:.0016)),.8,7),u.zoom<1&&u.tgt.multiplyScalar(.9),S())},{passive:!1}),r.addEventListener("keydown",z=>{let rt={ArrowLeft:[.14,0,1],ArrowRight:[-.14,0,1],ArrowUp:[0,-.08,1],ArrowDown:[0,.08,1],"+":[0,0,1.3],"=":[0,0,1.3],"-":[0,0,.7692307692307692]}[z.key];rt&&(z.preventDefault(),O(),u.th+=rt[0],u.ph=ci(u.ph+rt[1],.12,1.3),u.zoom=ci(u.zoom*rt[2],.8,7),S())});let xt=!1;function Ct(z,rt){z!==i.classList.contains("is-full")&&(i.classList.toggle("is-full",z),document.documentElement.classList.toggle("l3d-lock",z),z?(i.style.setProperty("--was",i.offsetHeight+"px"),history.pushState({l3d:1},""),xt=!0):xt&&!rt?(xt=!1,history.back()):xt=!1,T(),S())}return addEventListener("popstate",()=>{i.classList.contains("is-full")&&Ct(!1,!0)}),addEventListener("keydown",z=>{z.key==="Escape"&&Ct(!1)}),!0}window.SukmartLand3D={mount:u1};})();
