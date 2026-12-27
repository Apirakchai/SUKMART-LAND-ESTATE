/* land3d — plot models. Includes three.js r188 (MIT, threejs.org) */
(()=>{var pu=0,uc=1,mu=2;var ss=1,gu=2,Vs=3,Oi=0,Je=1,hn=2,rs=0,Hs=1,dc=2,fc=3,pc=4,Fr=5;var os=100,xu=101,_u=102,vu=103,yu=104,ha=200,zi=201,Mu=202,bu=203,mc=204,gc=205,Su=206,Eu=207,Au=208,wu=209,Tu=210,Cu=211,Ru=212,Du=213,Iu=214,Lo=0,No=1,Uo=2,Rs=3,Bo=4,Oo=5,zo=6,Go=7,xc=0,Pu=1,Fu=2,ii=0,_c=1,vc=2,yc=3,Mc=4,Lr=5,bc=6,Sc=7;var Ec=300,vi=301,Gi=302,Nr=303,Ur=304,es=1e3,Qn=1001,Vo=1002,Ae=1003,ua=1004;var Ac=1005;var De=1006,Lu=1007;var Vn=1008;var We=1009,wc=1010,Tc=1011,ks=1012,da=1013,Hn=1014,yn=1015,kn=1016,fa=1017,pa=1018,as=1020,Cc=35902,Rc=35899,Dc=1021,Ic=1022,sn=1023,ti=1026,si=1027,Ws=1028,ma=1029,Vi=1030,ga=1031;var xa=1033,Br=33776,Or=33777,zr=33778,Gr=33779,_a=35840,va=35841,ya=35842,Ma=35843,ba=36196,Sa=37492,Ea=37496,Aa=37488,wa=37489,Vr=37490,Ta=37491,Ca=37808,Ra=37809,Da=37810,Ia=37811,Pa=37812,Fa=37813,La=37814,Na=37815,Ua=37816,Ba=37817,Oa=37818,za=37819,Ga=37820,Va=37821,Ha=36492,ka=36494,Wa=36495,Xa=36283,Ya=36284,Hr=36285,Za=36286;var lr=2300,Ho=2301,Io=2302,ec=2303,nc=2400,ic=2401,sc=2402;var Nu=3200;var Ja=0,Uu=1,Wn="",Ye="srgb",cr="srgb-linear",hr="linear",ce="srgb";var Po=7680;var Bu=519,Ou=512,zu=513,Gu=514,Pc=515,Vu=516,Hu=517,Fc=518,Lc=519,ku=35044;var Nc="300 es",wn=2e3,Ds=2001;function Xf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=Is("canvas");return i.style.display="block",i}var Uh={},Ps=null;function Uc(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function Xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Xu(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=Xu(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Uh||(Uh[t]=!0,zt(...i))}function Yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zu={[Lo]:Lo,[Uo]:zo,[Bo]:Bo,[Rs]:Oo,[No]:No,[zo]:Uo,[Go]:Go,[Oo]:Rs},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,ko=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Jf(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var Ht=Hc,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],g=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==g||h!==p){let d=l*f+c*g+h*p+u*v;d<0&&(f=-f,g=-g,p=-p,v=-v,d=-d);let m=1-a;if(d<.9995){let y=Math.acos(d),A=Math.sin(y);m=Math.sin(m*y)/A,a=Math.sin(a*y)/A,l=l*m+f*a,c=c*m+g*a,h=h*m+p*a,u=u*m+v*a}else{l=l*m+f*a,c=c*m+g*a,h=h*m+p*a,u=u*m+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],g=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*g-c*f,t[e+1]=l*p+h*f+c*u-a*g,t[e+2]=c*p+h*g+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),g=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u-f*g*p;break;case"YXZ":this._x=f*h*u+c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u+f*g*p;break;case"ZXY":this._x=f*h*u-c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u-f*g*p;break;case"ZYX":this._x=f*h*u-c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u+f*g*p;break;case"YZX":this._x=f*h*u+c*g*p,this._y=c*g*u+f*h*p,this._z=c*h*p-f*g*u,this._w=c*h*u-f*g*p;break;case"XZY":this._x=f*h*u-c*g*p,this._y=c*g*u-f*h*p,this._z=c*h*p+f*g*u,this._w=c*h*u+f*g*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var V=kc,Fl=new V,Bh=new dn,Wc=class Wc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],g=n[5],p=n[8],v=s[0],d=s[3],m=s[6],y=s[1],A=s[4],M=s[7],T=s[2],b=s[5],x=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*d+a*A+l*b,r[6]=o*m+a*M+l*x,r[1]=c*v+h*y+u*T,r[4]=c*d+h*A+u*b,r[7]=c*m+h*M+u*x,r[2]=f*v+g*y+p*T,r[5]=f*d+g*A+p*b,r[8]=f*m+g*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,g=c*r-o*l,p=e*u+n*f+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;var Gt=Wc,Ll=new Gt,Oh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Kt=jf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Is("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qf=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var qf=0,Ul=new V,cn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=De,o=Vn,a=sn,l=We,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=kr(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ec;cn.DEFAULT_ANISOTROPY=1;var Xc=class Xc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],g=l[5],p=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+d)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(g+1)/2,T=(m+1)/2,b=(h+f)/4,x=(u+v)/4,S=(p+d)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-p)*(d-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;var pe=Xc,Xo=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ca=class ca{constructor(t,e,n,s,r,o,a,l,c,h,u,f,g,p,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,g,p,v,d)}set(t,e,n,s,r,o,a,l,c,h,u,f,g,p,v,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=g,m[7]=p,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+g*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,g=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,g=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,g=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-g,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=g*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,g=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=g*u-p,e[2]=p*u-g,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),wi.crossVectors(n,mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),wi.crossVectors(n,mn)),wi.normalize(),no.crossVectors(mn,wi),s[0]=wi.x,s[4]=no.x,s[8]=mn.x,s[1]=wi.y,s[5]=no.y,s[9]=mn.y,s[2]=wi.z,s[6]=no.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],g=n[13],p=n[2],v=n[6],d=n[10],m=n[14],y=n[3],A=n[7],M=n[11],T=n[15],b=s[0],x=s[4],S=s[8],R=s[12],C=s[1],P=s[5],F=s[9],I=s[13],U=s[2],G=s[6],H=s[10],B=s[14],K=s[3],X=s[7],Z=s[11],et=s[15];return r[0]=o*b+a*C+l*U+c*K,r[4]=o*x+a*P+l*G+c*X,r[8]=o*S+a*F+l*H+c*Z,r[12]=o*R+a*I+l*B+c*et,r[1]=h*b+u*C+f*U+g*K,r[5]=h*x+u*P+f*G+g*X,r[9]=h*S+u*F+f*H+g*Z,r[13]=h*R+u*I+f*B+g*et,r[2]=p*b+v*C+d*U+m*K,r[6]=p*x+v*P+d*G+m*X,r[10]=p*S+v*F+d*H+m*Z,r[14]=p*R+v*I+d*B+m*et,r[3]=y*b+A*C+M*U+T*K,r[7]=y*x+A*P+M*G+T*X,r[11]=y*S+A*F+M*H+T*Z,r[15]=y*R+A*I+M*B+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],g=t[14],p=t[3],v=t[7],d=t[11],m=t[15],y=l*g-c*f,A=a*g-c*u,M=a*f-l*u,T=o*g-c*h,b=o*f-l*h,x=o*u-a*h;return e*(v*y-d*A+m*M)-n*(p*y-d*T+m*b)+s*(p*A-v*T+m*x)-r*(p*M-v*b+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],g=t[11],p=t[12],v=t[13],d=t[14],m=t[15],y=e*a-n*o,A=e*l-s*o,M=e*c-r*o,T=n*l-s*a,b=n*c-r*a,x=s*c-r*l,S=h*v-u*p,R=h*d-f*p,C=h*m-g*p,P=u*d-f*v,F=u*m-g*v,I=f*m-g*d,U=y*I-A*F+M*P+T*C-b*R+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(a*I-l*F+c*P)*G,t[1]=(s*F-n*I-r*P)*G,t[2]=(v*x-d*b+m*T)*G,t[3]=(f*b-u*x-g*T)*G,t[4]=(l*C-o*I-c*R)*G,t[5]=(e*I-s*C+r*R)*G,t[6]=(d*M-p*x-m*A)*G,t[7]=(h*x-f*M+g*A)*G,t[8]=(o*F-a*C+c*S)*G,t[9]=(n*C-e*F-r*S)*G,t[10]=(p*b-v*M+m*y)*G,t[11]=(u*M-h*b-g*y)*G,t[12]=(a*R-o*P-l*S)*G,t[13]=(e*P-n*R+s*S)*G,t[14]=(v*A-p*T-d*y)*G,t[15]=(h*T-u*A+f*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,g=r*h,p=r*u,v=o*h,d=o*u,m=a*u,y=l*c,A=l*h,M=l*u,T=n.x,b=n.y,x=n.z;return s[0]=(1-(v+m))*T,s[1]=(g+M)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(g-M)*b,s[5]=(1-(f+m))*b,s[6]=(d+y)*b,s[7]=0,s[8]=(p+A)*x,s[9]=(d-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let c=1/o,h=1/a,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===wn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ds)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===wn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ds)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ca.prototype.isMatrix4=!0;var oe=ca,ps=new V,Ln=new oe,tp=new V(0,0,0),ep=new V(1,1,1),wi=new V,no=new V,mn=new V,Gh=new oe,Vh=new dn,gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Hh=new V,ms=new dn,ci=new oe,io=new V,er=new V,ip=new V,sp=new dn,kh=new V(1,0,0),Wh=new V(0,1,0),Xh=new V(0,0,1),Yh={type:"added"},rp={type:"removed"},gs={type:"childadded",child:null},Bl={type:"childremoved",child:null},Ol=!0,zl=!0,fn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new gi,n=new dn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Gt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(er,io,this.up):ci.lookAt(io,er,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ci),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),gs.child=t,this.dispatchEvent(gs),gs.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=t}};fn.DEFAULT_UP=new V(0,1,0);var pi=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Jf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Kt.workingToColorSpace(en.copy(this),t),Math.round($t(en.r*255,0,255))*65536+Math.round($t(en.g*255,0,255))*256+Math.round($t(en.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Ye){Kt.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL($i),Nn.s===0&&(Nn.h=$i.h),$i.s===0&&($i.h=Nn.h);let n=Pl(Nn.h,$i.h,e),s=Pl(Nn.s,$i.s,e),r=Pl(Nn.l,$i.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ft;Ft.NAMES=Ju;var Ns=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new V,hi=new V,Vl=new V,ui=new V,xs=new V,_s=new V,Zh=new V,Hl=new V,kl=new V,Wl=new V,Xl=new pe,Yl=new pe,Zl=new pe,fr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),hi.subVectors(n,e),Vl.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(hi),l=Un.dot(Vl),c=hi.dot(hi),h=hi.dot(Vl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,g=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xl.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),Xl.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),hi.subVectors(t,e),Un.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),Hl.subVectors(t,n);let l=xs.dot(Hl),c=_s.dot(Hl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,s);let h=xs.dot(kl),u=_s.dot(kl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(xs,o);Wl.subVectors(t,r);let g=xs.dot(Wl),p=_s.dot(Wl);if(p>=0&&g<=p)return e.copy(r);let v=g*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(_s,a);let d=h*p-g*u;if(d<=0&&u-h>=0&&g-p>=0)return Zh.subVectors(r,s),a=(u-h)/(u-h+(g-p)),e.copy(s).addScaledVector(Zh,a);let m=1/(d+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(nr),ro.subVectors(this.max,nr),vs.subVectors(t.a,nr),ys.subVectors(t.b,nr),Ms.subVectors(t.c,nr),!Jl(ap,vs,ys,Ms,ro)))return!1;Ti.subVectors(ys,vs),Ci.subVectors(Ms,ys),ji.subVectors(vs,Ms);let e=[0,-Ti.z,Ti.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ti.z,0,-Ti.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ti.y,Ti.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return Jl(e,vs,ys,Ms,ro)?(oo.crossVectors(Ti,Ci),e=[oo.x,oo.y,oo.z],Jl(e,vs,ys,Ms,ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new V,new V,new V,new V,new V,new V,new V,new V],Bn=new V,so=new ni,vs=new V,ys=new V,Ms=new V,Ti=new V,Ci=new V,ji=new V,nr=new V,ro=new V,oo=new V,Qi=new V,ap=[1,0,0,0,1,0,0,0,1];function Jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Le=new V,ao=new Ht,lp=0,zn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var pr=class extends zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=new ni,ir=new V,Kl=new V,Di=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Kl)),this.expandByPoint(ir.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hp=0,An=new oe,$l=new fn,bs=new V,gn=new ni,sr=new ni,$n=new V,lo=new V,co=new V,nn=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xf(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,gn.min),co.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(lo.addVectors(gn.min,sr.min),co.addVectors(gn.max,sr.max),gn.expandByPoint(lo),gn.expandByPoint(co)):(gn.expandByPoint(sr.min),gn.expandByPoint(sr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),$n.add(bs)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new V,l[R]=new V;let h=new V,u=new V,f=new V,g=new Ht,p=new Ht,v=new Ht,d=new V,m=new V;function y(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,P),g.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(g),v.sub(g);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),a[R].add(d),a[C].add(d),a[P].add(d),l[R].add(m),l[C].add(m),l[P].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let R=0,C=A.length;R<C;++R){let P=A[R],F=P.start,I=P.count;for(let U=F,G=Math.min(t.count,F+I);U<G;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new V,T=new V,b=new V,x=new V;function S(R){b.fromBufferAttribute(s,R),x.copy(b);let C=a[R];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,C);let F=T.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let p=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),g=0,p=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?g=l[v]*a.data.stride+a.offset:g=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[g++]}return new zn(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,g=u.length;f<g;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jl=new V,up=new V,dp=new Gt,On=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,Ii=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Hs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new V,Ql=new V,ho=new V,uo=new V,Zo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-o*o),u,f,g,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,g=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),g=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(ho,f),g}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,g=t.z-o.z,p=e.x-o.x,v=e.y-o.y,d=e.z-o.z,m=n.x-o.x,y=n.y-o.y,A=n.z-o.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h),x,S,R,C,P,F,I,U,G,H,B,K;if(M>=T&&M>=b?(R=l,F=u,G=p,K=m,l>=0?(x=c,S=h,C=f,P=g,I=v,U=d,H=y,B=A):(x=h,S=c,C=g,P=f,I=d,U=v,H=A,B=y)):T>=b?(R=c,F=f,G=v,K=y,c>=0?(x=h,S=l,C=g,P=u,I=d,U=p,H=A,B=m):(x=l,S=h,C=u,P=g,I=p,U=d,H=m,B=A)):(R=h,F=g,G=d,K=A,h>=0?(x=l,S=c,C=u,P=f,I=p,U=v,H=m,B=y):(x=c,S=l,C=f,P=u,I=v,U=p,H=y,B=m)),R===0)return null;let X=x/R,Z=S/R,et=1/R,ot=C-X*F,Pt=P-Z*F,j=I-X*G,ht=U-Z*G,xt=H-X*K,Dt=B-Z*K,z=xt*ht-Dt*j,rt=ot*Dt-Pt*xt,At=j*Pt-ht*ot;if(s){if(z<0||rt<0||At<0)return null}else if((z<0||rt<0||At<0)&&(z>0||rt>0||At>0))return null;let ut=z+rt+At;if(ut===0)return null;let Bt=et*(z*F+rt*G+At*K);return(ut>0?Bt<0:Bt>0)?null:this.at(Bt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new oe,qi=new Zo,fo=new Di,Kh=new V,po=new V,mo=new V,go=new V,$h=new V,jh=new V,Qh=new V,xo=new Ht,_o=new Ht,vo=new Ht,ql=new pe,yo=new pe,qh=new V,Mo=new V,Ce=class extends fn{constructor(t=new nn,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){yo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ql.fromBufferAttribute(o[c],e),a?yo.addScaledVector(ql,u):yo.addScaledVector(ql.sub(n),u))}n.add(yo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(fo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(fo,Kh)===null||qi.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let d=f[p],m=o[d.materialIndex],y=Math.max(d.start,g.start),A=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let M=y,T=A;M<T;M+=3){let b=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=bo(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let d=p,m=v;d<m;d+=3){let y=a.getX(d),A=a.getX(d+1),M=a.getX(d+2);s=bo(this,o,t,n,c,h,u,y,A,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let d=f[p],m=o[d.materialIndex],y=Math.max(d.start,g.start),A=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let M=y,T=A;M<T;M+=3){let b=M,x=M+1,S=M+2;s=bo(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let d=p,m=v;d<m;d+=3){let y=d,A=d+1,M=d+2;s=bo(this,o,t,n,c,h,u,y,A,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function pp(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,po),i.getVertexAttribute("position",l,mo),i.getVertexAttribute("position",c,go);let h=pp(i,t,e,n,po,mo,go,qh);if(h){let u=new V;fr.getBarycoord(qh,po,mo,go,u),s&&(i.getVertexAttribute("uv",a,xo),i.getVertexAttribute("uv",l,_o),i.getVertexAttribute("uv",c,vo),h.uv=new Ht().addScaledVector(xo,u.x).addScaledVector(_o,u.y).addScaledVector(vo,u.z)),r&&(i.getVertexAttribute("uv1",a,xo),i.getVertexAttribute("uv1",l,_o),i.getVertexAttribute("uv1",c,vo),h.uv1=new Ht().addScaledVector(xo,u.x).addScaledVector(_o,u.y).addScaledVector(vo,u.z)),o&&(i.getVertexAttribute("normal",a,$h),i.getVertexAttribute("normal",l,jh),i.getVertexAttribute("normal",c,Qh),h.normal=new V().addScaledVector($h,u.x).addScaledVector(jh,u.y).addScaledVector(Qh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};fr.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var Gn=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ae,h=Ae,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new oe,tu=new oe,So=[],eu=new ni,mp=new oe,rr=new Ce,or=new Di,ns=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),eu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),or.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),tu.multiplyMatrices(n,Ss),rr.matrixWorld=tu,rr.raycast(t,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(s*this.count),s,this.count,Ws,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new Di,gp=new Ht(.5,.5),Eo=new V,Pi=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],g=r[7],p=r[8],v=r[9],d=r[10],m=r[11],y=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,g-h,m-p,T-y).normalize(),s[1].setComponents(c+o,g+h,m+p,T+y).normalize(),s[2].setComponents(c+a,g+u,m+v,T+A).normalize(),s[3].setComponents(c-a,g-u,m-v,T-A).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,g-f,m-d,T-M).normalize();else if(s[4].setComponents(c-l,g-f,m-d,T-M).normalize(),e===wn)s[5].setComponents(c+l,g+f,m+d,T+M).normalize();else if(e===Ds)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=gp.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new oe,Jo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xr=class extends cn{constructor(t=[],e=vi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var _i=class extends cn{constructor(t,e,n=Hn,s,r,o,a=Ae,l=Ae,c,h=ti,u=1){if(h!==ti&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends _i{constructor(t,e=Hn,n=vi,s,r,o=Ae,a=Ae,l,c=ti){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,g=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function p(v,d,m,y,A,M,T,b,x,S,R){let C=M/x,P=T/S,F=M/2,I=T/2,U=b/2,G=x+1,H=S+1,B=0,K=0,X=new V;for(let Z=0;Z<H;Z++){let et=Z*P-I;for(let ot=0;ot<G;ot++){let Pt=ot*C-F;X[v]=Pt*y,X[d]=et*A,X[m]=U,c.push(X.x,X.y,X.z),X[v]=0,X[d]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(ot/x),u.push(1-Z/S),B+=1}}for(let Z=0;Z<S;Z++)for(let et=0;et<x;et++){let ot=f+et+G*Z,Pt=f+et+G*(Z+1),j=f+(et+1)+G*(Z+1),ht=f+(et+1)+G*Z;l.push(ot,Pt,ht),l.push(Pt,j,ht),K+=6}a.addGroup(g,K,R),g+=K,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],g=[],p=0,v=[],d=n/2,m=0;y(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(g,2));function y(){let M=new V,T=new V,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,P=C*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,U=I*l+a,G=Math.sin(U),H=Math.cos(U);T.x=P*G,T.y=-C*n+d,T.z=P*H,u.push(T.x,T.y,T.z),M.set(G,x,H).normalize(),f.push(M.x,M.y,M.z),g.push(I,1-C),R.push(p++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=v[R][S],P=v[R+1][S],F=v[R+1][S+1],I=v[R][S+1];(t>0||R!==0)&&(h.push(C,P,I),b+=3),(e>0||R!==r-1)&&(h.push(P,F,I),b+=3)}c.addGroup(m,b,0),m+=b}function A(M){let T=p,b=new Ht,x=new V,S=0,R=M===!0?t:e,C=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,d*C,0),f.push(0,C,0),g.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let U=F/s*l+a,G=Math.cos(U),H=Math.sin(U);x.x=R*H,x.y=d*C,x.z=R*G,u.push(x.x,x.y,x.z),f.push(0,C,0),b.x=G*.5+.5,b.y=H*.5*C+.5,g.push(b.x,b.y),p++}for(let F=0;F<s;F++){let I=T+F,U=P+F;M===!0?h.push(U,U+1,I):h.push(U+1,U,I),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function xp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ku(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=bp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let g=i[f],p=i[f+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Mr(r,o,e,a,l,c,0),o}function Ku(i,t,e,n,s){let r;if(s===Fp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=iu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=iu(o/n|0,i[o],i[o+1],r);return r&&Bs(r,r.next)&&(Sr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vp(i,n,s,r):_p(i)){t.push(l.i,i.i,c.i),Sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=yp(is(i),t),Mr(i,t,e,n,s,r,2)):o===2&&Mp(i,t,e,n,s,r):Mr(is(i),t,e,n,s,r,1);break}}}function _p(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),g=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=g&&ar(s,a,r,l,o,c,p.x,p.y)&&Ee(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,g=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),d=Math.max(h,u,f),m=rc(g,p,t,e,n),y=rc(v,d,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=m&&M&&M.z<=y;){if(A.x>=g&&A.x<=v&&A.y>=p&&A.y<=d&&A!==s&&A!==o&&ar(a,h,l,u,c,f,A.x,A.y)&&Ee(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=g&&M.x<=v&&M.y>=p&&M.y<=d&&M!==s&&M!==o&&ar(a,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=g&&A.x<=v&&A.y>=p&&A.y<=d&&A!==s&&A!==o&&ar(a,h,l,u,c,f,A.x,A.y)&&Ee(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=g&&M.x<=v&&M.y>=p&&M.y<=d&&M!==s&&M!==o&&ar(a,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function yp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Bs(n,s)&&ju(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Sr(e),Sr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function Mp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dp(o,a)){let l=Qu(o,a);o=is(o,o.next),l=is(l,l.next),Mr(o,t,e,n,s,r,0),Mr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ku(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rp(c))}s.sort(Sp);for(let r=0;r<s.length;r++)e=Ep(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ep(i,t){let e=Ap(i,t);if(!e)return t;let n=Qu(e,i);return is(n,n.next),is(e,e.next)}function Ap(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Bs(i,e))return e;do{if(Bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$u(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&wp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function wp(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $u(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$u(i,t,e,n,s,r,o,a)}function Dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ip(i,t)&&(br(i,t)&&br(t,i)&&Pp(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Bs(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bs(i,t){return i.x===t.x&&i.y===t.y}function ju(i,t,e,n){let s=wo(Ee(i,t,e)),r=wo(Ee(i,t,n)),o=wo(Ee(e,n,i)),a=wo(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Ao(i,e,t)||r===0&&Ao(i,n,t)||o===0&&Ao(e,i,n)||a===0&&Ao(e,t,n))}function Ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function Ip(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ju(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qu(i,t){let e=oc(i.i,i.x,i.y),n=oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function iu(i,t,e,n){let s=oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ac=class{static triangulate(t,e,n=2){return xp(t,e,n)}},Fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];su(t),ru(n,t);let o=t.length;e.forEach(su);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ru(n,e[l]);let a=ac.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Li=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,g=[],p=[],v=[],d=[];for(let m=0;m<h;m++){let y=m*f-o;for(let A=0;A<c;A++){let M=A*u-r;p.push(M,-y,0),v.push(0,0,1),d.push(A/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let A=y+c*m,M=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;g.push(A,M,b),g.push(M,T,b)}this.setIndex(g),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Er=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,g=[],p=[],v=[],d=[];for(let m=0;m<=n;m++){let y=[],A=m/n,M=o+A*a,T=t*Math.cos(M),b=Math.sqrt(t*t-T*T),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,C=s+R*r;u.x=-b*Math.cos(C),u.y=T,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(R+x,1-A),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let A=h[m][y+1],M=h[m][y],T=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&g.push(A,M,b),(m!==n-1||l<Math.PI)&&g.push(M,T,b)}this.setIndex(g),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class i extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new V,g=new V,p=new V;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let m=0;m<=s;m++){let y=m/s*r;g.x=(t+e*Math.cos(d))*Math.cos(y),g.y=(t+e*Math.cos(d))*Math.sin(y),g.z=e*Math.sin(d),c.push(g.x,g.y,g.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(g,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let m=(s+1)*v+d-1,y=(s+1)*(v-1)+d-1,A=(s+1)*(v-1)+d,M=(s+1)*v+d;l.push(m,y,M),l.push(y,A,M)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ou(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var qu={clone:ls,merge:rn},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ko=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Os=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=t,a=2*e-n;break;case sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=t,l=2*n-e;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,g=this._weightNext,p=(n-e)/(s-e),v=p*p,d=v*p,m=-f*d+2*f*v-f*p,y=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*p+1,A=(-1-g)*d+(1.5+g)*v+.5*p,M=g*d-g*v;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[c+T]+A*o[l+T]+M*o[u+T];return r}},Qo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ta=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*p;return r}let f=a*2,g=t-1;for(let p=0;p!==a;++p){let v=o[c+p],d=o[l+p],m=g*f+p*2,y=u[m],A=u[m+1],M=t*f+p*2,T=h[M],b=h[M+1],x=Op(n,e,y,T,s);r[p]=td(x,v,A,b,d)}return r}};function td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Op(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=td(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),To(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;To(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;To(this.settings)&&(lu(this.settings.inTangents,t),lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,g=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[g+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ho;var Ui=class extends vn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=lr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="color";var na=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="number";var ia=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends vn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=lr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let g=c[u],p=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new ra,zs=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=new WeakMap,oa=class extends zs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=As.get(o);u===void 0&&(u=[],As.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Is("img");function l(){h(),e&&e(this);let u=As.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onLoad&&g.onLoad(this)}As.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Fo.remove(`image:${t}`);let f=As.get(this)||[];for(let g=0;g<f.length;g++){let p=f[g];p.onError&&p.onError(u)}As.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Tr=class extends zs{constructor(t){super(t)}load(t,e,n,s){let r=new cn,o=new oa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Cr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tc=new oe,hu=new V,uu=new V,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=We,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Co=new V,Ro=new dn,jn=new V,Dr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Ro,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Co,Ro,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new V,du=new Ht,fu=new Ht,ln=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,du,fu),e.subVectors(fu,du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lc=class extends aa{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Ts=1,Gs=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new ln(ws,Ts,t,e);r.layers=this.layers,this.add(r);let o=new ln(ws,Ts,t,e);o.layers=this.layers,this.add(o);let a=new ln(ws,Ts,t,e);a.layers=this.layers,this.add(a);let l=new ln(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new ln(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},la=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",zp=new RegExp("["+zc+"]","g"),Gc="[^"+zc+"]",Gp="[^"+zc.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Hp=/(WCOD+)?/.source.replace("WCOD",Gp),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),Xp=new RegExp("^"+Vp+Hp+kp+Wp+"$"),Yp=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],cc=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(n)||Do.includes(e.objectIndex)||Do.includes(s)||Do.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=cc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var Yc=class Yc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yc.prototype.isMatrix2=!0;var hc=Yc;function Vc(i,t,e,n){let s=Zp(n);switch(e){case Dc:return i*t;case Ws:return i*t/s.components*s.byteLength;case ma:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case ga:return i*t*2/s.components*s.byteLength;case Ic:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case xa:return i*t*4/s.components*s.byteLength;case Br:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:case Ma:return Math.max(i,16)*Math.max(t,8)/4;case _a:case ya:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Sa:case Aa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Vr:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ha:case ka:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case We:case wc:return{byteLength:1,components:1};case ks:case Tc:case kn:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case Hn:case da:case yn:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let g=0;for(let p=1;p<f.length;p++){let v=f[g],d=f[p];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++g,f[g]=d)}f.length=g+1;for(let p=0,v=f.length;p<v;p++){let d=f[p];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ANISOTROPY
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:$p,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:qp,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:V0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:F0,fog_fragment:L0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:B0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:z0,lights_pars_begin:G0,lights_toon_fragment:H0,lights_toon_pars_fragment:k0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:$0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:wm,dithering_fragment:Tm,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Pm,shadowmap_vertex:Fm,shadowmask_pars_fragment:Lm,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Bm,skinnormal_vertex:Om,specularmap_fragment:zm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Hm,transmission_fragment:km,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:Km,background_frag:$m,backgroundCube_vert:jm,backgroundCube_frag:Qm,cube_vert:qm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:vg,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:Eg,shadow_vert:Ag,shadow_frag:wg,sprite_vert:Tg,sprite_frag:Cg},Yr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:rs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=De),new Gs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Ce(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qa(i,t,e){return new Yr(i,{minFilter:Vn,generateMipmaps:t,type:kn,colorSpace:cr,depthBuffer:e})}function Zs(i,t,e){return new _n({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Je,blending:rs,depthTest:!1,depthWrite:!1})}function nd(i){return Zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(i){return Zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rg=256,sd=256,Dg=512,Kc=class{constructor(t){this._cubeMapGenerator=new Qa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ka(6/r),16),Rg),a=Math.min(2*o,sd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=qa(o,!1,!1),n.texture.minFilter=De);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ig());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ka(s),sd),Dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ig(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},oi={basic:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:rn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:rn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:rn([yt.points,yt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:rn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:rn([yt.common,yt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:rn([yt.sprite,yt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:rn([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:rn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};oi.physical={uniforms:rn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var $a={r:0,b:0,g:0},Pg=new oe,Ed=new Gt;Ed.set(-1,0,0,0,1,0,0,0,1);function Fg(i,t,e,n,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,g=new WeakMap,p=null;function v(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let x=b.mapping;(x===vi||x===Gi||x===Nr||x===Ur)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(T):b=t.get(b)}return b}function d(T){let b=T.background,x=g.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Kc(i)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(T){let b=!1,x=v(T);x===null?A(o,a):x&&x.isColor&&(A(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ce(new Us(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:ls(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ce,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ce(new Li(2,2),new _n({name:"BackgroundMaterial",uniforms:ls(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,b){T.getRGB($a,Oc(i)),e.buffers.color.setClear($a.r,$a.g,$a.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:m,addToRenderList:y,dispose:M}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,F,I,U,G){let H=!1,B=u(P,U,I,F);r!==B&&(r=B,c(r.object)),H=g(P,U,I,G),H&&p(P,U,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(P,F,I,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,F,I,U){let G=U.wireframe===!0,H=n[F.id];H===void 0&&(H={},n[F.id]=H);let B=P.isInstancedMesh===!0?P.id:0,K=H[B];K===void 0&&(K={},H[B]=K);let X=K[I.id];X===void 0&&(X={},K[I.id]=X);let Z=X[G];return Z===void 0&&(Z=f(l()),X[G]=Z),Z}function f(P){let F=[],I=[],U=[];for(let G=0;G<e;G++)F[G]=0,I[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function g(P,F,I,U){let G=r.attributes,H=F.attributes,B=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let et=G[X],ot=H[X];if(ot===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(P,F,I,U){let G={},H=F.attributes,B=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let et=H[X];et===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(et=P.instanceColor));let ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),G[X]=ot,B++}r.attributes=G,r.attributesNum=B,r.index=U}function v(){let P=r.newAttributes;for(let F=0,I=P.length;F<I;F++)P[F]=0}function d(P){m(P,0)}function m(P,F){let I=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;I[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),G[P]!==F&&(i.vertexAttribDivisor(P,F),G[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let I=0,U=F.length;I<U;I++)F[I]!==P[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function A(P,F,I,U,G,H,B){B===!0?i.vertexAttribIPointer(P,F,I,G,H):i.vertexAttribPointer(P,F,I,U,G,H)}function M(P,F,I,U){v();let G=U.attributes,H=I.getAttributes(),B=F.defaultAttributeValues;for(let K in H){let X=H[K];if(X.location>=0){let Z=G[K];if(Z===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let et=Z.normalized,ot=Z.itemSize,Pt=t.get(Z);if(Pt===void 0)continue;let j=Pt.buffer,ht=Pt.type,xt=Pt.bytesPerElement,Dt=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===da;if(Z.isInterleavedBufferAttribute){let z=Z.data,rt=z.isInterleavedBuffer===!0?z.stride:z.itemSize,At=Z.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)m(X.location+ut,z.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ut=0;ut<X.locationSize;ut++)d(X.location+ut);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ut=0;ut<X.locationSize;ut++)A(X.location+ut,ot/X.locationSize,ht,et,rt*xt,(At+ot/X.locationSize*ut)*xt,Dt)}else{if(Z.isInstancedBufferAttribute){for(let z=0;z<X.locationSize;z++)m(X.location+z,Z.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let z=0;z<X.locationSize;z++)d(X.location+z);i.bindBuffer(i.ARRAY_BUFFER,j);for(let z=0;z<X.locationSize;z++)A(X.location+z,ot/X.locationSize,ht,et,ot*xt,ot/X.locationSize*z*xt,Dt)}}else if(B!==void 0){let et=B[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}y()}function T(){R();for(let P in n){let F=n[P];for(let I in F){let U=F[I];for(let G in U){let H=U[G];for(let B in H)h(H[B].object),delete H[B];delete U[G]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let I in F){let U=F[I];for(let G in U){let H=U[G];for(let B in H)h(H[B].object),delete H[B];delete U[G]}}delete n[P.id]}function x(P){for(let F in n){let I=n[F];for(let U in I){let G=I[U];if(G[P.id]===void 0)continue;let H=G[P.id];for(let B in H)h(H[B].object),delete H[B];delete G[P.id]}}}function S(P){for(let F in n){let I=n[F],U=P.isInstancedMesh===!0?P.id:0,G=I[U];if(G!==void 0){for(let H in G){let B=G[H];for(let K in B)h(B[K].object),delete B[K];delete G[H]}delete I[U],Object.keys(I).length===0&&delete n[F]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:y}}function Ng(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==We&&x!==yn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:b}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let g=u.length!==0||f||n!==0||s;return s=f,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,g){let p=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,A=y*4,M=m.clippingState||null;l.value=M,M=h(p,f,A,g);for(let T=0;T!==A;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,g,p){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,p!==!0||d===null){let m=g+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,M=g;A!==v;++A,M+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var rd=256,Og=3,zg=20,Ad=256,wd=16,Gg=3,Vg=new V,Hg=new Ft,Ys=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Vg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Hg));let d=new Gs(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Ka(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Gi?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qa(t,!1,!1),n=Math.log2(t)-Og;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kg(),this._integrationMaterial=Wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Gg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function kg(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function Wg(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function Xg(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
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
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Nr||g===Ur)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Yr(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,p=g===Nr||g===Ur,v=g===vi||g===Gi;if(p||v){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ys(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ys(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,g){return g===Nr?f.mapping=vi:g===Ur&&(f.mapping=Gi),f}function l(f){let g=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&g++;return g===p}function c(f){let g=f.target;g.removeEventListener("dispose",c);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Jg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function u(p){let v=p.index,d=p.attributes.position,m=0;if(d===void 0)return;let y=v!==null?v.count:d.count-1,A=d.count>=65535?mr:pr,M=new A(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,R=0;S<y;S+=3){let C=x[S+0],P=x[S+1],F=x[S+2];T[R++]=C,T[R++]=P,T[R++]=P,T[R++]=F,T[R++]=F,T[R++]=C}}else{m=d.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,C=x+1,P=x+2;T[S++]=R,T[S++]=C,T[S++]=C,T[S++]=P,T[S++]=P,T[S++]=R}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function f(p){let v=r.get(p);if(v){let d=p.index;d!==null&&v.version<d.version&&u(p)}else u(p);return r.get(p)}function g(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function Kg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let v=0;for(let d=0;d<g;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;g===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let M=a.attributes.position.count*A,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*u),x=new ur(b,M,T,u);x.type=yn,x.needsUpdate=!0;let S=A*4;for(let C=0;C<u;C++){let P=d[C],F=m[C],I=y[C],U=M*T*4*C;for(let G=0;G<P.count;G++){let H=G*S;g===!0&&(s.fromBufferAttribute(P,G),b[U+H+0]=s.x,b[U+H+1]=s.y,b[U+H+2]=s.z,b[U+H+3]=0),p===!0&&(s.fromBufferAttribute(F,G),b[U+H+4]=s.x,b[U+H+5]=s.y,b[U+H+6]=s.z,b[U+H+7]=0),v===!0&&(s.fromBufferAttribute(I,G),b[U+H+8]=s.x,b[U+H+9]=s.y,b[U+H+10]=s.z,b[U+H+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ht(M,T)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let p=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qg={[_c]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[Lr]:"CUSTOM_TONE_MAPPING"};function t1(i,t,e,n,s,r){let o=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new nn;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(h,u),g=new Ir(-1,1,1,-1,0,1),p=null,v=null,d=!1,m,y=null,A=[],M=!1,T=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<A.length;S++){let R=A[S];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){A=b,M=A.length>0&&A[0].isRenderPass===!0;let x=o.width,S=o.height;A.length>0&&a===null&&(a=new xn(x,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&A.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new _i(x,S),r===!0&&(c.format=si,c.type=as)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<A.length;C++){let P=A[C];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,x){if(d||b.toneMapping===ii&&A.length===0)return!1;if(y=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,d=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let R=o,C=a;for(let P=0;P<A.length;P++){let F=A[P];F.enabled!==!1&&(F.render(b,C,R,S),F.needsSwap!==!1&&(R=C,C=C===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Kt.getTransfer(p)===ce&&(u.defines.SRGB_TRANSFER="");let P=qg[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(f,g),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Td=new cn,Cd=new _i(1,1),Rd=new _r(1),Dd=new ur,Id=new Yo,Pd=new xr,od=[],ad=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function el(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function r1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ve(e,n)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),Ve(e,n)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Ve(e,n)}}function l1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function nl(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nl(Cd):r=Td,e.setTexture2D(t||r,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nl(Rd):r=Pd,e.setTextureCube(t||r,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dd,s)}function y1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}function M1(i,t){i.uniform1fv(this.addr,t)}function b1(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function S1(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function A1(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T1(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function R1(i,t){i.uniform2iv(this.addr,t)}function D1(i,t){i.uniform3iv(this.addr,t)}function I1(i,t){i.uniform4iv(this.addr,t)}function P1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function L1(i,t){i.uniform3uiv(this.addr,t)}function N1(i,t){i.uniform4uiv(this.addr,t)}function U1(i,t,e){let n=this.cache,s=t.length,r=el(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nl(Cd):o=Td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function B1(i,t,e){let n=this.cache,s=t.length,r=el(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Id,r[o])}function O1(i,t,e){let n=this.cache,s=t.length,r=el(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nl(Rd):o=Pd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function z1(i,t,e){let n=this.cache,s=t.length,r=el(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dd,r[o])}function G1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return S1;case 35666:return E1;case 35674:return A1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return D1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return F1;case 36295:return L1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return z1}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y1(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ud(e,c===void 0?new $c(a,i,t):new jc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qc(a),ud(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);V1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var H1=37297,k1=0;function W1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fd=new Gt;function X1(i){Kt._getMatrix(fd,Kt.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W1(i.getShaderSource(t),a)}else return r}function Y1(i,t){let e=X1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[_c]:"Linear",[vc]:"Reinhard",[yc]:"Cineon",[Mc]:"ACESFilmic",[bc]:"AgX",[Sc]:"Neutral",[Lr]:"Custom"};function J1(i,t){let e=Z1[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new V;function K1(){Kt.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function j1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(q1,tx)}function tx(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qc(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ix={[ss]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function sx(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[Gi]:"ENVMAP_MODE_REFRACTION"};function ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ax[i.combine]||"ENVMAP_BLENDING_NONE"}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(e),u=lx(e),f=$1(e),g=j1(r),p=s.createProgram(),v,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),d.length>0&&(d+=`
`)):(v=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),d=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?kt.tonemapping_pars_fragment:"",e.toneMapping!==ii?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=qc(o),o=md(o,e),o=gd(o,e),a=qc(a),a=md(a,e),a=gd(a,e),o=xd(o),a=xd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=m+v+o,A=m+d+a,M=dd(s,s.VERTEX_SHADER,y),T=dd(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(T)||"",U=P.trim(),G=F.trim(),H=I.trim(),B=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let X=pd(s,M,"vertex"),Z=pd(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+X+`
`+Z)}else U!==""?zt("WebGLProgram: Program Info Log:",U):(G===""||H==="")&&(K=!1);K&&(C.diagnostics={runnable:B,programLog:U,vertexShader:{log:G,prefix:v},fragmentShader:{log:H,prefix:d}})}s.deleteShader(M),s.deleteShader(T),x=new Xs(s,p),S=Q1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,H1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var hx=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i){return i===Vi||i===Vr||i===Hr}function dx(i,t,e,n,s,r){let o=new dr,a=new th,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,C,P,F){let I=C.fog,U=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||G,H),K=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=Z!==void 0?Z.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let Pt,j,ht,xt;if(K){let vt=oi[K];Pt=vt.vertexShader,j=vt.fragmentShader}else{Pt=x.vertexShader,j=x.fragmentShader;let vt=a.getVertexShaderStage(x),Yt=a.getFragmentShaderStage(x);a.update(x,vt,Yt),ht=vt.id,xt=Yt.id}let Dt=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),rt=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,ut=!!x.map,Bt=!!x.matcap,te=!!B,Wt=te&&B.isPMREMTexture===!0,Be=!!x.aoMap,we=!!x.lightMap,Mn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,In=!!x.displacementMap,Xe=!!x.emissiveMap,pn=!!x.metalnessMap,bn=!!x.roughnessMap,Sn=x.anisotropy>0,O=x.clearcoat>0,En=x.diffuseRoughness>0,Me=x.dispersion>0,be=x.retroreflectivity>0,dt=x.iridescence>0,Oe=x.sheen>0,Lt=x.transmission>0,Vt=Sn&&!!x.anisotropyMap,D=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,nt=En&&!!x.diffuseRoughnessMap,tt=dt&&!!x.iridescenceMap,lt=dt&&!!x.iridescenceThicknessMap,ft=Oe&&!!x.sheenColorMap,Q=Oe&&!!x.sheenRoughnessMap,q=!!x.specularMap,ct=!!x.specularColorMap,bt=!!x.specularIntensityMap,L=Lt&&!!x.transmissionMap,$=Lt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,gt=x.alphaTest>0,_t=!!x.alphaHash,Nt=!!x.extensions,st=ii;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Xt=Wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ct={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:j,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:rt,instancingColor:rt&&P.instanceColor!==null,instancingMorph:rt&&P.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:Bt,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Xt.length-1:null,envMapSize:Wt?Xt[0].width:null,aoMap:Be,lightMap:we,bumpMap:Mn,normalMap:ye,displacementMap:In,emissiveMap:Xe,normalMapObjectSpace:ye&&x.normalMapType===Uu,normalMapTangentSpace:ye&&x.normalMapType===Ja,packedNormalMap:ye&&x.normalMapType===Ja&&ux(x.normalMap.format),metalnessMap:pn,roughnessMap:bn,anisotropy:Sn,anisotropyMap:Vt,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:k,diffuseRoughness:En,diffuseRoughnessMap:nt,dispersion:Me,retroreflection:be,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Oe,sheenColorMap:ft,sheenRoughnessMap:Q,specularMap:q,specularColorMap:ct,specularIntensityMap:bt,transmission:Lt,transmissionMap:L,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:_t,combine:x.combine,mapUv:ut&&g(x.map.channel),aoMapUv:Be&&g(x.aoMap.channel),lightMapUv:we&&g(x.lightMap.channel),bumpMapUv:Mn&&g(x.bumpMap.channel),normalMapUv:ye&&g(x.normalMap.channel),displacementMapUv:In&&g(x.displacementMap.channel),emissiveMapUv:Xe&&g(x.emissiveMap.channel),metalnessMapUv:pn&&g(x.metalnessMap.channel),roughnessMapUv:bn&&g(x.roughnessMap.channel),anisotropyMapUv:Vt&&g(x.anisotropyMap.channel),clearcoatMapUv:D&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(x.sheenRoughnessMap.channel),specularMapUv:q&&g(x.specularMap.channel),specularColorMapUv:ct&&g(x.specularColorMap.channel),specularIntensityMapUv:bt&&g(x.specularIntensityMap.channel),transmissionMapUv:L&&g(x.transmissionMap.channel),thicknessMapUv:$&&g(x.thicknessMap.channel),alphaMapUv:at&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ye||Sn),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(ut||at),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],R;if(S){let C=oi[S];R=qu.clone(C.uniforms)}else R=x.uniforms;return R}function A(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new cx(i,S,x,s),c.push(R),h.set(S,R)),R}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function fx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,p,v,d,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:g,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=g,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=d,y.group=m),t++,y}function l(f,g,p,v,d,m,y){y.reversedDepth===!0&&(d=-d);let A=a(f,g,p,v,d,m);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(f,g,p,v,d,m){let y=a(f,g,p,v,d,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,g){e.length>1&&e.sort(f||px),n.length>1&&n.sort(g||vd),s.length>1&&s.sort(g||vd)}function u(){for(let f=t,g=i.length;f<g;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yd,i.set(n,[o])):s>=r.length?(o=new yd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ft};break;case"SpotLight":e={position:new V,direction:new V,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _x=0;function vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yx(i){let t=new gx,e=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0,g=0,p=0,v=0,d=0,m=0,y=0,A=0,M=0,T=0,b=0,x=0,S=0,R=0;c.sort(vx);for(let P=0,F=c.length;P<F;P++){let I=c[P],U=I.color,G=I.intensity,H=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vi?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*G,u+=U.g*G,f+=U.b*G;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Z=e.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=B;let et=X.getViewportCount();for(let ot=0;ot<et;ot++)n.sunShadowMatrix[v+ot]=X.getMatrix(ot),n.sunShadowCascade[v+ot]=X._cascadeData[ot];v+=et,p++}n.sun[g]=K,g++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Z=e.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=I.shadow.matrix,T++}n.directional[d]=K,d++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(U).multiplyScalar(G),K.distance=H,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[y]=K;let X=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,X.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[y]=X.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=B,x++}y++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(U).multiplyScalar(G),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=K,A++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let X=I.shadow,Z=e.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(G),K.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[M]=K,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==g||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=d,n.spot.length=y,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,C.sunLength=g,C.directionalLength=d,C.pointLength=m,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,n.version=_x++)}function l(c,h){let u=0,f=0,g=0,p=0,v=0,d=0,m=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let M=c[y];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:n}}function Md(i){let t=new yx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Mx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Md(i),t.set(s,[a])):r>=o.length?(a=new Md(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ax=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bd=new oe,Wr=new V,Jc=new V;function wx(i,t,e){let n=new Pi,s=new Ht,r=new Ht,o=new pe,a=new Os,l=new $o,c={},h=e.maxTextureSize,u={[Oi]:Je,[Je]:Oi,[hn]:hn},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:bx,fragmentShader:Sx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let p=new nn;p.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let m=this.type;this.render=function(b,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===gu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(rs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=b.length;U<G;U++){let H=b[U],B=H.shadow;if(B===void 0){zt("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Vs){if(H.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new xn(s.x,s.y,{format:Vi,type:kn,minFilter:De,magFilter:De,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new _i(s.x,s.y,yn),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=ti,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae}else H.isPointLight?(B.map=new Yr(s.x),B.map.depthTexture=new _r(s.x,Hn)):(B.map=new xn(s.x,s.y),B.map.depthTexture=new _i(s.x,s.y,Hn)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=ti,this.type===ss?(B.map.depthTexture.compareFunction=X?Fc:Pc,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,S);let et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ot=0;ot<Z;ot++){let Pt=B.getCamera(ot);if(H.isPointLight){let j=B.camera,ht=B.matrix,xt=H.distance||j.far;xt!==j.far&&(j.far=xt,j.updateProjectionMatrix()),Wr.setFromMatrixPosition(H.matrixWorld),j.position.copy(Wr),Jc.copy(j.position),Jc.add(Ex[ot]),j.up.copy(Ax[ot]),j.lookAt(Jc),j.updateMatrixWorld(),ht.makeTranslation(-Wr.x,-Wr.y,-Wr.z),bd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(bd,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(ot);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(o)}n=B.getFrustum(ot),M(x,S,Pt,H,et,this.type)}B.isPointLightShadow!==!0&&this.type===Vs&&y(B,S),B.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,C,P)};function y(b,x){let S=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new xn(s.x,s.y,{format:Vi,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,g,v,null)}function A(b,x,S,R){let C=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,I=x.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let G=U[I];G===void 0&&(G=C.clone(),U[I]=G,x.addEventListener("dispose",T)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Vs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function M(b,x,S,R,C,P){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=t.update(b),G=b.material;if(Array.isArray(G)){let H=U.groups;for(let B=0,K=H.length;B<K;B++){let X=H[B],Z=G[X.materialIndex];if(Z&&Z.visible){let et=A(b,Z,R,P);b.onBeforeShadow(i,b,x,S,U,et,X),i.renderBufferDirect(S,null,U,et,b,X),b.onAfterShadow(i,b,x,S,U,et,X)}}}else if(G.visible){let H=A(b,G,R,P);b.onBeforeShadow(i,b,x,S,U,H,null),i.renderBufferDirect(S,null,U,H,b,null),b.onAfterShadow(i,b,x,S,U,H,null)}}let I=b.children;for(let U=0,G=I.length;U<G;U++)M(I[U],x,S,R,C,P)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let R=c[S],C=b.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Tx(i,t){function e(){let L=!1,$=new pe,it=null,at=new pe(0,0,0,0);return{setMask:function(gt){it!==gt&&!L&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){L=gt},setClear:function(gt,_t,Nt,st,Xt){Xt===!0&&(gt*=st,_t*=st,Nt*=st),$.set(gt,_t,Nt,st),at.equals($)===!1&&(i.clearColor(gt,_t,Nt,st),at.copy($))},reset:function(){L=!1,it=null,at.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,it=null,at=null,gt=null;return{setReversed:function(_t){if($!==_t){let Nt=t.get("EXT_clip_control");_t?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(_t){_t?z(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(_t){it!==_t&&!L&&(i.depthMask(_t),it=_t)},setFunc:function(_t){if($&&(_t=Zu[_t]),at!==_t){switch(_t){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){L=_t},setClear:function(_t){gt!==_t&&(gt=_t,$&&(_t=1-_t),i.clearDepth(_t))},reset:function(){L=!1,it=null,at=null,gt=null,$=!1}}}function s(){let L=!1,$=null,it=null,at=null,gt=null,_t=null,Nt=null,st=null,Xt=null;return{setTest:function(Ct){L||(Ct?z(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!L&&(i.stencilMask(Ct),$=Ct)},setFunc:function(Ct,vt,Yt){(it!==Ct||at!==vt||gt!==Yt)&&(i.stencilFunc(Ct,vt,Yt),it=Ct,at=vt,gt=Yt)},setOp:function(Ct,vt,Yt){(_t!==Ct||Nt!==vt||st!==Yt)&&(i.stencilOp(Ct,vt,Yt),_t=Ct,Nt=vt,st=Yt)},setLocked:function(Ct){L=Ct},setClear:function(Ct){Xt!==Ct&&(i.clearStencil(Ct),Xt=Ct)},reset:function(){L=!1,$=null,it=null,at=null,gt=null,_t=null,Nt=null,st=null,Xt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},g=new WeakMap,p=[],v=null,d=!1,m=null,y=null,A=null,M=null,T=null,b=null,x=null,S=new Ft(0,0,0),R=0,C=!1,P=null,F=null,I=null,U=null,G=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=K>=2);let Z=null,et={},ot=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),j=new pe().fromArray(ot),ht=new pe().fromArray(Pt);function xt(L,$,it,at){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(L,_t),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<it;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D($+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let Dt={};Dt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Rs),ye(!1),In(uc),z(i.CULL_FACE),we(rs);function z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function rt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function At(L,$){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(i.bindFramebuffer(L,$),f[L]=$,!0)}function ut(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function Bt(L,$){let it=p,at=!1;if(L){it=g.get($),it===void 0&&(it=[],g.set($,it));let gt=L.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Nt=gt.length;_t<Nt;_t++)it[_t]=i.COLOR_ATTACHMENT0+_t;it.length=gt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function te(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Wt={[os]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};Wt[vu]=i.MIN,Wt[yu]=i.MAX;let Be={[ha]:i.ZERO,[zi]:i.ONE,[Mu]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function we(L,$,it,at,gt,_t,Nt,st,Xt,Ct){if(L===rs){d===!0&&(rt(i.BLEND),d=!1);return}if(d===!1&&(z(i.BLEND),d=!0),L!==Fr){if(L!==m||Ct!==C){if((y!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,T=os),Ct)switch(L){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",L);break}else switch(L){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",L);break}A=null,M=null,b=null,x=null,S.set(0,0,0),R=0,m=L,C=Ct}return}gt=gt||$,_t=_t||it,Nt=Nt||at,($!==y||gt!==T)&&(i.blendEquationSeparate(Wt[$],Wt[gt]),y=$,T=gt),(it!==A||at!==M||_t!==b||Nt!==x)&&(i.blendFuncSeparate(Be[it],Be[at],Be[_t],Be[Nt]),A=it,M=at,b=_t,x=Nt),(st.equals(S)===!1||Xt!==R)&&(i.blendColor(st.r,st.g,st.b,Xt),S.copy(st),R=Xt),m=L,C=!1}function Mn(L,$){L.side===hn?rt(i.CULL_FACE):z(i.CULL_FACE);let it=L.side===Je;$&&(it=!it),ye(it),L.blending===Hs&&L.transparent===!1?we(rs):we(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;a.setTest(at),at&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function In(L){L!==pu?(z(i.CULL_FACE),L!==F&&(L===uc?i.cullFace(i.BACK):L===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),F=L}function Xe(L){L!==I&&(B&&i.lineWidth(L),I=L)}function pn(L,$,it){L?(z(i.POLYGON_OFFSET_FILL),(U!==$||G!==it)&&(U=$,G=it,o.getReversed()&&($=-$,it=-it),i.polygonOffset($,it))):rt(i.POLYGON_OFFSET_FILL)}function bn(L){L?z(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function Sn(L){L===void 0&&(L=i.TEXTURE0+H-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,$,it){it===void 0&&(Z===null?it=i.TEXTURE0+H-1:it=Z);let at=et[it];at===void 0&&(at={type:void 0,texture:void 0},et[it]=at),(at.type!==L||at.texture!==$)&&(Z!==it&&(i.activeTexture(it),Z=it),i.bindTexture(L,$||Dt[L]),at.type=L,at.texture=$)}function En(){let L=et[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function dt(){try{i.texSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function D(){try{i.texStorage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function E(){try{i.texStorage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function tt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function lt(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function ft(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Q(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function q(L,$){let it=c.get($);it===void 0&&(it=new WeakMap,c.set($,it));let at=it.get(L);at===void 0&&(at=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,at,at),it.set(L,at))}function ct(L,$,it){let gt=c.get($).get(L);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,et={},f={},l={},g=new WeakMap,p=[],v=null,d=!1,m=null,y=null,A=null,M=null,T=null,b=null,x=null,S=new Ft(0,0,0),R=0,C=!1,P=null,F=null,I=null,U=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:rt,bindFramebuffer:At,getBoundFramebuffer:ut,drawBuffers:Bt,useProgram:te,setBlending:we,setMaterial:Mn,setFlipSided:ye,setCullFace:In,setLineWidth:Xe,setPolygonOffset:pn,setScissorTest:bn,activeTexture:Sn,bindTexture:O,unbindTexture:En,compressedTexImage2D:Me,compressedTexImage3D:be,texImage2D:k,texImage3D:nt,pixelStorei:lt,getParameter:tt,updateUBOMapping:q,uniformBlockBinding:ct,texStorage2D:D,texStorage3D:E,texSubImage2D:dt,texSubImage3D:Oe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Vt,scissor:ft,viewport:Q,reset:bt}}function Cx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u=new Set,f,g=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return d?new OffscreenCanvas(D,E):Is("canvas")}function y(D,E,k){let nt=1,tt=Vt(D);if((tt.width>k||tt.height>k)&&(nt=k/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(nt*tt.width),ft=Math.floor(nt*tt.height);f===void 0&&(f=m(lt,ft));let Q=E?m(lt,ft):f;return Q.width=lt,Q.height=ft,Q.getContext("2d").drawImage(D,0,0,lt,ft),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ft+")."),Q}else return"data"in D&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function A(D){return D.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,E,k,nt,tt,lt=!1){if(D!==null){if(i[D]!==void 0)return i[D];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&ft&&(Q=ft.R16_EXT),k===i.SHORT&&ft&&(Q=ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),E===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&ft&&(Q=ft.RG16_EXT),k===i.SHORT&&ft&&(Q=ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(k===i.UNSIGNED_SHORT&&ft&&(Q=ft.RGB16_EXT),k===i.SHORT&&ft&&(Q=ft.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let q=lt?hr:Kt.getTransfer(tt);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=q===ce?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ft&&(Q=ft.RGBA16_EXT),k===i.SHORT&&ft&&(Q=ft.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(D,E){let k;return D?E===null||E===Hn||E===as?k=i.DEPTH24_STENCIL8:E===yn?k=i.DEPTH32F_STENCIL8:E===ks&&(k=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===as?k=i.DEPTH_COMPONENT24:E===yn?k=i.DEPTH_COMPONENT32F:E===ks&&(k=i.DEPTH_COMPONENT16),k}function S(D,E){return A(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ae&&D.minFilter!==De?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function R(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),v.register(D,E,E)}function C(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function P(D){I(D.target)}function F(D){U(D.target)}function I(D){D.removeEventListener("dispose",P),C(D),H(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function U(D){D.removeEventListener("dispose",F),C(D),K(D)}function G(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):I(E))}p.clear(),u.clear()}function H(D){let E=n.get(D);if(E.__webglInit===void 0)return;let k=D.source,nt=g.get(k);if(nt){let tt=nt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(D),Object.keys(nt).length===0&&g.delete(k)}n.remove(D)}function B(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let k=D.source,nt=g.get(k);delete nt[E.__cacheKey],o.memory.textures--}function K(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let k=D.depthTexture;if(k&&k.renderTarget===D&&I(k),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=D.textures;for(let tt=0,lt=nt.length;tt<lt;tt++){let ft=n.get(nt[tt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(D)}let X=0;function Z(){X=0}function et(){return X}function ot(D){X=D}function Pt(){let D=X;return D>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function j(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ht(D,E){let k=n.get(D);if(D.isVideoTexture&&Oe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let nt=D.image;if(nt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,D,E);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function xt(D,E){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){we(k,D,E);return}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function Dt(D,E){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){we(k,D,E);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function z(D,E){let k=n.get(D);if(D.version>0&&k.__version!==D.version){Mn(k,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}let rt={[es]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},At={[Ae]:i.NEAREST,[ua]:i.NEAREST_MIPMAP_NEAREST,[Ac]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Lu]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},ut={[Ou]:i.NEVER,[Lc]:i.ALWAYS,[zu]:i.LESS,[Pc]:i.LEQUAL,[Gu]:i.EQUAL,[Fc]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function Bt(D,E){let k=E.magFilter,nt=E.minFilter;if(E.type===yn&&E.format!==ti&&E.format!==si&&t.has("OES_texture_float_linear")===!1&&((k!==Ae||nt!==Ae&&nt!==ua)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ae,nt=nt!==Ae&&nt!==De&&E.mipmaps.length>0?ua:Ae),i.texParameteri(D,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,rt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,At[k]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,At[nt]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ae||E.minFilter!==Ac&&E.minFilter!==Vn||E.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(D,E){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P),R(E));let nt=E.source,tt=g.get(nt);tt===void 0&&(tt={},g.set(nt,tt));let lt=j(E);if(lt!==D.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[lt].usedTimes++;let ft=tt[D.__cacheKey];ft!==void 0&&(tt[D.__cacheKey].usedTimes--,ft.usedTimes===0&&B(E)),D.__cacheKey=lt,D.__webglTexture=tt[lt].texture}return k}function Wt(D,E,k){return Math.floor(Math.floor(D/k)/E)}function Be(D,E,k,nt){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,k,nt,E.data);else{lt.sort((bt,L)=>bt.start-L.start);let ft=0;for(let bt=1;bt<lt.length;bt++){let L=lt[ft],$=lt[bt],it=L.start+L.count,at=Wt($.start,E.width,4),gt=Wt(L.start,E.width,4);$.start<=it+1&&at===gt&&Wt($.start+$.count-1,E.width,4)===at?L.count=Math.max(L.count,$.start+$.count-L.start):(++ft,lt[ft]=$)}lt.length=ft+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let bt=0,L=lt.length;bt<L;bt++){let $=lt[bt],it=Math.floor($.start/4),at=Math.ceil($.count/4),gt=it%E.width,_t=Math.floor(it/E.width),Nt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,Nt,st,k,nt,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function we(D,E,k){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=te(D,E),lt=E.source;e.bindTexture(nt,D.__webglTexture,i.TEXTURE0+k);let ft=n.get(lt);if(lt.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Xt=E.colorSpace===Wn?null:Kt.getPrimaries(E.colorSpace),Ct=E.colorSpace===Wn||st===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let q=y(E.image,!1,s.maxTextureSize);q=Lt(E,q);let ct=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),L=b(E.internalFormat,ct,bt,E.normalized,E.colorSpace,E.isVideoTexture);Bt(nt,E);let $,it=E.mipmaps,at=E.isVideoTexture!==!0,gt=ft.__version===void 0||tt===!0,_t=lt.dataReady,Nt=S(E,q);if(E.isDepthTexture)L=x(E.format===si,E.type),gt&&(at?e.texStorage2D(i.TEXTURE_2D,1,L,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ct,bt,null));else if(E.isDataTexture)if(it.length>0){at&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,bt,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ct,bt,$.data);E.generateMipmaps=!1}else at?(gt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,q.width,q.height),_t&&Be(E,q,ct,bt)):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ct,bt,q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){at&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,it[0].width,it[0].height,q.depth);for(let st=0,Xt=it.length;st<Xt;st++)if($=it[st],E.format!==sn)if(ct!==null)if(at){if(_t)if(E.layerUpdates.size>0){let Ct=Vc($.width,$.height,E.format,E.type);for(let vt of E.layerUpdates){let Yt=$.data.subarray(vt*Ct/$.data.BYTES_PER_ELEMENT,(vt+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,vt,$.width,$.height,1,ct,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,q.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,q.depth,0,$.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,q.depth,ct,bt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,q.depth,0,ct,bt,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],E.format!==sn?ct!==null?at?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,$.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ct,bt,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ct,bt,$.data)}else if(E.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,q.width,q.height,q.depth),_t)if(E.layerUpdates.size>0){let st=Vc(q.width,q.height,E.format,E.type);for(let Xt of E.layerUpdates){let Ct=q.data.subarray(Xt*st/q.data.BYTES_PER_ELEMENT,(Xt+1)*st/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,q.width,q.height,1,ct,bt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ct,bt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,q.width,q.height,q.depth,0,ct,bt,q.data);else if(E.isData3DTexture)at?(gt&&e.texStorage3D(i.TEXTURE_3D,Nt,L,q.width,q.height,q.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ct,bt,q.data)):e.texImage3D(i.TEXTURE_3D,0,L,q.width,q.height,q.depth,0,ct,bt,q.data);else if(E.isFramebufferTexture){if(gt)if(at)e.texStorage2D(i.TEXTURE_2D,Nt,L,q.width,q.height);else{let st=q.width,Xt=q.height;for(let Ct=0;Ct<Nt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,L,st,Xt,0,ct,bt,null),st>>=1,Xt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==st){st.appendChild(q),u.add(E),st.onpaint=Yt=>{let Fe=Yt.changedElements;for(let Pn of u)Fe.includes(Pn.image)&&(Pn.needsUpdate=!0)},st.requestPaint();return}let Xt;try{Xt=st.getElementImageDefaultSize(q)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;st.requestPaint();return}let Ct=Math.ceil(Xt.width),vt=Math.ceil(Xt.height);if(Ct===0||vt===0)return;(gt||D.__width!==Ct||D.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ct,D.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Ct,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&gt){let st=Vt(it[0]);e.texStorage2D(i.TEXTURE_2D,Nt,L,st.width,st.height)}for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,bt,$):e.texImage2D(i.TEXTURE_2D,st,L,ct,bt,$);E.generateMipmaps=!1}else if(at){if(gt){let st=Vt(q);e.texStorage2D(i.TEXTURE_2D,Nt,L,st.width,st.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,bt,q)}else e.texImage2D(i.TEXTURE_2D,0,L,ct,bt,q);A(E)&&E.mipmapsAutoUpdate===!0&&M(nt),ft.__version=lt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Mn(D,E,k){if(E.image.length!==6)return;let nt=te(D,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);let lt=n.get(tt);if(tt.version!==lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let ft=Kt.getPrimaries(Kt.workingColorSpace),Q=E.colorSpace===Wn?null:Kt.getPrimaries(E.colorSpace),q=E.colorSpace===Wn||ft===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,L=[];for(let vt=0;vt<6;vt++)!ct&&!bt?L[vt]=y(E.image[vt],!0,s.maxCubemapSize):L[vt]=bt?E.image[vt].image:E.image[vt],L[vt]=Lt(E,L[vt]);let $=L[0],it=r.convert(E.format,E.colorSpace),at=r.convert(E.type),gt=b(E.internalFormat,it,at,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Nt=lt.__version===void 0||nt===!0,st=tt.dataReady,Xt=S(E,$);Bt(i.TEXTURE_CUBE_MAP,E);let Ct;if(E.isDepthTexture){if(gt=x(E.format===si,E.type),Nt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,$.width,$.height,0,it,at,null)}else if(ct){_t&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,$.width,$.height);for(let vt=0;vt<6;vt++){Ct=L[vt].mipmaps;for(let Yt=0;Yt<Ct.length;Yt++){let Fe=Ct[Yt];E.format!==sn?it!==null?_t?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Fe.width,Fe.height,it,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Fe.width,Fe.height,0,Fe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Fe.width,Fe.height,it,at,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Fe.width,Fe.height,0,it,at,Fe.data)}}}else{if(Ct=E.mipmaps,_t&&Nt){Ct.length>0&&Xt++;let vt=Vt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(bt){_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,L[vt].width,L[vt].height,it,at,L[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,L[vt].width,L[vt].height,0,it,at,L[vt].data);for(let Yt=0;Yt<Ct.length;Yt++){let Pn=Ct[Yt].image[vt].image;_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,Pn.width,Pn.height,it,at,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,Pn.width,Pn.height,0,it,at,Pn.data)}}else{_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,at,L[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,it,at,L[vt]);for(let Yt=0;Yt<Ct.length;Yt++){let Fe=Ct[Yt];_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,it,at,Fe.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,it,at,Fe.image[vt])}}}A(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ye(D,E,k,nt,tt,lt){let ft=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),q=b(k.internalFormat,ft,Q,k.normalized,k.colorSpace),ct=n.get(E),bt=n.get(k);if(bt.__renderTarget=E,!ct.__hasExternalTextures){let L=Math.max(1,E.width>>lt),$=Math.max(1,E.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,q,L,$,E.depth,0,ft,Q,null):e.texImage2D(tt,lt,q,L,$,0,ft,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,bt.__webglTexture,0,be(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,bt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(D,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let nt=E.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,lt=x(E.stencilBuffer,tt),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),lt,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,D)}else{let nt=E.textures;for(let tt=0;tt<nt.length;tt++){let lt=nt[tt],ft=r.convert(lt.format,lt.colorSpace),Q=r.convert(lt.type),q=b(lt.internalFormat,ft,Q,lt.normalized,lt.colorSpace);dt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),q,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(D,E,k){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let lt=nt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),nt?z(E.depthTexture,0):ht(E.depthTexture,0);let ft=tt.__webglTexture,Q=be(E),q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ct=E.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ti)dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,q,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,q,ft,0);else if(E.depthTexture.format===si)dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,q,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(D){let E=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let nt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=nt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Xe(E.__webglFramebuffer[nt],D,nt);else D.texture.mipmaps.length>0?Xe(E.__webglFramebuffer[0],D,0):Xe(E.__webglFramebuffer,D,0);else if(k){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),In(E.__webglDepthbuffer[nt],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),In(E.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(D,E,k){let nt=n.get(D);E!==void 0&&ye(nt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pn(D)}function Sn(D){let E=D.texture,k=n.get(D),nt=n.get(E);D.addEventListener("dispose",F),R(D);let tt=D.textures,lt=D.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),lt){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let q=0;q<E.mipmaps.length;q++)k.__webglFramebuffer[Q][q]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Q=0,q=tt.length;Q<q;Q++){let ct=n.get(tt[Q]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&dt(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let q=tt[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let ct=r.convert(q.format,q.colorSpace),bt=r.convert(q.type),L=b(q.internalFormat,ct,bt,q.normalized,q.colorSpace,D.isXRRenderTarget===!0),$=be(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),In(k.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)ye(k.__webglFramebuffer[Q][q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,q);else ye(k.__webglFramebuffer[Q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Q=0,q=tt.length;Q<q;Q++){let ct=tt[Q],bt=n.get(ct),L=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(L=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),Bt(L,ct),ye(k.__webglFramebuffer,D,ct,i.COLOR_ATTACHMENT0+Q,L,0),A(ct)&&M(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,nt.__webglTexture),Bt(Q,E),E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)ye(k.__webglFramebuffer[q],D,E,i.COLOR_ATTACHMENT0,Q,q);else ye(k.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,Q,0);A(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&pn(D)}function O(D){let E=D.textures;for(let k=0,nt=E.length;k<nt;k++){let tt=E[k];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let lt=T(D),ft=n.get(tt).__webglTexture;e.bindTexture(lt,ft),M(lt),e.unbindTexture()}}}let En=[];function Me(D){if(D.samples>0){if(dt(D)===!1){let E=D.textures,k=D.width,nt=D.height,tt=i.COLOR_BUFFER_BIT,lt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(D),Q=E.length>1;if(Q)for(let ct=0;ct<E.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let bt=n.get(E[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,tt,i.NEAREST),l===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&En.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ct=0;ct<E.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let bt=n.get(E[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function be(D){return Math.min(s.maxSamples,D.samples)}function dt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Lt(D,E){let k=D.colorSpace,nt=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==cr&&k!==Wn&&(Kt.getTransfer(k)===ce?(nt!==sn||tt!==We)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",k)),E}function Vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Z,this.getTextureUnits=et,this.setTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=xt,this.setTexture3D=Dt,this.setTextureCube=z,this.rebindTextures=bn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=dt,this.dispose=G}function Rx(i,t){function e(n,s=Wn){let r,o=Kt.getTransfer(s);if(n===We)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===sn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===ma)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===ga)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===Br||n===Or||n===zr||n===Gr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===va||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Sa||n===Ea||n===Aa||n===wa||n===Vr||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Sa)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Aa)return r.COMPRESSED_R11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Ra||n===Da||n===Ia||n===Pa||n===Fa||n===La||n===Na||n===Ua||n===Ba||n===Oa||n===za||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===ka||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xa||n===Ya||n===Hr||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:Dx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,g=null,p=null,v=typeof XRWebGLBinding<"u",d=new nh,m={},y=e.getContextAttributes(),A=null,M=null,T=[],b=[],x=new Ht,S=null,R=null,C=new ln;C.viewport=new pe;let P=new ln;P.viewport=new pe;let F=[C,P],I=new la,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=T[j];return ht===void 0&&(ht=new Ls,T[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=T[j];return ht===void 0&&(ht=new Ls,T[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=T[j];return ht===void 0&&(ht=new Ls,T[j]=ht),ht.getHandSpace()};function H(j){let ht=b.indexOf(j.inputSource);if(ht===-1)return;let xt=T[ht];xt!==void 0&&(xt.update(j.inputSource,j.frame,c||o),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let j=0;j<T.length;j++){let ht=b[j];ht!==null&&(b[j]=null,T[j].disconnect(ht))}U=null,G=null,d.reset();for(let j in m)delete m[j];if(t.setRenderTarget(A),g=null,f=null,u=null,s=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Dt=null,z=null;y.depth&&(z=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?si:ti,Dt=y.stencil?as:Hn);let rt={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new xn(f.textureWidth,f.textureHeight,{format:sn,type:We,depthTexture:new _i(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new xn(g.framebufferWidth,g.framebufferHeight,{format:sn,type:We,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(j){for(let ht=0;ht<j.removed.length;ht++){let xt=j.removed[ht],Dt=b.indexOf(xt);Dt>=0&&(b[Dt]=null,T[Dt].disconnect(xt))}for(let ht=0;ht<j.added.length;ht++){let xt=j.added[ht],Dt=b.indexOf(xt);if(Dt===-1){for(let rt=0;rt<T.length;rt++)if(rt>=b.length){b.push(xt),Dt=rt;break}else if(b[rt]===null){b[rt]=xt,Dt=rt;break}if(Dt===-1)break}let z=T[Dt];z&&z.connect(xt)}}function X(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,xt=j.far;d.texture!==null&&(d.depthNear>0&&(ht=d.depthNear),d.depthFar>0&&(xt=d.depthFar)),I.near=P.near=C.near=ht,I.far=P.far=C.far=xt,(U!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,G=I.far),I.layers.mask=j.layers.mask|6,C.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Dt=j.parent,z=I.cameras;X(I,Dt);for(let rt=0;rt<z.length;rt++)X(z[rt],Dt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,I,Dt)};function Z(j,ht,xt){xt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ko*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let et=null;function ot(j,ht){if(h=ht.getViewerPose(c||o),p=ht,h!==null){let xt=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let Dt=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let ut=0;ut<xt.length;ut++){let Bt=xt[ut],te=null;if(g!==null)te=g.getViewport(Bt);else{let Be=u.getViewSubImage(f,Bt);te=Be.viewport,ut===0&&(t.setRenderTargetTextures(M,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(M))}let Wt=F[ut];Wt===void 0&&(Wt=new ln,Wt.layers.enable(ut),Wt.viewport=new pe,F[ut]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(te.x,te.y,te.width,te.height),ut===0&&(I.matrix.copy(Wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(Wt)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ut=u.getDepthInformation(xt[0]);ut&&ut.isValid&&ut.texture&&d.init(ut,s.renderState)}if(z&&z.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<xt.length;ut++){let Bt=xt[ut].camera;if(Bt){let te=m[Bt];te||(te=new vr,m[Bt]=te);let Wt=u.getCameraImage(Bt);te.sourceTexture=Wt}}}}for(let xt=0;xt<T.length;xt++){let Dt=b[xt],z=T[xt];Dt!==null&&z!==void 0&&z.update(Dt,ht,c||o)}et&&et(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Pt=new Sd;Pt.setAnimationLoop(ot),this.setAnimationLoop=function(j){et=j},this.dispose=function(){}}},Px=new oe,Fd=new Gt;Fd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Oc(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,y,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&g(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),p(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,y,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Je&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Je&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=t.get(m),A=y.envMap,M=y.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Fd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,y,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=A*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function g(d,m,y){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let y=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,t,e,n){let s={},r={};function o(y,A){let M=A.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,A){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",d));let T=A.program;n.updateUBOMapping(y,T);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let A=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,x=M.length;b<x;b++){let S=M[b];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],b,R,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,M,T){if(f(y,A,M,T)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let C=x[R],P=v(C,!0);u(C,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function f(y,A,M,T){let b=y.value,x=A+"_"+M;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let S=T[x],R=!1;for(let C=0;C<b.length;C++)g(b[C],S,C)===!0&&(R=!0);return R}return g(b,T,x)}function g(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let T=A[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let A=y.uniforms,M=0,T=16;for(let x=0,S=A.length;x<S;x++){let R=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,P=R.length;C<P;C++){let F=R[C],I=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(A[x])||Array.isArray(F.value),G=M;for(let B=0,K=I.length;B<K;B++){let X=I[B],Z=v(X,U),et=M%T,ot=et%Z.boundary,Pt=et+ot;M+=ot,Pt!==0&&T-Pt<Z.storage&&(M+=T-Pt),B===0&&(G=M),M+=Z.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=M%T;return b>0&&(M+=T-b),y.__size=M,y.__cache={},this}function v(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(y){let A=y.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Ux(){return ri===null&&(ri=new Gn(Nx,16,16,Vi,kn),ri.name="DFG_LUT",ri.minFilter=De,ri.magFilter=De,ri.wrapS=Qn,ri.wrapT=Qn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var tl=class{constructor(t={}){let{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:g=We}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=g,d=new Set([xa,ga,ma]),m=new Set([We,Hn,ks,as,fa,pa]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,F=null,I=null,U=null,G=null;this._outputColorSpace=Ye;let H=0,B=0,K=null,X=-1,Z=null,et=new pe,ot=new pe,Pt=null,j=new Ft(0),ht=0,xt=e.width,Dt=e.height,z=1,rt=null,At=null,ut=new pe(0,0,xt,Dt),Bt=new pe(0,0,xt,Dt),te=!1,Wt=new Pi,Be=new Jo,we=!1,Mn=!1,ye=new oe,In=new V,Xe=new pe,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Sn(){return K===null?z:1}let O=n;function En(w,N){return e.getContext(w,N)}let Me,be,dt,Oe,Lt,Vt,D,E,k,nt,tt,lt,ft,Q,q,ct,bt,L,$,it,at,gt,_t;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let N="webgl2";if(O=En(N,w),O===null)throw En(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ut("WebGLRenderer: "+w.message),w}function Nt(){Me=new Zg(O),Me.init(),at=new Rx(O,Me),be=new Ug(O,Me,t,at),dt=new Tx(O,Me),be.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),U=O.createFramebuffer(),G=O.createFramebuffer(),Oe=new $g(O),Lt=new fx,Vt=new Cx(O,Me,dt,Lt,be,at,Oe),D=new Yg(C),E=new Kp(O),gt=new Lg(O,E),k=new Jg(O,E,Oe,gt),nt=new Qg(O,k,E,gt,Oe),L=new jg(O,be,Vt),q=new Bg(Lt),tt=new dx(C,D,Me,be,gt,q),lt=new Fx(C,Lt),ft=new mx,Q=new Mx(Me),bt=new Fg(C,D,dt,nt,p,l),ct=new wx(C,nt,be),_t=new Lx(O,Oe,be,dt),$=new Ng(O,Me,Oe),it=new Kg(O,Me,Oe),Oe.programs=tt.programs,C.capabilities=be,C.extensions=Me,C.properties=Lt,C.renderLists=ft,C.shadowMap=ct,C.state=dt,C.info=Oe}v!==We&&(R=new t1(v,e.width,e.height,a,s,r));let st=new ih(C,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w===void 0||w===z||(z=w,this.setSize(xt,Dt,!1))},this.getSize=function(w){return w.set(xt,Dt)},this.setSize=function(w,N,J=!0){if(st.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=w,Dt=N,e.width=Math.floor(w*z),e.height=Math.floor(N*z),J===!0&&(e.style.width=w+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(xt*z,Dt*z).floor()},this.setDrawingBufferSize=function(w,N,J){xt=w,Dt=N,z=J,e.width=Math.floor(w*J),e.height=Math.floor(N*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===We){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,N,J,W){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,N,J,W),dt.viewport(et.copy(ut).multiplyScalar(Sn()).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,N,J,W){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,N,J,W),dt.scissor(ot.copy(Bt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(w){dt.setScissorTest(te=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){At=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,J=!0){let W=0;if(w){let Y=!1;if(K!==null){let pt=K.texture.format;Y=d.has(pt)}if(Y){let pt=K.texture.type,St=m.has(pt),mt=bt.getClearColor(),Mt=bt.getClearAlpha(),It=mt.r,Ot=mt.g,Jt=mt.b;St?(y[0]=It,y[1]=Ot,y[2]=Jt,y[3]=Mt,O.clearBufferuiv(O.COLOR,0,y)):(A[0]=It,A[1]=Ot,A[2]=Jt,A[3]=Mt,O.clearBufferiv(O.COLOR,0,A))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),bt.dispose(),ft.dispose(),Q.dispose(),Vt.dispose(),Lt.dispose(),D.dispose(),nt.dispose(),k.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",wh),st.removeEventListener("sessionend",Th),Zi.stop()};function Xt(w){w.preventDefault(),Uc("WebGLRenderer: Context Lost."),P=!0}function Ct(){Uc("WebGLRenderer: Context Restored."),P=!1;let w=Oe.autoReset,N=ct.enabled,J=ct.autoUpdate,W=ct.needsUpdate,Y=ct.type;Nt(),Oe.autoReset=w,ct.enabled=N,ct.autoUpdate=J,ct.needsUpdate=W,ct.type=Y}function vt(w){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let N=w.target;N.removeEventListener("dispose",Yt),Fe(N)}function Fe(w){Pn(w),Lt.remove(w)}function Pn(w){let N=Lt.get(w).programs;N!==void 0&&(N.forEach(function(J){tt.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,J,W,Y,pt){N===null&&(N=pn);let St=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=Hf(w,N,J,W,Y);dt.setMaterial(W,St);let Mt=J.index,It=1;if(W.wireframe===!0){if(Mt=k.getWireframeAttribute(J),Mt===void 0)return;It=2}let Ot=J.drawRange,Jt=J.attributes.position,wt=Ot.start*It,Zt=(Ot.start+Ot.count)*It;pt!==null&&(wt=Math.max(wt,pt.start*It),Zt=Math.min(Zt,(pt.start+pt.count)*It)),Mt!==null?(wt=Math.max(wt,0),Zt=Math.min(Zt,Mt.count)):Jt!=null&&(wt=Math.max(wt,0),Zt=Math.min(Zt,Jt.count));let Te=Zt-wt;if(Te<0||Te===1/0)return;gt.setup(Y,W,mt,J,Mt);let fe,de=$;if(Mt!==null&&(fe=E.get(Mt),de=it,de.setIndex(fe)),Y.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Sn()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(Y.isLine){let Qe=W.linewidth;Qe===void 0&&(Qe=1),dt.setLineWidth(Qe*Sn()),Y.isLineSegments?de.setMode(O.LINES):Y.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else Y.isPoints?de.setMode(O.POINTS):Y.isSprite&&de.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))de.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Qe=Y._multiDrawStarts,Et=Y._multiDrawCounts,an=Y._multiDrawCount,re=Mt?E.get(Mt).bytesPerElement:1,Ji=Lt.get(W).currentProgram.getUniforms();for(let qe=0;qe<an;qe++)Ji.setValue(O,"_gl_DrawID",qe),de.render(Qe[qe]/re,Et[qe])}else if(Y.isInstancedMesh)de.renderInstances(wt,Te,Y.count);else if(J.isInstancedBufferGeometry){let Qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,Qe);de.renderInstances(wt,Te,Et)}else de.render(wt,Te)};function Ah(w,N,J,W){F!==null&&w.isNodeMaterial&&F.setObject(W,w),we===!0&&q.setState(w,J,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,tr(w,N,W),w.side=Oi,w.needsUpdate=!0,tr(w,N,W),w.side=hn):tr(w,N,W)}this.compile=function(w,N,J=null){J===null&&(J=w),F!==null&&F.renderStart(w,N,J),b=Q.get(J),b.init(N),S.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Mn=this.localClippingEnabled,we=q.init(this.clippingPlanes,Mn),we===!0&&q.setGlobalState(this.clippingPlanes,N),F!==null&&ct.render(b.state.shadowsArray,J,N);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let mt=pt[St];Ah(mt,J,N,Y),W.add(mt)}else Ah(pt,J,N,Y),W.add(pt)}),b=S.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(w,N,J=null){let W=this.compile(w,N,J);return new Promise(Y=>{function pt(){if(W.forEach(function(St){let Mt=Lt.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(St)}),W.size===0){Y(w);return}setTimeout(pt,10)}Me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Rl=null;function Gf(w){Rl&&Rl(w)}function wh(){Zi.stop()}function Th(){Zi.start()}let Zi=new Sd;Zi.setAnimationLoop(Gf),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Rl=w,st.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},st.addEventListener("sessionstart",wh),st.addEventListener("sessionend",Th),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(w,N);let J=st.enabled===!0&&st.isPresenting===!0,W=R!==null&&(K===null||J)&&R.begin(C,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,K),b=Q.get(w,S.length),b.init(N),b.state.textureUnits=Vt.getTextureUnits(),S.push(b),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Be.setFromArrayCamera(N):Wt.setFromProjectionMatrix(ye,wn,N.reversedDepth),Mn=this.localClippingEnabled,we=q.init(this.clippingPlanes,Mn),T=ft.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&Dl(St,N,-1/0,C.sortObjects)}Dl(w,N,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&T.sort(rt,At),bn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,bn&&bt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),we===!0&&q.beginShadows();let Y=b.state.shadowsArray;if(ct.render(Y,w,N),we===!0&&q.endShadows(),(W&&R.hasRenderPass())===!1){let St=T.opaque,mt=T.transmissive;if(b.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(mt.length>0)for(let It=0,Ot=Mt.length;It<Ot;It++){let Jt=Mt[It];Rh(St,mt,w,Jt)}bn&&bt.render(w);for(let It=0,Ot=Mt.length;It<Ot;It++){let Jt=Mt[It];Ch(T,w,Jt,Jt.viewport)}}else mt.length>0&&Rh(St,mt,w,N),bn&&bt.render(w),Ch(T,w,N)}K!==null&&B===0&&(Vt.updateMultisampleRenderTarget(K),Vt.updateRenderTargetMipmap(K)),W&&R.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),gt.resetDefaultState(),X=-1,Z=null,S.pop(),S.length>0?(b=S[S.length-1],Vt.setTextureUnits(b.state.textureUnits),we===!0&&q.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function Dl(w,N,J,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let St=N.isArrayCamera?Be:Wt;if(!w.frustumCulled||w.intersectsFrustum(St)){W&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let mt=nt.update(w),Mt=w.material;Mt.visible&&T.push(w,mt,Mt,J,Xe.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let St=N.isArrayCamera?Be:Wt;if(!w.frustumCulled||w.intersectsFrustum(St)){let mt=nt.update(w),Mt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xe.copy(mt.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Mt)){let It=mt.groups;for(let Ot=0,Jt=It.length;Ot<Jt;Ot++){let wt=It[Ot],Zt=Mt[wt.materialIndex];Zt&&Zt.visible&&T.push(w,mt,Zt,J,Xe.z,wt,N)}}else Mt.visible&&T.push(w,mt,Mt,J,Xe.z,null,N)}}}let pt=w.children;for(let St=0,mt=pt.length;St<mt;St++)Dl(pt[St],N,J,W)}function Ch(w,N,J,W){let{opaque:Y,transmissive:pt,transparent:St}=w;b.setupLightsView(J),we===!0&&q.setGlobalState(C.clippingPlanes,J),W&&dt.viewport(et.copy(W)),Y.length>0&&to(Y,N,J),pt.length>0&&to(pt,N,J),St.length>0&&to(St,N,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Rh(w,N,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:wt?kn:We,minFilter:Vn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let pt=b.state.transmissionRenderTarget[W.id],St=W.viewport||et;pt.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(j),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),bn&&bt.render(J);let Ot=C.toneMapping;C.toneMapping=ii;let Jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),we===!0&&q.setGlobalState(C.clippingPlanes,W),to(w,J,W),Vt.updateMultisampleRenderTarget(pt),Vt.updateRenderTargetMipmap(pt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Zt=0,Te=N.length;Zt<Te;Zt++){let fe=N[Zt],{object:de,geometry:Qe,material:Et,group:an}=fe;if(Et.side===hn&&de.layers.test(W.layers)){let re=Et.side;Et.side=Je,Et.needsUpdate=!0,Dh(de,J,W,Qe,Et,an),Et.side=re,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Vt.updateMultisampleRenderTarget(pt),Vt.updateRenderTargetMipmap(pt))}C.setRenderTarget(mt,Mt,It),C.setClearColor(j,ht),Jt!==void 0&&(W.viewport=Jt),C.toneMapping=Ot}function to(w,N,J){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,pt=w.length;Y<pt;Y++){let St=w[Y],{object:mt,geometry:Mt,group:It}=St,Ot=St.material;Ot.allowOverride===!0&&W!==null&&(Ot=W),mt.layers.test(J.layers)&&Dh(mt,N,J,Mt,Ot,It)}}function Dh(w,N,J,W,Y,pt){F!==null&&Y.isNodeMaterial&&F.setObject(w,Y),w.onBeforeRender(C,N,J,W,Y,pt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(C,N,J,W,w,pt),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=Je,Y.needsUpdate=!0,C.renderBufferDirect(J,N,W,Y,w,pt),Y.side=Oi,Y.needsUpdate=!0,C.renderBufferDirect(J,N,W,Y,w,pt),Y.side=hn):C.renderBufferDirect(J,N,W,Y,w,pt),w.onAfterRender(C,N,J,W,Y,pt)}function Ih(w){let N=0;for(let J of w)J.texture!==null&&N++;return N}function tr(w,N,J){N.isScene!==!0&&(N=pn);let W=Lt.get(w),Y=b.state.lights,pt=b.state.shadowsArray,St=Y.state.version,mt=tt.getParameters(w,Y.state,pt,N,J,b.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(mt),It=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=D.get(w.envMap||W.environment,Ot),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Yt),It=new Map,W.programs=It,W.programVariants=new Map);let Jt=It.get(Mt);if(Jt!==void 0){if(W.currentProgram===Jt&&W.lightsStateVersion===St)return Fh(w,mt),Jt}else mt.uniforms=tt.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,J,mt),w.onBeforeCompile(mt,C),Jt=tt.acquireProgram(mt,Mt),It.set(Mt,Jt),W.uniforms=mt.uniforms;let wt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=q.uniform),Fh(w,mt),W.needsLights=Wf(w),W.lightsStateVersion=St,W.needsLights&&(wt.ambientLightColor.value=Y.state.ambient,wt.sunLights.value=Y.state.sun,wt.sunLightShadows.value=Y.state.sunShadow,wt.directionalLights.value=Y.state.directional,wt.directionalLightShadows.value=Y.state.directionalShadow,wt.spotLights.value=Y.state.spot,wt.spotLightShadows.value=Y.state.spotShadow,wt.rectAreaLights.value=Y.state.rectArea,wt.ltc_1.value=Y.state.rectAreaLTC1,wt.ltc_2.value=Y.state.rectAreaLTC2,wt.pointLights.value=Y.state.point,wt.pointLightShadows.value=Y.state.pointShadow,wt.hemisphereLights.value=Y.state.hemi,wt.sunShadowMatrix.value=Y.state.sunShadowMatrix,wt.sunShadowCascade.value=Y.state.sunShadowCascade,wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,wt.spotLightMatrix.value=Y.state.spotLightMatrix,wt.spotLightMap.value=Y.state.spotLightMap,wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Ih(b.state.lightProbeGridArray),W.currentProgram=Jt,W.uniformsList=null,Jt}function Vf(w,N,J,W,Y){let pt=Lt.get(w),St=pt.currentProgram.id+","+W+","+Y,mt=pt.programVariants.get(St);return mt===void 0?(mt=tr(w,N,J),pt.programVariants.set(St,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=Y),mt}function Ph(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Fh(w,N){let J=Lt.get(w);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Hf(w,N,J,W,Y){N.isScene!==!0&&(N=pn),Vt.resetTextureUnits();let pt=N.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,mt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=D.get(W.envMap||St,Mt),Ot=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Jt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!J.morphAttributes.position,Zt=!!J.morphAttributes.normal,Te=!!J.morphAttributes.color,fe=ii;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(fe=C.toneMapping);let de=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Qe=de!==void 0?de.length:0,Et=Lt.get(W),an=b.state.lights;if(we===!0&&(Mn===!0||w!==Z)){let ge=w===Z&&W.id===X;q.setState(W,w,ge)}let re=!1,Ji=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==an.state.version||Y.isBatchedMesh&&Et.batching===!1||!Y.isBatchedMesh&&Et.batching===!0||Y.isBatchedMesh&&Et.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Et.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Et.instancing===!1||!Y.isInstancedMesh&&Et.instancing===!0||Y.isSkinnedMesh&&Et.skinning===!1||!Y.isSkinnedMesh&&Et.skinning===!0||Y.isInstancedMesh&&Et.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Et.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Et.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Et.instancingMorph===!1&&Y.morphTexture!==null||Et.envMap!==It||W.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==q.numPlanes||Et.numIntersection!==q.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==Jt||Et.morphTargets!==wt||Et.morphNormals!==Zt||Et.morphColors!==Te||Et.morphTargetsCount!==Qe||Et.numLightProbeGrids!==Ih(b.state.lightProbeGridArray)?re=!0:(Et.outputColorSpace!==mt||Et.toneMapping!==fe)&&(Ji=!0):(re=!0,Et.__version=W.version);let qe=Et.currentProgram;(re===!0||Ji===!0)&&(qe=Ji===!0?Vf(W,N,Y,mt,fe):tr(W,N,Y),F&&W.isNodeMaterial&&F.onUpdateProgram(W,qe,Et));let eo=!1,Ai=!1,Ki=!1,ne=qe.getUniforms(),ke=Et.uniforms;if(dt.useProgram(qe.program)&&(eo=!0,Ai=!0,Ki=!0),W.id!==X&&(X=W.id,Ai=!0),eo||Z!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ne.setValue(O,"projectionMatrix",w.projectionMatrix),ne.setValue(O,"viewMatrix",w.matrixWorldInverse);let ze=ne.map.cameraPosition;ze!==void 0&&ze.setValue(O,In.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&ne.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ne.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Ai=!0,Ki=!0)}if(Et.needsLights&&(an.state.sunShadowMap.length>0&&ne.setValue(O,"sunShadowMap",an.state.sunShadowMap,Vt),an.state.directionalShadowMap.length>0&&ne.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,Vt),an.state.spotShadowMap.length>0&&ne.setValue(O,"spotShadowMap",an.state.spotShadowMap,Vt),an.state.pointShadowMap.length>0&&ne.setValue(O,"pointShadowMap",an.state.pointShadowMap,Vt)),Y.isSkinnedMesh){ne.setOptional(O,Y,"bindMatrix"),ne.setOptional(O,Y,"bindMatrixInverse");let ge=Y.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ne.setValue(O,"boneTexture",ge.boneTexture,Vt))}Y.isBatchedMesh&&(ne.setOptional(O,Y,"batchingTexture"),ne.setValue(O,"batchingTexture",Y._matricesTexture,Vt),ne.setOptional(O,Y,"batchingIdTexture"),ne.setValue(O,"batchingIdTexture",Y._indirectTexture,Vt),ne.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ne.setValue(O,"batchingColorTexture",Y._colorsTexture,Vt));let Fn=J.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&L.update(Y,J,qe),(Ai||Et.receiveShadow!==Y.receiveShadow)&&(Et.receiveShadow=Y.receiveShadow,ne.setValue(O,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Ux()),Ai){if(ne.setValue(O,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&kf(ke,Ki),pt&&W.fog===!0&&lt.refreshFogUniforms(ke,pt),lt.refreshMaterialUniforms(ke,W,z,Dt,b.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ge=M,ze=0;for(let Kn of b.state.lightProbeGridArray)Kn.texture!==null&&(ge.textures[ze]=Kn.texture,ge.min[ze]=Kn.boundingBox.min,ge.max[ze]=Kn.boundingBox.max,ge.resolution[ze]=Kn.resolution,ge.intensity[ze]=Kn.intensity,ze++);for(let Kn in ge)ge[Kn].length=ze;ke.probesSH.value=ge.textures,ke.probesMin.value=ge.min,ke.probesMax.value=ge.max,ke.probesResolution.value=ge.resolution,ke.probesIntensity.value=ge.intensity}Xs.upload(O,Ph(Et),ke,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xs.upload(O,Ph(Et),ke,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ne.setValue(O,"center",Y.center),ne.setValue(O,"modelViewMatrix",Y.modelViewMatrix),ne.setValue(O,"normalMatrix",Y.normalMatrix),ne.setValue(O,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let ge=W.uniformsGroups;for(let ze=0,Kn=ge.length;ze<Kn;ze++){let Nh=ge[ze];_t.update(Nh,qe),_t.bind(Nh,qe)}}return qe}function kf(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Wf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,N,J){let W=Lt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=N,Lt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let J=Lt.get(w);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,J=0){K=w,H=N,B=J;let W=null,Y=!1,pt=!1;if(w){let mt=Lt.get(w);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(w.viewport),ot.copy(w.scissor),Pt=w.scissorTest,dt.viewport(et),dt.scissor(ot),dt.setScissorTest(Pt),X=-1;return}else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Vt.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(mt.__boundDepthTexture!==Ot){if(Ot!==null&&Lt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let It=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[N])?W=It[N][J]:W=It[N],Y=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?W=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[J]:W=It,et.copy(w.viewport),ot.copy(w.scissor),Pt=w.scissorTest}else et.copy(ut).multiplyScalar(z).round(),ot.copy(Bt).multiplyScalar(z).round(),Pt=te;if(J!==0&&(W=I),dt.bindFramebuffer(O.FRAMEBUFFER,W)&&dt.drawBuffers(w,W),dt.viewport(et),dt.scissor(ot),dt.setScissorTest(Pt),Y){let mt=Lt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,J)}else if(pt){let mt=N;for(let Mt=0;Mt<w.textures.length;Mt++){let It=Lt.get(w.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,It.__webglTexture,J,mt)}}else if(w!==null&&J!==0){let mt=Lt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,J)}X=-1};function Lh(w){let N=Lt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=be.textureFormatReadable(w.format),N.__typeReadable=be.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,J,W,Y,pt,St,mt=0){if(!(w&&w.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);try{let Ot=w.textures[mt],Jt=Ot.format,wt=Ot.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Zt=Lh(Ot);if(Zt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&J>=0&&J<=w.height-Y&&O.readPixels(N,J,W,Y,at.convert(Jt),at.convert(wt),pt)}finally{dt.bindFramebuffer(O.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,N,J,W,Y,pt,St,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=w.width-W&&J>=0&&J<=w.height-Y){let It=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);let Ot=w.textures[mt],Jt=Ot.format,wt=Ot.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Zt=Lh(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(N,J,W,Y,at.convert(Jt),at.convert(wt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yu(O,fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Te),O.deleteSync(fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(w.image.width*W),pt=Math.floor(w.image.height*W),St=N!==null?N.x:0,mt=N!==null?N.y:0;Vt.setTexture2D(w,0),dt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,St,mt,Y,pt),dt.unbindTexture()},this.copyTextureToTexture=function(w,N,J=null,W=null,Y=0,pt=0){let St,mt,Mt,It,Ot,Jt,wt,Zt,Te,fe=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(J!==null)St=J.max.x-J.min.x,mt=J.max.y-J.min.y,Mt=J.isBox3?J.max.z-J.min.z:1,It=J.min.x,Ot=J.min.y,Jt=J.isBox3?J.min.z:0;else{let ne=Math.pow(2,-Y);St=Math.floor(w.width*ne),mt=Math.floor(w.height*ne),w.isDataArrayTexture?Mt=fe.depth:w.isData3DTexture?Mt=Math.floor(fe.depth*ne):Mt=1,It=0,Ot=0,Jt=0}W!==null?(wt=W.x,Zt=W.y,Te=W.z):(wt=0,Zt=0,Te=0);let de=at.convert(N.format),Qe=at.convert(N.type),Et;N.isData3DTexture?(Vt.setTexture3D(N,0),Et=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),Et=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),Et=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let an=dt.getParameter(O.UNPACK_ROW_LENGTH),re=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ji=dt.getParameter(O.UNPACK_SKIP_PIXELS),qe=dt.getParameter(O.UNPACK_SKIP_ROWS),eo=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,fe.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,It),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Jt);let Ai=w.isDataArrayTexture||w.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ne=Lt.get(w),ke=Lt.get(N),Fn=Lt.get(ne.__renderTarget),ge=Lt.get(ke.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Fn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ze=0;ze<Mt;ze++)Ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,Y,Jt+ze),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,pt,Te+ze)),O.blitFramebuffer(It,Ot,It+St,Ot+mt,wt,Zt,wt+St,Zt+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Lt.has(w)){let ne=Lt.get(w),ke=Lt.get(N);dt.bindFramebuffer(O.READ_FRAMEBUFFER,U),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Fn=0;Fn<Mt;Fn++)Ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.__webglTexture,Y,Jt+Fn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ne.__webglTexture,Y),Ki?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,pt,Te+Fn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,pt),Y!==0?O.blitFramebuffer(It,Ot,It+St,Ot+mt,wt,Zt,wt+St,Zt+mt,O.COLOR_BUFFER_BIT,O.NEAREST):Ki?O.copyTexSubImage3D(Et,pt,wt,Zt,Te+Fn,It,Ot,St,mt):O.copyTexSubImage2D(Et,pt,wt,Zt,It,Ot,St,mt);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Et,pt,wt,Zt,Te,St,mt,Mt,de,Qe,fe.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,pt,wt,Zt,Te,fe.width,fe.height,Mt,de,fe.data):O.texSubImage3D(Et,pt,wt,Zt,Te,St,mt,Mt,de,Qe,fe):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,wt,Zt,St,mt,de,Qe,fe.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,wt,Zt,fe.width,fe.height,de,fe.data):O.texSubImage2D(O.TEXTURE_2D,pt,wt,Zt,St,mt,de,Qe,fe);dt.pixelStorei(O.UNPACK_ROW_LENGTH,an),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ji),dt.pixelStorei(O.UNPACK_SKIP_ROWS,qe),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,eo),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),dt.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){H=0,B=0,K=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function Qt(i){let t=i>>>0||1,e=()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.r=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var ae={uRing:{value:1e4},uGate:{value:new Ht},uGlow:{value:0},uAOa:{value:null},uAOb:{value:null},uAOr:{value:[0,0,1,1]},uNight:{value:0},uSunC:{value:new Ft(1,1,1)},uTime:{value:0},uR:{value:1e4},uS:{value:1},uDir:{value:new Ht(1,0)},uNoise:{value:null},uSplat:{value:null},uSplatR:{value:[0,0,1,1]}};function Bx(i=256){let t=Qt(7),e=new Uint8Array(i*i),n=new Float32Array(i*i),s=1,r=0;for(let a=8;a<=128;a*=2){let l=new Float32Array(a*a).map(()=>t());for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*a,f=c/i*a,g=Math.floor(u),p=Math.floor(f),v=u-g,d=f-p;v=v*v*(3-2*v),d=d*d*(3-2*d);let m=l[p*a+g],y=l[p*a+(g+1)%a],A=l[(p+1)%a*a+g],M=l[(p+1)%a*a+(g+1)%a];n[c*i+h]+=s*(m+(y-m)*v+(A-m)*d+(m-y-A+M)*v*d)}r+=s,s*=.72}for(let a=0;a<e.length;a++)e[a]=Math.max(0,Math.min(255,(n[a]/r-.5)*2.2*127+127));let o=new Gn(e,i,i,Ws,We);return o.wrapS=o.wrapT=es,o.magFilter=De,o.minFilter=Vn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Ox(i=256){let t=i*2,e=new Float32Array(t*t),n=new Float32Array(t*t).fill(.86),s=Qt(21);function r(p,v,d,m,y,A,M,T){let b=Math.cos(y),x=Math.sin(y),S=Math.ceil(A)+1;for(let R=Math.floor(m-S);R<=m+S;R++)for(let C=Math.floor(d-S);C<=d+S;C++){if(C<1||R<1||C>=i-1||R>=i-1)continue;let P=C-d,F=R-m,I=(P*b+F*x)/A,U=(-P*x+F*b)/M;if(Math.abs(I)>1)continue;let G=Math.sin((I+1)*Math.PI/2)**.8,H=G-Math.abs(U);if(H<=-.12)continue;let B=Math.min(1,(H+.12)/.24),K=(R+v)*t+C+p;(B>.5||e[K]<B)&&(n[K]=T*(.9+.16*(Math.abs(U)<.1?1:.35))),e[K]=Math.max(e[K],B)}}for(let p=0;p<3;p++){let v=p%2*i,d=(p>>1)*i,m=74;for(let y=0;y<m;y++){let A=y/m,M=i*.4*Math.sqrt(1-A*.98)*s.r(.75,1.02),T=y*2.39996+s.r(-.3,.3);r(v,d,i/2+Math.cos(T)*M,i/2+Math.sin(T)*M,T+s.r(-.9,.9),i*s.r(.075,.12),i*s.r(.032,.046),s.r(.72,1))}}for(let p=0;p<30;p++){let v=p/29,d=i*(.04+.92*v),m=i*.42*Math.sin(Math.PI*(.16+.8*v))**.7;for(let y of[-1,1])r(i,i,i/2+y*m*.52,d+i*.03,y>0?.42:Math.PI-.42,m*.56,i*.017,.82+.16*((p+(y>0))%2))}for(let p=4;p<i-4;p++)for(let v=i/2-2;v<=i/2+2;v++)e[(p+i)*t+v+i]=1,n[(p+i)*t+v+i]=.95;let o=[],a=e,l=n,c=t,h=.5,u=(p,v)=>{let d=0;for(let m=0;m<p.length;m++)p[m]*v>h&&d++;return d/p.length},f=u(e,1);for(;;){let p=1;if(c<t){let A=.5,M=6;for(let T=0;T<12;T++)p=(A+M)/2,u(a,p)>f?M=p:A=p}let v=new Uint8Array(c*c*4);for(let A=0;A<c*c;A++){let M=Math.round(255*l[A]);v[A*4]=v[A*4+1]=v[A*4+2]=M,v[A*4+3]=Math.min(255,Math.round(255*a[A]*p))}if(o.push({data:v,width:c,height:c}),c===1)break;let d=c>>1,m=new Float32Array(d*d),y=new Float32Array(d*d);for(let A=0;A<d;A++)for(let M=0;M<d;M++){let T=A*2*c+M*2,b=A*d+M;m[b]=(a[T]+a[T+1]+a[T+c]+a[T+c+1])/4,y[b]=(l[T]+l[T+1]+l[T+c]+l[T+c+1])/4}a=m,l=y,c=d}let g=new Gn(o[0].data,t,t,sn,We);return g.mipmaps=o,g.generateMipmaps=!1,g.magFilter=De,g.minFilter=Vn,g.anisotropy=4,g.needsUpdate=!0,g}function zx(){let t=new Uint8Array(1024);for(let n=0;n<4;n++)for(let s=0;s<64;s++){let r=s/64,o=r<.1?168:r<.18?255:r<.22?232:244,a=(n*64+s)*4;t[a]=t[a+1]=t[a+2]=o,t[a+3]=255}let e=new Gn(t,64,4,sn,We);return e.wrapS=e.wrapT=es,e.magFilter=De,e.minFilter=Vn,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=Ye,e.needsUpdate=!0,e}var il=null;function rh(){return il||(il={noise:Bx(),leaf:Ox(),rib:zx()},ae.uNoise.value=il.noise),il}var oh=`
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
`,ah=`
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
`,Gx=`
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uGlow; uniform float uNight; uniform float uTime; uniform float uR; uniform float uS; uniform vec2 uDir; uniform vec3 uSunC;
uniform sampler2D uAOa; uniform sampler2D uAOb; uniform vec4 uAOr; uniform sampler2D uNoise; uniform sampler2D uSplat; uniform vec4 uSplatR;
varying vec3 vW; varying float vGrow;
#ifdef GROUND
varying float vKind;
#endif
`;function Xn(i,t,e={}){e.clip&&(i.alphaToCoverage=!0),i.defines={...i.defines||{},...e.ground?{GROUND:1}:{},...e.sway?{SWAY:1}:{},...e.clip?{CLIPR:1}:{},...e.foliage?{FOLIAGE:1}:{},...e.water?{WATER:1}:{},...e.glass?{GLASS:1}:{}},i.onBeforeCompile=s=>{for(let r in ae)s.uniforms[r]=ae[r];s.uniforms.uMode=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+oh+(e.ground?"attribute float aKind; varying float vKind;":"")).replace("#include <begin_vertex>",ah+(e.ground?"vKind = aKind;":"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Gx).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
        #endif`)};let n="k"+JSON.stringify(i.defines);return i.customProgramCacheKey=()=>n,i}function Ld(i,t={},e=null){let n=new Os({side:hn});return e&&(n.map=e,n.alphaTest=.5),t.sway&&(n.defines={SWAY:1}),n.onBeforeCompile=s=>{for(let r of["uRing","uGate","uTime","uS"])s.uniforms[r]=ae[r];s.uniforms.uMode=i,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+oh).replace("#include <begin_vertex>",ah)},n.customProgramCacheKey=()=>"d"+(e?1:0)+(t.sway?1:0),n}var Nd=new Map;function _(i,t=1){let e=i+"|"+t,n=Nd.get(e);return n||(n=new Ft(i),n.multiplyScalar(t),Nd.set(e,n)),n}var cs=class i{constructor(t,e,n){this.o=t,this.a=e,this.b=n}p(t,e){return[this.o[0]+t*this.a[0]+e*this.b[0],this.o[1]+t*this.a[1]+e*this.b[1]]}sub(t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),{a,b:l}=this;return new i(this.p(t,e),[r*a[0]+o*l[0],r*a[1]+o*l[1]],[-o*a[0]+r*l[0],-o*a[1]+r*l[1]])}},Vx=new cs([0,0],[1,0],[0,1]),ie=(i,t,e)=>new V(i,t,e),hs=class{constructor(t){this.c=t,this.f=Vx,this.buf={},this.pv=[0,0,0],this.trees=[],this.solids=[]}in(t,e){let n=this.f;return this.f=t,e(this),this.f=n,this}at(t,e,n,s){return this.in(this.f.sub(t,e,n),s)}w(t,e,n=0){let s=this.f.p(t,e);return ie(s[0]-this.c[0],n,-(s[1]-this.c[1]))}obj(t,e,n=0){let s=this.w(t,e);return this.pv=[s.x,s.z,n],this}b(t){return this.buf[t]||(this.buf[t]={p:[],n:[],c:[],t:[],v:[],k:[]})}tri(t,e,n,s,r,o=0){let a=this.b(t);for(let l=0;l<3;l++){a.p.push(e[l].x,e[l].y,e[l].z);let c=n[l]||n[0];a.n.push(c.x,c.y,c.z);let h=s[l]||s[0];a.c.push(h.r,h.g,h.b),a.t.push(r?r[l][0]:0,r?r[l][1]:0),a.v.push(...this.pv),a.k.push(o)}}face(t,e,n,s,r){let o=e.map(f=>this.w(f[0],f[1],f[2])),a=new V,l=new V;for(let f=1;f<o.length-1;f++)a.add(l.copy(o[f]).sub(o[0]).cross(ie(0,0,0).copy(o[f+1]).sub(o[0])));a.normalize();let c=this.w(s[0],s[1],s[2]||0),h=l.copy(o[0]).sub(c).dot(a)<0;h&&a.negate();let u=Array.isArray(n)?n:null;for(let f=1;f<o.length-1;f++){let g=h?[0,f+1,f]:[0,f,f+1];this.tri(t,g.map(p=>o[p]),[a],u?g.map(p=>u[p]):[n],r&&g.map(p=>r[p]))}return this}wall(t,e,n,s,r,o,a,l){let c=Math.hypot(n[0]-e[0],n[1]-e[1]);return this.face(t,[[e[0],e[1],s],[n[0],n[1],s],[n[0],n[1],r],[e[0],e[1],r]],o,[a[0],a[1],(s+r)/2],l?[[0,0],[c,0],[c,r-s],[0,r-s]]:null)}box(t,e,n,s,r,o,a={}){let l=a.y||0,c=l+r,h=a.mat||"m",u=a.top||o,f=n/2,g=s/2,p=[t,e,(l+c)/2],v=[[t-f,e-g],[t+f,e-g],[t+f,e+g],[t-f,e+g]];for(let d=0;d<4;d++)this.wall(h,v[d],v[(d+1)%4],l,c,o,p,a.ribs);return this.face(a.topMat||h,v.map(d=>[d[0],d[1],c]),u,p),(l>.05||a.bottom)&&this.face(h,v.map(d=>[d[0],d[1],l]),o,p),this}prism(t,e,n,s={}){let r=s.y||0,o=r+e,a=s.mat||"m",l=t.length,c=Fi.area(t.map(h=>new Ht(h[0],h[1])));if(e>.001)for(let h=0;h<l;h++){let u=t[h],f=t[(h+1)%l],g=(u[0]+f[0])/2,p=(u[1]+f[1])/2,v=Math.hypot(f[0]-u[0],f[1]-u[1])||1,d=c>0?1:-1,m=(f[1]-u[1])/v*d,y=-(f[0]-u[0])/v*d;this.wall(s.sideMat||a,u,f,r,o,s.side||n,[g-m,p-y])}return this.patch(t,o,s.top||n,{mat:s.topMat||a,kind:s.kind,holes:s.holes}),this}patch(t,e,n,s={}){let r=t.map(h=>new Ht(h[0],h[1])),o=(s.holes||[]).map(h=>h.map(u=>new Ht(u[0],u[1])));Fi.area(r)<0&&r.reverse(),o.forEach(h=>{Fi.area(h)>0&&h.reverse()});let a=r.concat(...o),l=[ie(0,1,0)],c=Array.isArray(n)?n:[n];for(let h of Fi.triangulateShape(r,o)){let u=h.map(f=>this.w(a[f].x,a[f].y,e));ie(0,0,0).copy(u[1]).sub(u[0]).cross(ie(0,0,0).copy(u[2]).sub(u[0])).y<0&&(u=[u[0],u[2],u[1]]),this.tri(s.mat||"gnd",u,l,c,null,s.kind||0)}return this}strip(t,e,n,s,r={}){let o=t.length,a=[],l=[],c=e/2;for(let h=0;h<o;h++){let u=t[h],f=t[Math.max(0,h-1)],g=t[Math.min(o-1,h+1)],p=g[0]-f[0],v=g[1]-f[1],d=Math.hypot(p,v)||1;p/=d,v/=d;let m=1;if(h>0&&h<o-1){let y=u[0]-f[0],A=u[1]-f[1],M=Math.hypot(y,A)||1;m=1/Math.max(.5,Math.abs((y*p+A*v)/M))}a.push([u[0]-v*c*m,u[1]+p*c*m]),l.push([u[0]+v*c*m,u[1]-p*c*m])}if(r.h){for(let h=0;h<o-1;h++)this.prism([a[h],a[h+1],l[h+1],l[h]],r.h,s,{y:n,mat:r.mat,top:r.top});return this}for(let h=0;h<o-1;h++)this.patch([a[h],a[h+1],l[h+1],l[h]],n,s,r);return this}gable(t,e,n,s,r,o,a={}){let l=a.axis==="u"?(F,I)=>[t+I,e+F]:(F,I)=>[t+F,e+I],c=a.axis==="u"?s:n,h=a.axis==="u"?n:s,u=c/2,f=h/2,g=a.over??.6,p=a.overEnd??g,v=a.th??.16,d=a.wall||_("#F7F5F0"),m=a.roof||_("#4A4D52"),y=a.wallMat||"m",A=a.roofMat||"r",M=a.y||0,T=[t,e,(r+M)/2],b=(F,I,U)=>[...l(F,I),U];if(a.walls!==!1){this.wall(y,l(-u,-f),l(-u,f),M,r,d,T,a.wallRibs),this.wall(y,l(u,-f),l(u,f),M,r,d,T,a.wallRibs);for(let F of[-1,1])this.face(a.endMat||y,[b(-u,F*f,M),b(u,F*f,M),b(u,F*f,r),b(0,F*f,o-v),b(-u,F*f,r)],a.end||d,T)}let x=(o-r)/u,S=u+g,R=r-x*g,C=f+p,P=Math.hypot(S,o-R);for(let F of[-1,1]){let I=[b(0,-C,o),b(0,C,o),b(F*S,C,R),b(F*S,-C,R)],U=I.map(B=>[B[0],B[1],B[2]-v]),G=[...l(F*S*.4,0),r-40],H=[[0,0],[2*C,0],[2*C,P],[0,P]];if(a.vary){let B=Math.max(2,Math.round(2*C/(a.sheet||3))),K=Qt(Math.round(Math.abs(t*7+e*13))+(F>0?5:9)+B);for(let X=0;X<B;X++){let Z=X/B,et=(X+1)/B,ot=(Pt,j,ht)=>[0,1,2].map(xt=>Pt[xt]+(j[xt]-Pt[xt])*ht);this.face(A,[ot(I[0],I[1],Z),ot(I[0],I[1],et),ot(I[3],I[2],et),ot(I[3],I[2],Z)],K.pick(a.vary),G,[[Z,0],[et,0],[et,P],[Z,P]].map(Pt=>[Pt[0]*2*C/(a.rib||.9),Pt[1]]))}}else this.face(A,I,m,G,H.map(B=>[B[0]/(a.rib||.9),B[1]]));this.face("m",U,a.soffit||_("#CFC9BE"),[...l(F*S*.4,0),o+40]),this.face("m",[I[3],I[2],U[2],U[3]],a.edge||m,[...l(0,0),R]);for(let B of[0,1])this.face("m",[I[B],I[B?2:3],U[B?2:3],U[B]],a.edge||m,[...l(F*S/2,0),(o+R)/2])}return this}hip(t,e,n,s,r,o,a={}){let l=a.over??.5,c=n/2+l,h=s/2+l,u=a.th??.14,f=Math.max(0,h-c),g=Math.max(0,c-h),p=a.roof,v=[t,e,r-40],d=[[t-c,e-h,r],[t+c,e-h,r],[t+c,e+h,r],[t-c,e+h,r]],m=[t-g,e-f,o],y=[t+g,e+f,o],A=a.roofMat||"m";f>0?(this.face(A,[d[0],d[1],m],p,v),this.face(A,[d[1],d[2],y,m],p,v),this.face(A,[d[2],d[3],y],p,v),this.face(A,[d[3],d[0],m,y],p,v)):(this.face(A,[d[0],d[1],y,m],p,v),this.face(A,[d[1],d[2],y],p,v),this.face(A,[d[2],d[3],m,y],p,v),this.face(A,[d[3],d[0],m],p,v));for(let M=0;M<4;M++){let T=d[M],b=d[(M+1)%4];this.face("m",[T,b,[b[0],b[1],r-u],[T[0],T[1],r-u]],a.edge||p,[t,e,r])}return this.face("m",d.map(M=>[M[0],M[1],r-u]),a.soffit||_("#CFC9BE"),[t,e,r+40]),this}tunnel(t,e,n,s,r,o,a,l={}){let h=[];for(let g=0;g<=9;g++){let p=Math.PI*g/9;h.push([-Math.cos(p)*n/2,o+Math.sin(p)*(r-o)])}let u=[[-n/2,0],...h,[n/2,0]],f=l.mat||"f";for(let g=0;g<u.length-1;g++)this.face(f,[[t+u[g][0],e-s/2,u[g][1]],[t+u[g+1][0],e-s/2,u[g+1][1]],[t+u[g+1][0],e+s/2,u[g+1][1]],[t+u[g][0],e+s/2,u[g][1]]],a,[t,e,o*.6]);for(let g of[-1,1])this.face(f,u.map(p=>[t+p[0],e+g*s/2,p[1]]),a,[t,e,o*.6]);for(let g=0;g<=Math.round(s/4);g++){let p=e-s/2+g*s/Math.round(s/4);for(let v=1;v<u.length-2;v++){let d=u[v],m=u[v+1],y=.05;this.face("m",[[t+d[0]*1.006,p-y,d[1]+.02],[t+m[0]*1.006,p-y,m[1]+.02],[t+m[0]*1.006,p+y,m[1]+.02],[t+d[0]*1.006,p+y,d[1]+.02]],l.hoop||_("#F4F4F0"),[t,e,0])}}return this}cyl(t,e,n,s,r,o,a,l={}){let c=l.n||14,h=l.mat||"m",u=this.w(t,e),f=[];for(let p=0;p<=c;p++){let v=p/c*Math.PI*2;f.push([Math.cos(v),Math.sin(v)])}let g=(n-s)/Math.max(.01,o-r);for(let p=0;p<c;p++){let[v,d]=f[p],[m,y]=f[p+1],A=ie(v,g,d).normalize(),M=ie(m,g,y).normalize(),T=ie(u.x+v*n,r,u.z+d*n),b=ie(u.x+m*n,r,u.z+y*n),x=ie(u.x+m*s,o,u.z+y*s),S=ie(u.x+v*s,o,u.z+d*s);this.tri(h,[T,x,b],[A,M,M],[a]),this.tri(h,[T,S,x],[A,A,M],[a]),s>.01&&l.cap!==!1&&this.tri(h,[ie(u.x,o,u.z),x,S].map(R=>R),[ie(0,1,0)],[l.top||a])}return this}bar(t,e,n,s,r="m"){let o=this.w(...t),a=this.w(...e),l=ie(0,0,0).copy(a).sub(o).normalize(),c=Math.abs(l.y)>.9?ie(1,0,0):ie(0,1,0),h=ie(0,0,0).copy(l).cross(c).normalize().multiplyScalar(n/2),u=ie(0,0,0).copy(h).cross(l).normalize().multiplyScalar(n/2),f=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([g,p])=>ie(0,0,0).addScaledVector(h,g).addScaledVector(u,p));for(let g=0;g<4;g++){let p=(g+1)%4,v=ie(0,0,0).copy(f[g]).add(f[p]).normalize(),d=[o.clone().add(f[g]),o.clone().add(f[p]),a.clone().add(f[p]),a.clone().add(f[g])],m=ie(0,0,0).copy(d[1]).sub(d[0]).cross(ie(0,0,0).copy(d[2]).sub(d[0])).dot(v)<0;this.tri(r,m?[d[0],d[2],d[1]]:[d[0],d[1],d[2]],[v],[s]),this.tri(r,m?[d[0],d[3],d[2]]:[d[0],d[2],d[3]],[v],[s])}return this}tree(t,e,n,s=1,r,o=0){let a=this.w(e,n,o);return this.trees.push({type:t,x:a.x,y:o,z:a.z,s,tint:r}),this}glow(t,e,n,s=.12,r=.6){let o=this.w(t,e,s),a=this.b("glow"),l=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[c,h]of l)a.p.push(o.x+c*n,s,o.z+h*n),a.n.push(0,1,0),a.c.push(r,.7*r,.36*r),a.t.push(c,h),a.v.push(...this.pv),a.k.push(0);return this}build(t,{env:e,clip:n=!1,foliage:s=1,name:r=""}={}){let o=rh(),a=new pi;a.name=r;let l={m:()=>Xn(new Ze({vertexColors:!0,roughness:.86,metalness:0}),t,{clip:n}),r:()=>Xn(new Ze({vertexColors:!0,roughness:.52,metalness:.08,map:o.rib}),t,{clip:n}),g:()=>Xn(new Ze({vertexColors:!0,roughness:.12,metalness:0,envMap:e,envMapIntensity:1.25}),t,{clip:n,glass:!0}),w:()=>Xn(new Ze({vertexColors:!0,roughness:.08,metalness:0,envMap:e,envMapIntensity:.85}),t,{clip:n,water:!0}),f:()=>Xn(new Ze({vertexColors:!0,roughness:.32,metalness:0,transparent:!0,opacity:.5,side:hn,depthWrite:!1,envMap:e,envMapIntensity:.5,emissive:new Ft("#F3E7A6"),emissiveIntensity:0}),t,{clip:n}),gnd:()=>Xn(new Ze({vertexColors:!0,roughness:.95,metalness:0}),t,{clip:n,ground:!0}),e:()=>Xn(new Ze({vertexColors:!0,roughness:.6,emissive:new Ft("#FFB765"),emissiveIntensity:0}),t,{clip:n})};for(let h in this.buf){let u=this.buf[h],f=new nn;f.setAttribute("position",new jt(u.p,3)),f.setAttribute("normal",new jt(u.n,3)),f.setAttribute("color",new jt(u.c,3)),(h==="r"||h==="glow")&&f.setAttribute("uv",new jt(u.t,2)),h==="gnd"&&f.setAttribute("aKind",new jt(u.k,1)),f.setAttribute("aPv",new jt(u.v,3));let g;h==="glow"?(g=new Ce(f,Hx(t)),g.renderOrder=3):(g=new Ce(f,l[h]()),g.receiveShadow=h!=="f",g.castShadow=h!=="gnd"&&h!=="w"&&h!=="f",g.castShadow&&(g.customDepthMaterial=Ld(t)),h==="f"&&(g.renderOrder=2)),g.frustumCulled=!1,g.name=r+":"+h,a.add(g)}let c={};for(let h of this.trees)(c[h.type]||(c[h.type]=[])).push(h);for(let h in c)for(let u of Xx(h)){let f=c[h],g=u.leaf?Xn(new Ze({vertexColors:!0,map:o.leaf,alphaTest:.5,alphaToCoverage:!0,side:hn,roughness:.92,blending:Fr,blendSrc:zi,blendDst:ha,blendSrcAlpha:zi,blendDstAlpha:zi}),t,{clip:n,foliage:!0,sway:!0}):Xn(new Ze({vertexColors:!0,roughness:.95}),t,{clip:n}),p=new ns(u.geo,g,f.length),v=new oe,d=new dn,m=Qt(f.length*131+h.length),y=ie(0,1,0);f.forEach((A,M)=>{let T=A.s*m.r(.92,1.08);d.setFromAxisAngle(y,m()*6.283),v.compose(ie(A.x,A.y,A.z),d,ie(T,T*m.r(.92,1.1),T)),p.setMatrixAt(M,v),p.setColorAt(M,u.leaf?(A.tint||ki[h.replace(/^\w+-/,"")]||ki.broad)[Math.floor(m()*3)]:A.tint&&A.tint.trunk||_("#7C6650"))}),p.castShadow=p.receiveShadow=!0,p.customDepthMaterial=Ld(t,u.leaf?{sway:!0}:{},u.leaf?o.leaf:null),p.frustumCulled=!1,p.name=r+":tree:"+h+(u.leaf?":leaf":":trunk"),a.add(p)}return a}};function Hx(i){let t=new xi({vertexColors:!0,transparent:!0,depthWrite:!1,side:hn,blending:Fr,blendSrc:zi,blendDst:zi});return t.onBeforeCompile=e=>{for(let n of["uRing","uGate","uTime","uNight","uS"])e.uniforms[n]=ae[n];e.uniforms.uMode=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+oh+"varying vec2 vq;").replace("#include <begin_vertex>",ah+"vq = uv;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq; uniform float uNight; varying float vGrow;`).replace("#include <opaque_fragment>",`float gr = clamp(1. - length(vq), 0., 1.); outgoingLight *= gr * gr * uNight * .85 * clamp(vGrow, 0., 1.);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"glow",t}var Hi=(...i)=>i.map(t=>_(t)),ki={broad:Hi("#5F8A45","#55803F","#6B954C"),round:Hi("#6E9A4C","#7AA653","#648F47"),tall:Hi("#4F7B42","#5A8648","#47723C"),palm:Hi("#6F9A4F","#7BA556","#658F48"),bush:Hi("#6B9449","#7CA453","#5D8743"),fruit:Hi("#5C8C40","#679748","#548239"),flower:Hi("#D98AA6","#E7A3B6","#F1E4DE")};ki.ctx=Object.assign(Hi("#C3CCB0","#CDD4BC","#B9C4A5"),{trunk:_("#D6CDBC")});var sh={};function Zr(i,t,e,n,s={}){let r=Qt(n),o=[],a=[],l=[],c=[],h=i.reduce((b,x)=>b+x[3]*x[3],0),u=1e9,f=-1e9,g=0,p=0;i.forEach(b=>{u=Math.min(u,b[1]-b[3]),f=Math.max(f,b[1]+b[3])});let v=(u+f)/2,d=ie(0,0,0),m=ie(0,0,0),y=ie(0,0,0),A=ie(0,0,0),M=ie(0,0,0),T=ie(0,0,0);for(let b=0;b<t;b++){let x=r()*h,S=i[0];for(let z of i)if(x-=z[3]*z[3],x<=0){S=z;break}let R=r.r(-.55,1),C=r()*6.283,P=Math.sqrt(1-R*R);d.set(Math.cos(C)*P,R,Math.sin(C)*P);let F=S[3]*r.r(.68,1),I=S[0]+d.x*F,U=S[1]+d.y*F*(s.flat||.82),G=S[2]+d.z*F;m.copy(d).add(ie(r.r(-.7,.7),r.r(-.5,.9),r.r(-.7,.7))).normalize(),y.set(-m.z,0,m.x),y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize(),A.copy(m).cross(y);let H=r()*6.283,B=Math.cos(H),K=Math.sin(H),X=e*r.r(.78,1.2)/2,Z=Math.floor(r()*3),et=Z%2*.5,ot=(Z>>1)*.5,Pt=(F/S[3]-.68)/.32,j=(U-u)/(f-u),ht=(.62+.42*Math.pow(Math.max(0,j),.8))*(.8+.22*Pt)*r.r(.9,1.1),xt=s.soft?.72+.3*ht:ht,Dt=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[z,rt]of Dt){let At=z*B-rt*K,ut=z*K+rt*B;M.set(I+(y.x*At+A.x*ut)*X,U+(y.y*At+A.y*ut)*X,G+(y.z*At+A.z*ut)*X),o.push(M.x,M.y,M.z),T.set(M.x-g,(M.y-v)*1.1+.25*(f-u),M.z-p).normalize().multiplyScalar(.72).addScaledVector(d,.45).normalize(),a.push(T.x,T.y,T.z),l.push(xt,xt,xt),c.push(et+(z+1)/4,ot+(rt+1)/4)}}return lh(o,a,l,c)}function lh(i,t,e,n){let s=new nn;return s.setAttribute("position",new jt(i,3)),s.setAttribute("normal",new jt(t,3)),s.setAttribute("color",new jt(e,3)),n&&s.setAttribute("uv",new jt(n,2)),s}function kx(i,t=6){let e=[],n=[],s=[];for(let r of i)for(let o=0;o<r.length-1;o++){let a=r[o],l=r[o+1];for(let c=0;c<t;c++){let h=c/t*6.2832,u=(c+1)/t*6.2832,f=(d,m)=>[d[0]+Math.cos(m)*d[3],d[1],d[2]+Math.sin(m)*d[3]],g=d=>[Math.cos(d),.1,Math.sin(d)],p=[f(a,h),f(l,u),f(a,u),f(a,h),f(l,h),f(l,u)],v=[g(h),g(u),g(u),g(h),g(h),g(u)];for(let d=0;d<6;d++){e.push(...p[d]),n.push(...v[d]);let m=.72+.28*Math.min(1,p[d][1]/1.5);s.push(m,m,m)}}}return lh(e,n,s)}function Wx(i,t){let e=Qt(t),n=[],s=[],r=[],o=[],a=13;for(let l=0;l<a;l++){let c=l/a*6.283+e.r(-.15,.15),h=l%3===0?.95:l%3===1?.5:.12,u=e.r(2.5,3),f=5,g=.62,p=Math.cos(c),v=Math.sin(c),d=0,m=i,y=h,A=[];for(let M=0;M<=f;M++){A.push([d,m]);let T=u/f,b=Math.atan(y);d+=Math.cos(b)*T,m+=Math.sin(b)*T,y-=.42}for(let M=0;M<f;M++)for(let T of[-1,1]){let[b,x]=A[M],[S,R]=A[M+1],C=.5+M/f*.5,P=.5+(M+1)/f*.5,F=.24,I=[p*b,x,v*b],U=[p*S,R,v*S],G=[I[0]-v*g*T,x-F,I[2]+p*g*T],H=[U[0]-v*g*T,R-F,U[2]+p*g*T],B=.75+T*.25,K=[[I,.75,C],[U,.75,P],[H,B,P],[I,.75,C],[H,B,P],[G,B,C]],X=.78+.3*(M/f)*e.r(.8,1);for(let[Z,et,ot]of K)n.push(...Z),s.push(p*.35,.93,v*.35),r.push(X,X,X),o.push(et,ot)}}return lh(n,s,r,o)}function Xx(i){if(sh[i])return sh[i];let t=i.replace(/^(ctx|lo|xlo|cxl)-/,""),e=i===t?"":i.split("-")[0],n={"":1,ctx:.42,lo:.3,xlo:.13,cxl:.13}[e],s=h=>Math.round(h*1.55*n),r=h=>h*{"":.84,ctx:1.12,lo:1.26,xlo:1.85,cxl:1.85}[e],o=e[0]==="c"?{soft:1}:{},a=e[1]==="l"||e[0]==="x",l=(h,u)=>kx(a?[h[0].filter((f,g,p)=>g===0||g===p.length-1)]:h,a?3:u),c;return t==="broad"?c=[{leaf:1,geo:Zr([[0,5.1,0,2.5],[1.9,4.5,.4,1.9],[-1.7,4.6,.9,1.9],[.3,4.4,-1.9,1.9],[-.5,4.3,1.9,1.7],[.2,6.5,.1,1.7]],s(190),r(1.75),11,o)},{geo:l([[[0,0,0,.27],[.05,1.4,.02,.2],[.02,3.2,0,.15]],[[.04,2,0,.12],[1.1,3.8,.2,.06]],[[.04,2.3,0,.12],[-1,3.9,.5,.06]],[[.04,2.5,0,.1],[.2,4,-1.1,.05]]])}]:t==="tall"?c=[{leaf:1,geo:Zr([[0,5.2,0,1.9],[.9,6.6,.3,1.7],[-.8,7.2,-.4,1.7],[.1,8.7,.1,1.5],[.2,4,.9,1.4],[-.4,4.2,-1,1.4]],s(180),r(1.6),12,o)},{geo:l([[[0,0,0,.24],[0,3,0,.17],[0,7,0,.07]]])}]:t==="round"||t==="flower"?c=[{leaf:1,geo:Zr([[0,2.7,0,1.35],[.6,2.3,.3,1],[-.5,2.4,.4,1],[0,2.3,-.6,1]],s(96),r(1.15),13,o)},{geo:l([[[0,0,0,.12],[0,1.8,0,.08]]],5)}]:t==="fruit"?c=[{leaf:1,geo:Zr([[0,2.5,0,1.75],[.7,2.2,.5,1.25],[-.8,2.3,-.4,1.25]],s(110),r(1.3),14,o)},{geo:l([[[0,0,0,.15],[0,1.4,0,.1]]],5)}]:t==="bush"?c=[{leaf:1,geo:Zr([[0,.55,0,.85],[.5,.5,.2,.6],[-.45,.5,-.25,.62]],s(44),r(1),15,o)}]:c=[{leaf:1,geo:Wx(6.2,16)},{geo:l([[[0,0,0,.24],[.06,1,0,.16],[.12,3.4,0,.13],[0,6.25,0,.12]]],7)}],sh[i]=c}kt.tonemapping_pars_fragment=kt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { c *= toneMappingExposure; float p = max( c.r, max( c.g, c.b ) ); if ( p < .72 ) return c; float n = 1. - .0784 / ( p + .28 - .72 ); c *= n / p; float g = 1. - 1. / ( .18 * ( p - n ) + 1. ); return mix( c, vec3( n ), g ); }");var rl=Math.PI/180,ch=(i,t,e)=>Math.min(e,Math.max(t,i)),Tn=(i,t,e)=>i+(t-i)*e,Yx=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function Zx(i,t,e,n){let s=Math.floor((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-Date.UTC(i.getFullYear(),0,0))/864e5),r=2*Math.PI/365*(s-1+(t-12)/24),o=.006918-.399912*Math.cos(r)+.070257*Math.sin(r)-.006758*Math.cos(2*r)+907e-6*Math.sin(2*r)-.002697*Math.cos(3*r)+.00148*Math.sin(3*r),a=229.18*(75e-6+.001868*Math.cos(r)-.032077*Math.sin(r)-.014615*Math.cos(2*r)-.040849*Math.sin(2*r)),l=((t*60+a+4*n-420)/4-180)*rl,c=e*rl;return{el:Math.asin(Math.sin(c)*Math.sin(o)+Math.cos(c)*Math.cos(o)*Math.cos(l)),az:Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(o)*Math.cos(c))+Math.PI}}var sl=[{e:-10,sun:"#A9BEF2",si:.62,sky:"#5A72B4",gr:"#363A55",hi:1.25,b0:"#0B1B3C",b1:"#1A3364",n:1,ex:1.2},{e:-4,sun:"#C3B4DC",si:.5,sky:"#7F8CC4",gr:"#6A6480",hi:1.3,b0:"#1C2F5F",b1:"#454F80",n:1,ex:1.12},{e:-1.4,sun:"#E0AFAE",si:.6,sky:"#A6A2C8",gr:"#9A8088",hi:1.4,b0:"#2E4274",b1:"#665F86",n:.9,ex:1.06},{e:.2,sun:"#FF9A5C",si:1.4,sky:"#CDB9CB",gr:"#BD9A8C",hi:1.5,b0:"#D6BFC4",b1:"#F7D3B2",n:.6,ex:1.03},{e:3.5,sun:"#FFA45E",si:2.5,sky:"#D6C6CF",gr:"#C6A893",hi:1.45,b0:"#DDCBC4",b1:"#FAE0BE",n:.34,ex:1.02},{e:12,sun:"#FFCB8E",si:3.1,sky:"#D3DBEA",gr:"#C4B49D",hi:1.2,b0:"#EBDFCF",b1:"#FAF1E0",n:0,ex:1},{e:34,sun:"#FFF0DA",si:3.5,sky:"#DFE9F6",gr:"#D2C6B0",hi:1.32,b0:"#EEE8DC",b1:"#FBFAF6",n:0,ex:1}].map(i=>({...i,sun:new Ft(i.sun),sky:new Ft(i.sky),gr:new Ft(i.gr),c0:new Ft(i.b0),c1:new Ft(i.b1)})),ol=class{constructor(t){this.o=t;let{canvas:e,site:n}=t;this.site=n,this.P=n.PLOT;let s=this.r=new tl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.keep});s.shadowMap.enabled=!0,s.shadowMap.type=ss,s.shadowMap.autoUpdate=!1,s.toneMapping=Lr,s.setClearColor(0,0),this.scene=new Ns,this.cam=new ln(26,1,40,1600),this.sun=new Pr(16777215,3),this.hemi=new Rr(16777215,16777215,1),this.scene.add(this.sun,this.sun.target,this.hemi),this.sun.castShadow=!0;let r=this.P.R,o=this.K=r/170,a=this.sun.shadow;a.mapSize.set(t.shadow||2048,t.shadow||2048),a.radius=t.shadow>2048?3.2:2.4,a.bias=-8e-4,a.normalBias=.14*o,ae.uS.value=o;let l=a.camera;l.left=l.bottom=-r,l.right=l.top=r,l.near=r*1.4,l.far=r*4,l.updateProjectionMatrix();let c=this.P.dir||[1,0];ae.uDir.value.set(c[0],c[1]);let[h,u]=this.P.center,f=this.P.gate;ae.uGate.value.set(f[0]-h,-(f[1]-u)),ae.uR.value=r,this.maxRing=0;for(let[y,A]of n.outline)this.maxRing=Math.max(this.maxRing,Math.hypot(y-f[0],A-f[1]));this.maxRing+=40*o,rh(),this.white=Ud(255),ae.uAOa.value=ae.uAOb.value=this.white,ae.uSplat.value=Ud(110);let g=n.aoRect;ae.uAOr.value=[g[0],g[1],1/g[2],1/g[2]];let p=n.splatRect;p&&(ae.uSplatR.value=[p[0],p[1],1/p[2],1/p[3]]),this.env=this.makeEnv(),this.ao={},this.groups=[],this.modes=[],this.state=0,this.tr=null,this.t=9.5,this.date=t.date||new Date,this.th=2.1,this.ph=1,this.zoom=1,this.tgt=new V(0,0,0),this.go=null,this.base={d:700,x:0,y:0},this.w=this.h=100,this.auto=!t.still,this.sway=this.swT=this.swA=0,this.vx=0;let v=this.bg=new Ce(new Li(2,2),new _n({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new Ft},b:{value:new Ft},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 q;uniform vec3 a,b;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float t=smoothstep(0.,1.,q.y);vec3 c=mix(b,a,t);c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}"}));v.frustumCulled=!1,v.renderOrder=-10,this.scene.add(v),this.buildContext(),this.ensure(0),this.groups[0].visible=!0,this.labels=[].map.call(t.root?t.root.querySelectorAll("[data-at]"):[],y=>{let[A,M,T]=y.getAttribute("data-at").split(",").map(Number);return{el:y,m:y.getAttribute("data-mode").split(" "),p:new V(A-h,T||0,-(M-u)),on:!1}}),this.markLabels(),this.north=t.root&&t.root.querySelector(".l3d-north svg");let d=1+(n.splat&&!t.noAO?1:0),m=()=>{!--d&&t.onReady&&t.onReady()};this.setTime(this.t),this.loadAO(0,m),n.splat&&!t.noAO&&this.tex(n.splat,y=>{y.colorSpace=Ye,ae.uSplat.value=y,this.dirty(),m()})}tex(t,e){new Tr().load(this.o.assets+t,n=>{n.colorSpace=Wn,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,e(n)})}loadAO(t,e){let n=this.site.keys[t];if(this.ao[n]){e&&e();return}if(this.o.noAO){this.ao[n]=this.white,e&&e();return}this.tex(this.site.aoFile(n),s=>{this.ao[n]=s,this.state===t&&!this.tr&&(ae.uAOa.value=ae.uAOb.value=s),this.dirty(),e&&e()})}makeEnv(){let t=new Ns,e=new _n({side:Je,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float h=normalize(d).y;vec3 c=h>0.?mix(vec3(.96,.93,.87),vec3(.42,.60,.86),pow(h,.55)):mix(vec3(.80,.76,.68),vec3(.55,.52,.47),pow(-h,.5));c+=vec3(1.,.9,.7)*1.6*pow(max(0.,dot(normalize(d),normalize(vec3(.5,.55,.6)))),40.);gl_FragColor=vec4(c,1.);}"});t.add(new Ce(new Er(50,32,16),e));let n=new Ys(this.r),s=n.fromScene(t,0,1,100).texture;return n.dispose(),s}buildContext(){let t={value:0},e=this.P,n=new hs(e.center);this.site.context(n);let s=n.build(t,{env:this.env,clip:!0,name:"ctx"});this.ctxGroup=s,this.scene.add(s);let r=e.R,o=this.K,a=new Ce(new yr(r,r-1.2*o,7*o,160,1,!0),new Ze({color:"#E5DCCB",roughness:.9}));a.position.y=-3.5*o-.02,a.receiveShadow=!1,this.scene.add(a);let l=this.rim=new Ce(new Ar(r+.05*o,.62*o,8,220),new Ze({color:"#C9A45C",roughness:.34,metalness:.55,envMap:this.env,envMapIntensity:1.1}));l.rotation.x=Math.PI/2,l.position.y=-.1*o,this.scene.add(l);let c=this.under=new Ce(new Li(r*3.1,r*3.1),new xi({transparent:!0,depthWrite:!1,toneMapped:!1}));c.material.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq=uv;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vq;`).replace("#include <opaque_fragment>","float d=length(vq-.5)*2.*1.55;float a=(1.-smoothstep(.80,1.5,d));gl_FragColor=vec4(diffuse,a*a*.34);")},c.material.color.set("#5b4c37"),c.rotation.x=-Math.PI/2,c.position.y=-7.4*o,c.renderOrder=-2,this.scene.add(c);let h=new hs(e.center),u=this.site.outline,f=u.length,g=_("#CDA04C"),p=_("#E2B964");for(let T=0;T<f;T++){let b=(this.site.frontEdge+T)%f,x=T===0,S=u[b],R=u[(b+1)%f],C=(x?1.3:.62)*o,P=x?.24:this.site.wallTop||2.2,F=Math.hypot(R[0]-S[0],R[1]-S[1]),I=(R[0]-S[0])/F,U=(R[1]-S[1])/F,G=Math.ceil(F/(3*o)),H=C/2;for(let B=0;B<G;B++){let K=B/G*F-(B?0:H),X=(B+1)/G*F+(B===G-1?H:0),Z=(et,ot)=>[S[0]+I*et-U*ot,S[1]+U*et+I*ot];h.patch([Z(K,-H),Z(X,-H),Z(X,H),Z(K,H)],P,x?p:g,{mat:"line"})}}this.line=new Ce(Bd(h.buf.line),new xi({vertexColors:!0,toneMapped:!1})),this.line.renderOrder=1,this.scene.add(this.line);let v=new hs([0,0]);this.site.car(v,0,0,0,"#FFFFFF"),v.patch([[-2.4,-1.05],[2.4,-1.05],[2.4,1.05],[-2.4,1.05]],.03,_("#A79F92"),{mat:"m"});let d=Bd(v.buf.m),m=Xn(new Ze({vertexColors:!0,roughness:.4}),t,{clip:!0}),y=["#FFFFFF","#F2F0EA","#4A4E55","#D9D6CF","#8C2F2C","#FFFFFF","#6B7A88"],A=Qt(77);this.traffic=[];for(let T of this.site.traffic||[]){let b=Jx(T.path);for(let x=0;x<T.n;x++){let S=T.off[x%T.off.length];this.traffic.push({path:b,off:S,dir:S>=0?1:-1,s:A()*b.L,v:A.r(T.v[0],T.v[1])})}}let M=this.cars=new ns(d,m,Math.max(1,this.traffic.length));M.frustumCulled=!1,M.receiveShadow=!0,M.visible=this.traffic.length>0,this.traffic.forEach((T,b)=>M.setColorAt(b,new Ft(y[b%y.length]))),this.moveCars(0),this.scene.add(M)}lineAt(t){let e=this.line.geometry.attributes.position.count/6;this.line.geometry.setDrawRange(0,Math.round(e*t)*6),this.dirty()}moveCars(t){let e=new oe,n=new dn,s=new V(0,1,0),r=new V(1,1,1),[o,a]=this.P.center;this.traffic.forEach((l,c)=>{l.s=(l.s+t*l.v)%l.path.L;let h=l.dir>0?l.s:l.path.L-l.s,[u,f,g,p]=l.path.at(h),v=u-p*l.off-o,d=f+g*l.off-a;n.setFromAxisAngle(s,Math.atan2(p*l.dir,g*l.dir)),e.compose(new V(v,.1,-d),n,r),this.cars.setMatrixAt(c,e)}),this.cars.instanceMatrix.needsUpdate=!0}ensure(t){if(this.groups[t])return this.groups[t];let e=this.modes[t]={value:0},n=new hs(this.P.center);this.site.states[t](n);let s=n.build(e,{env:this.env,name:this.site.keys[t]});return s.visible=!1,this.scene.add(s),this.groups[t]=s,this.night!=null&&this.dimAll(),s}show(t,e){if(t===this.state&&!this.tr||(this.tr&&this.finish(),t===this.state))return;let n=this.state,s=t;this.ensure(s);let r=()=>{this.state=s,ae.uAOa.value=this.ao[this.site.keys[n]]||this.white,ae.uAOb.value=this.ao[this.site.keys[s]]||this.white,this.modes[n].value=-1,this.modes[s].value=1,this.groups[s].visible=!0,ae.uRing.value=0,this.tr={a:n,b:s,t:0},this.markLabels(),e&&this.finish(),this.dirty()};if(this.loadAO(s,r),this.touched=!1,this.auto=!this.o.still,!e){let o=this.state;this.state=s;let a=this.view(s);this.frameUp2(a,o)}}frameUp2(t,e){let n={...this.base},s=this.th+this.swA,r=this.ph,o=this.zoom,a=this.tgt.x,l=this.tgt.z;this.go={},this.frameUp();let c=this.base;this.base=n,this.state=e,this.th=s,this.sway=0,this.swT=0,this.swA=0,this.ph=r,this.zoom=o,this.tgt.set(a,0,l),this.fly(t,2.3),this.go.base=[n,c]}finish(){let t=this.tr;t&&(this.groups[t.a].visible=!1,this.modes[t.a].value=0,this.modes[t.b].value=0,ae.uRing.value=1e4,ae.uGlow.value=0,ae.uAOa.value=ae.uAOb.value,this.tr=null,this.r.shadowMap.needsUpdate=!0)}fly(t,e=2.2){let n=t.th??this.th;for(;n-this.th>Math.PI;)n-=2*Math.PI;for(;n-this.th<-Math.PI;)n+=2*Math.PI;this.go={t:0,d:e,a:[this.th,this.ph,this.zoom,this.tgt.x,this.tgt.z],b:[n,t.ph??this.ph,t.zoom??1,t.x??0,t.z??0]},this.dirty()}setTime(t){this.t=t;let e=Zx(this.date,t,this.P.lat,this.P.lon),n=e.el/rl,s=0;for(;s<sl.length-2&&n>sl[s+1].e;)s++;let r=sl[s],o=sl[s+1],a=ch((n-r.e)/(o.e-r.e),0,1),l=f=>r[f].clone().lerp(o[f],a),c=f=>Tn(r[f],o[f],a);this.sun.color.copy(l("sun")),this.sun.intensity=c("si"),this.hemi.color.copy(l("sky")),this.hemi.groundColor.copy(l("gr")),this.hemi.intensity=c("hi"),this.r.toneMappingExposure=c("ex"),ae.uNight.value=c("n"),ae.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let h=e.el,u=e.az;if(n<1.2){let f=ch((1.2-n)/4,0,1);h=Tn(Math.max(e.el,.05),.75,f)}h=Math.max(h,.055),this.sun.position.set(Math.sin(u)*Math.cos(h),Math.sin(h),-Math.cos(u)*Math.cos(h)).multiplyScalar(this.P.R*2.7),this.night=ae.uNight.value,this.dimAll(),this.bg.material.uniforms.a.value.copy(l("c0")).convertLinearToSRGB(),this.bg.material.uniforms.b.value.copy(l("c1")).convertLinearToSRGB(),this.under.material.opacity=1,this.under.material.color.set(n>0?"#5b4c37":"#050c1e"),this.r.shadowMap.needsUpdate=!0,this.o.onTone&&this.o.onTone({top:"#"+l("c0").getHexString(),bottom:"#"+l("c1").getHexString(),dark:n<-.55,el:n}),this.dirty()}dimAll(){this.scene.traverse(t=>{var n;let e=t.material;e&&(t.name.endsWith(":e")&&(e.emissiveIntensity=this.night*2.4),t.name.endsWith(":f")&&(e.emissiveIntensity=this.night*.62),e.envMap&&((n=e.userData).env??(n.env=e.envMapIntensity),e.envMapIntensity=e.userData.env*(1-.86*this.night)))})}resize(t,e,n,s){this.w=t,this.h=e,this.free=s||{x0:0,y0:0,x1:t,y1:e},this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.frameUp(),this.dirty()}wide(){let t=this.free;return t.wide?1:ch(((t.x1-t.x0)/(t.y1-t.y0)-1.02)/.42,0,1)}view(t){let e=this.site.views[t],n=this.wide(),s=e.tall,r=e.wide;return{th:Tn(s.th,r.th,n),ph:Tn(s.ph,r.ph,n),zoom:1,x:0,z:0}}frameUp(){let t=this.free,e=this.w,n=this.h,s=this.wide(),r=this.view(this.state),o=this.P.R,[a,l]=this.P.center,c={x:(t.x0+t.x1)/e-1,y:1-(t.y0+t.y1)/n,w:(t.x1-t.x0)/e*2,h:(t.y1-t.y0)/n*2},h=[];for(let d=0;d<28;d++){let m=d/28*6.2832;h.push(new V(Math.cos(m)*o,2,Math.sin(m)*o))}let u=this.site.outline.map(([d,m])=>new V((d-a)*1.045,3,-(m-l)*1.045)),f=(d,m)=>{let y=700,A=null,M=new V;this.cam.projectionMatrix.identity(),this.cam.updateProjectionMatrix();for(let T=0;T<7;T++){this.eye(r.th,r.ph,y,0,0);let b=9,x=-9,S=9,R=-9;for(let P of d)M.copy(P).project(this.cam),b=Math.min(b,M.x),x=Math.max(x,M.x),S=Math.min(S,M.y),R=Math.max(R,M.y);A=[(b+x)/2,(S+R)/2];let C=Math.max((x-b)/(c.w*m),(R-S)/(c.h*m));if(y*=C,Math.abs(C-1)<.002)break}return{d:y,x:c.x-A[0],y:c.y-A[1]}},g=s<1?f(u,.95):null,p=s>0?f(h,.985):null,v=g&&p?{d:Math.exp(Tn(Math.log(g.d),Math.log(p.d),s)),x:Tn(g.x,p.x,s),y:Tn(g.y,p.y,s)}:g||p;this.base=v,!this.touched&&!this.go&&(this.th=r.th,this.ph=r.ph,this.zoom=1,this.tgt.set(0,0,0))}eye(t,e,n,s,r){let o=Math.sin(e),a=Math.cos(e);this.cam.position.set(s+n*o*Math.sin(t),n*a,r+n*o*Math.cos(t)),this.cam.near=Math.max(4,n*a*.35,n-this.P.R*2.7),this.cam.far=n+this.P.R*3.8,this.cam.updateProjectionMatrix(),this.cam.lookAt(s,0,r),this.cam.updateMatrixWorld()}place(){this.eye(this.th+this.swA,this.ph,this.base.d/this.zoom,this.tgt.x,this.tgt.z);let t=1/Math.max(1,this.zoom),e=this.cam.projectionMatrix.elements;e[8]-=this.base.x*(.35+.65*t),e[9]-=this.base.y*(.35+.65*t),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}pick(t,e){let n=new V(t/this.w*2-1,1-e/this.h*2,.5).unproject(this.cam).sub(this.cam.position);if(n.y>-1e-4)return null;let s=-this.cam.position.y/n.y;return{x:this.cam.position.x+n.x*s,z:this.cam.position.z+n.z*s}}markLabels(){let t=this.site.keys[this.state];this.labels.forEach(e=>{let n=e.m.includes("all")||e.m.includes(this.dims?"dim":t);n!==e.on&&(e.on=n,e.el.classList.toggle("on",n))}),this.spreadNow=!0}spread(){this.spreadNow=!1;let t=[],e=this.labels.filter(n=>n.on&&!n.out&&n.x!=null).sort((n,s)=>s.y-n.y);for(let n of e){let s=n.w||(n.w=n.el.firstElementChild.offsetWidth),r=0;for(let o=0;o<5;o++){let a=n.y-40-r,l=t.find(c=>Math.abs(c.x-n.x)<(c.w+s)/2+6&&Math.abs(c.c-a)<32);if(!l)break;r=n.y-40-l.c+32.5}r=Math.round(r),t.push({x:n.x,w:s,c:n.y-40-r}),n.up!==r&&(n.up=r,n.el.style.setProperty("--l",r+"px"))}}setDims(t){this.dims=t,this.line.visible=!0,this.markLabels(),this.dirty()}dirty(){this.need=!0,this.onNeed&&this.onNeed()}frame(t,e=!0){let n=!1;if(ae.uTime.value+=t,this.tr){let r=this.tr;r.t=Math.min(1,r.t+t/2.5);let o=1-(1-r.t)**1.7;ae.uRing.value=o*(this.maxRing+36*this.K),ae.uGlow.value=Math.min(1,r.t*8)*(1-r.t**4),this.r.shadowMap.needsUpdate=!0,r.t>=1&&this.finish(),n=!0}if(this.go){let r=this.go;r.t=Math.min(1,r.t+t/r.d);let o=Yx(r.t),a=l=>Tn(r.a[l],r.b[l],o);if(this.th=a(0),this.ph=a(1),this.zoom=Math.exp(Tn(Math.log(r.a[2]),Math.log(r.b[2]),o)),this.tgt.set(a(3),0,a(4)),r.base){let[l,c]=r.base;this.base={d:Math.exp(Tn(Math.log(l.d),Math.log(c.d),o)),x:Tn(l.x,c.x,o),y:Tn(l.y,c.y,o)}}r.t>=1&&(this.go=null),n=!0}Math.abs(this.vx)>1e-4&&!this.drag&&(this.th+=this.vx*t,this.vx*=Math.exp(-t*4.2),n=!0);let s=this.auto&&!this.drag&&!this.go&&e?1:0;if(this.sway+=(s-this.sway)*Math.min(1,t*.9),s&&(this.swT+=t),this.swA=this.sway*.17*Math.sin(this.swT*.24),e&&(this.moveCars(t),n=!0),this.place(),this.r.render(this.scene,this.cam),this.need=!1,this.labels.length){let r=new V;for(let o of this.labels){if(!o.on)continue;r.copy(o.p).project(this.cam);let a=(r.x+1)/2*this.w,l=(1-r.y)/2*this.h,c=r.z>1||a<4||a>this.w-4||l<this.free.y0+44||l>this.free.y1+30;o.el.classList.toggle("off",c),o.el.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,o.x=a,o.y=l,o.out=c}(this.spreadNow||(this.nf=(this.nf||0)+1)%14===0)&&this.spread()}return this.north&&(this.north.style.transform=`rotate(${((this.th+this.swA)/rl).toFixed(1)}deg)`),n}};function Ud(i){let t=new Gn(new Uint8Array([i,128,i,255]),1,1,sn);return t.magFilter=t.minFilter=De,t.needsUpdate=!0,t}function Bd(i){let t=new nn;return t.setAttribute("position",new jt(i.p,3)),t.setAttribute("normal",new jt(i.n,3)),t.setAttribute("color",new jt(i.c,3)),t}function Jx(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{L:t[t.length-1],at(e){let n=1;for(;n<t.length-1&&t[n]<e;)n++;let s=i[n-1],r=i[n],o=t[n]-t[n-1],a=(e-t[n-1])/o;return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,(r[0]-s[0])/o,(r[1]-s[1])/o]}}}function he(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Kx(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/(n*n+s*s||1)));return Math.hypot(i[0]-t[0]-r*n,i[1]-t[1]-r*s)}var on=(i,t,e)=>{let n=1e9;for(let s=0;s<t.length-(e?0:1);s++)n=Math.min(n,Kx(i,t[s],t[(s+1)%t.length]));return n};function ue(i,t,e,n,s){let r=[],o=0;for(;r.length<e&&o++<e*40;){let a=[i.r(t[0],t[2]),i.r(t[1],t[3])];s(a)&&(r.some(l=>Math.hypot(l[0]-a[0],l[1]-a[1])<n)||r.push(a))}return r}function qt(i,t,e=0,n=0){let s=[],r=n;for(let o=0;o<i.length-1;o++){let[a,l]=[i[o],i[o+1]],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=(l[0]-a[0])/c,u=(l[1]-a[1])/c,f=r;for(;f<c;f+=t)s.push([a[0]+h*f-u*e,a[1]+u*f+h*e,h,u]);r=f-c}return s}var Ne=(i,t,e,n,s=1,r=30,o=.16)=>{let a=Qt(s),l=a()*6,c=a()*6;return Array.from({length:r},(h,u)=>{let f=u/r*Math.PI*2,g=1+o*Math.sin(2*f+l)+o*.6*Math.sin(3*f+c);return[i+Math.cos(f)*e*g,t+Math.sin(f)*n*g]})},Ue=(i,t,e,n=36)=>Array.from({length:n},(s,r)=>[i+Math.cos(r/n*6.28319)*e,t+Math.sin(r/n*6.28319)*e]),He=(i,t=6)=>{let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=c*c,u=h*c;e.push([0,1].map(f=>.5*(2*r[f]+(o[f]-s[f])*c+(2*s[f]-5*r[f]+4*o[f]-a[f])*h+(3*r[f]-s[f]-3*o[f]+a[f])*u)))}}return e.push(i[i.length-1]),e},Ke=(i,t)=>{let e=i.length,n=i.reduce((r,o,a)=>r+o[0]*i[(a+1)%e][1]-i[(a+1)%e][0]*o[1],0),s=n>0?1:-1;return i.map((r,o)=>{let a=i[(o+e-1)%e],l=i[(o+1)%e],c=(g,p)=>{let v=Math.hypot(p[0]-g[0],p[1]-g[1]);return[-(p[1]-g[1])/v*s,(p[0]-g[0])/v*s]},h=c(a,r),u=c(r,l),f=t/Math.max(.35,1+h[0]*u[0]+h[1]*u[1]);return[r[0]+(h[0]+u[0])*f,r[1]+(h[1]+u[1])*f]})};function Tt(i,t,e,n,s="#F2F2F0",r){i.at(t,e,n,o=>{let a=_("#23262B"),l=_(s),c=.3;if(r){o.box(-.4,0,4.6,2.1,2.5,_("#F3F2EE"),{y:.75}),o.box(2.75,0,1.5,2,1.9,l,{y:.45}),o.box(3.35,0,.35,1.8,.75,a,{y:1.5});for(let p of[-1.8,2.6])for(let v of[-1,1])o.box(p,v*.92,.85,.28,.85,a);return}o.box(0,0,4.35,1.78,.62,l,{y:c});let h=[[-1.55,.92],[-1,1.42],[.55,1.42],[1.25,.92]],u=.8,f=.68,g=h.map(([p,v])=>[p,v>1?f:u,v]);for(let p of[-1,1])o.face("m",g.map(([v,d,m])=>[v,p*d,m]),a,[0,0,1]);for(let p=0;p<3;p++)o.face("m",[[g[p][0],-g[p][1],g[p][2]],[g[p+1][0],-g[p+1][1],g[p+1][2]],[g[p+1][0],g[p+1][1],g[p+1][2]],[g[p][0],g[p][1],g[p][2]]],p===1?l:a,[0,0,.5]);for(let p of[-1.35,1.35])for(let v of[-1,1])o.box(p,v*.82,.62,.2,.6,a)})}var zd="#93B269",Gd="#E9E1D2",Re="#B98C62",me="#F8F6F1",ee="#A77B53",un="#3E4247",_e="#2C3B44";function al(i,t,e,n,s){i.obj(t,e),i.box(t,e,n+1.6,s+1.6,.22,_("#F1ECE1")),i.patch([[t-n/2,e-s/2],[t+n/2,e-s/2],[t+n/2,e+s/2],[t-n/2,e+s/2]],.24,_("#2F98AB"),{mat:"w"})}function Yn(i,t,e,n,s,r){i.obj(t,e),i.prism(Ne(t,e,n+.9,s+.9,r),.14,_("#D9CFB8"),{mat:"m",topMat:"gnd",y:0}),i.patch(Ne(t,e,n,s,r),.17,_("#3E716C"),{mat:"w"})}function Vd(i,t,e,n){i.at(t,e,n,s=>{s.box(0,0,1.9,.7,.32,_("#FBFAF6"),{y:.12}),s.box(-.75,0,.5,.7,.55,_("#FBFAF6"),{y:.3})})}function ai(i,t,e,n="#FBF8F0"){i.obj(t,e),i.box(t,e,.1,.1,2.5,_("#CFC9BE")),i.cyl(t,e,1.7,.05,2.4,3.05,_(n),{n:8,cap:!1})}function Cn(i,t,e,n,s){i.obj(t,e),i.box(t,e,n,s,.35,_(Re));for(let r of[-1,1])for(let o of[-1,1])i.box(t+r*(n/2-.35),e+o*(s/2-.35),.24,.24,2.9,_(ee));i.hip(t,e,n,s,2.9,4.9,{roof:_(un),over:.8,edge:_("#2F3236"),soffit:_(ee)}),i.glow(t,e,6)}function Ie(i,t,e){i.obj(t,e),i.box(t,e,.12,.12,.75,_("#4A4D50")),i.box(t,e,.22,.22,.2,_("#FFE9C4"),{y:.75,mat:"e"}),i.glow(t,e,3.6,.12,.26)}function Zn(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=s.w||9,a=s.d||13.5,l=_(me),c=_(s.roof||un);r.obj(0,0),r.box(-.8,0,o+4.2,a+1.6,.35,_("#E7DFD0")),r.box(-o/2-1.5,0,2.7,a-1,.4,_(Re)),r.gable(0,0,o,a,3.5,6.3,{axis:"v",y:.35,wall:l,roof:c,over:1,overEnd:.8,soffit:_(ee),edge:_("#2F3236")}),r.box(-o/2-.02,.4,.12,a-3,2.45,_(_e),{y:.45,mat:"g"});for(let h=0;h<5;h++)r.box(-o/2-.06,.4-(a-3)/2+h*(a-3)/4,.16,.12,2.5,_("#4B4E52"),{y:.42});for(let h of[-1,1])r.box(0,h*a/2,o*.42,.12,2.2,_(_e),{y:.6,mat:"g"});r.box(o/2,-a*.2,.12,2.6,1.3,_(_e),{y:1.5,mat:"g"}),r.box(o/2,a*.24,.12,2.6,1.3,_(_e),{y:1.5,mat:"g"}),r.gable(-o/2-1.5,0,3,a-1,2.95,3.3,{axis:"v",walls:!1,roof:c,over:.1,soffit:_(ee),edge:_("#2F3236")});for(let h of[-1,-.33,.33,1])r.box(-o/2-2.8,h*(a/2-.7),.18,.18,2.9,_(ee));r.glow(-o/2-2,0,8)})}var Jr=(i,t,e,n,s,r,o)=>i.in(i.f.sub(t,e,n).sub(-s,-r),o);function ll(i,t,e,n=0){Jr(i,t,e,n,75,50,s=>{let r=_(me),o=_("#FDFCF8"),a=_(_e),l=_(ee);s.obj(75,50),s.box(76,50,19,35,.4,_("#E9E2D4")),s.box(75,50,12,30,3.3,r,{y:.4}),s.box(80.4,38.5,9,9,3.3,r,{y:.4}),s.box(80.4,38.5,11,11,.36,o,{y:3.7}),s.box(75,50,15.4,33.4,.38,o,{y:3.7}),s.box(75.6,47,10.4,21,3.1,l,{y:4.08}),s.box(75.6,47,13.2,24,.36,o,{y:7.18}),s.box(75.6,47,12.2,23,.05,_("#DAD3C6"),{y:7.54});for(let c of[40,44.5,49])s.box(77.8,c,2.2,2.2,.34,_("#F4F1EA"),{y:7.56,topMat:"g",top:_("#7E95A3")});s.box(72.4,54.5,3,4,.5,_("#C9C3B8"),{y:7.56}),s.box(80.4,38.5,10,10,.05,_("#DAD3C6"),{y:4.06}),s.box(75,61.6,14.2,8.6,.05,_("#DAD3C6"),{y:4.08}),s.box(68.98,44,.14,13,2.5,a,{y:.7,mat:"g"}),s.box(68.98,59.5,.14,8,2.5,a,{y:.7,mat:"g"}),s.box(81.05,54,.14,19,2.7,a,{y:.6,mat:"g"}),s.box(70.36,47,.14,16,2.1,a,{y:4.6,mat:"g"}),s.box(80.84,47,.14,17,2.3,a,{y:4.5,mat:"g"});for(let c=0;c<17;c++)s.box(70.1,39.6+c*.95,.24,.12,2.9,_("#8F6845"),{y:4.15});for(let c=0;c<8;c++)s.box(81.16,45+c*2.6,.16,.14,2.8,_("#4B4E52"),{y:.5});for(let c of[35.1,64.9])s.box(75,c,6,.14,2.3,a,{y:.8,mat:"g"});s.box(65.4,51,5.4,7.4,.3,o,{y:3.3});for(let c of[-1,1])s.box(63.4,51+c*3.2,.3,.3,3.3,l);s.box(69,51,.3,2.4,2.7,l,{y:.4}),s.glow(64,51,9),s.box(88,50,8.6,30,.36,_(Re)),s.glow(84,54,13),al(s,97.4,50,7.4,21),s.glow(97.4,50,14);for(let c=0;c<4;c++)s.obj(89.6,42+c*5),Vd(s,89.8,41+c*5.2,0);ai(s,89.4,43.6),ai(s,89.4,54)})}function Hd(i,t,e,n=0){Jr(i,t,e,n,76,46,s=>{let r=_("#3A3E43"),o=_(ee),a=_(_e),l=_(me);s.obj(76,46),s.box(77,46,16,37,.45,_("#E9E2D4")),s.gable(76,44,10.5,31,3.9,9.2,{axis:"v",y:.45,wall:o,roof:r,over:.7,overEnd:1.5,soffit:_("#C79B70"),edge:_("#2A2D31")});for(let c of[-1,1]){let h=44+c*15.56;s.face("g",[[71.6,h,.6],[80.4,h,.6],[80.4,h,4],[76,h,8.5],[71.6,h,4]],a,[76,44,3]);for(let u of[71.6,73.8,76,78.2,80.4])s.box(u,h+c*.05,.14,.14,u===76?8.3:Math.abs(u-76)>4?3.6:6,_("#4B4E52"),{y:.45})}s.box(81.3,42,.14,21,2.9,a,{y:.6,mat:"g"});for(let c=0;c<9;c++)s.box(81.4,32+c*2.5,.16,.14,3,_("#4B4E52"),{y:.5});s.box(70.72,40,.14,9,1.6,a,{y:1.7,mat:"g"}),s.box(70.72,52,.14,4.6,2.8,a,{y:.5,mat:"g"}),s.gable(87,63,19,8.5,3.6,7.6,{axis:"u",y:.3,wall:l,roof:r,over:.7,overEnd:1.1,soffit:_("#C79B70"),edge:_("#2A2D31")}),s.box(87,63,18,9.5,.3,_("#E9E2D4")),s.box(87,58.7,14,.14,2.7,a,{y:.5,mat:"g"}),s.face("g",[[96.56,60,.6],[96.56,66,.6],[96.56,66,3.6],[96.56,63,6.6],[96.56,60,3.6]],a,[87,63,3]),s.box(78.6,50,1.2,1.6,10.4,_("#B9B1A4")),s.box(87,42.5,11.6,29,.42,_(Re)),s.glow(85,44,16),s.glow(76,28,10),al(s,95.5,41,5,24),s.glow(95.5,41,14);for(let c=0;c<3;c++)Vd(s,89.6,34+c*4.6,0);ai(s,89,50.5),ai(s,89,36.4)})}function cl(i,t,e,n=0){Jr(i,t,e,n,22,70,s=>{s.obj(20,69),s.box(20,69,20,25,.25,_("#E9E2D4")),s.gable(22,70,12,19,4.1,8,{axis:"v",y:.25,wall:_(me),roof:_(un),over:.7,soffit:_(ee),edge:_("#2F3236")}),s.box(15.96,70,.14,15,3,_(_e),{y:.5,mat:"g"});for(let r=0;r<7;r++)s.box(15.9,63+r*2.33,.18,.16,3.1,_(ee),{y:.4});for(let r of[-1,1])s.box(22,70+r*9.55,6,.14,4.6,_(_e),{y:.5,mat:"g"});s.box(12.4,70,6.4,18,.2,_(ee),{y:3.2});for(let r of[61.6,66,70.4,74.8,78.4])s.box(9.6,r,.2,.2,3.2,_(ee));s.glow(12,70,13);for(let[r,o]of[[7,60.5],[7,66],[7,78]])ai(s,r,o,"#EBD9A8");s.box(33,72,6,9,3,_(me),{top:_("#E5DECF")})})}function kd(i,t,e,n=0){Jr(i,t,e,n,150.5,70,s=>{s.obj(149.5,69),s.box(149,69,24,24,.2,_("#D9D2C3")),s.gable(150.5,70,15,19,5.2,7.2,{axis:"v",y:.2,wall:_(me),roof:_("#EDEBE4"),over:.8,edge:_("#D5D1C7")});for(let r=0;r<3;r++)s.box(142.96,64+r*6,.12,4,3.6,_("#6D8B57"),{y:.25});for(let r of[-1,1])for(let o=0;o<4;o++)for(let a=0;a<2;a++){let l=1+a*3.2,c=l+2.9,h=f=>7.2-f*2/7.5+.16,u=62.4+o*4.3;s.face("m",[[150.5+r*l,u,h(l)],[150.5+r*c,u,h(c)],[150.5+r*c,u+3.9,h(c)],[150.5+r*l,u+3.9,h(l)]],_("#2B4473"),[150.5,u+2,0]);for(let f of[1.3,2.6])s.face("m",[[150.5+r*l,u+f-.04,h(l)+.03],[150.5+r*c,u+f-.04,h(c)+.03],[150.5+r*c,u+f+.04,h(c)+.03],[150.5+r*l,u+f+.04,h(l)+.03]],_("#8FA3C6"),[150.5,u+2,0])}})}function hl(i,t,e,n=0){Jr(i,t,e,n,113.3,26,s=>{for(let r=0;r<4;r++){let o=102.5+r*7.2;s.obj(113,26),s.gable(o,26,7.2,36,3.6,5.4,{axis:"v",wall:_("#F6FAF8"),roof:_("#F6FAF8"),roofMat:"f",wallMat:"f",over:0,overEnd:0,th:.05,edge:_("#F4F4F0"),soffit:_("#F4F4F0"),endMat:"f"});for(let a=0;a<=9;a++){let l=8+a*4;s.bar([o-3.6,l,3.6],[o,l,5.4],.1,_("#FBFBF8")),s.bar([o+3.6,l,3.6],[o,l,5.4],.1,_("#FBFBF8")),s.box(o-3.6,l,.12,.12,3.6,_("#FBFBF8")),r===3&&s.box(o+3.6,l,.12,.12,3.6,_("#FBFBF8"))}for(let a=0;a<3;a++)s.box(o-2.2+a*2.2,26,1.3,33.5,.95,_("#EFEFEA"),{topMat:"gnd",top:_(["#86B34A","#A4C95A","#739F3F"][(r+a)%3])})}})}function Ks(i,t,e,n=0,s=0,r=26.4){i.at(t,e,n,o=>{o.obj(0,0),o.patch([[-4,-r/2+.2],[4,-r/2+.2],[4,r/2-.2],[-4,r/2-.2]],.07,_("#B79A78"),{kind:4});for(let a=0;a<4;a++)o.box(-2.85+a*1.9,0,1.15,r-2,.55,_("#8B6B4C"),{topMat:"gnd",top:_(["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B"][(s+a)%5])});o.tunnel(0,0,8.2,r,4.3,1.5,_("#FBFCFA"))})}function $s(i,t,e,n=1.9,s=4.4,r="#D7DBDD"){i.obj(t,e),i.cyl(t,e,n,n,0,s,_(r),{n:20}),i.cyl(t,e,n,.2,s,s+n*.37,_("#C5CACD"),{n:20})}var $x={wall:"#F4EEE2",wall2:"#EFE8DA",roof:"#FBF8F0",roof2:"#EAE3D4",road:"#D8CFC0",verge:"#E3DBCD",line:"#FBF8F1",ground:"#EDE6D8",field:"#DDDFC9",field2:"#E2E0CC",water:"#D3DCD6",pole:"#DED5C5"},Od=(i,t)=>i.map((e,n,s)=>{let r=s[Math.min(n+1,s.length-1)],o=s[Math.max(0,n-1)],a=Math.hypot(r[0]-o[0],r[1]-o[1]);return[e[0]-(r[1]-o[1])/a*t,e[1]+(r[0]-o[0])/a*t]});function Wi(i,t){let[e,n]=t.center,s=t.R,r=$x,o=_(r.wall),a=_(r.wall2),l=Qt(t.seed||5),c=s/170;i.obj(e,n),i.patch(Ue(e,n,s+.6,120),0,_(t.ground||r.ground),{kind:0,mat:"gnd"}),(t.fields||[]).forEach((p,v)=>i.patch(p.p,.03+v*.002,_(p.c||r.field),{kind:p.kind??3}));for(let p of t.water||[])i.patch(p,.05,_(r.water),{mat:"gnd"});for(let p of t.roads||[]){p.verge!==0&&i.strip(p.l,p.w+(p.verge||1.8),.06,_(r.verge)),i.strip(p.l,p.w,.09,_(p.c||r.road)),p.median&&i.strip(p.l,p.median,.1,_("#F3EDE1"),{h:.22,mat:"m"});for(let v of p.dash||[])for(let[d,m,y,A]of qt(p.l,7.5*c,v))i.in(new i.f.constructor([d,m],[y,A],[-A,y]),M=>M.patch([[-1.4*c,-.09*c],[1.4*c,-.09*c],[1.4*c,.09*c],[-1.4*c,.09*c]],.125,_(p.dashC||r.line)));for(let v of p.edge||[])i.strip(Od(p.l,v),.15*c,.125,_(r.line))}for(let p of t.rails||[]){i.strip(p,4.6,.07,_("#DCD3C3"));for(let v of[-.55,.55])i.strip(Od(p,v),.2,.16,_("#B8AE9D"),{h:.12,mat:"m"})}let h=(p,v,d,m,y)=>{let A=y*Math.PI/180,M=Math.cos(A),T=Math.sin(A),b=()=>{let R=0;for(let C of[-1,1])for(let P of[-1,1])R=Math.max(R,Math.hypot(p+M*C*d/2-T*P*m/2-e,v+T*C*d/2+M*P*m/2-n));return R},x=d,S=m;for(;b()>s-2.2*c;){let R=(p-e)*M+(v-n)*T,C=-(p-e)*T+(v-n)*M;if((Math.abs(R)>=Math.abs(C)?d>x*.45:m<=S*.45)?(d-=.8,p-=M*.4*Math.sign(R),v-=T*.4*Math.sign(R)):(m-=.8,p+=T*.4*Math.sign(C),v-=M*.4*Math.sign(C)),d<x*.4||m<S*.4)return null}return[p,v,d,m]},u=[];for(let[p,v,d,m,y,A,M,T]of t.houses||[]){let b=h(p,v,d,m,A||0);if(!b)continue;let[x,S,R,C]=b,P=_(T?r.roof2:r.roof);u.push([x,S,Math.hypot(R,C)/2+2]),i.at(x,S,A||0,F=>{F.obj(0,0),M?F.gable(0,0,R,C,y,y+M,{axis:R>C?"u":"v",wall:o,roof:P,over:.5,edge:a,rib:1.2}):F.box(0,0,R,C,y,o,{top:P})})}let f=[...(t.roads||[]).map(p=>[p.l,p.w/2+3]),...(t.rails||[]).map(p=>[p,4])];for(let p of t.trees||[]){let v=m=>Math.hypot(m[0]-e,m[1]-n)<s-4*c&&!he(t.outline,m[0],m[1])&&on(m,t.outline,!0)>(p.off??4)&&f.every(([y,A])=>on(m,y)>A)&&!u.some(y=>Math.hypot(m[0]-y[0],m[1]-y[1])<y[2])&&(!p.in||he(p.in,m[0],m[1]))&&!(p.not||[]).some(y=>he(y,m[0],m[1])),d=p.box||(p.in?[Math.min(...p.in.map(m=>m[0])),Math.min(...p.in.map(m=>m[1])),Math.max(...p.in.map(m=>m[0])),Math.max(...p.in.map(m=>m[1]))]:[e-s,n-s,e+s,n+s]);for(let m of ue(l,d,p.n,p.gap||7,v))i.tree((p.lod||"ctx")+"-"+l.pick(p.t||["broad","tall","round"]),m[0],m[1],l.r(...p.s||[.85,1.25]),ki.ctx)}let g=_(r.pole);for(let p of t.poles||[])for(let[v,d,m,y]of qt(p.l,p.step||28,p.off||5,8))Math.hypot(v-e,d-n)>s-3||(i.obj(v,d),i.box(v,d,.32,.32,p.h||9,g),i.bar([v-y*1.1,d+m*1.1,(p.h||9)-.7],[v+y*1.1,d-m*1.1,(p.h||9)-.7],.16,g))}function Pe(i,t,e,n,s,r,o){let a=t.length,l=o?a:a-1;for(let c=0;c<l;c++){let h=t[c],u=t[(c+1)%a],f=Math.hypot(u[0]-h[0],u[1]-h[1]),g=Math.max(1,Math.round(f/12));for(let p=0;p<g;p++){let v=[h[0]+(u[0]-h[0])*p/g,h[1]+(u[1]-h[1])*p/g],d=[h[0]+(u[0]-h[0])*(p+1)/g,h[1]+(u[1]-h[1])*(p+1)/g];i.obj((v[0]+d[0])/2,(v[1]+d[1])/2),i.strip([v,d],n,0,_(s),{h:e,mat:"m",top:_(r||s)})}}}function ve(i,t,e,n,s,r=[.85,1.12],o){for(let a of qt(t,e,0,e/2))i.tree(s.pick(n),a[0],a[1],s.r(...r),o)}function Wd(i,t,e,n=ee){for(let s of[t,e])i.obj(s[0],s[1]),i.box(s[0],s[1],1.1,1.1,2.7,_(n)),i.box(s[0],s[1],1.3,1.3,.16,_(me),{y:2.7}),i.glow(s[0],s[1],5)}function li(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??2.7,c=o.ridge??l+s*.2,h=_(o.post||"#D9D4CA"),u=_("#CFC9BE");a.obj(0,0),a.box(0,0,n,s,.22,u),a.gable(0,0,n,s,l,c,{axis:"u",walls:!1,roof:_(o.roof||"#C9CDCF"),vary:o.vary&&o.vary.map(d=>_(d)),sheet:o.sheet||3,over:.9,overEnd:.6,th:.1,edge:_(o.edge||o.roof||"#B9BDBF"),soffit:_("#8B8780")});let f=o.wall==="shut",g=_(f?o.side||"#E6E2D8":o.net||"#57544D"),p=f?.9:.75;for(let d of[-1,1])a.box(0,d*(s/2-.2),n-.4,.14,p,_(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&a.box(0,d*(s/2-.2),n-.4,.06,l-p-.25,g,{y:.2+p});for(let d of[-1,1]){let m=d*(n/2-.2),y=s/2-.2;a.box(m,0,.14,s-.4,p,_(o.low||"#D6D0C4"),{y:.2}),o.wall!=="open"&&(a.box(m,0,.06,s-.4,l-p-.2,g,{y:.2+p}),a.face("m",[[m+d*.04,-y,l],[m+d*.04,y,l],[m+d*.04,0,c-.15]],_(o.gable||"#B8A88E"),[0,0,l])),a.box(m+d*.05,0,.1,2.6,Math.min(2.3,l-.3),_("#8F877A"),{y:.2})}let v=Math.max(2,Math.round(n/4.2));for(let d=0;d<=v;d++)for(let m of[-1,1])a.box(-n/2+.2+(n-.4)*d/v,m*(s/2-.12),.2,.2,l,h);if(o.vent){let d=Math.round(n/5);for(let m=0;m<d;m++)a.box(-n/2+(m+.5)*n/d,0,1.5,.9,.42,_(o.vent===!0?"#F1EFE9":o.vent),{y:c-.12})}if(o.ridgeCap&&a.box(0,0,n*.94,1.5,.4,_(o.ridgeCap),{y:c-.1}),o.fans)for(let d of[-1,0,1])a.box(n/2+.15,d*s*.27,.3,1.5,1.5,_("#8E9498"),{y:.7});o.solar&&Xd(a,n,s,l,c,o.solar===2?[-1,1]:[o.solar===-1?-1:1]),a.glow(0,0,s*.8,.12,.12)})}function Xd(i,t,e,n,s,r){let o=e/2,a=c=>s-(s-n)*c/o+.16,l=Math.floor((t-2)/4.4);for(let c of r)for(let h=0;h<l;h++)for(let[u,f]of[[o*.14,o*.5],[o*.56,o*.92]]){let g=-t/2+1+(t-2-l*4.4)/2+h*4.4,p=g+4.1;i.face("m",[[g,c*u,a(u)],[p,c*u,a(u)],[p,c*f,a(f)],[g,c*f,a(f)]],_("#2B4473"),[0,0,0]),i.face("m",[[(g+p)/2-.05,c*u,a(u)+.03],[(g+p)/2+.05,c*u,a(u)+.03],[(g+p)/2+.05,c*f,a(f)+.03],[(g+p)/2-.05,c*f,a(f)+.03]],_("#8FA3C6"),[0,0,0])}}function Jn(i,t,e,n="#E3E6E7"){i.obj(t,e);for(let s of[-1,1])for(let r of[-1,1])i.box(t+s*.8,e+r*.8,.14,.14,2.2,_("#9A9FA2"));i.cyl(t,e,.25,1.35,1.3,3,_(n),{n:14,cap:!1}),i.cyl(t,e,1.35,1.35,3,6.6,_(n),{n:14}),i.cyl(t,e,1.35,.15,6.6,7.4,_("#CFD3D5"),{n:14})}function Se(i,t,e,n,s,r,o={}){i.at(t,e,r,a=>{let l=o.eave??5,c=o.ridge??l+s*.13;a.obj(0,0),a.box(0,0,n+1,s+1,.2,_("#D5CFC4")),a.gable(0,0,n,s,l,c,{axis:o.axis||"u",y:.2,wall:_(o.wall||"#EDEAE2"),roof:_(o.roof||"#E6E8E8"),vary:o.vary&&o.vary.map(u=>_(u)),over:o.over??.7,edge:_(o.edge||o.roof||"#D2D5D5"),end:o.end&&_(o.end)});let h=o.doors??2;for(let u=0;u<h;u++)a.box(-n/2+(u+.5)*n/h,-s/2-.04,Math.min(4,n/h*.6),.1,Math.min(3.6,l-.8),_(o.door||"#8D9499"),{y:.2});o.solar&&Xd(a,n,s,l,c,o.solar===2?[-1,1]:[1])})}function hh(i,t,e,n,s,r={}){let o=r.w||5.4,a=r.d||12,l=r.floors||3,c=3.3;i.at(t,e,s,h=>{h.obj(0,0);let u=n*o;h.box(0,-a/2-1.6,u,3.2,.16,_("#DDD6C9"));for(let f=0;f<n;f++){let g=-u/2+(f+.5)*o,p=_((r.tones||["#F7F4ED","#EFE8DB","#F7F4ED","#E3D9C8"])[f%(r.tones?r.tones.length:4)]),v=l*c+.3;h.box(g,0,o-.06,a,v,p),h.box(g,-a/2-.03,o-.9,.1,2.5,_(_e),{y:.25,mat:"g"}),h.box(g,-a/2-.75,o-.3,1.5,.14,_(["#A77B53","#4C5A63","#C9A961","#6D8B57"][(f+(r.seed||0))%4]),{y:2.95});for(let d=1;d<l;d++)for(let m of[-1,1])h.box(g,m*(a/2+.02),o*.62,.1,1.7,_(_e),{y:d*c+.75,mat:"g"}),m<0&&h.box(g,-a/2-.35,o*.72,.7,.12,p,{y:d*c+.35});h.box(g,0,o-.7,a-.7,.06,_("#D6CFC2"),{y:v}),h.box(g+o*.18,a*.22,1.5,1.2,.9,_("#E9E6DF"),{y:v}),f%3===1&&h.box(g-o*.12,-a*.12,2.6,3.4,.12,_("#2B4473"),{y:v+.25}),f<n&&h.box(-u/2+f*o,0,.22,a+.3,v+.45,_("#FBF9F4"))}h.box(u/2,0,.22,a+.3,l*c+.75,_("#FBF9F4")),h.glow(-u/4,-a/2-2,9,.18,.4),h.glow(u/4,-a/2-2,9,.18,.4)})}function Yd(i,t,e,n,s={}){i.at(t,e,n,r=>{let o=_(s.wall||me),a=_(s.roof||un),l=_(_e);r.obj(0,0),r.box(0,0,10.6,9.4,.3,_("#E2DACB")),r.box(-.6,0,8,8,3.1,o,{y:.3}),r.gable(-.6,0,8,8,6.3,8.6,{axis:s.axis||"v",y:3.4,wall:s.upper?_(s.upper):o,roof:a,over:.6,soffit:_(ee),edge:_("#2F3236")}),r.box(5,-.4,3.6,6.6,.24,a,{y:2.7});for(let c of[-1,1])r.box(6.5,-.4+c*3,.18,.18,2.7,_(ee));Tt(r,5,-.6,90,s.car||"#DAD7D0"),r.box(-1.6,-4.02,3.6,.1,2.2,l,{y:.5,mat:"g"}),r.box(1.9,-4.02,1.1,.12,2.2,_(ee),{y:.35});for(let c of[-2.6,1.2])for(let h of[-1,1])r.box(c,h*4.02,1.9,.1,1.4,l,{y:4.1,mat:"g"});r.box(-.6,4.02,4.4,.1,2.2,l,{y:.5,mat:"g"}),r.box(-4.62,.4,.1,2.4,1.3,l,{y:4.2,mat:"g"}),r.glow(0,-6,7,.12,.4)})}function uh(i,t,e,n,s,r=.6,o=3){i.at(t,e,s,a=>{let l=Qt(o),c=Math.floor(n/2.7);a.obj(0,0),a.patch([[-n/2,-8.2],[n/2,-8.2],[n/2,8.2],[-n/2,8.2]],.075,_("#CFC8BA"),{kind:0});for(let h of[-1,1])for(let u=0;u<=c;u++){let f=-n/2+u*2.7;f>n/2||(a.patch([[f-.06,h*3.2],[f+.06,h*3.2],[f+.06,h*8],[f-.06,h*8]],.09,_("#FBF8F1")),u<c&&l()<r&&Tt(a,f+1.35,h*5.6,h>0?90:-90,l.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"])))}})}var Kr=[[9.73,3.34],[0,6.12],[9.73,75.22],[50.89,71.33],[60.9,136.67],[75.36,131.67],[233.86,87.73],[203.13,4.17],[49.91,47.83],[31,17.8],[19.05,0]],us=new cs([203.13,4.17],[-.9617,.2741],[.2741,.9617]),Zd=([i,t])=>{let e=i-203.13,n=t-4.17;return[e*-.9617+n*.2741,e*.2741+n*.9617]},yi=Kr.map(Zd),$e={center:[117,70],R:170,dir:[.2741,-.9617],lat:13.8037,lon:100.2726,gate:us.p(-3,52),hwy:[[-152,199.6],[-40,195.6],[48,192],[150,186.2],[248,180],[373,173.4]],front:[[250.8,172],[246,140],[241.4,104],[238.6,85.6],[231.2,65],[220.8,36.6],[208.5,2.8],[196,-30],[183,-62],[170,-94]]},ul=i=>Ke(yi,i);function Jd(i){let t=_("#F4EEE2"),e=_("#EFE8DA"),n=_("#FBF8F0"),s=_("#EAE3D4"),r=_("#D8CFC0"),o=_("#FBF8F1"),a=Qt(5),l=$e.R,c=$e.center[0],h=$e.center[1],u=96,f=Ue(c,h,l+.6,u);i.obj(c,h),i.patch(f,0,_("#EDE6D8"),{kind:0,mat:"gnd"}),i.patch([[62.5,140],[77,135.4],[236.6,91.4],[244.5,142],[246.5,168.5],[150,174.4],[66,178.6],[54,160]],.03,_("#DDDFC9"),{kind:3}),i.patch([[236,52],[300,74],[300,-20],[222,-4],[219,6]],.03,_("#E2E0CC"),{kind:3}),i.patch([[-60,178],[40,176],[40,80],[8,78],[-3,6],[-60,-10]],.03,_("#DCDFCA"),{kind:3}),i.patch([[-10,-4],[22,-3],[60,-20],[110,-44],[110,-110],[-10,-110]],.03,_("#DCDFCA"),{kind:3}),i.patch([[95,206],[250,199],[250,250],[95,250]],.03,_("#DDE0CB"),{kind:3}),i.strip($e.hwy,21,.05,_("#E3DBCD")),i.strip($e.hwy,18.6,.09,r),i.strip($e.hwy,1.5,.1,_("#F3EDE1"),{h:.22,mat:"m"});for(let R of[-4.95,4.95])for(let[C,P,F,I]of qt($e.hwy,9,R))i.in(new cs([C,P],[F,I],[-I,F]),U=>U.patch([[-1.7,-.1],[1.7,-.1],[1.7,.1],[-1.7,.1]],.12,o));for(let R of[-8.7,8.7,-1.3,1.3])i.strip($e.hwy.map((C,P,F)=>{let I=F[Math.min(P+1,F.length-1)],U=F[Math.max(0,P-1)],G=Math.hypot(I[0]-U[0],I[1]-U[1]);return[C[0]-(I[1]-U[1])/G*R,C[1]+(I[0]-U[0])/G*R]}),.16,.12,o);i.strip($e.front,9.6,.05,_("#E3DBCD")),i.strip($e.front,7.8,.085,r);for(let[R,C,P,F]of qt($e.front,7,0))i.in(new cs([R,C],[P,F],[-F,P]),I=>I.patch([[-1.3,-.08],[1.3,-.08],[1.3,.08],[-1.3,.08]],.115,_("#F3E3B8")));i.strip([[212,-5],[262,-15],[345,-32]],4.6,.06,_("#E1D8C8"));let g=(R,C,P,F,I,U,G,H,B)=>{let K=(I-F)/H;for(let X=0;X<H;X++)i.in(us,Z=>{Z.obj((C+P)/2,(F+I)/2),Z.gable((C+P)/2,F+K*(X+.5),P-C,K,U,G,{axis:"u",wall:t,roof:B||n,over:.3,edge:e,rib:1.6})})};g(i,84,155,-24,-5,7.6,9.2,2),g(i,120,166,-42,-30.5,6.6,8.2,1,s),g(i,69,116,-41,-29.5,6.6,8.2,1),g(i,16,65,-40,-28.5,6.2,7.8,1,s),g(i,40,71,-15.5,-5,4.6,5.6,1),i.in(us,R=>{R.box(76,-14,12,17,5.2,t,{top:s}),R.patch([[4,-23],[40,-23],[40,-4],[4,-4]],.05,_("#E6DECF")),R.patch([[40,-27.5],[150,-28],[150,-25],[40,-24.5]],.05,_("#E6DECF")),R.patch([[94,-46],[172,-47],[172,-58],[94,-56]],.04,_("#D3DCD6"),{mat:"gnd"});for(let C=0;C<8;C++)Tt(R,9+C*3.7,-9.5,90,["#E9E3D7","#F6F2E9","#DDD5C6"][C%3],C%3!==1);R.gable(73,-54,26,10,3.6,5,{axis:"u",wall:t,roof:s,over:.4,edge:e}),R.box(46,-52,14,9,4.6,t,{top:n}),R.gable(30,-53,9,9,4.6,6.4,{axis:"v",wall:t,roof:s,edge:e})});let p=(R,C,P,F,I)=>{let U=I*Math.PI/180,G=Math.cos(U),H=Math.sin(U),B=()=>{let Z=0;for(let et of[-1,1])for(let ot of[-1,1])Z=Math.max(Z,Math.hypot(R+G*et*P/2-H*ot*F/2-c,C+H*et*P/2+G*ot*F/2-h));return Z},K=P,X=F;for(;B()>l-2.2;){let Z=(R-c)*G+(C-h)*H,et=-(R-c)*H+(C-h)*G;if((Math.abs(Z)>=Math.abs(et)?P>K*.45:F<=X*.45)?(P-=.8,R-=G*.4*Math.sign(Z),C-=H*.4*Math.sign(Z)):(F-=.8,R+=H*.4*Math.sign(et),C-=G*.4*Math.sign(et)),P<K*.4||F<X*.4)return null}return[R,C,P,F]},v=(R,C,P,F,I,U,G,H)=>{let B=p(R,C,P,F,U);if(!B)return;let[K,X,Z,et]=B;i.at(K,X,U,ot=>{ot.obj(0,0),G?ot.gable(0,0,Z,et,I,I+G,{axis:Z>et?"u":"v",wall:t,roof:H||n,over:.5,edge:e,rib:1.2}):ot.box(0,0,Z,et,I,t,{top:H||n})})};for(let R=0;R<4;R++)v(212+R*11.83,-32-R*4.35,38,10,4.2,69.8,1.6,R%2?s:n);v(252,98.5,13,15,4.6,-12,1.6),v(277,93,34,13,5,-12,1.8,s),v(265,152,11,12,5.8,-10,2.2),v(279,148,11,14,6,-10,2.2,s),v(262,128,10,9,3.6,-10,1.6),v(50.5,224,34,30,9,-3,0),v(86,230,30,26,7,-3,0,s),v(86,208.5,18,8,4.2,-3,1.6),v(116,211.5,8,12,4,-3,1.6,s),v(130,210,7,11,4.4,-3,1.6),v(146,210.5,10,13,4.4,-3,1.8,s),v(31,170,20,13,5.2,-6,2.4),v(-2,170,18,15,5,-6,2.2,s),v(27,152,13,11,4.6,-6,2),v(1,147,15,14,4.8,-6,2,s),v(-12,118,36,13,4.6,-4,1.8),v(28,119,15,13,4.2,-4,1.8,s),v(-32,176,20,16,5.4,-4,2),v(44,128,12,9,3.6,-6,1.4),v(-40,146,11,9,4,8,1.8),v(-36,36,13,11,4,12,1.8,s);let d=$e.hwy,m=$e.front,y=ki.ctx,A=[[31,170,13],[-2,170,13],[27,152,10],[1,147,12],[-12,118,20],[28,119,11],[-32,176,14],[44,128,9],[-40,146,9],[-36,36,10],[50,224,26],[86,230,24],[86,208,11],[116,211,9],[130,210,8],[146,210,9],[252,98,12],[277,93,20],[265,152,10],[279,148,11],[262,128,8],[212,-32,22],[224,-36,22],[236,-40,22],[248,-45,22]],M=R=>Math.hypot(R[0]-c,R[1]-h)<l-4&&!he(Kr,R[0],R[1])&&on(R,Kr,!0)>4.5&&on(R,d)>14.5&&on(R,m)>7.5&&!A.some(C=>Math.hypot(R[0]-C[0],R[1]-C[1])<C[2]),T=R=>Zd(R),b=R=>{let[C,P]=T(R);return P<0&&P>-62&&C>0&&C<172};for(let R of ue(a,[-56,-100,62,180],150,6.6,C=>M(C)&&!b(C)&&C[0]<56))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-broad","ctx-round","ctx-palm"]),R[0],R[1],a.r(.85,1.3),y);for(let R of ue(a,[20,-100,176,-30],70,7,C=>M(C)&&!b(C)))i.tree(a.pick(["ctx-broad","ctx-tall","ctx-round"]),R[0],R[1],a.r(.85,1.25),y);let x=[[78,150,15],[101,141,10],[118,160,14],[146,137,11],[160,158,13],[186,125,12],[205,150,15],[228,118,11],[222,163,10],[92,166,9],[176,168,8],[132,124,7],[232,140,8]];for(let R of ue(a,[60,92,244,176],210,3.1,C=>M(C)&&C[1]>90&&C[0]<242&&x.some(P=>Math.hypot(C[0]-P[0],(C[1]-P[1])*1.4)<P[2]*a.r(.55,1))))i.tree(a()<.24?"ctx-round":"ctx-bush",R[0],R[1],a.r(1.1,2.2),y);for(let R of ue(a,[236,-20,290,86],34,7,C=>M(C)))i.tree(a.pick(["ctx-bush","ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.2),y);for(let R of ue(a,[240,86,290,172],26,7.5,C=>M(C)))i.tree(a.pick(["ctx-round","ctx-broad"]),R[0],R[1],a.r(.8,1.05),y);for(let R of ue(a,[90,200,250,240],34,7.5,C=>M(C)))i.tree(a.pick(["ctx-round","ctx-broad","ctx-bush"]),R[0],R[1],a.r(.8,1.15),y);let S=_("#DED5C5");for(let[R,C,P,F]of qt(m,27,5.4,8))Math.hypot(R-c,C-h)>l-2||(i.obj(R,C),i.box(R,C,.32,.32,9,S),i.bar([R-F*1.1,C+P*1.1,8.3],[R+F*1.1,C-P*1.1,8.3],.16,S));for(let[R,C,P,F]of qt(d,32,0,6))Math.hypot(R-c,C-h)>l-3||(i.obj(R,C),i.box(R,C,.24,.24,9.5,S),i.bar([R-F*2.6,C+P*2.6,9.5],[R+F*2.6,C-P*2.6,9.5],.14,S))}var js=yi.slice(6,8),se=i=>js[1][0]+(js[0][0]-js[1][0])*(i-js[1][1])/(js[0][1]-js[1][1]);function dl(i,t,e,n,s){let r=yi.length;for(let o=0;o<r;o++){if(o===6)continue;let a=yi[o],l=yi[(o+1)%r],c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=Math.max(1,Math.round(c/12));for(let u=0;u<h;u++){let f=[a[0]+(l[0]-a[0])*u/h,a[1]+(l[1]-a[1])*u/h],g=[a[0]+(l[0]-a[0])*(u+1)/h,a[1]+(l[1]-a[1])*(u+1)/h];i.obj((f[0]+g[0])/2,(f[1]+g[1])/2),i.strip([f,g],e,0,n,{h:t,mat:"m",top:s||n})}}}function Kd(i){let t=_("#F3F2EE"),e=_("#BDB8AF"),n=_("#B0613F"),s=_("#2B2D30"),r=_("#7A3A37"),o=Qt(9);i.in(us,l=>{l.obj(80,44),l.patch(yi,.05,_("#AC8673"),{kind:1}),dl(l,2.15,.2,e,_("#CFCAC1"));let c=(d,m)=>{let y=Math.hypot(m[0]-d[0],m[1]-d[1]),A=Math.max(1,Math.round(y/3.1));for(let M=0;M<=A;M++){let T=[d[0]+(m[0]-d[0])*M/A,d[1]+(m[1]-d[1])*M/A];if(l.obj(T[0],T[1]),l.box(T[0],T[1],.32,.32,1.75,t),M<A){let b=[d[0]+(m[0]-d[0])*(M+1)/A,d[1]+(m[1]-d[1])*(M+1)/A];l.strip([T,b],.22,0,t,{h:.55,mat:"m"}),l.strip([T,b],.07,.62,r,{h:.9,mat:"m"}),l.strip([T,b],.2,1.52,t,{h:.12,mat:"m"})}}};c([se(0)+.5,.4],[se(36),36]),c([se(36),36],[4.6,42.5]),c([4.6,42.5],[4.6,60.5]),c([4.6,65.5],[se(66),66]),c([se(66),66],[se(88)+.4,88.2]),l.obj(0,50),l.patch([[se(36.5),36.5],[4.3,42.8],[4.3,65.2],[se(65.5),65.5]],.09,_("#A9A8A5"),{kind:0}),l.obj(1.2,62.4),l.box(1.2,62.4,5,5.4,.85,t),l.box(1.2,62.4,3.2,3.2,2.7,t,{y:.85}),l.box(1.2,62.4,3.3,3.3,1.05,s,{y:1.75,mat:"g"}),l.hip(1.2,62.4,3.6,3.6,3.6,4.9,{roof:_("#2E7DBD"),over:.75,edge:_("#256AA3")}),Tt(l,.9,44.6,74,"#F5F5F3"),Tt(l,.9,49.2,90,"#F0F1F2"),Tt(l,.7,54.4,84,"#3A3D42");let h=(d,m,y,A)=>{l.obj(d,m),l.box(d,m,y,A,.18,_("#C8C4BB")),l.gable(d,m,y,A,5.1,6.9,{axis:"v",walls:!1,roof:_("#EDEEEE"),over:.5,th:.12,edge:_("#DADBDB"),soffit:_("#A9ABAD")});let M=[[d-y/2+.3,m-A/2+.3],[d+y/2-.3,m-A/2+.3],[d+y/2-.3,m+A/2-.3],[d-y/2+.3,m+A/2-.3]];for(let T=0;T<4;T++){let b=M[T],x=M[(T+1)%4],S=Math.hypot(x[0]-b[0],x[1]-b[1]),R=Math.round(S/4.6);for(let C=0;C<R;C++){let P=[b[0]+(x[0]-b[0])*C/R,b[1]+(x[1]-b[1])*C/R],F=[b[0]+(x[0]-b[0])*(C+1)/R,b[1]+(x[1]-b[1])*(C+1)/R];l.box(P[0],P[1],.36,.36,5.05,t),T%2===1&&C%3===1||l.strip([P,F],.16,0,n,{h:1.9,mat:"m",top:_("#C98261")}),l.strip([P,F],.2,4.75,t,{h:.3,mat:"m"})}}for(let T=1;T<5;T++){let b=m-A/2+A*T/5;l.bar([d-y/2,b,5],[d+y/2,b,5],.16,_("#8E8F90")),l.bar([d-y/2,b,5],[d,b,6.7],.14,_("#8E8F90")),l.bar([d+y/2,b,5],[d,b,6.7],.14,_("#8E8F90"))}};h(80.8,40.8,19.4,26.6),h(60.6,36.6,19.6,23),l.obj(61.8,58.4),l.box(61.8,58.4,21.6,14.4,2.1,n),l.box(61.8,58.4,21.2,14,1.5,s,{y:2.1}),l.box(61.8,58.4,21.8,14.6,.75,t,{y:3.6});for(let d=0;d<=5;d++)for(let m of[-1,1])l.box(61.8-10.8+d*4.32,58.4+m*7.2,.4,.4,4.2,t);for(let d=1;d<4;d++)for(let m of[-1,1])l.box(61.8+m*10.8,58.4-7.2+d*3.6,.4,.4,4.2,t);l.gable(61.8,58.4,21.8,14.6,4.35,6.3,{axis:"v",y:4.2,wall:_("#A9ABAC"),roof:_("#6A6B6D"),over:.9,edge:_("#7E7F80")});let u=_("#6B4F41"),f=_("#C2BCB2"),g=[_("#57524E"),_("#4C4744"),_("#665C55"),_("#5F4E45"),_("#767069")],p=(d,m,y,A,M,T,b)=>{let x=P=>3.5+1.7*(1-Math.abs((P-(y+A)/2)/((A-y)/2)));l.obj((d+m)/2,(y+A)/2),l.box((d+m)/2,(y+A)/2,m-d,A-y,.12,_("#A7A098"));for(let P=0;P<=M;P++){let F=d+(m-d)*P/M;for(let I=0;I<=T;I++){let U=y+(A-y)*I/T;(I===0||I===T||P%2===0)&&l.box(F,U,.32,.32,x(U)-.1,f),I<T&&l.bar([F,U,x(U)],[F,y+(A-y)*(I+1)/T,x(y+(A-y)*(I+1)/T)],.2,u)}}let S=T*2;for(let P=0;P<=S;P++){let F=y+(A-y)*P/S;l.bar([d,F,x(F)+.12],[m,F,x(F)+.12],.13,u)}let R=Math.round((m-d)/1.9),C=T*2;for(let P=0;P<R;P++)for(let F=0;F<C;F++){if(o()>b)continue;let I=d+(m-d)*P/R,U=d+(m-d)*(P+1)/R,G=y+(A-y)*F/C,H=y+(A-y)*(F+1)/C,B=.22+o()*.08;l.face("m",[[I,G,x(G)+B],[U,G,x(G)+B],[U,H,x(H)+B],[I,H,x(H)+B]],o.pick(g),[(I+U)/2,(G+H)/2,-20])}};p(94,130,38.5,56,7,4,.74),p(92.5,107,28.6,38.3,3,2,.4),l.obj(105,31.5),l.gable(104.6,31.6,6,6.6,3,3.8,{axis:"v",wall:_("#D9D3C8"),roof:_("#E9E6DF"),over:.3}),l.obj(104,61),l.patch([[95,57.2],[130,57.2],[130,65],[95,65]],.09,_("#8B9468"),{kind:2}),l.patch(Ne(108,61.2,8.5,2.1,3),.11,_("#7D8C7A"),{mat:"w"});let v=(d,m,y)=>{let A=Math.hypot(m[0]-d[0],m[1]-d[1]),M=Math.round(A/4.4);l.obj((d[0]+m[0])/2,(d[1]+m[1])/2),l.strip([d,m],y,3,_("#7C7D7E"),{h:.16,mat:"m",top:_("#88898A")}),l.strip([d,m],y-.6,.02,_("#B8B2A8"),{h:.12,mat:"m"});for(let T=0;T<=M;T++)for(let b of[-1,1]){let x=T/M,S=(m[0]-d[0])/A,R=(m[1]-d[1])/A;l.box(d[0]+S*A*x-R*b*(y/2-.25),d[1]+R*A*x+S*b*(y/2-.25),.22,.22,3,_("#DEDAD2"))}};v([75,67.2],[133,67.2],3.3),v([132,65.6],[132,57],3),l.at(162.6,69,7.4,d=>{d.obj(0,0),d.gable(0,0,8,23.6,3.1,3.9,{axis:"v",wall:_("#E9E7E1"),roof:_("#F1F1EF"),over:.4,edge:_("#D9D9D6")});for(let m=0;m<5;m++)d.box(-4.02,-9+m*4.5,.08,2.4,2.1,_("#8D9196"),{y:.1})}),l.obj(92.9,82.4),l.cyl(92.9,82.4,1.25,.9,0,.8,_("#4A4D52")),l.cyl(92.9,82.4,.42,.34,.8,10.6,t,{cap:!1}),l.cyl(92.9,82.4,.34,1.75,10.6,12.2,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,1.75,12.2,12.9,t,{cap:!1,n:18}),l.cyl(92.9,82.4,1.75,.5,12.9,13.9,t,{n:18}),l.obj(87.6,81.2),l.box(87.6,81.2,2.6,2.6,2.4,_("#8C8880"),{top:_("#6F6B65")});for(let[d,m]of[[14,24],[30,75],[40,12],[118,80],[146,12],[150,84]])l.obj(d,m),l.box(d,m,.18,.18,7,_("#A9A59D")),l.bar([d,m,7],[d+1.3,m,7.2],.12,_("#A9A59D"))});let a=[["broad",184.5,89,1.12],["broad",195.5,86.5,1.1],["tall",188.5,80,.98],["broad",185,76.5,1],["broad",190,69.8,1],["broad",199.4,71.4,1.16],["tall",183,64,1.05],["broad",186.4,58.6,1.18],["round",184.5,51,1.35],["round",194.6,56,1.2],["round",195.5,47,1.5],["broad",166.4,36.6,1.3],["broad",173,37.6,.95],["round",193.5,34.5,1.45],["round",180.6,47.6,1.4],["palm",177.4,91.2,1],["palm",190.4,92.4,.92],["palm",176.3,55.2,1.08],["palm",179.6,58.2,1],["palm",174.8,51.4,.95],["bush",178.8,52.4,1.3],["bush",88.6,108,1.4],["bush",94,114,1.2],["bush",27,44,1.6],["round",76.5,127,1.5]];for(let[l,c,h,u]of a)i.tree(l,c,h,u)}function dh(i,t,e){let n=e[0],s=e[1],r=(o,a)=>{let l=Math.max(1,Math.round((a-o)/10));for(let c=0;c<l;c++){let h=o+(a-o)*c/l,u=o+(a-o)*(c+1)/l;i.obj(se((h+u)/2),(h+u)/2),i.strip([[se(h)+.4,h],[se(u)+.4,u]],.3,0,_(me),{h:1.7,mat:"m"})}};r(.3,n),r(s,88.3);for(let o of e)i.obj(se(o),o),i.box(se(o)+.4,o,1.1,1.1,2.7,_(t)),i.box(se(o)+.4,o,1.3,1.3,.16,_(me),{y:2.7}),i.glow(se(o),o,5)}var jx=(i,t,e,n,s,r=3.2)=>{let o=ul(r),a=o.length;for(let l=0;l<a;l++){if(l===6)continue;let c=o[l],h=o[(l+1)%a];for(let u of qt([c,h],n,0,n/2))t.tree(e.pick(s),u[0],u[1],e.r(.85,1.12))}};function $d(i){let t=Qt(31);i.in(us,e=>{e.obj(80,44),e.patch(yi,.05,_(zd),{kind:2}),dl(e,2.15,.24,_(me)),dh(e,ee,[46.5,55.5]);let n=_(Gd),s=He([[52,62],[57,75],[70,81],[100,82],[136,81.5],[152,76],[156,60],[156.5,34],[163,14],[177,4],[186,-12],[187,-34]],5);e.obj(20,51),e.patch([[se(47.5),47.5],[40,47.6],[40,54.4],[se(54.5),54.5]],.08,n),e.patch(Ue(48,51,12.4,44),.085,n),e.strip(s,4,.08,n),e.obj(48,51),e.prism(Ue(48,51,4.6,30),.35,_("#EFE9DC"),{mat:"m",topMat:"gnd",top:_("#86A860"),kind:2}),e.tree("broad",48,51,1.25,null,.3);for(let a=0;a<10;a++)e.tree("bush",48+Math.cos(a*.628)*3.5,51+Math.sin(a*.628)*3.5,.62,ki.flower,.3);for(let a=0;a<6;a++)for(let l of[-1,1])e.tree("palm",3+a*6.2,51+l*5.8,1.06),Ie(e,6+a*6.2,51+l*4.3);ll(e,75,50);let r=_(me),o=_("#FDFCF8");Cn(e,98,68.5,6.6,6.6),e.strip(He([[93,60.5],[95.5,63],[98,65]],4),1.8,.08,n),e.obj(55,74),e.box(47.5,73.6,15,9.4,3.1,r),e.box(47.5,73.6,17,11,.32,o,{y:3.1}),e.box(47.5,73.6,15.8,9.8,.16,o,{y:3.42,topMat:"gnd",top:_("#8DA968")});for(let a=0;a<3;a++)e.box(42.6+a*4.8,68.85,3.9,.12,2.5,_("#6F665C"),{y:.1});e.patch([[40,68.9],[55,68.9],[54,62],[44,62]],.082,n),Tt(e,44,65.6,88,"#2F3338"),Tt(e,57.4,53,60,"#F4F4F2"),Yn(e,121,27,11.5,13,8),e.strip(He([[98,38],[106,30],[106.5,16],[116,8.5],[130,9],[136,20],[136,34],[126,44],[112,46],[102.5,45]],6),1.9,.075,n),Cn(e,134.5,12.5,5,5);for(let[a,l]of[[106,24],[122,8],[136.5,27],[119,45],[104,36]])Ie(e,a,l);Zn(e,144,66,0),Zn(e,144,44,0),Zn(e,144,22,0,{roof:"#5A4B40"}),Zn(e,178,-20.5,189,{roof:un}),Zn(e,176.5,-40,189,{roof:"#5A4B40"});for(let a of[66,44,22])e.obj(152,a),e.strip([[149.5,a+5],[156,a+5]],3,.078,n);Tt(e,153.5,70.6,95,"#D9D7D2"),Tt(e,153.4,26.6,95,"#7B1F22");for(let a=0;a<5;a++)e.obj(184,9),e.box(189+a*2.4-6,9,1.4,7,.4,_("#A98A63"),{top:_(["#7FA64B","#A5C45C","#6E9A44","#8FAF4F","#9DBB57"][a])});for(let[a,l,c,h]of[["broad",16,20,1.15],["broad",28,12,1.05],["tall",36,26,1],["broad",12,74,1.1],["broad",24,80,1.05],["round",22,30,1.2],["flower",10,36,1.3],["flower",30,38,1.2],["flower",14,62,1.2],["flower",30,64,1.3],["broad",62,18,1.2],["broad",74,12,1],["tall",88,18,1],["round",96,28,1.3],["flower",100,34,1.2],["broad",108,58,1.15],["broad",118,66,1.1],["tall",128,58,1],["flower",110,72,1.3],["round",124,74,1.3],["broad",131,40,.95],["flower",112,40,1.1],["round",100,12,1.4],["palm",86,66.5,1],["palm",89,69.5,.9],["palm",92,33,1],["palm",88,31,.92],["broad",170,4,1.05],["flower",194,-2,1.2],["round",190,-46,1.4],["broad",180,-48.5,.95],["round",169,-30,1.2],["flower",62,66,1.1],["round",34,74,1.2]])e.tree(a,l,c,h);for(let a=0;a<9;a++)e.tree("bush",67.2,37+a*1.3,.75),e.tree("bush",67.2,57+a*1.1,.75);jx(i,e,t,7.2,["tall","broad","round"]);for(let a of qt([[se(3)+2.6,3],[se(44)+2.6,44]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of qt([[se(58)+2.6,58],[se(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}function jd(i){let t=Qt(47);i.in(us,e=>{let n=_("#E3D8C1"),s=_("#B79A78");e.obj(80,44),e.patch(yi,.05,_("#A3B878"),{kind:2}),dl(e,2.15,.2,_("#EAE4D7")),dh(e,"#6D8B57",[46,56]),e.obj(70,51),e.patch([[se(47),47],[158,47.6],[158,53.2],[se(55),55]],.08,n),e.patch([[38,53],[43,53],[43,85.5],[38,85.5]],.078,n),e.patch([[38,4],[42,4],[42,48],[38,48]],.078,n),e.patch([[93,4],[97,4],[97,48],[93,48]],.078,n),e.strip(He([[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]],6),3.6,.079,n),cl(e,22,70),e.obj(18,26),e.patch([[2,10],[33,10],[33,44.5],[2,44.5]],.075,_("#D5CDBE"));for(let a=0;a<=9;a++)for(let l of[7.5,27.5])e.patch([[l-2.6,12+a*3.3-.06],[l+2.6,12+a*3.3-.06],[l+2.6,12+a*3.3+.06],[l-2.6,12+a*3.3+.06]],.09,_("#FBF8F1"));e.box(17.5,26.5,2.6,28,.2,_("#F0EADC"),{top:_("#8FAE66")}),[[0,7.5,"#F2F2F0"],[1,7.5,"#3A3D42"],[3,7.5,"#7B1F22"],[4,7.5,"#E5E3DD"],[6,7.5,"#5D6B78"],[0,27.5,"#F4F4F2"],[2,27.5,"#DAD7D0"],[3,27.5,"#2F3338"],[7,27.5,"#F0F0EE"],[5,27.5,"#8E9AA3"]].forEach(([a,l,c])=>Tt(e,l,13.65+a*3.3,l<10?180:0,c));for(let a=0;a<10;a++)Ks(e,51+a*9.7,69.5,0,a);let r=["#6F9A3E","#8DB34A","#A9C75F","#7B4A57","#9DBF55","#5F8C3C","#C3CF6B"];for(let a=0;a<23;a++){let l=45.6+a*2.06;e.obj(l,25),e.box(l,25.5,1.35,41,.36,_("#9C7B58"),{topMat:"gnd",top:_(r[(Math.floor(a/3)*2+(a%3===1?1:0))%7])})}hl(e,113.3,26),kd(e,150.5,70),Tt(e,139.4,66,178,"#6D8B57",!0),Tt(e,139.4,75,182,"#F2F2EE",!0);for(let[a,l]of[[133.5,58.5],[133.5,63.3]])e.obj(a,l),e.cyl(a,l,1.9,1.9,0,4.4,_("#D7DBDD"),{n:20}),e.cyl(a,l,1.9,.2,4.4,5.1,_("#C5CACD"),{n:20});Yn(e,146,25,9.5,14,4),e.box(146,41.5,3,2.4,2,_(me),{top:_(un)});let o=ul(4.2);for(let a=164;a<206;a+=6)for(let l=-52;l<24;l+=6)he(o,a,l)&&on([a,l],[[156,50],[164,40],[168,20],[176,6],[186,-10],[187,-44]])>3.6&&e.tree("fruit",a+t.r(-.3,.3),l+t.r(-.3,.3),t.r(.95,1.15));for(let[a,l,c,h]of[["broad",34.5,60,.95],["round",36,84,1.3],["broad",8,84,1],["round",17.5,14,1.15],["round",17.5,20.5,1.15],["round",17.5,27,1.15],["round",17.5,33.5,1.15],["round",17.5,39.5,1.15],["tall",160,82,.95],["round",158,10,1.3],["flower",5,57.5,1.1],["flower",30,56.5,1.1]])e.tree(a,l,c,h);for(let a of qt([[se(3)+2.4,3],[se(44)+2.4,44]],1.9))e.tree("bush",a[0],a[1],.85);for(let a of qt([[se(58)+2.4,58],[se(86)+2.4,86]],1.9))e.tree("bush",a[0],a[1],.85);for(let a=0;a<9;a++)Ie(e,8+a*17,46.4)})}function Qd(i){let t=Qt(63);i.in(us,e=>{let n=_("#E6DDC9"),s=He([[se(52),52],[8,53],[22,60],[38,63],[52,58],[60,52]],7);e.obj(80,44),e.patch(yi,.05,_("#97B46D"),{kind:2}),dl(e,2.15,.24,_("#EFEADF")),dh(e,"#5A4B40",[48.5,56]),e.obj(30,56),e.strip(s,4.4,.08,n),e.patch(Ue(60,51,8,36),.082,n),Hd(e,76,46),e.obj(62,68),e.box(59.5,69.5,9,7,.24,_("#4A4D51"),{y:2.7});for(let a of[-1,1])for(let l of[-1,1])e.box(59.5+a*4.1,69.5+l*3.1,.2,.2,2.7,_(ee));e.patch([[54.5,65.5],[64.5,65.5],[64.5,73.5],[54.5,73.5]],.079,n),Tt(e,57.4,69.4,88,"#F2F2F0"),Tt(e,61.8,69.4,92,"#34404A"),Yn(e,117,38,11,19,12),e.obj(108,33),e.box(107.5,33,9,1.7,.4,_(Re)),Cn(e,105,14.5,6,6),e.obj(117,36),e.prism(Ne(118.5,45,3,2.6,5,18),.4,_("#D9CFB8"),{mat:"m",topMat:"gnd",top:_("#8FAE66"),kind:2}),e.tree("broad",118.5,45,.85,null,.3),e.strip(He([[98,27],[103,19],[112,13],[126,13],[132,26],[131.5,48],[126,61],[112,64],[100,60]],6),1.7,.075,n);let r=ul(5);for(let a=138;a<206;a+=6.4)for(let l=-52;l<86;l+=6.4)he(r,a,l)&&Math.hypot(a-183,l+38)>11&&e.tree("fruit",a+t.r(-.25,.25),l+t.r(-.25,.25),t.r(.98,1.18));e.obj(183,-38),e.patch(Ue(183,-38,7,30),.078,n);for(let a=0;a<8;a++)e.box(183+Math.cos(a*.785)*4.4,-38+Math.sin(a*.785)*4.4,1,1,.45,_(ee));e.cyl(183,-38,.9,.9,0,.45,_("#6E6961")),e.glow(183,-38,9,.12,.26);let o=a=>he(ul(3.4),a[0],a[1])&&on(a,s)>4.4&&Math.hypot(a[0]-60,a[1]-51)>10.5&&!(a[0]>52&&a[1]>62&&a[1]<76);for(let a of ue(t,[0,2,66,87],46,5.6,o))e.tree(t.pick(["broad","tall","broad","round","flower","tall"]),a[0],a[1],t.r(.9,1.25));for(let a of ue(t,[66,2,134,26],15,6.5,l=>o(l)&&Math.hypot(l[0]-105,l[1]-14.5)>7&&on(l,[[98,27],[112,13],[126,13],[132,26]])>3&&Math.hypot(l[0]-117,l[1]-30)>17))e.tree(t.pick(["broad","tall","flower"]),a[0],a[1],t.r(.9,1.15));for(let a of ue(t,[70,70,134,87],16,6.5,l=>o(l)&&on(l,[[87,63],[96,63]])>8))e.tree(t.pick(["broad","tall","round","flower"]),a[0],a[1],t.r(.9,1.15));for(let[a,l,c,h]of[["palm",84.5,25.5,1],["palm",88,24,.95],["palm",97,56,1],["palm",100,54,.92],["flower",69,26,1.2],["flower",84,71,1.2],["bush",68.8,34,1],["bush",68.8,36,1],["bush",68.8,47,1],["bush",68.8,58,1]])e.tree(a,l,c,h);for(let a of qt(s,7,3.2,4))Ie(e,a[0],a[1]);for(let a of qt([[se(3)+2.6,3],[se(46)+2.6,46]],1.9))e.tree("bush",a[0],a[1],.95);for(let a of qt([[se(58)+2.6,58],[se(86)+2.6,86]],1.9))e.tree("bush",a[0],a[1],.95)})}var qs=[[50.65,150.06],[25.17,163.73],[47.74,200.02],[53.88,197.96],[122.13,167.54],[89.15,0],[5.65,58.68],[0,67.2],[38.7,131.3]],ml=[[-211,99.9],[-152,91],[-93,76.4],[-34.5,58.7],[12.5,36.6],[53.7,14],[83,-5],[112.5,-22.7],[142,-41.8],[168,-64]],gl={center:[60,97],R:142,lat:14.0459,lon:99.5138,gate:[30,41],dir:[.85,.53]},Qs=[[29.6,41.4],[35,51],[41.4,62.9],[52.1,82.9],[62.9,102.9],[70.7,118.6],[79.3,135.7],[85,152.9],[89.3,167.1],[92.6,177.6]],Qx=[[-211,63],[-93,36.6],[-22.8,10.2],[24.3,-13.4],[71.4,-38.4],[110,-70]],qx=[[-33,64],[-40.4,92.5],[-55,139.6],[-67,186.6],[-77,239.6],[-82,269]];function qd(i){Wi(i,{center:gl.center,R:gl.R,outline:qs,seed:11,fields:[{p:[[97,-8],[128,168],[132,240],[260,240],[260,-60],[120,-60]],c:"#E3DFC8",kind:5.955},{p:[[52,204],[124,173],[130,260],[-30,260],[-28,232],[22,214]],c:"#E3DFC8",kind:5.955},{p:[[-31,66],[-3,68],[36,133],[48,151],[23,165],[46,203],[20,214],[-30,232],[-70,236],[-64,180],[-52,138],[-38,92]],c:"#D9DDC6"}],water:[[[111.6,212],[121.4,211],[118,186],[107,187]]],roads:[{l:ml,w:9,dash:[0],edge:[-4,4]},{l:qx,w:6.4},{l:[[94,-6],[103.5,40],[116,104],[127.4,163],[131,200],[136,250]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[115.5,-10],[186,204],[198,250]],w:1.6,verge:0,c:"#D5CAB4"},{l:[[162,-51],[212,240]],w:1.6,verge:0,c:"#D5CAB4"}],rails:[Qx],houses:[[8.6,49.6,33,8.2,2.9,-38,1.3,1],[25,5.6,62,12,4.4,-28.4,1.7],[68.5,-22.5,40,13,4.4,-37,1.7,1],[103,-45,40,13,4.4,-36,1.7],[-28,-10,58,34,7,-28,2.4],[28,-40,46,28,7,-28,2.4,1],[-64.5,124,23,33,6.4,17,2.4],[-60,84,30,9,3.4,-13,1.3,1],[-57,207,14,10,3.4,32,1.4,1],[-38,189,15,9,3.4,32,1.4],[-34,113,12,9,3,24,1.2,1],[-14,109,10,7,3,60,1],[-18,143,9,8,3,20,1.1]],trees:[{in:[[-31,68],[-2,70],[36,133],[46,150],[22,165],[44,203],[18,214],[-30,230],[-66,232],[-60,180],[-50,138],[-38,92]],n:96,gap:7,t:["broad","broad","tall","round"],s:[.95,1.4],off:5},{in:[[-40,60],[10,34],[50,10],[40,0],[-20,28],[-70,48]],n:16,gap:7,t:["broad","round"]},{in:[[125,172],[131,172],[137,240],[130,240]],n:9,gap:6,t:["round","bush"],s:[1,1.6]},{in:[[-110,260],[-80,250],[-70,190],[-58,145],[-90,140],[-120,200]],n:16,gap:8},{in:[[95,-10],[130,-36],[150,-60],[110,-70],[60,-46]],n:14,gap:7,t:["broad","round","bush"]}],poles:[{l:ml,off:6.4,step:30}]})}var fl=["#C9CED1","#BFC5C8","#D3D7D9","#C4CACD"],$r=["#7E4037","#884A3E","#743A33","#935548"],pl=["#8A493D","#A3705F","#7B4036","#C0A093","#95594B"],tf=["#6A6E72","#74787C","#606468"],ef=[[18.2,63.9,32,13.2,-31.5,fl],[30.9,83.8,34,13,-30,fl],[42.1,103,32,13,-30.4,fl],[53.4,121.4,32,10.6,-27.3,fl],[61.6,139.2,29.5,12,-20.3,$r],[69.6,155.8,26.5,15.5,-22.6,$r],[44.6,170.2,27.5,11.6,-25,$r],[66.2,182.2,48,12.2,-20.5,$r],[69.6,51.6,49,12,-33,["#F2F2EE","#EDEEEA"],1],[74.5,66.9,44.5,12.6,-30.4,tf],[80.6,81.6,37,12.6,-30,pl],[88.6,103.6,33,14.2,-24.5,pl],[93.6,124.4,27.6,13,-18.3,pl],[99,145,24.6,12.4,-18.9,$r],[104.6,165.6,22,11.6,-20.5,pl]],fh=[[[33,120.6],[62.5,104.4]],[[36,185.6],[82,167.5]],[[73,99.5],[101,85.5]],[[78,119.8],[106,108.6]],[[84,139.6],[109.5,131]],[[92,159.4],[113.5,151.6]],[[23,98],[44,86]]];function ph(i,t,e){i.obj(60,97),i.patch(qs,.05,_(t),{kind:e})}function nf(i){let t=Qt(21);ph(i,"#BBAA90",4),i.obj(60,100);for(let e of fh)i.strip(e,4.4,.065,_("#8F9A62"),{kind:3});i.strip(Qs,5.4,.085,_("#CBC6BC")),i.patch([[24,46.4],[42,33.6],[48.5,42],[33,53]],.08,_("#CBC6BC"),{kind:0}),i.patch([[60,21.6],[87.6,2.6],[90,12],[66,26]],.08,_("#C6C0B4"),{kind:0}),ef.forEach(([e,n,s,r,o,a,l],c)=>li(i,e,n,s,r,o,{roof:a[0],vary:a,vent:l&&"#9BA0A3",wall:c%4===1?"shut":"net",side:"#CFC8BA",eave:2.8,ridge:2.8+r*.23})),Se(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.2,doors:3,wall:"#EFEDE6"}),i.at(41.6,38.8,-35,e=>{e.obj(0,0),e.box(0,0,16,4.6,.16,_("#5C97CC"),{y:3.3});for(let n of[-7.6,-2.5,2.5,7.6])e.box(n,-2,.2,.2,3.3,_("#E9E6DE"))}),Se(i,61.6,36.4,16.5,16.5,-33,{roof:"#6A6E72",vary:tf,eave:4.2,ridge:6.4,doors:2,wall:"#D9D4C9"}),Se(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F1EFE8",edge:"#DDE0DF"});for(let[e,n,s,r]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["round",84.6,8,1.3],["broad",52,155,1],["round",48.4,153,1.2],["tall",33,164,.9],["broad",38,160.4,.9],["round",22,79.5,1.3],["bush",26,77.6,1.5],["round",33,97,1.2],["bush",90,176.5,1.6],["round",86.4,181,1.3],["bush",100.5,175,1.5]])i.tree(e,n,s,r);for(let e of fh)ve(i,e,2.5,["bush","bush","round","palm","round"],t,[.75,1.15]);ve(i,[[93.4,14],[104,68],[119,145],[120.4,163]],3.1,["bush","round","bush","palm"],t,[.7,1.15]),ve(i,[[56,194.6],[84,182.6],[118,167.6]],3.4,["bush","round","broad"],t,[.7,1]),Pe(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7]],1.7,.16,"#C9C3B7"),Pe(i,[[50.4,150],[38.6,131.4],[.5,67.3]],1.7,.16,"#C9C3B7"),Tt(i,68.2,121.6,152,"#F5F5F3"),Tt(i,81.6,142,72,"#F2F2EE",!0),Tt(i,35.6,45.4,58,"#E5E3DD"),Tt(i,72,17.6,-34,"#F2F2EE",!0),Jn(i,57.4,88.4),Jn(i,66.5,108),Jn(i,82,129.5);for(let[e,n]of[[46,75],[66,107.6],[82,145]])i.obj(e,n),i.box(e,n,.2,.2,7.5,_("#A9A59D"))}function sf(i){let t=Qt(22),e=["#DCE1E2","#D5DBDD","#E3E7E7"];ph(i,"#9CB375",2),i.obj(60,100),i.strip(Qs,6.2,.085,_("#DAD5CA")),i.patch([[24,46.4],[44,32.4],[50,41],[33,54]],.08,_("#DAD5CA"),{kind:0}),i.patch([[62,20.6],[88,2.4],[90.5,13],[68,27]],.08,_("#DAD5CA"),{kind:0}),ef.forEach(([n,s,r,o,a],l)=>li(i,n,s,r,o,a,{roof:e[0],vary:e,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:2.9+o*.22,fans:1,solar:l%3===2?0:-1})),Se(i,47.4,47,17,17,-35,{roof:"#2F63B4",edge:"#28559C",eave:5.2,ridge:7.4,doors:3,wall:"#F7F5EF",door:"#2C3B44"}),i.at(41.6,38.8,-35,n=>{n.obj(0,0),n.box(0,0,16,4.6,.2,_(ee),{y:3.4});for(let s of[-7.6,-2.5,2.5,7.6])n.box(s,-2,.22,.22,3.4,_("#F7F5EF"));n.glow(0,-2,9)}),Se(i,61.6,36.4,16.5,16.5,-33,{roof:e[0],vary:e,eave:4.4,ridge:6.6,doors:2,wall:"#F7F5EF",door:"#6D8B57"}),Se(i,77.6,26.8,18,21,-34,{roof:"#F0F1EE",eave:7,ridge:9.4,doors:2,wall:"#F7F5EF",door:"#6D8B57",solar:1});for(let[n,s]of[[36.4,69.4],[47.5,89.4],[58,108.6],[67,90.6],[76,111.6],[84,131.6]])Jn(i,n,s,"#EEF0F0");for(let[n,s]of[[80,13.5],[84,11]])Jn(i,n,s,"#EEF0F0");for(let n of fh)ve(i,n,4.4,["round","broad","round"],t,[.85,1.05]);ve(i,[[93.6,14],[104,68],[119,145],[120,162]],5,["tall","round","broad"],t,[.8,1]),ve(i,[[56,194.6],[84,182.6],[118,167.6]],5,["tall","broad"],t,[.8,1]);for(let[n,s,r,o]of[["broad",50.6,31.4,1.5],["broad",57.4,26.6,1.42],["broad",45.4,34.6,1.1],["broad",52,155,1],["tall",33,164,.95],["broad",38,160.4,.95],["flower",27.4,51,1.3],["flower",30.6,56.4,1.2],["flower",23,53,1.2],["round",90,176,1.3]])i.tree(n,s,r,o);Pe(i,[[89.15,.4],[121.8,167.3],[53.8,197.7],[47.8,199.7],[25.6,163.7],[50.4,150],[38.6,131.4],[.5,67.3],[6,58.8],[26,44.6]],1.9,.2,"#F1ECE1"),Pe(i,[[34.6,38.6],[60,20.8]],1.2,.2,"#F1ECE1"),Tt(i,46.4,72.4,62,"#6D8B57",!0),Tt(i,72.5,17.6,-34,"#F2F2EE",!0),Tt(i,81.6,142,72,"#F2F2EE",!0);for(let[n,s]of[[30.5,46.6],[33,45],[35.6,43.2]])Tt(i,n,s,56,"#E5E3DD");for(let[n,s]of qt(Qs,21,3.8,14))Ie(i,n,s)}function rf(i){let t=Qt(23);ph(i,"#97B46D",2);let e=_("#DDD6C9");i.obj(60,97),i.strip(Qs,7,.085,e),i.patch([[5.8,59],[89,.6],[92.6,18],[15.5,74]],.075,_("#D8D0C1"),{kind:0}),hh(i,23.4,60,4,-35,{d:11,seed:1}),hh(i,67.6,31.4,8,-35,{d:12,seed:0});let n=(l,c,h,u)=>Tt(i,l,c,h,u);for(let l=0;l<15;l++){let c=l/14,h=40+44*c,u=31.6-30.6*c;t()<.62&&n(h+1.8,u+2.6,55,t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78"]))}Se(i,80,55.6,26,15,-34,{axis:"u",roof:"#3E4247",wall:"#EFE8DB",eave:5.4,ridge:8.8,doors:4,door:"#2C3B44",over:1.6}),i.glow(74,47,13);let s=[["#3E4247"],["#5A4B40"],["#3E4247",ee],["#6B5648"]],r=[],o=(l,c,h,u)=>{let[f,g]=s[u%4];r.push([l,c]),Yd(i,l,c,h,{roof:f,upper:g,car:t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22"])})};[[39.5,82,0],[27.6,88.6,1],[50,101.6,2],[37.5,108.4,3],[59,120.4,0],[47.6,126.6,1],[69.6,139.6,2],[57.6,144.2,3]].forEach(([l,c,h])=>o(l,c,60,h)),[[78,156.5,1],[66.4,160.6,0],[54.6,164.6,2],[42.6,168.6,3]].forEach(([l,c,h])=>o(l,c,160,h)),[[62,184.4,0],[74.4,180,1],[50.4,188.6,2]].forEach(([l,c,h])=>o(l,c,-20,h)),[[79.4,92,1],[87.4,110.6,0],[95.4,129.4,3],[101.6,148.4,2],[106.6,164.4,1]].forEach(([l,c,h])=>o(l,c,-114,h)),[[93.6,86.6,2],[100.6,105.6,1]].forEach(([l,c,h])=>o(l,c,66,h)),i.strip([[33,95.6],[18,77.6]],4.6,.08,e),i.strip([[86.4,158],[60,173.6],[38,180]],5.4,.08,e),Yn(i,66,82.6,6.4,4.4,6),Cn(i,60.6,73.4,4.6,4.6),i.strip(He([[56,87],[62,76.6],[70,75.6],[75.6,81],[72,89.4],[64,91]],5),1.6,.075,_("#E9E1D2"));let a=l=>he(Ke(qs,3),l[0],l[1])&&on(l,Qs)>5&&r.every(c=>Math.hypot(c[0]-l[0],c[1]-l[1])>7.6)&&!(l[1]<74-l[0]*.62+8)&&Math.hypot(l[0]-80,l[1]-55.6)>17&&Math.hypot(l[0]-66,l[1]-82.6)>8.5;for(let l of ue(t,[0,0,122,200],92,4.4,a))i.tree(t.pick(["broad","round","tall","flower","round"]),l[0],l[1],t.r(.65,1));for(let[l,c]of qt([[36,36.6],[87,1.6]],6.4,1.4,3))i.tree("round",l,c,1.05);for(let[l,c]of qt(Qs,15,4.2,20))Ie(i,l,c);ve(i,Ke(qs,1.5).slice(0,6),2.4,["bush"],t,[.8,1])}var Ml=[[256.01,208.21],[233.34,0],[0,15.24],[35.39,220.46]],_l=[[29,347],[35,293],[33,240],[27.6,205],[12,110],[-4.6,15],[-17,-53],[-32,-108]],e_=[[-6,21],[-60,33.7],[-143.7,53],[-243.7,126]],vl={center:[124,110],R:208,lat:14.0503,lon:99.5598,gate:[20,113.6],dir:[.12,.99]},Mi=82.7,bl=[[17,113.8],[60,112],[150,107.8],[252,103.4]],je=[[97.2,158.6],[126,158],[155.2,156.6],[184.5,155.5],[212.9,154.4],[241.4,153.7]],le=[[53.5,60.6],[82.4,59],[110.7,58],[139.1,56.5],[168.9,55.5],[197.9,54.3]],Sl=(i,t,e,n)=>{let s=Math.cos(Mi*Math.PI/180),r=Math.sin(Mi*Math.PI/180),o=(a,l)=>[i+s*a-r*l,t+r*a+s*l];return[o(-n,-e),o(n,-e),o(n,e),o(-n,e)]},yl=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2];function af(i){Wi(i,{center:vl.center,R:vl.R,outline:Ml,seed:31,fields:[{p:[[-150,40],[-8,26],[10,110],[26,206],[30,250],[-60,262],[-150,220]],c:"#D6DBC3"},{p:[[-6,10],[-18,-50],[-34,-110],[-160,-110],[-160,40],[-60,28]],c:"#E2DEC9"},{p:[[2,8],[180,-4],[176,-110],[-20,-110],[-10,-50]],c:"#E3DFC8",kind:5.52},{p:[[240,-2],[262,210],[352,200],[352,-40],[250,-60]],c:"#DADDC6"},{p:[[40,228],[252,217],[262,262],[36,262]],c:"#DFE0CB"},{p:[[262,214],[352,208],[352,330],[250,330]],c:"#E3DFC9"}],roads:[{l:_l,w:6.6,dash:[0]},{l:e_,w:5.6},{l:[[256,103],[282,102],[276,60],[282,10]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[34,252],[110,249],[170,246]],w:3,verge:0,c:"#DCD0BB"}],houses:[[86.6,268,9,15,3.2,-4,1.6],[104,272,9,7,3,0,1.2,1],[148,265,12,17,3.4,4,1.8,1],[131,318,10,16,3.4,-20,1.6],[150,312,12,11,3.2,-10,1.6,1],[-116,166,24,13,4.4,-62,2,1],[-128,140,26,12,4.4,-62,2],[-104,188,24,11,4,-62,1.8],[-122,116,14,11,3.6,-30,1.6]],trees:[{in:[[-140,46],[-12,32],[6,110],[22,204],[26,246],[-60,256],[-140,220]],n:330,gap:5.6,t:["broad","tall","round"],s:[.7,1.15],lod:"cxl",off:7},{in:[[238,-4],[260,208],[346,196],[346,-40],[250,-60],[186,-46],[190,-4]],n:110,gap:7.5,t:["broad","broad","round","tall"],s:[.9,1.5],lod:"cxl"},{in:[[8,9],[180,-3],[180,-14],[6,-4]],n:20,gap:7,t:["round","bush","broad"],s:[.8,1.2],lod:"cxl",off:3},{in:[[40,226],[250,215],[262,330],[36,330]],n:60,gap:9,t:["broad","round","bush"],s:[.8,1.3],lod:"cxl",not:[[[40,226],[180,219],[180,244],[40,250]]]},{in:[[-160,30],[-14,6],[-40,-110],[-160,-110]],n:26,gap:14,t:["broad","round"],s:[.9,1.4],lod:"cxl"},{in:[[-10,-10],[180,-20],[170,-108],[-24,-108]],n:10,gap:18,t:["round","bush"],s:[.8,1.2],lod:"cxl"}],poles:[{l:_l,off:-5.2,step:34}]})}var xl=["#5F5A57","#69635F","#57524F","#716B66"],n_=["#43454C","#3B3D44","#4C4E55"],of=["#DCE1E2","#D5DBDD","#E3E7E7"],lf=(i,t,e)=>{i.obj(124,110),i.patch(Ml,.05,_(t),{kind:e})};function cf(i,t){i.obj(124,110),i.strip(bl,8,.085,_(t)),i.strip([[33,14.6],[120,9],[214,3.2]],3.6,.08,_(t)),i.strip([[42,211.5],[140,206],[250,199.6]],3.6,.08,_(t)),i.strip([[36.8,14],[48.5,107.5]],5.4,.08,_(t)),i.strip([[81.6,113],[93.6,207]],4.2,.08,_(t));for(let e of[...je,...le]){let n=Sl(e[0],e[1],.1,46);i.strip([[n[0][0]-8.7,n[0][1]+1.1],[n[1][0]-8.7,n[1][1]+1.1]],2.6,.078,_(t))}}function i_(i){i.at(66.4,111.6,-2.6,t=>{t.obj(0,0);for(let e of[-1,1])t.box(0,e*3,5,.35,5.2,_("#F4F5F5"));t.gable(0,0,5.4,6.6,5.2,6.8,{axis:"u",walls:!1,roof:_("#EDF1F4"),over:.6,edge:_("#7FB2DF")});for(let e of[-1,1])t.face("m",[[e*2.72,-3.2,5.2],[e*2.72,3.2,5.2],[e*2.72,0,6.7]],_("#7FB2DF"),[0,0,5])})}function mh(i,t){Se(i,49.4,197.6,21,16.4,Mi,{roof:t?"#E3E7E7":"#DCE4EC",wall:"#F1EFE8",eave:4.4,ridge:6.6,doors:3}),Se(i,20.6,43.8,41,19,77,{roof:t?"#D5DEE8":"#C3D1E6",wall:"#E9ECEF",eave:5.6,ridge:8.2,doors:4,solar:t?1:0}),i.at(64,126.6,-4,e=>{e.obj(0,0),e.hip(0,0,9,7,3.3,5.2,{roof:_("#4F7FB5"),over:1}),e.box(0,0,8.6,6.6,3.1,_("#F6F4EE"),{y:.2}),e.box(0,-3.34,5,.1,1.5,_("#2C3B44"),{y:1.1,mat:"g"}),e.glow(0,-5,7)}),i_(i);for(let[e,n]of[[19.6,118.6],[18,108.6]])i.obj(e,n),i.box(e,n,1,1,2.6,_("#D9D3C7"))}function hf(i){let t=Qt(41);lf(i,"#CBB592",4),cf(i,"#C9C4B9"),mh(i),i.obj(64,128),i.patch([[52,118.6],[79,117.4],[82,131],[72,139],[60,137]],.07,_("#7FA05A"),{kind:2}),je.forEach((s,r)=>li(i,s[0],s[1],91,13,Mi,{roof:xl[0],vary:xl,sheet:6,net:"#5C5A52",eave:2.7,ridge:5.2,gable:"#9A948A"})),le.forEach((s,r)=>li(i,s[0],s[1],90,12.6,Mi,{roof:xl[0],vary:[1,3,4].includes(r)?n_:xl,sheet:6,net:"#5C5A52",wall:[1,3,4].includes(r)?"shut":"net",side:"#4C4E55",eave:2.7,ridge:5.2,gable:"#9A948A"}));let e=(s,r,o,a,l=5,c=[.75,1.1])=>{let[h,u]=yl(s,r),f=Sl(h+1.6,u,l,42);i.obj(h,u),i.patch(f,.066,_("#8E9B5E"),{kind:3});for(let g of ue(t,[h-16,u-46,h+16,u+46],o,2.2,p=>he(f,p[0],p[1])))i.tree("lo-"+t.pick(a),g[0],g[1],t.r(...c))},n=["palm","palm","bush","round"];e(le[0],le[1],62,n,4.4),e(le[1],le[2],74,n,5),e(le[2],le[3],74,n,5),e(le[4],le[5],58,n,4),e([197.9,54.3],[224,52.6],40,n,2.6),e(je[4],je[5],34,["bush","round"],3.6);for(let[s,r,o,a]of[["broad",45,177.6,1.95],["broad",77.6,185,1.75],["round",78.6,199,1.3],["round",83.6,158,1.5],["round",81.6,147,1.3],["broad",34,160,1],["round",32,146,1.4],["round",30.6,132,1.5],["broad",33.6,153,.9],["round",138,193,1.6],["round",137.4,171,1.1],["round",136,157,1.2],["round",135,147,1.1],["round",134.6,134,1.4],["round",134,123.6,1.3],["round",114.6,195.6,1.2],["broad",172,193,1],["round",167,156,1.4],["broad",163,133,.9],["round",162.6,125,1.4],["broad",201,183,1.05],["round",156,88,1.3],["round",157.6,96,1.2],["round",153,42,1.4],["round",38,60,1.2],["broad",226,191,.8],["palm",27,119.6,1],["palm",31,119,1.05],["palm",35,118.6,.98],["palm",27,106.6,1.02],["palm",31,106.2,.96],["palm",43,120,1],["broad",12,11.6,1.1]])i.tree(s,r,o,a);i.at(133.4,114.6,-3,s=>{s.obj(0,0),s.box(0,0,8,5,.14,_("#4C6FC0"),{y:2.6});for(let r of[-1,1])for(let o of[-1,1])s.box(r*3.7,o*2.2,.12,.12,2.6,_("#D9D4CA"))}),Pe(i,[[33.6,219],[18.6,117.4]],1.8,.2,"#CFC8BC"),Pe(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.6,.16,"#CFC8BC"),Tt(i,40,111,-3,"#F5F5F3"),Tt(i,52,199,80,"#F2F2EE",!0),Tt(i,31,78,78,"#F2F2EE",!0),$s(i,88,109.6,1.2,3);for(let[s,r]of qt(bl,34,5,30))i.obj(s,r),i.box(s,r,.2,.2,7.5,_("#A9A59D"))}function uf(i,t,e){lf(i,"#9DB573",2),cf(i,"#DAD5CA"),[...je,...le].forEach((n,s)=>{li(i,n[0],n[1],91,12.8,Mi,{roof:of[0],vary:of,sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",post:"#E9E5DB",eave:2.9,ridge:5.5,fans:1,solar:e(s)});let r=s<6?-1:1,[o,a]=n;Jn(i,o+r*6-7.4,a+r*47.6,"#EEF0F0")})}function df(i){let t=Qt(42);uf(i,t,e=>e%2?0:-1),mh(i,1);for(let[e,n]of[[le[0],le[1]],[le[1],le[2]],[le[2],le[3]],[le[3],le[4]],[le[4],le[5]],[je[0],je[1]],[je[1],je[2]],[je[2],je[3]],[je[3],je[4]],[je[4],je[5]]]){let s=Sl(...yl(e,n),.1,40);ve(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad","lo-round"],t,[.85,1.05])}s_(i,t),i.obj(224,52),ve(i,[[212,8],[222,94]],6,["lo-broad","lo-round"],t,[.9,1.1]),ve(i,[[222,8],[231,92]],6,["lo-broad","lo-tall"],t,[.9,1.1])}function s_(i,t){i.obj(58,150),Yn(i,58,158,11,13,7);for(let[e,n,s,r]of[["broad",45,178,1.5],["broad",77.6,186,1.4],["flower",45,143,1.4],["flower",71,145,1.4],["round",74,168,1.4],["broad",38,160,1],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",34,88,1.1],["flower",41,96,1.3],["broad",12.6,12.6,1]])i.tree(e,n,s,r);Pe(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),Pe(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),ve(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),ve(i,[[18.6,102],[14,74]],3.4,["bush","round"],t,[.9,1.1]),Tt(i,45,111.2,-3,"#F2F2EE",!0),Tt(i,100,109.4,177,"#6D8B57",!0),Tt(i,180,106,-3,"#F2F2EE",!0);for(let e=0;e<4;e++)Tt(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of qt(bl,26,5.2,18))Ie(i,e,n)}function ff(i){let t=Qt(43);uf(i,t,e=>e<6?2:-1),mh(i,1),i.at(59,160,Mi,e=>{Se(e,0,0,40,18,0,{roof:"#3E4247",wall:"#F4F1E9",eave:7,ridge:9.6,doors:4,door:"#6D8B57"}),e.obj(26,0);for(let[n,s]of[[25,-5],[25,1.6],[31.6,-5],[31.6,1.6]])e.cyl(n,s,3,3,0,12.6,_("#E6E9EA"),{n:24}),e.cyl(n,s,3,.3,12.6,14.4,_("#D2D7D9"),{n:24});e.box(28.3,-1.6,1.4,1.4,17,_("#C9CED1")),e.bar([28.3,-1.6,16.6],[12,0,9.6],.8,_("#C9CED1"))}),i.at(33,86,80,e=>{e.obj(0,0),e.patch([[-14,-8],[14,-8],[14,8],[-14,8]],.08,_("#DAD5CA"),{kind:0}),$s(e,-8,0,4.6,4.6,"#7E9B77"),$s(e,3,0,4.6,4.6,"#7E9B77")}),li(i,224.6,52.4,88,12.8,Mi,{roof:"#A9C08B",vary:["#A9C08B","#B3C897","#A1B983"],sheet:6,wall:"shut",side:"#F1EDE3",gable:"#F1EDE3",low:"#B9C6AE",eave:2.9,ridge:5.5,fans:1,solar:-1}),Jn(i,222.6,99.4,"#EEF0F0");for(let e=0;e<5;e++){let[n,s]=yl(je[e],je[e+1]);i.at(n+1.4,s,Mi,r=>{for(let o=0;o<9;o++){let a=-38+o*9.4;r.obj(a,0),r.face("m",[[a,-3.4,.7],[a+6.4,-3.4,.7],[a+6.4,3.4,2.1],[a,3.4,2.1]],_("#2B4473"),[a+3,0,-9]),r.face("m",[[a,-3.4,.66],[a+6.4,-3.4,.66],[a+6.4,3.4,2.06],[a,3.4,2.06]],_("#B9BEC2"),[a+3,0,99]);for(let l of[.9,5.5])r.box(a+l,1.6,.14,.14,1.7,_("#9A9FA2"));for(let l of[2.13,4.26])r.face("m",[[a+l-.05,-3.4,.74],[a+l+.05,-3.4,.74],[a+l+.05,3.4,2.14],[a+l-.05,3.4,2.14]],_("#8FA3C6"),[a+3,0,-9])}})}for(let[e,n]of[[le[0],le[1]],[le[1],le[2]],[le[2],le[3]],[le[3],le[4]],[le[4],le[5]]]){let s=Sl(...yl(e,n),.1,40);ve(i,[[s[0][0]+1.8,s[0][1]],[s[1][0]+1.8,s[1][1]]],5.6,["lo-round","lo-broad"],t,[.85,1.05])}for(let[e,n,s,r]of[["broad",77.6,190,1.2],["palm",27,119.6,1.05],["palm",33,119.2,1.05],["palm",39,118.8,1.05],["palm",45,118.4,1.05],["palm",26,107.4,1.05],["palm",32,107,1.05],["palm",38,106.6,1.05],["broad",12.6,12.6,1],["flower",78,128,1.4],["round",34,206,1.3]])i.tree(e,n,s,r);Pe(i,[[33.6,219],[18.6,117.4]],1.9,.24,"#F1ECE1"),Pe(i,[[16.6,108],[1.4,16.4],[232,1.2],[254.6,207],[35.6,219.2]],1.9,.24,"#F1ECE1"),ve(i,[[36.4,214],[23.4,124]],3.4,["bush","round"],t,[.9,1.1]),Tt(i,45,111.2,-3,"#F2F2EE",!0),Tt(i,100,109.4,177,"#6D8B57",!0),Tt(i,180,106,-3,"#F2F2EE",!0),Tt(i,44,150,80,"#F2F2EE",!0);for(let e=0;e<4;e++)Tt(i,31+e*3,128-e*.2,84,["#F4F4F2","#DAD7D0","#3A3D42","#F0F0EE"][e]);for(let[e,n]of qt(bl,26,5.2,18))Ie(i,e,n)}var Xi=[[104.18,213.48],[97.17,151.23],[50.4,-11],[-3.2,-6.4],[39.64,221.21]],El=[[37.4,-98],[40,-64],[45.4,-42],[53.4,-20],[55.6,-11],[58.8,0],[72.6,50],[86.2,100],[100.4,151],[107.6,213.5],[113,262],[117.5,330]],Al={center:[52,105],R:156,lat:14.0485,lon:99.5883,gate:[70.4,60.4],dir:[.186,.98]},gh=[[31.4,85.4],[33.4,121.8],[58.3,117.4],[54,98],[50.6,84.2]],o_=[43,45.5],wl=[[1.6,-3.6],[5,14],[9.8,38],[14.8,62],[19.6,86],[25,112],[31,141]],xh=[[14.7,14.3,82],[16.6,25.1,80.4],[20.3,37.4,67],[23.7,48.4,65],[28.1,58.1,68.4]];function gf(i){Wi(i,{center:Al.center,R:Al.R,outline:Xi,seed:41,fields:[{p:[[27,232],[106,226],[112,276],[30,284]],c:"#CFDABB",kind:2},{p:[[-150,240],[24,230],[26,290],[-150,300]],c:"#E3DFC9"},{p:[[-60,16],[-5,13],[6,82],[-46,86]],c:"#DADDC6",kind:5.944},{p:[[-60,14],[-6,11],[-10,-9],[-60,-5]],c:"#D6DBC1"},{p:[[-160,-10],[-64,-6],[-62,160],[-60,226],[-160,236]],c:"#E3DFC8"},{p:[[63,-8],[70,18],[220,12],[220,-80],[44,-80],[46,-44]],c:"#E3DDC8"},{p:[[77,40],[89,82],[150,78],[150,36]],c:"#D8DDC3"},{p:[[108,160],[118,262],[220,250],[220,150],[106,146]],c:"#D9DDC5"}],water:[[[-6.6,176],[-7.6,205],[21.6,202],[18.2,172]]],roads:[{l:El,w:5.8},{l:[[-130,-7],[-30,-11.6],[20,-15],[49,-17.4]],w:3.2,verge:0,c:"#DCD0BB"},{l:[[104,220.5],[72,224.5],[36,228.6],[-20,235],[-60,239],[-160,247]],w:4,verge:0,c:"#DCD0BB"},{l:[[-9.4,-8],[-7.4,2],[-2,30],[4.4,62],[9.6,90],[14,112]],w:2.6,verge:0,c:"#DFD5C4"},{l:[[75,37.4],[110,34],[220,26]],w:4.4,verge:0,c:"#DFD5C4"},{l:[[103,149],[122,146],[140,141]],w:3.2,verge:0,c:"#DCD0BB"}],houses:[[3,-21,58,5.6,3.2,-4,.9],[-36,-42,17,28,4.6,6,0],[18,-38,26,9,4,-4,1.4,1],[-14,-52,22,16,4.2,4,0,1],[-37,110,16,15,3.8,6,2,1],[-31,133,8,13,3.4,8,1.4],[1,171.6,8,5.6,2.8,-6,1,1],[-5,160,6.4,15,3,-24,1.4],[6,142,5.6,8,2.8,4,1,1],[101,100.6,16,9,3.2,-9,1.8,1],[113.5,122,10,9,3.4,-9,1.8],[138,125,17,19,4.2,-6,2.2],[121,87,15,10,3.6,-4,1.8,1],[172,160,8,20,3.6,-8,1.6]],trees:[{in:[[-36,88],[6,84],[17,122],[28,160],[38,224],[-24,230],[-40,160]],n:130,gap:5.8,t:["broad","broad","round","tall","palm"],s:[.85,1.3],off:4.6},{in:[[-14,-6],[-4,-6],[16,90],[6,90]],n:20,gap:4.6,t:["round","broad"],s:[.8,1.05],off:2.6},{in:[[-60,18],[-8,14],[4,82],[-44,84]],n:26,gap:7.5,t:["round","bush"],s:[.7,1]},{in:[[90,84],[104,148],[150,144],[150,80]],n:40,gap:6,t:["broad","round","palm"],s:[.8,1.15]},{in:[[108,152],[116,212],[180,202],[180,150]],n:66,gap:6,t:["broad","tall","round"],s:[.85,1.3]},{in:[[80,42],[90,80],[150,76],[150,38]],n:34,gap:6.4,t:["round"],s:[.75,1]},{in:[[66,4],[74,32],[120,28],[118,2]],n:14,gap:7,t:["broad","round","bush"],s:[.8,1.15]},{in:[[118,214],[122,262],[200,250],[200,208]],n:40,gap:7,t:["round"],s:[.8,1]},{in:[[32,-24],[50,-26],[42,-60],[30,-60]],n:9,gap:6},{in:[[-160,96],[-64,96],[-64,226],[-160,226]],n:14,gap:14},{in:[[-50,230],[100,220],[104,232],[-46,244]],n:14,gap:8,t:["bush","round"]}],poles:[{l:El,off:4.4,step:27}]})}var ds=["#6B4440","#643E3A","#734B46","#5E3A37"],pf={wall:"#EFE3BE",end:"#BFE0E4",roof:ds[0],vary:ds,slab:"#BDB6AA",post:"#9FB9BE",door:"#8A3F2A"},mf={wall:me,end:me,roof:un,slab:Re,post:ee,door:_e};function xf(i,t,e,n,s){i.at(t,e,n,r=>{let o=_(s.roof),a=s.vary&&s.vary.map(c=>_(c));r.obj(0,0),r.box(0,0,10.3,12.6,.32,_(s.slab));for(let c of[-1,1])r.gable(c*2.6,2.2,5.05,8,3,5.2,{axis:"v",y:.3,wall:_(s.wall),end:_(s.end),roof:o,vary:a,sheet:2.7,over:.2,overEnd:.6,th:.1,edge:o,soffit:_("#B9A894")}),r.box(c*2.6,-1.84,5,.08,2.35,_(s.wall),{y:.32}),r.box(c*1.35,-1.9,1.1,.1,2,_(s.door),{y:.34,mat:s.door===_e?"g":"m"}),r.box(c*3.5,-1.9,1.5,.1,1.1,_(_e),{y:1.15,mat:"g"}),r.box(c*5.14,2.4,.1,1.5,1.1,_(_e),{y:1.2,mat:"g"}),s.slab===Re&&(r.box(c*3.4,-4.4,1.5,.7,.45,_("#FBFAF6"),{y:.32}),r.box(c*1.5,-4.2,.7,.7,.4,_(ee),{y:.32}));let l=[[-5.25,-1.5,2.86],[5.25,-1.5,2.86],[5.25,-6.45,2.2],[-5.25,-6.45,2.2]];r.face("r",l,o,[0,-4,-30],[[0,0],[11.7,0],[11.7,5],[0,5]]),r.face("m",l.map(c=>[c[0],c[1],c[2]-.12]),_("#B9A894"),[0,-4,40]),r.face("m",[l[2],l[3],[l[3][0],l[3][1],2.05],[l[2][0],l[2][1],2.05]],o,[0,0,2]);for(let c of[-5,-1.7,1.7,5])r.box(c,-6.2,.16,.16,2.2,_(s.post));r.glow(0,-6,8,.12,.5)})}function _f(i,t){i.at(41.3,70.8,46,e=>{let n=_(t.roof),s=_(t.wall),r=_(_e);e.obj(0,0),e.box(0,-.4,15.6,15.6,.3,_(t.slab)),e.box(0,.4,13,12.6,3,s,{y:.3}),e.hip(0,.4,13,12.6,3.3,5.9,{roof:n,over:1.5,edge:n,soffit:_("#B9A894")}),e.box(.4,-.6,7.6,11.6,3.1,s,{y:3.5}),e.gable(.4,-.6,7.6,11.6,6.5,8.7,{axis:"v",y:6.4,wall:s,roof:_(t.top||t.roof),over:.9,overEnd:1.4,edge:_(t.top||t.roof),soffit:_("#B9A894")}),e.box(.4,-7.4,7,2.2,.2,_(t.door===_e?Re:"#8A5A44"),{y:3.35}),e.box(.4,-8.4,7,.1,.95,_(t.post),{y:3.5,mat:t.door===_e?"g":"m"});for(let o of[-1,1])e.box(.4+o*3.35,-8.3,.24,.24,6.2,s);e.box(.4,-6.46,3,.1,2.2,r,{y:3.6,mat:"g"});for(let[o,a]of[[-3.8,2.2],[.4,2.4],[4.4,2.2]])e.box(o,-5.96,a,.1,1.9,o===.4?_(t.door):r,{y:o===.4?.4:1,mat:o===.4&&t.door!==_e?"m":"g"});for(let o of[-1,1])e.box(.4+o*3.84,-1,.1,2.2,1.3,r,{y:4.6,mat:"g"}),e.box(o*6.54,.6,.1,2.6,1.3,r,{y:1.3,mat:"g"});e.glow(0,-9,10,.12,.55)})}function vf(i,t){let[e,n]=o_;i.obj(e,n),i.prism(Ue(e,n,12.5,48),.16,_(t?"#F1ECE1":"#D9D4C9")),i.patch(Ue(e,n,12.1,48),.18,_(t?"#DDD5C6":"#ABA69C"),{kind:0}),i.prism(Ue(e,n,9.3,44),.42,_(t?"#F1ECE1":"#D6D0C4")),i.patch(Ue(e,n,8.7,44),.44,_(t?"#8FB167":"#7C9450"),{kind:t?2:3}),i.patch(t?Ue(e,n,6.4,36):Ne(42.4,47.2,5,3.4,4),.46,_(t?"#3E716C":"#6C7657"),{mat:"w"})}function _h(i,t,e,n="#CDBFA6",s="#56705A"){i.obj(44,103),i.prism(Ke(gh,-1.1),.16,_(n),{topMat:"gnd"}),i.patch(gh,.19,_(s),{mat:"w"});let r=Ke(gh,.9),o=["#7FA35A","#8DB063","#719550","#9ABB70"];for(let a of ue(t,[31,83,59,122],Math.round(520*e),1.05,l=>he(r,l[0],l[1])))i.patch(Ue(a[0],a[1],t.r(.42,.78),7),.225,_(t.pick(o)),{mat:"m"})}var Tl=[[20.5,90],[27.4,116],[33.5,142],[38,166],[44,196],[48.4,216],[41,218],[35.6,192],[30,162],[24,130],[16.5,90]];function yf(i,t,e=46){for(let n of ue(t,[15,88,50,220],e,3.6,s=>he(Tl,s[0],s[1])))i.tree(t.pick(["broad","broad","round","broad","tall"]),n[0],n[1],t.r(.75,1.1));for(let[n,s,r,o]of[["broad",54.6,92.6,1.15],["broad",57,97.6,1],["broad",53,77.4,1],["broad",58,74.4,1.3],["broad",57.4,81.6,1.15],["broad",71,73.4,1.1],["round",65,78,1.2],["broad",24.6,92,1.15],["broad",28.4,86.4,1],["palm",46.4,84.6,1.15],["palm",33.4,64.4,.8],["palm",31.2,63.2,.7],["broad",10.6,38.4,1.05],["broad",24.4,3.4,.95],["round",15.6,-6,1.2],["round",61.6,29.4,1.2],["broad",57.4,42.4,.8],["round",53,36,1.3],["round",47.6,58.6,1.2],["round",53.6,57,1.1],["round",17,62,1.1],["round",18.4,71,1.2],["round",20.4,76,1.3]])i.tree(n,s,r,o);for(let[n,s]of qt([[36,124.6],[60,120.4]],4.6,0,1))i.tree("round",n,s,t.r(1,1.3))}function Mf(i){let t=Qt(51);i.obj(50,100),i.patch(Xi,.05,_("#C9AE8E"),{kind:4}),i.patch([[39.4,127],[60,122.6],[62,100],[71,78],[77,82],[96.4,151.2],[103.2,212.2],[48.6,218.6],[44,180]],.06,_("#D8B692"),{kind:4}),i.patch([[5.6,-3.4],[48.6,-8],[54,5],[29,4],[24,9],[8,8]],.06,_("#D3C2A4"),{kind:4}),i.obj(14,60),i.strip(wl,6.4,.075,_("#8BA05A"),{kind:3}),i.strip(wl.map(([e,n])=>[e-.6,n]),1.7,.1,_("#6F8455"),{mat:"w"}),i.strip([[2,-3.6],[20,-6],[37,-8]],2.6,.1,_("#7F8C6C"),{mat:"w"}),i.obj(44,36),i.patch([[20.8,9],[29.6,12.4],[57.2,7],[58.6,13],[60.6,31],[65.4,48],[69.6,61],[68,66.6],[56.4,66],[50,62],[36,60.6],[31,51],[27.4,40.4],[23.8,30],[22,19.4]],.08,_("#B4AFA5"),{kind:0}),i.patch([[31.8,16.2],[34,27.4],[60,22.4],[57.6,12.4]],.1,_("#C3AD9B"),{kind:4}),i.patch([[31.8,16.2],[32.9,21.6],[58.8,17],[57.6,12.4]],.11,_("#B0B0AE"),{kind:4});for(let e of xh)xf(i,...e,pf);_f(i,{...pf,top:"#8D626B"}),vf(i,!1),i.at(42.4,6,-13.8,e=>{e.obj(0,0),e.box(0,0,26.6,6.4,.14,_("#AFA99E")),e.gable(0,0,26.6,6.4,3,4.1,{axis:"u",walls:!1,roof:_(ds[0]),vary:ds.map(n=>_(n)),sheet:3,over:.35,edge:_(ds[1]),soffit:_("#A9998A")});for(let n=0;n<=6;n++)for(let s of[-1,1])e.box(-13+n*4.33,s*3,.18,.18,3,_("#B9B3A8"));e.box(-8,0,7,2.6,1.1,_("#8C7A66")),e.box(4,.4,5,2.2,.9,_("#7D8B78"))}),i.at(34.4,81.4,-20,e=>{e.obj(0,0),e.gable(0,0,10.4,12,3,3.7,{axis:"v",walls:!1,roof:_("#B9B8B2"),vary:["#B9B8B2","#AEADA7","#C5C4BE"].map(n=>_(n)),over:.3,edge:_("#9E9D97"),soffit:_("#8F8D86")});for(let n of[-1,0,1])for(let s of[-1,0,1])e.box(n*4.9,s*5.6,.18,.18,3,_("#B5AEA2"))}),Se(i,28.4,71.6,4.6,5,-22,{roof:ds[0],wall:"#DCD2BB",eave:2.4,ridge:3.1,doors:1,over:.3}),i.at(23.2,72.8,20,e=>{e.obj(0,0);for(let n of[-1,1])for(let s of[-1,1])e.box(n*1.1,s*1.1,.16,.16,6.6,_("#A9A59D"));e.box(0,0,2.6,2.6,.16,_("#A9A59D"),{y:4.2}),e.cyl(0,0,.95,.95,4.36,6.2,_("#4F86C2"),{n:18}),e.gable(0,0,2.6,2.6,6.6,7.1,{axis:"u",walls:!1,roof:_("#C9C4BA"),over:.3})}),_h(i,t,1),yf(i,t);for(let e of ue(t,[34,37,52,54],34,1.7,n=>Math.hypot(n[0]-43,n[1]-45.5)<8&&Math.hypot(n[0]-42.4,(n[1]-47.2)*1.3)>5))i.tree("bush",e[0],e[1],t.r(.7,1.2));for(let[e,n,s]of[[35.8,43.4,1],[37.4,40.4,1.1],[36,41,.9],[49.6,60.2,.7]])i.tree("flower",e,n,s,void 0,0);for(let[e,n]of[[68,194],[74.6,194.4],[80,193.6],[57,187.4],[57.4,179.6],[61,175],[75,180],[66,170],[65,163.6],[61,201]])i.obj(e,n),i.cyl(e,n,2.3,.5,.05,1,_("#8F8272"),{n:9});i.obj(75,133),i.cyl(75,133.6,4.2,.4,.05,1.7,_("#DDB56C"),{n:16}),i.cyl(75.6,127,3.4,.4,.05,1.5,_("#A5A6AA"),{n:16});for(let[e,n,s,r,o]of[[84,128,8,8.5,3],[68,97,5,4,5],[55,146,6,5,8],[66,148,4,5,2]])i.patch(Ne(e,n,s,r,o),.075,_("#A8967F"),{kind:4});i.patch(Ne(85,129,5.6,6.4,7),.095,_("#9C978B"),{mat:"w"});for(let e of ue(t,[7,-4,50,6],60,1.9,n=>he([[8,-2],[48,-6.6],[52,1],[29,2.4],[22,7],[9,6]],n[0],n[1])&&Math.hypot(n[0]-24.4,n[1]-3.4)>4))i.obj(e[0],e[1]),i.cyl(e[0],e[1],.42,.42,.05,.5,_("#A98F78"),{n:9,top:_("#5F5147")});Pe(i,[[57,11.8],[50.2,-10.7],[-3,-6.1]],1.35,.18,"#C98F7E","#D9A696"),i.obj(58.4,16),i.strip([[57.4,13.2],[59,18.6]],.08,.15,_("#8FB6CC"),{h:1.3,mat:"m"}),Pe(i,[[59.3,19.6],[68.6,52.4]],1.1,.08,"#7C4734"),Pe(i,[[72.8,66.8],[97,151.2],[104,213.2]],.55,.16,"#B8AC9C"),i.at(70.6,60.6,73.6,e=>{e.obj(0,0);for(let n of[-3.4,3.4])e.box(n,0,.7,.7,3.2,_("#4F86C2")),e.box(n,0,.8,.8,.5,_("#E3C25B"),{y:1.2});e.gable(0,0,9.6,1.5,3.2,3.8,{axis:"u",walls:!1,roof:_(ds[0]),over:.4})}),Tt(i,61.6,61.4,-8,"#F5F5F3")}var bf="#93B269",vh="#DDD5C6";function yh(i){i.obj(50,100),i.patch(Xi,.05,_(bf),{kind:2}),i.obj(14,60),i.strip(wl,3.4,.07,_("#7F9F5C"),{kind:3}),i.strip(wl.map(([t,e])=>[t-.4,e]),1.5,.1,_("#4F7E76"),{mat:"w"})}function Mh(i,t,e=[68.8,55],n=[71.9,65.8]){Pe(i,[e,[50.2,-10.7],[-3,-6.1]],1.6,.22,"#F1ECE1"),Pe(i,[n,[97,151.2],[104,213.2],[40,220.9]],1.6,.22,"#F1ECE1");let s=[e,n].map(([r,o])=>[r-.3,o]);Wd(i,s[0],s[1],ee),ve(i,[[56,15],e],3.1,["round","bush"],t,[.9,1.1]),ve(i,[[n[0]-1,n[1]+4],[94.8,151],[101.4,211]],4.4,["round","tall","round","broad"],t,[.75,.95]),ve(i,[[50,217],[100,211.4]],5,["broad","round"],t,[.8,1])}function a_(i,t,e,n){i.at(t,e,n,s=>{s.obj(0,0),s.box(0,-1,6.4,9,.35,_(Re)),s.gable(0,.4,4.6,5.6,1.5,3.7,{axis:"v",y:.35,wall:_("#F3EAD8"),roof:_("#F6EFDF"),over:.7,overEnd:.9,roofMat:"m",edge:_("#D9C9A8"),soffit:_("#E9DCC2")}),s.box(0,-2.46,1.7,.08,1.9,_("#C9A36A"),{y:.4}),s.box(-1.8,-4.2,.8,.8,.45,_("#FBFAF6"),{y:.35}),s.box(1.8,-4.2,.8,.8,.45,_("#FBFAF6"),{y:.35}),s.glow(0,-3,6,.4,.62)})}function Sf(i){let t=Qt(52);yh(i),Mh(i,t);let e=_(vh);i.obj(44,36),i.patch([[21,9.6],[29.6,12.6],[57.4,7.6],[58.6,13],[60.4,24],[60,31],[64,45],[69.4,58],[68.4,65.6],[57,65],[50,62],[36,60.6],[31,51],[27.4,40.4],[23.8,30],[22,19.4]],.08,e,{kind:0});for(let n=0;n<8;n++){let s=n/8,r=35.6+21*s,o=24.6-4.6*s;i.patch([[r-.06,o-4],[r+.06,o-4],[r+1.1,o+.4],[r+.98,o+.4]],.1,_("#FBF8F1")),[0,1,3,4,6].includes(n)&&Tt(i,r+1.9,o-1.9,76,["#F4F4F2","#3A3D42","#7B1F22","#DAD7D0","#5D6B78","#F0F0EE","#2F3338"][n])}for(let n of xh)xf(i,...n,mf);_f(i,{...mf,wall:me}),vf(i,!0);for(let n of Ue(43,45.5,7.6,22))i.tree(t.pick(["flower","bush","bush"]),n[0],n[1],t.r(.45,.62),void 0,.3);i.obj(43,45.5),i.cyl(43,45.5,1.5,1.5,.3,.85,_("#F1ECE1"),{n:20}),i.cyl(43,45.5,.24,.24,.85,2.1,_("#F1ECE1"),{n:10}),i.at(42.4,5.6,-13.8,n=>{n.obj(0,0),n.box(0,0,27,8,.3,_(Re)),n.gable(0,0,26.6,6.8,3.1,5.2,{axis:"u",walls:!1,roof:_(un),over:.9,soffit:_(ee),edge:_("#2F3236")});for(let s=0;s<=6;s++)for(let r of[-1,1])n.box(-13+s*4.33,r*3.2,.2,.2,3.2,_(ee));for(let s=0;s<6;s++)n.box(-10.8+s*4.33,0,2,1,.75,_("#FBFAF6"),{y:.3});n.glow(-6,0,8,.4,.5),n.glow(6,0,8,.4,.5)}),i.at(34.4,81.4,-20,n=>{n.obj(0,0),n.box(0,.6,11,12,.35,_(Re));for(let[s,r]of[[-3,-2.6],[2.6,-2.6],[-3,2.8],[2.6,2.8]])n.box(s,r,1,1,.75,_("#FBFAF6"),{y:.35}),ai(n,s,r);n.glow(0,0,9,.4,.5)}),_h(i,t,.22,"#E3DBCB","#3E716C"),i.obj(57,107),i.strip([[60,108.5],[47.4,106]],2.2,.35,_(Re),{h:.14,mat:"m"}),i.at(44.6,105.4,-12,n=>Cn(n,0,0,5.4,5.4)),i.obj(72,160),i.strip(He([[64,66],[69,84],[66,104],[63.5,122],[56,134],[50,156],[54,184],[64,202],[82,203],[93,190],[91.6,166],[86,142],[77,116],[71,96],[69,84]],6),2.6,.085,e),i.at(73,152,74,n=>{n.obj(0,0),n.box(0,0,23,11,.25,_(Re));for(let s of[-7.2,0,7.2]){n.cyl(s,0,5.2,.16,3,6.4,_("#FBF8F0"),{n:8,cap:!1});for(let[r,o]of[[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5],[3.5,3.5]])n.box(s+r,o,.12,.12,3.05,_("#E4DCCB"));for(let r of[-1.8,1.8])n.box(s,r,3,.9,.75,_("#FBFAF6"),{y:.25});n.glow(s,0,7,.4,.62)}}),[[46.6,152,-98],[47.4,164,-96],[49,176,-98],[51.4,188,-104],[57.8,199,-140],[71,208,178]].forEach(n=>a_(i,...n)),i.obj(74,184),i.prism(Ue(74,184,4.6,28),.12,_("#E4D9C4")),i.cyl(74,184,.9,.9,.1,.5,_("#8C867C"),{n:14}),i.cyl(74,184,.5,.06,.5,1.3,_("#FF9A3C"),{n:8}),i.glow(74,184,11,.2,1);for(let n of Ue(74,184,3.5,7))i.at(n[0],n[1],Math.atan2(n[1]-184,n[0]-74)*57.3+90,s=>s.box(0,0,1.5,.5,.45,_(ee)));for(let[n,s,r,o]of[["broad",8,3,.95],["flower",14,.4,.95],["round",20.6,-5,1.3],["broad",30,-5.6,1],["flower",37,-7,.9],["round",44,-7.4,1.2],["palm",5.4,9.6,1],["round",3.4,-2,1.2]])i.tree(n,s,r,o);yf(i,t);for(let n of ue(t,[58,128,100,210],20,7,s=>he(Ke(Xi,5),s[0],s[1])&&Math.hypot(s[0]-74,s[1]-184)>9&&Math.hypot(s[0]-73,s[1]-152)>14&&s[0]>57))i.tree(t.pick(["broad","round","flower","tall"]),n[0],n[1],t.r(.75,1));for(let n of xh)for(let s of[-6,6]){let r=(n[2]-0)*Math.PI/180;i.tree(t.pick(["round","flower"]),n[0]+Math.cos(r)*s+Math.sin(r)*6,n[1]+Math.sin(r)*s-Math.cos(r)*6,.62)}for(let n of Ue(43,45.5,13.4,10))Ie(i,n[0],n[1]);for(let n of qt([[69,84],[77,116],[86,142],[91.6,166],[93,190]],14,2.2,6))Ie(i,n[0],n[1])}function Ef(i){let t=Qt(53);yh(i),Mh(i,t,[53.8,1.6],[55.9,8.9]);let e=_(vh);i.obj(34,4),i.patch(He([[55,5.2],[47,8],[40,11.6],[30,13.6],[19,13.4],[12.6,8],[14,1],[22,-2.4],[34,-3.4],[45,-2.4],[54,2]],5),.08,e,{kind:0}),i.prism(Ne(29,4.6,4.4,2.8,3),.25,_("#F1ECE1")),i.patch(Ne(29,4.6,4,2.4,3),.27,_(bf),{kind:2}),i.tree("broad",29,4.6,.9),ll(i,33.6,24,76),Se(i,11.4,1.6,7.6,8,78,{roof:un,wall:me,eave:2.9,ridge:4.6,doors:1,door:ee}),Tt(i,42.6,3.4,166,"#3A3D42"),Tt(i,37.6,.4,170,"#F4F4F2"),Zn(i,23.6,72,166,{w:8.4,d:13}),i.strip(He([[43,52],[40,60],[33,67],[30.6,74]],5),1.8,.085,e),ve(i,[[11.6,20],[18,54]],3.2,["round","bush"],t,[.8,1]),Yn(i,47,104,13.4,18.6,12),i.obj(60,98),i.strip([[64,97],[54,99.4]],2.4,.4,_(Re),{h:.14,mat:"m"}),i.at(52,100,14,n=>Cn(n,0,0,5.6,5.6)),i.strip(He([[52,50],[60,66],[66,86],[66,106],[62,126],[54,140],[52,160],[57,184],[68,200],[86,200],[93,184],[88,160],[80,138],[74,120],[66,106]],6),1.9,.085,e);for(let n=0;n<6;n++)for(let s=0;s<7;s++){let r=61+n*5.6+s*1.5,o=140+s*8-n*.8;he(Ke(Xi,6),r,o)&&Math.hypot(r-78,o-186)>8&&i.tree("round",r,o,t.r(.95,1.2))}i.obj(78,187),i.prism(Ue(78,187,4.2,28),.12,_("#E4D9C4")),i.cyl(78,187,.8,.8,.1,.5,_("#8C867C"),{n:14}),i.cyl(78,187,.45,.06,.5,1.2,_("#FF9A3C"),{n:8}),i.glow(78,187,10,.2,1);for(let n of Ue(78,187,3.2,6))i.at(n[0],n[1],Math.atan2(n[1]-187,n[0]-78)*57.3+90,s=>s.box(0,0,1.5,.5,.45,_(ee)));for(let n of ue(t,[15,88,50,220],50,3.6,s=>he(Tl,s[0],s[1])))i.tree(t.pick(["broad","broad","round","tall"]),n[0],n[1],t.r(.75,1.1));for(let[n,s,r,o]of[["broad",56,80,1.15],["broad",61.6,74,1.1],["flower",50,78,1.1],["broad",71,76,1],["broad",74.6,96,.95],["flower",34,84,1],["round",38,80,1],["broad",28,90,1.05],["tall",58,56,.9],["broad",62.6,52,1],["flower",57,62,.95],["round",17,36,1.2],["tall",13.6,30,.85],["broad",20,60,.9],["broad",72,130,1],["flower",60,131,1.05],["round",48.6,128,1.2],["broad",42,127,.95],["palm",56.6,30,1],["palm",58.4,36,1.05],["palm",60,42,.95],["flower",21,8.6,.9],["round",47.4,12.8,.9],["broad",47,208,1],["broad",92,206,.9]])i.tree(n,s,r,o);for(let[n,s]of qt([[52,50],[60,66],[66,86],[66,106],[62,126]],11,1.7,4))Ie(i,n,s);for(let[n,s]of qt([[52,160],[57,184],[68,200]],12,1.7,4))Ie(i,n,s)}function Af(i){let t=Qt(54);yh(i),Mh(i,t);let e=_(vh),n=_("#A98A66");i.obj(60,60),i.strip(He([[72,60],[64,60.6],[57.6,56],[50,36],[44,18],[36,10],[24,9]],6),4,.085,e),i.strip(He([[64,60.6],[66,76],[68,96],[73,116],[80,140],[87,166],[92,196]],6),3,.085,e),i.patch([[52,44],[66,40],[70,58],[58,62]],.08,e,{kind:0}),Zn(i,18,16,172,{w:9.4,d:15}),i.at(20.6,43.4,-12,c=>Cn(c,0,0,5,5)),Yn(i,21.6,35.4,6.4,4.6,5),cl(i,40.2,29.6,164),Tt(i,60,45.6,74,"#F4F4F2"),Tt(i,63,44.8,74,"#3A3D42"),Tt(i,66.6,52,254,"#F2F2EE",!0);for(let c=0;c<3;c++)Ks(i,22.6+c*10.4,66.4-c*1.8,-12,c,24);let s=["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B","#B7C767"];for(let c=0;c<9;c++){let h=26+c*3,u=-.6-c*.62;i.obj(h,u),i.at(h,u,-14,f=>{f.box(0,0,1.5,9.4,.4,_("#8B6B4C"),{topMat:"gnd",top:_(s[c%6])})})}_h(i,t,.05,"#D6C7A8","#3E716C");for(let[c,h]of[[42,95],[46,110]])i.obj(c,h),i.cyl(c,h,1.5,.2,.2,.9,_("#EDF3F1"),{n:14,cap:!1});i.obj(57,108),i.strip([[60,108.4],[52.6,107]],1.8,.35,_(Re),{h:.12,mat:"m"}),Se(i,64.6,108,4,3.4,74,{roof:"#A77B53",wall:me,eave:1.9,ridge:2.9,doors:1,over:.3}),li(i,76.5,101.6,15,6.6,74,{roof:"#A9C08B",eave:2.5,ridge:4,net:"#D9D2C0",side:"#EFE8DA"}),Se(i,58.6,74.4,13,9,74,{roof:"#DCE1E2",wall:me,eave:3.8,ridge:5.6,doors:2,door:"#6D8B57",solar:1});let r=[.19,.982],o=Ke(Xi,6),a=[[73,116],[80,140],[87,166],[92,196]],l=(c,h)=>he(o,c[0],c[1])&&!he(Tl,c[0],c[1])&&on(c,a)>h;for(let c=0;c<9;c++)for(let h=0;h<14;h++){let u=(v,d)=>[45+(c+d)*6.3+r[0]*v,131-(c+d)+r[1]*v],f=u(h*6.2,0),g=u(h*6.2-2.8,.5),p=u(h*6.2+2.8,.5);if(l(f,3.6)&&i.tree(c%4===3?"flower":"round",f[0],f[1],t.r(.95,1.25)),l(g,3.2)&&l(p,3.2)){i.obj((g[0]+p[0])/2,(g[1]+p[1])/2),i.strip([g,p],2.5,.066,n,{kind:4});for(let v of[-.62,.62])i.strip([[g[0]+v*r[1],g[1]-v*r[0]],[p[0]+v*r[1],p[1]-v*r[0]]],.8,.07,_(s[(c+(h>>2))%6]),{h:.3,mat:"m"})}}for(let c of ue(t,[15,88,50,220],44,3.6,h=>he(Tl,h[0],h[1])))i.tree(t.pick(["broad","palm","round","tall"]),c[0],c[1],t.r(.75,1.05));for(let[c,h,u,f]of[["broad",9.6,27,.95],["broad",24.6,2.4,.8],["flower",30,15.6,.9],["palm",12.4,40,1],["palm",15,48,1.05],["round",38,38,1.1],["broad",41,45,.9],["broad",55.6,88,1],["round",61,90,1.2],["broad",28,88,.95],["round",37,52.4,1.1],["flower",60.4,33,.9],["broad",59.6,128,.9]])i.tree(c,h,u,f);for(let[c,h]of qt([[66,76],[68,96],[73,116],[80,140],[87,166]],16,2.2,4))Ie(i,c,h)}var Si=[[0,393.5],[279.7,374.94],[685.79,351.28],[683.69,234.78],[677.4,0],[553.42,35.64],[381.82,123.08],[308.15,138.65],[239.58,154.83],[197.65,166.5],[10.78,186.87]],jr=[[-37,700],[-33.5,525],[-28,430],[-21,330],[-13.6,230],[-6.4,150],[2,60],[10,-40],[20,-160],[30,-300]],c_=[[-16,402],[60,397.4],[200,389],[280,383.6],[400,377],[560,368],[690,361.4],[820,355],[990,347]],Cl={center:[343,212],R:430,lat:15.8632,lon:101.1226,gate:[5.6,292],dir:[.075,-.997]},h_=[[5,303.4],[60,302.6],[180,301],[262,299],[372,295.4],[500,291.6],[683,287.4]];function Yi(i,t,e,n){let s=(n.deg??-3.4)*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=e.map(p=>p[0]*r+p[1]*o),l=e.map(p=>-p[0]*o+p[1]*r),c=Math.min(...a),h=Math.max(...a),u=Math.min(...l),f=Math.max(...l),g=n.j??.8;for(let p=u+(n.v0??n.gy/2),v=0;p<f;p+=n.gy,v++)for(let d=c+(n.stag&&v%2?n.gx:n.gx/2);d<h;d+=n.gx){let m=[d+t.r(-g,g),p+t.r(-g,g)],y=[m[0]*r-m[1]*o,m[0]*o+m[1]*r];!he(e,y[0],y[1])||t()>(n.keep??1)||n.not&&n.not(y)||i.tree(Array.isArray(n.t)?t.pick(n.t):n.t,y[0],y[1],t.r(...n.s||[.9,1.1]),n.tint)}}function Pf(i){let t=["#E4DAC6","#E1DEC8","#DADDC6","#E6DECC","#D5DBC2","#E2D6C2"],e=(n,s,r)=>({p:n,c:t[s],kind:r});Wi(i,{center:Cl.center,R:Cl.R,outline:Si,seed:61,ground:"#E9E1D1",fields:[e([[230,392],[396,383],[398,520],[234,520]],0,5.48),e([[400,383],[514,376],[516,510],[402,516]],5,5.48),e([[518,376],[698,367],[700,470],[560,520],[518,512]],0,5.49),e([[0,455],[228,446],[230,640],[-10,640]],4,3),e([[234,524],[560,524],[560,640],[234,640]],2,3),e([[702,366],[830,358],[834,480],[704,480]],4,3),e([[688,352],[742,349],[738,0],[680,0]],2,3),e([[752,348],[834,344],[826,0],[746,0]],3,5.49),e([[688,-4],[840,-14],[834,-120],[640,-60]],1,3),e([[30,180],[196,160],[190,90],[34,100]],1,3),e([[210,160],[380,117],[372,100],[222,118]],3,3),e([[222,114],[378,98],[356,30],[290,26]],0,5.96),e([[386,118],[552,30],[540,2],[366,26]],5,5.35),e([[556,30],[676,-4],[690,-46],[560,-10]],3,5.92),e([[60,14],[250,14],[250,-44],[36,-44]],0,5.99),e([[30,-50],[500,-50],[500,-130],[30,-130]],1,5.99),e([[256,8],[540,-8],[640,-80],[260,-46]],4,3),e([[30,-134],[620,-140],[620,-240],[30,-240]],0,3),e([[-40,500],[-300,500],[-300,404],[-40,400]],2,3),e([[-38,392],[-300,386],[-300,320],[-34,322]],5,5),e([[-34,316],[-300,312],[-300,240],[-26,244]],0,3),e([[-24,236],[-300,232],[-300,150],[-18,152]],4,5.02),e([[-16,146],[-300,144],[-300,20],[-6,20]],1,3),e([[-4,14],[-300,10],[-300,-160],[8,-160]],3,3)],water:[[[-240,158],[-166,156],[-162,196],[-236,196]],[[108,104],[142,104],[142,118],[110,120]],Ne(196,142,9,6,3)],roads:[{l:jr,w:23,median:3.4,dash:[-6.6,6.6],edge:[-10.8,10.8,-2.4,2.4]},{l:c_,w:5.6},{l:[[-34,398],[-300,392]],w:5},{l:[[28,-47],[250,-43]],w:4,verge:0,c:"#DCD0BB"},{l:[[750,352],[742,0],[738,-8]],w:4,verge:0,c:"#DCD0BB"}],houses:[...[[14,424,13,18,1],[34,420,12,14,0],[50,432,14,12,1],[64,416,12,16,0],[82,416,13,17,1],[98,428,15,12,0],[112,414,10,15,1],[122,434,16,14,0],[140,414,17,18,1],[160,430,12,14,0],[172,412,12,13,1],[186,416,14,18,0],[30,440,12,11,1],[80,438,15,11,0],[204,412,12,12,1]].map(([n,s,r,o,a])=>[n,s,r,o,3.8,-3,1.8,a]),[46,70,13,15,4,2,1.8],[80,63,13,11,3.8,2,1.6,1],[57,29,13,20,4,2,2],[82,28,13,16,4,2,1.8,1],[-48,238,26,18,4,4,2],[-60,220,16,13,3.6,4,1.6,1],[-62,166,13,12,3.6,4,1.8],[-20,-36,18,14,4,4,1.8,1],[-24,-100,20,12,4,4,1.8],[-24,440,16,13,4,4,1.8,1],[742,288,10,12,3.6,0,1.6]],trees:[{in:[[690,350],[740,347],[738,2],[680,2]],n:520,gap:6,t:["tall"],s:[1.1,1.5],lod:"cxl",off:4},{box:[-36,404,224,450],n:60,gap:8,t:["round","broad","bush"],s:[.9,1.4],lod:"cxl"},{in:[[200,150],[300,110],[300,20],[170,20],[120,140]],n:46,gap:9,t:["broad","round"],s:[.9,1.5],lod:"cxl"},{in:[[30,100],[150,110],[150,16],[34,16]],n:60,gap:8,t:["broad","round"],s:[.9,1.4],lod:"cxl"},{in:[[260,22],[560,-6],[700,-60],[260,-20]],n:60,gap:9,t:["broad","round","bush"],s:[.9,1.5],lod:"cxl"},{in:[[-300,420],[-46,410],[-46,520],[-300,520]],n:80,gap:10,t:["broad","round"],s:[1,1.6],lod:"cxl"},{in:[[-90,390],[-40,390],[-14,20],[-70,20]],n:70,gap:10,t:["broad","round"],s:[1,1.5],lod:"cxl"},{box:[-300,-200,-10,380],n:60,gap:24,t:["broad","round"],s:[1,1.7],lod:"cxl"},{box:[240,400,720,640],n:40,gap:30,t:["broad","round"],s:[1.1,1.8],lod:"cxl"},{box:[40,-220,760,-50],n:70,gap:24,t:["broad","round","bush"],s:[1,1.7],lod:"cxl"},{in:[[752,346],[832,342],[826,4],[748,4]],n:90,gap:11,t:["round"],s:[1,1.3],lod:"cxl"}],poles:[{l:jr,off:14,step:40,h:10},{l:jr,off:-14,step:40,h:10}]})}var wf=[[181,341],[256,343],[264,372],[420,369.6],[683,353.4],[681.6,292],[500,296.4],[262,304],[182,306]],Tf=[[240,158],[308,143],[382,127.6],[554,40],[675,5],[682,285],[643,285.6],[640,168],[497,157],[486,150],[470,154],[372,171],[262,178],[240,176]],Cf=[[371,292.6],[494.6,287],[486.6,170],[472,176],[378,177]],Rf=[[100,188],[206,176],[240,180],[366,180],[368,286],[240,291],[104,293]],Df=[[497,160],[640,170],[642,283],[497,286]],u_=[[214,182],[238,181],[239,197],[215,198]],d_=[[526,250],[539,250],[539,264],[527,265]],If=i=>i[0]>209&&i[0]<244&&i[1]<202&&i[1]>178||Math.hypot(i[0]-532,i[1]-257)<15;function f_(i,t="#40565C",e="#8FAE98"){i.obj(226,190),i.patch(u_,.12,_(t),{mat:"w"}),i.obj(532,257),i.patch(d_,.12,_(e),{mat:"w"})}var p_=(i,t,e=150,n=[290,306])=>{for(let s of ue(t,[2,188,24,393],e,4.8,r=>he(Ke(Si,2.4),r[0],r[1])&&!(r[1]>n[0]&&r[1]<n[1])))i.tree(t.pick(["lo-broad","lo-broad","lo-round"]),s[0],s[1],t.r(1,1.45))};function Ff(i){let t=Qt(71);i.obj(343,212),i.patch(Si,.05,_("#B58D68"),{kind:5.49}),i.patch(wf,.06,_("#7C8159"),{kind:3}),i.patch(Tf,.06,_("#7A8058"),{kind:3}),i.patch(Rf,.07,_("#8D9B5C"),{kind:3}),i.patch(Df,.07,_("#7F9556"),{kind:3}),i.patch(Cf,.08,_("#C6B080"),{kind:5.49}),i.patch([[2,392],[26,390.6],[36,187],[11,189]],.065,_("#8A9A5E"),{kind:3}),i.strip(h_,4.4,.1,_("#D0AF8C")),i.strip([[499,292],[502,361]],3,.1,_("#D0AF8C")),i.strip([[14,192],[100,183],[200,171]],3.4,.095,_("#C9A783")),f_(i),p_(i,t);for(let n of ue(t,[26,262,62,322],34,5,()=>!0))i.tree(t.pick(["lo-broad","lo-round"]),n[0],n[1],t.r(1,1.5));for(let[n,s,r]of[[80,288,5],[96,262,4],[82,228,6],[40,246,3],[30,214,4],[66,196,7],[100,210,3]])for(let o of ue(t,[n-8,s-9,n+8,s+9],r,5,()=>!0))i.tree("lo-fruit",o[0],o[1],t.r(1.3,1.7));for(let[n,s,r]of[[386,250,.9],[374,262,.82],[362,262,.74],[350,200,.8],[338,178,.6],[326,176,.88],[314,176,.86]])for(let o=27;o<s;o+=8.8)t()<r&&i.tree("lo-fruit",o+t.r(-.8,.8),n-.066*o+t.r(-.8,.8),t.r(1.3,1.75));Yi(i,t,Rf,{gx:9.4,gy:9.8,deg:-2,t:["lo-fruit","lo-fruit","lo-broad"],s:[1.35,1.75],j:.9,keep:.97,not:If});for(let n=226;n<372;n+=9)i.tree("lo-fruit",n,303.8-.02*n+2,t.r(1.3,1.6));Yi(i,t,[[424,172],[468,170],[466,156],[428,158]],{gx:9,gy:8,t:"lo-fruit",s:[1.4,1.6]});for(let[n,s]of[[476,257],[482,237],[470,212],[398,172],[408,170]])i.tree("lo-broad",n,s,1.05);for(let n of ue(t,[497,158,642,286],210,7.2,s=>he(Df,s[0],s[1])&&!If(s)))i.tree(t.pick(["lo-fruit","xlo-broad","lo-fruit"]),n[0],n[1],n[0]%2>1?t.r(1.4,1.8):t.r(1.1,1.5));let e={gx:6,gy:6.4,t:"xlo-tall",s:[.95,1.4],j:1.3,deg:-3.4};Yi(i,t,wf,e),Yi(i,t,Tf,{...e,not:n=>he(Cf,n[0],n[1])})}var m_="#93B269",Qr="#DDD5C6",Lf="#D9CDB6",Rn=["#7DA648","#96BC55","#6E9A40","#A3C35E","#88AE4B","#B7C767"],Rt=(i,t)=>300-.017*i+t;function bh(i,t){let e=[[384,127],[554,40],[675,4],[683,236],[684.6,350],[668,350],[664,240],[660,26],[560,60],[392,145]];i.obj(600,120),i.patch(e,.06,_("#86925F"),{kind:3}),Yi(i,t,e,{gx:6,gy:6.4,t:"xlo-tall",s:[1,1.4],j:1.2})}function Sh(i,t,e=[286,302]){let n=s=>10.78-(s-186.87)*.05217;i.obj(6,290);for(let s of e)i.box(n(s)+1.4,s,2.4,2.4,5.4,_(ee)),i.box(n(s)+1.4,s,2.9,2.9,.4,_(me),{y:5.4});Pe(i,[[n(189)+1,189],[n(e[0])+1,e[0]]],1.8,.4,"#F1ECE1"),Pe(i,[[n(e[1])+1,e[1]],[1.4,391]],1.8,.4,"#F1ECE1"),g_(i,t,e)}function g_(i,t,e){for(let[n,s]of[[192,e[0]-5],[e[1]+5,388]])for(let r=n;r<s;r+=8.4){let o=10.78-(r-186.87)*.05217+6.4;i.tree(t()<.3?"flower":"lo-broad",o,r,t.r(.95,1.2))}}function Dn(i,t,e,n,s){i.obj(t[0][0],t[0][1]),i.patch(t,.075,_(n),{kind:5+e})}var bi=(i,t,e,n)=>[[i,Rt(i,e)],[t,Rt(t,e)],[t,Rt(t,n)],[i,Rt(i,n)]];function Nf(i){let t=Qt(72);i.obj(343,212),i.patch(Si,.05,_("#9DB673"),{kind:2}),bh(i,t),Sh(i,t,[288,304]);let e=_(Lf);i.obj(343,292),i.strip([[4,Rt(4,-4)],[682,Rt(682,-4)]],7,.1,_(Qr));for(let s of[96,214,332,450,560])i.strip([[s,Rt(s,80-(s-96)*.016)],[s+2,s<200?186:s<320?164:s<400?146:s<500?104:70]],5,.095,e);i.strip([[98,Rt(98,78)],[660,Rt(660,60)]],4.4,.09,e),i.strip(He([[98,188],[214,172],[334,146],[392,150],[452,116],[562,72],[652,48],[656,220],[662,Rt(662,60)]],5),4.4,.09,e);let n=(s,r,o,a=9.4)=>{i.obj(s[0][0],s[0][1]),i.patch(s,.07,_("#A6B97A"),{kind:5.98}),Yi(i,t,Ke(s,3),{gx:a,gy:a,deg:-1,t:r,s:o,j:.3})};n(bi(102,210,4,74),"lo-fruit",[1.4,1.6]),n(bi(220,328,4,72),"lo-fruit",[1.4,1.6]),n(bi(338,446,4,68),"lo-tall",[.7,.85],8.6),n(bi(456,556,4,64),"lo-round",[1.2,1.4],7.6),n(bi(566,656,4,58),"lo-round",[1.2,1.4],7.6),n([[102,Rt(102,-12)],[210,Rt(210,-12)],[210,178],[102,190]],"lo-fruit",[1.4,1.6]),n([[220,Rt(220,-12)],[328,Rt(328,-12)],[328,154],[220,174]],"lo-fruit",[1.4,1.6]),Dn(i,[[338,Rt(338,-12)],[446,Rt(446,-12)],[446,206],[338,208]],.985,Rn[1]),Dn(i,[[338,202],[446,200],[446,126],[400,152],[338,152]],.985,Rn[5]),n([[456,Rt(456,-12)],[556,Rt(556,-12)],[556,190],[456,190]],"lo-tall",[.7,.85],8.6),Dn(i,[[456,184],[556,184],[556,80],[456,120]],.985,Rn[3]),n([[566,Rt(566,-12)],[652,Rt(652,-12)],[650,180],[566,180]],"lo-fruit",[1.4,1.6]),Dn(i,[[566,174],[650,174],[648,54],[566,76]],.985,Rn[0]),i.obj(392,203),i.prism(Ne(392,203,40,19,5,40,.1),.6,_("#D9CFB8"),{topMat:"gnd"}),i.patch(Ne(392,203,37,16.5,5,40,.1),.66,_("#3E716C"),{mat:"w"}),Se(i,438,190,8,6,0,{roof:"#6D8B57",wall:me,eave:3,ridge:4.4,doors:1}),i.obj(56,240),i.patch([[17,194],[90,188],[90,Rt(90,-10)],[13,Rt(13,-10)]],.085,_(Qr),{kind:0}),Se(i,66,240,52,26,87,{roof:"#E3E7E7",wall:"#F7F5EF",eave:7,ridge:10.5,doors:5,door:"#6D8B57",solar:2,over:1.4}),Se(i,68,203,26,18,-3,{roof:"#A9C08B",wall:"#F7F5EF",eave:5.4,ridge:8,doors:3,door:"#6D8B57"}),i.at(33,214,87,s=>{s.obj(0,0),s.box(0,0,18,9,3.6,_(me)),s.box(0,0,20.4,11.4,.4,_("#FDFCF8"),{y:3.6}),s.box(0,4.55,14,.12,2.4,_(_e),{y:.7,mat:"g"}),s.box(0,-4.55,14,.12,2.4,_(_e),{y:.7,mat:"g"}),s.glow(0,7,12)});for(let[s,r]of[[84,262],[84,254],[84,246]])Jn(i,s,r,"#EEF0F0");for(let[s,r,o]of[[44,262,87],[44,246,87],[36,278,-3],[150,Rt(150,-4),178],[300,Rt(300,-4),178],[100,230,90]])Tt(i,s,r,o,"#F2F2EE",!0);for(let s=0;s<7;s++)Tt(i,24+s*.1,232+s*3.4,0,["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"][s]);i.obj(56,340),Dn(i,[[20,385],[90,380],[90,Rt(90,8)],[20,Rt(20,8)]],.485,Rn[4]);for(let[s,r]of qt([[98,190],[98,372]],9,-4.5,4))i.tree("lo-tall",s,r,.85);ve(i,[[30,386],[280,371],[660,348.6]],9.5,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[s,r]of qt([[12,Rt(12,-4)],[660,Rt(660,-4)]],26,6,8))Ie(i,s,r)}function Uf(i){let t=Qt(73);i.obj(343,212),i.patch(Si,.05,_(m_),{kind:2}),bh(i,t),Sh(i,t,[288,304]);let e=_(Qr);i.obj(50,292),i.strip(He([[4,Rt(4,-4)],[40,Rt(40,-4)],[96,Rt(96,-4)],[130,286],[150,264],[152,232],[166,206],[200,194],[240,192],[276,206],[292,236],[288,268],[270,288],[300,293],[400,291],[540,288],[650,286]],6),6.4,.1,e),uh(i,50,256,62,-3,.72,5),uh(i,50,237,62,-3,.55,9),i.strip([[80,294],[80,236]],6,.09,e),i.at(52,344,-3,a=>{a.obj(0,0),a.patch([[-40,-26],[44,-26],[44,24],[-40,24]],.07,_("#D8D0C1"),{kind:0}),Se(a,-6,4,44,20,0,{roof:un,wall:"#EFE8DB",eave:5,ridge:10.4,doors:0,over:2.6});for(let l=0;l<9;l++)a.box(-24+l*4.5,-6.1,3.9,.14,3.6,_(_e),{y:.4,mat:"g"});Se(a,28,6,20,14,90,{roof:"#5A4B40",wall:ee,eave:4.6,ridge:8.4,doors:0,over:1.6}),a.box(-4,-14,58,12,.4,_(Re));for(let l=0;l<8;l++)ai(a,-28+l*7,-13),a.box(-28+l*7,-13,1.6,1.6,.7,_("#FBFAF6"),{y:.4});a.glow(-6,-12,26,.45,.6),a.glow(24,-12,18,.45,.6)}),i.obj(220,242);let n=Ne(222,243,44,32,7,44,.12);i.prism(Ne(222,243,46,34,7,44,.12),.18,_("#D9CFB8"),{topMat:"gnd"}),i.patch(n,.22,_("#3E716C"),{mat:"w"}),i.strip([[262,262],[236,250]],2.6,.4,_(Re),{h:.16,mat:"m"}),i.at(232,248,26,a=>Cn(a,0,0,8,8)),i.strip([[176,222],[194,230]],2.4,.4,_(Re),{h:.16,mat:"m"});let s=[];for(let a=0;a<16;a++){let l=a/16*6.2832+.12,c=222+Math.cos(l)*84,h=243+Math.sin(l)*60;h<188&&c<200||Math.abs(h-Rt(c,-4))<9||s.push([c,h,l])}for(let[a,l,c]of s)Zn(i,a,l,c*57.3,{w:9,d:13,roof:t.pick([un,"#5A4B40",un])});i.at(146,318,-3,a=>{al(a,0,0,24,9),a.box(0,-8.4,30,5,.35,_(Re));for(let l=0;l<5;l++)ai(a,-12+l*6,-8.2);a.glow(0,0,18)});let r=(a,l)=>s.every(c=>Math.hypot(c[0]-a[0],c[1]-a[1])>l)&&!he(Ne(222,243,50,38,7,44,.12),a[0],a[1]);for(let a of ue(t,[96,176,330,384],210,7.4,l=>he(Ke(Si,5),l[0],l[1])&&r(l,10.5)&&Math.abs(l[1]-Rt(l[0],-4))>6&&Math.hypot(l[0]-146,l[1]-316)>20&&on(l,[[130,286],[150,264],[152,232],[166,206],[200,194],[240,192],[276,206],[292,236],[288,268],[270,288]])>5))i.tree(t.pick(["lo-broad","lo-broad","lo-round","lo-tall","flower"]),a[0],a[1],t.r(.95,1.35));for(let a=0;a<9;a++){let l=Rt(400,14+a*6.4);i.obj(400,l),i.strip([[344,l+1],[454,l-.9]],4.4,.08,_(["#D98AA6","#E7C15C","#B79AD0","#EFE6DA","#E58F6B","#C95F73","#EBD58A","#9FB56A","#D9A6C0"][a]),{h:.5,mat:"m"})}let o=(a,l,c,h)=>{i.obj(a[0][0],a[0][1]),i.patch(a,.07,_("#A6B97A"),{kind:5.98}),Yi(i,t,Ke(a,3),{gx:h,gy:h,deg:-1,t:l,s:c,j:.4})};o(bi(466,656,6,62),"lo-fruit",[1.4,1.65],9.4),o([[340,Rt(340,-14)],[452,Rt(452,-14)],[452,214],[340,218]],"lo-fruit",[1.4,1.65],9.4),Dn(i,[[340,208],[452,204],[452,122],[400,150],[340,150]],.985,Rn[5]),Dn(i,[[464,Rt(464,-14)],[560,Rt(560,-14)],[560,196],[464,198]],.985,Rn[1]),Dn(i,[[464,188],[560,186],[560,78],[464,118]],.985,Rn[3]),o([[572,Rt(572,-14)],[652,Rt(652,-14)],[648,60],[572,76]],"lo-round",[1.2,1.4],7.8),i.obj(330,180);for(let a=0;a<3;a++)Ks(i,300+a*10.6,170-a*2.4,-14,a,30);ve(i,[[30,386],[280,371],[660,348.6]],10,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[a,l]of qt([[12,Rt(12,-4)],[96,Rt(96,-4)],[300,293],[650,286]],24,6,8))Ie(i,a,l);for(let[a,l]of[[100,230],[96,206],[60,206],[30,212],[40,200],[78,202],[20,366],[18,326],[104,372],[92,382]])i.tree("broad",a,l,1.2)}function Bf(i){let t=Qt(74);i.obj(343,212),i.patch(Si,.05,_("#9DB673"),{kind:2}),bh(i,t),Sh(i,t,[284,306]);let e=_(Qr);i.obj(80,280),i.patch([[17,192],[150,177],[152,380],[20,388.6]],.075,_("#D6CFC1"),{kind:0}),i.strip([[4,Rt(4,-5)],[152,Rt(152,-5)],[682,Rt(682,-5)]],8,.1,_(Qr));let n="#F4F2EC",s=(a,l,c,h,u,f)=>Se(i,a,l,c,h,u,{wall:n,roof:"#E3E7E7",eave:9,ridge:12.4,doors:7,door:"#4C5A63",over:1.2,...f});s(104,246,76,38,87,{solar:2}),s(108,342,60,34,87,{solar:2,roof:"#DCE1E2"}),s(52,344,56,28,87,{roof:"#A9C08B",door:"#6D8B57",eave:7.4,ridge:10.6,doors:6}),i.at(56,206,-5,a=>{a.obj(0,0),a.box(0,0,44,20,9.5,_("#EEF0EF"),{ribs:1}),a.box(0,0,44.6,20.6,.7,_("#5C7E8C"),{y:9.5});for(let l=0;l<6;l++)a.box(-18+l*7.2,10.05,3.4,.12,3.6,_("#4C5A63"),{y:1}),a.box(-14+l*6,-2,3,3,1.6,_("#D5D8D8"),{y:10.2});a.glow(0,13,20)}),i.at(32,258,87,a=>{a.obj(0,0),a.box(0,0,26,12,7.4,_(me)),a.box(0,0,28,14,.4,_("#FDFCF8"),{y:7.4});for(let l of[.8,4.3])for(let c of[-1,1])a.box(0,c*6.05,23,.12,2.3,_(_e),{y:l,mat:"g"});a.box(0,8.6,8,5,.3,_("#FDFCF8"),{y:3.4}),a.glow(0,9,14)});for(let a=0;a<7;a++)Tt(i,77.6-a*.1,215+a*10.4,178,"#F2F2EE",!0);for(let a=0;a<5;a++)Tt(i,80,320+a*11,178,["#F2F2EE","#6D8B57","#F2F2EE","#4C5A63","#F2F2EE"][a],!0);for(let[a,l]of[[30,177],[190,178],[330,178]])Tt(i,a,Rt(a,-3),l,"#F2F2EE",!0);for(let a=0;a<9;a++)Tt(i,19.6+a*.05,238+a*3.1,0,t.pick(["#F4F4F2","#DAD7D0","#3A3D42","#7B1F22","#5D6B78","#F0F0EE","#2F3338"]));for(let[a,l]of[[138,214],[138,222],[138,230]])$s(i,a,l,3,8,"#E6E9EA");for(let[a,l]of qt([[158,178],[160,378]],8.6,0,3))i.tree("lo-tall",a,l,.95);let r=_(Lf);for(let a of[290,416,540])i.strip([[a,Rt(a,74-(a-290)*.02)],[a+2,a<300?150:a<500?118:72]],5,.095,r);i.strip([[170,Rt(170,76)],[660,Rt(660,58)]],4.4,.09,r);for(let a=0;a<3;a++)hl(i,190+a*33,338-a*1.4,88);let o=(a,l,c,h)=>{i.obj(a[0][0],a[0][1]),i.patch(a,.07,_("#A6B97A"),{kind:5.98}),Yi(i,t,Ke(a,3),{gx:h,gy:h,deg:-1,t:l,s:c,j:.4})};for(let[a,l,c]of[[168,206,1],[208,246,5],[248,286,0]])Dn(i,[[a,Rt(a,-13)],[l,Rt(l,-13)],[l,l<200?176:l<250?168:156],[a,a<200?176:168]],.485,Rn[c]);for(let[a,l,c]of[[296,334,3],[336,374,4],[376,412,1]])Dn(i,bi(a,l,6,66),.485,Rn[c]);o(bi(422,536,6,62),"lo-fruit",[1.4,1.6],9.4),o(bi(546,658,6,58),"lo-fruit",[1.4,1.6],9.4),o([[296,Rt(296,-13)],[412,Rt(412,-13)],[412,218],[296,220]],"lo-round",[1.2,1.4],7.8),i.obj(352,180),i.prism(Ne(350,182,44,22,9,40,.1),.6,_("#D9CFB8"),{topMat:"gnd"}),i.patch(Ne(350,182,41,19.5,9,40,.1),.66,_("#3E716C"),{mat:"w"});for(let[a,l,c]of[[422,460,0],[462,500,3],[502,538,5]])Dn(i,[[a,Rt(a,-13)],[l,Rt(l,-13)],[l,88],[a,110]],.485,Rn[c]);for(let[a,l,c]of[[548,584,4],[586,620,1],[622,652,3]])Dn(i,[[a,Rt(a,-13)],[l,Rt(l,-13)],[l,52],[a,66]],.485,Rn[c]);ve(i,[[160,380],[280,371],[660,348.6]],9.5,["lo-broad","lo-tall"],t,[.9,1.15]);for(let[a,l]of qt([[12,Rt(12,-5)],[660,Rt(660,-5)]],26,7,8))Ie(i,a,l)}var Of={salaya:{PLOT:$e,outline:Kr,frontEdge:6,context:Jd,car:Tt,traffic:[{path:$e.hwy,off:[3.1,6.8,-3.1,-6.8],n:10,v:[15,21]},{path:$e.front,off:[2,-2],n:3,v:[8,11]}],keys:["now","family","farm","holiday"],states:[Kd,$d,jd,Qd],aoRect:[-172,-172,344],aoFile:i=>`salaya-ao-${i}.webp`,splat:"salaya-soil.webp",splatRect:[-125,-76,254,154],views:[{wide:{th:2.12,ph:.92},tall:{th:1.66,ph:.8}},{wide:{th:1.98,ph:.92},tall:{th:1.6,ph:.8}},{wide:{th:2.02,ph:.9},tall:{th:1.62,ph:.78}},{wide:{th:2.2,ph:.92},tall:{th:1.72,ph:.8}}]},farm1:{PLOT:gl,outline:qs,frontEdge:5,wallTop:2,context:qd,car:Tt,traffic:[{path:ml,off:[2.1,-2.1],n:6,v:[11,15]}],keys:["now","renewed","town"],states:[nf,sf,rf],aoRect:[-144,-144,288],aoFile:i=>`farm1-ao-${i}.webp`,views:[{wide:{th:.52,ph:.9},tall:{th:.42,ph:.8}},{wide:{th:.5,ph:.9},tall:{th:.4,ph:.8}},{wide:{th:.34,ph:.92},tall:{th:.36,ph:.82}}]},farm3:{PLOT:vl,outline:Ml,frontEdge:2,wallTop:2,context:af,car:Tt,traffic:[{path:_l,off:[1.6,-1.6],n:4,v:[9,13]}],keys:["now","renewed","complete"],states:[hf,df,ff],aoRect:[-210,-210,420],aoFile:i=>`farm3-ao-${i}.webp`,views:[{wide:{th:-.62,ph:.9},tall:{th:-.5,ph:.72}},{wide:{th:-.55,ph:.9},tall:{th:-.46,ph:.72}},{wide:{th:-.8,ph:.9},tall:{th:-.6,ph:.72}}]},kanchanaburi:{PLOT:Al,outline:Xi,frontEdge:1,wallTop:1.7,context:gf,car:Tt,traffic:[{path:El,off:[1.4,-1.4],n:3,v:[7,10]}],keys:["now","lodge","retreat","mixed"],states:[Mf,Sf,Ef,Af],aoRect:[-158,-158,316],aoFile:i=>`kanchanaburi-ao-${i}.webp`,views:[{wide:{th:.95,ph:.88},tall:{th:.62,ph:.76}},{wide:{th:.95,ph:.88},tall:{th:.62,ph:.76}},{wide:{th:.9,ph:.88},tall:{th:.6,ph:.76}},{wide:{th:1,ph:.86},tall:{th:.64,ph:.74}}]},phetchabun:{PLOT:Cl,outline:Si,frontEdge:10,wallTop:2,context:Pf,car:Tt,traffic:[{path:jr,off:[4.6,-4.6,8.4,-8.4],n:12,v:[17,23]}],keys:["now","orchard","farmstay","hub"],states:[Ff,Nf,Uf,Bf],aoRect:[-432,-432,864],aoFile:i=>`phetchabun-ao-${i}.webp`,views:[{wide:{th:-.5,ph:.86},tall:{th:-1.1,ph:.72}},{wide:{th:-.5,ph:.86},tall:{th:-1.1,ph:.72}},{wide:{th:-.7,ph:.86},tall:{th:-1.1,ph:.72}},{wide:{th:-.7,ph:.86},tall:{th:-1.1,ph:.72}}]}};var qr=(i,t)=>i.querySelector(t),Eh=(i,t)=>[].slice.call(i.querySelectorAll(t)),Ei=(i,t,e)=>Math.min(e,Math.max(t,i)),zf=i=>{let t=Math.round(i*60/5)*5;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};function __(i,t={}){let e=Of[i.getAttribute("data-l3d")];if(!e||i.__l3d)return!!e;let n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=Math.min(screen.width,screen.height)<700,r=qr(i,".l3d-view"),o=qr(i,".l3d-space"),a=document.createElement("canvas");a.className="l3d-canvas",a.setAttribute("aria-hidden","true"),r.insertBefore(a,qr(i,".l3d-labels"));let l=i.getAttribute("data-ver"),c=qr(i,".l3d-range"),h=qr(i,".l3d-clock"),u,f={...e,aoFile:z=>e.aoFile(z)+"?v="+l,splat:e.splat+"?v="+l};try{u=new ol({canvas:a,root:r,site:f,assets:"/assets/land3d/",shadow:s?2048:4096,still:n||t.still,keep:t.keep,date:t.date,onReady:P,onTone:z=>{i.style.setProperty("--a",z.top),i.style.setProperty("--b",z.bottom),i.classList.toggle("is-night",z.dark)}})}catch{return a.remove(),!1}i.__l3d=u,a.addEventListener("webglcontextlost",z=>{z.preventDefault(),i.classList.remove("is-live")});let g=0,p=0,v=!1,d=!1,m=Math.min(devicePixelRatio||1,2),y=0,A=0,M=-1e9,T=n||t.still?1:0,b=9,x=6.45,S=()=>{!g&&d&&(g=requestAnimationFrame(R))};u.onNeed=S,u.setTime(T?b:x),u.lineAt(T),F();function R(z){if(g=0,!d)return;let rt=z-p;if(!n&&T>=1&&z-M>9e3&&!u.go&&!u.tr&&rt<30){S();return}let At=Ei(rt/1e3,.001,.12);if(p=z,v&&T<1){T=Math.min(1,T+At/3);let Bt=1-(1-T)**3;u.setTime(x+(b-x)*Bt),u.lineAt(Math.min(1,T*1.25)),F()}let ut=u.frame(At,!n);rt<200&&++A>12&&(y+=rt,A===60&&(y/48>(z-M>9e3?46:27)&&m>1&&(m=Math.max(1,m*.8),C()),A=0,y=0)),(ut||u.need||T<1)&&S()}function C(){let z=r.getBoundingClientRect(),rt=o.getBoundingClientRect();if(z.width<10||z.height<10)return;let At=rt.left-z.left>60,ut=rt.width,Bt=At?Math.min(ut*.26,Math.max(0,780-ut)*.55):0;u.resize(Math.round(z.width),Math.round(z.height),m,{wide:At,x0:rt.left-z.left-(At?12:0),y0:rt.top-z.top+(At?26:0),x1:rt.right-z.left+Bt,y1:rt.bottom-z.top-(At?34:0)})}function P(){if(u.frame(0,!1),i.classList.add("is-live"),t.still)return;let z=1,rt=()=>{z<e.keys.length&&(u.ensure(z),u.loadAO(z),z++,setTimeout(At,350))},At=()=>"requestIdleCallback"in window?requestIdleCallback(rt,{timeout:1500}):rt();setTimeout(At,3200)}new ResizeObserver(()=>{C(),S()}).observe(r),C(),new IntersectionObserver(z=>{d=z[z.length-1].isIntersecting,p=performance.now(),A=0,y=0,d&&S()},{rootMargin:"80px"}).observe(r),new IntersectionObserver((z,rt)=>{z[z.length-1].isIntersecting&&(v=!0,rt.disconnect(),S())},{threshold:.35}).observe(r),document.addEventListener("visibilitychange",()=>{p=performance.now(),S()});function F(){c&&(c.value=u.t,c.style.setProperty("--p",(u.t-c.min)/(c.max-c.min)*100+"%"),c.setAttribute("aria-valuetext",zf(u.t))),h&&(h.textContent=zf(u.t))}let I=Eh(i,".l3d-tab"),U=Eh(i,".l3d-cap");function G(z){let rt=e.keys.indexOf(z);rt<0||(I.forEach(At=>{let ut=At.getAttribute("data-mode")===z;At.classList.toggle("on",ut),At.setAttribute("aria-selected",ut?"true":"false")}),U.forEach(At=>At.classList.toggle("on",At.getAttribute("data-mode")===z)),H(),u.show(rt,n),S())}i.pick=G;let H=()=>{M=performance.now()},B=()=>{u.touched=!0,u.auto=!1,T<1&&(T=1,u.lineAt(1)),u.go=null,H()};I.forEach((z,rt)=>{z.addEventListener("click",()=>G(z.getAttribute("data-mode"))),z.addEventListener("keydown",At=>{let ut=At.key==="ArrowRight"?1:At.key==="ArrowLeft"?-1:0;if(ut){let Bt=I[(rt+ut+I.length)%I.length];Bt.focus(),G(Bt.getAttribute("data-mode"))}})}),c&&c.addEventListener("input",()=>{T<1&&(T=1,u.lineAt(1)),H(),u.setTime(+c.value),F(),S()});let K={dims:z=>{let rt=!u.dims;u.setDims(rt),z.classList.toggle("on",rt),z.setAttribute("aria-pressed",rt?"true":"false"),i.classList.toggle("has-dims",rt)},in:()=>X(1.5),out:()=>X(1/1.5),full:()=>Dt(!i.classList.contains("is-full"))};Eh(i,"[data-act]").forEach(z=>z.addEventListener("click",()=>{K[z.getAttribute("data-act")](z),H(),S()}));function X(z,rt){B();let At=Ei(u.zoom*z,.8,7),ut=At<1.12;u.fly({th:u.th,ph:u.ph,zoom:ut?1:At,x:ut?0:rt?rt.x:u.tgt.x,z:ut?0:rt?rt.z:u.tgt.z},.7),S()}let Z=new Map,et=null,ot=0,Pt=null,j=()=>{let z=[...Z.values()],rt=z.reduce((ut,Bt)=>ut+Bt.x,0)/z.length,At=z.reduce((ut,Bt)=>ut+Bt.y,0)/z.length;return{x:rt,y:At,d:z.length>1?Math.hypot(z[0].x-z[1].x,z[0].y-z[1].y):0}};r.addEventListener("pointerdown",z=>{if(!z.target.closest("button,a,input")){Z.set(z.pointerId,{x:z.clientX,y:z.clientY}),Z.size===1&&(ot=0),et=j(),u.drag=!0,u.vx=0;try{r.setPointerCapture(z.pointerId)}catch{}}}),r.addEventListener("pointermove",z=>{if(!Z.has(z.pointerId))return;Z.set(z.pointerId,{x:z.clientX,y:z.clientY});let rt=j(),At=rt.x-et.x,ut=rt.y-et.y;if(ot+=Math.abs(At)+Math.abs(ut)+Math.abs(rt.d-et.d),ot<5){et=rt;return}if(u.touched||(u.th+=u.swA,u.sway=u.swA=0,B()),H(),Z.size===1&&(z.buttons&2||z.shiftKey)){let Bt=u.base.d/u.zoom*62e-5,te=Math.sin(u.th),Wt=Math.cos(u.th);u.tgt.x=Ei(u.tgt.x-(At*Wt+ut*te)*Bt,-140,140),u.tgt.z=Ei(u.tgt.z+(At*te-ut*Wt)*Bt,-140,140)}else{let Bt=Math.max(320,Math.min(u.w,1100)),te=-At/Bt*3.4;u.th+=te;let Wt=performance.now(),Be=Math.max(8,Wt-(et.t||Wt-16));u.vx=u.vx*.6+te/Be*1e3*.4,(z.pointerType==="mouse"||Z.size>1||i.classList.contains("is-full"))&&(u.ph=Ei(u.ph-ut/520,.12,1.3)),Z.size>1&&et.d&&(u.zoom=Ei(u.zoom*rt.d/et.d,.8,7))}et=rt,et.t=performance.now(),S()});let ht=z=>{if(Z.delete(z.pointerId)){if(et=Z.size?j():null,u.drag=Z.size>0,et&&performance.now()-(et.t||0)>90&&(u.vx=0),!Z.size&&z.type==="pointerup"&&ot<5){let rt=r.getBoundingClientRect(),At=z.clientX-rt.left,ut=z.clientY-rt.top,Bt=performance.now();if(Pt&&Bt-Pt.t<340&&Math.hypot(Pt.x-At,Pt.y-ut)<26){Pt=null;let te=u.pick(At,ut);u.zoom>1.7?X(.01):te&&Math.hypot(te.x,te.z)<e.PLOT.R&&X(2.5/u.zoom,te)}else Pt={t:Bt,x:At,y:ut}}else ot>=5&&(Pt=null);Math.abs(u.vx)>3&&(u.vx=3*Math.sign(u.vx)),S()}};["pointerup","pointercancel"].forEach(z=>r.addEventListener(z,ht)),r.addEventListener("contextmenu",z=>z.preventDefault()),["gesturestart","gesturechange"].forEach(z=>r.addEventListener(z,rt=>rt.preventDefault())),r.addEventListener("wheel",z=>{(z.ctrlKey||z.metaKey||i.classList.contains("is-full"))&&(z.preventDefault(),B(),u.zoom=Ei(u.zoom*Math.exp(-z.deltaY*(z.ctrlKey?.01:.0016)),.8,7),u.zoom<1&&u.tgt.multiplyScalar(.9),S())},{passive:!1}),r.addEventListener("keydown",z=>{let rt={ArrowLeft:[.14,0,1],ArrowRight:[-.14,0,1],ArrowUp:[0,-.08,1],ArrowDown:[0,.08,1],"+":[0,0,1.3],"=":[0,0,1.3],"-":[0,0,.7692307692307692]}[z.key];rt&&(z.preventDefault(),B(),u.th+=rt[0],u.ph=Ei(u.ph+rt[1],.12,1.3),u.zoom=Ei(u.zoom*rt[2],.8,7),S())});let xt=!1;function Dt(z,rt){z!==i.classList.contains("is-full")&&(i.classList.toggle("is-full",z),document.documentElement.classList.toggle("l3d-lock",z),z?(i.style.setProperty("--was",i.offsetHeight+"px"),history.pushState({l3d:1},""),xt=!0):xt&&!rt?(xt=!1,history.back()):xt=!1,C(),S())}return addEventListener("popstate",()=>{i.classList.contains("is-full")&&Dt(!1,!0)}),addEventListener("keydown",z=>{z.key==="Escape"&&Dt(!1)}),!0}window.SukmartLand3D={mount:__};})();
