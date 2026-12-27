/* land3d — plot models. Includes three.js r188 (MIT, threejs.org) */
(()=>{var op=Object.defineProperty;var rr=(i,t)=>{for(var e in t)op(i,e,{get:t[e],enumerable:!0})};var ju=0,yc=1,Qu=2;var as=1,qu=2,ks=3,Vi=0,tn=1,gn=2,ls=0,Ws=1,Mc=2,bc=3,Sc=4,Or=5;var cs=100,td=101,ed=102,nd=103,id=104,Ma=200,Hi=201,sd=202,rd=203,Ec=204,Ac=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,Xo=0,Yo=1,Zo=2,Is=3,Jo=4,Ko=5,$o=6,jo=7,wc=0,md=1,gd=2,si=0,Tc=1,Cc=2,Rc=3,Dc=4,zr=5,Ic=6,Pc=7;var Fc=300,Mi=301,ki=302,Gr=303,Vr=304,rs=1e3,Qn=1001,Qo=1002,Ie=1003,ba=1004;var Lc=1005;var Be=1006,xd=1007;var Hn=1008;var je=1009,Nc=1010,Uc=1011,Xs=1012,Sa=1013,kn=1014,An=1015,Wn=1016,Ea=1017,Aa=1018,hs=1020,Bc=35902,Oc=35899,zc=1021,Gc=1022,hn=1023,ti=1026,ri=1027,Ys=1028,wa=1029,Wi=1030,Ta=1031;var Ca=1033,Hr=33776,kr=33777,Wr=33778,Xr=33779,Ra=35840,Da=35841,Ia=35842,Pa=35843,Fa=36196,La=37492,Na=37496,Ua=37488,Ba=37489,Yr=37490,Oa=37491,za=37808,Ga=37809,Va=37810,Ha=37811,ka=37812,Wa=37813,Xa=37814,Ya=37815,Za=37816,Ja=37817,Ka=37818,$a=37819,ja=37820,Qa=37821,qa=36492,tl=36494,el=36495,nl=36283,il=36284,Zr=36285,sl=36286;var fr=2300,qo=2301,Ho=2302,hc=2303,uc=2400,dc=2401,fc=2402;var _d=3200;var rl=0,vd=1,Xn="",qe="srgb",pr="srgb-linear",mr="linear",me="srgb";var ko=7680;var yd=519,Md=512,bd=513,Sd=514,Vc=515,Ed=516,Ad=517,Hc=518,kc=519,wd=35044;var Wc="300 es",Tn=2e3,Ps=2001;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lp.Float16Array=Float16Array);function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=Fs("canvas");return i.style.display="block",i}var vu={},Ls=null;function Xc(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Cd(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=Cd(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in vu||(vu[t]=!0,zt(...i))}function Rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dd={[Xo]:Xo,[Zo]:$o,[Jo]:Jo,[Is]:Ko,[Yo]:Yo,[$o]:Zo,[jo]:jo,[Ko]:Is},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,ta=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function hp(i,t){return(i%t+t)%t}function Vl(i,t,e){return(1-e)*i+e*t}function ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jc=class jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var kt=jc,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],g=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==d||c!==g||h!==p){let u=l*d+c*g+h*p+f*y;u<0&&(d=-d,g=-g,p=-p,y=-y,u=-u);let m=1-a;if(u<.9995){let M=Math.acos(u),b=Math.sin(M);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b,l=l*m+d*a,c=c*m+g*a,h=h*m+p*a,f=f*m+y*a}else{l=l*m+d*a,c=c*m+g*a,h=h*m+p*a,f=f*m+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],g=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*g-c*d,t[e+1]=l*p+h*d+c*f-a*g,t[e+2]=c*p+h*g+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),g=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*g*p,this._y=c*g*f-d*h*p,this._z=c*h*p+d*g*f,this._w=c*h*f-d*g*p;break;case"YXZ":this._x=d*h*f+c*g*p,this._y=c*g*f-d*h*p,this._z=c*h*p-d*g*f,this._w=c*h*f+d*g*p;break;case"ZXY":this._x=d*h*f-c*g*p,this._y=c*g*f+d*h*p,this._z=c*h*p+d*g*f,this._w=c*h*f-d*g*p;break;case"ZYX":this._x=d*h*f-c*g*p,this._y=c*g*f+d*h*p,this._z=c*h*p-d*g*f,this._w=c*h*f+d*g*p;break;case"YZX":this._x=d*h*f+c*g*p,this._y=c*g*f+d*h*p,this._z=c*h*p-d*g*f,this._w=c*h*f-d*g*p;break;case"XZY":this._x=d*h*f-c*g*p,this._y=c*g*f-d*h*p,this._z=c*h*p+d*g*f,this._w=c*h*f+d*g*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var G=Qc,Hl=new G,yu=new _n,qc=class qc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],g=n[5],p=n[8],y=s[0],u=s[3],m=s[6],M=s[1],b=s[4],_=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*u+a*b+l*S,r[6]=o*m+a*_+l*x,r[1]=c*y+h*M+f*T,r[4]=c*u+h*b+f*S,r[7]=c*m+h*_+f*x,r[2]=d*y+g*M+p*T,r[5]=d*u+g*b+p*S,r[8]=d*m+g*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,g=c*r-o*l,p=e*f+n*d+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};qc.prototype.isMatrix3=!0;var Vt=qc,kl=new Vt,Mu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Qt=fp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Fs("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var mp=0,Xl=new G,mn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Be,o=Hn,a=hn,l=je,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Jr(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Fc;mn.DEFAULT_ANISOTROPY=1;var th=class th{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],p=l[9],y=l[2],u=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(p-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(p+u)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(g+1)/2,T=(m+1)/2,S=(h+d)/4,x=(f+y)/4,w=(p+u)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((u-p)*(u-p)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(u-p)/M,this.y=(f-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};th.prototype.isVector4=!0;var Me=th,na=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ya=class ya{constructor(t,e,n,s,r,o,a,l,c,h,f,d,g,p,y,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,g,p,y,u)}set(t,e,n,s,r,o,a,l,c,h,f,d,g,p,y,u){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=g,m[7]=p,m[11]=y,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+p*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=p+g*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,g=l*f,p=c*h,y=c*f;e[0]=d+y*a,e[4]=p*a-g,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=g*a-p,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,g=l*f,p=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,g=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-g,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=g*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=p*f+g,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,g=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=g*f-p,e[2]=p*f-g,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,xp)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ci.crossVectors(n,yn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ci.crossVectors(n,yn)),Ci.normalize(),po.crossVectors(yn,Ci),s[0]=Ci.x,s[4]=po.x,s[8]=yn.x,s[1]=Ci.y,s[5]=po.y,s[9]=yn.y,s[2]=Ci.z,s[6]=po.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],g=n[13],p=n[2],y=n[6],u=n[10],m=n[14],M=n[3],b=n[7],_=n[11],T=n[15],S=s[0],x=s[4],w=s[8],R=s[12],C=s[1],P=s[5],F=s[9],I=s[13],N=s[2],z=s[6],k=s[10],U=s[14],K=s[3],W=s[7],Z=s[11],st=s[15];return r[0]=o*S+a*C+l*N+c*K,r[4]=o*x+a*P+l*z+c*W,r[8]=o*w+a*F+l*k+c*Z,r[12]=o*R+a*I+l*U+c*st,r[1]=h*S+f*C+d*N+g*K,r[5]=h*x+f*P+d*z+g*W,r[9]=h*w+f*F+d*k+g*Z,r[13]=h*R+f*I+d*U+g*st,r[2]=p*S+y*C+u*N+m*K,r[6]=p*x+y*P+u*z+m*W,r[10]=p*w+y*F+u*k+m*Z,r[14]=p*R+y*I+u*U+m*st,r[3]=M*S+b*C+_*N+T*K,r[7]=M*x+b*P+_*z+T*W,r[11]=M*w+b*F+_*k+T*Z,r[15]=M*R+b*I+_*U+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],g=t[14],p=t[3],y=t[7],u=t[11],m=t[15],M=l*g-c*d,b=a*g-c*f,_=a*d-l*f,T=o*g-c*h,S=o*d-l*h,x=o*f-a*h;return e*(y*M-u*b+m*_)-n*(p*M-u*T+m*S)+s*(p*b-y*T+m*x)-r*(p*_-y*S+u*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],g=t[11],p=t[12],y=t[13],u=t[14],m=t[15],M=e*a-n*o,b=e*l-s*o,_=e*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*y-f*p,R=h*u-d*p,C=h*m-g*p,P=f*u-d*y,F=f*m-g*y,I=d*m-g*u,N=M*I-b*F+_*P+T*C-S*R+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(a*I-l*F+c*P)*z,t[1]=(s*F-n*I-r*P)*z,t[2]=(y*x-u*S+m*T)*z,t[3]=(d*S-f*x-g*T)*z,t[4]=(l*C-o*I-c*R)*z,t[5]=(e*I-s*C+r*R)*z,t[6]=(u*_-p*x-m*b)*z,t[7]=(h*x-d*_+g*b)*z,t[8]=(o*F-a*C+c*w)*z,t[9]=(n*C-e*F-r*w)*z,t[10]=(p*S-y*_+m*M)*z,t[11]=(f*_-h*S-g*M)*z,t[12]=(a*R-o*P-l*w)*z,t[13]=(e*P-n*R+s*w)*z,t[14]=(y*b-p*T-u*M)*z,t[15]=(h*T-f*b+d*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,g=r*h,p=r*f,y=o*h,u=o*f,m=a*f,M=l*c,b=l*h,_=l*f,T=n.x,S=n.y,x=n.z;return s[0]=(1-(y+m))*T,s[1]=(g+_)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(g-_)*S,s[5]=(1-(d+m))*S,s[6]=(u+M)*S,s[7]=0,s[8]=(p+b)*x,s[9]=(u-M)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ps)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Tn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ps)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ya.prototype.isMatrix4=!0;var fe=ya,gs=new G,Nn=new fe,gp=new G(0,0,0),xp=new G(1,1,1),Ci=new G,po=new G,yn=new G,Su=new fe,Eu=new _n,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_p=0,Au=new G,xs=new _n,di=new fe,mo=new G,or=new G,vp=new G,yp=new _n,wu=new G(1,0,0),Tu=new G(0,1,0),Cu=new G(0,0,1),Ru={type:"added"},Mp={type:"removed"},_s={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,Jl=!0,vn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new vi,n=new _n,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Vt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(or,mo,this.up):di.lookAt(mo,or,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(di),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),_s.child=t,this.dispatchEvent(_s),_s.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};vn.DEFAULT_UP=new G(0,1,0);var xi=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let u=e.getJointPose(y,n),m=this._getHandJoint(c,y);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,p=.005;c.inputState.pinching&&d>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=hp(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Kl(o,r,t+1/3),this.g=Kl(o,r,t),this.b=Kl(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Qt.workingToColorSpace(ln.copy(this),t),Math.round(qt(ln.r*255,0,255))*65536+Math.round(qt(ln.g*255,0,255))*256+Math.round(qt(ln.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=qe){Qt.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(ts),Un.s===0&&(Un.h=ts.h),ts.s===0&&(ts.h=Un.h);let n=Vl(Un.h,ts.h,e),s=Vl(Un.s,ts.s,e),r=Vl(Un.l,ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Lt;Lt.NAMES=Id;var Bs=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new G,fi=new G,$l=new G,pi=new G,vs=new G,ys=new G,Du=new G,jl=new G,Ql=new G,ql=new G,tc=new Me,ec=new Me,nc=new Me,_r=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),fi.subVectors(n,e),$l.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(fi),l=Bn.dot($l),c=fi.dot(fi),h=fi.dot($l),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(nc,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),fi.subVectors(t,e),Bn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Bn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),ys.subVectors(r,n),jl.subVectors(t,n);let l=vs.dot(jl),c=ys.dot(jl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=vs.dot(Ql),f=ys.dot(Ql);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(vs,o);ql.subVectors(t,r);let g=vs.dot(ql),p=ys.dot(ql);if(p>=0&&g<=p)return e.copy(r);let y=g*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ys,a);let u=h*p-g*f;if(u<=0&&f-h>=0&&g-p>=0)return Du.subVectors(r,s),a=(f-h)/(f-h+(g-p)),e.copy(s).addScaledVector(Du,a);let m=1/(u+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector(vs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ar),xo.subVectors(this.max,ar),Ms.subVectors(t.a,ar),bs.subVectors(t.b,ar),Ss.subVectors(t.c,ar),!ic(Sp,Ms,bs,Ss,xo)))return!1;Ri.subVectors(bs,Ms),Di.subVectors(Ss,bs),es.subVectors(Ms,Ss);let e=[0,-Ri.z,Ri.y,0,-Di.z,Di.y,0,-es.z,es.y,Ri.z,0,-Ri.x,Di.z,0,-Di.x,es.z,0,-es.x,-Ri.y,Ri.x,0,-Di.y,Di.x,0,-es.y,es.x,0];return ic(e,Ms,bs,Ss,xo)?(_o.crossVectors(Ri,Di),e=[_o.x,_o.y,_o.z],ic(e,Ms,bs,Ss,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new G,new G,new G,new G,new G,new G,new G,new G],On=new G,go=new ni,Ms=new G,bs=new G,Ss=new G,Ri=new G,Di=new G,es=new G,ar=new G,xo=new G,_o=new G,ns=new G,Sp=[1,0,0,0,1,0,0,0,1];function ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ve=new G,vo=new kt,Ep=0,Gn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dp(t,this.array)}};var vr=class extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=new ni,lr=new G,sc=new G,Pi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(sc)),this.expandByPoint(lr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,wn=new fe,rc=new vn,Es=new G,Mn=new ni,cr=new ni,$n=new G,yo=new G,Mo=new G,cn=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Mn.min),Mo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(yo.addVectors(Mn.min,cr.min),Mo.addVectors(Mn.max,cr.max),Mn.expandByPoint(yo),Mn.expandByPoint(Mo)):(Mn.expandByPoint(cr.min),Mn.expandByPoint(cr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),$n.add(Es)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new G,l[R]=new G;let h=new G,f=new G,d=new G,g=new kt,p=new kt,y=new kt,u=new G,m=new G;function M(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),g.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,P),f.sub(h),d.sub(h),p.sub(g),y.sub(g);let F=1/(p.x*y.y-y.x*p.y);isFinite(F)&&(u.copy(f).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(F),a[R].add(u),a[C].add(u),a[P].add(u),l[R].add(m),l[C].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,C=b.length;R<C;++R){let P=b[R],F=P.start,I=P.count;for(let N=F,z=Math.min(t.count,F+I);N<z;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new G,T=new G,S=new G,x=new G;function w(R){S.fromBufferAttribute(s,R),x.copy(S);let C=a[R];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,C);let F=T.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,F)}for(let R=0,C=n.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let d=0,g=t.count;d<g;d+=3){let p=t.getX(d+0),y=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),g=0,p=0;for(let y=0,u=l.length;y<u;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[g++]}return new Gn(d,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=t(d,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new G,Tp=new G,Cp=new Vt,zn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rp=0,Fi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ws,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new G,ac=new G,bo=new G,So=new G,sa=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=So.dot(this.direction),l=-So.dot(bo),c=So.lengthSq(),h=Math.abs(1-o*o),f,d,g,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let y=1/h;f*=y,d*=y,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ac).addScaledVector(bo,d),g}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,p=e.x-o.x,y=e.y-o.y,u=e.z-o.z,m=n.x-o.x,M=n.y-o.y,b=n.z-o.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,w,R,C,P,F,I,N,z,k,U,K;if(_>=T&&_>=S?(R=l,F=f,z=p,K=m,l>=0?(x=c,w=h,C=d,P=g,I=y,N=u,k=M,U=b):(x=h,w=c,C=g,P=d,I=u,N=y,k=b,U=M)):T>=S?(R=c,F=d,z=y,K=M,c>=0?(x=h,w=l,C=g,P=f,I=u,N=p,k=b,U=m):(x=l,w=h,C=f,P=g,I=p,N=u,k=m,U=b)):(R=h,F=g,z=u,K=b,h>=0?(x=l,w=c,C=f,P=d,I=p,N=y,k=m,U=M):(x=c,w=l,C=d,P=f,I=y,N=p,k=M,U=m)),R===0)return null;let W=x/R,Z=w/R,st=1/R,rt=C-W*F,Gt=P-Z*F,$=I-W*z,ht=N-Z*z,gt=k-W*K,It=U-Z*K,at=gt*ht-It*$,Ft=rt*It-Gt*gt,$t=$*Gt-ht*rt;if(s){if(at<0||Ft<0||$t<0)return null}else if((at<0||Ft<0||$t<0)&&(at>0||Ft>0||$t>0))return null;let bt=at+Ft+$t;if(bt===0)return null;let ie=st*(at*F+Ft*z+$t*K);return(bt>0?ie<0:ie>0)?null:this.at(ie/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new fe,is=new sa,Eo=new Pi,Pu=new G,Ao=new G,wo=new G,To=new G,Fu=new G,Lu=new G,Nu=new G,Co=new kt,Ro=new kt,Do=new kt,lc=new Me,Io=new Me,Uu=new G,Po=new G,Pe=class extends vn{constructor(t=new cn,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Io.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(lc.fromBufferAttribute(o[c],e),a?Io.addScaledVector(lc,f):Io.addScaledVector(lc.sub(n),f))}n.add(Io)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Eo.containsPoint(is.origin)===!1&&(is.intersectSphere(Eo,Pu)===null||is.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let u=d[p],m=o[u.materialIndex],M=Math.max(u.start,g.start),b=Math.min(a.count,Math.min(u.start+u.count,g.start+g.count));for(let _=M,T=b;_<T;_+=3){let S=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);s=Fo(this,m,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let u=p,m=y;u<m;u+=3){let M=a.getX(u),b=a.getX(u+1),_=a.getX(u+2);s=Fo(this,o,t,n,c,h,f,M,b,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let u=d[p],m=o[u.materialIndex],M=Math.max(u.start,g.start),b=Math.min(l.count,Math.min(u.start+u.count,g.start+g.count));for(let _=M,T=b;_<T;_+=3){let S=_,x=_+1,w=_+2;s=Fo(this,m,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let u=p,m=y;u<m;u+=3){let M=u,b=u+1,_=u+2;s=Fo(this,o,t,n,c,h,f,M,b,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Fo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ao),i.getVertexAttribute("position",l,wo),i.getVertexAttribute("position",c,To);let h=Dp(i,t,e,n,Ao,wo,To,Uu);if(h){let f=new G;_r.getBarycoord(Uu,Ao,wo,To,f),s&&(i.getVertexAttribute("uv",a,Co),i.getVertexAttribute("uv",l,Ro),i.getVertexAttribute("uv",c,Do),h.uv=new kt().addScaledVector(Co,f.x).addScaledVector(Ro,f.y).addScaledVector(Do,f.z)),r&&(i.getVertexAttribute("uv1",a,Co),i.getVertexAttribute("uv1",l,Ro),i.getVertexAttribute("uv1",c,Do),h.uv1=new kt().addScaledVector(Co,f.x).addScaledVector(Ro,f.y).addScaledVector(Do,f.z)),o&&(i.getVertexAttribute("normal",a,Fu),i.getVertexAttribute("normal",l,Lu),i.getVertexAttribute("normal",c,Nu),h.normal=new G().addScaledVector(Fu,f.x).addScaledVector(Lu,f.y).addScaledVector(Nu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};_r.getNormal(Ao,wo,To,d.normal),h.face=d,h.barycoord=f}return h}var Vn=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ie,h=Ie,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new fe,Bu=new fe,Lo=[],Ou=new ni,Ip=new fe,hr=new Pe,ur=new Pi,Li=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ip)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Ou.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),ur.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Bu.multiplyMatrices(n,As),hr.matrixWorld=Bu,hr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,Ys,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ss=new Pi,Pp=new kt(.5,.5),No=new G,Ni=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],g=r[7],p=r[8],y=r[9],u=r[10],m=r[11],M=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,g-h,m-p,T-M).normalize(),s[1].setComponents(c+o,g+h,m+p,T+M).normalize(),s[2].setComponents(c+a,g+f,m+y,T+b).normalize(),s[3].setComponents(c-a,g-f,m-y,T-b).normalize(),n)s[4].setComponents(l,d,u,_).normalize(),s[5].setComponents(c-l,g-d,m-u,T-_).normalize();else if(s[4].setComponents(c-l,g-d,m-u,T-_).normalize(),e===Tn)s[5].setComponents(c+l,g+d,m+u,T+_).normalize();else if(e===Ps)s[5].setComponents(l,d,u,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Pp.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new fe,ra=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var br=class extends mn{constructor(t=[],e=Mi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends mn{constructor(t,e,n=kn,s,r,o,a=Ie,l=Ie,c,h=ti,f=1){if(h!==ti&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends yi{constructor(t,e=kn,n=Mi,s,r,o=Ie,a=Ie,l,c=ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Os=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,g=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function p(y,u,m,M,b,_,T,S,x,w,R){let C=_/x,P=T/w,F=_/2,I=T/2,N=S/2,z=x+1,k=w+1,U=0,K=0,W=new G;for(let Z=0;Z<k;Z++){let st=Z*P-I;for(let rt=0;rt<z;rt++){let Gt=rt*C-F;W[y]=Gt*M,W[u]=st*b,W[m]=N,c.push(W.x,W.y,W.z),W[y]=0,W[u]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(rt/x),f.push(1-Z/w),U+=1}}for(let Z=0;Z<w;Z++)for(let st=0;st<x;st++){let rt=d+st+z*Z,Gt=d+st+z*(Z+1),$=d+(st+1)+z*(Z+1),ht=d+(st+1)+z*Z;l.push(rt,Gt,ht),l.push(Gt,$,ht),K+=6}a.addGroup(g,K,R),g+=K,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class i extends cn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],g=[],p=0,y=[],u=n/2,m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(g,2));function M(){let _=new G,T=new G,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let R=[],C=w/r,P=C*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,N=I*l+a,z=Math.sin(N),k=Math.cos(N);T.x=P*z,T.y=-C*n+u,T.z=P*k,f.push(T.x,T.y,T.z),_.set(z,x,k).normalize(),d.push(_.x,_.y,_.z),g.push(I,1-C),R.push(p++)}y.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let C=y[R][w],P=y[R+1][w],F=y[R+1][w+1],I=y[R][w+1];(t>0||R!==0)&&(h.push(C,P,I),S+=3),(e>0||R!==r-1)&&(h.push(P,F,I),S+=3)}c.addGroup(m,S,0),m+=S}function b(_){let T=p,S=new kt,x=new G,w=0,R=_===!0?t:e,C=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,u*C,0),d.push(0,C,0),g.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let N=F/s*l+a,z=Math.cos(N),k=Math.sin(N);x.x=R*k,x.y=u*C,x.z=R*z,f.push(x.x,x.y,x.z),d.push(0,C,0),S.x=z*.5+.5,S.y=k*.5*C+.5,g.push(S.x,S.y),p++}for(let F=0;F<s;F++){let I=T+F,N=P+F;_===!0?h.push(N,N+1,I):h.push(N+1,N,I),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Op(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let d=e;d<s;d+=e){let g=i[d],p=i[d+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return wr(r,o,e,a,l,c,0),o}function Pd(i,t,e,n,s){let r;if(s===Kp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&zs(r,r.next)&&(Cr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||De(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Np(i,n,s,r):Lp(i)){t.push(l.i,i.i,c.i),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Up(os(i),t),wr(i,t,e,n,s,r,2)):o===2&&Bp(i,t,e,n,s,r):wr(os(i),t,e,n,s,r,1);break}}}function Lp(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),g=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=g&&dr(s,a,r,l,o,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Np(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,g=Math.min(a,l,c),p=Math.min(h,f,d),y=Math.max(a,l,c),u=Math.max(h,f,d),m=pc(g,p,t,e,n),M=pc(y,u,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=M;){if(b.x>=g&&b.x<=y&&b.y>=p&&b.y<=u&&b!==s&&b!==o&&dr(a,h,l,f,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=g&&_.x<=y&&_.y>=p&&_.y<=u&&_!==s&&_!==o&&dr(a,h,l,f,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=g&&b.x<=y&&b.y>=p&&b.y<=u&&b!==s&&b!==o&&dr(a,h,l,f,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=g&&_.x<=y&&_.y>=p&&_.y<=u&&_!==s&&_!==o&&dr(a,h,l,f,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zs(n,s)&&Ld(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Bp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yp(o,a)){let l=Nd(o,a);o=os(o,o.next),l=os(l,l.next),wr(o,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Op(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xp(c))}s.sort(zp);for(let r=0;r<s.length;r++)e=Gp(s[r],e);return e}function zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gp(i,t){let e=Vp(i,t);if(!e)return t;let n=Nd(e,i);return os(n,n.next),os(e,e.next)}function Vp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Hp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Hp(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wp(s)}function Wp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function dr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Fd(i,t,e,n,s,r,o,a)}function Yp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zp(i,t)&&(Tr(i,t)&&Tr(t,i)&&Jp(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||zs(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function Ld(i,t,e,n){let s=Bo(De(i,t,e)),r=Bo(De(i,t,n)),o=Bo(De(e,n,i)),a=Bo(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||o===0&&Uo(e,i,n)||a===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nd(i,t){let e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gu(i,t,e,n){let s=mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gc=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vu(t),Hu(n,t);let o=t.length;e.forEach(Vu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hu(n,e[l]);let a=gc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bi=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,g=[],p=[],y=[],u=[];for(let m=0;m<h;m++){let M=m*d-o;for(let b=0;b<c;b++){let _=b*f-r;p.push(_,-M,0),y.push(0,0,1),u.push(b/a),u.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let b=M+c*m,_=M+c*(m+1),T=M+1+c*(m+1),S=M+1+c*m;g.push(b,_,S),g.push(_,T,S)}this.setIndex(g),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rr=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new G,d=new G,g=[],p=[],y=[],u=[];for(let m=0;m<=n;m++){let M=[],b=m/n,_=o+b*a,T=t*Math.cos(_),S=Math.sqrt(t*t-T*T),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,C=s+R*r;f.x=-S*Math.cos(C),f.y=T,f.z=S*Math.sin(C),p.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),u.push(R+x,1-b),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let b=h[m][M+1],_=h[m][M],T=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&g.push(b,_,S),(m!==n-1||l<Math.PI)&&g.push(_,T,S)}this.setIndex(g),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class i extends cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new G,g=new G,p=new G;for(let y=0;y<=n;y++){let u=o+y/n*a;for(let m=0;m<=s;m++){let M=m/s*r;g.x=(t+e*Math.cos(u))*Math.cos(M),g.y=(t+e*Math.cos(u))*Math.sin(M),g.z=e*Math.sin(u),c.push(g.x,g.y,g.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(g,d).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let u=1;u<=s;u++){let m=(s+1)*y+u-1,M=(s+1)*(y-1)+u-1,b=(s+1)*(y-1)+u,_=(s+1)*y+u;l.push(m,M,_),l.push(M,b,_)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Ud={clone:us,merge:un},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oa=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gs=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dc:r=t,a=2*e-n;break;case fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:o=t,l=2*n-e;break;case fc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,p=(n-e)/(s-e),y=p*p,u=y*p,m=-d*u+2*d*y-d*p,M=(1+d)*u+(-1.5-2*d)*y+(-.5+d)*p+1,b=(-1-g)*u+(1.5+g)*y+.5*p,_=g*u-g*y;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+M*o[c+T]+b*o[l+T]+_*o[f+T];return r}},ca=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},ha=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ua=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let u=0;u!==a;++u)r[u]=o[c+u]*y+o[l+u]*p;return r}let d=a*2,g=t-1;for(let p=0;p!==a;++p){let y=o[c+p],u=o[l+p],m=g*d+p*2,M=f[m],b=f[m+1],_=t*d+p*2,T=h[_],S=h[_+1],x=t0(n,e,M,T,s);r[p]=Bd(x,y,b,S,u)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function t0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,g=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[g+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=qo;var zi=class extends En{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends En{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=fr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="vector";var Wo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ga=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],p=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new ga,Vs=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,xa=class extends Vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Wo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ts.get(o);f===void 0&&(f=[],Ts.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Fs("img");function l(){h(),e&&e(this);let f=Ts.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onLoad&&g.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Wo.remove(`image:${t}`);let d=Ts.get(this)||[];for(let g=0;g<d.length;g++){let p=d[g];p.onError&&p.onError(f)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Pr=class extends Vs{constructor(t){super(t)}load(t,e,n,s){let r=new mn,o=new xa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Fr=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cc=new fe,Zu=new G,Ju=new G,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new G,Go=new _n,jn=new G,Nr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Go,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zo,Go,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new G,Ku=new kt,$u=new kt,pn=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,$u),e.subVectors($u,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends _a{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Rs=1,Hs=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Cs,Rs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Cs,Rs,t,e);r.layers=this.layers,this.add(r);let o=new pn(Cs,Rs,t,e);o.layers=this.layers,this.add(o);let a=new pn(Cs,Rs,t,e);a.layers=this.layers,this.add(a);let l=new pn(Cs,Rs,t,e);l.layers=this.layers,this.add(l);let c=new pn(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},va=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",e0=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",n0="[^"+Jc.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",Kc),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),a0=new RegExp("^"+i0+s0+r0+o0+"$"),l0=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],_c=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=a0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(e.objectIndex)||Vo.includes(s)||Vo.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=_c;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var eh=class eh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eh.prototype.isMatrix2=!0;var vc=eh;function $c(i,t,e,n){let s=c0(n);switch(e){case zc:return i*t;case Ys:return i*t/s.components*s.byteLength;case wa:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Ta:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Ca:return i*t*4/s.components*s.byteLength;case Hr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Pa:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case La:case Ua:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Yr:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qa:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case je:case Nc:return{byteLength:1,components:1};case Xs:case Uc:case Wn:return{byteLength:2,components:1};case Ea:case Aa:return{byteLength:2,components:4};case kn:case Sa:case An:return{byteLength:4,components:1};case Bc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function u0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let g=0;for(let p=1;p<d.length;p++){let y=d[g],u=d[p];u.start<=y.start+y.count+1?y.count=Math.max(y.count,u.start+u.count-y.start):(++g,d[g]=u)}d.length=g+1;for(let p=0,y=d.length;p<y;p++){let u=d[p];i.bufferSubData(h,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ANISOTROPY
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#endif`,cm=`uniform sampler2D dfgLUT;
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,Og=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:d0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:y0,batching_vertex:M0,begin_vertex:b0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:D0,color_fragment:I0,color_pars_fragment:P0,color_pars_vertex:F0,color_vertex:L0,common:N0,defaultnormal_vertex:U0,displacementmap_pars_vertex:B0,displacementmap_vertex:O0,emissivemap_fragment:z0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:H0,envmap_fragment:k0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:im,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:$0,fog_pars_fragment:j0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:q0,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:om,lights_phong_pars_fragment:am,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:_m,map_pars_fragment:vm,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Cm,normal_fragment_begin:Rm,normal_fragment_maps:Dm,normal_pars_fragment:Im,normal_pars_vertex:Pm,normal_vertex:Fm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Om,opaque_fragment:zm,packing:Gm,premultiplied_alpha_fragment:Vm,project_vertex:Hm,dithering_fragment:km,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:$m,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:qm,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:og,uv_pars_fragment:ag,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:_g,distance_vert:vg,distance_frag:yg,equirect_vert:Mg,equirect_frag:bg,linedashed_vert:Sg,linedashed_frag:Eg,meshbasic_vert:Ag,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Cg,meshmatcap_vert:Rg,meshmatcap_frag:Dg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Fg,meshphong_frag:Lg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Bg,meshtoon_frag:Og,points_vert:zg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Hg,sprite_vert:kg,sprite_frag:Wg},jr=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ls});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Be),new Hs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Pe(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hl(i,t,e){return new jr(i,{minFilter:Hn,generateMipmaps:t,type:Wn,colorSpace:pr,depthBuffer:e})}function Ks(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:tn,blending:ls,depthTest:!1,depthWrite:!1})}function zd(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gd(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Vd=256,Yg=512,sh=class{constructor(t){this._cubeMapGenerator=new cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ol(6/r),16),Xg),a=Math.min(2*o,Vd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hl(o,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ol(s),Vd),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zg(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ai={basic:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:un([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:un([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:un([yt.points,yt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:un([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:un([yt.common,yt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:un([yt.sprite,yt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:un([yt.common,yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:un([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ai.physical={uniforms:un([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var al={r:0,b:0,g:0},Jg=new fe,lf=new Vt;lf.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t,e,n,s,r){let o=new Lt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,g=new WeakMap,p=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Mi||x===ki||x===Gr||x===Vr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=u(T):S=t.get(S)}return S}function u(T){let S=T.background,x=g.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new sh(i)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(T){let S=!1,x=y(T);x===null?b(o,a):x&&x.isColor&&(b(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new Pe(new Os(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:us(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lf),c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==me,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pe(new Bi(2,2),new Sn({name:"BackgroundMaterial",uniforms:us(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(al,Zc(i)),e.buffers.color.setClear(al.r,al.g,al.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:m,addToRenderList:M,dispose:_}}function $g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,F,I,N,z){let k=!1,U=f(P,N,I,F);r!==U&&(r=U,c(r.object)),k=g(P,N,I,z),k&&p(P,N,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(P,F,I,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,F,I,N){let z=N.wireframe===!0,k=n[F.id];k===void 0&&(k={},n[F.id]=k);let U=P.isInstancedMesh===!0?P.id:0,K=k[U];K===void 0&&(K={},k[U]=K);let W=K[I.id];W===void 0&&(W={},K[I.id]=W);let Z=W[z];return Z===void 0&&(Z=d(l()),W[z]=Z),Z}function d(P){let F=[],I=[],N=[];for(let z=0;z<e;z++)F[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:N,object:P,attributes:{},index:null}}function g(P,F,I,N){let z=r.attributes,k=F.attributes,U=0,K=I.getAttributes();for(let W in K)if(K[W].location>=0){let st=z[W],rt=k[W];if(rt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function p(P,F,I,N){let z={},k=F.attributes,U=0,K=I.getAttributes();for(let W in K)if(K[W].location>=0){let st=k[W];st===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),z[W]=rt,U++}r.attributes=z,r.attributesNum=U,r.index=N}function y(){let P=r.newAttributes;for(let F=0,I=P.length;F<I;F++)P[F]=0}function u(P){m(P,0)}function m(P,F){let I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),z[P]!==F&&(i.vertexAttribDivisor(P,F),z[P]=F)}function M(){let P=r.newAttributes,F=r.enabledAttributes;for(let I=0,N=F.length;I<N;I++)F[I]!==P[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function b(P,F,I,N,z,k,U){U===!0?i.vertexAttribIPointer(P,F,I,z,k):i.vertexAttribPointer(P,F,I,N,z,k)}function _(P,F,I,N){y();let z=N.attributes,k=I.getAttributes(),U=F.defaultAttributeValues;for(let K in k){let W=k[K];if(W.location>=0){let Z=z[K];if(Z===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let st=Z.normalized,rt=Z.itemSize,Gt=t.get(Z);if(Gt===void 0)continue;let $=Gt.buffer,ht=Gt.type,gt=Gt.bytesPerElement,It=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===Sa;if(Z.isInterleavedBufferAttribute){let at=Z.data,Ft=at.isInterleavedBuffer===!0?at.stride:at.itemSize,$t=Z.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let bt=0;bt<W.locationSize;bt++)m(W.location+bt,at.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let bt=0;bt<W.locationSize;bt++)u(W.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<W.locationSize;bt++)b(W.location+bt,rt/W.locationSize,ht,st,Ft*gt,($t+rt/W.locationSize*bt)*gt,It)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)m(W.location+at,Z.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<W.locationSize;at++)u(W.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<W.locationSize;at++)b(W.location+at,rt/W.locationSize,ht,st,rt*gt,rt/W.locationSize*at*gt,It)}}else if(U!==void 0){let st=U[K];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}M()}function T(){R();for(let P in n){let F=n[P];for(let I in F){let N=F[I];for(let z in N){let k=N[z];for(let U in k)h(k[U].object),delete k[U];delete N[z]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let I in F){let N=F[I];for(let z in N){let k=N[z];for(let U in k)h(k[U].object),delete k[U];delete N[z]}}delete n[P.id]}function x(P){for(let F in n){let I=n[F];for(let N in I){let z=I[N];if(z[P.id]===void 0)continue;let k=z[P.id];for(let U in k)h(k[U].object),delete k[U];delete z[P.id]}}}function w(P){for(let F in n){let I=n[F],N=P.isInstancedMesh===!0?P.id:0,z=I[N];if(z!==void 0){for(let k in z){let U=z[k];for(let K in U)h(U[K].object),delete U[K];delete z[k]}delete I[N],Object.keys(I).length===0&&delete n[F]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:u,disableUnusedAttributes:M}}function jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==je&&x!==An&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:T,samples:S}}function qg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let p=f.clippingPlanes,y=f.clipIntersection,u=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!u)r?h(null):c();else{let M=r?0:n,b=M*4,_=m.clippingState||null;l.value=_,_=h(p,d,b,g);for(let T=0;T!==b;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,g,p){let y=f!==null?f.length:0,u=null;if(y!==0){if(u=l.value,p!==!0||u===null){let m=g+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(u===null||u.length<m)&&(u=new Float32Array(m));for(let b=0,_=g;b!==y;++b,_+=4)o.copy(f[b]).applyMatrix4(M,a),o.normal.toArray(u,_),u[_+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,u}}var Hd=256,t1=3,e1=20,cf=256,hf=16,n1=3,i1=new G,s1=new Lt,Js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=i1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(s1));let u=new Hs(n,s,h);return u.position.copy(a),u.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,ol(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===ki?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hl(t,!1,!1),n=Math.log2(t)-t1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(),this._integrationMaterial=o1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-n1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(cf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function r1(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cf}u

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
	`)}function o1(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`)}function a1(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function l1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Gr||g===Vr)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new jr(p.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,p=g===Gr||g===Vr,y=g===Mi||g===ki;if(p||y){let u=e.get(d),m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Js(i)),u=p?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let M=d.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Js(i)),u=p?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function a(d,g){return g===Gr?d.mapping=Mi:g===Vr&&(d.mapping=ki),d}function l(d){let g=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&g++;return g===p}function c(d){let g=d.target;g.removeEventListener("dispose",c);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function c1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let u in p.attributes)t.remove(p.attributes[u]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let u in y)t.update(y[u],i.ARRAY_BUFFER)}function f(p){let y=p.index,u=p.attributes.position,m=0;if(u===void 0)return;let M=y!==null?y.count:u.count-1,b=u.count>=65535?yr:vr,_=new b(Math.ceil(M/3)*6,1),T=_.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,R=0;w<M;w+=3){let C=x[w+0],P=x[w+1],F=x[w+2];T[R++]=C,T[R++]=P,T[R++]=P,T[R++]=F,T[R++]=F,T[R++]=C}}else{m=u.version;for(let x=0,w=0;x<M;x+=3){let R=x+0,C=x+1,P=x+2;T[w++]=R,T[w++]=C,T[w++]=C,T[w++]=P,T[w++]=P,T[w++]=R}}_.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function d(p){let y=r.get(p);if(y){let u=p.index;u!==null&&y.version<u.version&&f(p)}else f(p);return r.get(p)}function g(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function u1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let y=0;for(let u=0;u<g;u++)y+=d[u];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;g===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*T*4*f),x=new gr(S,_,T,f);x.type=An,x.needsUpdate=!0;let w=b*4;for(let C=0;C<f;C++){let P=u[C],F=m[C],I=M[C],N=_*T*4*C;for(let z=0;z<P.count;z++){let k=z*w;g===!0&&(s.fromBufferAttribute(P,z),S[N+k+0]=s.x,S[N+k+1]=s.y,S[N+k+2]=s.z,S[N+k+3]=0),p===!0&&(s.fromBufferAttribute(F,z),S[N+k+4]=s.x,S[N+k+5]=s.y,S[N+k+6]=s.z,S[N+k+7]=0),y===!0&&(s.fromBufferAttribute(I,z),S[N+k+8]=s.x,S[N+k+9]=s.y,S[N+k+10]=s.z,S[N+k+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new kt(_,T)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let p=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function p1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var m1={[Tc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[zr]:"CUSTOM_TONE_MAPPING"};function g1(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new cn;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(h,f),g=new Ur(-1,1,1,-1,0,1),p=null,y=null,u=!1,m,M=null,b=[],_=!1,T=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let x=o.width,w=o.height;b.length>0&&a===null&&(a=new bn(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new yi(x,w),r===!0&&(c.format=ri,c.type=hs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<b.length;C++){let P=b[C];P.setSize&&P.setSize(x,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(u||S.toneMapping===si&&b.length===0)return!1;if(M=x,x!==null){let w=x.width,R=x.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return _===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=m,u=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let R=o,C=a;for(let P=0;P<b.length;P++){let F=b[P];F.enabled!==!1&&(F.render(S,C,R,w),F.needsSwap!==!1&&(R=C,C=C===a?l:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,f.defines={},Qt.getTransfer(p)===me&&(f.defines.SRGB_TRANSFER="");let P=m1[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(d,g),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var uf=new mn,df=new yi(1,1),ff=new Sr(1),pf=new gr,mf=new ia,gf=new br,kd=[],Wd=[],Xd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dl(i,t){let e=Wd[t];e===void 0&&(e=new Int32Array(t),Wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),Ze(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Ze(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),Ze(e,n)}}function E1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function fl(i){return i.version===0&&(i.compareFunction=kc,i.needsUpdate=!0),i}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(df):r=uf,e.setTexture2D(t||r,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mf,s)}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(ff):r=gf,e.setTextureCube(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pf,s)}function U1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return E1;case 35667:case 35671:return A1;case 35668:case 35672:return w1;case 35669:case 35673:return T1;case 5125:return C1;case 36294:return R1;case 36295:return D1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return N1}}function B1(i,t){i.uniform1fv(this.addr,t)}function O1(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function z1(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function G1(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H1(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k1(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W1(i,t){i.uniform1iv(this.addr,t)}function X1(i,t){i.uniform2iv(this.addr,t)}function Y1(i,t){i.uniform3iv(this.addr,t)}function Z1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function $1(i,t){i.uniform3uiv(this.addr,t)}function j1(i,t){i.uniform4uiv(this.addr,t)}function Q1(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fl(df):o=uf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function q1(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mf,r[o])}function tx(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fl(ff):o=gf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ex(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pf,r[o])}function nx(i){switch(i){case 5126:return B1;case 35664:return O1;case 35665:return z1;case 35666:return G1;case 35674:return V1;case 35675:return H1;case 35676:return k1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return K1;case 36295:return $1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U1(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function ix(i,t,e){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(e,c===void 0?new rh(a,i,t):new oh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ah(a),Jd(e,f)),e=f}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ix(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sx=37297,rx=0;function ox(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $d=new Vt;function ax(i){Qt._getMatrix($d,Qt.workingColorSpace,i);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ox(i.getShaderSource(t),a)}else return r}function lx(i,t){let e=ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[Tc]:"Linear",[Cc]:"Reinhard",[Rc]:"Cineon",[Dc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[zr]:"Custom"};function hx(i,t){let e=cx[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new G;function ux(){Qt.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $r(i){return i!==""}function Qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(mx,gx)}function gx(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lh(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(xx,_x)}function _x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vx={[as]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function yx(i){return vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[ki]:"ENVMAP_MODE_REFRACTION"};function bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sx={[wc]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ax(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bx(e),f=Ex(e),d=dx(e),g=fx(r),p=s.createProgram(),y,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($r).join(`
`),y.length>0&&(y+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($r).join(`
`),u.length>0&&(u+=`
`)):(y=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),u=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Xt.tonemapping_pars_fragment:"",e.toneMapping!==si?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=lh(o),o=Qd(o,e),o=qd(o,e),a=lh(a),a=Qd(a,e),a=qd(a,e),o=tf(o),a=tf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,u=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=m+y+o,b=m+u+a,_=Kd(s,s.VERTEX_SHADER,M),T=Kd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(T)||"",N=P.trim(),z=F.trim(),k=I.trim(),U=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let W=jd(s,_,"vertex"),Z=jd(s,T,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+W+`
`+Z)}else N!==""?zt("WebGLProgram: Program Info Log:",N):(z===""||k==="")&&(K=!1);K&&(C.diagnostics={runnable:U,programLog:N,vertexShader:{log:z,prefix:y},fragmentShader:{log:k,prefix:u}})}s.deleteShader(_),s.deleteShader(T),x=new Zs(s,p),w=px(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,sx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var wx=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=wx++,this.code=t,this.usedTimes=0}};function Tx(i){return i===Wi||i===Yr||i===Zr}function Cx(i,t,e,n,s,r){let o=new xr,a=new ch,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,C,P,F){let I=C.fog,N=P.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||z,k),K=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=Z!==void 0?Z.length:0,rt=0;N.morphAttributes.position!==void 0&&(rt=1),N.morphAttributes.normal!==void 0&&(rt=2),N.morphAttributes.color!==void 0&&(rt=3);let Gt,$,ht,gt;if(K){let vt=ai[K];Gt=vt.vertexShader,$=vt.fragmentShader}else{Gt=x.vertexShader,$=x.fragmentShader;let vt=a.getVertexShaderStage(x),Jt=a.getFragmentShaderStage(x);a.update(x,vt,Jt),ht=vt.id,gt=Jt.id}let It=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ft=P.isInstancedMesh===!0,$t=P.isBatchedMesh===!0,bt=!!x.map,ie=!!x.matcap,ce=!!U,Zt=ce&&U.isPMREMTexture===!0,ke=!!x.aoMap,_e=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,J=!!x.normalMap,xt=!!x.displacementMap,wt=!!x.emissiveMap,Wt=!!x.metalnessMap,se=!!x.roughnessMap,oe=x.anisotropy>0,O=x.clearcoat>0,Le=x.diffuseRoughness>0,Te=x.dispersion>0,Ce=x.retroreflectivity>0,ut=x.iridescence>0,We=x.sheen>0,Nt=x.transmission>0,Ht=oe&&!!x.anisotropyMap,D=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,et=Le&&!!x.diffuseRoughnessMap,tt=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,dt=We&&!!x.sheenColorMap,Q=We&&!!x.sheenRoughnessMap,q=!!x.specularMap,ct=!!x.specularColorMap,St=!!x.specularIntensityMap,L=Nt&&!!x.transmissionMap,j=Nt&&!!x.thicknessMap,nt=!!x.gradientMap,ot=!!x.alphaMap,mt=x.alphaTest>0,_t=!!x.alphaHash,Ut=!!x.extensions,it=si;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(it=i.toneMapping);let Yt=Zt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Rt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:$,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:$t,batchingColor:$t&&P._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&P.instanceColor!==null,instancingMorph:Ft&&P.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:ie,envMap:ce,envMapMode:ce&&U.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Yt.length-1:null,envMapSize:Zt?Yt[0].width:null,aoMap:ke,lightMap:_e,bumpMap:sn,normalMap:J,displacementMap:xt,emissiveMap:wt,normalMapObjectSpace:J&&x.normalMapType===vd,normalMapTangentSpace:J&&x.normalMapType===rl,packedNormalMap:J&&x.normalMapType===rl&&Tx(x.normalMap.format),metalnessMap:Wt,roughnessMap:se,anisotropy:oe,anisotropyMap:Ht,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Le,diffuseRoughnessMap:et,dispersion:Te,retroreflection:Ce,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:We,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:q,specularColorMap:ct,specularIntensityMap:St,transmission:Nt,transmissionMap:L,thicknessMap:j,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:mt,alphaHash:_t,combine:x.combine,mapUv:bt&&g(x.map.channel),aoMapUv:ke&&g(x.aoMap.channel),lightMapUv:_e&&g(x.lightMap.channel),bumpMapUv:sn&&g(x.bumpMap.channel),normalMapUv:J&&g(x.normalMap.channel),displacementMapUv:xt&&g(x.displacementMap.channel),emissiveMapUv:wt&&g(x.emissiveMap.channel),metalnessMapUv:Wt&&g(x.metalnessMap.channel),roughnessMapUv:se&&g(x.roughnessMap.channel),anisotropyMapUv:Ht&&g(x.anisotropyMap.channel),clearcoatMapUv:D&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(x.sheenRoughnessMap.channel),specularMapUv:q&&g(x.specularMap.channel),specularColorMapUv:ct&&g(x.specularColorMap.channel),specularIntensityMapUv:St&&g(x.specularIntensityMap.channel),transmissionMapUv:L&&g(x.transmissionMap.channel),thicknessMapUv:j&&g(x.thicknessMap.channel),alphaMapUv:ot&&g(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(J||oe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(bt||ot),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(u(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function u(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let w=d[x.type],R;if(w){let C=ai[w];R=Ud.clone(C.uniforms)}else R=x.uniforms;return R}function b(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Ax(i,w,x,s),c.push(R),h.set(w,R)),R}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function Rx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,p,y,u,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:g,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:u,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=p,M.materialVariant=o(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=u,M.group=m),t++,M}function l(d,g,p,y,u,m,M){M.reversedDepth===!0&&(u=-u);let b=a(d,g,p,y,u,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,g,p,y,u,m){let M=a(d,g,p,y,u,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,g){e.length>1&&e.sort(d||Dx),n.length>1&&n.sort(g||nf),s.length>1&&s.sort(g||nf)}function f(){for(let d=t,g=i.length;d<g;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sf,i.set(n,[o])):s>=r.length?(o=new sf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Lt};break;case"SpotLight":e={position:new G,direction:new G,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lx=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ux(i){let t=new Px,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new fe,o=new fe;function a(c){let h=0,f=0,d=0,g=0,p=0,y=0,u=0,m=0,M=0,b=0,_=0,T=0,S=0,x=0,w=0,R=0;c.sort(Nx);for(let P=0,F=c.length;P<F;P++){let I=c[P],N=I.color,z=I.intensity,k=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*z,f+=N.g*z,d+=N.b*z;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Z=e.get(I);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=U;let st=W.getViewportCount();for(let rt=0;rt<st;rt++)n.sunShadowMatrix[y+rt]=W.getMatrix(rt),n.sunShadowCascade[y+rt]=W._cascadeData[rt];y+=st,p++}n.sun[g]=K,g++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Z=e.get(I);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=I.shadow.matrix,T++}n.directional[u]=K,u++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(N).multiplyScalar(z),K.distance=k,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[M]=K;let W=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,W.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[M]=W.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=U,x++}M++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(N).multiplyScalar(z),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=K,b++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let W=I.shadow,Z=e.get(I);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(z),K.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[_]=K,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==g||C.directionalLength!==u||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==b||C.hemiLength!==_||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=u,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,C.sunLength=g,C.directionalLength=u,C.pointLength=m,C.spotLength=M,C.rectAreaLength=b,C.hemiLength=_,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=w,n.version=Lx++)}function l(c,h){let f=0,d=0,g=0,p=0,y=0,u=0,m=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let _=c[M];if(_.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),g++}else if(_.isHemisphereLight){let T=n.hemi[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:a,setupView:l,state:n}}function rf(i){let t=new Ux(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rf(i),t.set(s,[a])):r>=o.length?(a=new rf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Vx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],of=new fe,Kr=new G,ih=new G;function Hx(i,t,e){let n=new Ni,s=new kt,r=new kt,o=new Me,a=new Gs,l=new aa,c={},h=e.maxTextureSize,f={[Vi]:tn,[tn]:Vi,[gn]:gn},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Ox,fragmentShader:zx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let p=new cn;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(p,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let m=this.type;this.render=function(S,x,w){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;this.type===qu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=S.length;N<z;N++){let k=S[N],U=k.shadow;if(U===void 0){zt("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ks){if(k.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new bn(s.x,s.y,{format:Wi,type:Wn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new yi(s.x,s.y,An),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=ti,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ie,U.map.depthTexture.magFilter=Ie}else k.isPointLight?(U.map=new jr(s.x),U.map.depthTexture=new Sr(s.x,kn)):(U.map=new bn(s.x,s.y),U.map.depthTexture=new yi(s.x,s.y,kn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=ti,this.type===as?(U.map.depthTexture.compareFunction=W?Hc:Vc,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ie,U.map.depthTexture.magFilter=Ie);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,w);let st=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let rt=0;rt<Z;rt++){let Gt=U.getCamera(rt);if(k.isPointLight){let $=U.camera,ht=U.matrix,gt=k.distance||$.far;gt!==$.far&&($.far=gt,$.updateProjectionMatrix()),Kr.setFromMatrixPosition(k.matrixWorld),$.position.copy(Kr),ih.copy($.position),ih.add(Gx[rt]),$.up.copy(Vx[rt]),$.lookAt(ih),$.updateMatrixWorld(),ht.makeTranslation(-Kr.x,-Kr.y,-Kr.z),of.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(of,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(U.map),i.clear());let $=U.getViewport(rt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=U.getFrustum(rt),_(x,w,Gt,k,st,this.type)}U.isPointLightShadow!==!0&&this.type===ks&&M(U,w),U.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(R,C,P)};function M(S,x){let w=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new bn(s.x,s.y,{format:Wi,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,y,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,g,y,null)}function b(S,x,w,R){let C=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,I=x.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let z=N[I];z===void 0&&(z=C.clone(),N[I]=z,x.addEventListener("dispose",T)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,R===ks?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=w}return C}function _(S,x,w,R,C,P){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let N=t.update(S),z=S.material;if(Array.isArray(z)){let k=N.groups;for(let U=0,K=k.length;U<K;U++){let W=k[U],Z=z[W.materialIndex];if(Z&&Z.visible){let st=b(S,Z,R,P);S.onBeforeShadow(i,S,x,w,N,st,W),i.renderBufferDirect(w,null,N,st,S,W),S.onAfterShadow(i,S,x,w,N,st,W)}}}else if(z.visible){let k=b(S,z,R,P);S.onBeforeShadow(i,S,x,w,N,k,null),i.renderBufferDirect(w,null,N,k,S,null),S.onAfterShadow(i,S,x,w,N,k,null)}}let I=S.children;for(let N=0,z=I.length;N<z;N++)_(I[N],x,w,R,C,P)}function T(S){S.target.removeEventListener("dispose",T);for(let w in c){let R=c[w],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function kx(i,t){function e(){let L=!1,j=new Me,nt=null,ot=new Me(0,0,0,0);return{setMask:function(mt){nt!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,_t,Ut,it,Yt){Yt===!0&&(mt*=it,_t*=it,Ut*=it),j.set(mt,_t,Ut,it),ot.equals(j)===!1&&(i.clearColor(mt,_t,Ut,it),ot.copy(j))},reset:function(){L=!1,nt=null,ot.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,nt=null,ot=null,mt=null;return{setReversed:function(_t){if(j!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),j=_t;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return j},setTest:function(_t){_t?at(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!L&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(j&&(_t=Dd[_t]),ot!==_t){switch(_t){case Xo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){L=_t},setClear:function(_t){mt!==_t&&(mt=_t,j&&(_t=1-_t),i.clearDepth(_t))},reset:function(){L=!1,nt=null,ot=null,mt=null,j=!1}}}function s(){let L=!1,j=null,nt=null,ot=null,mt=null,_t=null,Ut=null,it=null,Yt=null;return{setTest:function(Rt){L||(Rt?at(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!L&&(i.stencilMask(Rt),j=Rt)},setFunc:function(Rt,vt,Jt){(nt!==Rt||ot!==vt||mt!==Jt)&&(i.stencilFunc(Rt,vt,Jt),nt=Rt,ot=vt,mt=Jt)},setOp:function(Rt,vt,Jt){(_t!==Rt||Ut!==vt||it!==Jt)&&(i.stencilOp(Rt,vt,Jt),_t=Rt,Ut=vt,it=Jt)},setLocked:function(Rt){L=Rt},setClear:function(Rt){Yt!==Rt&&(i.clearStencil(Rt),Yt=Rt)},reset:function(){L=!1,j=null,nt=null,ot=null,mt=null,_t=null,Ut=null,it=null,Yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},g=new WeakMap,p=[],y=null,u=!1,m=null,M=null,b=null,_=null,T=null,S=null,x=null,w=new Lt(0,0,0),R=0,C=!1,P=null,F=null,I=null,N=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=K>=2);let Z=null,st={},rt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),$=new Me().fromArray(rt),ht=new Me().fromArray(Gt);function gt(L,j,nt,ot){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(L,_t),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<nt;Ut++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(j+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let It={};It[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Is),J(!1),xt(yc),at(i.CULL_FACE),_e(ls);function at(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function $t(L,j){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[L]===j?!1:(i.bindFramebuffer(L,j),d[L]=j,!0)}function bt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function ie(L,j){let nt=p,ot=!1;if(L){nt=g.get(j),nt===void 0&&(nt=[],g.set(j,nt));let mt=L.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=mt.length,ot=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(nt)}function ce(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let Zt={[cs]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Zt[nd]=i.MIN,Zt[id]=i.MAX;let ke={[Ma]:i.ZERO,[Hi]:i.ONE,[sd]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[od]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(L,j,nt,ot,mt,_t,Ut,it,Yt,Rt){if(L===ls){u===!0&&(Ft(i.BLEND),u=!1);return}if(u===!1&&(at(i.BLEND),u=!0),L!==Or){if(L!==m||Rt!==C){if((M!==cs||T!==cs)&&(i.blendEquation(i.FUNC_ADD),M=cs,T=cs),Rt)switch(L){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",L);break}b=null,_=null,S=null,x=null,w.set(0,0,0),R=0,m=L,C=Rt}return}mt=mt||j,_t=_t||nt,Ut=Ut||ot,(j!==M||mt!==T)&&(i.blendEquationSeparate(Zt[j],Zt[mt]),M=j,T=mt),(nt!==b||ot!==_||_t!==S||Ut!==x)&&(i.blendFuncSeparate(ke[nt],ke[ot],ke[_t],ke[Ut]),b=nt,_=ot,S=_t,x=Ut),(it.equals(w)===!1||Yt!==R)&&(i.blendColor(it.r,it.g,it.b,Yt),w.copy(it),R=Yt),m=L,C=!1}function sn(L,j){L.side===gn?Ft(i.CULL_FACE):at(i.CULL_FACE);let nt=L.side===tn;j&&(nt=!nt),J(nt),L.blending===Ws&&L.transparent===!1?_e(ls):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;a.setTest(ot),ot&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Wt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function xt(L){L!==ju?(at(i.CULL_FACE),L!==F&&(L===yc?i.cullFace(i.BACK):L===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),F=L}function wt(L){L!==I&&(U&&i.lineWidth(L),I=L)}function Wt(L,j,nt){L?(at(i.POLYGON_OFFSET_FILL),(N!==j||z!==nt)&&(N=j,z=nt,o.getReversed()&&(j=-j,nt=-nt),i.polygonOffset(j,nt))):Ft(i.POLYGON_OFFSET_FILL)}function se(L){L?at(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function oe(L){L===void 0&&(L=i.TEXTURE0+k-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,j,nt){nt===void 0&&(Z===null?nt=i.TEXTURE0+k-1:nt=Z);let ot=st[nt];ot===void 0&&(ot={type:void 0,texture:void 0},st[nt]=ot),(ot.type!==L||ot.texture!==j)&&(Z!==nt&&(i.activeTexture(nt),Z=nt),i.bindTexture(L,j||It[L]),ot.type=L,ot.texture=j)}function Le(){let L=st[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function ut(){try{i.texSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function We(){try{i.texSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function D(){try{i.texStorage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function E(){try{i.texStorage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function et(){try{i.texImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function tt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function lt(L,j){f[L]!==j&&(i.pixelStorei(L,j),f[L]=j)}function dt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function Q(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function q(L,j){let nt=c.get(j);nt===void 0&&(nt=new WeakMap,c.set(j,nt));let ot=nt.get(L);ot===void 0&&(ot=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,ot,ot),nt.set(L,ot))}function ct(L,j,nt){let mt=c.get(j).get(L);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,st={},d={},l={},g=new WeakMap,p=[],y=null,u=!1,m=null,M=null,b=null,_=null,T=null,S=null,x=null,w=new Lt(0,0,0),R=0,C=!1,P=null,F=null,I=null,N=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ft,bindFramebuffer:$t,getBoundFramebuffer:bt,drawBuffers:ie,useProgram:ce,setBlending:_e,setMaterial:sn,setFlipSided:J,setCullFace:xt,setLineWidth:wt,setPolygonOffset:Wt,setScissorTest:se,activeTexture:oe,bindTexture:O,unbindTexture:Le,compressedTexImage2D:Te,compressedTexImage3D:Ce,texImage2D:V,texImage3D:et,pixelStorei:lt,getParameter:tt,updateUBOMapping:q,uniformBlockBinding:ct,texStorage2D:D,texStorage3D:E,texSubImage2D:ut,texSubImage3D:We,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ht,scissor:dt,viewport:Q,reset:St}}function Wx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,d,g=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return u?new OffscreenCanvas(D,E):Fs("canvas")}function M(D,E,V){let et=1,tt=Ht(D);if((tt.width>V||tt.height>V)&&(et=V/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(et*tt.width),dt=Math.floor(et*tt.height);d===void 0&&(d=m(lt,dt));let Q=E?m(lt,dt):d;return Q.width=lt,Q.height=dt,Q.getContext("2d").drawImage(D,0,0,lt,dt),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+dt+")."),Q}else return"data"in D&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function b(D){return D.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,E,V,et,tt,lt=!1){if(D!==null){if(i[D]!==void 0)return i[D];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),V===i.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),V===i.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),V===i.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let q=lt?mr:Qt.getTransfer(tt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=q===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),V===i.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(D,E){let V;return D?E===null||E===kn||E===hs?V=i.DEPTH24_STENCIL8:E===An?V=i.DEPTH32F_STENCIL8:E===Xs&&(V=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===kn||E===hs?V=i.DEPTH_COMPONENT24:E===An?V=i.DEPTH_COMPONENT32F:E===Xs&&(V=i.DEPTH_COMPONENT16),V}function w(D,E){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ie&&D.minFilter!==Be?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function R(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),y.register(D,E,E)}function C(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function P(D){I(D.target)}function F(D){N(D.target)}function I(D){D.removeEventListener("dispose",P),C(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function N(D){D.removeEventListener("dispose",F),C(D),K(D)}function z(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}p.clear(),f.clear()}function k(D){let E=n.get(D);if(E.__webglInit===void 0)return;let V=D.source,et=g.get(V);if(et){let tt=et[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(D),Object.keys(et).length===0&&g.delete(V)}n.remove(D)}function U(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let V=D.source,et=g.get(V);delete et[E.__cacheKey],o.memory.textures--}function K(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&I(V),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=D.textures;for(let tt=0,lt=et.length;tt<lt;tt++){let dt=n.get(et[tt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(et[tt])}n.remove(D)}let W=0;function Z(){W=0}function st(){return W}function rt(D){W=D}function Gt(){let D=W;return D>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function $(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ht(D,E){let V=n.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let et=D.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(V,D,E);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function gt(D,E){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){_e(V,D,E);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function It(D,E){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){_e(V,D,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function at(D,E){let V=n.get(D);if(D.version>0&&V.__version!==D.version){sn(V,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Ft={[rs]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},$t={[Ie]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},bt={[Md]:i.NEVER,[kc]:i.ALWAYS,[bd]:i.LESS,[Vc]:i.LEQUAL,[Sd]:i.EQUAL,[Hc]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function ie(D,E){let V=E.magFilter,et=E.minFilter;if(E.type===An&&E.format!==ti&&E.format!==ri&&t.has("OES_texture_float_linear")===!1&&((V!==Ie||et!==Ie&&et!==ba)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ie,et=et!==Ie&&et!==Be&&E.mipmaps.length>0?ba:Ie),i.texParameteri(D,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,$t[V]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,$t[et]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ie||E.minFilter!==Lc&&E.minFilter!==Hn||E.type===An&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(D,E){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P),R(E));let et=E.source,tt=g.get(et);tt===void 0&&(tt={},g.set(et,tt));let lt=$(E);if(lt!==D.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[lt].usedTimes++;let dt=tt[D.__cacheKey];dt!==void 0&&(tt[D.__cacheKey].usedTimes--,dt.usedTimes===0&&U(E)),D.__cacheKey=lt,D.__webglTexture=tt[lt].texture}return V}function Zt(D,E,V){return Math.floor(Math.floor(D/V)/E)}function ke(D,E,V,et){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,et,E.data);else{lt.sort((St,L)=>St.start-L.start);let dt=0;for(let St=1;St<lt.length;St++){let L=lt[dt],j=lt[St],nt=L.start+L.count,ot=Zt(j.start,E.width,4),mt=Zt(L.start,E.width,4);j.start<=nt+1&&ot===mt&&Zt(j.start+j.count-1,E.width,4)===ot?L.count=Math.max(L.count,j.start+j.count-L.start):(++dt,lt[dt]=j)}lt.length=dt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let St=0,L=lt.length;St<L;St++){let j=lt[St],nt=Math.floor(j.start/4),ot=Math.ceil(j.count/4),mt=nt%E.width,_t=Math.floor(nt/E.width),Ut=ot,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,Ut,it,V,et,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function _e(D,E,V){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);let tt=ce(D,E),lt=E.source;e.bindTexture(et,D.__webglTexture,i.TEXTURE0+V);let dt=n.get(lt);if(lt.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=Qt.getPrimaries(Qt.workingColorSpace),Yt=E.colorSpace===Xn?null:Qt.getPrimaries(E.colorSpace),Rt=E.colorSpace===Xn||it===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let q=M(E.image,!1,s.maxTextureSize);q=Nt(E,q);let ct=r.convert(E.format,E.colorSpace),St=r.convert(E.type),L=S(E.internalFormat,ct,St,E.normalized,E.colorSpace,E.isVideoTexture);ie(et,E);let j,nt=E.mipmaps,ot=E.isVideoTexture!==!0,mt=dt.__version===void 0||tt===!0,_t=lt.dataReady,Ut=w(E,q);if(E.isDepthTexture)L=x(E.format===ri,E.type),mt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,L,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ct,St,null));else if(E.isDataTexture)if(nt.length>0){ot&&mt&&e.texStorage2D(i.TEXTURE_2D,Ut,L,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)j=nt[it],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,j.width,j.height,ct,St,j.data):e.texImage2D(i.TEXTURE_2D,it,L,j.width,j.height,0,ct,St,j.data);E.generateMipmaps=!1}else ot?(mt&&e.texStorage2D(i.TEXTURE_2D,Ut,L,q.width,q.height),_t&&ke(E,q,ct,St)):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ct,St,q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,L,nt[0].width,nt[0].height,q.depth);for(let it=0,Yt=nt.length;it<Yt;it++)if(j=nt[it],E.format!==hn)if(ct!==null)if(ot){if(_t)if(E.layerUpdates.size>0){let Rt=$c(j.width,j.height,E.format,E.type);for(let vt of E.layerUpdates){let Jt=j.data.subarray(vt*Rt/j.data.BYTES_PER_ELEMENT,(vt+1)*Rt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,j.width,j.height,1,ct,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,j.width,j.height,q.depth,ct,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,L,j.width,j.height,q.depth,0,j.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,j.width,j.height,q.depth,ct,St,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,L,j.width,j.height,q.depth,0,ct,St,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&mt&&e.texStorage2D(i.TEXTURE_2D,Ut,L,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)j=nt[it],E.format!==hn?ct!==null?ot?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,j.width,j.height,ct,j.data):e.compressedTexImage2D(i.TEXTURE_2D,it,L,j.width,j.height,0,j.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,j.width,j.height,ct,St,j.data):e.texImage2D(i.TEXTURE_2D,it,L,j.width,j.height,0,ct,St,j.data)}else if(E.isDataArrayTexture)if(ot){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,L,q.width,q.height,q.depth),_t)if(E.layerUpdates.size>0){let it=$c(q.width,q.height,E.format,E.type);for(let Yt of E.layerUpdates){let Rt=q.data.subarray(Yt*it/q.data.BYTES_PER_ELEMENT,(Yt+1)*it/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,q.width,q.height,1,ct,St,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ct,St,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,q.width,q.height,q.depth,0,ct,St,q.data);else if(E.isData3DTexture)ot?(mt&&e.texStorage3D(i.TEXTURE_3D,Ut,L,q.width,q.height,q.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ct,St,q.data)):e.texImage3D(i.TEXTURE_3D,0,L,q.width,q.height,q.depth,0,ct,St,q.data);else if(E.isFramebufferTexture){if(mt)if(ot)e.texStorage2D(i.TEXTURE_2D,Ut,L,q.width,q.height);else{let it=q.width,Yt=q.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,L,it,Yt,0,ct,St,null),it>>=1,Yt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==it){it.appendChild(q),f.add(E),it.onpaint=Jt=>{let Ge=Jt.changedElements;for(let Fn of f)Ge.includes(Fn.image)&&(Fn.needsUpdate=!0)},it.requestPaint();return}let Yt;try{Yt=it.getElementImageDefaultSize(q)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;it.requestPaint();return}let Rt=Math.ceil(Yt.width),vt=Math.ceil(Yt.height);if(Rt===0||vt===0)return;(mt||D.__width!==Rt||D.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Rt,D.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&mt){let it=Ht(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,L,it.width,it.height)}for(let it=0,Yt=nt.length;it<Yt;it++)j=nt[it],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,St,j):e.texImage2D(i.TEXTURE_2D,it,L,ct,St,j);E.generateMipmaps=!1}else if(ot){if(mt){let it=Ht(q);e.texStorage2D(i.TEXTURE_2D,Ut,L,it.width,it.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,St,q)}else e.texImage2D(i.TEXTURE_2D,0,L,ct,St,q);b(E)&&E.mipmapsAutoUpdate===!0&&_(et),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function sn(D,E,V){if(E.image.length!==6)return;let et=ce(D,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let lt=n.get(tt);if(tt.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let dt=Qt.getPrimaries(Qt.workingColorSpace),Q=E.colorSpace===Xn?null:Qt.getPrimaries(E.colorSpace),q=E.colorSpace===Xn||dt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,L=[];for(let vt=0;vt<6;vt++)!ct&&!St?L[vt]=M(E.image[vt],!0,s.maxCubemapSize):L[vt]=St?E.image[vt].image:E.image[vt],L[vt]=Nt(E,L[vt]);let j=L[0],nt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),mt=S(E.internalFormat,nt,ot,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Ut=lt.__version===void 0||et===!0,it=tt.dataReady,Yt=w(E,j);ie(i.TEXTURE_CUBE_MAP,E);let Rt;if(E.isDepthTexture){if(mt=x(E.format===ri,E.type),Ut)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,j.width,j.height,0,nt,ot,null)}else if(ct){_t&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,j.width,j.height);for(let vt=0;vt<6;vt++){Rt=L[vt].mipmaps;for(let Jt=0;Jt<Rt.length;Jt++){let Ge=Rt[Jt];E.format!==hn?nt!==null?_t?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,mt,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,Ge.width,Ge.height,nt,ot,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,mt,Ge.width,Ge.height,0,nt,ot,Ge.data)}}}else{if(Rt=E.mipmaps,_t&&Ut){Rt.length>0&&Yt++;let vt=Ht(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(St){_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,L[vt].width,L[vt].height,nt,ot,L[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,L[vt].width,L[vt].height,0,nt,ot,L[vt].data);for(let Jt=0;Jt<Rt.length;Jt++){let Fn=Rt[Jt].image[vt].image;_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,Fn.width,Fn.height,nt,ot,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,mt,Fn.width,Fn.height,0,nt,ot,Fn.data)}}else{_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,ot,L[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,nt,ot,L[vt]);for(let Jt=0;Jt<Rt.length;Jt++){let Ge=Rt[Jt];_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,nt,ot,Ge.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,mt,nt,ot,Ge.image[vt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function J(D,E,V,et,tt,lt){let dt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),q=S(V.internalFormat,dt,Q,V.normalized,V.colorSpace),ct=n.get(E),St=n.get(V);if(St.__renderTarget=E,!ct.__hasExternalTextures){let L=Math.max(1,E.width>>lt),j=Math.max(1,E.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,q,L,j,E.depth,0,dt,Q,null):e.texImage2D(tt,lt,q,L,j,0,dt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,tt,St.__webglTexture,0,Ce(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,tt,St.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(D,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let et=E.depthTexture,tt=et&&et.isDepthTexture?et.type:null,lt=x(E.stencilBuffer,tt),dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),lt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,D)}else{let et=E.textures;for(let tt=0;tt<et.length;tt++){let lt=et[tt],dt=r.convert(lt.format,lt.colorSpace),Q=r.convert(lt.type),q=S(lt.internalFormat,dt,Q,lt.normalized,lt.colorSpace);ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(D,E,V){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let lt=et?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),et?at(E.depthTexture,0):ht(E.depthTexture,0);let dt=tt.__webglTexture,Q=Ce(E),q=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ct=E.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ti)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,q,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,q,dt,0);else if(E.depthTexture.format===ri)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,q,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(D){let E=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let et=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=et}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)wt(E.__webglFramebuffer[et],D,et);else D.texture.mipmaps.length>0?wt(E.__webglFramebuffer[0],D,0):wt(E.__webglFramebuffer,D,0);else if(V){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),xt(E.__webglDepthbuffer[et],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xt(E.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(D,E,V){let et=n.get(D);E!==void 0&&J(et.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(D)}function oe(D){let E=D.texture,V=n.get(D),et=n.get(E);D.addEventListener("dispose",F),R(D);let tt=D.textures,lt=D.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,o.memory.textures++),lt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let q=0;q<E.mipmaps.length;q++)V.__webglFramebuffer[Q][q]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Q=0,q=tt.length;Q<q;Q++){let ct=n.get(tt[Q]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ut(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let q=tt[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ct=r.convert(q.format,q.colorSpace),St=r.convert(q.type),L=S(q.internalFormat,ct,St,q.normalized,q.colorSpace,D.isXRRenderTarget===!0),j=Ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ie(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)J(V.__webglFramebuffer[Q][q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,q);else J(V.__webglFramebuffer[Q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,q=tt.length;Q<q;Q++){let ct=tt[Q],St=n.get(ct),L=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(L=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),ie(L,ct),J(V.__webglFramebuffer,D,ct,i.COLOR_ATTACHMENT0+Q,L,0),b(ct)&&_(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,et.__webglTexture),ie(Q,E),E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)J(V.__webglFramebuffer[q],D,E,i.COLOR_ATTACHMENT0,Q,q);else J(V.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,Q,0);b(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Wt(D)}function O(D){let E=D.textures;for(let V=0,et=E.length;V<et;V++){let tt=E[V];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let lt=T(D),dt=n.get(tt).__webglTexture;e.bindTexture(lt,dt),_(lt),e.unbindTexture()}}}let Le=[];function Te(D){if(D.samples>0){if(ut(D)===!1){let E=D.textures,V=D.width,et=D.height,tt=i.COLOR_BUFFER_BIT,lt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(D),Q=E.length>1;if(Q)for(let ct=0;ct<E.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let St=n.get(E[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,tt,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Le.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ct=0;ct<E.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let St=n.get(E[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(D){return Math.min(s.maxSamples,D.samples)}function ut(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Nt(D,E){let V=D.colorSpace,et=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==pr&&V!==Xn&&(Qt.getTransfer(V)===me?(et!==hn||tt!==je)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",V)),E}function Ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Z,this.getTextureUnits=st,this.setTextureUnits=rt,this.setTexture2D=ht,this.setTexture2DArray=gt,this.setTexture3D=It,this.setTextureCube=at,this.rebindTextures=se,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ut,this.dispose=z}function Xx(i,t){function e(n,s=Xn){let r,o=Qt.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===hn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Ys)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===Hr||n===kr||n===Wr||n===Xr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Da||n===Ia||n===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===La||n===Na||n===Ua||n===Ba||n===Yr||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===La)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return r.COMPRESSED_R11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===Ga||n===Va||n===Ha||n===ka||n===Wa||n===Xa||n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===Zr||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,p=null,y=typeof XRWebGLBinding<"u",u=new uh,m={},M=e.getContextAttributes(),b=null,_=null,T=[],S=[],x=new kt,w=null,R=null,C=new pn;C.viewport=new Me;let P=new pn;P.viewport=new Me;let F=[C,P],I=new va,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=T[$];return ht===void 0&&(ht=new Us,T[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=T[$];return ht===void 0&&(ht=new Us,T[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=T[$];return ht===void 0&&(ht=new Us,T[$]=ht),ht.getHandSpace()};function k($){let ht=S.indexOf($.inputSource);if(ht===-1)return;let gt=T[ht];gt!==void 0&&(gt.update($.inputSource,$.frame,c||o),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",K);for(let $=0;$<T.length;$++){let ht=S[$];ht!==null&&(S[$]=null,T[$].disconnect(ht))}N=null,z=null,u.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(b),g=null,d=null,f=null,s=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,It=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?ri:ti,It=M.stencil?hs:kn);let Ft={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new bn(d.textureWidth,d.textureHeight,{format:hn,type:je,depthTexture:new yi(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new bn(g.framebufferWidth,g.framebufferHeight,{format:hn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function K($){for(let ht=0;ht<$.removed.length;ht++){let gt=$.removed[ht],It=S.indexOf(gt);It>=0&&(S[It]=null,T[It].disconnect(gt))}for(let ht=0;ht<$.added.length;ht++){let gt=$.added[ht],It=S.indexOf(gt);if(It===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=S.length){S.push(gt),It=Ft;break}else if(S[Ft]===null){S[Ft]=gt,It=Ft;break}if(It===-1)break}let at=T[It];at&&at.connect(gt)}}function W($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ht=$.near,gt=$.far;u.texture!==null&&(u.depthNear>0&&(ht=u.depthNear),u.depthFar>0&&(gt=u.depthFar)),I.near=P.near=C.near=ht,I.far=P.far=C.far=gt,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let It=$.parent,at=I.cameras;W(I,It);for(let Ft=0;Ft<at.length;Ft++)W(at[Ft],It);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),Z($,I,It)};function Z($,ht,gt){gt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ta*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(I)},this.getCameraTexture=function($){return m[$]};let st=null;function rt($,ht){if(h=ht.getViewerPose(c||o),p=ht,h!==null){let gt=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let It=!1;gt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let bt=0;bt<gt.length;bt++){let ie=gt[bt],ce=null;if(g!==null)ce=g.getViewport(ie);else{let ke=f.getViewSubImage(d,ie);ce=ke.viewport,bt===0&&(t.setRenderTargetTextures(_,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(_))}let Zt=F[bt];Zt===void 0&&(Zt=new pn,Zt.layers.enable(bt),Zt.viewport=new Me,F[bt]=Zt),Zt.matrix.fromArray(ie.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ie.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ce.x,ce.y,ce.width,ce.height),bt===0&&(I.matrix.copy(Zt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Zt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let bt=f.getDepthInformation(gt[0]);bt&&bt.isValid&&bt.texture&&u.init(bt,s.renderState)}if(at&&at.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let bt=0;bt<gt.length;bt++){let ie=gt[bt].camera;if(ie){let ce=m[ie];ce||(ce=new Er,m[ie]=ce);let Zt=f.getCameraImage(ie);ce.sourceTexture=Zt}}}}for(let gt=0;gt<T.length;gt++){let It=S[gt],at=T[gt];It!==null&&at!==void 0&&at.update(It,ht,c||o)}st&&st($,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Gt=new af;Gt.setAnimationLoop(rt),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},Jx=new fe,xf=new Vt;xf.set(-1,0,0,0,1,0,0,0,1);function Kx(i,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,Zc(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,M,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),f(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),d(u,m),m.isMeshPhysicalMaterial&&g(u,m,_)):m.isMeshMatcapMaterial?(r(u,m),p(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),y(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(o(u,m),m.isLineDashedMaterial&&a(u,m)):m.isPointsMaterial?l(u,m,M,b):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===tn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===tn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,_=M.envMapRotation;b&&(u.envMap.value=b,u.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(xf),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function o(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function a(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,M,b){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*M,u.scale.value=b*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function f(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function g(u,m,M){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function p(u,m){m.matcap&&(u.matcap.value=m.matcap)}function y(u,m){let M=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,t,e,n){let s={},r={};function o(M,b){let _=b.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,b){let _=s[M.id];_===void 0&&(p(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",u));let T=b.program;n.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let b=i.createBuffer(),_=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=_.length;S<x;S++){let w=_[S];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],S,R,T);else h(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,_,T){if(d(M,b,_,T)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let C=x[R],P=y(C,!0);f(C,M.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function f(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function d(M,b,_,T){let S=M.value,x=b+"_"+_;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let w=T[x],R=!1;for(let C=0;C<S.length;C++)g(S[C],w,C)===!0&&(R=!0);return R}return g(S,T,x)}function g(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{let T=b[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let b=M.uniforms,_=0,T=16;for(let x=0,w=b.length;x<w;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,P=R.length;C<P;C++){let F=R[C],I=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(b[x])||Array.isArray(F.value),z=_;for(let U=0,K=I.length;U<K;U++){let W=I[U],Z=y(W,N),st=_%T,rt=st%Z.boundary,Gt=st+rt;_+=rt,Gt!==0&&T-Gt<Z.storage&&(_+=T-Gt),U===0&&(z=_),_+=Z.storage}let k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let S=_%T;return S>0&&(_+=T-S),M.__size=_,M.__cache={},this}function y(M,b){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function u(M){let b=M.target;b.removeEventListener("dispose",u),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function Qx(){return oi===null&&(oi=new Vn(jx,16,16,Wi,Wn),oi.name="DFG_LUT",oi.minFilter=Be,oi.magFilter=Be,oi.wrapS=Qn,oi.wrapT=Qn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var ul=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=je}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=g,u=new Set([Ca,Ta,wa]),m=new Set([je,kn,Xs,hs,Ea,Aa]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,F=null,I=null,N=null,z=null;this._outputColorSpace=qe;let k=0,U=0,K=null,W=-1,Z=null,st=new Me,rt=new Me,Gt=null,$=new Lt(0),ht=0,gt=e.width,It=e.height,at=1,Ft=null,$t=null,bt=new Me(0,0,gt,It),ie=new Me(0,0,gt,It),ce=!1,Zt=new Ni,ke=new ra,_e=!1,sn=!1,J=new fe,xt=new G,wt=new Me,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function oe(){return K===null?at:1}let O=n;function Le(A,B){return e.getContext(A,B)}let Te,Ce,ut,We,Nt,Ht,D,E,V,et,tt,lt,dt,Q,q,ct,St,L,j,nt,ot,mt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let B="webgl2";if(O=Le(B,A),O===null)throw Le(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt("WebGLRenderer: "+A.message),A}function Ut(){Te=new c1(O),Te.init(),ot=new Xx(O,Te),Ce=new Qg(O,Te,t,ot),ut=new kx(O,Te),Ce.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),I=O.createFramebuffer(),N=O.createFramebuffer(),z=O.createFramebuffer(),We=new d1(O),Nt=new Rx,Ht=new Wx(O,Te,ut,Nt,Ce,ot,We),D=new l1(C),E=new u0(O),mt=new $g(O,E),V=new h1(O,E,We,mt),et=new p1(O,V,E,mt,We),L=new f1(O,Ce,Ht),q=new qg(Nt),tt=new Cx(C,D,Te,Ce,mt,q),lt=new Kx(C,Nt),dt=new Ix,Q=new Bx(Te),St=new Kg(C,D,ut,et,p,l),ct=new Hx(C,et,Ce),_t=new $x(O,We,Ce,ut),j=new jg(O,Te,We),nt=new u1(O,Te,We),We.programs=tt.programs,C.capabilities=Ce,C.extensions=Te,C.properties=Nt,C.renderLists=dt,C.shadowMap=ct,C.state=ut,C.info=We}y!==je&&(R=new g1(y,e.width,e.height,a,s,r));let it=new dh(C,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(A){A===void 0||A===at||(at=A,this.setSize(gt,It,!1))},this.getSize=function(A){return A.set(gt,It)},this.setSize=function(A,B,Y=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=A,It=B,e.width=Math.floor(A*at),e.height=Math.floor(B*at),Y===!0&&(e.style.width=A+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(gt*at,It*at).floor()},this.setDrawingBufferSize=function(A,B,Y){gt=A,It=B,at=Y,e.width=Math.floor(A*Y),e.height=Math.floor(B*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===je){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(bt)},this.setViewport=function(A,B,Y,H){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,B,Y,H),ut.viewport(st.copy(bt).multiplyScalar(oe()).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,B,Y,H){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,B,Y,H),ut.scissor(rt.copy(ie).multiplyScalar(oe()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){ut.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){$t=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let H=0;if(A){let X=!1;if(K!==null){let ft=K.texture.format;X=u.has(ft)}if(X){let ft=K.texture.type,Et=m.has(ft),pt=St.getClearColor(),Mt=St.getClearAlpha(),Pt=pt.r,Ot=pt.g,jt=pt.b;Et?(M[0]=Pt,M[1]=Ot,M[2]=jt,M[3]=Mt,O.clearBufferuiv(O.COLOR,0,M)):(b[0]=Pt,b[1]=Ot,b[2]=jt,b[3]=Mt,O.clearBufferiv(O.COLOR,0,b))}else H|=O.COLOR_BUFFER_BIT}B&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),St.dispose(),dt.dispose(),Q.dispose(),Ht.dispose(),Nt.dispose(),D.dispose(),et.dispose(),V.dispose(),mt.dispose(),_t.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",cu),it.removeEventListener("sessionend",hu),ji.stop()};function Yt(A){A.preventDefault(),Xc("WebGLRenderer: Context Lost."),P=!0}function Rt(){Xc("WebGLRenderer: Context Restored."),P=!1;let A=We.autoReset,B=ct.enabled,Y=ct.autoUpdate,H=ct.needsUpdate,X=ct.type;Ut(),We.autoReset=A,ct.enabled=B,ct.autoUpdate=Y,ct.needsUpdate=H,ct.type=X}function vt(A){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jt(A){let B=A.target;B.removeEventListener("dispose",Jt),Ge(B)}function Ge(A){Fn(A),Nt.remove(A)}function Fn(A){let B=Nt.get(A).programs;B!==void 0&&(B.forEach(function(Y){tt.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,H,X,ft){B===null&&(B=Wt);let Et=X.isMesh&&X.matrixWorld.determinantAffine()<0,pt=ip(A,B,Y,H,X);ut.setMaterial(H,Et);let Mt=Y.index,Pt=1;if(H.wireframe===!0){if(Mt=V.getWireframeAttribute(Y),Mt===void 0)return;Pt=2}let Ot=Y.drawRange,jt=Y.attributes.position,Tt=Ot.start*Pt,Kt=(Ot.start+Ot.count)*Pt;ft!==null&&(Tt=Math.max(Tt,ft.start*Pt),Kt=Math.min(Kt,(ft.start+ft.count)*Pt)),Mt!==null?(Tt=Math.max(Tt,0),Kt=Math.min(Kt,Mt.count)):jt!=null&&(Tt=Math.max(Tt,0),Kt=Math.min(Kt,jt.count));let Ne=Kt-Tt;if(Ne<0||Ne===1/0)return;mt.setup(X,H,pt,Y,Mt);let ye,ve=j;if(Mt!==null&&(ye=E.get(Mt),ve=nt,ve.setIndex(ye)),X.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*oe()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(X.isLine){let rn=H.linewidth;rn===void 0&&(rn=1),ut.setLineWidth(rn*oe()),X.isLineSegments?ve.setMode(O.LINES):X.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else X.isPoints?ve.setMode(O.POINTS):X.isSprite&&ve.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let rn=X._multiDrawStarts,At=X._multiDrawCounts,fn=X._multiDrawCount,de=Mt?E.get(Mt).bytesPerElement:1,Qi=Nt.get(H).currentProgram.getUniforms();for(let on=0;on<fn;on++)Qi.setValue(O,"_gl_DrawID",on),ve.render(rn[on]/de,At[on])}else if(X.isInstancedMesh)ve.renderInstances(Tt,Ne,X.count);else if(Y.isInstancedBufferGeometry){let rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,rn);ve.renderInstances(Tt,Ne,At)}else ve.render(Tt,Ne)};function lu(A,B,Y,H){F!==null&&A.isNodeMaterial&&F.setObject(H,A),_e===!0&&q.setState(A,Y,!1),A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,sr(A,B,H),A.side=Vi,A.needsUpdate=!0,sr(A,B,H),A.side=gn):sr(A,B,H)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),F!==null&&F.renderStart(A,B,Y),S=Q.get(Y),S.init(B),w.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),sn=this.localClippingEnabled,_e=q.init(this.clippingPlanes,sn),_e===!0&&q.setGlobalState(this.clippingPlanes,B),F!==null&&ct.render(S.state.shadowsArray,Y,B);let H=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let pt=ft[Et];lu(pt,Y,B,X),H.add(pt)}else lu(ft,Y,B,X),H.add(ft)}),S=w.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(A,B,Y=null){let H=this.compile(A,B,Y);return new Promise(X=>{function ft(){if(H.forEach(function(Et){let Mt=Nt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(Et)}),H.size===0){X(A);return}setTimeout(ft,10)}Te.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ol=null;function ep(A){Ol&&Ol(A)}function cu(){ji.stop()}function hu(){ji.start()}let ji=new af;ji.setAnimationLoop(ep),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(A){Ol=A,it.setAnimationLoop(A),A===null?ji.stop():ji.start()},it.addEventListener("sessionstart",cu),it.addEventListener("sessionend",hu),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(A,B);let Y=it.enabled===!0&&it.isPresenting===!0,H=R!==null&&(K===null||Y)&&R.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,K),S=Q.get(A,w.length),S.init(B),S.state.textureUnits=Ht.getTextureUnits(),w.push(S),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ke.setFromArrayCamera(B):Zt.setFromProjectionMatrix(J,Tn,B.reversedDepth),sn=this.localClippingEnabled,_e=q.init(this.clippingPlanes,sn),T=dt.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&zl(Et,B,-1/0,C.sortObjects)}zl(A,B,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Ft,$t),se=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,se&&St.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&q.beginShadows();let X=S.state.shadowsArray;if(ct.render(X,A,B),_e===!0&&q.endShadows(),(H&&R.hasRenderPass())===!1){let Et=T.opaque,pt=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Mt=B.cameras;if(pt.length>0)for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++){let jt=Mt[Pt];du(Et,pt,A,jt)}se&&St.render(A);for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++){let jt=Mt[Pt];uu(T,A,jt,jt.viewport)}}else pt.length>0&&du(Et,pt,A,B),se&&St.render(A),uu(T,A,B)}K!==null&&U===0&&(Ht.updateMultisampleRenderTarget(K),Ht.updateRenderTargetMipmap(K)),H&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),mt.resetDefaultState(),W=-1,Z=null,w.pop(),w.length>0?(S=w[w.length-1],Ht.setTextureUnits(S.state.textureUnits),_e===!0&&q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function zl(A,B,Y,H){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Et=B.isArrayCamera?ke:Zt;if(!A.frustumCulled||A.intersectsFrustum(Et)){H&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let pt=et.update(A),Mt=A.material;Mt.visible&&T.push(A,pt,Mt,Y,wt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Et=B.isArrayCamera?ke:Zt;if(!A.frustumCulled||A.intersectsFrustum(Et)){let pt=et.update(A),Mt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),wt.copy(pt.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(Mt)){let Pt=pt.groups;for(let Ot=0,jt=Pt.length;Ot<jt;Ot++){let Tt=Pt[Ot],Kt=Mt[Tt.materialIndex];Kt&&Kt.visible&&T.push(A,pt,Kt,Y,wt.z,Tt,B)}}else Mt.visible&&T.push(A,pt,Mt,Y,wt.z,null,B)}}}let ft=A.children;for(let Et=0,pt=ft.length;Et<pt;Et++)zl(ft[Et],B,Y,H)}function uu(A,B,Y,H){let{opaque:X,transmissive:ft,transparent:Et}=A;S.setupLightsView(Y),_e===!0&&q.setGlobalState(C.clippingPlanes,Y),H&&ut.viewport(st.copy(H)),X.length>0&&uo(X,B,Y),ft.length>0&&uo(ft,B,Y),Et.length>0&&uo(Et,B,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function du(A,B,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Tt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:Tt?Wn:je,minFilter:Hn,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ft=S.state.transmissionRenderTarget[H.id],Et=H.viewport||st;ft.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),se&&St.render(Y);let Ot=C.toneMapping;C.toneMapping=si;let jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),_e===!0&&q.setGlobalState(C.clippingPlanes,H),uo(A,Y,H),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Kt=0,Ne=B.length;Kt<Ne;Kt++){let ye=B[Kt],{object:ve,geometry:rn,material:At,group:fn}=ye;if(At.side===gn&&ve.layers.test(H.layers)){let de=At.side;At.side=tn,At.needsUpdate=!0,fu(ve,Y,H,rn,At,fn),At.side=de,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,Mt,Pt),C.setClearColor($,ht),jt!==void 0&&(H.viewport=jt),C.toneMapping=Ot}function uo(A,B,Y){let H=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ft=A.length;X<ft;X++){let Et=A[X],{object:pt,geometry:Mt,group:Pt}=Et,Ot=Et.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),pt.layers.test(Y.layers)&&fu(pt,B,Y,Mt,Ot,Pt)}}function fu(A,B,Y,H,X,ft){F!==null&&X.isNodeMaterial&&F.setObject(A,X),A.onBeforeRender(C,B,Y,H,X,ft),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,B,Y,H,A,ft),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,C.renderBufferDirect(Y,B,H,X,A,ft),X.side=Vi,X.needsUpdate=!0,C.renderBufferDirect(Y,B,H,X,A,ft),X.side=gn):C.renderBufferDirect(Y,B,H,X,A,ft),A.onAfterRender(C,B,Y,H,X,ft)}function pu(A){let B=0;for(let Y of A)Y.texture!==null&&B++;return B}function sr(A,B,Y){B.isScene!==!0&&(B=Wt);let H=Nt.get(A),X=S.state.lights,ft=S.state.shadowsArray,Et=X.state.version,pt=tt.getParameters(A,X.state,ft,B,Y,S.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(pt),Pt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=D.get(A.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Pt===void 0&&(A.addEventListener("dispose",Jt),Pt=new Map,H.programs=Pt,H.programVariants=new Map);let jt=Pt.get(Mt);if(jt!==void 0){if(H.currentProgram===jt&&H.lightsStateVersion===Et)return gu(A,pt),jt}else pt.uniforms=tt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Y,pt),A.onBeforeCompile(pt,C),jt=tt.acquireProgram(pt,Mt),Pt.set(Mt,jt),H.uniforms=pt.uniforms;let Tt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=q.uniform),gu(A,pt),H.needsLights=rp(A),H.lightsStateVersion=Et,H.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=pu(S.state.lightProbeGridArray),H.currentProgram=jt,H.uniformsList=null,jt}function np(A,B,Y,H,X){let ft=Nt.get(A),Et=ft.currentProgram.id+","+H+","+X,pt=ft.programVariants.get(Et);return pt===void 0?(pt=sr(A,B,Y),ft.programVariants.set(Et,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=X),pt}function mu(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Zs.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function gu(A,B){let Y=Nt.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ip(A,B,Y,H,X){B.isScene!==!0&&(B=Wt),Ht.resetTextureUnits();let ft=B.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,pt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qt.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Pt=D.get(H.envMap||Et,Mt),Ot=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,jt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,Ne=!!Y.morphAttributes.color,ye=si;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ye=C.toneMapping);let ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rn=ve!==void 0?ve.length:0,At=Nt.get(H),fn=S.state.lights;if(_e===!0&&(sn===!0||A!==Z)){let Se=A===Z&&H.id===W;q.setState(H,A,Se)}let de=!1,Qi=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==fn.state.version||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Pt||H.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==q.numPlanes||At.numIntersection!==q.numIntersection)||At.vertexAlphas!==Ot||At.vertexTangents!==jt||At.morphTargets!==Tt||At.morphNormals!==Kt||At.morphColors!==Ne||At.morphTargetsCount!==rn||At.numLightProbeGrids!==pu(S.state.lightProbeGridArray)?de=!0:(At.outputColorSpace!==pt||At.toneMapping!==ye)&&(Qi=!0):(de=!0,At.__version=H.version);let on=At.currentProgram;(de===!0||Qi===!0)&&(on=Qi===!0?np(H,B,X,pt,ye):sr(H,B,X),F&&H.isNodeMaterial&&F.onUpdateProgram(H,on,At));let fo=!1,Ti=!1,qi=!1,ae=on.getUniforms(),Ke=At.uniforms;if(ut.useProgram(on.program)&&(fo=!0,Ti=!0,qi=!0),H.id!==W&&(W=H.id,Ti=!0),fo||Z!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(O,"projectionMatrix",A.projectionMatrix),ae.setValue(O,"viewMatrix",A.matrixWorldInverse);let Xe=ae.map.cameraPosition;Xe!==void 0&&Xe.setValue(O,xt.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&ae.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Ti=!0,qi=!0)}if(At.needsLights&&(fn.state.sunShadowMap.length>0&&ae.setValue(O,"sunShadowMap",fn.state.sunShadowMap,Ht),fn.state.directionalShadowMap.length>0&&ae.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,Ht),fn.state.spotShadowMap.length>0&&ae.setValue(O,"spotShadowMap",fn.state.spotShadowMap,Ht),fn.state.pointShadowMap.length>0&&ae.setValue(O,"pointShadowMap",fn.state.pointShadowMap,Ht)),X.isSkinnedMesh){ae.setOptional(O,X,"bindMatrix"),ae.setOptional(O,X,"bindMatrixInverse");let Se=X.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ae.setValue(O,"boneTexture",Se.boneTexture,Ht))}X.isBatchedMesh&&(ae.setOptional(O,X,"batchingTexture"),ae.setValue(O,"batchingTexture",X._matricesTexture,Ht),ae.setOptional(O,X,"batchingIdTexture"),ae.setValue(O,"batchingIdTexture",X._indirectTexture,Ht),ae.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ae.setValue(O,"batchingColorTexture",X._colorsTexture,Ht));let Ln=Y.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&L.update(X,Y,on),(Ti||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,ae.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Qx()),Ti){if(ae.setValue(O,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&sp(Ke,qi),ft&&H.fog===!0&&lt.refreshFogUniforms(Ke,ft),lt.refreshMaterialUniforms(Ke,H,at,It,S.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Se=_,Xe=0;for(let Kn of S.state.lightProbeGridArray)Kn.texture!==null&&(Se.textures[Xe]=Kn.texture,Se.min[Xe]=Kn.boundingBox.min,Se.max[Xe]=Kn.boundingBox.max,Se.resolution[Xe]=Kn.resolution,Se.intensity[Xe]=Kn.intensity,Xe++);for(let Kn in Se)Se[Kn].length=Xe;Ke.probesSH.value=Se.textures,Ke.probesMin.value=Se.min,Ke.probesMax.value=Se.max,Ke.probesResolution.value=Se.resolution,Ke.probesIntensity.value=Se.intensity}Zs.upload(O,mu(At),Ke,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Zs.upload(O,mu(At),Ke,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(O,"center",X.center),ae.setValue(O,"modelViewMatrix",X.modelViewMatrix),ae.setValue(O,"normalMatrix",X.normalMatrix),ae.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Se=H.uniformsGroups;for(let Xe=0,Kn=Se.length;Xe<Kn;Xe++){let _u=Se[Xe];_t.update(_u,on),_t.bind(_u,on)}}return on}function sp(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function rp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,B,Y){let H=Nt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=B,Nt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=Nt.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){K=A,k=B,U=Y;let H=null,X=!1,ft=!1;if(A){let pt=Nt.get(A);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,pt.__webglFramebuffer),st.copy(A.viewport),rt.copy(A.scissor),Gt=A.scissorTest,ut.viewport(st),ut.scissor(rt),ut.setScissorTest(Gt),W=-1;return}else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(pt.__hasExternalTextures)Ht.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(pt.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Pt=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pt[B])?H=Pt[B][Y]:H=Pt[B],X=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?H=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Pt)?H=Pt[Y]:H=Pt,st.copy(A.viewport),rt.copy(A.scissor),Gt=A.scissorTest}else st.copy(bt).multiplyScalar(at).round(),rt.copy(ie).multiplyScalar(at).round(),Gt=ce;if(Y!==0&&(H=I),ut.bindFramebuffer(O.FRAMEBUFFER,H)&&ut.drawBuffers(A,H),ut.viewport(st),ut.scissor(rt),ut.setScissorTest(Gt),X){let pt=Nt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,Y)}else if(ft){let pt=B;for(let Mt=0;Mt<A.textures.length;Mt++){let Pt=Nt.get(A.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,Y,pt)}}else if(A!==null&&Y!==0){let pt=Nt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,Y)}W=-1};function xu(A){let B=Nt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ce.textureFormatReadable(A.format),B.__typeReadable=Ce.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Y,H,X,ft,Et,pt=0){if(!(A&&A.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);try{let Ot=A.textures[pt],jt=Ot.format,Tt=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Kt=xu(Ot);if(Kt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-H&&Y>=0&&Y<=A.height-X&&O.readPixels(B,Y,H,X,ot.convert(jt),ot.convert(Tt),ft)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,H,X,ft,Et,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(B>=0&&B<=A.width-H&&Y>=0&&Y<=A.height-X){let Pt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);let Ot=A.textures[pt],jt=Ot.format,Tt=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Kt=xu(Ot);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(B,Y,H,X,ot.convert(jt),ot.convert(Tt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rd(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ne),O.deleteSync(ye),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(A.image.width*H),ft=Math.floor(A.image.height*H),Et=B!==null?B.x:0,pt=B!==null?B.y:0;Ht.setTexture2D(A,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Et,pt,X,ft),ut.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,H=null,X=0,ft=0){let Et,pt,Mt,Pt,Ot,jt,Tt,Kt,Ne,ye=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(Y!==null)Et=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Ot=Y.min.y,jt=Y.isBox3?Y.min.z:0;else{let ae=Math.pow(2,-X);Et=Math.floor(A.width*ae),pt=Math.floor(A.height*ae),A.isDataArrayTexture?Mt=ye.depth:A.isData3DTexture?Mt=Math.floor(ye.depth*ae):Mt=1,Pt=0,Ot=0,jt=0}H!==null?(Tt=H.x,Kt=H.y,Ne=H.z):(Tt=0,Kt=0,Ne=0);let ve=ot.convert(B.format),rn=ot.convert(B.type),At;B.isData3DTexture?(Ht.setTexture3D(B,0),At=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ht.setTexture2DArray(B,0),At=O.TEXTURE_2D_ARRAY):(Ht.setTexture2D(B,0),At=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let fn=ut.getParameter(O.UNPACK_ROW_LENGTH),de=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),Qi=ut.getParameter(O.UNPACK_SKIP_PIXELS),on=ut.getParameter(O.UNPACK_SKIP_ROWS),fo=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let Ti=A.isDataArrayTexture||A.isData3DTexture,qi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let ae=Nt.get(A),Ke=Nt.get(B),Ln=Nt.get(ae.__renderTarget),Se=Nt.get(Ke.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Xe=0;Xe<Mt;Xe++)Ti&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,X,jt+Xe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(B).__webglTexture,ft,Ne+Xe)),O.blitFramebuffer(Pt,Ot,Pt+Et,Ot+pt,Tt,Kt,Tt+Et,Kt+pt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Nt.has(A)){let ae=Nt.get(A),Ke=Nt.get(B);ut.bindFramebuffer(O.READ_FRAMEBUFFER,N),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Ln=0;Ln<Mt;Ln++)Ti?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ae.__webglTexture,X,jt+Ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ae.__webglTexture,X),qi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,ft,Ne+Ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,ft),X!==0?O.blitFramebuffer(Pt,Ot,Pt+Et,Ot+pt,Tt,Kt,Tt+Et,Kt+pt,O.COLOR_BUFFER_BIT,O.NEAREST):qi?O.copyTexSubImage3D(At,ft,Tt,Kt,Ne+Ln,Pt,Ot,Et,pt):O.copyTexSubImage2D(At,ft,Tt,Kt,Pt,Ot,Et,pt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(At,ft,Tt,Kt,Ne,Et,pt,Mt,ve,rn,ye.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(At,ft,Tt,Kt,Ne,ye.width,ye.height,Mt,ve,ye.data):O.texSubImage3D(At,ft,Tt,Kt,Ne,Et,pt,Mt,ve,rn,ye):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Tt,Kt,Et,pt,ve,rn,ye.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Tt,Kt,ye.width,ye.height,ve,ye.data):O.texSubImage2D(O.TEXTURE_2D,ft,Tt,Kt,Et,pt,ve,rn,ye);ut.pixelStorei(O.UNPACK_ROW_LENGTH,fn),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Qi),ut.pixelStorei(O.UNPACK_SKIP_ROWS,on),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,fo),ft===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){k=0,U=0,K=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};function ee(i){let t=i>>>0||1,e=()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.r=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var le={uRing:{value:1e4},uGate:{value:new kt},uGlow:{value:0},uAOa:{value:null},uAOb:{value:null},uAOr:{value:[0,0,1,1]},uNight:{value:0},uSunC:{value:new Lt(1,1,1)},uTime:{value:0},uR:{value:1e4},uS:{value:1},uDir:{value:new kt(1,0)},uNoise:{value:null},uSplat:{value:null},uSplatR:{value:[0,0,1,1]}};function qx(i=256){let t=ee(7),e=new Uint8Array(i*i),n=new Float32Array(i*i),s=1,r=0;for(let a=8;a<=128;a*=2){let l=new Float32Array(a*a).map(()=>t());for(let c=0;c<i;c++)for(let h=0;h<i;h++){let f=h/i*a,d=c/i*a,g=Math.floor(f),p=Math.floor(d),y=f-g,u=d-p;y=y*y*(3-2*y),u=u*u*(3-2*u);let m=l[p*a+g],M=l[p*a+(g+1)%a],b=l[(p+1)%a*a+g],_=l[(p+1)%a*a+(g+1)%a];n[c*i+h]+=s*(m+(M-m)*y+(b-m)*u+(m-M-b+_)*y*u)}r+=s,s*=.72}for(let a=0;a<e.length;a++)e[a]=Math.max(0,Math.min(255,(n[a]/r-.5)*2.2*127+127));let o=new Vn(e,i,i,Ys,je);return o.wrapS=o.wrapT=rs,o.magFilter=Be,o.minFilter=Hn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function t_(i=256){let t=i*2,e=new Float32Array(t*t),n=new Float32Array(t*t).fill(.86),s=ee(21);function r(p,y,u,m,M,b,_,T){let S=Math.cos(M),x=Math.sin(M),w=Math.ceil(b)+1;for(let R=Math.floor(m-w);R<=m+w;R++)for(let C=Math.floor(u-w);C<=u+w;C++){if(C<1||R<1||C>=i-1||R>=i-1)continue;let P=C-u,F=R-m,I=(P*S+F*x)/b,N=(-P*x+F*S)/_;if(Math.abs(I)>1)continue;let z=Math.sin((I+1)*Math.PI/2)**.8,k=z-Math.abs(N);if(k<=-.12)continue;let U=Math.min(1,(k+.12)/.24),K=(R+y)*t+C+p;(U>.5||e[K]<U)&&(n[K]=T*(.9+.16*(Math.abs(N)<.1?1:.35))),e[K]=Math.max(e[K],U)}}for(let p=0;p<3;p++){let y=p%2*i,u=(p>>1)*i,m=74;for(let M=0;M<m;M++){let b=M/m,_=i*.4*Math.sqrt(1-b*.98)*s.r(.75,1.02),T=M*2.39996+s.r(-.3,.3);r(y,u,i/2+Math.cos(T)*_,i/2+Math.sin(T)*_,T+s.r(-.9,.9),i*s.r(.075,.12),i*s.r(.032,.046),s.r(.72,1))}}for(let p=0;p<30;p++){let y=p/29,u=i*(.04+.92*y),m=i*.42*Math.sin(Math.PI*(.16+.8*y))**.7;for(let M of[-1,1])r(i,i,i/2+M*m*.52,u+i*.03,M>0?.42:Math.PI-.42,m*.56,i*.017,.82+.16*((p+(M>0))%2))}for(let p=4;p<i-4;p++)for(let y=i/2-2;y<=i/2+2;y++)e[(p+i)*t+y+i]=1,n[(p+i)*t+y+i]=.95;let o=[],a=e,l=n,c=t,h=.5,f=(p,y)=>{let u=0;for(let m=0;m<p.length;m++)p[m]*y>h&&u++;return u/p.length},d=f(e,1);for(;;){let p=1;if(c<t){let b=.5,_=6;for(let T=0;T<12;T++)p=(b+_)/2,f(a,p)>d?_=p:b=p}let y=new Uint8Array(c*c*4);for(let b=0;b<c*c;b++){let _=Math.round(255*l[b]);y[b*4]=y[b*4+1]=y[b*4+2]=_,y[b*4+3]=Math.min(255,Math.round(255*a[b]*p))}if(o.push({data:y,width:c,height:c}),c===1)break;let u=c>>1,m=new Float32Array(u*u),M=new Float32Array(u*u);for(let b=0;b<u;b++)for(let _=0;_<u;_++){let T=b*2*c+_*2,S=b*u+_;m[S]=(a[T]+a[T+1]+a[T+c]+a[T+c+1])/4,M[S]=(l[T]+l[T+1]+l[T+c]+l[T+c+1])/4}a=m,l=M,c=u}let g=new Vn(o[0].data,t,t,hn,je);return g.mipmaps=o,g.generateMipmaps=!1,g.magFilter=Be,g.minFilter=Hn,g.anisotropy=4,g.needsUpdate=!0,g}function e_(){let t=new Uint8Array(1024);for(let n=0;n<4;n++)for(let s=0;s<64;s++){let r=s/64,o=r<.1?168:r<.18?255:r<.22?232:244,a=(n*64+s)*4;t[a]=t[a+1]=t[a+2]=o,t[a+3]=255}let e=new Vn(t,64,4,hn,je);return e.wrapS=e.wrapT=rs,e.magFilter=Be,e.minFilter=Hn,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=qe,e.needsUpdate=!0,e}var pl=null;function ph(){return pl||(pl={noise:qx(),leaf:t_(),rib:e_()},le.uNoise.value=pl.noise),pl}var mh=`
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
`,gh=`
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
`,n_=`
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uGlow; uniform float uNight; uniform float uTime; uniform float uR; uniform float uS; uniform vec2 uDir; uniform vec3 uSunC;
uniform sampler2D uAOa; uniform sampler2D uAOb; uniform vec4 uAOr; uniform sampler2D uNoise; uniform sampler2D uSplat; uniform vec4 uSplatR;
varying vec3 vW; varying float vGrow;
#ifdef GROUND
varying float vKind;
#endif
`;function Cn(i,t,e={}){e.clip&&(i.alphaToCoverage=!0),i.defines={...i.defines||{},...e.ground?{GROUND:1}:{},...e.sway?{SWAY:1}:{},...e.clip?{CLIPR:1}:{},...e.foliage?{FOLIAGE:1}:{},...e.water?{WATER:1}:{},...e.glass?{GLASS:1}:{}},i.onBeforeCompile=s=>{for(let r in le)s.uniforms[r]=le[r];s.uniforms.uMode=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+mh+(e.ground?"attribute float aKind; varying float vKind;":"")).replace("#include <begin_vertex>",gh+(e.ground?"vKind = aKind;":"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+n_).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
        #endif`)};let n="k"+JSON.stringify(i.defines);return i.customProgramCacheKey=()=>n,i}function _f(i,t={},e=null){let n=new Gs({side:gn});return e&&(n.map=e,n.alphaTest=.5),t.sway&&(n.defines={SWAY:1}),n.onBeforeCompile=s=>{for(let r of["uRing","uGate","uTime","uS"])s.uniforms[r]=le[r];s.uniforms.uMode=i,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+mh).replace("#include <begin_vertex>",gh)},n.customProgramCacheKey=()=>"d"+(e?1:0)+(t.sway?1:0),n}var vf=new Map;function v(i,t=1){let e=i+"|"+t,n=vf.get(e);return n||(n=new Lt(i),n.multiplyScalar(t),vf.set(e,n)),n}var ds=class i{constructor(t,e,n){this.o=t,this.a=e,this.b=n}p(t,e){return[this.o[0]+t*this.a[0]+e*this.b[0],this.o[1]+t*this.a[1]+e*this.b[1]]}sub(t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),{a,b:l}=this;return new i(this.p(t,e),[r*a[0]+o*l[0],r*a[1]+o*l[1]],[-o*a[0]+r*l[0],-o*a[1]+r*l[1]])}},i_=new ds([0,0],[1,0],[0,1]),he=(i,t,e)=>new G(i,t,e),li=class{constructor(t){this.c=t,this.f=i_,this.buf={},this.pv=[0,0,0],this.trees=[],this.solids=[],this.sx=this.sy=this.lift=0,this.lod=null}move(t,e,n=0,s=null){return this.sx=t,this.sy=e,this.lift=n,this.lod=s,this}in(t,e){let n=this.f;return this.f=t,e(this),this.f=n,this}at(t,e,n,s){return this.in(this.f.sub(t,e,n),s)}w(t,e,n=0){let s=this.f.p(t,e);return he(s[0]+this.sx-this.c[0],n+this.lift,-(s[1]+this.sy-this.c[1]))}obj(t,e,n=0){let s=this.w(t,e);return this.pv=[s.x,s.z,n+this.lift],this}b(t){return this.buf[t]||(this.buf[t]={p:[],n:[],c:[],t:[],v:[],k:[]})}tri(t,e,n,s,r,o=0){let a=this.b(t);for(let l=0;l<3;l++){a.p.push(e[l].x,e[l].y,e[l].z);let c=n[l]||n[0];a.n.push(c.x,c.y,c.z);let h=s[l]||s[0];a.c.push(h.r,h.g,h.b),a.t.push(r?r[l][0]:0,r?r[l][1]:0),a.v.push(...this.pv),a.k.push(o)}}face(t,e,n,s,r){let o=e.map(d=>this.w(d[0],d[1],d[2])),a=new G,l=new G;for(let d=1;d<o.length-1;d++)a.add(l.copy(o[d]).sub(o[0]).cross(he(0,0,0).copy(o[d+1]).sub(o[0])));a.normalize();let c=this.w(s[0],s[1],s[2]||0),h=l.copy(o[0]).sub(c).dot(a)<0;h&&a.negate();let f=Array.isArray(n)?n:null;for(let d=1;d<o.length-1;d++){let g=h?[0,d+1,d]:[0,d,d+1];this.tri(t,g.map(p=>o[p]),[a],f?g.map(p=>f[p]):[n],r&&g.map(p=>r[p]))}return this}wall(t,e,n,s,r,o,a,l){let c=Math.hypot(n[0]-e[0],n[1]-e[1]);return this.face(t,[[e[0],e[1],s],[n[0],n[1],s],[n[0],n[1],r],[e[0],e[1],r]],o,[a[0],a[1],(s+r)/2],l?[[0,0],[c,0],[c,r-s],[0,r-s]]:null)}box(t,e,n,s,r,o,a={}){let l=a.y||0,c=l+r,h=a.mat||"m",f=a.top||o,d=n/2,g=s/2,p=[t,e,(l+c)/2],y=[[t-d,e-g],[t+d,e-g],[t+d,e+g],[t-d,e+g]];for(let u=0;u<4;u++)this.wall(h,y[u],y[(u+1)%4],l,c,o,p,a.ribs);return this.face(a.topMat||h,y.map(u=>[u[0],u[1],c]),f,p),(l>.05||a.bottom)&&this.face(h,y.map(u=>[u[0],u[1],l]),o,p),this}prism(t,e,n,s={}){let r=s.y||0,o=r+e,a=s.mat||"m",l=t.length,c=Ui.area(t.map(h=>new kt(h[0],h[1])));if(e>.001)for(let h=0;h<l;h++){let f=t[h],d=t[(h+1)%l],g=(f[0]+d[0])/2,p=(f[1]+d[1])/2,y=Math.hypot(d[0]-f[0],d[1]-f[1])||1,u=c>0?1:-1,m=(d[1]-f[1])/y*u,M=-(d[0]-f[0])/y*u;this.wall(s.sideMat||a,f,d,r,o,s.side||n,[g-m,p-M])}return this.patch(t,o,s.top||n,{mat:s.topMat||a,kind:s.kind,holes:s.holes}),this}patch(t,e,n,s={}){let r=t.map(h=>new kt(h[0],h[1])),o=(s.holes||[]).map(h=>h.map(f=>new kt(f[0],f[1])));Ui.area(r)<0&&r.reverse(),o.forEach(h=>{Ui.area(h)>0&&h.reverse()});let a=r.concat(...o),l=[he(0,1,0)],c=Array.isArray(n)?n:[n];for(let h of Ui.triangulateShape(r,o)){let f=h.map(d=>this.w(a[d].x,a[d].y,e));he(0,0,0).copy(f[1]).sub(f[0]).cross(he(0,0,0).copy(f[2]).sub(f[0])).y<0&&(f=[f[0],f[2],f[1]]),this.tri(s.mat||"gnd",f,l,c,null,this.lod&&s.kind===1?4:s.kind||0)}return this}strip(t,e,n,s,r={}){let o=t.length,a=[],l=[],c=e/2;for(let h=0;h<o;h++){let f=t[h],d=t[Math.max(0,h-1)],g=t[Math.min(o-1,h+1)],p=g[0]-d[0],y=g[1]-d[1],u=Math.hypot(p,y)||1;p/=u,y/=u;let m=1;if(h>0&&h<o-1){let M=f[0]-d[0],b=f[1]-d[1],_=Math.hypot(M,b)||1;m=1/Math.max(.5,Math.abs((M*p+b*y)/_))}a.push([f[0]-y*c*m,f[1]+p*c*m]),l.push([f[0]+y*c*m,f[1]-p*c*m])}if(r.h){for(let h=0;h<o-1;h++)this.prism([a[h],a[h+1],l[h+1],l[h]],r.h,s,{y:n,mat:r.mat,top:r.top});return this}for(let h=0;h<o-1;h++)this.patch([a[h],a[h+1],l[h+1],l[h]],n,s,r);return this}gable(t,e,n,s,r,o,a={}){let l=a.axis==="u"?(F,I)=>[t+I,e+F]:(F,I)=>[t+F,e+I],c=a.axis==="u"?s:n,h=a.axis==="u"?n:s,f=c/2,d=h/2,g=a.over??.6,p=a.overEnd??g,y=a.th??.16,u=a.wall||v("#F7F5F0"),m=a.roof||v("#4A4D52"),M=a.wallMat||"m",b=a.roofMat||"r",_=a.y||0,T=[t,e,(r+_)/2],S=(F,I,N)=>[...l(F,I),N];if(a.walls!==!1){this.wall(M,l(-f,-d),l(-f,d),_,r,u,T,a.wallRibs),this.wall(M,l(f,-d),l(f,d),_,r,u,T,a.wallRibs);for(let F of[-1,1])this.face(a.endMat||M,[S(-f,F*d,_),S(f,F*d,_),S(f,F*d,r),S(0,F*d,o-y),S(-f,F*d,r)],a.end||u,T)}let x=(o-r)/f,w=f+g,R=r-x*g,C=d+p,P=Math.hypot(w,o-R);for(let F of[-1,1]){let I=[S(0,-C,o),S(0,C,o),S(F*w,C,R),S(F*w,-C,R)],N=I.map(U=>[U[0],U[1],U[2]-y]),z=[...l(F*w*.4,0),r-40],k=[[0,0],[2*C,0],[2*C,P],[0,P]];if(a.vary){let U=Math.max(2,Math.round(2*C/(a.sheet||3))),K=ee(Math.round(Math.abs(t*7+e*13))+(F>0?5:9)+U);for(let W=0;W<U;W++){let Z=W/U,st=(W+1)/U,rt=(Gt,$,ht)=>[0,1,2].map(gt=>Gt[gt]+($[gt]-Gt[gt])*ht);this.face(b,[rt(I[0],I[1],Z),rt(I[0],I[1],st),rt(I[3],I[2],st),rt(I[3],I[2],Z)],K.pick(a.vary),z,[[Z,0],[st,0],[st,P],[Z,P]].map(Gt=>[Gt[0]*2*C/(a.rib||.9),Gt[1]]))}}else this.face(b,I,m,z,k.map(U=>[U[0]/(a.rib||.9),U[1]]));this.face("m",N,a.soffit||v("#CFC9BE"),[...l(F*w*.4,0),o+40]),this.face("m",[I[3],I[2],N[2],N[3]],a.edge||m,[...l(0,0),R]);for(let U of[0,1])this.face("m",[I[U],I[U?2:3],N[U?2:3],N[U]],a.edge||m,[...l(F*w/2,0),(o+R)/2])}return this}hip(t,e,n,s,r,o,a={}){let l=a.over??.5,c=n/2+l,h=s/2+l,f=a.th??.14,d=Math.max(0,h-c),g=Math.max(0,c-h),p=a.roof,y=[t,e,r-40],u=[[t-c,e-h,r],[t+c,e-h,r],[t+c,e+h,r],[t-c,e+h,r]],m=[t-g,e-d,o],M=[t+g,e+d,o],b=a.roofMat||"m";d>0?(this.face(b,[u[0],u[1],m],p,y),this.face(b,[u[1],u[2],M,m],p,y),this.face(b,[u[2],u[3],M],p,y),this.face(b,[u[3],u[0],m,M],p,y)):(this.face(b,[u[0],u[1],M,m],p,y),this.face(b,[u[1],u[2],M],p,y),this.face(b,[u[2],u[3],m,M],p,y),this.face(b,[u[3],u[0],m],p,y));for(let _=0;_<4;_++){let T=u[_],S=u[(_+1)%4];this.face("m",[T,S,[S[0],S[1],r-f],[T[0],T[1],r-f]],a.edge||p,[t,e,r])}return this.face("m",u.map(_=>[_[0],_[1],r-f]),a.soffit||v("#CFC9BE"),[t,e,r+40]),this}tunnel(t,e,n,s,r,o,a,l={}){let h=[];for(let g=0;g<=9;g++){let p=Math.PI*g/9;h.push([-Math.cos(p)*n/2,o+Math.sin(p)*(r-o)])}let f=[[-n/2,0],...h,[n/2,0]],d=l.mat||"f";for(let g=0;g<f.length-1;g++)this.face(d,[[t+f[g][0],e-s/2,f[g][1]],[t+f[g+1][0],e-s/2,f[g+1][1]],[t+f[g+1][0],e+s/2,f[g+1][1]],[t+f[g][0],e+s/2,f[g][1]]],a,[t,e,o*.6]);for(let g of[-1,1])this.face(d,f.map(p=>[t+p[0],e+g*s/2,p[1]]),a,[t,e,o*.6]);for(let g=0;g<=Math.round(s/4);g++){let p=e-s/2+g*s/Math.round(s/4);for(let y=1;y<f.length-2;y++){let u=f[y],m=f[y+1],M=.05;this.face("m",[[t+u[0]*1.006,p-M,u[1]+.02],[t+m[0]*1.006,p-M,m[1]+.02],[t+m[0]*1.006,p+M,m[1]+.02],[t+u[0]*1.006,p+M,u[1]+.02]],l.hoop||v("#F4F4F0"),[t,e,0])}}return this}cyl(t,e,n,s,r,o,a,l={}){let c=l.n||14,h=l.mat||"m",f=this.w(t,e),d=[];r+=this.lift,o+=this.lift;for(let p=0;p<=c;p++){let y=p/c*Math.PI*2;d.push([Math.cos(y),Math.sin(y)])}let g=(n-s)/Math.max(.01,o-r);for(let p=0;p<c;p++){let[y,u]=d[p],[m,M]=d[p+1],b=he(y,g,u).normalize(),_=he(m,g,M).normalize(),T=he(f.x+y*n,r,f.z+u*n),S=he(f.x+m*n,r,f.z+M*n),x=he(f.x+m*s,o,f.z+M*s),w=he(f.x+y*s,o,f.z+u*s);this.tri(h,[T,x,S],[b,_,_],[a]),this.tri(h,[T,w,x],[b,b,_],[a]),s>.01&&l.cap!==!1&&this.tri(h,[he(f.x,o,f.z),x,w].map(R=>R),[he(0,1,0)],[l.top||a])}return this}bar(t,e,n,s,r="m"){let o=this.w(...t),a=this.w(...e),l=he(0,0,0).copy(a).sub(o).normalize(),c=Math.abs(l.y)>.9?he(1,0,0):he(0,1,0),h=he(0,0,0).copy(l).cross(c).normalize().multiplyScalar(n/2),f=he(0,0,0).copy(h).cross(l).normalize().multiplyScalar(n/2),d=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([g,p])=>he(0,0,0).addScaledVector(h,g).addScaledVector(f,p));for(let g=0;g<4;g++){let p=(g+1)%4,y=he(0,0,0).copy(d[g]).add(d[p]).normalize(),u=[o.clone().add(d[g]),o.clone().add(d[p]),a.clone().add(d[p]),a.clone().add(d[g])],m=he(0,0,0).copy(u[1]).sub(u[0]).cross(he(0,0,0).copy(u[2]).sub(u[0])).dot(y)<0;this.tri(r,m?[u[0],u[2],u[1]]:[u[0],u[1],u[2]],[y],[s]),this.tri(r,m?[u[0],u[3],u[2]]:[u[0],u[2],u[3]],[y],[s])}return this}tree(t,e,n,s=1,r,o=0){if(this.lod){let l=this.lod(t,s);if(!l)return this;[t,s]=l}let a=this.w(e,n,o);return this.trees.push({type:t,x:a.x,y:a.y,z:a.z,s,tint:r}),this}glow(t,e,n,s=.12,r=.6){let o=this.w(t,e,s),a=this.b("glow"),l=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[c,h]of l)a.p.push(o.x+c*n,o.y,o.z+h*n),a.n.push(0,1,0),a.c.push(r,.7*r,.36*r),a.t.push(c,h),a.v.push(...this.pv),a.k.push(0);return this}build(t,{env:e,clip:n=!1,foliage:s=1,name:r=""}={}){let o=ph(),a=new xi;a.name=r;let l={m:()=>Cn(new $e({vertexColors:!0,roughness:.86,metalness:0}),t,{clip:n}),r:()=>Cn(new $e({vertexColors:!0,roughness:.52,metalness:.08,map:o.rib}),t,{clip:n}),g:()=>Cn(new $e({vertexColors:!0,roughness:.12,metalness:0,envMap:e,envMapIntensity:1.25}),t,{clip:n,glass:!0}),w:()=>Cn(new $e({vertexColors:!0,roughness:.08,metalness:0,envMap:e,envMapIntensity:.85}),t,{clip:n,water:!0}),f:()=>Cn(new $e({vertexColors:!0,roughness:.32,metalness:0,transparent:!0,opacity:.5,side:gn,depthWrite:!1,envMap:e,envMapIntensity:.5,emissive:new Lt("#F3E7A6"),emissiveIntensity:0}),t,{clip:n}),gnd:()=>Cn(new $e({vertexColors:!0,roughness:.95,metalness:0}),t,{clip:n,ground:!0}),e:()=>Cn(new $e({vertexColors:!0,roughness:.6,emissive:new Lt("#FFB765"),emissiveIntensity:0}),t,{clip:n})};for(let h in this.buf){let f=this.buf[h],d=new cn;d.setAttribute("position",new te(f.p,3)),d.setAttribute("normal",new te(f.n,3)),d.setAttribute("color",new te(f.c,3)),(h==="r"||h==="glow")&&d.setAttribute("uv",new te(f.t,2)),h==="gnd"&&d.setAttribute("aKind",new te(f.k,1)),d.setAttribute("aPv",new te(f.v,3));let g;h==="glow"?(g=new Pe(d,s_(t)),g.renderOrder=3):(g=new Pe(d,l[h]()),g.receiveShadow=h!=="f",g.castShadow=h!=="gnd"&&h!=="w"&&h!=="f",g.castShadow&&(g.customDepthMaterial=_f(t)),h==="f"&&(g.renderOrder=2)),g.frustumCulled=!1,g.name=r+":"+h,a.add(g)}let c={};for(let h of this.trees)(c[h.type]||(c[h.type]=[])).push(h);for(let h in c)for(let f of a_(h)){let d=c[h],g=f.leaf?Cn(new $e({vertexColors:!0,map:o.leaf,alphaTest:.5,alphaToCoverage:!0,side:gn,roughness:.92,blending:Or,blendSrc:Hi,blendDst:Ma,blendSrcAlpha:Hi,blendDstAlpha:Hi}),t,{clip:n,foliage:!0,sway:!0}):Cn(new $e({vertexColors:!0,roughness:.95}),t,{clip:n}),p=new Li(f.geo,g,d.length),y=new fe,u=new _n,m=ee(d.length*131+h.length),M=he(0,1,0);d.forEach((b,_)=>{let T=b.s*m.r(.92,1.08);u.setFromAxisAngle(M,m()*6.283),y.compose(he(b.x,b.y,b.z),u,he(T,T*m.r(.92,1.1),T)),p.setMatrixAt(_,y),p.setColorAt(_,f.leaf?(b.tint||Yi[h.replace(/^\w+-/,"")]||Yi.broad)[Math.floor(m()*3)]:b.tint&&b.tint.trunk||v("#7C6650"))}),p.castShadow=p.receiveShadow=!0,p.customDepthMaterial=_f(t,f.leaf?{sway:!0}:{},f.leaf?o.leaf:null),p.frustumCulled=!1,p.name=r+":tree:"+h+(f.leaf?":leaf":":trunk"),a.add(p)}return a}};function s_(i){let t=new ii({vertexColors:!0,transparent:!0,depthWrite:!1,side:gn,blending:Or,blendSrc:Hi,blendDst:Hi});return t.onBeforeCompile=e=>{for(let n of["uRing","uGate","uTime","uNight","uS"])e.uniforms[n]=le[n];e.uniforms.uMode=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+mh+"varying vec2 vq;").replace("#include <begin_vertex>",gh+"vq = uv;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float uNight; varying float vGrow;`).replace("#include <opaque_fragment>",`float gr = clamp(1. - length(vq), 0., 1.); outgoingLight *= gr * gr * uNight * .85 * clamp(vGrow, 0., 1.);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"glow",t}var Xi=(...i)=>i.map(t=>v(t)),Yi={broad:Xi("#5F8A45","#55803F","#6B954C"),round:Xi("#6E9A4C","#7AA653","#648F47"),tall:Xi("#4F7B42","#5A8648","#47723C"),palm:Xi("#6F9A4F","#7BA556","#658F48"),bush:Xi("#6B9449","#7CA453","#5D8743"),fruit:Xi("#5C8C40","#679748","#548239"),flower:Xi("#D98AA6","#E7A3B6","#F1E4DE")};Yi.ctx=Object.assign(Xi("#C3CCB0","#CDD4BC","#B9C4A5"),{trunk:v("#D6CDBC")});var fh={};function Qr(i,t,e,n,s={}){let r=ee(n),o=[],a=[],l=[],c=[],h=i.reduce((S,x)=>S+x[3]*x[3],0),f=1e9,d=-1e9,g=0,p=0;i.forEach(S=>{f=Math.min(f,S[1]-S[3]),d=Math.max(d,S[1]+S[3])});let y=(f+d)/2,u=he(0,0,0),m=he(0,0,0),M=he(0,0,0),b=he(0,0,0),_=he(0,0,0),T=he(0,0,0);for(let S=0;S<t;S++){let x=r()*h,w=i[0];for(let at of i)if(x-=at[3]*at[3],x<=0){w=at;break}let R=r.r(-.55,1),C=r()*6.283,P=Math.sqrt(1-R*R);u.set(Math.cos(C)*P,R,Math.sin(C)*P);let F=w[3]*r.r(.68,1),I=w[0]+u.x*F,N=w[1]+u.y*F*(s.flat||.82),z=w[2]+u.z*F;m.copy(u).add(he(r.r(-.7,.7),r.r(-.5,.9),r.r(-.7,.7))).normalize(),M.set(-m.z,0,m.x),M.lengthSq()<1e-4&&M.set(1,0,0),M.normalize(),b.copy(m).cross(M);let k=r()*6.283,U=Math.cos(k),K=Math.sin(k),W=e*r.r(.78,1.2)/2,Z=Math.floor(r()*3),st=Z%2*.5,rt=(Z>>1)*.5,Gt=(F/w[3]-.68)/.32,$=(N-f)/(d-f),ht=(.62+.42*Math.pow(Math.max(0,$),.8))*(.8+.22*Gt)*r.r(.9,1.1),gt=s.soft?.72+.3*ht:ht,It=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[at,Ft]of It){let $t=at*U-Ft*K,bt=at*K+Ft*U;_.set(I+(M.x*$t+b.x*bt)*W,N+(M.y*$t+b.y*bt)*W,z+(M.z*$t+b.z*bt)*W),o.push(_.x,_.y,_.z),T.set(_.x-g,(_.y-y)*1.1+.25*(d-f),_.z-p).normalize().multiplyScalar(.72).addScaledVector(u,.45).normalize(),a.push(T.x,T.y,T.z),l.push(gt,gt,gt),c.push(st+(at+1)/4,rt+(Ft+1)/4)}}return xh(o,a,l,c)}function xh(i,t,e,n){let s=new cn;return s.setAttribute("position",new te(i,3)),s.setAttribute("normal",new te(t,3)),s.setAttribute("color",new te(e,3)),n&&s.setAttribute("uv",new te(n,2)),s}function r_(i,t=6){let e=[],n=[],s=[];for(let r of i)for(let o=0;o<r.length-1;o++){let a=r[o],l=r[o+1];for(let c=0;c<t;c++){let h=c/t*6.2832,f=(c+1)/t*6.2832,d=(u,m)=>[u[0]+Math.cos(m)*u[3],u[1],u[2]+Math.sin(m)*u[3]],g=u=>[Math.cos(u),.1,Math.sin(u)],p=[d(a,h),d(l,f),d(a,f),d(a,h),d(l,h),d(l,f)],y=[g(h),g(f),g(f),g(h),g(h),g(f)];for(let u=0;u<6;u++){e.push(...p[u]),n.push(...y[u]);let m=.72+.28*Math.min(1,p[u][1]/1.5);s.push(m,m,m)}}}return xh(e,n,s)}function o_(i,t){let e=ee(t),n=[],s=[],r=[],o=[],a=13;for(let l=0;l<a;l++){let c=l/a*6.283+e.r(-.15,.15),h=l%3===0?.95:l%3===1?.5:.12,f=e.r(2.5,3),d=5,g=.62,p=Math.cos(c),y=Math.sin(c),u=0,m=i,M=h,b=[];for(let _=0;_<=d;_++){b.push([u,m]);let T=f/d,S=Math.atan(M);u+=Math.cos(S)*T,m+=Math.sin(S)*T,M-=.42}for(let _=0;_<d;_++)for(let T of[-1,1]){let[S,x]=b[_],[w,R]=b[_+1],C=.5+_/d*.5,P=.5+(_+1)/d*.5,F=.24,I=[p*S,x,y*S],N=[p*w,R,y*w],z=[I[0]-y*g*T,x-F,I[2]+p*g*T],k=[N[0]-y*g*T,R-F,N[2]+p*g*T],U=.75+T*.25,K=[[I,.75,C],[N,.75,P],[k,U,P],[I,.75,C],[k,U,P],[z,U,C]],W=.78+.3*(_/d)*e.r(.8,1);for(let[Z,st,rt]of K)n.push(...Z),s.push(p*.35,.93,y*.35),r.push(W,W,W),o.push(st,rt)}}return xh(n,s,r,o)}function a_(i){if(fh[i])return fh[i];let t=i.replace(/^(ctx|lo|xlo|cxl)-/,""),e=i===t?"":i.split("-")[0],n={"":1,ctx:.42,lo:.3,xlo:.13,cxl:.13}[e],s=h=>Math.round(h*1.55*n),r=h=>h*{"":.84,ctx:1.12,lo:1.26,xlo:1.85,cxl:1.85}[e],o=e[0]==="c"?{soft:1}:{},a=e[1]==="l"||e[0]==="x",l=(h,f)=>r_(a?[h[0].filter((d,g,p)=>g===0||g===p.length-1)]:h,a?3:f),c;return t==="broad"?c=[{leaf:1,geo:Qr([[0,5.1,0,2.5],[1.9,4.5,.4,1.9],[-1.7,4.6,.9,1.9],[.3,4.4,-1.9,1.9],[-.5,4.3,1.9,1.7],[.2,6.5,.1,1.7]],s(190),r(1.75),11,o)},{geo:l([[[0,0,0,.27],[.05,1.4,.02,.2],[.02,3.2,0,.15]],[[.04,2,0,.12],[1.1,3.8,.2,.06]],[[.04,2.3,0,.12],[-1,3.9,.5,.06]],[[.04,2.5,0,.1],[.2,4,-1.1,.05]]])}]:t==="tall"?c=[{leaf:1,geo:Qr([[0,5.2,0,1.9],[.9,6.6,.3,1.7],[-.8,7.2,-.4,1.7],[.1,8.7,.1,1.5],[.2,4,.9,1.4],[-.4,4.2,-1,1.4]],s(180),r(1.6),12,o)},{geo:l([[[0,0,0,.24],[0,3,0,.17],[0,7,0,.07]]])}]:t==="round"||t==="flower"?c=[{leaf:1,geo:Qr([[0,2.7,0,1.35],[.6,2.3,.3,1],[-.5,2.4,.4,1],[0,2.3,-.6,1]],s(96),r(1.15),13,o)},{geo:l([[[0,0,0,.12],[0,1.8,0,.08]]],5)}]:t==="fruit"?c=[{leaf:1,geo:Qr([[0,2.5,0,1.75],[.7,2.2,.5,1.25],[-.8,2.3,-.4,1.25]],s(110),r(1.3),14,o)},{geo:l([[[0,0,0,.15],[0,1.4,0,.1]]],5)}]:t==="bush"?c=[{leaf:1,geo:Qr([[0,.55,0,.85],[.5,.5,.2,.6],[-.45,.5,-.25,.62]],s(44),r(1),15,o)}]:c=[{leaf:1,geo:o_(6.2,16)},{geo:l([[[0,0,0,.24],[.06,1,0,.16],[.12,3.4,0,.13],[0,6.25,0,.12]]],7)}],fh[i]=c}Xt.tonemapping_pars_fragment=Xt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { c *= toneMappingExposure; float p = max( c.r, max( c.g, c.b ) ); if ( p < .72 ) return c; float n = 1. - .0784 / ( p + .28 - .72 ); c *= n / p; float g = 1. - 1. / ( .18 * ( p - n ) + 1. ); return mix( c, vec3( n ), g ); }");var xl=Math.PI/180,Zi=(i,t,e)=>Math.min(e,Math.max(t,i)),Rn=(i,t,e)=>i+(t-i)*e,l_=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function c_(i,t,e,n){let s=Math.floor((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-Date.UTC(i.getFullYear(),0,0))/864e5),r=2*Math.PI/365*(s-1+(t-12)/24),o=.006918-.399912*Math.cos(r)+.070257*Math.sin(r)-.006758*Math.cos(2*r)+907e-6*Math.sin(2*r)-.002697*Math.cos(3*r)+.00148*Math.sin(3*r),a=229.18*(75e-6+.001868*Math.cos(r)-.032077*Math.sin(r)-.014615*Math.cos(2*r)-.040849*Math.sin(2*r)),l=((t*60+a+4*n-420)/4-180)*xl,c=e*xl;return{el:Math.asin(Math.sin(c)*Math.sin(o)+Math.cos(c)*Math.cos(o)*Math.cos(l)),az:Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(o)*Math.cos(c))+Math.PI}}var ml=[{e:-10,sun:"#A9BEF2",si:.62,sky:"#5A72B4",gr:"#363A55",hi:1.25,b0:"#0B1B3C",b1:"#1A3364",n:1,ex:1.2},{e:-4,sun:"#C3B4DC",si:.5,sky:"#7F8CC4",gr:"#6A6480",hi:1.3,b0:"#1C2F5F",b1:"#454F80",n:1,ex:1.12},{e:-1.4,sun:"#E0AFAE",si:.6,sky:"#A6A2C8",gr:"#9A8088",hi:1.4,b0:"#2E4274",b1:"#665F86",n:.9,ex:1.06},{e:.2,sun:"#FF9A5C",si:1.4,sky:"#CDB9CB",gr:"#BD9A8C",hi:1.5,b0:"#D6BFC4",b1:"#F7D3B2",n:.6,ex:1.03},{e:3.5,sun:"#FFA45E",si:2.5,sky:"#D6C6CF",gr:"#C6A893",hi:1.45,b0:"#DDCBC4",b1:"#FAE0BE",n:.34,ex:1.02},{e:12,sun:"#FFCB8E",si:3.1,sky:"#D3DBEA",gr:"#C4B49D",hi:1.2,b0:"#EBDFCF",b1:"#FAF1E0",n:0,ex:1},{e:34,sun:"#FFF0DA",si:3.5,sky:"#DFE9F6",gr:"#D2C6B0",hi:1.32,b0:"#EEE8DC",b1:"#FBFAF6",n:0,ex:1}].map(i=>({...i,sun:new Lt(i.sun),sky:new Lt(i.sky),gr:new Lt(i.gr),c0:new Lt(i.b0),c1:new Lt(i.b1)})),_l=class{constructor(t){this.o=t;let{canvas:e,site:n}=t;this.site=n,this.P=n.PLOT;let s=this.r=new ul({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.keep});s.shadowMap.enabled=!0,s.shadowMap.type=as,s.shadowMap.autoUpdate=!1,s.toneMapping=zr,s.setClearColor(0,0),this.scene=new Bs,this.cam=new pn(26,1,40,1600),this.sun=new Br(16777215,3),this.hemi=new Lr(16777215,16777215,1),this.scene.add(this.sun,this.sun.target,this.hemi),this.sun.castShadow=!0;let r=this.P.R,o=this.K=r/170,a=this.sun.shadow;a.mapSize.set(t.shadow||2048,t.shadow||2048),a.radius=t.shadow>2048?3.2:2.4,a.bias=-8e-4,a.normalBias=.14*o,le.uS.value=o;let l=a.camera;l.left=l.bottom=-r,l.right=l.top=r,l.near=r*1.4,l.far=r*4,l.updateProjectionMatrix();let c=this.P.dir||[1,0];le.uDir.value.set(c[0],c[1]);let[h,f]=this.P.center,d=this.P.gate;le.uGate.value.set(d[0]-h,-(d[1]-f)),le.uR.value=r,this.maxRing=0;for(let[b,_]of n.outline)this.maxRing=Math.max(this.maxRing,Math.hypot(b-d[0],_-d[1]));this.maxRing+=40*o,ph(),this.white=yf(255),le.uAOa.value=le.uAOb.value=this.white,le.uSplat.value=yf(110);let g=n.aoRect;le.uAOr.value=[g[0],g[1],1/g[2],1/g[2]];let p=n.splatRect;p&&(le.uSplatR.value=[p[0],p[1],1/p[2],1/p[3]]),this.env=this.makeEnv(),this.ao={},this.groups=[],this.modes=[],this.state=t.first||0,this.tr=null,this.t=9.5,this.date=t.date||new Date,this.th=2.1,this.ph=1,this.zoom=1,this.tgt=new G(0,0,0),this.go=null,this.base={d:700,x:0,y:0},this.w=this.h=100,this.auto=!t.still,this.sway=this.swT=this.swA=0,this.vx=0;let y=this.bg=new Pe(new Bi(2,2),new Sn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new Lt},b:{value:new Lt},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 q;uniform vec3 a,b;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float t=smoothstep(0.,1.,q.y);vec3 c=mix(b,a,t);c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}"}));y.frustumCulled=!1,y.renderOrder=-10,this.scene.add(y);let u=this.state;this.buildContext(),this.ensure(u),this.groups[u].visible=!0,this.labels=[].map.call(t.root?t.root.querySelectorAll("[data-at]"):[],b=>{let[_,T,S]=b.getAttribute("data-at").split(",").map(Number);return{el:b,slug:b.getAttribute("data-slab"),m:b.getAttribute("data-mode").split(" "),p:new G(_-h,S||0,-(T-f)),on:!1}}),this.pinSlabs(),this.markLabels(),this.north=t.root&&t.root.querySelector(".l3d-north svg");let m=1+(n.splat&&!t.noAO?1:0),M=()=>{!--m&&t.onReady&&t.onReady()};this.setTime(this.t),this.loadAO(u,M),n.parts&&!t.still&&(m++,this.fill(u,M)),n.splat&&!t.noAO&&this.tex(n.splat,b=>{b.colorSpace=qe,le.uSplat.value=b,this.dirty(),M()})}tex(t,e){new Pr().load(this.o.assets+t,n=>{n.colorSpace=Xn,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,e(n)})}loadAO(t,e){let n=this.site.keys[t];if(this.ao[n]){e&&e();return}if(this.o.noAO){this.ao[n]=this.white,e&&e();return}this.tex(this.site.aoFile(n),s=>{this.ao[n]=s,this.state===t&&!this.tr&&(le.uAOa.value=le.uAOb.value=s),this.dirty(),e&&e()})}makeEnv(){let t=new Bs,e=new Sn({side:tn,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float h=normalize(d).y;vec3 c=h>0.?mix(vec3(.96,.93,.87),vec3(.42,.60,.86),pow(h,.55)):mix(vec3(.80,.76,.68),vec3(.55,.52,.47),pow(-h,.5));c+=vec3(1.,.9,.7)*1.6*pow(max(0.,dot(normalize(d),normalize(vec3(.5,.55,.6)))),40.);gl_FragColor=vec4(c,1.);}"});t.add(new Pe(new Rr(50,32,16),e));let n=new Js(this.r),s=n.fromScene(t,0,1,100).texture;return n.dispose(),s}buildContext(){let t={value:0},e=this.P,n=new li(e.center);this.site.context(n);let s=n.build(t,{env:this.env,clip:!0,name:"ctx"});this.ctxGroup=s,this.scene.add(s);let r=e.R,o=this.K,a=new Pe(new Ar(r,r-1.2*o,7*o,160,1,!0),new $e({color:"#E5DCCB",roughness:.9}));a.position.y=-3.5*o-.02,a.receiveShadow=!1,this.scene.add(a);let l=this.rim=new Pe(new Dr(r+.05*o,.62*o,8,220),new $e({color:"#C9A45C",roughness:.34,metalness:.55,envMap:this.env,envMapIntensity:1.1}));l.rotation.x=Math.PI/2,l.position.y=-.1*o,this.scene.add(l);let c=this.under=new Pe(new Bi(r*3.1,r*3.1),new ii({transparent:!0,depthWrite:!1,toneMapped:!1}));if(c.material.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq=uv;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <opaque_fragment>","float d=length(vq-.5)*2.*1.55;float a=(1.-smoothstep(.80,1.5,d));gl_FragColor=vec4(diffuse,a*a*.34);")},c.material.color.set("#5b4c37"),c.rotation.x=-Math.PI/2,c.position.y=-7.4*o,c.renderOrder=-2,this.scene.add(c),this.site.table)return this.tableLines(t);let h=new li(e.center),f=this.site.outline,d=f.length,g=v("#CDA04C"),p=v("#E2B964");for(let T=0;T<d;T++){let S=(this.site.frontEdge+T)%d,x=T===0,w=f[S],R=f[(S+1)%d],C=(x?1.3:.62)*o,P=x?.24:this.site.wallTop||2.2,F=Math.hypot(R[0]-w[0],R[1]-w[1]),I=(R[0]-w[0])/F,N=(R[1]-w[1])/F,z=Math.ceil(F/(3*o)),k=C/2;for(let U=0;U<z;U++){let K=U/z*F-(U?0:k),W=(U+1)/z*F+(U===z-1?k:0),Z=(st,rt)=>[w[0]+I*st-N*rt,w[1]+N*st+I*rt];h.patch([Z(K,-k),Z(W,-k),Z(W,k),Z(K,k)],P,x?p:g,{mat:"line"})}}this.line=new Pe(gl(h.buf.line),new ii({vertexColors:!0,toneMapped:!1})),this.line.renderOrder=1,this.scene.add(this.line);let y=new li([0,0]);this.site.car(y,0,0,0,"#FFFFFF"),y.patch([[-2.4,-1.05],[2.4,-1.05],[2.4,1.05],[-2.4,1.05]],.03,v("#A79F92"),{mat:"m"});let u=gl(y.buf.m),m=Cn(new $e({vertexColors:!0,roughness:.4}),t,{clip:!0}),M=["#FFFFFF","#F2F0EA","#4A4E55","#D9D6CF","#8C2F2C","#FFFFFF","#6B7A88"],b=ee(77);this.traffic=[];for(let T of this.site.traffic||[]){let S=h_(T.path);for(let x=0;x<T.n;x++){let w=T.off[x%T.off.length];this.traffic.push({path:S,off:w,dir:w>=0?1:-1,s:b()*S.L,v:b.r(T.v[0],T.v[1])})}}let _=this.cars=new Li(u,m,Math.max(1,this.traffic.length));_.frustumCulled=!1,_.receiveShadow=!0,_.visible=this.traffic.length>0,this.traffic.forEach((T,S)=>_.setColorAt(S,new Lt(M[S%M.length]))),this.moveCars(0),this.scene.add(_)}tableLines(t){let e=new li([0,0]);e.box(0,0,.1,.1,.1,v("#fff")),this.traffic=[],this.cars=new Li(gl(e.buf.m),Cn(new $e({vertexColors:!0}),t,{}),1),this.cars.visible=!1,this.lines=[];let n=this.site.keys[this.state];this.line=new Pe(this.slabLines(n),new ii({vertexColors:!0,toneMapped:!1})),this.line.renderOrder=1,this.scene.add(this.line)}slabLines(t){if(this.lines[t])return this.lines[t];let e=new li([0,0]),n=this.site.lift+.35,s=2.6,r=s/2,o=v("#D2A650");for(let a of this.site.slugs){let l=this.site.outlineAt(t,a),c=l.length;for(let h=0;h<c;h++){let f=l[h],d=l[(h+1)%c],g=Math.hypot(d[0]-f[0],d[1]-f[1]),p=(d[0]-f[0])/g,y=(d[1]-f[1])/g,u=(m,M)=>[f[0]+p*m-y*M,f[1]+y*m+p*M];e.patch([u(-r,-r),u(g+r,-r),u(g+r,r),u(-r,r)],n,o,{mat:"line"})}}return this.lines[t]=gl(e.buf.line)}pinSlabs(){if(!this.site.table)return;let t=this.site.keys[this.state];for(let e of this.labels)if(e.slug==="pitch"){let[n,s]=this.site.spot(t);e.p.set(n,.4,-s)}else if(e.slug){let n=this.site.outlineAt(t,e.slug),s=n.reduce((o,a)=>o+a[0],0)/n.length,r=n.reduce((o,a)=>o+a[1],0)/n.length;e.p.set(s,this.site.lift+6,-r)}}fill(t,e){let n=this.site.parts(this.site.keys[t]),s=this.groups[t],r=this.modes[t],o=0,a=()=>{if(o>=n.length){this.r.shadowMap.needsUpdate=!0,this.dimAll(),this.dirty(),e&&e();return}let l=new li([0,0]);n[o++](l);let c=l.build(r,{env:this.env,name:this.site.keys[t]});for(;c.children.length;)s.add(c.children[0]);this.r.shadowMap.needsUpdate=!0,this.dirty(),setTimeout(a,30)};setTimeout(a,0)}turn(t){if(t===this.state)return;let e=this.state;this.groups[e].visible=!1,this.state=t;let n=!this.groups[t];this.ensure(t).visible=!0,n&&!this.o.still&&this.fill(t),this.line.geometry=this.slabLines(this.site.keys[t]),this.pinSlabs(),this.loadAO(t,()=>{le.uAOa.value=le.uAOb.value=this.ao[this.site.keys[this.state]]||this.white,this.dirty()}),this.markLabels(),this.r.shadowMap.needsUpdate=!0,this.dirty()}slabAt(t,e){let n=this.pick(t,e,this.site.lift);if(!n)return null;let s=null,r=14;for(let o of this.site.slugs){let a=this.site.outlineAt(this.site.keys[this.state],o),l=n.x,c=-n.z,h=!1,f=1e9;for(let d=0,g=a.length-1;d<a.length;g=d++){let p=a[d],y=a[g];p[1]>c!=y[1]>c&&l<(y[0]-p[0])*(c-p[1])/(y[1]-p[1])+p[0]&&(h=!h);let u=Zi(((l-p[0])*(y[0]-p[0])+(c-p[1])*(y[1]-p[1]))/((y[0]-p[0])**2+(y[1]-p[1])**2),0,1);f=Math.min(f,Math.hypot(l-p[0]-u*(y[0]-p[0]),c-p[1]-u*(y[1]-p[1])))}if(h)return o;f<r&&(r=f,s=o)}return s}aim(t){let e=[this.th,this.ph,this.zoom,this.tgt.x,this.tgt.z,this.swA],n=this.site.outlineAt(this.site.keys[this.state],t).map(([d,g])=>new G(d,this.site.lift,-g)),s=this.free,r=this.w,o=this.h,a=this.site.look[t],l={x:(s.x0+s.x1)/r-1,y:1-(s.y0+s.y1)/o,w:(s.x1-s.x0)/r*2*.8,h:(s.y1-s.y0)/o*2*.72};this.swA=0,this.th=a[0],this.ph=a[1];let c=new G;n.forEach(d=>c.add(d)),c.multiplyScalar(1/n.length),this.tgt.set(c.x,0,c.z),this.zoom=2;let h=new G;for(let d=0;d<6;d++){this.place();let g=9,p=-9,y=9,u=-9;for(let _ of n)h.copy(_).project(this.cam),g=Math.min(g,h.x),p=Math.max(p,h.x),y=Math.min(y,h.y),u=Math.max(u,h.y);let m=(_,T)=>this.pick((_+1)/2*r,(1-T)/2*o),M=m((g+p)/2,(y+u)/2),b=m(l.x,l.y);M&&b&&(this.tgt.x+=M.x-b.x,this.tgt.z+=M.z-b.z),this.zoom=Zi(this.zoom*Math.min(l.w/(p-g),l.h/(u-y)),1,16)}let f={th:this.th,ph:this.ph,zoom:this.zoom,x:this.tgt.x,z:this.tgt.z};return[this.th,this.ph,this.zoom,this.tgt.x,this.tgt.z,this.swA]=e,f}lineAt(t){let e=this.line.geometry.attributes.position.count/6;this.line.geometry.setDrawRange(0,Math.round(e*t)*6),this.dirty()}moveCars(t){let e=new fe,n=new _n,s=new G(0,1,0),r=new G(1,1,1),[o,a]=this.P.center;this.traffic.forEach((l,c)=>{l.s=(l.s+t*l.v)%l.path.L;let h=l.dir>0?l.s:l.path.L-l.s,[f,d,g,p]=l.path.at(h),y=f-p*l.off-o,u=d+g*l.off-a;n.setFromAxisAngle(s,Math.atan2(p*l.dir,g*l.dir)),e.compose(new G(y,.1,-u),n,r),this.cars.setMatrixAt(c,e)}),this.cars.instanceMatrix.needsUpdate=!0}ensure(t){if(this.groups[t])return this.groups[t];let e=this.modes[t]={value:0},n=new li(this.P.center);(!this.site.parts||this.o.still)&&this.site.states[t](n);let s=n.build(e,{env:this.env,name:this.site.keys[t]});return s.visible=!1,this.scene.add(s),this.groups[t]=s,this.night!=null&&this.dimAll(),s}show(t,e){if(t===this.state&&!this.tr||(this.tr&&this.finish(),t===this.state))return;let n=this.state,s=t;this.ensure(s);let r=()=>{this.state=s,le.uAOa.value=this.ao[this.site.keys[n]]||this.white,le.uAOb.value=this.ao[this.site.keys[s]]||this.white,this.modes[n].value=-1,this.modes[s].value=1,this.groups[s].visible=!0,le.uRing.value=0,this.tr={a:n,b:s,t:0},this.markLabels(),e&&this.finish(),this.dirty()};if(this.loadAO(s,r),this.touched=!1,this.auto=!this.o.still,!e){let o=this.state;this.state=s;let a=this.view(s);this.frameUp2(a,o)}}frameUp2(t,e){let n={...this.base},s=this.th+this.swA,r=this.ph,o=this.zoom,a=this.tgt.x,l=this.tgt.z;this.go={},this.frameUp();let c=this.base;this.base=n,this.state=e,this.th=s,this.sway=0,this.swT=0,this.swA=0,this.ph=r,this.zoom=o,this.tgt.set(a,0,l),this.fly(t,2.3),this.go.base=[n,c]}finish(){let t=this.tr;t&&(this.groups[t.a].visible=!1,this.modes[t.a].value=0,this.modes[t.b].value=0,le.uRing.value=1e4,le.uGlow.value=0,le.uAOa.value=le.uAOb.value,this.tr=null,this.r.shadowMap.needsUpdate=!0)}fly(t,e=2.2){let n=t.th??this.th;for(;n-this.th>Math.PI;)n-=2*Math.PI;for(;n-this.th<-Math.PI;)n+=2*Math.PI;this.go={t:0,d:e,a:[this.th,this.ph,this.zoom,this.tgt.x,this.tgt.z],b:[n,t.ph??this.ph,t.zoom??1,t.x??0,t.z??0]},this.dirty()}setTime(t){this.t=t;let e=c_(this.date,t,this.P.lat,this.P.lon),n=e.el/xl,s=0;for(;s<ml.length-2&&n>ml[s+1].e;)s++;let r=ml[s],o=ml[s+1],a=Zi((n-r.e)/(o.e-r.e),0,1),l=d=>r[d].clone().lerp(o[d],a),c=d=>Rn(r[d],o[d],a);this.sun.color.copy(l("sun")),this.sun.intensity=c("si"),this.hemi.color.copy(l("sky")),this.hemi.groundColor.copy(l("gr")),this.hemi.intensity=c("hi"),this.r.toneMappingExposure=c("ex"),le.uNight.value=c("n"),le.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let h=e.el,f=e.az;if(n<1.2){let d=Zi((1.2-n)/4,0,1);h=Rn(Math.max(e.el,.05),.75,d)}h=Math.max(h,.055),this.sun.position.set(Math.sin(f)*Math.cos(h),Math.sin(h),-Math.cos(f)*Math.cos(h)).multiplyScalar(this.P.R*2.7),this.night=le.uNight.value,this.dimAll(),this.bg.material.uniforms.a.value.copy(l("c0")).convertLinearToSRGB(),this.bg.material.uniforms.b.value.copy(l("c1")).convertLinearToSRGB(),this.under.material.opacity=1,this.under.material.color.set(n>0?"#5b4c37":"#050c1e"),this.r.shadowMap.needsUpdate=!0,this.o.onTone&&this.o.onTone({top:"#"+l("c0").getHexString(),bottom:"#"+l("c1").getHexString(),dark:n<-.55,el:n}),this.dirty()}dimAll(){this.scene.traverse(t=>{var n;let e=t.material;e&&(t.name.endsWith(":e")&&(e.emissiveIntensity=this.night*2.4),t.name.endsWith(":f")&&(e.emissiveIntensity=this.night*.62),e.envMap&&((n=e.userData).env??(n.env=e.envMapIntensity),e.envMapIntensity=e.userData.env*(1-.86*this.night)))})}resize(t,e,n,s){this.w=t,this.h=e,this.free=s||{x0:0,y0:0,x1:t,y1:e},this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.frameUp(),this.dirty()}wide(){let t=this.free;return this.site.table?this.state?0:Zi(((t.x1-t.x0)/(t.y1-t.y0)-1.12)/.3,0,1):t.wide?1:Zi(((t.x1-t.x0)/(t.y1-t.y0)-1.02)/.42,0,1)}view(t){let e=this.site.views[t],n=this.wide(),s=e.tall,r=e.wide;return{th:Rn(s.th,r.th,n),ph:Rn(s.ph,r.ph,n),zoom:1,x:0,z:0}}frameUp(){let t=this.free,e=this.w,n=this.h,s=this.wide(),r=this.view(this.state),o=this.P.R,[a,l]=this.P.center,c={x:(t.x0+t.x1)/e-1,y:1-(t.y0+t.y1)/n,w:(t.x1-t.x0)/e*2,h:(t.y1-t.y0)/n*2},h=[];for(let u=0;u<28;u++){let m=u/28*6.2832;h.push(new G(Math.cos(m)*o,2,Math.sin(m)*o))}let f=this.site.table?this.site.slugs.flatMap(u=>this.site.outlineAt(this.site.keys[this.state],u)).map(([u,m])=>new G(u,this.site.lift+4,-m)):this.site.outline.map(([u,m])=>new G((u-a)*1.045,3,-(m-l)*1.045)),d=(u,m)=>{let M=700,b=null,_=new G;this.cam.projectionMatrix.identity(),this.cam.updateProjectionMatrix();for(let T=0;T<7;T++){this.eye(r.th,r.ph,M,0,0);let S=9,x=-9,w=9,R=-9;for(let P of u)_.copy(P).project(this.cam),S=Math.min(S,_.x),x=Math.max(x,_.x),w=Math.min(w,_.y),R=Math.max(R,_.y);b=[(S+x)/2,(w+R)/2];let C=Math.max((x-S)/(c.w*m),(R-w)/(c.h*m));if(M*=C,Math.abs(C-1)<.002)break}return{d:M,x:c.x-b[0],y:c.y-b[1]}},g=s<1?d(f,this.site.table?.93:.95):null,p=s>0?d(h,.985):null,y=g&&p?{d:Math.exp(Rn(Math.log(g.d),Math.log(p.d),s)),x:Rn(g.x,p.x,s),y:Rn(g.y,p.y,s)}:g||p;this.base=y,!this.touched&&!this.go&&(this.th=r.th,this.ph=r.ph,this.zoom=1,this.tgt.set(0,0,0))}eye(t,e,n,s,r){let o=Math.sin(e),a=Math.cos(e);this.cam.position.set(s+n*o*Math.sin(t),n*a,r+n*o*Math.cos(t)),this.cam.near=Math.max(4,n*a*.35,n-this.P.R*2.7),this.cam.far=n+this.P.R*3.8,this.cam.updateProjectionMatrix(),this.cam.lookAt(s,0,r),this.cam.updateMatrixWorld()}place(){this.eye(this.th+this.swA,this.ph,this.base.d/this.zoom,this.tgt.x,this.tgt.z);let t=1/Math.max(1,this.zoom),e=this.cam.projectionMatrix.elements;e[8]-=this.base.x*(.35+.65*t),e[9]-=this.base.y*(.35+.65*t),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}pick(t,e,n=0){let s=new G(t/this.w*2-1,1-e/this.h*2,.5).unproject(this.cam).sub(this.cam.position);if(s.y>-1e-4)return null;let r=(n-this.cam.position.y)/s.y;return{x:this.cam.position.x+s.x*r,z:this.cam.position.z+s.z*r}}markLabels(){let t=this.site.keys[this.state];this.labels.forEach(e=>{let n=e.m.includes("all")||e.m.includes(this.dims?"dim":t);n!==e.on&&(e.on=n,e.el.classList.toggle("on",n))}),this.spreadNow=!0}spread(){this.spreadNow=!1;let t=[],e=this.labels.filter(n=>n.on&&!n.out&&n.x!=null).sort((n,s)=>s.y-n.y);for(let n of e){let s=n.w||(n.w=n.el.firstElementChild.offsetWidth),r=0;for(let o=0;o<5;o++){let a=n.y-40-r,l=t.find(c=>Math.abs(c.x-n.x-(n.sx||0))<(c.w+s)/2+6&&Math.abs(c.c-a)<32);if(!l)break;r=n.y-40-l.c+32.5}r=Math.round(r),t.push({x:n.x+(n.sx||0),w:s,c:n.y-40-r}),n.up!==r&&(n.up=r,n.el.style.setProperty("--l",r+"px"))}}thin(t){this.leaf=t;let e=new Set;this.scene.traverse(n=>{!n.isInstancedMesh||!n.name.endsWith(":leaf")||n.name.includes("palm")||e.has(n.geometry)||(e.add(n.geometry),n.geometry.setDrawRange(0,Math.floor(n.geometry.attributes.position.count/6*t)*6))}),this.r.shadowMap.needsUpdate=!0,this.dirty()}setDims(t){this.dims=t,this.line.visible=!0,this.markLabels(),this.dirty()}dirty(){this.need=!0,this.onNeed&&this.onNeed()}frame(t,e=!0){let n=!1;if(le.uTime.value+=t,this.tr){let r=this.tr;r.t=Math.min(1,r.t+t/2.5);let o=1-(1-r.t)**1.7;le.uRing.value=o*(this.maxRing+36*this.K),le.uGlow.value=Math.min(1,r.t*8)*(1-r.t**4),this.r.shadowMap.needsUpdate=!0,r.t>=1&&this.finish(),n=!0}if(this.go){let r=this.go;r.t=Math.min(1,r.t+t/r.d);let o=l_(r.t),a=l=>Rn(r.a[l],r.b[l],o);if(this.th=a(0),this.ph=a(1),this.zoom=Math.exp(Rn(Math.log(r.a[2]),Math.log(r.b[2]),o)),this.tgt.set(a(3),0,a(4)),r.base){let[l,c]=r.base;this.base={d:Math.exp(Rn(Math.log(l.d),Math.log(c.d),o)),x:Rn(l.x,c.x,o),y:Rn(l.y,c.y,o)}}r.t>=1&&(this.go=null),n=!0}Math.abs(this.vx)>1e-4&&!this.drag&&(this.th+=this.vx*t,this.vx*=Math.exp(-t*4.2),n=!0);let s=this.auto&&!this.drag&&!this.go&&e?1:0;if(this.sway+=(s-this.sway)*Math.min(1,t*.9),s&&(this.swT+=t),this.swA=this.sway*.17*Math.sin(this.swT*.24),e&&(this.moveCars(t),n=!0),this.place(),this.r.render(this.scene,this.cam),this.need=!1,this.labels.length){let r=new G;for(let o of this.labels){if(!o.on)continue;r.copy(o.p).project(this.cam);let a=(r.x+1)/2*this.w,l=(1-r.y)/2*this.h,c=r.z>1||a<4||a>this.w-4||l<this.free.y0+44||l>this.free.y1+30;o.el.classList.toggle("off",c),o.el.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,o.x=a,o.y=l,o.out=c;let h=(o.w||0)/2,f=h?Math.round(Zi(Zi(a,8+h,this.w-8-h)-a,12-h,h-12)):0;f!==o.sx&&(o.sx=f,o.el.style.setProperty("--x",f+"px"))}(this.spreadNow||(this.nf=(this.nf||0)+1)%14===0)&&this.spread()}return this.north&&(this.north.style.transform=`rotate(${((this.th+this.swA)/xl).toFixed(1)}deg)`),n}};function yf(i){let t=new Vn(new Uint8Array([i,128,i,255]),1,1,hn);return t.magFilter=t.minFilter=Be,t.needsUpdate=!0,t}function gl(i){let t=new cn;return t.setAttribute("position",new te(i.p,3)),t.setAttribute("normal",new te(i.n,3)),t.setAttribute("color",new te(i.c,3)),t}function h_(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{L:t[t.length-1],at(e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=i[n-1],r=i[n],o=t[n]-t[n-1],a=(e-t[n-1])/o;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,(r[0]-s[0])/o,(r[1]-s[1])/o]}}}function ge(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function u_(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/(n*n+s*s||1)));return Math.hypot(i[0]-t[0]-r*n,i[1]-t[1]-r*s)}var dn=(i,t,e)=>{let n=1e9;for(let s=0;s<t.length-(e?0:1);s++)n=Math.min(n,u_(i,t[s],t[(s+1)%t.length]));return n};function xe(i,t,e,n,s){let r=[],o=0;for(;r.length<e&&o++<e*40;){let a=[i.r(t[0],t[2]),i.r(t[1],t[3])];s(a)&&(r.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<n)||r.push(a))}return r}function ne(i,t,e=0,n=0){let s=[],r=n;for(let o=0;o<i.length-1;o++){let[a,l]=[i[o],i[o+1]],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=(l[0]-a[0])/c,f=(l[1]-a[1])/c,d=r;for(;d<c;d+=t)s.push([a[0]+h*d-f*e,a[1]+f*d+h*e,h,f]);r=d-c}return s}var He=(i,t,e,n,s=1,r=30,o=.16)=>{let a=ee(s),l=a()*6,c=a()*6;return Array.from({length:r},(h,f)=>{let d=f/r*Math.PI*2,g=1+o*Math.sin(2*d+l)+o*.6*Math.sin(3*d+c);return[i+Math.cos(d)*e*g,t+Math.sin(d)*n*g]})},Fe=(i,t,e,n=36)=>Array.from({length:n},(s,r)=>[i+Math.cos(r/n*6.28319)*e,t+Math.sin(r/n*6.28319)*e]),Je=(i,t=6)=>{let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=c*c,f=h*c;e.push([0,1].map(d=>.5*(2*r[d]+(o[d]-s[d])*c+(2*s[d]-5*r[d]+4*o[d]-a[d])*h+(3*r[d]-s[d]-3*o[d]+a[d])*f)))}}return e.push(i[i.length-1]),e},en=(i,t)=>{let e=i.length,n=i.reduce((r,o,a)=>r+o[0]*i[(a+1)%e][1]-i[(a+1)%e][0]*o[1],0),s=n>0?1:-1;return i.map((r,o)=>{let a=i[(o+e-1)%e],l=i[(o+1)%e],c=(g,p)=>{let y=Math.hypot(p[0]-g[0],p[1]-g[1]);return[-(p[1]-g[1])/y*s,(p[0]-g[0])/y*s]},h=c(a,r),f=c(r,l),d=t/Math.max(.35,1+h[0]*f[0]+h[1]*f[1]);return[r[0]+(h[0]+f[0])*d,r[1]+(h[1]+f[1])*d]})};function Ct(i,t,e,n,s="#F2F2F0",r){i.at(t,e,n,o=>{let a=v("#23262B"),l=v(s),c=.3;if(r){o.box(-.4,0,4.6,2.1,2.5,v("#F3F2EE"),{y:.75}),o.box(2.75,0,1.5,2,1.9,l,{y:.45}),o.box(3.35,0,.35,1.8,.75,a,{y:1.5});for(let p of[-1.8,2.6])for(let y of[-1,1])o.box(p,y*.92,.85,.28,.85,a);return}o.box(0,0,4.35,1.78,.62,l,{y:c});let h=[[-1.55,.92],[-1,1.42],[.55,1.42],[1.25,.92]],f=.8,d=.68,g=h.map(([p,y])=>[p,y>1?d:f,y]);for(let p of[-1,1])o.face("m",g.map(([y,u,m])=>[y,p*u,m]),a,[0,0,1]);for(let p=0;p<3;p++)o.face("m",[[g[p][0],-g[p][1],g[p][2]],[g[p+1][0],-g[p+1][1],g[p+1][2]],[g[p+1][0],g[p+1][1],g[p+1][2]],[g[p][0],g[p][1],g[p][2]]],p===1?l:a,[0,0,.5]);for(let p of[-1.35,1.35])for(let y of[-1,1])o.box(p,y*.82,.62,.2,.6,a)})}var bf="#93B269",Sf="#E9E1D2",Ue="#B98C62",be="#F8F6F1",re="#A77B53",xn="#3E4247",Ae="#2C3B44";function vl(i,t,e,n,s){i.obj(t,e),i.box(t,e,n+1.6,s+1.6,.22,v("#F1ECE1")),i.patch([[t-n/2,e-s/2],[t+n/2,e-s/2],[t+n/2,e+s/2],[t-n/2,e+s/2]],.24,v("#2F98AB"),{mat:"w"})}function Yn(i,t,e,n,s,r){i.obj(t,e),i.prism(He(t,e,n+.9,s+.9,r),.14,v("#D9CFB8"),{mat:"m",topMat:"gnd",y:0}),i.patch(He(t,e,n,s,r),.17,v("#3E716C"),{mat:"w"})}function Ef(i,t,e,n){i.at(t,e,n,s=>{s.box(0,0,1.9,.7,.32,v("#FBFAF6"),{y:.12}),s.box(-.75,0,.5,.7,.55,v("#FBFAF6"),{y:.3})})}function ci(i,t,e,n="#FBF8F0"){i.obj(t,e),i.box(t,e,.1,.1,2.5,v("#CFC9BE")),i.cyl(t,e,1.7,.05,2.4,3.05,v(n),{n:8,cap:!1})}function Dn(i,t,e,n,s){i.obj(t,e),i.box(t,e,n,s,.35,v(Ue));for(let r of[-1,1])for(let o of[-1,1])i.box(t+r*(n/2-.35),e+o*(s/2-.35),.24,.24,2.9,v(re));i.hip(t,e,n,s,2.9,4.9,{roof:v(xn),over:.8,edge:v("#2F3236"),soffit:v(re)}),i.glow(t,e,6)}function Oe(i,t,e){i.obj(t,e),i.box(t,e,.12,.12,.75,v("#4A4D50")),i.box(t,e,.22,.22,.2,v("#FFE9C4"),{y:.75,mat:"e"}),i.glow(t,e,3.6,.12,.26)}function Zn(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=s.w||9,a=s.d||13.5,l=v(be),c=v(s.roof||xn);r.obj(0,0),r.box(-.8,0,o+4.2,a+1.6,.35,v("#E7DFD0")),r.box(-o/2-1.5,0,2.7,a-1,.4,v(Ue)),r.gable(0,0,o,a,3.5,6.3,{axis:"v",y:.35,wall:l,roof:c,over:1,overEnd:.8,soffit:v(re),edge:v("#2F3236")}),r.box(-o/2-.02,.4,.12,a-3,2.45,v(Ae),{y:.45,mat:"g"});for(let h=0;h<5;h++)r.box(-o/2-.06,.4-(a-3)/2+h*(a-3)/4,.16,.12,2.5,v("#4B4E52"),{y:.42});for(let h of[-1,1])r.box(0,h*a/2,o*.42,.12,2.2,v(Ae),{y:.6,mat:"g"});r.box(o/2,-a*.2,.12,2.6,1.3,v(Ae),{y:1.5,mat:"g"}),r.box(o/2,a*.24,.12,2.6,1.3,v(Ae),{y:1.5,mat:"g"}),r.gable(-o/2-1.5,0,3,a-1,2.95,3.3,{axis:"v",walls:!1,roof:c,over:.1,soffit:v(re),edge:v("#2F3236")});for(let h of[-1,-.33,.33,1])r.box(-o/2-2.8,h*(a/2-.7),.18,.18,2.9,v(re));r.glow(-o/2-2,0,8)})}var qr=(i,t,e,n,s,r,o)=>i.in(i.f.sub(t,e,n).sub(-s,-r),o);function yl(i,t,e,n=0){qr(i,t,e,n,75,50,s=>{let r=v(be),o=v("#FDFCF8"),a=v(Ae),l=v(re);s.obj(75,50),s.box(76,50,19,35,.4,v("#E9E2D4")),s.box(75,50,12,30,3.3,r,{y:.4}),s.box(80.4,38.5,9,9,3.3,r,{y:.4}),s.box(80.4,38.5,11,11,.36,o,{y:3.7}),s.box(75,50,15.4,33.4,.38,o,{y:3.7}),s.box(75.6,47,10.4,21,3.1,l,{y:4.08}),s.box(75.6,47,13.2,24,.36,o,{y:7.18}),s.box(75.6,47,12.2,23,.05,v("#DAD3C6"),{y:7.54});for(let c of[40,44.5,49])s.box(77.8,c,2.2,2.2,.34,v("#F4F1EA"),{y:7.56,topMat:"g",top:v("#7E95A3")});s.box(72.4,54.5,3,4,.5,v("#C9C3B8"),{y:7.56}),s.box(80.4,38.5,10,10,.05,v("#DAD3C6"),{y:4.06}),s.box(75,61.6,14.2,8.6,.05,v("#DAD3C6"),{y:4.08}),s.box(68.98,44,.14,13,2.5,a,{y:.7,mat:"g"}),s.box(68.98,59.5,.14,8,2.5,a,{y:.7,mat:"g"}),s.box(81.05,54,.14,19,2.7,a,{y:.6,mat:"g"}),s.box(70.36,47,.14,16,2.1,a,{y:4.6,mat:"g"}),s.box(80.84,47,.14,17,2.3,a,{y:4.5,mat:"g"});for(let c=0;c<17;c++)s.box(70.1,39.6+c*.95,.24,.12,2.9,v("#8F6845"),{y:4.15});for(let c=0;c<8;c++)s.box(81.16,45+c*2.6,.16,.14,2.8,v("#4B4E52"),{y:.5});for(let c of[35.1,64.9])s.box(75,c,6,.14,2.3,a,{y:.8,mat:"g"});s.box(65.4,51,5.4,7.4,.3,o,{y:3.3});for(let c of[-1,1])s.box(63.4,51+c*3.2,.3,.3,3.3,l);s.box(69,51,.3,2.4,2.7,l,{y:.4}),s.glow(64,51,9),s.box(88,50,8.6,30,.36,v(Ue)),s.glow(84,54,13),vl(s,97.4,50,7.4,21),s.glow(97.4,50,14);for(let c=0;c<4;c++)s.obj(89.6,42+c*5),Ef(s,89.8,41+c*5.2,0);ci(s,89.4,43.6),ci(s,89.4,54)})}function Af(i,t,e,n=0){qr(i,t,e,n,76,46,s=>{let r=v("#3A3E43"),o=v(re),a=v(Ae),l=v(be);s.obj(76,46),s.box(77,46,16,37,.45,v("#E9E2D4")),s.gable(76,44,10.5,31,3.9,9.2,{axis:"v",y:.45,wall:o,roof:r,over:.7,overEnd:1.5,soffit:v("#C79B70"),edge:v("#2A2D31")});for(let c of[-1,1]){let h=44+c*15.56;s.face("g",[[71.6,h,.6],[80.4,h,.6],[80.4,h,4],[76,h,8.5],[71.6,h,4]],a,[76,44,3]);for(let f of[71.6,73.8,76,78.2,80.4])s.box(f,h+c*.05,.14,.14,f===76?8.3:Math.abs(f-76)>4?3.6:6,v("#4B4E52"),{y:.45})}s.box(81.3,42,.14,21,2.9,a,{y:.6,mat:"g"});for(let c=0;c<9;c++)s.box(81.4,32+c*2.5,.16,.14,3,v("#4B4E52"),{y:.5});s.box(70.72,40,.14,9,1.6,a,{y:1.7,mat:"g"}),s.box(70.72,52,.14,4.6,2.8,a,{y:.5,mat:"g"}),s.gable(87,63,19,8.5,3.6,7.6,{axis:"u",y:.3,wall:l,roof:r,over:.7,overEnd:1.1,soffit:v("#C79B70"),edge:v("#2A2D31")}),s.box(87,63,18,9.5,.3,v("#E9E2D4")),s.box(87,58.7,14,.14,2.7,a,{y:.5,mat:"g"}),s.face("g",[[96.56,60,.6],[96.56,66,.6],[96.56,66,3.6],[96.56,63,6.6],[96.56,60,3.6]],a,[87,63,3]),s.box(78.6,50,1.2,1.6,10.4,v("#B9B1A4")),s.box(87,42.5,11.6,29,.42,v(Ue)),s.glow(85,44,16),s.glow(76,28,10),vl(s,95.5,41,5,24),s.glow(95.5,41,14);for(let c=0;c<3;c++)Ef(s,89.6,34+c*4.6,0);ci(s,89,50.5),ci(s,89,36.4)})}function Ml(i,t,e,n=0){qr(i,t,e,n,22,70,s=>{s.obj(20,69),s.box(20,69,20,25,.25,v("#E9E2D4")),s.gable(22,70,12,19,4.1,8,{axis:"v",y:.25,wall:v(be),roof:v(xn),over:.7,soffit:v(re),edge:v("#2F3236")}),s.box(15.96,70,.14,15,3,v(Ae),{y:.5,mat:"g"});for(let r=0;r<7;r++)s.box(15.9,63+r*2.33,.18,.16,3.1,v(re),{y:.4});for(let r of[-1,1])s.box(22,70+r*9.55,6,.14,4.6,v(Ae),{y:.5,mat:"g"});s.box(12.4,70,6.4,18,.2,v(re),{y:3.2});for(let r of[61.6,66,70.4,74.8,78.4])s.box(9.6,r,.2,.2,3.2,v(re));s.glow(12,70,13);for(let[r,o]of[[7,60.5],[7,66],[7,78]])ci(s,r,o,"#EBD9A8");s.box(33,72,6,9,3,v(be),{top:v("#E5DECF")})})}function wf(i,t,e,n=0){qr(i,t,e,n,150.5,70,s=>{s.obj(149.5,69),s.box(149,69,24,24,.2,v("#D9D2C3")),s.gable(150.5,70,15,19,5.2,7.2,{axis:"v",y:.2,wall:v(be),roof:v("#EDEBE4"),over:.8,edge:v("#D5D1C7")});for(let r=0;r<3;r++)s.box(142.96,64+r*6,.12,4,3.6,v("#6D8B57"),{y:.25});for(let r of[-1,1])for(let o=0;o<4;o++)for(let a=0;a<2;a++){let l=1+a*3.2,c=l+2.9,h=d=>7.2-d*2/7.5+.16,f=62.4+o*4.3;s.face("m",[[150.5+r*l,f,h(l)],[150.5+r*c,f,h(c)],[150.5+r*c,f+3.9,h(c)],[150.5+r*l,f+3.9,h(l)]],v("#2B4473"),[150.5,f+2,0]);for(let d of[1.3,2.6])s.face("m",[[150.5+r*l,f+d-.04,h(l)+.03],[150.5+r*c,f+d-.04,h(c)+.03],[150.5+r*c,f+d+.04,h(c)+.03],[150.5+r*l,f+d+.04,h(l)+.03]],v("#8FA3C6"),[150.5,f+2,0])}})}function bl(i,t,e,n=0){qr(i,t,e,n,113.3,26,s=>{for(let r=0;r<4;r++){let o=102.5+r*7.2;s.obj(113,26),s.gable(o,26,7.2,36,3.6,5.4,{axis:"v",wall:v("#F6FAF8"),roof:v("#F6FAF8"),roofMat:"f",wallMat:"f",over:0,overEnd:0,th:.05,edge:v("#F4F4F0"),soffit:v("#F4F4F0"),endMat:"f"});for(let a=0;a<=9;a++){let l=8+a*4;s.bar([o-3.6,l,3.6],[o,l,5.4],.1,v("#FBFBF8")),s.bar([o+3.6,l,3.6],[o,l,5.4],.1,v("#FBFBF8")),s.box(o-3.6,l,.12,.12,3.6,v("#FBFBF8")),r===3&&s.box(o+3.6,l,.12,.12,3.6,v("#FBFBF8"))}for(let a=0;a<3;a++)s.box(o-2.2+a*2.2,26,1.3,33.5,.95,v("#EFEFEA"),{topMat:"gnd",top:v(["#86B34A","#A4C95A","#739F3F"][(r+a)%3])})}})}function js(i,t,e,n=0,s=0,r=26.4){i.at(t,e,n,o=>{o.obj(0,0),o.patch([[-4,-r/2+.2],[4,-r/2+.2],[4,r/2-.2],[-4,r/2-.2]],.07,v("#B79A78"),{kind:4});for(let a=0;a<4;a++)o.box(-2.85+a*1.9,0,1.15,r-2,.55,v("#8B6B4C"),{topMat:"gnd",top:v(["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B"][(s+a)%5])});o.tunnel(0,0,8.2,r,4.3,1.5,v("#FBFCFA"))})}function Qs(i,t,e,n=1.9,s=4.4,r="#D7DBDD"){i.obj(t,e),i.cyl(t,e,n,n,0,s,v(r),{n:20}),i.cyl(t,e,n,.2,s,s+n*.37,v("#C5CACD"),{n:20})}var d_={wall:"#F4EEE2",wall2:"#EFE8DA",roof:"#FBF8F0",roof2:"#EAE3D4",road:"#D8CFC0",verge:"#E3DBCD",line:"#FBF8F1",ground:"#EDE6D8",field:"#DDDFC9",field2:"#E2E0CC",water:"#D3DCD6",pole:"#DED5C5"},Mf=(i,t)=>i.map((e,n,s)=>{let r=s[Math.min(n+1,s.length-1)],o=s[Math.max(0,n-1)],a=Math.hypot(r[0]-o[0],r[1]-o[1]);return[e[0]-(r[1]-o[1])/a*t,e[1]+(r[0]-o[0])/a*t]});function Ji(i,t){let[e,n]=t.center,s=t.R,r=d_,o=v(r.wall),a=v(r.wall2),l=ee(t.seed||5),c=s/170;i.obj(e,n),i.patch(Fe(e,n,s+.6,120),0,v(t.ground||r.ground),{kind:0,mat:"gnd"}),(t.fields||[]).forEach((p,y)=>i.patch(p.p,.03+y*.002,v(p.c||r.field),{kind:p.kind??3}));for(let p of t.water||[])i.patch(p,.05,v(r.water),{mat:"gnd"});for(let p of t.roads||[]){p.verge!==0&&i.strip(p.l,p.w+(p.verge||1.8),.06,v(r.verge)),i.strip(p.l,p.w,.09,v(p.c||r.road)),p.median&&i.strip(p.l,p.median,.1,v("#F3EDE1"),{h:.22,mat:"m"});for(let y of p.dash||[])for(let[u,m,M,b]of ne(p.l,7.5*c,y))i.in(new i.f.constructor([u,m],[M,b],[-b,M]),_=>_.patch([[-1.4*c,-.09*c],[1.4*c,-.09*c],[1.4*c,.09*c],[-1.4*c,.09*c]],.125,v(p.dashC||r.line)));for(let y of p.edge||[])i.strip(Mf(p.l,y),.15*c,.125,v(r.line))}for(let p of t.rails||[]){i.strip(p,4.6,.07,v("#DCD3C3"));for(let y of[-.55,.55])i.strip(Mf(p,y),.2,.16,v("#B8AE9D"),{h:.12,mat:"m"})}let h=(p,y,u,m,M)=>{let b=M*Math.PI/180,_=Math.cos(b),T=Math.sin(b),S=()=>{let R=0;for(let C of[-1,1])for(let P of[-1,1])R=Math.max(R,Math.hypot(p+_*C*u/2-T*P*m/2-e,y+T*C*u/2+_*P*m/2-n));return R},x=u,w=m;for(;S()>s-2.2*c;){let R=(p-e)*_+(y-n)*T,C=-(p-e)*T+(y-n)*_;if((Math.abs(R)>=Math.abs(C)?u>x*.45:m<=w*.45)?(u-=.8,p-=_*.4*Math.sign(R),y-=T*.4*Math.sign(R)):(m-=.8,p+=T*.4*Math.sign(C),y-=_*.4*Math.sign(C)),u<x*.4||m<w*.4)return null}return[p,y,u,m]},f=[];for(let[p,y,u,m,M,b,_,T]of t.houses||[]){let S=h(p,y,u,m,b||0);if(!S)continue;let[x,w,R,C]=S,P=v(T?r.roof2:r.roof);f.push([x,w,Math.hypot(R,C)/2+2]),i.at(x,w,b||0,F=>{F.obj(0,0),_?F.gable(0,0,R,C,M,M+_,{axis:R>C?"u":"v",wall:o,roof:P,over:.5,edge:a,rib:1.2}):F.box(0,0,R,C,M,o,{top:P})})}let d=[...(t.roads||[]).map(p=>[p.l,p.w/2+3]),...(t.rails||[]).map(p=>[p,4])];for(let p of t.trees||[]){let y=m=>Math.hypot(m[0]-e,m[1]-n)<s-4*c&&!ge(t.outline,m[0],m[1])&&dn(m,t.outline,!0)>(p.off??4)&&d.every(([M,b])=>dn(m,M)>b)&&!f.some(M=>Math.hypot(m[0]-M[0],m[1]-M[1])<M[2])&&(!p.in||ge(p.in,m[0],m[1]))&&!(p.not||[]).some(M=>ge(M,m[0],m[1])),u=p.box||(p.in?[Math.min(...p.in.map(m=>m[0])),Math.min(...p.in.map(m=>m[1])),Math.max(...p.in.map(m=>m[0])),Math.max(...p.in.map(m=>m[1]))]:[e-s,n-s,e+s,n+s]);for(let m of xe(l,u,p.n,p.gap||7,y))i.tree((p.lod||"ctx")+"-"+l.pick(p.t||["broad","tall","round"]),m[0],m[1],l.r(...p.s||[.85,1.25]),Yi.ctx)}let g=v(r.pole);for(let p of t.poles||[])for(let[y,u,m,M]of ne(p.l,p.step||28,p.off||5,8))Math.hypot(y-e,u-n)>s-3||(i.obj(y,u),i.box(y,u,.32,.32,p.h||9,g),i.bar([y-M*1.1,u+m*1.1,(p.h||9)-.7],[y+M*1.1,u-m*1.1,(p.h||9)-.7],.16,g))}function ze(i,t,e,n,s,r,o){let a=t.length,l=o?a:a-1;for(let c=0;c<l;c++){let h=t[c],f=t[(c+1)%a],d=Math.hypot(f[0]-h[0],f[1]-h[1]),g=Math.max(1,Math.round(d/12));for(let p=0;p<g;p++){let y=[h[0]+(f[0]-h[0])*p/g,h[1]+(f[1]-h[1])*p/g],u=[h[0]+(f[0]-h[0])*(p+1)/g,h[1]+(f[1]-h[1])*(p+1)/g];i.obj((y[0]+u[0])/2,(y[1]+u[1])/2),i.strip([y,u],n,0,v(s),{h:e,mat:"m",top:v(r||s)})}}}function we(i,t,e,n,s,r=[.85,1.12],o){for(let a of ne(t,e,0,e/2))i.tree(s.pick(n),a[0],a[1],s.r(...r),o)}function Tf(i,t,e,n=re){for(let s of[t,e])i.obj(s[0],s[1]),i.box(s[0],s[1],1.1,1.1,2.7,v(n)),i.box(s[0],s[1],1.3,1.3,.16,v(be),{y:2.7}),i.glow(s[0],s[1],5)}function hi(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??2.7,c=o.ridge??l+s*.2,h=v(o.post||"#D9D4CA"),f=v("#CFC9BE");a.obj(0,0),a.box(0,0,n,s,.22,f),a.gable(0,0,n,s,l,c,{axis:"u",walls:!1,roof:v(o.roof||"#C9CDCF"),vary:o.vary&&o.vary.map(u=>v(u)),sheet:o.sheet||3,over:.9,overEnd:.6,th:.1,edge:v(o.edge||o.roof||"#B9BDBF"),soffit:v("#8B8780")});let d=o.wall==="shut",g=v(d?o.side||"#E6E2D8":o.net||"#57544D"),p=d?.9:.75;for(let u of[-1,1])a.box(0,u*(s/2-.2),n-.4,.14,p,v(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&a.box(0,u*(s/2-.2),n-.4,.06,l-p-.25,g,{y:.2+p});for(let u of[-1,1]){let m=u*(n/2-.2),M=s/2-.2;a.box(m,0,.14,s-.4,p,v(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&(a.box(m,0,.06,s-.4,l-p-.2,g,{y:.2+p}),a.face("m",[[m+u*.04,-M,l],[m+u*.04,M,l],[m+u*.04,0,c-.15]],v(o.gable||"#B8A88E"),[0,0,l])),a.box(m+u*.05,0,.1,2.6,Math.min(2.3,l-.3),v("#8F877A"),{y:.2})}let y=Math.max(2,Math.round(n/4.2));for(let u=0;u<=y;u++)for(let m of[-1,1])a.box(-n/2+.2+(n-.4)*u/y,m*(s/2-.12),.2,.2,l,h);if(o.vent){let u=Math.round(n/5);for(let m=0;m<u;m++)a.box(-n/2+(m+.5)*n/u,0,1.5,.9,.42,v(o.vent===!0?"#F1EFE9":o.vent),{y:c-.12})}if(o.ridgeCap&&a.box(0,0,n*.94,1.5,.4,v(o.ridgeCap),{y:c-.1}),o.fans)for(let u of[-1,0,1])a.box(n/2+.15,u*s*.27,.3,1.5,1.5,v("#8E9498"),{y:.7});o.solar&&Cf(a,n,s,l,c,o.solar===2?[-1,1]:[o.solar===-1?-1:1]),a.glow(0,0,s*.8,.12,.12)})}function Cf(i,t,e,n,s,r){let o=e/2,a=c=>s-(s-n)*c/o+.16,l=Math.floor((t-2)/4.4);for(let c of r)for(let h=0;h<l;h++)for(let[f,d]of[[o*.14,o*.5],[o*.56,o*.92]]){let g=-t/2+1+(t-2-l*4.4)/2+h*4.4,p=g+4.1;i.face("m",[[g,c*f,a(f)],[p,c*f,a(f)],[p,c*d,a(d)],[g,c*d,a(d)]],v("#2B4473"),[0,0,0]),i.face("m",[[(g+p)/2-.05,c*f,a(f)+.03],[(g+p)/2+.05,c*f,a(f)+.03],[(g+p)/2+.05,c*d,a(d)+.03],[(g+p)/2-.05,c*d,a(d)+.03]],v("#8FA3C6"),[0,0,0])}}function Jn(i,t,e,n="#E3E6E7"){i.obj(t,e);for(let s of[-1,1])for(let r of[-1,1])i.box(t+s*.8,e+r*.8,.14,.14,2.2,v("#9A9FA2"));i.cyl(t,e,.25,1.35,1.3,3,v(n),{n:14,cap:!1}),i.cyl(t,e,1.35,1.35,3,6.6,v(n),{n:14}),i.cyl(t,e,1.35,.15,6.6,7.4,v("#CFD3D5"),{n:14})}function Re(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??5,c=o.ridge??l+s*.13;a.obj(0,0),a.box(0,0,n+1,s+1,.2,v("#D5CFC4")),a.gable(0,0,n,s,l,c,{axis:o.axis||"u",y:.2,wall:v(o.wall||"#EDEAE2"),roof:v(o.roof||"#E6E8E8"),vary:o.vary&&o.vary.map(f=>v(f)),over:o.over??.7,edge:v(o.edge||o.roof||"#D2D5D5"),end:o.end&&v(o.end)});let h=o.doors??2;for(let f=0;f<h;f++)a.box(-n/2+(f+.5)*n/h,-s/2-.04,Math.min(4,n/h*.6),.1,Math.min(3.6,l-.8),v(o.door||"#8D9499"),{y:.2});o.solar&&Cf(a,n,s,l,c,o.solar===2?[-1,1]:[1])})}function _h(i,t,e,n,s,r={}){let o=r.w||5.4,a=r.d||12,l=r.floors||3,c=3.3;i.at(t,e,s,h=>{h.obj(0,0);let f=n*o;h.box(0,-a/2-1.6,f,3.2,.16,v("#DDD6C9"));for(let d=0;d<n;d++){let g=-f/2+(d+.5)*o,p=v((r.tones||["#F7F4ED","#EFE8DB","#F7F4ED","#E3D9C8"])[d%(r.tones?r.tones.length:4)]),y=l*c+.3;h.box(g,0,o-.06,a,y,p),h.box(g,-a/2-.03,o-.9,.1,2.5,v(Ae),{y:.25,mat:"g"}),h.box(g,-a/2-.75,o-.3,1.5,.14,v(["#A77B53","#4C5A63","#C9A961","#6D8B57"][(d+(r.seed||0))%4]),{y:2.95});for(let u=1;u<l;u++)for(let m of[-1,1])h.box(g,m*(a/2+.02),o*.62,.1,1.7,v(Ae),{y:u*c+.75,mat:"g"}),m<0&&h.box(g,-a/2-.35,o*.72,.7,.12,p,{y:u*c+.35});h.box(g,0,o-.7,a-.7,.06,v("#D6CFC2"),{y}),h.box(g+o*.18,a*.22,1.5,1.2,.9,v("#E9E6DF"),{y}),d%3===1&&h.box(g-o*.12,-a*.12,2.6,3.4,.12,v("#2B4473"),{y:y+.25}),d<n&&h.box(-f/2+d*o,0,.22,a+.3,y+.45,v("#FBF9F4"))}h.box(f/2,0,.22,a+.3,l*c+.75,v("#FBF9F4")),h.glow(-f/4,-a/2-2,9,.18,.4),h.glow(f/4,-a/2-2,9,.18,.4)})}function Rf(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=v(s.wall||be),a=v(s.roof||xn),l=v(Ae);r.obj(0,0),r.box(0,0,10.6,9.4,.3,v("#E2DACB")),r.box(-.6,0,8,8,3.1,o,{y:.3}),r.gable(-.6,0,8,8,6.3,8.6,{axis:s.axis||"v",y:3.4,wall:s.upper?v(s.upper):o,roof:a,over:.6,soffit:v(re),edge:v("#2F3236")}),r.box(5,-.4,3.6,6.6,.24,a,{y:2.7});for(let c of[-1,1])r.box(6.5,-.4+c*3,.18,.18,2.7,v(re));Ct(r,5,-.6,90,s.car||"#DAD7D0"),r.box(-1.6,-4.02,3.6,.1,2.2,l,{y:.5,mat:"g"}),r.box(1.9,-4.02,1.1,.12,2.2,v(re),{y:.35});for(let c of[-2.6,1.2])for(let h of[-1,1])r.box(c,h*4.02,1.9,.1,1.4,l,{y:4.1,mat:"g"});r.box(-.6,4.02,4.4,.1,2.2,l,{y:.5,mat:"g"}),r.box(-4.62,.4,.1,2.4,1.3,l,{y:4.2,mat:"g"}),r.glow(0,-6,7,.12,.4)})}function vh(i,t,e,n,s,r=.6,o=3){i.at(t,e,s,a=>{let l=ee(o),c=Math.floor(n/2.7);a.obj(0,0),a.patch([[-n/2,-8.2],[n/2,-8.2],[n/2,8.2],[-n/2,8.2]],.075,v("#CFC8BA"),{kind:0});for(let h of[-1,1])for(let f=0;f<=c;f++){let d=-n/2+f*2.7;d>n/2||(a.patch([[d-.06,h*3.2],[d+.06,h*3.2],[d+.06,h*8],[d-.06,h*8]],.09,v("#FBF8F1")),f<c&&l()<r&&Ct(a,d+1.35,h*5.6,h>0?90:-90,l.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"])))}})}var Th={};rr(Th,{F:()=>Ki,OUTLINE:()=>tr,PLOT:()=>Qe,context:()=>Mh,family:()=>Eh,farm:()=>Ah,holiday:()=>wh,now:()=>bh,toUV:()=>yh});var tr=[[9.73,3.34],[0,6.12],[9.73,75.22],[50.89,71.33],[60.9,136.67],[75.36,131.67],[233.86,87.73],[203.13,4.17],[49.91,47.83],[31,17.8],[19.05,0]],Ki=new ds([203.13,4.17],[-.9617,.2741],[.2741,.9617]),yh=([i,t])=>{let e=i-203.13,n=t-4.17;return[e*-.9617+n*.2741,e*.2741+n*.9617]},bi=tr.map(yh),Qe={center:[117,70],R:170,dir:[.2741,-.9617],lat:13.8037,lon:100.2726,gate:Ki.p(-3,52),hwy:[[-152,199.6],[-40,195.6],[48,192],[150,186.2],[248,180],[373,173.4]],front:[[250.8,172],[246,140],[241.4,104],[238.6,85.6],[231.2,65],[220.8,36.6],[208.5,2.8],[196,-30],[183,-62],[170,-94]]},Sl=i=>en(bi,i);function Mh(i){let t=v("#F4EEE2"),e=v("#EFE8DA"),n=v("#FBF8F0"),s=v("#EAE3D4"),r=v("#D8CFC0"),o=v("#FBF8F1"),a=ee(5),l=Qe.R,c=Qe.center[0],h=Qe.center[1],f=96,d=Fe(c,h,l+.6,f);i.obj(c,h),i.patch(d,0,v("#EDE6D8"),{kind:0,mat:"gnd"}),i.patch([[62.5,140],[77,135.4],[236.6,91.4],[244.5,142],[246.5,168.5],[150,174.4],[66,178.6],[54,160]],.03,v("#DDDFC9"),{kind:3}),i.patch([[236,52],[300,74],[300,-20],[222,-4],[219,6]],.03,v("#E2E0CC"),{kind:3}),i.patch([[-60,178],[40,176],[40,80],[8,78],[-3,6],[-60,-10]],.03,v("#DCDFCA"),{kind:3}),i.patch([[-10,-4],[22,-3],[60,-20],[110,-44],[110,-110],[-10,-110]],.03,v("#DCDFCA"),{kind:3}),i.patch([[95,206],[250,199],[250,250],[95,250]],.03,v("#DDE0CB"),{kind:3}),i.strip(Qe.hwy,21,.05,v("#E3DBCD")),i.strip(Qe.hwy,18.6,.09,r),i.strip(Qe.hwy,1.5,.1,v("#F3EDE1"),{h:.22,mat:"m"});for(let R of[-4.95,4.95])for(let[C,P,F,I]of ne(Qe.hwy,9,R))i.in(new ds([C,P],[F,I],[-I,F]),N=>N.patch([[-1.7,-.1],[1.7,-.1],[1.7,.1],[-1.7,.1]],.12,o));for(let R of[-8.7,8.7,-1.3,1.3])i.strip(Qe.hwy.map((C,P,F)=>{let I=F[Math.min(P+1,F.length-1)],N=F[Math.max(0,P-1)],z=Math.hypot(I[0]-N[0],I[1]-N[1]);return[C[0]-(I[1]-N[1])/z*R,C[1]+(I[0]-N[0])/z*R]}),.16,.12,o);i.strip(Qe.front,9.6,.05,v("#E3DBCD")),i.strip(Qe.front,7.8,.085,r);for(let[R,C,P,F]of ne(Qe.front,7,0))i.in(new ds([R,C],[P,F],[-F,P]),I=>I.patch([[-1.3,-.08],[1.3,-.08],[1.3,.08],[-1.3,.08]],.115,v("#F3E3B8")));i.strip([[212,-5],[262,-15],[345,-32]],4.6,.06,v("#E1D8C8"));let g=(R,C,P,F,I,N,z,k,U)=>{let K=(I-F)/k;for(let W=0;W<k;W++)i.in(Ki,Z=>{Z.obj((C+P)/2,(F+I)/2),Z.gable((C+P)/2,F+K*(W+.5),P-C,K,N,z,{axis:"u",wall:t,roof:U||n,over:.3,edge:e,rib:1.6})})};g(i,84,155,-24,-5,7.6,9.2,2),g(i,120,166,-42,-30.5,6.6,8.2,1,s),g(i,69,116,-41,-29.5,6.6,8.2,1),g(i,16,65,-40,-28.5,6.2,7.8,1,s),g(i,40,71,-15.5,-5,4.6,5.6,1),i.in(Ki,R=>{R.box(76,-14,12,17,5.2,t,{top:s}),R.patch([[4,-23],[40,-23],[40,-4],[4,-4]],.05,v("#E6DECF")),R.patch([[40,-27.5],[150,-28],[150,-25],[40,-24.5]],.05,v("#E6DECF")),R.patch([[94,-46],[172,-47],[172,-58],[94,-56]],.04,v("#D3DCD6"),{mat:"gnd"});for(let C=0;C<8;C++)Ct(R,9+C*3.7,-9.5,90,["#E9E3D7","#F6F2E9","#DDD5C6"][C%3],C%3!==1);R.gable(73,-54,26,10,3.6,5,{axis:"u",wall:t,roof:s,over:.4,edge:e}),R.box(46,-52,14,9,4.6,t,{top:n}),R.gable(30,-53,9,9,4.6,6.4,{axis:"v",wall:t,roof:s,edge:e})});let p=(R,C,P,F,I)=>{let N=I*Math.PI/180,z=Math.cos(N),k=Math.sin(N),U=()=>{let Z=0;for(let st of[-1,1])for(let rt of[-1,1])Z=Math.max(Z,Math.hypot(R+z*st*P/2-k*rt*F/2-c,C+k*st*P/2+z*rt*F/2-h));return Z},K=P,W=F;for(;U()>l-2.2;){let Z=(R-c)*z+(C-h)*k,st=-(R-c)*k+(C-h)*z;if((Math.abs(Z)>=Math.abs(st)?P>K*.45:F<=W*.45)?(P-=.8,R-=z*.4*Math.sign(Z),C-=k*.4*Math.sign(Z)):(F-=.8,R+=k*.4*Math.sign(st),C-=z*.4*Math.sign(st)),P<K*.4||F<W*.4)return null}return[R,C,P,F]},y=(R,C,P,F,I,N,z,k)=>{let U=p(R,C,P,F,N);if(!U)return;let[K,W,Z,st]=U;i.at(K,W,N,rt=>{rt.obj(0,0),z?rt.gable(0,0,Z,st,I,I+z,{axis:Z>st?"u":"v",wall:t,roof:k||n,over:.5,edge:e,rib:1.2}):rt.box(0,0,Z,st,I,t,{top:k||n})})};for(let R=0;R<4;R++)y(212+R*11.83,-32-R*4.35,38,10,4.2,69.8,1.6,R%2?s:n);y(252,98.5,13,15,4.6,-12,1.6),y(277,93,34,13,5,-12,1.8,s),y(265,152,11,12,5.8,-10,2.2),y(279,148,11,14,6,-10,2.2,s),y(262,128,10,9,3.6,-10,1.6),y(50.5,224,34,30,9,-3,0),y(86,230,30,26,7,-3,0,s),y(86,208.5,18,8,4.2,-3,1.6),y(116,211.5,8,12,4,-3,1.6,s),y(130,210,7,11,4.4,-3,1.6),y(146,210.5,10,13,4.4,-3,1.8,s),y(31,170,20,13,5.2,-6,2.4),y(-2,170,18,15,5,-6,2.2,s),y(27,152,13,11,4.6,-6,2),y(1,147,15,14,4.8,-6,2,s),y(-12,118,36,13,4.6,-4,1.8),y(28,119,15,13,4.2,-4,1.8,s),y(-32,176,20,16,5.4,-4,2),y(44,128,12,9,3.6,-6,1.4),y(-40,146,11,9,4,8,1.8),y(-36,36,13,11,4,12,1.8,s);let u=Qe.hwy,m=Qe.front,M=Yi.ctx,b=[[31,170,13],[-2,170,13],[27,152,10],[1,147,12],[-12,118,20],[28,119,11],[-32,176,14],[44,128,9],[-40,146,9],[-36,36,10],[50,224,26],[86,230,24],[86,208,11],[116,211,9],[130,210,8],[146,210,9],[252,98,12],[277,93,20],[265,152,10],[279,148,11],[262,128,8],[212,-32,22],[224,-36,22],[236,-40,22],[248,-45,22]],_=R=>Math.hypot(R[0]-c,R[1]-h)<l-4&&!ge(tr,R[0],R[1])&&dn(R,tr,!0)>4.5&&dn(R,u)>14.5&&dn(R,m)>7.5&&!b.some(C=>Math.hypot(R[0]-C[0],R[1]-C[1])<C[2]),T=R=>yh(R),S=R=>{let[C,P]=T(R);return P<0&&P>-62&&C>0&&C<172};for(let R of xe(a,[-56,-100,62,180],150,6.6,C=>_(C)&&!S(C)&&C[0]<56))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-broad","ctx-round","ctx-palm"]),R[0],R[1],a.r(.85,1.3),M);for(let R of xe(a,[20,-100,176,-30],70,7,C=>_(C)&&!S(C)))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-round"]),R[0],R[1],a.r(.85,1.25),M);let x=[[78,150,15],[101,141,10],[118,160,14],[146,137,11],[160,158,13],[186,125,12],[205,150,15],[228,118,11],[222,163,10],[92,166,9],[176,168,8],[132,124,7],[232,140,8]];for(let R of xe(a,[60,92,244,176],210,3.1,C=>_(C)&&C[1]>90&&C[0]<242&&x.some(P=>Math.hypot(C[0]-P[0],(C[1]-P[1])*1.4)<P[2]*a.r(.55,1))))i.tree(a()<.24?"ctx-round":"ctx-bush",R[0],R[1],a.r(1.1,2.2),M);for(let R of xe(a,[236,-20,290,86],34,7,C=>_(C)))i.tree(a.pick(["ctx-bush","ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.2),M);for(let R of xe(a,[240,86,290,172],26,7.5,C=>_(C)))i.tree(a.pick(["ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.05),M);for(let R of xe(a,[90,200,250,240],34,7.5,C=>_(C)))i.tree(a.pick(["ctx-round","ctx-broad","ctx-bush"]),R[0],R[1],a.r(.8,1.15),M);let w=v("#DED5C5");for(let[R,C,P,F]of ne(m,27,5.4,8))Math.hypot(R-c,C-h)>l-2||(i.obj(R,C),i.box(R,C,.32,.32,9,w),i.bar([R-F*1.1,C+P*1.1,8.3],[R+F*1.1,C-P*1.1,8.3],.16,w));for(let[R,C,P,F]of ne(u,32,0,6))Math.hypot(R-c,C-h)>l-3||(i.obj(R,C),i.box(R,C,.24,.24,9.5,w),i.bar([R-F*2.6,C+P*2.6,9.5],[R+F*2.6,C-P*2.6,9.5],.14,w))}var qs=bi.slice(6,8),ue=i=>qs[1][0]+(qs[0][0]-qs[1][0])*(i-qs[1][1])/(qs[0][1]-qs[1][1]);function El(i,t,e,n,s){let r=bi.length;for(let o=0;o<r;o++){if(o===6)continue;let a=bi[o],l=bi[(o+1)%r],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.max(1,Math.round(c/12));for(let f=0;f<h;f++){let d=[a[0]+(l[0]-a[0])*f/h,a[1]+(l[1]-a[1])*f/h],g=[a[0]+(l[0]-a[0])*(f+1)/h,a[1]+(l[1]-a[1])*(f+1)/h];i.obj((d[0]+g[0])/2,(d[1]+g[1])/2),i.strip([d,g],e,0,n,{h:t,mat:"m",top:s||n})}}}function bh(i){let t=v("#F3F2EE"),e=v("#BDB8AF"),n=v("#B0613F"),s=v("#2B2D30"),r=v("#7A3A37"),o=ee(9);i.in(Ki,l=>{l.obj(80,44),l.patch(bi,.05,v("#AC8673"),{kind:1}),El(l,2.15,.2,e,v("#CFCAC1"));let c=(u,m)=>{let M=Math.hypot(m[0]-u[0],m[1]-u[1]),b=Math.max(1,Math.round(M/3.1));for(let _=0;_<=b;_++){let T=[u[0]+(m[0]-u[0])*_/b,u[1]+(m[1]-u[1])*_/b];if(l.obj(T[0],T[1]),l.box(T[0],T[1],.32,.32,1.75,t),_<b){let S=[u[0]+(m[0]-u[0])*(_+1)/b,u[1]+(m[1]-u[1])*(_+1)/b];l.strip([T,S],.22,0,t,{h:.55,mat:"m"}),l.strip([T,S],.07,.62,r,{h:.9,mat:"m"}),l.strip([T,S],.2,1.52,t,{h:.12,mat:"m"})}}};c([ue(0)+.5,.4],[ue(36),36]),c([ue(36),36],[4.6,42.5]),c([4.6,42.5],[4.6,60.5]),c([4.6,65.5],[ue(66),66]),c([ue(66),66],[ue(88)+.4,88.2]),l.obj(0,50),l.patch([[ue(36.5),36.5],[4.3,42.8],[4.3,65.2],[ue(65.5),65.5]],.09,v("#A9A8A5"),{kind:0}),l.obj(1.2,62.4),l.box(1.2,62.4,5,5.4,.85,t),l.box(1.2,62.4,3.2,3.2,2.7,t,{y:.85}),l.box(1.2,62.4,3.3,3.3,1.05,s,{y:1.75,mat:"g"}),l.hip(1.2,62.4,3.6,3.6,3.6,4.9,{roof:v("#2E7DBD"),over:.75,edge:v("#256AA3")}),Ct(l,.9,44.6,74,"#F5F5F3"),Ct(l,.9,49.2,90,"#F0F1F2"),Ct(l,.7,54.4,84,"#3A3D42");let h=(u,m,M,b)=>{l.obj(u,m),l.box(u,m,M,b,.18,v("#C8C4BB")),l.gable(u,m,M,b,5.1,6.9,{axis:"v",walls:!1,roof:v("#EDEEEE"),over:.5,th:.12,edge:v("#DADBDB"),soffit:v("#A9ABAD")});let _=[[u-M/2+.3,m-b/2+.3],[u+M/2-.3,m-b/2+.3],[u+M/2-.3,m+b/2-.3],[u-M/2+.3,m+b/2-.3]];for(let T=0;T<4;T++){let S=_[T],x=_[(T+1)%4],w=Math.hypot(x[0]-S[0],x[1]-S[1]),R=Math.round(w/4.6);for(let C=0;C<R;C++){let P=[S[0]+(x[0]-S[0])*C/R,S[1]+(x[1]-S[1])*C/R],F=[S[0]+(x[0]-S[0])*(C+1)/R,S[1]+(x[1]-S[1])*(C+1)/R];l.box(P[0],P[1],.36,.36,5.05,t),T%2===1&&C%3===1||l.strip([P,F],.16,0,n,{h:1.9,mat:"m",top:v("#C98261")}),l.strip([P,F],.2,4.75,t,{h:.3,mat:"m"})}}for(let T=1;T<5;T++){let S=m-b/2+b*T/5;l.bar([u-M/2,S,5],[u+M/2,S,5],.16,v("#8E8F90")),l.bar([u-M/2,S,5],[u,S,6.7],.14,v("#8E8F90")),l.bar([u+M/2,S,5],[u,S,6.7],.14,v("#8E8F90"))}};h(80.8,40.8,19.4,26.6),h(60.6,36.6,19.6,23),l.obj(61.8,58.4),l.box(61.8,58.4,21.6,14.4,2.1,n),l.box(61.8,58.4,21.2,14,1.5,s,{y:2.1}),l.box(61.8,58.4,21.8,14.6,.75,t,{y:3.6});for(let u=0;u<=5;u++)for(let m of[-1,1])l.box(61.8-10.8+u*4.32,58.4+m*7.2,.4,.4,4.2,t);for(let u=1;u<4;u++)for(let m of[-1,1])l.box(61.8+m*10.8,58.4-7.2+u*3.6,.4,.4,4.2,t);l.gable(61.8,58.4,21.8,14.6,4.35,6.3,{axis:"v",y:4.2,wall:v("#A9ABAC"),roof:v("#6A6B6D"),over:.9,edge:v("#7E7F80")});let f=v("#6B4F41"),d=v("#C2BCB2"),g=[v("#57524E"),v("#4C4744"),v("#665C55"),v("#5F4E45"),v("#767069")],p=(u,m,M,b,_,T,S)=>{let x=P=>3.5+1.7*(1-Math.abs((P-(M+b)/2)/((b-M)/2)));l.obj((u+m)/2,(M+b)/2),l.box((u+m)/2,(M+b)/2,m-u,b-M,.12,v("#A7A098"));for(let P=0;P<=_;P++){let F=u+(m-u)*P/_;for(let I=0;I<=T;I++){let N=M+(b-M)*I/T;(I===0||I===T||P%2===0)&&l.box(F,N,.32,.32,x(N)-.1,d),I<T&&l.bar([F,N,x(N)],[F,M+(b-M)*(I+1)/T,x(M+(b-M)*(I+1)/T)],.2,f)}}let w=T*2;for(let P=0;P<=w;P++){let F=M+(b-M)*P/w;l.bar([u,F,x(F)+.12],[m,F,x(F)+.12],.13,f)}let R=Math.round((m-u)/1.9),C=T*2;for(let P=0;P<R;P++)for(let F=0;F<C;F++){if(o()>S)continue;let I=u+(m-u)*P/R,N=u+(m-u)*(P+1)/R,z=M+(b-M)*F/C,k=M+(b-M)*(F+1)/C,U=.22+o()*.08;l.face("m",[[I,z,x(z)+U],[N,z,x(z)+U],[N,k,x(k)+U],[I,k,x(k)+U]],o.pick(g),[(I+N)/2,(z+k)/2,-20])}};p(94,130,38.5,56,7,4,.74),p(92.5,107,28.6,38.3,3,2,.4),l.obj(105,31.5),l.gable(104.6,31.6,6,6.6,3,3.8,{axis:"v",wall:v("#D9D3C8"),roof:v("#E9E6DF"),over:.3}),l.obj(104,61),l.patch([[95,57.2],[130,57.2],[130,65],[95,65]],.09,v("#8B9468"),{kind:2}),l.patch(He(108,61.2,8.5,2.1,3),.11,v("#7D8C7A"),{mat:"w"});let y=(u,m,M)=>{let b=Math.hypot(m[0]-u[0],m[1]-u[1]),_=Math.round(b/4.4);l.obj((u[0]+m[0])/2,(u[1]+m[1])/2),l.strip([u,m],M,3,v("#7C7D7E"),{h:.16,mat:"m",top:v("#88898A")}),l.strip([u,m],M-.6,.02,v("#B8B2A8"),{h:.12,mat:"m"});for(let T=0;T<=_;T++)for(let S of[-1,1]){let x=T/_,w=(m[0]-u[0])/b,R=(m[1]-u[1])/b;l.box(u[0]+w*b*x-R*S*(M/2-.25),u[1]+R*b*x+w*S*(M/2-.25),.22,.22,3,v("#DEDAD2"))}};y([75,67.2],[133,67.2],3.3),y([132,65.6],[132,57],3),l.at(162.6,69,7.4,u=>{u.obj(0,0),u.gable(0,0,8,23.6,3.1,3.9,{axis:"v",wall:v("#E9E7E1"),roof:v("#F1F1EF"),over:.4,edge:v("#D9D9D6")});for(let m=0;m<5;m++)u.box(-4.02,-9+m*4.5,.08,2.4,2.1,v("#8D9196"),{y:.1})}),l.obj(92.9,82.4),l.cyl(92.9,82.4,1.25,.9,0,.8,v("#4A4D52")),l.cyl(92.9,82.4,.42,.34,.8,10.6,t,{cap:!1}),l.cyl(92.9,82.4,.34,1.75,10.6,12.2,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,1.75,12.2,12.9,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,.5,12.9,13.9,t,{n:18}),l.obj(87.6,81.2),l.box(87.6,81.2,2.6,2.6,2.4,v("#8C8880"),{top:v("#6F6B65")});for(let[u,m]of[[14,24],[30,75],[40,12],[118,80],[146,12],[150,84]])l.obj(u,m),l.box(u,m,.18,.18,7,v("#A9A59D")),l.bar([u,m,7],[u+1.3,m,7.2],.12,v("#A9A59D"))});let a=[["broad",184.5,89,1.12],["broad",195.5,86.5,1.1],["tall",188.5,80,.98],["broad",185,76.5,1],["broad",190,69.8,1],["broad",199.4,71.4,1.16],["tall",183,64,1.05],["broad",186.4,58.6,1.18],["round",184.5,51,1.35],["round",194.6,56,1.2],["round",195.5,47,1.5],["broad",166.4,36.6,1.3],["broad",173,37.6,.95],["round",193.5,34.5,1.45],["round",180.6,47.6,1.4],["palm",177.4,91.2,1],["palm",190.4,92.4,.92],["palm",176.3,55.2,1.08],["palm",179.6,58.2,1],["palm",174.8,51.4,.95],["bush",178.8,52.4,1.3],["bush",88.6,108,1.4],["bush",94,114,1.2],["bush",27,44,1.6],["round",76.5,127,1.5]];for(let[l,c,h,f]of a)i.tree(l,c,h,f)}function Sh(i,t,e){let n=e[0],s=e[1],r=(o,a)=>{let l=Math.max(1,Math.round((a-o)/10));for(let c=0;c<l;c++){let h=o+(a-o)*c/l,f=o+(a-o)*(c+1)/l;i.obj(ue((h+f)/2),(h+f)/2),i.strip([[ue(h)+.4,h],[ue(f)+.4,f]],.3,0,v(be),{h:1.7,mat:"m"})}};r(.3,n),r(s,88.3);for(let o of e)i.obj(ue(o),o),i.box(ue(o)+.4,o,1.1,1.1,2.7,v(t)),i.box(ue(o)+.4,o,1.3,1.3,.16,v(be),{y:2.7}),i.glow(ue(o),o,5)}var f_=(i,t,e,n,s,r=3.2)=>{let o=Sl(r),a=o.length;for(let l=0;l<a;l++){if(l===6)continue;let c=o[l],h=o[(l+1)%a];for(let f of ne([c,h],n,0,n/2))t.tree(e.pick(s),f[0],f[1],e.r(.85,1.12))}};function Eh(i){let t=ee(31);i.in(Ki,e=>{e.obj(80,44),e.patch(bi,.05,v(bf),{kind:2}),El(e,2.15,.24,v(be)),Sh(e,re,[46.5,55.5]);let n=v(Sf),s=Je([[52,62],[57,75],[70,81],[100,82],[136,81.5],[152,76],[156,60],[156.5,34],[163,14],[177,4],[186,-12],[187,-34]],5);e.obj(20,51),e.patch([[ue(47.5),47.5],[40,47.6],[40,54.4],[ue(54.5),54.5]],.08,n),e.patch(Fe(48,51,12.4,44),.085,n),e.strip(s,4,.08,n),e.obj(48,51),e.prism(Fe(48,51,4.6,30),.35,v("#EFE9DC"),{mat:"m",topMat:"gnd",top:v("#86A860"),kind:2}),e.tree("broad",48,51,1.25,null,.3);for(let a=0;a<10;a++)e.tree("bush",48+Math.cos(a*.628)*3.5,51+Math.sin(a*.628)*3.5,.62,Yi.flower,.3);for(let a=0;a<6;a++)for(let l of[-1,1])e.tree("palm",3+a*6.2,51+l*5.8,1.06),Oe(e,6+a*6.2,51+l*4.3);yl(e,75,50);let r=v(be),o=v("#FDFCF8");Dn(e,98,68.5,6.6,6.6),e.strip(Je([[93,60.5],[95.5,63],[98,65]],4),1.8,.08,n),e.obj(55,74),e.box(47.5,73.6,15,9.4,3.1,r),e.box(47.5,73.6,17,11,.32,o,{y:3.1}),e.box(47.5,73.6,15.8,9.8,.16,o,{y:3.42,topMat:"gnd",top:v("#8DA968")});for(let a=0;a<3;a++)e.box(42.6+a*4.8,68.85,3.9,.12,2.5,v("#6F665C"),{y:.1});e.patch([[40,68.9],[55,68.9],[54,62],[44,62]],.082,n),Ct(e,44,65.6,88,"#2F3338"),Ct(e,57.4,53,60,"#F4F4F2"),Yn(e,121,27,11.5,13,8),e.strip(Je([[98,38],[106,30],[106.5,16],[116,8.5],[130,9],[136,20],[136,34],[126,44],[112,46],[102.5,45]],6),1.9,.075,n),Dn(e,134.5,12.5,5,5);for(let[a,l]of[[106,24],[122,8],[136.5,27],[119,45],[104,36]])Oe(e,a,l);Zn(e,144,66,0),Zn(e,144,44,0),Zn(e,144,22,0,{roof:"#5A4B40"}),Zn(e,178,-20.5,189,{roof:xn}),Zn(e,176.5,-40,189,{roof:"#5A4B40"});for(let a of[66,44,22])e.obj(152,a),e.strip([[149.5,a+5],[156,a+5]],3,.078,n);Ct(e,153.5,70.6,95,"#D9D7D2"),Ct(e,153.4,26.6,95,"#7B1F22");for(let a=0;a<5;a++)e.obj(184,9),e.box(189+a*2.4-6,9,1.4,7,.4,v("#A98A63"),{top:v(["#7FA64B","#A5C45C","#6E9A44","#8FAF4F","#9DBB57"][a])});for(let[a,l,c,h]of[["broad",16,20,1.15],["broad",28,12,1.05],["tall",36,26,1],["broad",12,74,1.1],["broad",24,80,1.05],["round",22,30,1.2],["flower",10,36,1.3],["flower",30,38,1.2],["flower",14,62,1.2],["flower",30,64,1.3],["broad",62,18,1.2],["broad",74,12,1],["tall",88,18,1],["round",96,28,1.3],["flower",100,34,1.2],["broad",108,58,1.15],["broad",118,66,1.1],["tall",128,58,1],["flower",110,72,1.3],["round",124,74,1.3],["broad",131,40,.95],["flower",112,40,1.1],["round",100,12,1.4],["palm",86,66.5,1],["palm",89,69.5,.9],["palm",92,33,1],["palm",88,31,.92],["broad",170,4,1.05],["flower",194,-2,1.2],["round",190,-46,1.4],["broad",180,-48.5,.95],["round",169,-30,1.2],["flower",62,66,1.1],["round",34,74,1.2]])e.tree(a,l,c,h);for(let a=0;a<9;a++)e.tree("bush",67.2,37+a*1.3,.75),e.tree("bush",67.2,57+a*1.1,.75);f_(i,e,t,7.2,["tall","broad","round"]);for(let a of ne([[ue(3)+2.6,3],[ue(44)+2.6,44]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of ne([[ue(58)+2.6,58],[ue(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}function Ah(i){let t=ee(47);i.in(Ki,e=>{let n=v("#E3D8C1"),s=v("#B79A78");e.obj(80,44),e.patch(bi,.05,v("#A3B878"),{kind:2}),El(e,2.15,.2,v("#EAE4D7")),Sh(e,"#6D8B57",[46,56]),e.obj(70,51),e.patch([[ue(47),47],[158,47.6],[158,53.2],[ue(55),55]],.08,n),e.patch([[38,53],[43,53],[43,85.5],[38,85.5]],.078,n),e.patch([[38,4],[42,4],[42,48],[38,48]],.078,n),e.patch([[93,4],[97,4],[97,48],[93,48]],.078,n),e.strip(Je([[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]],6),3.6,.079,n),Ml(e,22,70),e.obj(18,26),e.patch([[2,10],[33,10],[33,44.5],[2,44.5]],.075,v("#D5CDBE"));for(let a=0;a<=9;a++)for(let l of[7.5,27.5])e.patch([[l-2.6,12+a*3.3-.06],[l+2.6,12+a*3.3-.06],[l+2.6,12+a*3.3+.06],[l-2.6,12+a*3.3+.06]],.09,v("#FBF8F1"));e.box(17.5,26.5,2.6,28,.2,v("#F0EADC"),{top:v("#8FAE66")}),[[0,7.5,"#F2F2F0"],[1,7.5,"#3A3D42"],[3,7.5,"#7B1F22"],[4,7.5,"#E5E3DD"],[6,7.5,"#5D6B78"],[0,27.5,"#F4F4F2"],[2,27.5,"#DAD7D0"],[3,27.5,"#2F3338"],[7,27.5,"#F0F0EE"],[5,27.5,"#8E9AA3"]].forEach(([a,l,c])=>Ct(e,l,13.65+a*3.3,l<10?180:0,c));for(let a=0;a<10;a++)js(e,51+a*9.7,69.5,0,a);let r=["#6F9A3E","#8DB34A","#A9C75F","#7B4A57","#9DBF55","#5F8C3C","#C3CF6B"];for(let a=0;a<23;a++){let l=45.6+a*2.06;e.obj(l,25),e.box(l,25.5,1.35,41,.36,v("#9C7B58"),{topMat:"gnd",top:v(r[(Math.floor(a/3)*2+(a%3===1?1:0))%7])})}bl(e,113.3,26),wf(e,150.5,70),Ct(e,139.4,66,178,"#6D8B57",!0),Ct(e,139.4,75,182,"#F2F2EE",!0);for(let[a,l]of[[133.5,58.5],[133.5,63.3]])e.obj(a,l),e.cyl(a,l,1.9,1.9,0,4.4,v("#D7DBDD"),{n:20}),e.cyl(a,l,1.9,.2,4.4,5.1,v("#C5CACD"),{n:20});Yn(e,146,25,9.5,14,4),e.box(146,41.5,3,2.4,2,v(be),{top:v(xn)});let o=Sl(4.2);for(let a=164;a<206;a+=6)for(let l=-52;l<24;l+=6)ge(o,a,l)&&dn([a,l],[[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]])>3.6&&e.tree("fruit",a+t.r(-.3,.3),l+t.r(-.3,.3),t.r(.95,1.15));for(let[a,l,c,h]of[["broad",34.5,60,.95],["round",36,84,1.3],["broad",8,84,1],["round",17.5,14,1.15],["round",17.5,20.5,1.15],["round",17.5,27,1.15],["round",17.5,33.5,1.15],["round",17.5,39.5,1.15],["tall",160,82,.95],["round",158,10,1.3],["flower",5,57.5,1.1],["flower",30,56.5,1.1]])e.tree(a,l,c,h);for(let a of ne([[ue(3)+2.4,3],[ue(44)+2.4,44]],1.9))e.tree("bush",a[0],a[1],.85);for(let a of ne([[ue(58)+2.4,58],[ue(86)+2.4,86]],1.9))e.tree("bush",a[0],a[1],.85);for(let a=0;a<9;a++)Oe(e,8+a*17,46.4)})}function wh(i){let t=ee(63);i.in(Ki,e=>{let n=v("#E6DDC9"),s=Je([[ue(52),52],[8,53],[22,60],[38,63],[52,58],[60,52]],7);e.obj(80,44),e.patch(bi,.05,v("#97B46D"),{kind:2}),El(e,2.15,.24,v("#EFEADF")),Sh(e,"#5A4B40",[48.5,56]),e.obj(30,56),e.strip(s,4.4,.08,n),e.patch(Fe(60,51,8,36),.082,n),Af(e,76,46),e.obj(62,68),e.box(59.5,69.5,9,7,.24,v("#4A4D51"),{y:2.7});for(let a of[-1,1])for(let l of[-1,1])e.box(59.5+a*4.1,69.5+l*3.1,.2,.2,2.7,v(re));e.patch([[54.5,65.5],[64.5,65.5],[64.5,73.5],[54.5,73.5]],.079,n),Ct(e,57.4,69.4,88,"#F2F2F0"),Ct(e,61.8,69.4,92,"#34404A"),Yn(e,117,38,11,19,12),e.obj(108,33),e.box(107.5,33,9,1.7,.4,v(Ue)),Dn(e,105,14.5,6,6),e.obj(117,36),e.prism(He(118.5,45,3,2.6,5,18),.4,v("#D9CFB8"),{mat:"m",topMat:"gnd",top:v("#8FAE66"),kind:2}),e.tree("broad",118.5,45,.85,null,.3),e.strip(Je([[98,27],[103,19],[112,13],[126,13],[132,26],[131.5,48],[126,61],[112,64],[100,60]],6),1.7,.075,n);let r=Sl(5);for(let a=138;a<206;a+=6.4)for(let l=-52;l<86;l+=6.4)ge(r,a,l)&&Math.hypot(a-183,l+38)>11&&e.tree("fruit",a+t.r(-.25,.25),l+t.r(-.25,.25),t.r(.98,1.18));e.obj(183,-38),e.patch(Fe(183,-38,7,30),.078,n);for(let a=0;a<8;a++)e.box(183+Math.cos(a*.785)*4.4,-38+Math.sin(a*.785)*4.4,1,1,.45,v(re));e.cyl(183,-38,.9,.9,0,.45,v("#6E6961")),e.glow(183,-38,9,.12,.26);let o=a=>ge(Sl(3.4),a[0],a[1])&&dn(a,s)>4.4&&Math.hypot(a[0]-60,a[1]-51)>10.5&&!(a[0]>52&&a[1]>62&&a[1]<76);for(let a of xe(t,[0,2,66,87],46,5.6,o))e.tree(t.pick(["broad","tall","broad","round","flower","tall"]),a[0],a[1],t.r(.9,1.25));for(let a of xe(t,[66,2,134,26],15,6.5,l=>o(l)&&Math.hypot(l[0]-105,l[1]-14.5)>7&&dn(l,[[98,27],[112,13],[126,13],[132,26]])>3&&Math.hypot(l[0]-117,l[1]-30)>17))e.tree(t.pick(["broad","tall","flower"]),a[0],a[1],t.r(.9,1.15));for(let a of xe(t,[70,70,134,87],16,6.5,l=>o(l)&&dn(l,[[87,63],[96,63]])>8))e.tree(t.pick(["broad","tall","round","flower"]),a[0],a[1],t.r(.9,1.15));for(let[a,l,c,h]of[["palm",84.5,25.5,1],["palm",88,24,.95],["palm",97,56,1],["palm",100,54,.92],["flower",69,26,1.2],["flower",84,71,1.2],["bush",68.8,34,1],["bush",68.8,36,1],["bush",68.8,47,1],["bush",68.8,58,1]])e.tree(a,l,c,h);for(let a of ne(s,7,3.2,4))Oe(e,a[0],a[1]);for(let a of ne([[ue(3)+2.6,3],[ue(46)+2.6,46]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of ne([[ue(58)+2.6,58],[ue(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}var Tl={};rr(Tl,{HOUSES:()=>Dh,OUTLINE:()=>fs,PLOT:()=>no,ROAD:()=>eo,context:()=>Rh,now:()=>Ph,renewed:()=>Fh,town:()=>Lh});var fs=[[50.65,150.06],[25.17,163.73],[47.74,200.02],[53.88,197.96],[122.13,167.54],[89.15,0],[5.65,58.68],[0,67.2],[38.7,131.3]],eo=[[-211,99.9],[-152,91],[-93,76.4],[-34.5,58.7],[12.5,36.6],[53.7,14],[83,-5],[112.5,-22.7],[142,-41.8],[168,-64]],no={center:[60,97],R:142,lat:14.0459,lon:99.5138,gate:[30,41],dir:[.85,.53]},er=[[29.6,41.4],[35,51],[41.4,62.9],[52.1,82.9],[62.9,102.9],[70.7,118.6],[79.3,135.7],[85,152.9],[89.3,167.1],[92.6,177.6]],p_=[[-211,63],[-93,36.6],[-22.8,10.2],[24.3,-13.4],[71.4,-38.4],[110,-70]],m_=[[-33,64],[-40.4,92.5],[-55,139.6],[-67,186.6],[-77,239.6],[-82,269]];function Rh(i){Ji(i,{center:no.center,R:no.R,outline:fs,seed:11,fields:[{p:[[97,-8],[128,168],[132,240],[260,240],[260,-60],[120,-60]],c:"#E3DFC8",kind:5.955},{p:[[52,204],[124,173],[130,260],[-30,260],[-28,232],[22,214]],c:"#E3DFC8",kind:5.955},{p:[[-31,66],[-3,68],[36,133],[48,151],[23,165],[46,203],[20,214],[-30,232],[-70,236],[-64,180],[-52,138],[-38,92]],c:"#D9DDC6"}],water:[[[111.6,212],[121.4,211],[118,186],[107,187]]],roads:[{l:eo,w:9,dash:[0],edge:[-4,4]},{l:m_,w:6.4},{l:[[94,-6],[103.5,40],[116,104],[127.4,163],[131,200],[136,250]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[115.5,-10],[186,204],[198,250]],w:1.6,verge:0,c:"#D5CAB4"},{l:[[162,-51],[212,240]],w:1.6,verge:0,c:"#D5CAB4"}],rails:[p_],houses:[[8.6,49.6,33,8.2,2.9,-38,1.3,1],[25,5.6,62,12,4.4,-28.4,1.7],[68.5,-22.5,40,13,4.4,-37,1.7,1],[103,-45,40,13,4.4,-36,1.7],[-28,-10,58,34,7,-28,2.4],[28,-40,46,28,7,-28,2.4,1],[-64.5,124,23,33,6.4,17,2.4],[-60,84,30,9,3.4,-13,1.3,1],[-57,207,14,10,3.4,32,1.4,1],[-38,189,15,9,3.4,32,1.4],[-34,113,12,9,3,24,1.2,1],[-14,109,10,7,3,60,1],[-18,143,9,8,3,20,1.1]],trees:[{in:[[-31,68],[-2,70],[36,133],[46,150],[22,165],[44,203],[18,214],[-30,230],[-66,232],[-60,180],[-50,138],[-38,92]],n:96,gap:7,t:["broad","broad","tall","round"],s:[.95,1.4],off:5},{in:[[-40,60],[10,34],[50,10],[40,0],[-20,28],[-70,48]],n:16,gap:7,t:["broad","round"]},{in:[[125,172],[131,172],[137,240],[130,240]],n:9,gap:6,t:["round","bush"],s:[1,1.6]},{in:[[-110,260],[-80,250],[-70,190],[-58,145],[-90,140],[-120,200]],n:16,gap:8},{in:[[95,-10],[130,-36],[150,-60],[110,-70],[60,-46]],n:14,gap:7,t:["broad","round","bush"]}],poles:[{l:eo,off:6.4,step:30}]})}var Al=["#C9CED1","#BFC5C8","#D3D7D9","#C4CACD"],to=["#7E4037","#884A3E","#743A33","#935548"],wl=["#8A493D","#A3705F","#7B4036","#C0A093","#95594B"],Df=["#6A6E72","#74787C","#606468"],Dh=[[18.2,63.9,32,13.2,-31.5,Al],[30.9,83.8,34,13,-30,Al],[42.1,103,32,13,-30.4,Al],[53.4,121.4,32,10.6,-27.3,Al],[61.6,139.2,29.5,12,-20.3,to],[69.6,155.8,26.5,15.5,-22.6,to],[44.6,170.2,27.5,11.6,-25,to],[66.2,182.2,48,12.2,-20.5,to],[69.6,51.6,49,12,-33,["#F2F2EE","#EDEEEA"],1],[74.5,66.9,44.5,12.6,-30.4,Df],[80.6,81.6,37,12.6,-30,wl],[88.6,103.6,33,14.2,-24.5,wl],[93.6,124.4,27.6,13,-18.3,wl],[99,145,24.6,12.4,-18.9,to],[104.6,165.6,22,11.6,-20.5,wl]],Ch=[[[33,120.6],[62.5,104.4]],[[36,185.6],[82,167.5]],[[73,99.5],[101,85.5]],[[78,119.8],[106,108.6]],[[84,139.6],[109.5,131]],[[92,159.4],[113.5,151.6]],[[23,98],[44,86]]];function Ih(i,t,e){i.obj(60,97),i.patch(fs,.05,v(t),{kind:e})}function Ph(i){let t=ee(21);Ih(i,"#BBAA90",4),i.obj(60,100);for(let e of Ch)i.strip(e,4.4,.065,v("#8F9A62"),{kind:3});i.strip(er,5.4,.085,v("#CBC6BC")),i.patch([[24,46.4],[42,33.6],[48.5,42],[33,53]],.08,v("#CBC6BC"),{kind:0}),i.patch([[60,21.6],[87.6,2.6],[90,12],[66,26]],.08,v("#C6C0B4"),{kind:0}),Dh.forEach(([e,n,s,r,o,a,l],c)=>hi(i,e,n,s,r,o,{roof:a[0],vary:a,vent:l&&"#9BA0A3",wall:c%4===1?"shut":"net",side:"#CFC8BA",eave:2.8,ridge:2.8+r*.23})),Re(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.2,doors:3,wall:"#EFEDE6"}),i.at(41.6,38.8,-35,e=>{e.obj(0,0),e.box(0,0,16,4.6,.16,v("#5C97CC"),{y:3.3});for(let n of[-7.6,-2.5,2.5,7.6])e.box(n,-2,.2,.2,3.3,v("#E9E6DE"))}),Re(i,61.6,36.4,16.5,16.5,-33,{roof:"#6A6E72",vary:Df,eave:4.2,ridge:6.4,doors:2,wall:"#D9D4C9"}),Re(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F1EFE8",edge:"#DDE0DF"});for(let[e,n,s,r]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["round",84.6,8,1.3],["broad",52,155,1],["round",48.4,153,1.2],["tall",33,164,.9],["broad",38,160.4,.9],["round",22,79.5,1.3],["bush",26,77.6,1.5],["round",33,97,1.2],["bush",90,176.5,1.6],["round",86.4,181,1.3],["bush",100.5,175,1.5]])i.tree(e,n,s,r);for(let e of Ch)we(i,e,2.5,["bush","bush","round","palm","round"],t,[.75,1.15]);we(i,[[93.4,14],[104,68],[119,145],[120.4,163]],3.1,["bush","round","bush","palm"],t,[.7,1.15]),we(i,[[56,194.6],[84,182.6],[118,167.6]],3.4,["bush","round","broad"],t,[.7,1]),ze(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7]],1.7,.16,"#C9C3B7"),ze(i,[[50.4,150],[38.6,131.4],[.5,67.3]],1.7,.16,"#C9C3B7"),Ct(i,68.2,121.6,152,"#F5F5F3"),Ct(i,81.6,142,72,"#F2F2EE",!0),Ct(i,35.6,45.4,58,"#E5E3DD"),Ct(i,72,17.6,-34,"#F2F2EE",!0),Jn(i,57.4,88.4),Jn(i,66.5,108),Jn(i,82,129.5);for(let[e,n]of[[46,75],[66,107.6],[82,145]])i.obj(e,n),i.box(e,n,.2,.2,7.5,v("#A9A59D"))}function Fh(i){let t=ee(22),e=["#DCE1E2","#D5DBDD","#E3E7E7"];Ih(i,"#9CB375",2),i.obj(60,100),i.strip(er,6.2,.085,v("#DAD5CA")),i.patch([[24,46.4],[44,32.4],[50,41],[33,54]],.08,v("#DAD5CA"),{kind:0}),i.patch([[62,20.6],[88,2.4],[90.5,13],[68,27]],.08,v("#DAD5CA"),{kind:0}),Dh.forEach(([n,s,r,o,a],l)=>hi(i,n,s,r,o,a,{roof:e[0],vary:e,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:2.9+o*.22,fans:1,solar:l%3===2?0:-1})),Re(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.4,doors:3,wall:"#F7F5EF",door:"#2C3B44"}),i.at(41.6,38.8,-35,n=>{n.obj(0,0),n.box(0,0,16,4.6,.2,v(re),{y:3.4});for(let s of[-7.6,-2.5,2.5,7.6])n.box(s,-2,.22,.22,3.4,v("#F7F5EF"));n.glow(0,-2,9)}),Re(i,61.6,36.4,16.5,16.5,-33,{roof:e[0],vary:e,eave:4.4,ridge:6.6,doors:2,wall:"#F7F5EF",door:"#6D8B57"}),Re(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F7F5EF",door:"#6D8B57",solar:1});for(let[n,s]of[[36.4,69.4],[47.5,89.4],[58,108.6],[67,90.6],[76,111.6],[84,131.6]])Jn(i,n,s,"#EEF0F0");for(let[n,s]of[[80,13.5],[84,11]])Jn(i,n,s,"#EEF0F0");for(let n of Ch)we(i,n,4.4,["round","broad","round"],t,[.85,1.05]);we(i,[[93.6,14],[104,68],[119,145],[120,162]],5,["tall","round","broad"],t,[.8,1]),we(i,[[56,194.6],[84,182.6],[118,167.6]],5,["tall","broad"],t,[.8,1]);for(let[n,s,r,o]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["broad",52,155,1],["tall",33,164,.95],["broad",38,160.4,.95],["flower",27.4,51,1.3],["flower",30.6,56.4,1.2],["flower",23,53,1.2],["round",90,176,1.3]])i.tree(n,s,r,o);ze(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7],[50.4,150],[38.6,131.4],[.5,67.3],[6,58.8],[26,44.6]],1.9,.2,"#F1ECE1"),ze(i,[[34.6,38.6],[60,20.8]],1.2,.2,"#F1ECE1"),Ct(i,46.4,72.4,62,"#6D8B57",!0),Ct(i,72.5,17.6,-34,"#F2F2EE",!0),Ct(i,81.6,142,72,"#F2F2EE",!0);for(let[n,s]of[[30.5,46.6],[33,45],[35.6,43.2]])Ct(i,n,s,56,"#E5E3DD");for(let[n,s]of ne(er,21,3.8,14))Oe(i,n,s)}function Lh(i){let t=ee(23);Ih(i,"#97B46D",2);let e=v("#DDD6C9");i.obj(60,97),i.strip(er,7,.085,e),i.patch([[5.8,59],[89,.6],[92.6,18],[15.5,74]],.075,v("#D8D0C1"),{kind:0}),_h(i,23.4,60,4,-35,{d:11,seed:1}),_h(i,67.6,31.4,8,-35,{d:12,seed:0});let n=(l,c,h,f)=>Ct(i,l,c,h,f);for(let l=0;l<15;l++){let c=l/14,h=40+44*c,f=31.6-30.6*c;t()<.62&&n(h+1.8,f+2.6,55,t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78"]))}Re(i,80,55.6,26,15,-34,{axis:"u",roof:"#3E4247",wall:"#EFE8DB",eave:5.4,ridge:8.8,doors:4,door:"#2C3B44",over:1.6}),i.glow(74,47,13);let s=[["#3E4247"],["#5A4B40"],["#3E4247",re],["#6B5648"]],r=[],o=(l,c,h,f)=>{let[d,g]=s[f%4];r.push([l,c]),Rf(i,l,c,h,{roof:d,upper:g,car:t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22"])})};[[39.5,82,0],[27.6,88.6,1],[50,101.6,2],[37.5,108.4,3],[59,120.4,0],[47.6,126.6,1],[69.6,139.6,2],[57.6,144.2,3]].forEach(([l,c,h])=>o(l,c,60,h)),[[78,156.5,1],[66.4,160.6,0],[54.6,164.6,2],[42.6,168.6,3]].forEach(([l,c,h])=>o(l,c,160,h)),[[62,184.4,0],[74.4,180,1],[50.4,188.6,2]].forEach(([l,c,h])=>o(l,c,-20,h)),[[79.4,92,1],[87.4,110.6,0],[95.4,129.4,3],[101.6,148.4,2],[106.6,164.4,1]].forEach(([l,c,h])=>o(l,c,-114,h)),[[93.6,86.6,2],[100.6,105.6,1]].forEach(([l,c,h])=>o(l,c,66,h)),i.strip([[33,95.6],[18,77.6]],4.6,.08,e),i.strip([[86.4,158],[60,173.6],[38,180]],5.4,.08,e),Yn(i,66,82.6,6.4,4.4,6),Dn(i,60.6,73.4,4.6,4.6),i.strip(Je([[56,87],[62,76.6],[70,75.6],[75.6,81],[72,89.4],[64,91]],5),1.6,.075,v("#E9E1D2"));let a=l=>ge(en(fs,3),l[0],l[1])&&dn(l,er)>5&&r.every(c=>Math.hypot(c[0]-l[0],c[1]-l[1])>7.6)&&!(l[1]<74-l[0]*.62+8)&&Math.hypot(l[0]-80,l[1]-55.6)>17&&Math.hypot(l[0]-66,l[1]-82.6)>8.5;for(let l of xe(t,[0,0,122,200],92,4.4,a))i.tree(t.pick(["broad","round","tall","flower","round"]),l[0],l[1],t.r(.65,1));for(let[l,c]of ne([[36,36.6],[87,1.6]],6.4,1.4,3))i.tree("round",l,c,1.05);for(let[l,c]of ne(er,15,4.2,20))Oe(i,l,c);we(i,en(fs,1.5).slice(0,6),2.4,["bush"],t,[.8,1])}var Pl={};rr(Pl,{OUTLINE:()=>ro,PLOT:()=>so,ROAD:()=>io,complete:()=>zh,context:()=>Nh,now:()=>Bh,renewed:()=>Oh});var ro=[[256.01,208.21],[233.34,0],[0,15.24],[35.39,220.46]],io=[[29,347],[35,293],[33,240],[27.6,205],[12,110],[-4.6,15],[-17,-53],[-32,-108]],g_=[[-6,21],[-60,33.7],[-143.7,53],[-243.7,126]],so={center:[124,110],R:208,lat:14.0503,lon:99.5598,gate:[20,113.6],dir:[.12,.99]},Si=82.7,Dl=[[17,113.8],[60,112],[150,107.8],[252,103.4]],nn=[[97.2,158.6],[126,158],[155.2,156.6],[184.5,155.5],[212.9,154.4],[241.4,153.7]],pe=[[53.5,60.6],[82.4,59],[110.7,58],[139.1,56.5],[168.9,55.5],[197.9,54.3]],Il=(i,t,e,n)=>{let s=Math.cos(Si*Math.PI/180),r=Math.sin(Si*Math.PI/180),o=(a,l)=>[i+s*a-r*l,t+r*a+s*l];return[o(-n,-e),o(n,-e),o(n,e),o(-n,e)]},Rl=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2];function Nh(i){Ji(i,{center:so.center,R:so.R,outline:ro,seed:31,fields:[{p:[[-150,40],[-8,26],[10,110],[26,206],[30,250],[-60,262],[-150,220]],c:"#D6DBC3"},{p:[[-6,10],[-18,-50],[-34,-110],[-160,-110],[-160,40],[-60,28]],c:"#E2DEC9"},{p:[[2,8],[180,-4],[176,-110],[-20,-110],[-10,-50]],c:"#E3DFC8",kind:5.52},{p:[[240,-2],[262,210],[352,200],[352,-40],[250,-60]],c:"#DADDC6"},{p:[[40,228],[252,217],[262,262],[36,262]],c:"#DFE0CB"},{p:[[262,214],[352,208],[352,330],[250,330]],c:"#E3DFC9"}],roads:[{l:io,w:6.6,dash:[0]},{l:g_,w:5.6},{l:[[256,103],[282,102],[276,60],[282,10]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[34,252],[110,249],[170,246]],w:3,verge:0,c:"#DCD0BB"}],houses:[[86.6,268,9,15,3.2,-4,1.6],[104,272,9,7,3,0,1.2,1],[148,265,12,17,3.4,4,1.8,1],[131,318,10,16,3.4,-20,1.6],[150,312,12,11,3.2,-10,1.6,1],[-116,166,24,13,4.4,-62,2,1],[-128,140,26,12,4.4,-62,2],[-104,188,24,11,4,-62,1.8],[-122,116,14,11,3.6,-30,1.6]],trees:[{in:[[-140,46],[-12,32],[6,110],[22,204],[26,246],[-60,256],[-140,220]],n:330,gap:5.6,t:["broad","tall","round"],s:[.7,1.15],lod:"cxl",off:7},{in:[[238,-4],[260,208],[346,196],[346,-40],[250,-60],[186,-46],[190,-4]],n:110,gap:7.5,t:["broad","broad","round","tall"],s:[.9,1.5],lod:"cxl"},{in:[[8,9],[180,-3],[180,-14],[6,-4]],n:20,gap:7,t:["round","bush","broad"],s:[.8,1.2],lod:"cxl",off:3},{in:[[40,226],[250,215],[262,330],[36,330]],n:60,gap:9,t:["broad","round","bush"],s:[.8,1.3],lod:"cxl",not:[[[40,226],[180,219],[180,244],[40,250]]]},{in:[[-160,30],[-14,6],[-40,-110],[-160,-110]],n:26,gap:14,t:["broad","round"],s:[.9,1.4],lod:"cxl"},{in:[[-10,-10],[180,-20],[170,-108],[-24,-108]],n:10,gap:18,t:["round","bush"],s:[.8,1.2],lod:"cxl"}],poles:[{l:io,off:-5.2,step:34}]})}var Cl=["#5F5A57","#69635F","#57524F","#716B66"],x_=["#43454C","#3B3D44","#4C4E55"],If=["#DCE1E2","#D5DBDD","#E3E7E7"],Pf=(i,t,e)=>{i.obj(124,110),i.patch(ro,.05,v(t),{kind:e})};function Ff(i,t){i.obj(124,110),i.strip(Dl,8,.085,v(t)),i.strip([[33,14.6],[120,9],[214,3.2]],3.6,.08,v(t)),i.strip([[42,211.5],[140,206],[250,199.6]],3.6,.08,v(t)),i.strip([[36.8,14],[48.5,107.5]],5.4,.08,v(t)),i.strip([[81.6,113],[93.6,207]],4.2,.08,v(t));for(let e of[...nn,...pe]){let n=Il(e[0],e[1],.1,46);i.strip([[n[0][0]-8.7,n[0][1]+1.1],[n[1][0]-8.7,n[1][1]+1.1]],2.6,.078,v(t))}}function __(i){i.at(66.4,111.6,-2.6,t=>{t.obj(0,0);for(let e of[-1,1])t.box(0,e*3,5,.35,5.2,v("#F4F5F5"));t.gable(0,0,5.4,6.6,5.2,6.8,{axis:"u",walls:!1,roof:v("#EDF1F4"),over:.6,edge:v("#7FB2DF")});for(let e of[-1,1])t.face("m",[[e*2.72,-3.2,5.2],[e*2.72,3.2,5.2],[e*2.72,0,6.7]],v("#7FB2DF"),[0,0,5])})}function Uh(i,t){Re(i,49.4,197.6,21,16.4,Si,{roof:t?"#E3E7E7":"#DCE4EC",wall:"#F1EFE8",eave:4.4,ridge:6.6,doors:3}),Re(i,20.6,43.8,41,19,77,{roof:t?"#D5DEE8":"#C3D1E6",wall:"#E9ECEF",eave:5.6,ridge:8.2,doors:4,solar:t?1:0}),i.at(64,126.6,-4,e=>{e.obj(0,0),e.hip(0,0,9,7,3.3,5.2,{roof:v("#4F7FB5"),over:1}),e.box(0,0,8.6,6.6,3.1,v("#F6F4EE"),{y:.2}),e.box(0,-3.34,5,.1,1.5,v("#2C3B44"),{y:1.1,mat:"g"}),e.glow(0,-5,7)}),__(i);for(let[e,n]of[[19.6,118.6],[18,108.6]])i.obj(e,n),i.box(e,n,1,1,2.6,v("#D9D3C7"))}function Bh(i){let t=ee(41);Pf(i,"#CBB592",4),Ff(i,"#C9C4B9"),Uh(i),i.obj(64,128),i.patch([[52,118.6],[79,117.4],[82,131],[72,139],[60,137]],.07,v("#7FA05A"),{kind:2}),nn.forEach((s,r)=>hi(i,s[0],s[1],91,13,Si,{roof:Cl[0],vary:Cl,sheet:6,net:"#5C5A52",eave:2.7,ridge:5.2,gable:"#9A948A"})),pe.forEach((s,r)=>hi(i,s[0],s[1],90,12.6,Si,{roof:Cl[0],vary:[1,3,4].includes(r)?x_:Cl,sheet:6,net:"#5C5A52",wall:[1,3,4].includes(r)?"shut":"net",side:"#4C4E55",eave:2.7,ridge:5.2,gable:"#9A948A"}));let e=(s,r,o,a,l=5,c=[.75,1.1])=>{let[h,f]=Rl(s,r),d=Il(h+1.6,f,l,42);i.obj(h,f),i.patch(d,.066,v("#8E9B5E"),{kind:3});for(let g of xe(t,[h-16,f-46,h+16,f+46],o,2.2,p=>ge(d,p[0],p[1])))i.tree("lo-"+t.pick(a),g[0],g[1],t.r(...c))},n=["palm","palm","bush","round"];e(pe[0],pe[1],62,n,4.4),e(pe[1],pe[2],74,n,5),e(pe[2],pe[3],74,n,5),e(pe[4],pe[5],58,n,4),e([197.9,54.3],[224,52.6],40,n,2.6),e(nn[4],nn[5],34,["bush","round"],3.6);for(let[s,r,o,a]of[["broad",45,177.6,1.95],["broad",77.6,185,1.75],["round",78.6,199,1.3],["round",83.6,158,1.5],["round",81.6,147,1.3],["broad",34,160,1],["round",32,146,1.4],["round",30.6,132,1.5],["broad",33.6,153,.9],["round",138,193,1.6],["round",137.4,171,1.1],["round",136,157,1.2],["round",135,147,1.1],["round",134.6,134,1.4],["round",134,123.6,1.3],["round",114.6,195.6,1.2],["broad",172,193,1],["round",167,156,1.4],["broad",163,133,.9],["round",162.6,125,1.4],["broad",201,183,1.05],["round",156,88,1.3],["round",157.6,96,1.2],["round",153,42,1.4],["round",38,60,1.2],["broad",226,191,.8],["palm",27,119.6,1],["palm",31,119,1.05],["palm",35,118.6,.98],["palm",27,106.6,1.02],["palm",31,106.2,.96],["palm",43,120,1],["broad",12,11.6,1.1]])i.tree(s,r,o,a);i.at(133.4,114.6,-3,s=>{s.obj(0,0),s.box(0,0,8,5,.14,v("#4C6FC0"),{y:2.6});for(let r of[-1,1])for(let o of[-1,1])s.box(r*3.7,o*2.2,.12,.12,2.6,v("#D9D4CA"))}),ze(i,[[33.6,219],[18.6,117.4]],1.8,.2,"#CFC8BC"),ze(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.6,.16,"#CFC8BC"),Ct(i,40,111,-3,"#F5F5F3"),Ct(i,52,199,80,"#F2F2EE",!0),Ct(i,31,78,78,"#F2F2EE",!0),Qs(i,88,109.6,1.2,3);for(let[s,r]of ne(Dl,34,5,30))i.obj(s,r),i.box(s,r,.2,.2,7.5,v("#A9A59D"))}function Lf(i,t,e){Pf(i,"#9DB573",2),Ff(i,"#DAD5CA"),[...nn,...pe].forEach((n,s)=>{hi(i,n[0],n[1],91,12.8,Si,{roof:If[0],vary:If,sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:5.5,fans:1,solar:e(s)});let r=s<6?-1:1,[o,a]=n;Jn(i,o+r*6-7.4,a+r*47.6,"#EEF0F0")})}function Oh(i){let t=ee(42);Lf(i,t,e=>e%2?0:-1),Uh(i,1);for(let[e,n]of[[pe[0],pe[1]],[pe[1],pe[2]],[pe[2],pe[3]],[pe[3],pe[4]],[pe[4],pe[5]],[nn[0],nn[1]],[nn[1],nn[2]],[nn[2],nn[3]],[nn[3],nn[4]],[nn[4],nn[5]]]){let s=Il(...Rl(e,n),.1,40);we(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad","lo-round"],t,[.85,1.05])}v_(i,t),i.obj(224,52),we(i,[[212,8],[222,94]],6,["lo-broad","lo-round"],t,[.9,1.1]),we(i,[[222,8],[231,92]],6,["lo-broad","lo-tall"],t,[.9,1.1])}function v_(i,t){i.obj(58,150),Yn(i,58,158,11,13,7);for(let[e,n,s,r]of[["broad",45,178,1.5],["broad",77.6,186,1.4],["flower",45,143,1.4],["flower",71,145,1.4],["round",74,168,1.4],["broad",38,160,1],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",34,88,1.1],["flower",41,96,1.3],["broad",12.6,12.6,1]])i.tree(e,n,s,r);ze(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),ze(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),we(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),we(i,[[18.6,102],[14,74]],3.4,["bush","round"],t,[.9,1.1]),Ct(i,45,111.2,-3,"#F2F2EE",!0),Ct(i,100,109.4,177,"#6D8B57",!0),Ct(i,180,106,-3,"#F2F2EE",!0);for(let e=0;e<4;e++)Ct(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of ne(Dl,26,5.2,18))Oe(i,e,n)}function zh(i){let t=ee(43);Lf(i,t,e=>e<6?2:-1),Uh(i,1),i.at(59,160,Si,e=>{Re(e,0,0,40,18,0,{roof:"#3E4247",wall:"#F4F1E9",eave:7,ridge:9.6,doors:4,door:"#6D8B57"}),e.obj(26,0);for(let[n,s]of[[25,-5],[25,1.6],[31.6,-5],[31.6,1.6]])e.cyl(n,s,3,3,0,12.6,v("#E6E9EA"),{n:24}),e.cyl(n,s,3,.3,12.6,14.4,v("#D2D7D9"),{n:24});e.box(28.3,-1.6,1.4,1.4,17,v("#C9CED1")),e.bar([28.3,-1.6,16.6],[12,0,9.6],.8,v("#C9CED1"))}),i.at(33,86,80,e=>{e.obj(0,0),e.patch([[-14,-8],[14,-8],[14,8],[-14,8]],.08,v("#DAD5CA"),{kind:0}),Qs(e,-8,0,4.6,4.6,"#7E9B77"),Qs(e,3,0,4.6,4.6,"#7E9B77")}),hi(i,224.6,52.4,88,12.8,Si,{roof:"#A9C08B",vary:["#A9C08B","#B3C897","#A1B983"],sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",eave:2.9,ridge:5.5,fans:1,solar:-1}),Jn(i,222.6,99.4,"#EEF0F0");for(let e=0;e<5;e++){let[n,s]=Rl(nn[e],nn[e+1]);i.at(n+1.4,s,Si,r=>{for(let o=0;o<9;o++){let a=-38+o*9.4;r.obj(a,0),r.face("m",[[a,-3.4,.7],[a+6.4,-3.4,.7],[a+6.4,3.4,2.1],[a,3.4,2.1]],v("#2B4473"),[a+3,0,-9]),r.face("m",[[a,-3.4,.66],[a+6.4,-3.4,.66],[a+6.4,3.4,2.06],[a,3.4,2.06]],v("#B9BEC2"),[a+3,0,99]);for(let l of[.9,5.5])r.box(a+l,1.6,.14,.14,1.7,v("#9A9FA2"));for(let l of[2.13,4.26])r.face("m",[[a+l-.05,-3.4,.74],[a+l+.05,-3.4,.74],[a+l+.05,3.4,2.14],[a+l-.05,3.4,2.14]],v("#8FA3C6"),[a+3,0,-9])}})}for(let[e,n]of[[pe[0],pe[1]],[pe[1],pe[2]],[pe[2],pe[3]],[pe[3],pe[4]],[pe[4],pe[5]]]){let s=Il(...Rl(e,n),.1,40);we(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad"],t,[.85,1.05])}for(let[e,n,s,r]of[["broad",77.6,190,1.2],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",12.6,12.6,1],["flower",78,128,1.4],["round",34,206,1.3]])i.tree(e,n,s,r);ze(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),ze(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),we(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),Ct(i,45,111.2,-3,"#F2F2EE",!0),Ct(i,100,109.4,177,"#6D8B57",!0),Ct(i,180,106,-3,"#F2F2EE",!0),Ct(i,44,150,80,"#F2F2EE",!0);for(let e=0;e<4;e++)Ct(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of ne(Dl,26,5.2,18))Oe(i,e,n)}var Nl={};rr(Nl,{OUTLINE:()=>Ei,PLOT:()=>ao,ROAD:()=>oo,context:()=>Hh,lodge:()=>Jh,mixed:()=>$h,now:()=>Wh,retreat:()=>Kh});var Ei=[[104.18,213.48],[97.17,151.23],[50.4,-11],[-3.2,-6.4],[39.64,221.21]],oo=[[37.4,-98],[40,-64],[45.4,-42],[53.4,-20],[55.6,-11],[58.8,0],[72.6,50],[86.2,100],[100.4,151],[107.6,213.5],[113,262],[117.5,330]],ao={center:[52,105],R:156,lat:14.0485,lon:99.5883,gate:[70.4,60.4],dir:[.186,.98]},Gh=[[31.4,85.4],[33.4,121.8],[58.3,117.4],[54,98],[50.6,84.2]],y_=[43,45.5],Fl=[[1.6,-3.6],[5,14],[9.8,38],[14.8,62],[19.6,86],[25,112],[31,141]],Vh=[[14.7,14.3,82],[16.6,25.1,80.4],[20.3,37.4,67],[23.7,48.4,65],[28.1,58.1,68.4]];function Hh(i){Ji(i,{center:ao.center,R:ao.R,outline:Ei,seed:41,fields:[{p:[[27,232],[106,226],[112,276],[30,284]],c:"#CFDABB",kind:2},{p:[[-150,240],[24,230],[26,290],[-150,300]],c:"#E3DFC9"},{p:[[-60,16],[-5,13],[6,82],[-46,86]],c:"#DADDC6",kind:5.944},{p:[[-60,14],[-6,11],[-10,-9],[-60,-5]],c:"#D6DBC1"},{p:[[-160,-10],[-64,-6],[-62,160],[-60,226],[-160,236]],c:"#E3DFC8"},{p:[[63,-8],[70,18],[220,12],[220,-80],[44,-80],[46,-44]],c:"#E3DDC8"},{p:[[77,40],[89,82],[150,78],[150,36]],c:"#D8DDC3"},{p:[[108,160],[118,262],[220,250],[220,150],[106,146]],c:"#D9DDC5"}],water:[[[-6.6,176],[-7.6,205],[21.6,202],[18.2,172]]],roads:[{l:oo,w:5.8},{l:[[-130,-7],[-30,-11.6],[20,-15],[49,-17.4]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[104,220.5],[72,224.5],[36,228.6],[-20,235],[-60,239],[-160,247]],w:4,verge:0,c:"#DCD0BB"},{l:[[-9.4,-8],[-7.4,2],[-2,30],[4.4,62],[9.6,90],[14,112]],w:2.6,verge:0,c:"#DFD5C4"},{l:[[75,37.4],[110,34],[220,26]],w:4.4,verge:0,c:"#DFD5C4"},{l:[[103,149],[122,146],[140,141]],w:3.2,verge:0,c:"#DCD0BB"}],houses:[[3,-21,58,5.6,3.2,-4,.9],[-36,-42,17,28,4.6,6,0],[18,-38,26,9,4,-4,1.4,1],[-14,-52,22,16,4.2,4,0,1],[-37,110,16,15,3.8,6,2,1],[-31,133,8,13,3.4,8,1.4],[1,171.6,8,5.6,2.8,-6,1,1],[-5,160,6.4,15,3,-24,1.4],[6,142,5.6,8,2.8,4,1,1],[101,100.6,16,9,3.2,-9,1.8,1],[113.5,122,10,9,3.4,-9,1.8],[138,125,17,19,4.2,-6,2.2],[121,87,15,10,3.6,-4,1.8,1],[172,160,8,20,3.6,-8,1.6]],trees:[{in:[[-36,88],[6,84],[17,122],[28,160],[38,224],[-24,230],[-40,160]],n:130,gap:5.8,t:["broad","broad","round","tall","palm"],s:[.85,1.3],off:4.6},{in:[[-14,-6],[-4,-6],[16,90],[6,90]],n:20,gap:4.6,t:["round","broad"],s:[.8,1.05],off:2.6},{in:[[-60,18],[-8,14],[4,82],[-44,84]],n:26,gap:7.5,t:["round","bush"],s:[.7,1]},{in:[[90,84],[104,148],[150,144],[150,80]],n:40,gap:6,t:["broad","round","palm"],s:[.8,1.15]},{in:[[108,152],[116,212],[180,202],[180,150]],n:66,gap:6,t:["broad","tall","round"],s:[.85,1.3]},{in:[[80,42],[90,80],[150,76],[150,38]],n:34,gap:6.4,t:["round"],s:[.75,1]},{in:[[66,4],[74,32],[120,28],[118,2]],n:14,gap:7,t:["broad","round","bush"],s:[.8,1.15]},{in:[[118,214],[122,262],[200,250],[200,208]],n:40,gap:7,t:["round"],s:[.8,1]},{in:[[32,-24],[50,-26],[42,-60],[30,-60]],n:9,gap:6},{in:[[-160,96],[-64,96],[-64,226],[-160,226]],n:14,gap:14},{in:[[-50,230],[100,220],[104,232],[-46,244]],n:14,gap:8,t:["bush","round"]}],poles:[{l:oo,off:4.4,step:27}]})}var ps=["#6B4440","#643E3A","#734B46","#5E3A37"],Nf={wall:"#EFE3BE",end:"#BFE0E4",roof:ps[0],vary:ps,slab:"#BDB6AA",post:"#9FB9BE",door:"#8A3F2A"},Uf={wall:be,end:be,roof:xn,slab:Ue,post:re,door:Ae};function Bf(i,t,e,n,s){i.at(t,e,n,r=>{let o=v(s.roof),a=s.vary&&s.vary.map(c=>v(c));r.obj(0,0),r.box(0,0,10.3,12.6,.32,v(s.slab));for(let c of[-1,1])r.gable(c*2.6,2.2,5.05,8,3,5.2,{axis:"v",y:.3,wall:v(s.wall),end:v(s.end),roof:o,vary:a,sheet:2.7,over:.2,overEnd:.6,th:.1,edge:o,soffit:v("#B9A894")}),r.box(c*2.6,-1.84,5,.08,2.35,v(s.wall),{y:.32}),r.box(c*1.35,-1.9,1.1,.1,2,v(s.door),{y:.34,mat:s.door===Ae?"g":"m"}),r.box(c*3.5,-1.9,1.5,.1,1.1,v(Ae),{y:1.15,mat:"g"}),r.box(c*5.14,2.4,.1,1.5,1.1,v(Ae),{y:1.2,mat:"g"}),s.slab===Ue&&(r.box(c*3.4,-4.4,1.5,.7,.45,v("#FBFAF6"),{y:.32}),r.box(c*1.5,-4.2,.7,.7,.4,v(re),{y:.32}));let l=[[-5.25,-1.5,2.86],[5.25,-1.5,2.86],[5.25,-6.45,2.2],[-5.25,-6.45,2.2]];r.face("r",l,o,[0,-4,-30],[[0,0],[11.7,0],[11.7,5],[0,5]]),r.face("m",l.map(c=>[c[0],c[1],c[2]-.12]),v("#B9A894"),[0,-4,40]),r.face("m",[l[2],l[3],[l[3][0],l[3][1],2.05],[l[2][0],l[2][1],2.05]],o,[0,0,2]);for(let c of[-5,-1.7,1.7,5])r.box(c,-6.2,.16,.16,2.2,v(s.post));r.glow(0,-6,8,.12,.5)})}function Of(i,t){i.at(41.3,70.8,46,e=>{let n=v(t.roof),s=v(t.wall),r=v(Ae);e.obj(0,0),e.box(0,-.4,15.6,15.6,.3,v(t.slab)),e.box(0,.4,13,12.6,3,s,{y:.3}),e.hip(0,.4,13,12.6,3.3,5.9,{roof:n,over:1.5,edge:n,soffit:v("#B9A894")}),e.box(.4,-.6,7.6,11.6,3.1,s,{y:3.5}),e.gable(.4,-.6,7.6,11.6,6.5,8.7,{axis:"v",y:6.4,wall:s,roof:v(t.top||t.roof),over:.9,overEnd:1.4,edge:v(t.top||t.roof),soffit:v("#B9A894")}),e.box(.4,-7.4,7,2.2,.2,v(t.door===Ae?Ue:"#8A5A44"),{y:3.35}),e.box(.4,-8.4,7,.1,.95,v(t.post),{y:3.5,mat:t.door===Ae?"g":"m"});for(let o of[-1,1])e.box(.4+o*3.35,-8.3,.24,.24,6.2,s);e.box(.4,-6.46,3,.1,2.2,r,{y:3.6,mat:"g"});for(let[o,a]of[[-3.8,2.2],[.4,2.4],[4.4,2.2]])e.box(o,-5.96,a,.1,1.9,o===.4?v(t.door):r,{y:o===.4?.4:1,mat:o===.4&&t.door!==Ae?"m":"g"});for(let o of[-1,1])e.box(.4+o*3.84,-1,.1,2.2,1.3,r,{y:4.6,mat:"g"}),e.box(o*6.54,.6,.1,2.6,1.3,r,{y:1.3,mat:"g"});e.glow(0,-9,10,.12,.55)})}function zf(i,t){let[e,n]=y_;i.obj(e,n),i.prism(Fe(e,n,12.5,48),.16,v(t?"#F1ECE1":"#D9D4C9")),i.patch(Fe(e,n,12.1,48),.18,v(t?"#DDD5C6":"#ABA69C"),{kind:0}),i.prism(Fe(e,n,9.3,44),.42,v(t?"#F1ECE1":"#D6D0C4")),i.patch(Fe(e,n,8.7,44),.44,v(t?"#8FB167":"#7C9450"),{kind:t?2:3}),i.patch(t?Fe(e,n,6.4,36):He(42.4,47.2,5,3.4,4),.46,v(t?"#3E716C":"#6C7657"),{mat:"w"})}function kh(i,t,e,n="#CDBFA6",s="#56705A"){i.obj(44,103),i.prism(en(Gh,-1.1),.16,v(n),{topMat:"gnd"}),i.patch(Gh,.19,v(s),{mat:"w"});let r=en(Gh,.9),o=["#7FA35A","#8DB063","#719550","#9ABB70"];for(let a of xe(t,[31,83,59,122],Math.round(520*e),1.05,l=>ge(r,l[0],l[1])))i.patch(Fe(a[0],a[1],t.r(.42,.78),7),.225,v(t.pick(o)),{mat:"m"})}var Ll=[[20.5,90],[27.4,116],[33.5,142],[38,166],[44,196],[48.4,216],[41,218],[35.6,192],[30,162],[24,130],[16.5,90]];function Gf(i,t,e=46){for(let n of xe(t,[15,88,50,220],e,3.6,s=>ge(Ll,s[0],s[1])))i.tree(t.pick(["broad","broad","round","broad","tall"]),n[0],n[1],t.r(.75,1.1));for(let[n,s,r,o]of[["broad",54.6,92.6,1.15],["broad",57,97.6,1],["broad",53,77.4,1],["broad",58,74.4,1.3],["broad",57.4,81.6,1.15],["broad",71,73.4,1.1],["round",65,78,1.2],["broad",24.6,92,1.15],["broad",28.4,86.4,1],["palm",46.4,84.6,1.15],["palm",33.4,64.4,.8],["palm",31.2,63.2,.7],["broad",10.6,38.4,1.05],["broad",24.4,3.4,.95],["round",15.6,-6,1.2],["round",61.6,29.4,1.2],["broad",57.4,42.4,.8],["round",53,36,1.3],["round",47.6,58.6,1.2],["round",53.6,57,1.1],["round",17,62,1.1],["round",18.4,71,1.2],["round",20.4,76,1.3]])i.tree(n,s,r,o);for(let[n,s]of ne([[36,124.6],[60,120.4]],4.6,0,1))i.tree("round",n,s,t.r(1,1.3))}function Wh(i){let t=ee(51);i.obj(50,100),i.patch(Ei,.05,v("#C9AE8E"),{kind:4}),i.patch([[39.4,127],[60,122.6],[62,100],[71,78],[77,82],[96.4,151.2],[103.2,212.2],[48.6,218.6],[44,180]],.06,v("#D8B692"),{kind:4}),i.patch([[5.6,-3.4],[48.6,-8],[54,5],[29,4],[24,9],[8,8]],.06,v("#D3C2A4"),{kind:4}),i.obj(14,60),i.strip(Fl,6.4,.075,v("#8BA05A"),{kind:3}),i.strip(Fl.map(([e,n])=>[e-.6,n]),1.7,.1,v("#6F8455"),{mat:"w"}),i.strip([[2,-3.6],[20,-6],[37,-8]],2.6,.1,v("#7F8C6C"),{mat:"w"}),i.obj(44,36),i.patch([[20.8,9],[29.6,12.4],[57.2,7],[58.6,13],[60.6,31],[65.4,48],[69.6,61],[68,66.6],[56.4,66],[50,62],[36,60.6],[31,51],[27.4,40.4],[23.8,30],[22,19.4]],.08,v("#B4AFA5"),{kind:0}),i.patch([[31.8,16.2],[34,27.4],[60,22.4],[57.6,12.4]],.1,v("#C3AD9B"),{kind:4}),i.patch([[31.8,16.2],[32.9,21.6],[58.8,17],[57.6,12.4]],.11,v("#B0B0AE"),{kind:4});for(let e of Vh)Bf(i,...e,Nf);Of(i,{...Nf,top:"#8D626B"}),zf(i,!1),i.at(42.4,6,-13.8,e=>{e.obj(0,0),e.box(0,0,26.6,6.4,.14,v("#AFA99E")),e.gable(0,0,26.6,6.4,3,4.1,{axis:"u",walls:!1,roof:v(ps[0]),vary:ps.map(n=>v(n)),sheet:3,over:.35,edge:v(ps[1]),soffit:v("#A9998A")});for(let n=0;n<=6;n++)for(let s of[-1,1])e.box(-13+n*4.33,s*3,.18,.18,3,v("#B9B3A8"));e.box(-8,0,7,2.6,1.1,v("#8C7A66")),e.box(4,.4,5,2.2,.9,v("#7D8B78"))}),i.at(34.4,81.4,-20,e=>{e.obj(0,0),e.gable(0,0,10.4,12,3,3.7,{axis:"v",walls:!1,roof:v("#B9B8B2"),vary:["#B9B8B2","#AEADA7","#C5C4BE"].map(n=>v(n)),over:.3,edge:v("#9E9D97"),soffit:v("#8F8D86")});for(let n of[-1,0,1])for(let s of[-1,0,1])e.box(n*4.9,s*5.6,.18,.18,3,v("#B5AEA2"))}),Re(i,28.4,71.6,4.6,5,-22,{roof:ps[0],wall:"#DCD2BB",eave:2.4,ridge:3.1,doors:1,over:.3}),i.at(23.2,72.8,20,e=>{e.obj(0,0);for(let n of[-1,1])for(let s of[-1,1])e.box(n*1.1,s*1.1,.16,.16,6.6,v("#A9A59D"));e.box(0,0,2.6,2.6,.16,v("#A9A59D"),{y:4.2}),e.cyl(0,0,.95,.95,4.36,6.2,v("#4F86C2"),{n:18}),e.gable(0,0,2.6,2.6,6.6,7.1,{axis:"u",walls:!1,roof:v("#C9C4BA"),over:.3})}),kh(i,t,1),Gf(i,t);for(let e of xe(t,[34,37,52,54],34,1.7,n=>Math.hypot(n[0]-43,n[1]-45.5)<8&&Math.hypot(n[0]-42.4,(n[1]-47.2)*1.3)>5))i.tree("bush",e[0],e[1],t.r(.7,1.2));for(let[e,n,s]of[[35.8,43.4,1],[37.4,40.4,1.1],[36,41,.9],[49.6,60.2,.7]])i.tree("flower",e,n,s,void 0,0);for(let[e,n]of[[68,194],[74.6,194.4],[80,193.6],[57,187.4],[57.4,179.6],[61,175],[75,180],[66,170],[65,163.6],[61,201]])i.obj(e,n),i.cyl(e,n,2.3,.5,.05,1,v("#8F8272"),{n:9});i.obj(75,133),i.cyl(75,133.6,4.2,.4,.05,1.7,v("#DDB56C"),{n:16}),i.cyl(75.6,127,3.4,.4,.05,1.5,v("#A5A6AA"),{n:16});for(let[e,n,s,r,o]of[[84,128,8,8.5,3],[68,97,5,4,5],[55,146,6,5,8],[66,148,4,5,2]])i.patch(He(e,n,s,r,o),.075,v("#A8967F"),{kind:4});i.patch(He(85,129,5.6,6.4,7),.095,v("#9C978B"),{mat:"w"});for(let e of xe(t,[7,-4,50,6],60,1.9,n=>ge([[8,-2],[48,-6.6],[52,1],[29,2.4],[22,7],[9,6]],n[0],n[1])&&Math.hypot(n[0]-24.4,n[1]-3.4)>4))i.obj(e[0],e[1]),i.cyl(e[0],e[1],.42,.42,.05,.5,v("#A98F78"),{n:9,top:v("#5F5147")});ze(i,[[57,11.8],[50.2,-10.7],[-3,-6.1]],1.35,.18,"#C98F7E","#D9A696"),i.obj(58.4,16),i.strip([[57.4,13.2],[59,18.6]],.08,.15,v("#8FB6CC"),{h:1.3,mat:"m"}),ze(i,[[59.3,19.6],[68.6,52.4]],1.1,.08,"#7C4734"),ze(i,[[72.8,66.8],[97,151.2],[104,213.2]],.55,.16,"#B8AC9C"),i.at(70.6,60.6,73.6,e=>{e.obj(0,0);for(let n of[-3.4,3.4])e.box(n,0,.7,.7,3.2,v("#4F86C2")),e.box(n,0,.8,.8,.5,v("#E3C25B"),{y:1.2});e.gable(0,0,9.6,1.5,3.2,3.8,{axis:"u",walls:!1,roof:v(ps[0]),over:.4})}),Ct(i,61.6,61.4,-8,"#F5F5F3")}var Vf="#93B269",Xh="#DDD5C6";function Yh(i){i.obj(50,100),i.patch(Ei,.05,v(Vf),{kind:2}),i.obj(14,60),i.strip(Fl,3.4,.07,v("#7F9F5C"),{kind:3}),i.strip(Fl.map(([t,e])=>[t-.4,e]),1.5,.1,v("#4F7E76"),{mat:"w"})}function Zh(i,t,e=[68.8,55],n=[71.9,65.8]){ze(i,[e,[50.2,-10.7],[-3,-6.1]],1.6,.22,"#F1ECE1"),ze(i,[n,[97,151.2],[104,213.2],[40,220.9]],1.6,.22,"#F1ECE1");let s=[e,n].map(([r,o])=>[r-.3,o]);Tf(i,s[0],s[1],re),we(i,[[56,15],e],3.1,["round","bush"],t,[.9,1.1]),we(i,[[n[0]-1,n[1]+4],[94.8,151],[101.4,211]],4.4,["round","tall","round","broad"],t,[.75,.95]),we(i,[[50,217],[100,211.4]],5,["broad","round"],t,[.8,1])}function M_(i,t,e,n){i.at(t,e,n,s=>{s.obj(0,0),s.box(0,-1,6.4,9,.35,v(Ue)),s.gable(0,.4,4.6,5.6,1.5,3.7,{axis:"v",y:.35,wall:v("#F3EAD8"),roof:v("#F6EFDF"),over:.7,overEnd:.9,roofMat:"m",edge:v("#D9C9A8"),soffit:v("#E9DCC2")}),s.box(0,-2.46,1.7,.08,1.9,v("#C9A36A"),{y:.4}),s.box(-1.8,-4.2,.8,.8,.45,v("#FBFAF6"),{y:.35}),s.box(1.8,-4.2,.8,.8,.45,v("#FBFAF6"),{y:.35}),s.glow(0,-3,6,.4,.62)})}function Jh(i){let t=ee(52);Yh(i),Zh(i,t);let e=v(Xh);i.obj(44,36),i.patch([[21,9.6],[29.6,12.6],[57.4,7.6],[58.6,13],[60.4,24],[60,31],[64,45],[69.4,58],[68.4,65.6],[57,65],[50,62],[36,60.6],[31,51],[27.4,40.4],[23.8,30],[22,19.4]],.08,e,{kind:0});for(let n=0;n<8;n++){let s=n/8,r=35.6+21*s,o=24.6-4.6*s;i.patch([[r-.06,o-4],[r+.06,o-4],[r+1.1,o+.4],[r+.98,o+.4]],.1,v("#FBF8F1")),[0,1,3,4,6].includes(n)&&Ct(i,r+1.9,o-1.9,76,["#F4F4F2","#3A3D42","#7B1F22","#DAD7D0","#5D6B78","#F0F0EE","#2F3338"][n])}for(let n of Vh)Bf(i,...n,Uf);Of(i,{...Uf,wall:be}),zf(i,!0);for(let n of Fe(43,45.5,7.6,22))i.tree(t.pick(["flower","bush","bush"]),n[0],n[1],t.r(.45,.62),void 0,.3);i.obj(43,45.5),i.cyl(43,45.5,1.5,1.5,.3,.85,v("#F1ECE1"),{n:20}),i.cyl(43,45.5,.24,.24,.85,2.1,v("#F1ECE1"),{n:10}),i.at(42.4,5.6,-13.8,n=>{n.obj(0,0),n.box(0,0,27,8,.3,v(Ue)),n.gable(0,0,26.6,6.8,3.1,5.2,{axis:"u",walls:!1,roof:v(xn),over:.9,soffit:v(re),edge:v("#2F3236")});for(let s=0;s<=6;s++)for(let r of[-1,1])n.box(-13+s*4.33,r*3.2,.2,.2,3.2,v(re));for(let s=0;s<6;s++)n.box(-10.8+s*4.33,0,2,1,.75,v("#FBFAF6"),{y:.3});n.glow(-6,0,8,.4,.5),n.glow(6,0,8,.4,.5)}),i.at(34.4,81.4,-20,n=>{n.obj(0,0),n.box(0,.6,11,12,.35,v(Ue));for(let[s,r]of[[-3,-2.6],[2.6,-2.6],[-3,2.8],[2.6,2.8]])n.box(s,r,1,1,.75,v("#FBFAF6"),{y:.35}),ci(n,s,r);n.glow(0,0,9,.4,.5)}),kh(i,t,.22,"#E3DBCB","#3E716C"),i.obj(57,107),i.strip([[60,108.5],[47.4,106]],2.2,.35,v(Ue),{h:.14,mat:"m"}),i.at(44.6,105.4,-12,n=>Dn(n,0,0,5.4,5.4)),i.obj(72,160),i.strip(Je([[64,66],[69,84],[66,104],[63.5,122],[56,134],[50,156],[54,184],[64,202],[82,203],[93,190],[91.6,166],[86,142],[77,116],[71,96],[69,84]],6),2.6,.085,e),i.at(73,152,74,n=>{n.obj(0,0),n.box(0,0,23,11,.25,v(Ue));for(let s of[-7.2,0,7.2]){n.cyl(s,0,5.2,.16,3,6.4,v("#FBF8F0"),{n:8,cap:!1});for(let[r,o]of[[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5],[3.5,3.5]])n.box(s+r,o,.12,.12,3.05,v("#E4DCCB"));for(let r of[-1.8,1.8])n.box(s,r,3,.9,.75,v("#FBFAF6"),{y:.25});n.glow(s,0,7,.4,.62)}}),[[46.6,152,-98],[47.4,164,-96],[49,176,-98],[51.4,188,-104],[57.8,199,-140],[71,208,178]].forEach(n=>M_(i,...n)),i.obj(74,184),i.prism(Fe(74,184,4.6,28),.12,v("#E4D9C4")),i.cyl(74,184,.9,.9,.1,.5,v("#8C867C"),{n:14}),i.cyl(74,184,.5,.06,.5,1.3,v("#FF9A3C"),{n:8}),i.glow(74,184,11,.2,1);for(let n of Fe(74,184,3.5,7))i.at(n[0],n[1],Math.atan2(n[1]-184,n[0]-74)*57.3+90,s=>s.box(0,0,1.5,.5,.45,v(re)));for(let[n,s,r,o]of[["broad",8,3,.95],["flower",14,.4,.95],["round",20.6,-5,1.3],["broad",30,-5.6,1],["flower",37,-7,.9],["round",44,-7.4,1.2],["palm",5.4,9.6,1],["round",3.4,-2,1.2]])i.tree(n,s,r,o);Gf(i,t);for(let n of xe(t,[58,128,100,210],20,7,s=>ge(en(Ei,5),s[0],s[1])&&Math.hypot(s[0]-74,s[1]-184)>9&&Math.hypot(s[0]-73,s[1]-152)>14&&s[0]>57))i.tree(t.pick(["broad","round","flower","tall"]),n[0],n[1],t.r(.75,1));for(let n of Vh)for(let s of[-6,6]){let r=(n[2]-0)*Math.PI/180;i.tree(t.pick(["round","flower"]),n[0]+Math.cos(r)*s+Math.sin(r)*6,n[1]+Math.sin(r)*s-Math.cos(r)*6,.62)}for(let n of Fe(43,45.5,13.4,10))Oe(i,n[0],n[1]);for(let n of ne([[69,84],[77,116],[86,142],[91.6,166],[93,190]],14,2.2,6))Oe(i,n[0],n[1])}function Kh(i){let t=ee(53);Yh(i),Zh(i,t,[53.8,1.6],[55.9,8.9]);let e=v(Xh);i.obj(34,4),i.patch(Je([[55,5.2],[47,8],[40,11.6],[30,13.6],[19,13.4],[12.6,8],[14,1],[22,-2.4],[34,-3.4],[45,-2.4],[54,2]],5),.08,e,{kind:0}),i.prism(He(29,4.6,4.4,2.8,3),.25,v("#F1ECE1")),i.patch(He(29,4.6,4,2.4,3),.27,v(Vf),{kind:2}),i.tree("broad",29,4.6,.9),yl(i,33.6,24,76),Re(i,11.4,1.6,7.6,8,78,{roof:xn,wall:be,eave:2.9,ridge:4.6,doors:1,door:re}),Ct(i,42.6,3.4,166,"#3A3D42"),Ct(i,37.6,.4,170,"#F4F4F2"),Zn(i,23.6,72,166,{w:8.4,d:13}),i.strip(Je([[43,52],[40,60],[33,67],[30.6,74]],5),1.8,.085,e),we(i,[[11.6,20],[18,54]],3.2,["round","bush"],t,[.8,1]),Yn(i,47,104,13.4,18.6,12),i.obj(60,98),i.strip([[64,97],[54,99.4]],2.4,.4,v(Ue),{h:.14,mat:"m"}),i.at(52,100,14,n=>Dn(n,0,0,5.6,5.6)),i.strip(Je([[52,50],[60,66],[66,86],[66,106],[62,126],[54,140],[52,160],[57,184],[68,200],[86,200],[93,184],[88,160],[80,138],[74,120],[66,106]],6),1.9,.085,e);for(let n=0;n<6;n++)for(let s=0;s<7;s++){let r=61+n*5.6+s*1.5,o=140+s*8-n*.8;ge(en(Ei,6),r,o)&&Math.hypot(r-78,o-186)>8&&i.tree("round",r,o,t.r(.95,1.2))}i.obj(78,187),i.prism(Fe(78,187,4.2,28),.12,v("#E4D9C4")),i.cyl(78,187,.8,.8,.1,.5,v("#8C867C"),{n:14}),i.cyl(78,187,.45,.06,.5,1.2,v("#FF9A3C"),{n:8}),i.glow(78,187,10,.2,1);for(let n of Fe(78,187,3.2,6))i.at(n[0],n[1],Math.atan2(n[1]-187,n[0]-78)*57.3+90,s=>s.box(0,0,1.5,.5,.45,v(re)));for(let n of xe(t,[15,88,50,220],50,3.6,s=>ge(Ll,s[0],s[1])))i.tree(t.pick(["broad","broad","round","tall"]),n[0],n[1],t.r(.75,1.1));for(let[n,s,r,o]of[["broad",56,80,1.15],["broad",61.6,74,1.1],["flower",50,78,1.1],["broad",71,76,1],["broad",74.6,96,.95],["flower",34,84,1],["round",38,80,1],["broad",28,90,1.05],["tall",58,56,.9],["broad",62.6,52,1],["flower",57,62,.95],["round",17,36,1.2],["tall",13.6,30,.85],["broad",20,60,.9],["broad",72,130,1],["flower",60,131,1.05],["round",48.6,128,1.2],["broad",42,127,.95],["palm",56.6,30,1],["palm",58.4,36,1.05],["palm",60,42,.95],["flower",21,8.6,.9],["round",47.4,12.8,.9],["broad",47,208,1],["broad",92,206,.9]])i.tree(n,s,r,o);for(let[n,s]of ne([[52,50],[60,66],[66,86],[66,106],[62,126]],11,1.7,4))Oe(i,n,s);for(let[n,s]of ne([[52,160],[57,184],[68,200]],12,1.7,4))Oe(i,n,s)}function $h(i){let t=ee(54);Yh(i),Zh(i,t);let e=v(Xh),n=v("#A98A66");i.obj(60,60),i.strip(Je([[72,60],[64,60.6],[57.6,56],[50,36],[44,18],[36,10],[24,9]],6),4,.085,e),i.strip(Je([[64,60.6],[66,76],[68,96],[73,116],[80,140],[87,166],[92,196]],6),3,.085,e),i.patch([[52,44],[66,40],[70,58],[58,62]],.08,e,{kind:0}),Zn(i,18,16,172,{w:9.4,d:15}),i.at(20.6,43.4,-12,c=>Dn(c,0,0,5,5)),Yn(i,21.6,35.4,6.4,4.6,5),Ml(i,40.2,29.6,164),Ct(i,60,45.6,74,"#F4F4F2"),Ct(i,63,44.8,74,"#3A3D42"),Ct(i,66.6,52,254,"#F2F2EE",!0);for(let c=0;c<3;c++)js(i,22.6+c*10.4,66.4-c*1.8,-12,c,24);let s=["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B","#B7C767"];for(let c=0;c<9;c++){let h=26+c*3,f=-.6-c*.62;i.obj(h,f),i.at(h,f,-14,d=>{d.box(0,0,1.5,9.4,.4,v("#8B6B4C"),{topMat:"gnd",top:v(s[c%6])})})}kh(i,t,.05,"#D6C7A8","#3E716C");for(let[c,h]of[[42,95],[46,110]])i.obj(c,h),i.cyl(c,h,1.5,.2,.2,.9,v("#EDF3F1"),{n:14,cap:!1});i.obj(57,108),i.strip([[60,108.4],[52.6,107]],1.8,.35,v(Ue),{h:.12,mat:"m"}),Re(i,64.6,108,4,3.4,74,{roof:"#A77B53",wall:be,eave:1.9,ridge:2.9,doors:1,over:.3}),hi(i,76.5,101.6,15,6.6,74,{roof:"#A9C08B",eave:2.5,ridge:4,net:"#D9D2C0",side:"#EFE8DA"}),Re(i,58.6,74.4,13,9,74,{roof:"#DCE1E2",wall:be,eave:3.8,ridge:5.6,doors:2,door:"#6D8B57",solar:1});let r=[.19,.982],o=en(Ei,6),a=[[73,116],[80,140],[87,166],[92,196]],l=(c,h)=>ge(o,c[0],c[1])&&!ge(Ll,c[0],c[1])&&dn(c,a)>h;for(let c=0;c<9;c++)for(let h=0;h<14;h++){let f=(y,u)=>[45+(c+u)*6.3+r[0]*y,131-(c+u)+r[1]*y],d=f(h*6.2,0),g=f(h*6.2-2.8,.5),p=f(h*6.2+2.8,.5);if(l(d,3.6)&&i.tree(c%4===3?"flower":"round",d[0],d[1],t.r(.95,1.25)),l(g,3.2)&&l(p,3.2)){i.obj((g[0]+p[0])/2,(g[1]+p[1])/2),i.strip([g,p],2.5,.066,n,{kind:4});for(let y of[-.62,.62])i.strip([[g[0]+y*r[1],g[1]-y*r[0]],[p[0]+y*r[1],p[1]-y*r[0]]],.8,.07,v(s[(c+(h>>2))%6]),{h:.3,mat:"m"})}}for(let c of xe(t,[15,88,50,220],44,3.6,h=>ge(Ll,h[0],h[1])))i.tree(t.pick(["broad","palm","round","tall"]),c[0],c[1],t.r(.75,1.05));for(let[c,h,f,d]of[["broad",9.6,27,.95],["broad",24.6,2.4,.8],["flower",30,15.6,.9],["palm",12.4,40,1],["palm",15,48,1.05],["round",38,38,1.1],["broad",41,45,.9],["broad",55.6,88,1],["round",61,90,1.2],["broad",28,88,.95],["round",37,52.4,1.1],["flower",60.4,33,.9],["broad",59.6,128,.9]])i.tree(c,h,f,d);for(let[c,h]of ne([[66,76],[68,96],[73,116],[80,140],[87,166]],16,2.2,4))Oe(i,c,h)}var Ul={};rr(Ul,{OUTLINE:()=>ui,PLOT:()=>lo,ROAD:()=>nr,context:()=>jh,farmstay:()=>nu,hub:()=>iu,now:()=>Qh,orchard:()=>eu});var ui=[[0,393.5],[279.7,374.94],[685.79,351.28],[683.69,234.78],[677.4,0],[553.42,35.64],[381.82,123.08],[308.15,138.65],[239.58,154.83],[197.65,166.5],[10.78,186.87]],nr=[[-37,700],[-33.5,525],[-28,430],[-21,330],[-13.6,230],[-6.4,150],[2,60],[10,-40],[20,-160],[30,-300]],b_=[[-16,402],[60,397.4],[200,389],[280,383.6],[400,377],[560,368],[690,361.4],[820,355],[990,347]],lo={center:[343,212],R:430,lat:15.8632,lon:101.1226,gate:[5.6,292],dir:[.075,-.997]},S_=[[5,303.4],[60,302.6],[180,301],[262,299],[372,295.4],[500,291.6],[683,287.4]];function $i(i,t,e,n){let s=(n.deg??-3.4)*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=e.map(p=>p[0]*r+p[1]*o),l=e.map(p=>-p[0]*o+p[1]*r),c=Math.min(...a),h=Math.max(...a),f=Math.min(...l),d=Math.max(...l),g=n.j??.8;for(let p=f+(n.v0??n.gy/2),y=0;p<d;p+=n.gy,y++)for(let u=c+(n.stag&&y%2?n.gx:n.gx/2);u<h;u+=n.gx){let m=[u+t.r(-g,g),p+t.r(-g,g)],M=[m[0]*r-m[1]*o,m[0]*o+m[1]*r];!ge(e,M[0],M[1])||t()>(n.keep??1)||n.not&&n.not(M)||i.tree(Array.isArray(n.t)?t.pick(n.t):n.t,M[0],M[1],t.r(...n.s||[.9,1.1]),n.tint)}}function jh(i){let t=["#E4DAC6","#E1DEC8","#DADDC6","#E6DECC","#D5DBC2","#E2D6C2"],e=(n,s,r)=>({p:n,c:t[s],kind:r});Ji(i,{center:lo.center,R:lo.R,outline:ui,seed:61,ground:"#E9E1D1",fields:[e([[230,392],[396,383],[398,520],[234,520]],0,5.48),e([[400,383],[514,376],[516,510],[402,516]],5,5.48),e([[518,376],[698,367],[700,470],[560,520],[518,512]],0,5.49),e([[0,455],[228,446],[230,640],[-10,640]],4,3),e([[234,524],[560,524],[560,640],[234,640]],2,3),e([[702,366],[830,358],[834,480],[704,480]],4,3),e([[688,352],[742,349],[738,0],[680,0]],2,3),e([[752,348],[834,344],[826,0],[746,0]],3,5.49),e([[688,-4],[840,-14],[834,-120],[640,-60]],1,3),e([[30,180],[196,160],[190,90],[34,100]],1,3),e([[210,160],[380,117],[372,100],[222,118]],3,3),e([[222,114],[378,98],[356,30],[290,26]],0,5.96),e([[386,118],[552,30],[540,2],[366,26]],5,5.35),e([[556,30],[676,-4],[690,-46],[560,-10]],3,5.92),e([[60,14],[250,14],[250,-44],[36,-44]],0,5.99),e([[30,-50],[500,-50],[500,-130],[30,-130]],1,5.99),e([[256,8],[540,-8],[640,-80],[260,-46]],4,3),e([[30,-134],[620,-140],[620,-240],[30,-240]],0,3),e([[-40,500],[-300,500],[-300,404],[-40,400]],2,3),e([[-38,392],[-300,386],[-300,320],[-34,322]],5,5),e([[-34,316],[-300,312],[-300,240],[-26,244]],0,3),e([[-24,236],[-300,232],[-300,150],[-18,152]],4,5.02),e([[-16,146],[-300,144],[-300,20],[-6,20]],1,3),e([[-4,14],[-300,10],[-300,-160],[8,-160]],3,3)],water:[[[-240,158],[-166,156],[-162,196],[-236,196]],[[108,104],[142,104],[142,118],[110,120]],He(196,142,9,6,3)],roads:[{l:nr,w:23,median:3.4,dash:[-6.6,6.6],edge:[-10.8,10.8,-2.4,2.4]},{l:b_,w:5.6},{l:[[-34,398],[-300,392]],w:5},{l:[[28,-47],[250,-43]],w:4,verge:0,c:"#DCD0BB"},{l:[[750,352],[742,0],[738,-8]],w:4,verge:0,c:"#DCD0BB"}],houses:[...[[14,424,13,18,1],[34,420,12,14,0],[50,432,14,12,1],[64,416,12,16,0],[82,416,13,17,1],[98,428,15,12,0],[112,414,10,15,1],[122,434,16,14,0],[140,414,17,18,1],[160,430,12,14,0],[172,412,12,13,1],[186,416,14,18,0],[30,440,12,11,1],[80,438,15,11,0],[204,412,12,12,1]].map(([n,s,r,o,a])=>[n,s,r,o,3.8,-3,1.8,a]),[46,70,13,15,4,2,1.8],[80,63,13,11,3.8,2,1.6,1],[57,29,13,20,4,2,2],[82,28,13,16,4,2,1.8,1],[-48,238,26,18,4,4,2],[-60,220,16,13,3.6,4,1.6,1],[-62,166,13,12,3.6,4,1.8],[-20,-36,18,14,4,4,1.8,1],[-24,-100,20,12,4,4,1.8],[-24,440,16,13,4,4,1.8,1],[742,288,10,12,3.6,0,1.6]],trees:[{in:[[690,350],[740,347],[738,2],[680,2]],n:520,gap:6,t:["tall"],s:[1.1,1.5],lod:"cxl",off:4},{box:[-36,404,224,450],n:60,gap:8,t:["round","broad","bush"],s:[.9,1.4],lod:"cxl"},{in:[[200,150],[300,110],[300,20],[170,20],[120,140]],n:46,gap:9,t:["broad","round"],s:[.9,1.5],lod:"cxl"},{in:[[30,100],[150,110],[150,16],[34,16]],n:60,gap:8,t:["broad","round"],s:[.9,1.4],lod:"cxl"},{in:[[260,22],[560,-6],[700,-60],[260,-20]],n:60,gap:9,t:["broad","round","bush"],s:[.9,1.5],lod:"cxl"},{in:[[-300,420],[-46,410],[-46,520],[-300,520]],n:80,gap:10,t:["broad","round"],s:[1,1.6],lod:"cxl"},{in:[[-90,390],[-40,390],[-14,20],[-70,20]],n:70,gap:10,t:["broad","round"],s:[1,1.5],lod:"cxl"},{box:[-300,-200,-10,380],n:60,gap:24,t:["broad","round"],s:[1,1.7],lod:"cxl"},{box:[240,400,720,640],n:40,gap:30,t:["broad","round"],s:[1.1,1.8],lod:"cxl"},{box:[40,-220,760,-50],n:70,gap:24,t:["broad","round","bush"],s:[1,1.7],lod:"cxl"},{in:[[752,346],[832,342],[826,4],[748,4]],n:90,gap:11,t:["round"],s:[1,1.3],lod:"cxl"}],poles:[{l:nr,off:14,step:40,h:10},{l:nr,off:-14,step:40,h:10}]})}var Hf=[[181,341],[256,343],[264,372],[420,369.6],[683,353.4],[681.6,292],[500,296.4],[262,304],[182,306]],kf=[[240,158],[308,143],[382,127.6],[554,40],[675,5],[682,285],[643,285.6],[640,168],[497,157],[486,150],[470,154],[372,171],[262,178],[240,176]],Wf=[[371,292.6],[494.6,287],[486.6,170],[472,176],[378,177]],Xf=[[100,188],[206,176],[240,180],[366,180],[368,286],[240,291],[104,293]],Yf=[[497,160],[640,170],[642,283],[497,286]],E_=[[214,182],[238,181],[239,197],[215,198]],A_=[[526,250],[539,250],[539,264],[527,265]],Zf=i=>i[0]>209&&i[0]<244&&i[1]<202&&i[1]>178||Math.hypot(i[0]-532,i[1]-257)<15;function w_(i,t="#40565C",e="#8FAE98"){i.obj(226,190),i.patch(E_,.12,v(t),{mat:"w"}),i.obj(532,257),i.patch(A_,.12,v(e),{mat:"w"})}var T_=(i,t,e=150,n=[290,306])=>{for(let s of xe(t,[2,188,24,393],e,4.8,r=>ge(en(ui,2.4),r[0],r[1])&&!(r[1]>n[0]&&r[1]<n[1])))i.tree(t.pick(["lo-broad","lo-broad","lo-round"]),s[0],s[1],t.r(1,1.45))};function Qh(i){let t=ee(71);i.obj(343,212),i.patch(ui,.05,v("#B58D68"),{kind:5.49}),i.patch(Hf,.06,v("#7C8159"),{kind:3}),i.patch(kf,.06,v("#7A8058"),{kind:3}),i.patch(Xf,.07,v("#8D9B5C"),{kind:3}),i.patch(Yf,.07,v("#7F9556"),{kind:3}),i.patch(Wf,.08,v("#C6B080"),{kind:5.49}),i.patch([[2,392],[26,390.6],[36,187],[11,189]],.065,v("#8A9A5E"),{kind:3}),i.strip(S_,4.4,.1,v("#D0AF8C")),i.strip([[499,292],[502,361]],3,.1,v("#D0AF8C")),i.strip([[14,192],[100,183],[200,171]],3.4,.095,v("#C9A783")),w_(i),T_(i,t);for(let n of xe(t,[26,262,62,322],34,5,()=>!0))i.tree(t.pick(["lo-broad","lo-round"]),n[0],n[1],t.r(1,1.5));for(let[n,s,r]of[[80,288,5],[96,262,4],[82,228,6],[40,246,3],[30,214,4],[66,196,7],[100,210,3]])for(let o of xe(t,[n-8,s-9,n+8,s+9],r,5,()=>!0))i.tree("lo-fruit",o[0],o[1],t.r(1.3,1.7));for(let[n,s,r]of[[386,250,.9],[374,262,.82],[362,262,.74],[350,200,.8],[338,178,.6],[326,176,.88],[314,176,.86]])for(let o=27;o<s;o+=8.8)t()<r&&i.tree("lo-fruit",o+t.r(-.8,.8),n-.066*o+t.r(-.8,.8),t.r(1.3,1.75));$i(i,t,Xf,{gx:9.4,gy:9.8,deg:-2,t:["lo-fruit","lo-fruit","lo-broad"],s:[1.35,1.75],j:.9,keep:.97,not:Zf});for(let n=226;n<372;n+=9)i.tree("lo-fruit",n,303.8-.02*n+2,t.r(1.3,1.6));$i(i,t,[[424,172],[468,170],[466,156],[428,158]],{gx:9,gy:8,t:"lo-fruit",s:[1.4,1.6]});for(let[n,s]of[[476,257],[482,237],[470,212],[398,172],[408,170]])i.tree("lo-broad",n,s,1.05);for(let n of xe(t,[497,158,642,286],210,7.2,s=>ge(Yf,s[0],s[1])&&!Zf(s)))i.tree(t.pick(["lo-fruit","xlo-broad","lo-fruit"]),n[0],n[1],n[0]%2>1?t.r(1.4,1.8):t.r(1.1,1.5));let e={gx:6,gy:6.4,t:"xlo-tall",s:[.95,1.4],j:1.3,deg:-3.4};$i(i,t,Hf,e),$i(i,t,kf,{...e,not:n=>ge(Wf,n[0],n[1])})}var C_="#93B269",co="#DDD5C6",Jf="#D9CDB6",In=["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B","#B7C767"],Dt=(i,t)=>300-.017*i+t;function qh(i,t){let e=[[384,127],[554,40],[675,4],[683,236],[684.6,350],[668,350],[664,240],[660,26],[560,60],[392,145]];i.obj(600,120),i.patch(e,.06,v("#86925F"),{kind:3}),$i(i,t,e,{gx:6,gy:6.4,t:"xlo-tall",s:[1,1.4],j:1.2})}function tu(i,t,e=[286,302]){let n=s=>10.78-(s-186.87)*.05217;i.obj(6,290);for(let s of e)i.box(n(s)+1.4,s,2.4,2.4,5.4,v(re)),i.box(n(s)+1.4,s,2.9,2.9,.4,v(be),{y:5.4});ze(i,[[n(189)+1,189],[n(e[0])+1,e[0]]],1.8,.4,"#F1ECE1"),ze(i,[[n(e[1])+1,e[1]],[1.4,391]],1.8,.4,"#F1ECE1"),R_(i,t,e)}function R_(i,t,e){for(let[n,s]of[[192,e[0]-5],[e[1]+5,388]])for(let r=n;r<s;r+=8.4){let o=10.78-(r-186.87)*.05217+6.4;i.tree(t()<.3?"flower":"lo-broad",o,r,t.r(.95,1.2))}}function Pn(i,t,e,n,s){i.obj(t[0][0],t[0][1]),i.patch(t,.075,v(n),{kind:5+e})}var Ai=(i,t,e,n)=>[[i,Dt(i,e)],[t,Dt(t,e)],[t,Dt(t,n)],[i,Dt(i,n)]];function eu(i){let t=ee(72);i.obj(343,212),i.patch(ui,.05,v("#9DB673"),{kind:2}),qh(i,t),tu(i,t,[288,304]);let e=v(Jf);i.obj(343,292),i.strip([[4,Dt(4,-4)],[682,Dt(682,-4)]],7,.1,v(co));for(let s of[96,214,332,450,560])i.strip([[s,Dt(s,80-(s-96)*.016)],[s+2,s<200?186:s<320?164:s<400?146:s<500?104:70]],5,.095,e);i.strip([[98,Dt(98,78)],[660,Dt(660,60)]],4.4,.09,e),i.strip(Je([[98,188],[214,172],[334,146],[392,150],[452,116],[562,72],[652,48],[656,220],[662,Dt(662,60)]],5),4.4,.09,e);let n=(s,r,o,a=9.4)=>{i.obj(s[0][0],s[0][1]),i.patch(s,.07,v("#A6B97A"),{kind:5.98}),$i(i,t,en(s,3),{gx:a,gy:a,deg:-1,t:r,s:o,j:.3})};n(Ai(102,210,4,74),"lo-fruit",[1.4,1.6]),n(Ai(220,328,4,72),"lo-fruit",[1.4,1.6]),n(Ai(338,446,4,68),"lo-tall",[.7,.85],8.6),n(Ai(456,556,4,64),"lo-round",[1.2,1.4],7.6),n(Ai(566,656,4,58),"lo-round",[1.2,1.4],7.6),n([[102,Dt(102,-12)],[210,Dt(210,-12)],[210,178],[102,190]],"lo-fruit",[1.4,1.6]),n([[220,Dt(220,-12)],[328,Dt(328,-12)],[328,154],[220,174]],"lo-fruit",[1.4,1.6]),Pn(i,[[338,Dt(338,-12)],[446,Dt(446,-12)],[446,206],[338,208]],.985,In[1]),Pn(i,[[338,202],[446,200],[446,126],[400,152],[338,152]],.985,In[5]),n([[456,Dt(456,-12)],[556,Dt(556,-12)],[556,190],[456,190]],"lo-tall",[.7,.85],8.6),Pn(i,[[456,184],[556,184],[556,80],[456,120]],.985,In[3]),n([[566,Dt(566,-12)],[652,Dt(652,-12)],[650,180],[566,180]],"lo-fruit",[1.4,1.6]),Pn(i,[[566,174],[650,174],[648,54],[566,76]],.985,In[0]),i.obj(392,203),i.prism(He(392,203,40,19,5,40,.1),.6,v("#D9CFB8"),{topMat:"gnd"}),i.patch(He(392,203,37,16.5,5,40,.1),.66,v("#3E716C"),{mat:"w"}),Re(i,438,190,8,6,0,{roof:"#6D8B57",wall:be,eave:3,ridge:4.4,doors:1}),i.obj(56,240),i.patch([[17,194],[90,188],[90,Dt(90,-10)],[13,Dt(13,-10)]],.085,v(co),{kind:0}),Re(i,66,240,52,26,87,{roof:"#E3E7E7",wall:"#F7F5EF",eave:7,ridge:10.5,doors:5,door:"#6D8B57",solar:2,over:1.4}),Re(i,68,203,26,18,-3,{roof:"#A9C08B",wall:"#F7F5EF",eave:5.4,ridge:8,doors:3,door:"#6D8B57"}),i.at(33,214,87,s=>{s.obj(0,0),s.box(0,0,18,9,3.6,v(be)),s.box(0,0,20.4,11.4,.4,v("#FDFCF8"),{y:3.6}),s.box(0,4.55,14,.12,2.4,v(Ae),{y:.7,mat:"g"}),s.box(0,-4.55,14,.12,2.4,v(Ae),{y:.7,mat:"g"}),s.glow(0,7,12)});for(let[s,r]of[[84,262],[84,254],[84,246]])Jn(i,s,r,"#EEF0F0");for(let[s,r,o]of[[44,262,87],[44,246,87],[36,278,-3],[150,Dt(150,-4),178],[300,Dt(300,-4),178],[100,230,90]])Ct(i,s,r,o,"#F2F2EE",!0);for(let s=0;s<7;s++)Ct(i,24+s*.1,232+s*3.4,0,["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"][s]);i.obj(56,340),Pn(i,[[20,385],[90,380],[90,Dt(90,8)],[20,Dt(20,8)]],.485,In[4]);for(let[s,r]of ne([[98,190],[98,372]],9,-4.5,4))i.tree("lo-tall",s,r,.85);we(i,[[30,386],[280,371],[660,348.6]],9.5,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[s,r]of ne([[12,Dt(12,-4)],[660,Dt(660,-4)]],26,6,8))Oe(i,s,r)}function nu(i){let t=ee(73);i.obj(343,212),i.patch(ui,.05,v(C_),{kind:2}),qh(i,t),tu(i,t,[288,304]);let e=v(co);i.obj(50,292),i.strip(Je([[4,Dt(4,-4)],[40,Dt(40,-4)],[96,Dt(96,-4)],[130,286],[150,264],[152,232],[166,206],[200,194],[240,192],[276,206],[292,236],[288,268],[270,288],[300,293],[400,291],[540,288],[650,286]],6),6.4,.1,e),vh(i,50,256,62,-3,.72,5),vh(i,50,237,62,-3,.55,9),i.strip([[80,294],[80,236]],6,.09,e),i.at(52,344,-3,a=>{a.obj(0,0),a.patch([[-40,-26],[44,-26],[44,24],[-40,24]],.07,v("#D8D0C1"),{kind:0}),Re(a,-6,4,44,20,0,{roof:xn,wall:"#EFE8DB",eave:5,ridge:10.4,doors:0,over:2.6});for(let l=0;l<9;l++)a.box(-24+l*4.5,-6.1,3.9,.14,3.6,v(Ae),{y:.4,mat:"g"});Re(a,28,6,20,14,90,{roof:"#5A4B40",wall:re,eave:4.6,ridge:8.4,doors:0,over:1.6}),a.box(-4,-14,58,12,.4,v(Ue));for(let l=0;l<8;l++)ci(a,-28+l*7,-13),a.box(-28+l*7,-13,1.6,1.6,.7,v("#FBFAF6"),{y:.4});a.glow(-6,-12,26,.45,.6),a.glow(24,-12,18,.45,.6)}),i.obj(220,242);let n=He(222,243,44,32,7,44,.12);i.prism(He(222,243,46,34,7,44,.12),.18,v("#D9CFB8"),{topMat:"gnd"}),i.patch(n,.22,v("#3E716C"),{mat:"w"}),i.strip([[262,262],[236,250]],2.6,.4,v(Ue),{h:.16,mat:"m"}),i.at(232,248,26,a=>Dn(a,0,0,8,8)),i.strip([[176,222],[194,230]],2.4,.4,v(Ue),{h:.16,mat:"m"});let s=[];for(let a=0;a<16;a++){let l=a/16*6.2832+.12,c=222+Math.cos(l)*84,h=243+Math.sin(l)*60;h<188&&c<200||Math.abs(h-Dt(c,-4))<9||s.push([c,h,l])}for(let[a,l,c]of s)Zn(i,a,l,c*57.3,{w:9,d:13,roof:t.pick([xn,"#5A4B40",xn])});i.at(146,318,-3,a=>{vl(a,0,0,24,9),a.box(0,-8.4,30,5,.35,v(Ue));for(let l=0;l<5;l++)ci(a,-12+l*6,-8.2);a.glow(0,0,18)});let r=(a,l)=>s.every(c=>Math.hypot(c[0]-a[0],c[1]-a[1])>l)&&!ge(He(222,243,50,38,7,44,.12),a[0],a[1]);for(let a of xe(t,[96,176,330,384],210,7.4,l=>ge(en(ui,5),l[0],l[1])&&r(l,10.5)&&Math.abs(l[1]-Dt(l[0],-4))>6&&Math.hypot(l[0]-146,l[1]-316)>20&&dn(l,[[130,286],[150,264],[152,232],[166,206],[200,194],[240,192],[276,206],[292,236],[288,268],[270,288]])>5))i.tree(t.pick(["lo-broad","lo-broad","lo-round","lo-tall","flower"]),a[0],a[1],t.r(.95,1.35));for(let a=0;a<9;a++){let l=Dt(400,14+a*6.4);i.obj(400,l),i.strip([[344,l+1],[454,l-.9]],4.4,.08,v(["#D98AA6","#E7C15C","#B79AD0","#EFE6DA","#E58F6B","#C95F73","#EBD58A","#9FB56A","#D9A6C0"][a]),{h:.5,mat:"m"})}let o=(a,l,c,h)=>{i.obj(a[0][0],a[0][1]),i.patch(a,.07,v("#A6B97A"),{kind:5.98}),$i(i,t,en(a,3),{gx:h,gy:h,deg:-1,t:l,s:c,j:.4})};o(Ai(466,656,6,62),"lo-fruit",[1.4,1.65],9.4),o([[340,Dt(340,-14)],[452,Dt(452,-14)],[452,214],[340,218]],"lo-fruit",[1.4,1.65],9.4),Pn(i,[[340,208],[452,204],[452,122],[400,150],[340,150]],.985,In[5]),Pn(i,[[464,Dt(464,-14)],[560,Dt(560,-14)],[560,196],[464,198]],.985,In[1]),Pn(i,[[464,188],[560,186],[560,78],[464,118]],.985,In[3]),o([[572,Dt(572,-14)],[652,Dt(652,-14)],[648,60],[572,76]],"lo-round",[1.2,1.4],7.8),i.obj(330,180);for(let a=0;a<3;a++)js(i,300+a*10.6,170-a*2.4,-14,a,30);we(i,[[30,386],[280,371],[660,348.6]],10,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[a,l]of ne([[12,Dt(12,-4)],[96,Dt(96,-4)],[300,293],[650,286]],24,6,8))Oe(i,a,l);for(let[a,l]of[[100,230],[96,206],[60,206],[30,212],[40,200],[78,202],[20,366],[18,326],[104,372],[92,382]])i.tree("broad",a,l,1.2)}function iu(i){let t=ee(74);i.obj(343,212),i.patch(ui,.05,v("#9DB673"),{kind:2}),qh(i,t),tu(i,t,[284,306]);let e=v(co);i.obj(80,280),i.patch([[17,192],[150,177],[152,380],[20,388.6]],.075,v("#D6CFC1"),{kind:0}),i.strip([[4,Dt(4,-5)],[152,Dt(152,-5)],[682,Dt(682,-5)]],8,.1,v(co));let n="#F4F2EC",s=(a,l,c,h,f,d)=>Re(i,a,l,c,h,f,{wall:n,roof:"#E3E7E7",eave:9,ridge:12.4,doors:7,door:"#4C5A63",over:1.2,...d});s(104,246,76,38,87,{solar:2}),s(108,342,60,34,87,{solar:2,roof:"#DCE1E2"}),s(52,344,56,28,87,{roof:"#A9C08B",door:"#6D8B57",eave:7.4,ridge:10.6,doors:6}),i.at(56,206,-5,a=>{a.obj(0,0),a.box(0,0,44,20,9.5,v("#EEF0EF"),{ribs:1}),a.box(0,0,44.6,20.6,.7,v("#5C7E8C"),{y:9.5});for(let l=0;l<6;l++)a.box(-18+l*7.2,10.05,3.4,.12,3.6,v("#4C5A63"),{y:1}),a.box(-14+l*6,-2,3,3,1.6,v("#D5D8D8"),{y:10.2});a.glow(0,13,20)}),i.at(32,258,87,a=>{a.obj(0,0),a.box(0,0,26,12,7.4,v(be)),a.box(0,0,28,14,.4,v("#FDFCF8"),{y:7.4});for(let l of[.8,4.3])for(let c of[-1,1])a.box(0,c*6.05,23,.12,2.3,v(Ae),{y:l,mat:"g"});a.box(0,8.6,8,5,.3,v("#FDFCF8"),{y:3.4}),a.glow(0,9,14)});for(let a=0;a<7;a++)Ct(i,77.6-a*.1,215+a*10.4,178,"#F2F2EE",!0);for(let a=0;a<5;a++)Ct(i,80,320+a*11,178,["#F2F2EE","#6D8B57","#F2F2EE","#4C5A63","#F2F2EE"][a],!0);for(let[a,l]of[[30,177],[190,178],[330,178]])Ct(i,a,Dt(a,-3),l,"#F2F2EE",!0);for(let a=0;a<9;a++)Ct(i,19.6+a*.05,238+a*3.1,0,t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"]));for(let[a,l]of[[138,214],[138,222],[138,230]])Qs(i,a,l,3,8,"#E6E9EA");for(let[a,l]of ne([[158,178],[160,378]],8.6,0,3))i.tree("lo-tall",a,l,.95);let r=v(Jf);for(let a of[290,416,540])i.strip([[a,Dt(a,74-(a-290)*.02)],[a+2,a<300?150:a<500?118:72]],5,.095,r);i.strip([[170,Dt(170,76)],[660,Dt(660,58)]],4.4,.09,r);for(let a=0;a<3;a++)bl(i,190+a*33,338-a*1.4,88);let o=(a,l,c,h)=>{i.obj(a[0][0],a[0][1]),i.patch(a,.07,v("#A6B97A"),{kind:5.98}),$i(i,t,en(a,3),{gx:h,gy:h,deg:-1,t:l,s:c,j:.4})};for(let[a,l,c]of[[168,206,1],[208,246,5],[248,286,0]])Pn(i,[[a,Dt(a,-13)],[l,Dt(l,-13)],[l,l<200?176:l<250?168:156],[a,a<200?176:168]],.485,In[c]);for(let[a,l,c]of[[296,334,3],[336,374,4],[376,412,1]])Pn(i,Ai(a,l,6,66),.485,In[c]);o(Ai(422,536,6,62),"lo-fruit",[1.4,1.6],9.4),o(Ai(546,658,6,58),"lo-fruit",[1.4,1.6],9.4),o([[296,Dt(296,-13)],[412,Dt(412,-13)],[412,218],[296,220]],"lo-round",[1.2,1.4],7.8),i.obj(352,180),i.prism(He(350,182,44,22,9,40,.1),.6,v("#D9CFB8"),{topMat:"gnd"}),i.patch(He(350,182,41,19.5,9,40,.1),.66,v("#3E716C"),{mat:"w"});for(let[a,l,c]of[[422,460,0],[462,500,3],[502,538,5]])Pn(i,[[a,Dt(a,-13)],[l,Dt(l,-13)],[l,88],[a,110]],.485,In[c]);for(let[a,l,c]of[[548,584,4],[586,620,1],[622,652,3]])Pn(i,[[a,Dt(a,-13)],[l,Dt(l,-13)],[l,52],[a,66]],.485,In[c]);we(i,[[160,380],[280,371],[660,348.6]],9.5,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[a,l]of ne([[12,Dt(12,-5)],[660,Dt(660,-5)]],26,7,8))Oe(i,a,l)}var Bl=9,ir=566,ru={phetchabun:Ul,farm3:Pl,salaya:Th,kanchanaburi:Nl,farm1:Tl},$f=Object.keys(ru),ou={wide:{phetchabun:[-343,-42],farm1:[-440,-306],farm3:[-262,-340],kanchanaburi:[58,-342],salaya:[222,-262]},tall:{phetchabun:[-343,46],farm3:[-338,-238],kanchanaburi:[-14,-246],farm1:[172,-232],salaya:[-216,-444]}},D_=(i,t)=>ou[i][t],Kf=(i,t)=>{let[e,n]=ou[i][t];return ru[t].OUTLINE.map(s=>[s[0]+e,s[1]+n])},jf={wide:[322,-345],tall:[186,-372]},I_=(i={v:0})=>(t,e)=>t.startsWith("xlo-")?(i.v=(i.v+.618034)%1,i.v<.62?[t,e*1.2]:null):t.endsWith("palm")?(i.v=(i.v+.618034)%1,i.v<.6?["xlo-round",e*2]:null):t.endsWith("bush")?["xlo-round",e*.55]:["xlo-"+t.replace(/^\w+-/,""),e];function P_(i,t,e,n){let s=ru[t],r=s.OUTLINE;i.move(e,n),i.obj(0,0),i.prism(r,Bl-1.5,v("#C3A883")),i.prism(r,1.45,v("#8D7253"),{y:Bl-1.5}),i.move(e,n,Bl,I_()),s.now(i),i.move(0,0)}function F_(i){i.obj(0,0),i.patch(Fe(0,0,ir+.6,140),0,v("#EFE8DA"),{kind:0,mat:"gnd"});let t=v("#D8CCB5");for(let e=-5;e<=5;e++){let n=Math.sqrt((ir-7)**2-(e*100)**2),s=14;for(let r=0;r<s;r++){let o=-n+2*n*r/s,a=-n+2*n*(r+1)/s;i.strip([[e*100,o],[e*100,a]],1.1,.12,t,{kind:0}),i.strip([[o,e*100],[a,e*100]],1.1,.12,t,{kind:0})}}}function L_(i,t,e){i.at(t,e,0,n=>{let s=v("#C6CFA9"),r=v("#FDFCF7"),o=(c,h,f,d)=>n.patch([[c,h],[f,h],[f,d],[c,d]],.34,r,{kind:0});n.obj(0,0),n.patch([[-57,-38.5],[57,-38.5],[57,38.5],[-57,38.5]],.2,s,{kind:0});for(let c=0;c<6;c++)n.patch([[-52.5+c*17.5,-34],[-43.75+c*17.5,-34],[-43.75+c*17.5,34],[-52.5+c*17.5,34]],.26,v("#BAC59A"),{kind:0});let a=.55;for(let c of[-1,1]){o(-52.5,c*34-a,52.5,c*34+a),o(c*52.5-a,-34,c*52.5+a,34),o(c*36-a,-20.15,c*36+a,20.15);for(let h of[-1,1])o(Math.min(c*36,c*52.5),h*20.15-a,Math.max(c*36,c*52.5),h*20.15+a)}o(-a,-34,a,34);let l=Fe(0,0,9.15,28);n.strip([...l,l[0]],1.1,.34,r,{kind:0})})}var su=i=>[t=>L_(t,...jf[i]),...$f.map(t=>e=>P_(e,t,...ou[i][t]))],Qf={table:!0,PLOT:{center:[0,0],R:ir,lat:14,lon:100,gate:[0,0],dir:[1,0]},outline:Kf("wide","phetchabun"),context:F_,traffic:[],keys:["wide","tall"],states:[i=>su("wide").forEach(t=>t(i)),i=>su("tall").forEach(t=>t(i))],parts:su,slugs:$f,at:D_,outlineAt:Kf,spot:i=>jf[i],lift:Bl,aoRect:[-ir-2,-ir-2,2*ir+4],aoFile:i=>`home-ao-${i}.webp`,views:[{wide:{th:.16,ph:.8},tall:{th:.1,ph:.62}},{wide:{th:.16,ph:.8},tall:{th:.1,ph:.62}}],look:{phetchabun:[-.2,.74],farm3:[-.5,.8],salaya:[1.62,.84],kanchanaburi:[.6,.84],farm1:[.4,.84]}};var qf={salaya:{PLOT:Qe,outline:tr,frontEdge:6,context:Mh,car:Ct,traffic:[{path:Qe.hwy,off:[3.1,6.8,-3.1,-6.8],n:10,v:[15,21]},{path:Qe.front,off:[2,-2],n:3,v:[8,11]}],keys:["now","family","farm","holiday"],states:[bh,Eh,Ah,wh],aoRect:[-172,-172,344],aoFile:i=>`salaya-ao-${i}.webp`,splat:"salaya-soil.webp",splatRect:[-125,-76,254,154],views:[{wide:{th:2.12,ph:.92},tall:{th:1.66,ph:.8}},{wide:{th:1.98,ph:.92},tall:{th:1.6,ph:.8}},{wide:{th:2.02,ph:.9},tall:{th:1.62,ph:.78}},{wide:{th:2.2,ph:.92},tall:{th:1.72,ph:.8}}]},farm1:{PLOT:no,outline:fs,frontEdge:5,wallTop:2,context:Rh,car:Ct,traffic:[{path:eo,off:[2.1,-2.1],n:6,v:[11,15]}],keys:["now","renewed","town"],states:[Ph,Fh,Lh],aoRect:[-144,-144,288],aoFile:i=>`farm1-ao-${i}.webp`,views:[{wide:{th:.52,ph:.9},tall:{th:.34,ph:.78}},{wide:{th:.5,ph:.9},tall:{th:.34,ph:.78}},{wide:{th:.34,ph:.92},tall:{th:.3,ph:.8}}]},farm3:{PLOT:so,outline:ro,frontEdge:2,wallTop:2,context:Nh,car:Ct,traffic:[{path:io,off:[1.6,-1.6],n:4,v:[9,13]}],keys:["now","renewed","complete"],states:[Bh,Oh,zh],aoRect:[-210,-210,420],aoFile:i=>`farm3-ao-${i}.webp`,views:[{wide:{th:-.62,ph:.9},tall:{th:-.36,ph:.72}},{wide:{th:-.55,ph:.9},tall:{th:-.36,ph:.72}},{wide:{th:-.8,ph:.9},tall:{th:-.42,ph:.72}}]},kanchanaburi:{PLOT:ao,outline:Ei,frontEdge:1,wallTop:1.7,context:Hh,car:Ct,traffic:[{path:oo,off:[1.4,-1.4],n:3,v:[7,10]}],keys:["now","lodge","retreat","mixed"],states:[Wh,Jh,Kh,$h],aoRect:[-158,-158,316],aoFile:i=>`kanchanaburi-ao-${i}.webp`,views:[{wide:{th:.95,ph:.88},tall:{th:.32,ph:.76}},{wide:{th:.95,ph:.88},tall:{th:.32,ph:.76}},{wide:{th:.9,ph:.88},tall:{th:.3,ph:.76}},{wide:{th:1,ph:.86},tall:{th:.32,ph:.74}}]},phetchabun:{PLOT:lo,outline:ui,frontEdge:10,wallTop:2,context:jh,car:Ct,traffic:[{path:nr,off:[4.6,-4.6,8.4,-8.4],n:12,v:[17,23]}],keys:["now","orchard","farmstay","hub"],states:[Qh,eu,nu,iu],aoRect:[-432,-432,864],aoFile:i=>`phetchabun-ao-${i}.webp`,views:[{wide:{th:-.5,ph:.86},tall:{th:-1.36,ph:.74}},{wide:{th:-.5,ph:.86},tall:{th:-1.36,ph:.74}},{wide:{th:-.7,ph:.86},tall:{th:-1.36,ph:.74}},{wide:{th:-.7,ph:.86},tall:{th:-1.36,ph:.74}}]},home:Qf};var ho=(i,t)=>i.querySelector(t),au=(i,t)=>[].slice.call(i.querySelectorAll(t)),wi=(i,t,e)=>Math.min(e,Math.max(t,i)),tp=i=>{let t=Math.round(i*60/5)*5;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};function N_(i,t={}){let e=qf[i.getAttribute("data-l3d")];if(!e||i.__l3d)return!!e;let n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=Math.min(screen.width,screen.height)<700,r=ho(i,".l3d-view"),o=ho(i,".l3d-space"),a=document.createElement("canvas");a.className="l3d-canvas",a.setAttribute("aria-hidden","true"),r.insertBefore(a,ho(i,".l3d-labels"));let l=i.getAttribute("data-ver"),c=ho(i,".l3d-range"),h=ho(i,".l3d-clock"),f=e.PLOT.R/170,d=Math.min(14,7*Math.max(1,f)),g=e.PLOT.R*.82,p=!!e.table,y=()=>{let J=r.getBoundingClientRect(),xt=o.getBoundingClientRect();return{b:J,f:xt,side:xt.left-J.left>60}},u=(J,xt)=>J/Math.max(1,xt)>1.12?0:1,m=y(),M=p?u(m.f.width,m.f.height-(m.side?60:40)):0,b=null,_,T={...e,aoFile:J=>e.aoFile(J)+"?v="+l,splat:e.splat&&e.splat+"?v="+l};try{_=new _l({canvas:a,root:r,site:T,assets:"/assets/land3d/",shadow:s?2048:4096,still:n||t.still,keep:t.keep,date:t.date,first:M,onReady:Z,onTone:J=>{i.style.setProperty("--a",J.top),i.style.setProperty("--b",J.bottom),i.classList.toggle("is-night",J.dark)}})}catch{return a.remove(),!1}i.__l3d=_,a.addEventListener("webglcontextlost",J=>{J.preventDefault(),i.classList.remove("is-live")});let S=0,x=0,w=!1,R=!1,C=Math.min(devicePixelRatio||1,2),P=0,F=0,I=-1e9,N=n||t.still?1:0,z=9,k=6.45,U=()=>{!S&&R&&(S=requestAnimationFrame(K))};_.onNeed=U,_.setTime(N?z:k),_.lineAt(N),st();function K(J){if(S=0,!R)return;let xt=J-x;if(!n&&N>=1&&J-I>9e3&&!_.go&&!_.tr&&xt<30){U();return}let wt=wi(xt/1e3,.001,.12);if(x=J,w&&N<1){N=Math.min(1,N+wt/3);let se=1-(1-N)**3;_.setTime(k+(z-k)*se),_.lineAt(Math.min(1,N*1.25)),st()}let Wt=_.frame(wt,!n);xt<200&&++F>12&&(P+=xt,F===60&&(P/48>(J-I>9e3?46:27)&&(C>1?(C=Math.max(1,C*.8),W()):_.leaf!==.45&&_.thin(_.leaf?.45:.7)),F=0,P=0)),(Wt||_.need||N<1)&&U()}function W(){let{b:J,f:xt,side:wt}=y();if(J.width<10||J.height<10)return;let Wt=xt.width,se=wt&&!p?Math.min(Wt*.26,Math.max(0,780-Wt)*.55):0;if(_.resize(Math.round(J.width),Math.round(J.height),C,{wide:wt,x0:xt.left-J.left-(wt?12:0),y0:xt.top-J.top+(wt?26:0),x1:xt.right-J.left+se,y1:xt.bottom-J.top-(wt?34:p?40:0)}),p){let oe=u(_.free.x1-_.free.x0,_.free.y1-_.free.y0),O=oe===0&&J.width<620;if(O!==i.classList.contains("is-snug")&&(i.classList.toggle("is-snug",O),_.labels.forEach(Le=>{Le.w=0})),i.classList.toggle("is-stack",wt&&oe===1),oe!==_.state&&(_.turn(oe),_.frameUp()),b){_.touched=!0,_.go=null;let Le=_.aim(b);Object.assign(_,{th:Le.th,ph:Le.ph,zoom:Le.zoom}),_.tgt.set(Le.x,0,Le.z)}}}function Z(){if(_.frame(0,!1),i.classList.add("is-live"),t.still||p)return;let J=1,xt=()=>{J<e.keys.length&&(_.ensure(J),_.loadAO(J),J++,setTimeout(wt,350))},wt=()=>"requestIdleCallback"in window?requestIdleCallback(xt,{timeout:1500}):xt();setTimeout(wt,3200)}new ResizeObserver(()=>{W(),U()}).observe(r),W(),new IntersectionObserver(J=>{R=J[J.length-1].isIntersecting,x=performance.now(),F=0,P=0,R&&U()},{rootMargin:"80px"}).observe(r),new IntersectionObserver((J,xt)=>{J[J.length-1].isIntersecting&&(w=!0,xt.disconnect(),U())},{threshold:.35}).observe(r),document.addEventListener("visibilitychange",()=>{x=performance.now(),U()});function st(){c&&(c.value=_.t,c.style.setProperty("--p",(_.t-c.min)/(c.max-c.min)*100+"%"),c.setAttribute("aria-valuetext",tp(_.t))),h&&(h.textContent=tp(_.t))}let rt=au(i,".l3d-tab"),Gt=au(i,".l3d-cap");function $(J){let xt=p?0:e.keys.indexOf(J);xt<0||(rt.forEach(wt=>{let Wt=wt.getAttribute("data-mode")===J;if(wt.classList.toggle("on",Wt),wt.setAttribute("aria-selected",Wt?"true":"false"),Wt){let se=wt.parentNode;se.scrollTo({left:wt.offsetLeft-(se.clientWidth-wt.offsetWidth)/2,behavior:"smooth"})}}),Gt.forEach(wt=>wt.classList.toggle("on",wt.getAttribute("data-mode")===J)),gt(),p?ht(J):_.show(xt,n),U())}function ht(J){b=e.slugs.includes(J)?J:null,N<1&&(N=1,_.setTime(z),_.lineAt(1)),_.vx=0,_.th+=_.swA,_.sway=_.swA=0,_.auto=!b,_.touched=!!b,i.classList.toggle("has-slab",!!b),_.labels.forEach(wt=>wt.el.classList.toggle("sel",wt.slug===b));let xt=b?_.aim(b):_.view(_.state);n?(Object.assign(_,{th:xt.th,ph:xt.ph,zoom:xt.zoom}),_.tgt.set(xt.x,0,xt.z),_.dirty()):_.fly(xt,1.9)}i.pick=$;let gt=()=>{I=performance.now()},It=()=>{_.touched=!0,_.auto=!1,N<1&&(N=1,_.lineAt(1)),_.go=null,gt()};rt.forEach((J,xt)=>{J.addEventListener("click",()=>$(J.getAttribute("data-mode"))),J.addEventListener("keydown",wt=>{let Wt=wt.key==="ArrowRight"?1:wt.key==="ArrowLeft"?-1:0;if(Wt){let se=rt[(xt+Wt+rt.length)%rt.length];se.focus(),$(se.getAttribute("data-mode"))}})}),c&&c.addEventListener("input",()=>{N<1&&(N=1,_.lineAt(1)),gt(),_.setTime(+c.value),st(),U()});let at={dims:J=>{let xt=!_.dims;_.setDims(xt),J.classList.toggle("on",xt),J.setAttribute("aria-pressed",xt?"true":"false"),i.classList.toggle("has-dims",xt)},in:()=>Ft(1.5),out:()=>Ft(1/1.5),full:()=>sn(!i.classList.contains("is-full"))};au(i,"[data-act]").forEach(J=>J.addEventListener("click",()=>{at[J.getAttribute("data-act")](J),gt(),U()}));function Ft(J,xt){It();let wt=wi(_.zoom*J,.8,d),Wt=wt<1.12;_.fly({th:_.th,ph:_.ph,zoom:Wt?1:wt,x:Wt?0:xt?xt.x:_.tgt.x,z:Wt?0:xt?xt.z:_.tgt.z},.7),p&&Wt&&b&&$("all"),U()}let $t=new Map,bt=null,ie=0,ce=null,Zt=()=>{let J=[...$t.values()],xt=J.reduce((Wt,se)=>Wt+se.x,0)/J.length,wt=J.reduce((Wt,se)=>Wt+se.y,0)/J.length;return{x:xt,y:wt,d:J.length>1?Math.hypot(J[0].x-J[1].x,J[0].y-J[1].y):0}};r.addEventListener("pointerdown",J=>{if(!J.target.closest("button,a,input")){$t.set(J.pointerId,{x:J.clientX,y:J.clientY}),$t.size===1&&(ie=0),bt=Zt(),_.drag=!0,_.vx=0;try{r.setPointerCapture(J.pointerId)}catch{}}}),r.addEventListener("pointermove",J=>{if(!$t.has(J.pointerId))return;$t.set(J.pointerId,{x:J.clientX,y:J.clientY});let xt=Zt(),wt=xt.x-bt.x,Wt=xt.y-bt.y;if(ie+=Math.abs(wt)+Math.abs(Wt)+Math.abs(xt.d-bt.d),ie<5){bt=xt;return}if(_.touched||(_.th+=_.swA,_.sway=_.swA=0,It()),gt(),$t.size===1&&(J.buttons&2||J.shiftKey)){let se=_.base.d/_.zoom*62e-5,oe=Math.sin(_.th),O=Math.cos(_.th);_.tgt.x=wi(_.tgt.x-(wt*O+Wt*oe)*se,-g,g),_.tgt.z=wi(_.tgt.z+(wt*oe-Wt*O)*se,-g,g)}else{let se=Math.max(320,Math.min(_.w,1100)),oe=-wt/se*3.4;_.th+=oe;let O=performance.now(),Le=Math.max(8,O-(bt.t||O-16));_.vx=_.vx*.6+oe/Le*1e3*.4,(J.pointerType==="mouse"||$t.size>1||i.classList.contains("is-full"))&&(_.ph=wi(_.ph-Wt/520,.12,1.3)),$t.size>1&&bt.d&&(_.zoom=wi(_.zoom*xt.d/bt.d,.8,d))}bt=xt,bt.t=performance.now(),U()});let ke=J=>{if($t.delete(J.pointerId)){if(bt=$t.size?Zt():null,_.drag=$t.size>0,bt&&performance.now()-(bt.t||0)>90&&(_.vx=0),!$t.size&&J.type==="pointerup"&&ie<5){let xt=r.getBoundingClientRect(),wt=J.clientX-xt.left,Wt=J.clientY-xt.top,se=performance.now();if(p){let oe=_.slabAt(wt,Wt);oe&&oe!==b?$(oe):!oe&&b&&$("all")}else if(ce&&se-ce.t<340&&Math.hypot(ce.x-wt,ce.y-Wt)<26){ce=null;let oe=_.pick(wt,Wt);_.zoom>1.7?Ft(.01):oe&&Math.hypot(oe.x,oe.z)<e.PLOT.R&&Ft(2.5*Math.sqrt(Math.max(1,f))/_.zoom,oe)}else ce={t:se,x:wt,y:Wt}}else ie>=5&&(ce=null);Math.abs(_.vx)>3&&(_.vx=3*Math.sign(_.vx)),U()}};["pointerup","pointercancel"].forEach(J=>r.addEventListener(J,ke)),r.addEventListener("contextmenu",J=>J.preventDefault()),["gesturestart","gesturechange"].forEach(J=>r.addEventListener(J,xt=>xt.preventDefault())),r.addEventListener("wheel",J=>{(J.ctrlKey||J.metaKey||i.classList.contains("is-full"))&&(J.preventDefault(),It(),_.zoom=wi(_.zoom*Math.exp(-J.deltaY*(J.ctrlKey?.01:.0016)),.8,d),_.zoom<1&&_.tgt.multiplyScalar(.9),U())},{passive:!1}),r.addEventListener("keydown",J=>{let xt={ArrowLeft:[.14,0,1],ArrowRight:[-.14,0,1],ArrowUp:[0,-.08,1],ArrowDown:[0,.08,1],"+":[0,0,1.3],"=":[0,0,1.3],"-":[0,0,.7692307692307692]}[J.key];xt&&(J.preventDefault(),It(),_.th+=xt[0],_.ph=wi(_.ph+xt[1],.12,1.3),_.zoom=wi(_.zoom*xt[2],.8,d),U())});let _e=!1;function sn(J,xt){J!==i.classList.contains("is-full")&&(i.classList.toggle("is-full",J),document.documentElement.classList.toggle("l3d-lock",J),J?(i.style.setProperty("--was",i.offsetHeight+"px"),history.pushState({l3d:1},""),_e=!0):_e&&!xt?(_e=!1,history.back()):_e=!1,W(),U())}return addEventListener("popstate",()=>{i.classList.contains("is-full")&&sn(!1,!0)}),addEventListener("keydown",J=>{J.key==="Escape"&&sn(!1)}),!0}window.SukmartLand3D={mount:N_};})();
