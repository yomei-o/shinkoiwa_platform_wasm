(()=>{var lc=Object.defineProperty;var cc=(r,t,e)=>t in r?lc(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Ke=(r,t,e)=>cc(r,typeof t!="symbol"?t+"":t,e);var Ma=1;var Sa=3,Li=0,Wr=1,Ie=2;var Ta=1,Qs=2;var wa=100;var Aa=204,Ea=205;var Cs=0,Ps=1,Is=2,xr=3,Ls=4,Ds=5,Ns=6,Us=7,to=0,Ra=1,Ca=2;var eo=1,no=2,io=3,ro=4,so=5,oo=6,ao=7,Fs="attached",Pa="detached",lo=300;var Ia=302;var _e=1e3,pi=1001,Os=1002,Bs=1003;var Xr=1006;var La=1008;var Da=1009;var co=1015;var Na=1023;var Ua=1028;var yi=2300,_r=2301,dr=2302,zs=2303,ks=2400,Gs=2401,Vs=2402;var Fa=0;var Di="",Wt="srgb",Hs="srgb-linear",Ws="linear",pr="srgb";var mr=7680;var Oa=519;var Ba=35044;var mi=2e3,Xs=2001;function uc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function hc(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var qo={},yr=null;function za(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Qt(...r){r=za(r);let t="THREE."+r.shift();if(yr)yr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function $t(...r){r=za(r);let t="THREE."+r.shift();if(yr)yr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function gr(...r){let t=r.join(" ");t in qo||(qo[t]=!0,Qt(...r))}var fc={[Cs]:Cs,[Is]:Ns,[Ls]:Ls,[xr]:Ds,[Ps]:Ps,[Ns]:Is,[Us]:Us,[Ds]:xr},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qd=Math.PI/180,dc=180/Math.PI;function ii(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pe[r&255]+pe[r>>8&255]+pe[r>>16&255]+pe[r>>24&255]+"-"+pe[t&255]+pe[t>>8&255]+"-"+pe[t>>16&15|64]+pe[t>>24&255]+"-"+pe[e&63|128]+pe[e>>8&255]+"-"+pe[e>>16&255]+pe[e>>24&255]+pe[n&255]+pe[n>>8&255]+pe[n>>16&255]+pe[n>>24&255]).toLowerCase()}function Lt(r,t,e){return Math.max(t,Math.min(e,r))}function pc(r,t){return(r%t+t)%t}function rs(r,t,e){return(1-e)*r+e*t}function uo(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(r,t){if(t.constructor===Float32Array)return r;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function gc(r,t){if(t.constructor===Float32Array)return r;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var mo=class mo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mo.prototype.isVector2=!0;var gt=mo,ye=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[a+0],p=s[a+1],h=s[a+2],m=s[a+3];if(d!==m||l!==f||c!==p||u!==h){let y=l*f+c*p+u*h+d*m;y<0&&(f=-f,p=-p,h=-h,m=-m,y=-y);let x=1-o;if(y<.9995){let _=Math.acos(y),g=Math.sin(_);x=Math.sin(x*_)/g,o=Math.sin(o*_)/g,l=l*x+f*o,c=c*x+p*o,u=u*x+h*o,d=d*x+m*o}else{l=l*x+f*o,c=c*x+p*o,u=u*x+h*o,d=d*x+m*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],f=s[a+1],p=s[a+2],h=s[a+3];return t[e]=o*h+u*d+l*p-c*f,t[e+1]=l*h+u*f+c*d-o*p,t[e+2]=c*h+u*p+o*f-l*d,t[e+3]=u*h-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),f=l(n/2),p=l(i/2),h=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"YXZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"ZXY":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"ZYX":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"YZX":this._x=f*u*d+c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d-f*p*h;break;case"XZY":this._x=f*u*d-c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d+f*p*h;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},go=class go{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ss.copy(this).projectOnVector(t),this.sub(ss)}reflect(t){return this.sub(ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};go.prototype.isVector3=!0;var N=go,ss=new N,Yo=new ye,xo=class xo{constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],h=n[8],m=i[0],y=i[3],x=i[6],_=i[1],g=i[4],b=i[7],M=i[2],S=i[5],A=i[8];return s[0]=a*m+o*_+l*M,s[3]=a*y+o*g+l*S,s[6]=a*x+o*b+l*A,s[1]=c*m+u*_+d*M,s[4]=c*y+u*g+d*S,s[7]=c*x+u*b+d*A,s[2]=f*m+p*_+h*M,s[5]=f*y+p*g+h*S,s[8]=f*x+p*b+h*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,h=e*d+n*f+i*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=d*m,t[1]=(i*c-u*n)*m,t[2]=(o*n-i*a)*m,t[3]=f*m,t[4]=(u*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=p*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(os.makeScale(t,e)),this}rotate(t){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(os.makeRotation(-t)),this}translate(t,e){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(os.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xo.prototype.isMatrix3=!0;var It=xo,os=new It,$o=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zo=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xc(){let r={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pr&&(i.r=nn(i.r),i.g=nn(i.g),i.b=nn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pr&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Hs]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:$o,fromXYZ:Zo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:$o,fromXYZ:Zo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),r}var Ne=xc();function nn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function jn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var kn,br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{kn===void 0&&(kn=qs("canvas")),kn.width=t.width,kn.height=t.height;let i=kn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=kn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=nn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nn(e[n]/255)*255):e[n]=nn(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_c=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(as(i[a].image)):s.push(as(i[a]))}else s=as(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function as(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?br.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var yc=0,ls=new N,We=class r extends yn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=pi,i=pi,s=Xr,a=La,o=Na,l=Da,c=r.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=ii(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ls).x}get height(){return this.source.getSize(ls).y}get depth(){return this.source.getSize(ls).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _e:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Os:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _e:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Os:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=lo;We.DEFAULT_ANISOTROPY=1;var _o=class _o{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],h=l[9],m=l[2],y=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-m)<.01&&Math.abs(h-y)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+m)<.1&&Math.abs(h+y)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,b=(p+1)/2,M=(x+1)/2,S=(u+f)/4,A=(d+m)/4,E=(h+y)/4;return g>b&&g>M?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=S/n,s=A/n):b>M?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=S/i,s=E/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=A/s,i=E/s),this.set(n,i,s,e),this}let _=Math.sqrt((y-h)*(y-h)+(d-m)*(d-m)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(y-h)/_,this.y=(d-m)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this.w=Lt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this.w=Lt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_o.prototype.isVector4=!0;var ke=_o;var Hr=class Hr{constructor(t,e,n,i,s,a,o,l,c,u,d,f,p,h,m,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,u,d,f,p,h,m,y)}set(t,e,n,i,s,a,o,l,c,u,d,f,p,h,m,y){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=p,x[7]=h,x[11]=m,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gn.setFromMatrixColumn(t,0).length(),s=1/Gn.setFromMatrixColumn(t,1).length(),a=1/Gn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+h*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=h+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f+m*o,e[4]=h*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-h,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f-m*o,e[4]=-a*d,e[8]=h+p*o,e[1]=p+h*o,e[5]=a*u,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=h*c-p,e[8]=f*c+m,e[1]=l*d,e[5]=m*c+f,e[9]=p*c-h,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=m-f*d,e[8]=h*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+h,e[10]=f-m*d}else if(t.order==="XZY"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+m,e[5]=a*u,e[9]=p*d-h,e[2]=h*d-p,e[6]=o*u,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bc,t,vc)}lookAt(t,e,n){let i=this.elements;return Ee.subVectors(t,e),Ee.lengthSq()===0&&(Ee.z=1),Ee.normalize(),pn.crossVectors(n,Ee),pn.lengthSq()===0&&(Math.abs(n.z)===1?Ee.x+=1e-4:Ee.z+=1e-4,Ee.normalize(),pn.crossVectors(n,Ee)),pn.normalize(),qi.crossVectors(Ee,pn),i[0]=pn.x,i[4]=qi.x,i[8]=Ee.x,i[1]=pn.y,i[5]=qi.y,i[9]=Ee.y,i[2]=pn.z,i[6]=qi.z,i[10]=Ee.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],h=n[2],m=n[6],y=n[10],x=n[14],_=n[3],g=n[7],b=n[11],M=n[15],S=i[0],A=i[4],E=i[8],I=i[12],R=i[1],D=i[5],C=i[9],v=i[13],w=i[2],T=i[6],P=i[10],L=i[14],F=i[3],B=i[7],K=i[11],j=i[15];return s[0]=a*S+o*R+l*w+c*F,s[4]=a*A+o*D+l*T+c*B,s[8]=a*E+o*C+l*P+c*K,s[12]=a*I+o*v+l*L+c*j,s[1]=u*S+d*R+f*w+p*F,s[5]=u*A+d*D+f*T+p*B,s[9]=u*E+d*C+f*P+p*K,s[13]=u*I+d*v+f*L+p*j,s[2]=h*S+m*R+y*w+x*F,s[6]=h*A+m*D+y*T+x*B,s[10]=h*E+m*C+y*P+x*K,s[14]=h*I+m*v+y*L+x*j,s[3]=_*S+g*R+b*w+M*F,s[7]=_*A+g*D+b*T+M*B,s[11]=_*E+g*C+b*P+M*K,s[15]=_*I+g*v+b*L+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],h=t[3],m=t[7],y=t[11],x=t[15],_=l*p-c*f,g=o*p-c*d,b=o*f-l*d,M=a*p-c*u,S=a*f-l*u,A=a*d-o*u;return e*(m*_-y*g+x*b)-n*(h*_-y*M+x*S)+i*(h*g-m*M+x*A)-s*(h*b-m*S+y*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],h=t[12],m=t[13],y=t[14],x=t[15],_=e*o-n*a,g=e*l-i*a,b=e*c-s*a,M=n*l-i*o,S=n*c-s*o,A=i*c-s*l,E=u*m-d*h,I=u*y-f*h,R=u*x-p*h,D=d*y-f*m,C=d*x-p*m,v=f*x-p*y,w=_*v-g*C+b*D+M*R-S*I+A*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=(o*v-l*C+c*D)*T,t[1]=(i*C-n*v-s*D)*T,t[2]=(m*A-y*S+x*M)*T,t[3]=(f*S-d*A-p*M)*T,t[4]=(l*R-a*v-c*I)*T,t[5]=(e*v-i*R+s*I)*T,t[6]=(y*b-h*A-x*g)*T,t[7]=(u*A-f*b+p*g)*T,t[8]=(a*C-o*R+c*E)*T,t[9]=(n*R-e*C-s*E)*T,t[10]=(h*S-m*b+x*_)*T,t[11]=(d*b-u*S-p*_)*T,t[12]=(o*I-a*D-l*E)*T,t[13]=(e*D-n*I+i*E)*T,t[14]=(m*g-h*M-y*_)*T,t[15]=(u*M-d*g+f*_)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,h=s*d,m=a*u,y=a*d,x=o*d,_=l*c,g=l*u,b=l*d,M=n.x,S=n.y,A=n.z;return i[0]=(1-(m+x))*M,i[1]=(p+b)*M,i[2]=(h-g)*M,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+x))*S,i[6]=(y+_)*S,i[7]=0,i[8]=(h+g)*A,i[9]=(y-_)*A,i[10]=(1-(f+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Gn.set(i[0],i[1],i[2]).length(),o=Gn.set(i[4],i[5],i[6]).length(),l=Gn.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Oe.copy(this);let c=1/a,u=1/o,d=1/l;return Oe.elements[0]*=c,Oe.elements[1]*=c,Oe.elements[2]*=c,Oe.elements[4]*=u,Oe.elements[5]*=u,Oe.elements[6]*=u,Oe.elements[8]*=d,Oe.elements[9]*=d,Oe.elements[10]*=d,e.setFromRotationMatrix(Oe),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=mi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),h,m;if(l)h=s/(a-s),m=a*s/(a-s);else if(o===mi)h=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Xs)h=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=mi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),h,m;if(l)h=1/(a-s),m=a/(a-s);else if(o===mi)h=-2/(a-s),m=-(a+s)/(a-s);else if(o===Xs)h=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hr.prototype.isMatrix4=!0;var zt=Hr,Gn=new N,Oe=new zt,bc=new N(0,0,0),vc=new N(1,1,1),pn=new N,qi=new N,Ee=new N,Ko=new zt,Jo=new ye,rn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ko,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mc=0,jo=new N,Vn=new ye,Je=new zt,Yi=new N,ai=new N,Sc=new N,Tc=new ye,Qo=new N(1,0,0),ta=new N(0,1,0),ea=new N(0,0,1),na={type:"added"},wc={type:"removed"},Hn={type:"childadded",child:null},cs={type:"childremoved",child:null},sn=class r extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new rn,n=new ye,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new It}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.premultiply(Vn),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(ta,t)}rotateZ(t){return this.rotateOnAxis(ea,t)}translateOnAxis(t,e){return jo.copy(t).applyQuaternion(this.quaternion),this.position.add(jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(ta,t)}translateZ(t){return this.translateOnAxis(ea,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yi.copy(t):Yi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(ai,Yi,this.up):Je.lookAt(Yi,ai,this.up),this.quaternion.setFromRotationMatrix(Je),i&&(Je.extractRotation(i.matrixWorld),Vn.setFromRotationMatrix(Je),this.quaternion.premultiply(Vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(na),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wc),cs.child=t,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(na),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,t,Sc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,Tc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),h=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new N(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var re=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ka={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function us(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=pc(t,1),e=Lt(e,0,1),n=Lt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=us(a,s,t+1/3),this.g=us(a,s,t),this.b=us(a,s,t-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wt){let n=ka[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wt){return Ne.workingToColorSpace(me.copy(this),t),Math.round(Lt(me.r*255,0,255))*65536+Math.round(Lt(me.g*255,0,255))*256+Math.round(Lt(me.b*255,0,255))}getHexString(t=Wt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(me.copy(this),e);let n=me.r,i=me.g,s=me.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(me.copy(this),e),t.r=me.r,t.g=me.g,t.b=me.b,t}getStyle(t=Wt){Ne.workingToColorSpace(me.copy(this),t);let e=me.r,n=me.g,i=me.b;return t!==Wt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL($i);let n=rs(mn.h,$i.h,e),i=rs(mn.s,$i.s,e),s=rs(mn.l,$i.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new Et;Et.NAMES=ka;var Be=new N,je=new N,hs=new N,Qe=new N,Wn=new N,Xn=new N,ia=new N,fs=new N,ds=new N,ps=new N,ms=new ke,gs=new ke,xs=new ke,_n=class r{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Be.subVectors(i,e),je.subVectors(n,e),hs.subVectors(t,e);let a=Be.dot(Be),o=Be.dot(je),l=Be.dot(hs),c=je.dot(je),u=je.dot(hs),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return s.set(1-p-h,h,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qe)===null?!1:Qe.x>=0&&Qe.y>=0&&Qe.x+Qe.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Qe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qe.x),l.addScaledVector(a,Qe.y),l.addScaledVector(o,Qe.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return ms.setScalar(0),gs.setScalar(0),xs.setScalar(0),ms.fromBufferAttribute(t,e),gs.fromBufferAttribute(t,n),xs.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ms,s.x),a.addScaledVector(gs,s.y),a.addScaledVector(xs,s.z),a}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),je.subVectors(t,e),Be.cross(je).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),je.subVectors(this.a,this.b),Be.cross(je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Wn.subVectors(i,n),Xn.subVectors(s,n),fs.subVectors(t,n);let l=Wn.dot(fs),c=Xn.dot(fs);if(l<=0&&c<=0)return e.copy(n);ds.subVectors(t,i);let u=Wn.dot(ds),d=Xn.dot(ds);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Wn,a);ps.subVectors(t,s);let p=Wn.dot(ps),h=Xn.dot(ps);if(h>=0&&p<=h)return e.copy(s);let m=p*c-l*h;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xn,o);let y=u*h-p*d;if(y<=0&&d-u>=0&&p-h>=0)return ia.subVectors(s,i),o=(d-u)/(d-u+(p-h)),e.copy(i).addScaledVector(ia,o);let x=1/(y+m+f);return a=m*x,o=f*x,e.copy(n).addScaledVector(Wn,a).addScaledVector(Xn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ge=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ze):ze.fromBufferAttribute(s,a),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zi.copy(n.boundingBox)),Zi.applyMatrix4(t.matrixWorld),this.union(Zi)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(li),Ki.subVectors(this.max,li),qn.subVectors(t.a,li),Yn.subVectors(t.b,li),$n.subVectors(t.c,li),gn.subVectors(Yn,qn),xn.subVectors($n,Yn),Rn.subVectors(qn,$n);let e=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Rn.z,Rn.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Rn.z,0,-Rn.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Rn.y,Rn.x,0];return!_s(e,qn,Yn,$n,Ki)||(e=[1,0,0,0,1,0,0,0,1],!_s(e,qn,Yn,$n,Ki))?!1:(Ji.crossVectors(gn,xn),e=[Ji.x,Ji.y,Ji.z],_s(e,qn,Yn,$n,Ki))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},tn=[new N,new N,new N,new N,new N,new N,new N,new N],ze=new N,Zi=new Ge,qn=new N,Yn=new N,$n=new N,gn=new N,xn=new N,Rn=new N,li=new N,Ki=new N,Ji=new N,Cn=new N;function _s(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Cn.fromArray(r,s);let o=i.x*Math.abs(Cn.x)+i.y*Math.abs(Cn.y)+i.z*Math.abs(Cn.z),l=t.dot(Cn),c=e.dot(Cn),u=n.dot(Cn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ie=new N,ji=new gt,Ac=0,ge=class extends yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ac++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=co,this.version=0,this._normalizationScale=t!==void 0?uo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ji.fromBufferAttribute(this,e),ji.applyMatrix3(t),this.setXY(e,ji.x,ji.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix3(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix4(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyNormalMatrix(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.transformDirection(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.array)}};var Sr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ec=new Ge,ci=new N,ys=new N,on=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ec.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ci.subVectors(t,this.center);let e=ci.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ci,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ys.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ci.copy(t.center).add(ys)),this.expandByPoint(ci.copy(t.center).sub(ys))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rc=0,De=new zt,bs=new sn,Zn=new N,Re=new Ge,ui=new Ge,le=new N,kt=class r extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uc(t)?Tr:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new It().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return De.makeRotationFromQuaternion(t),this.applyMatrix4(De),this}rotateX(t){return De.makeRotationX(t),this.applyMatrix4(De),this}rotateY(t){return De.makeRotationY(t),this.applyMatrix4(De),this}rotateZ(t){return De.makeRotationZ(t),this.applyMatrix4(De),this}translate(t,e,n){return De.makeTranslation(t,e,n),this.applyMatrix4(De),this}scale(t,e,n){return De.makeScale(t,e,n),this.applyMatrix4(De),this}lookAt(t){return bs.lookAt(t),bs.updateMatrix(),this.applyMatrix4(bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Re.setFromBufferAttribute(s),this.morphTargetsRelative?(le.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(le),le.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(le)):(this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Re.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ui.setFromBufferAttribute(o),this.morphTargetsRelative?(le.addVectors(Re.min,ui.min),Re.expandByPoint(le),le.addVectors(Re.max,ui.max),Re.expandByPoint(le)):(Re.expandByPoint(ui.min),Re.expandByPoint(ui.max))}Re.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)le.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(le));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)le.fromBufferAttribute(o,c),l&&(Zn.fromBufferAttribute(t,c),le.add(Zn)),i=Math.max(i,n.distanceToSquared(le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let u=new N,d=new N,f=new N,p=new gt,h=new gt,m=new gt,y=new N,x=new N;function _(I,R,D){c[I]=c[R]=c[D]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),p.fromBufferAttribute(s,I),h.fromBufferAttribute(s,R),m.fromBufferAttribute(s,D),d.sub(u),f.sub(u),h.sub(p),m.sub(p);let C=1/(h.x*m.y-m.x*h.y);isFinite(C)&&(y.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(C),x.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(C),o[I].add(y),o[R].add(y),o[D].add(y),l[I].add(x),l[R].add(x),l[D].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let I=0,R=g.length;I<R;++I){let D=g[I],C=D.start,v=D.count;for(let w=C,T=C+v;w<T;w+=3)_(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let b=new N,M=new N,S=new N,A=new N;function E(I){S.fromBufferAttribute(i,I),A.copy(S);let R=o[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(A,R);let C=M.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,C)}for(let I=0,R=n.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let h=t.getX(f+0),m=t.getX(f+1),y=t.getX(f+2);i.fromBufferAttribute(e,h),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,y),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)le.fromBufferAttribute(t,e),le.normalize(),t.setXYZ(e,le.x,le.y,le.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let m=0,y=l.length;m<y;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let x=0;x<u;x++)f[h++]=c[p++]}return new ge(f,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vs=new N,Cc=new N,Pc=new It,wr=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vs.subVectors(n,e).cross(Cc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vs),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pc.getNormalMatrix(t),i=this.coplanarPoint(vs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ic=0,bi=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ta,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ea,this.blendEquation=wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var en=new N,Ms=new N,Qi=new N,tr=new N,vi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ms.copy(t).add(e).multiplyScalar(.5),Qi.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(Ms);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Qi),o=tr.dot(this.direction),l=-tr.dot(Qi),c=tr.lengthSq(),u=Math.abs(1-a*a),d,f,p,h;if(u>0)if(d=a*l-o,f=a*o-l,h=s*u,d>=0)if(f>=-h)if(f<=h){let m=1/u;d*=m,f*=m,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-h?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=h?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ms).addScaledVector(Qi,f),p}intersectSphere(t,e){if(t.radius<0)return null;en.subVectors(t.center,this.origin);let n=en.dot(this.direction),i=en.dot(en)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,h=e.x-a.x,m=e.y-a.y,y=e.z-a.z,x=n.x-a.x,_=n.y-a.y,g=n.z-a.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(u),A,E,I,R,D,C,v,w,T,P,L,F;if(b>=M&&b>=S?(I=l,C=d,T=h,F=x,l>=0?(A=c,E=u,R=f,D=p,v=m,w=y,P=_,L=g):(A=u,E=c,R=p,D=f,v=y,w=m,P=g,L=_)):M>=S?(I=c,C=f,T=m,F=_,c>=0?(A=u,E=l,R=p,D=d,v=y,w=h,P=g,L=x):(A=l,E=u,R=d,D=p,v=h,w=y,P=x,L=g)):(I=u,C=p,T=y,F=g,u>=0?(A=l,E=c,R=d,D=f,v=h,w=m,P=x,L=_):(A=c,E=l,R=f,D=d,v=m,w=h,P=_,L=x)),I===0)return null;let B=A/I,K=E/I,j=1/I,_t=R-B*C,q=D-K*C,lt=v-B*T,W=w-K*T,we=P-B*F,Ze=L-K*F,Gt=we*W-Ze*lt,Vt=_t*Ze-q*we,fe=lt*q-W*_t;if(i){if(Gt<0||Vt<0||fe<0)return null}else if((Gt<0||Vt<0||fe<0)&&(Gt>0||Vt>0||fe>0))return null;let fn=Gt+Vt+fe;if(fn===0)return null;let oe=j*(Gt*C+Vt*T+fe*F);return(fn>0?oe<0:oe>0)?null:this.at(oe/fn,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ra=new zt,Pn=new vi,er=new on,sa=new N,nr=new N,ir=new N,rr=new N,Ss=new N,sr=new N,oa=new N,or=new N,Xt=class extends sn{constructor(t=new kt,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Ss.fromBufferAttribute(d,t),a?sr.addScaledVector(Ss,u):sr.addScaledVector(Ss.sub(e),u))}e.add(sr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),Pn.copy(t.ray).recast(t.near),!(er.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(er,sa)===null||Pn.origin.distanceToSquared(sa)>(t.far-t.near)**2))&&(ra.copy(s).invert(),Pn.copy(t.ray).applyMatrix4(ra),!(n.boundingBox!==null&&Pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let y=f[h],x=a[y.materialIndex],_=Math.max(y.start,p.start),g=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let b=_,M=g;b<M;b+=3){let S=o.getX(b),A=o.getX(b+1),E=o.getX(b+2);i=ar(this,x,t,n,c,u,d,S,A,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let y=h,x=m;y<x;y+=3){let _=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);i=ar(this,a,t,n,c,u,d,_,g,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let y=f[h],x=a[y.materialIndex],_=Math.max(y.start,p.start),g=Math.min(l.count,Math.min(y.start+y.count,p.start+p.count));for(let b=_,M=g;b<M;b+=3){let S=b,A=b+1,E=b+2;i=ar(this,x,t,n,c,u,d,S,A,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let y=h,x=m;y<x;y+=3){let _=y,g=y+1,b=y+2;i=ar(this,a,t,n,c,u,d,_,g,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function Lc(r,t,e,n,i,s,a,o){let l;if(t.side===Wr?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Li,o),l===null)return null;or.copy(o),or.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:r}}function ar(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,nr),r.getVertexPosition(l,ir),r.getVertexPosition(c,rr);let u=Lc(r,t,e,n,nr,ir,rr,oa);if(u){let d=new N;_n.getBarycoord(oa,nr,ir,rr,d),i&&(u.uv=_n.getInterpolatedAttribute(i,o,l,c,d,new gt)),s&&(u.uv1=_n.getInterpolatedAttribute(s,o,l,c,d,new gt)),a&&(u.normal=_n.getInterpolatedAttribute(a,o,l,c,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};_n.getNormal(nr,ir,rr,f.normal),u.face=f,u.barycoord=d}return u}var hi=new ke,aa=new ke,la=new ke,Dc=new ke,ca=new zt,lr=new N,Ts=new on,ua=new zt,ws=new vi,Mi=class extends Xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fs,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingBox.expandByPoint(lr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingSphere.expandByPoint(lr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),t.ray.intersectsSphere(Ts)!==!1&&(ua.copy(i).invert(),ws.copy(t.ray).applyMatrix4(ua),!(this.boundingBox!==null&&ws.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pa?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;aa.fromBufferAttribute(i.attributes.skinIndex,t),la.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(hi.copy(e),e.set(0,0,0,0)):(hi.set(e.x,e.y,e.z,1),e.set(0,0,0)),hi.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=la.getComponent(s);if(a!==0){let o=aa.getComponent(s);ca.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Dc.copy(hi).applyMatrix4(ca),a)}}return e.isVector4&&(e.w=hi.w),e.applyMatrix4(this.bindMatrixInverse)}};var Ar=class extends We{constructor(t=null,e=1,n=1,i,s,a,o,l,c=Bs,u=Bs,d,f){super(null,a,o,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new zt,ha=new zt,cr=[],fa=new Ge,Nc=new zt,fi=new Xt,di=new on,ti=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),fa.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(fa)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),di.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(di)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(fi.geometry=this.geometry,fi.material=this.material,fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),di.copy(this.boundingSphere),di.applyMatrix4(n),t.ray.intersectsSphere(di)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Kn),ha.multiplyMatrices(n,Kn),fi.matrixWorld=ha,fi.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){let l=cr[a];l.instanceId=s,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(i*this.count),i,this.count,Ua,co));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Me=class extends We{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ne=class r extends kt{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;h("z","y","x",-1,-1,n,e,t,a,s,0),h("z","y","x",1,-1,n,e,-t,a,s,1),h("x","z","y",1,1,t,n,e,i,a,2),h("x","z","y",1,-1,t,n,-e,i,a,3),h("x","y","z",1,-1,t,e,n,i,s,4),h("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function h(m,y,x,_,g,b,M,S,A,E,I){let R=b/A,D=M/E,C=b/2,v=M/2,w=S/2,T=A+1,P=E+1,L=0,F=0,B=new N;for(let K=0;K<P;K++){let j=K*D-v;for(let _t=0;_t<T;_t++){let q=_t*R-C;B[m]=q*_,B[y]=j*g,B[x]=w,c.push(B.x,B.y,B.z),B[m]=0,B[y]=0,B[x]=S>0?1:-1,u.push(B.x,B.y,B.z),d.push(_t/A),d.push(1-K/E),L+=1}}for(let K=0;K<E;K++)for(let j=0;j<A;j++){let _t=f+j+T*K,q=f+j+T*(K+1),lt=f+(j+1)+T*(K+1),W=f+(j+1)+T*K;l.push(_t,q,W),l.push(q,lt,W),F+=6}o.addGroup(p,F,I),p+=F,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ae=class r extends kt{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],f=[],p=[],h=0,m=[],y=n/2,x=0;_(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(p,2));function _(){let b=new N,M=new N,S=0,A=(e-t)/n;for(let E=0;E<=s;E++){let I=[],R=E/s,D=R*(e-t)+t;for(let C=0;C<=i;C++){let v=C/i,w=v*l+o,T=Math.sin(w),P=Math.cos(w);M.x=D*T,M.y=-R*n+y,M.z=D*P,d.push(M.x,M.y,M.z),b.set(T,A,P).normalize(),f.push(b.x,b.y,b.z),p.push(v,1-R),I.push(h++)}m.push(I)}for(let E=0;E<i;E++)for(let I=0;I<s;I++){let R=m[I][E],D=m[I+1][E],C=m[I+1][E+1],v=m[I][E+1];(t>0||I!==0)&&(u.push(R,D,v),S+=3),(e>0||I!==s-1)&&(u.push(D,C,v),S+=3)}c.addGroup(x,S,0),x+=S}function g(b){let M=h,S=new gt,A=new N,E=0,I=b===!0?t:e,R=b===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,y*R,0),f.push(0,R,0),p.push(.5,.5),h++;let D=h;for(let C=0;C<=i;C++){let w=C/i*l+o,T=Math.cos(w),P=Math.sin(w);A.x=I*P,A.y=y*R,A.z=I*T,d.push(A.x,A.y,A.z),f.push(0,R,0),S.x=T*.5+.5,S.y=P*.5*R+.5,p.push(S.x,S.y),h++}for(let C=0;C<i;C++){let v=M+C,w=D+C;b===!0?u.push(w,w+1,v):u.push(w+1,w,v),E+=3}c.addGroup(x,E,b===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ce=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let u=n[i],f=n[i+1]-u,p=(a-u)/f;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new gt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],s=[],a=[],o=new N,l=new zt;for(let p=0;p<=t;p++){let h=p/t;i[p]=this.getTangentAt(h,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Lt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(Lt(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let h=1;h<=t;h++)s[h].applyMatrix4(l.makeRotationAxis(i[h],p*h)),a[h].crossVectors(i[h],s[h])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ei=class extends Ce{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Er=class extends ei{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ho(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,i(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var da=new N,pa=new N,As=new ho,Es=new ho,Rs=new ho,Rr=class extends Ce{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(pa.subVectors(i[0],i[1]).add(i[0]),c=pa);let d=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(da.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p);m<1e-4&&(m=1),h<1e-4&&(h=m),y<1e-4&&(y=m),As.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,h,m,y),Es.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,h,m,y),Rs.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,h,m,y)}else this.curveType==="catmullrom"&&(As.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Es.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Rs.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(As.calc(l),Es.calc(l),Rs.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ma(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Uc(r,t){let e=1-r;return e*e*t}function Fc(r,t){return 2*(1-r)*r*t}function Oc(r,t){return r*r*t}function xi(r,t,e,n){return Uc(r,t)+Fc(r,e)+Oc(r,n)}function Bc(r,t){let e=1-r;return e*e*e*t}function zc(r,t){let e=1-r;return 3*e*e*r*t}function kc(r,t){return 3*(1-r)*r*r*t}function Gc(r,t){return r*r*r*t}function _i(r,t,e,n,i){return Bc(r,t)+zc(r,e)+kc(r,n)+Gc(r,i)}var Si=class extends Ce{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_i(t,i.x,s.x,a.x,o.x),_i(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Ce{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_i(t,i.x,s.x,a.x,o.x),_i(t,i.y,s.y,a.y,o.y),_i(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ti=class extends Ce{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Ce{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends Ce{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(xi(t,i.x,s.x,a.x),xi(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Ce{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(xi(t,i.x,s.x,a.x),xi(t,i.y,s.y,a.y),xi(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ai=class extends Ce{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ma(o,l.x,c.x,u.x,d.x),ma(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Ys=Object.freeze({__proto__:null,ArcCurve:Er,CatmullRomCurve3:Rr,CubicBezierCurve:Si,CubicBezierCurve3:Cr,EllipseCurve:ei,LineCurve:Ti,LineCurve3:Pr,QuadraticBezierCurve:wi,QuadraticBezierCurve3:Ir,SplineCurve:Ai}),Lr=class extends Ce{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ys[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ys[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ei=class extends Lr{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ti(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new wi(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Si(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ai(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new ei(t,e,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},an=class extends Ei{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ei().fromJSON(i))}return this}};function Vc(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Ga(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Yc(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let u=o,d=l;for(let f=e;f<i;f+=e){let p=r[f],h=r[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>d&&(d=h)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ri(s,a,e,o,l,c,0),a}function Ga(r,t,e,n,i){let s;if(i===ru(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=ga(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=ga(a/n|0,r[a],r[a+1],s);return s&&ni(s,s.next)&&(Pi(s),s=s.next),s}function Dn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ni(e,e.next)||Kt(e.prev,e,e.next)===0)){if(Pi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ri(r,t,e,n,i,s,a){if(!r)return;!a&&s&&jc(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Wc(r,n,i,s):Hc(r)){t.push(l.i,r.i,c.i),Pi(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Xc(Dn(r),t),Ri(r,t,e,n,i,s,2)):a===2&&qc(r,t,e,n,i,s):Ri(Dn(r),t,e,n,i,s,1);break}}}function Hc(r){let t=r.prev,e=r,n=r.next;if(Kt(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,s,a),d=Math.min(o,l,c),f=Math.max(i,s,a),p=Math.max(o,l,c),h=n.next;for(;h!==t;){if(h.x>=u&&h.x<=f&&h.y>=d&&h.y<=p&&gi(i,o,s,l,a,c,h.x,h.y)&&Kt(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Wc(r,t,e,n){let i=r.prev,s=r,a=r.next;if(Kt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,u=i.y,d=s.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,d,f),m=Math.max(o,l,c),y=Math.max(u,d,f),x=$s(p,h,t,e,n),_=$s(m,y,t,e,n),g=r.prevZ,b=r.nextZ;for(;g&&g.z>=x&&b&&b.z<=_;){if(g.x>=p&&g.x<=m&&g.y>=h&&g.y<=y&&g!==i&&g!==a&&gi(o,u,l,d,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0||(g=g.prevZ,b.x>=p&&b.x<=m&&b.y>=h&&b.y<=y&&b!==i&&b!==a&&gi(o,u,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;g&&g.z>=x;){if(g.x>=p&&g.x<=m&&g.y>=h&&g.y<=y&&g!==i&&g!==a&&gi(o,u,l,d,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=m&&b.y>=h&&b.y<=y&&b!==i&&b!==a&&gi(o,u,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Xc(r,t){let e=r;do{let n=e.prev,i=e.next.next;!ni(n,i)&&Ha(n,e,e.next,i)&&Ci(n,i)&&Ci(i,n)&&(t.push(n.i,e.i,i.i),Pi(e),Pi(e.next),e=r=i),e=e.next}while(e!==r);return Dn(e)}function qc(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eu(a,o)){let l=Wa(a,o);a=Dn(a,a.next),l=Dn(l,l.next),Ri(a,t,e,n,i,s,0),Ri(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Yc(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=Ga(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(tu(c))}i.sort($c);for(let s=0;s<i.length;s++)e=Zc(i[s],e);return e}function $c(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Zc(r,t){let e=Kc(r,t);if(!e)return t;let n=Wa(e,r);return Dn(n,n.next),Dn(e,e.next)}function Kc(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(ni(r,e))return e;do{if(ni(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Va(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ci(e,r)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Jc(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Jc(r,t){return Kt(r.prev,r,t.prev)<0&&Kt(t.next,r,r.next)<0}function jc(r,t,e,n){let i=r;do i.z===0&&(i.z=$s(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Qc(i)}function Qc(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function $s(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function tu(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Va(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function gi(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Va(r,t,e,n,i,s,a,o)}function eu(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!nu(r,t)&&(Ci(r,t)&&Ci(t,r)&&iu(r,t)&&(Kt(r.prev,r,t.prev)||Kt(r,t.prev,t))||ni(r,t)&&Kt(r.prev,r,r.next)>0&&Kt(t.prev,t,t.next)>0)}function Kt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ni(r,t){return r.x===t.x&&r.y===t.y}function Ha(r,t,e,n){let i=hr(Kt(r,t,e)),s=hr(Kt(r,t,n)),a=hr(Kt(e,n,r)),o=hr(Kt(e,n,t));return!!(i!==s&&a!==o||i===0&&ur(r,e,t)||s===0&&ur(r,n,t)||a===0&&ur(e,r,n)||o===0&&ur(e,t,n))}function ur(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function hr(r){return r>0?1:r<0?-1:0}function nu(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ha(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ci(r,t){return Kt(r.prev,r,r.next)<0?Kt(r,t,r.next)>=0&&Kt(r,r.prev,t)>=0:Kt(r,t,r.prev)<0||Kt(r,r.next,t)<0}function iu(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Wa(r,t){let e=Zs(r.i,r.x,r.y),n=Zs(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ga(r,t,e,n){let i=Zs(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pi(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zs(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ru(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Ks=class{static triangulate(t,e,n=2){return Vc(t,e,n)}},In=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];xa(t),_a(n,t);let a=t.length;e.forEach(xa);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,_a(n,e[l]);let o=Ks.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function xa(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function _a(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var bn=class r extends kt{constructor(t=new an([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:su,g,b=!1,M,S,A,E;if(x){g=x.getSpacedPoints(u),b=!0,f=!1;let ot=x.isCatmullRomCurve3?x.closed:!1;M=x.computeFrenetFrames(u,ot),S=new N,A=new N,E=new N}f||(y=0,p=0,h=0,m=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;if(!In.isClockWise(R)){R=R.reverse();for(let ot=0,Q=D.length;ot<Q;ot++){let pt=D[ot];In.isClockWise(pt)&&(D[ot]=pt.reverse())}}function v(ot){let pt=10000000000000001e-36,bt=ot[0];for(let vt=1;vt<=ot.length;vt++){let Ut=vt%ot.length,st=ot[Ut],Ht=st.x-bt.x,G=st.y-bt.y,V=Ht*Ht+G*G,O=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(bt.x),Math.abs(bt.y)),U=pt*O*O;if(V<=U){ot.splice(Ut,1),vt--;continue}bt=st}}v(R),D.forEach(v);let w=D.length,T=R;for(let ot=0;ot<w;ot++){let Q=D[ot];R=R.concat(Q)}function P(ot,Q,pt){return Q||$t("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Q,pt)}let L=R.length;function F(ot,Q,pt){let bt,vt,Ut,st=ot.x-Q.x,Ht=ot.y-Q.y,G=pt.x-ot.x,V=pt.y-ot.y,O=st*st+Ht*Ht,U=st*V-Ht*G;if(Math.abs(U)>Number.EPSILON){let k=Math.sqrt(O),H=Math.sqrt(G*G+V*V),X=Q.x-Ht/k,Y=Q.y+st/k,$=pt.x-V/H,Z=pt.y+G/H,tt=(($-X)*V-(Z-Y)*G)/(st*V-Ht*G);bt=X+st*tt-ot.x,vt=Y+Ht*tt-ot.y;let J=bt*bt+vt*vt;if(J<=2)return new gt(bt,vt);Ut=Math.sqrt(J/2)}else{let k=!1;st>Number.EPSILON?G>Number.EPSILON&&(k=!0):st<-Number.EPSILON?G<-Number.EPSILON&&(k=!0):Math.sign(Ht)===Math.sign(V)&&(k=!0),k?(bt=-Ht,vt=st,Ut=Math.sqrt(O)):(bt=st,vt=Ht,Ut=Math.sqrt(O/2))}return new gt(bt/Ut,vt/Ut)}let B=[];for(let ot=0,Q=T.length,pt=Q-1,bt=ot+1;ot<Q;ot++,pt++,bt++)pt===Q&&(pt=0),bt===Q&&(bt=0),B[ot]=F(T[ot],T[pt],T[bt]);let K=[],j,_t=B.concat();for(let ot=0,Q=w;ot<Q;ot++){let pt=D[ot];j=[];for(let bt=0,vt=pt.length,Ut=vt-1,st=bt+1;bt<vt;bt++,Ut++,st++)Ut===vt&&(Ut=0),st===vt&&(st=0),j[bt]=F(pt[bt],pt[Ut],pt[st]);K.push(j),_t=_t.concat(j)}let q;if(y===0)q=In.triangulateShape(T,D);else{let ot=[],Q=[];for(let pt=0;pt<y;pt++){let bt=pt/y,vt=p*Math.cos(bt*Math.PI/2),Ut=h*Math.sin(bt*Math.PI/2)+m;for(let st=0,Ht=T.length;st<Ht;st++){let G=P(T[st],B[st],Ut);Vt(G.x,G.y,-vt),bt===0&&ot.push(G)}for(let st=0,Ht=w;st<Ht;st++){let G=D[st];j=K[st];let V=[];for(let O=0,U=G.length;O<U;O++){let k=P(G[O],j[O],Ut);Vt(k.x,k.y,-vt),bt===0&&V.push(k)}bt===0&&Q.push(V)}}q=In.triangulateShape(ot,Q)}let lt=q.length,W=h+m;for(let ot=0;ot<L;ot++){let Q=f?P(R[ot],_t[ot],W):R[ot];b?(A.copy(M.normals[0]).multiplyScalar(Q.x),S.copy(M.binormals[0]).multiplyScalar(Q.y),E.copy(g[0]).add(A).add(S),Vt(E.x,E.y,E.z)):Vt(Q.x,Q.y,0)}for(let ot=1;ot<=u;ot++)for(let Q=0;Q<L;Q++){let pt=f?P(R[Q],_t[Q],W):R[Q];b?(A.copy(M.normals[ot]).multiplyScalar(pt.x),S.copy(M.binormals[ot]).multiplyScalar(pt.y),E.copy(g[ot]).add(A).add(S),Vt(E.x,E.y,E.z)):Vt(pt.x,pt.y,d/u*ot)}for(let ot=y-1;ot>=0;ot--){let Q=ot/y,pt=p*Math.cos(Q*Math.PI/2),bt=h*Math.sin(Q*Math.PI/2)+m;for(let vt=0,Ut=T.length;vt<Ut;vt++){let st=P(T[vt],B[vt],bt);Vt(st.x,st.y,d+pt)}for(let vt=0,Ut=D.length;vt<Ut;vt++){let st=D[vt];j=K[vt];for(let Ht=0,G=st.length;Ht<G;Ht++){let V=P(st[Ht],j[Ht],bt);b?Vt(V.x,V.y+g[u-1].y,g[u-1].x+pt):Vt(V.x,V.y,d+pt)}}}we(),Ze();function we(){let ot=i.length/3;if(f){let Q=0,pt=L*Q;for(let bt=0;bt<lt;bt++){let vt=q[bt];fe(vt[2]+pt,vt[1]+pt,vt[0]+pt)}Q=u+y*2,pt=L*Q;for(let bt=0;bt<lt;bt++){let vt=q[bt];fe(vt[0]+pt,vt[1]+pt,vt[2]+pt)}}else{for(let Q=0;Q<lt;Q++){let pt=q[Q];fe(pt[2],pt[1],pt[0])}for(let Q=0;Q<lt;Q++){let pt=q[Q];fe(pt[0]+L*u,pt[1]+L*u,pt[2]+L*u)}}n.addGroup(ot,i.length/3-ot,0)}function Ze(){let ot=i.length/3,Q=0;Gt(T,Q),Q+=T.length;for(let pt=0,bt=D.length;pt<bt;pt++){let vt=D[pt];Gt(vt,Q),Q+=vt.length}n.addGroup(ot,i.length/3-ot,1)}function Gt(ot,Q){let pt=ot.length;for(;--pt>=0;){let bt=pt,vt=pt-1;vt<0&&(vt=ot.length-1);for(let Ut=0,st=u+y*2;Ut<st;Ut++){let Ht=L*Ut,G=L*(Ut+1),V=Q+bt+Ht,O=Q+vt+Ht,U=Q+vt+G,k=Q+bt+G;fn(V,O,U,k)}}}function Vt(ot,Q,pt){l.push(ot),l.push(Q),l.push(pt)}function fe(ot,Q,pt){oe(ot),oe(Q),oe(pt);let bt=i.length/3,vt=_.generateTopUV(n,i,bt-3,bt-2,bt-1);Le(vt[0]),Le(vt[1]),Le(vt[2])}function fn(ot,Q,pt,bt){oe(ot),oe(Q),oe(bt),oe(Q),oe(pt),oe(bt);let vt=i.length/3,Ut=_.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Le(Ut[0]),Le(Ut[1]),Le(Ut[3]),Le(Ut[1]),Le(Ut[2]),Le(Ut[3])}function oe(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function Le(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ou(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ys[i.type]().fromJSON(i)),new r(n,t.options)}},su={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new gt(s,a),new gt(o,l),new gt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],p=t[i*3+1],h=t[i*3+2],m=t[s*3],y=t[s*3+1],x=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-d),new gt(f,1-h),new gt(m,1-x)]:[new gt(o,1-l),new gt(u,1-d),new gt(p,1-h),new gt(y,1-x)]}};function ou(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jt=class r extends kt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,f=e/l,p=[],h=[],m=[],y=[];for(let x=0;x<u;x++){let _=x*f-a;for(let g=0;g<c;g++){let b=g*d-s;h.push(b,-_,0),m.push(0,0,1),y.push(g/o),y.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let g=_+c*x,b=_+c*(x+1),M=_+1+c*(x+1),S=_+1+c*x;p.push(g,b,S),p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(m,3)),this.setAttribute("uv",new yt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function Xa(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(ya(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ya(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function be(r){let t={};for(let e=0;e<r.length;e++){let n=Xa(r[e]);for(let i in n)t[i]=n[i]}return t}function ya(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}var se=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Jn(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function fr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var vn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dr=class extends vn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gs:s=t,o=2*e-n;break;case Vs:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:a=t,l=2*n-e;break;case Vs:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-e)/(i-e),m=h*h,y=m*h,x=-f*y+2*f*m-f*h,_=(1+f)*y+(-1.5-2*f)*m+(-.5+f)*h+1,g=(-1-p)*y+(1.5+p)*m+.5*h,b=p*y-p*m;for(let M=0;M!==o;++M)s[M]=x*a[u+M]+_*a[c+M]+g*a[l+M]+b*a[d+M];return s}},Nr=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},Ur=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fr=class extends vn{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(n-e)/(i-e),m=1-h;for(let y=0;y!==o;++y)s[y]=a[c+y]*m+a[l+y]*h;return s}let f=o*2,p=t-1;for(let h=0;h!==o;++h){let m=a[c+h],y=a[l+h],x=p*f+h*2,_=d[x],g=d[x+1],b=t*f+h*2,M=u[b],S=u[b+1],A=lu(n,e,_,M,i);s[h]=qa(A,m,g,S,y)}return s}};function qa(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function au(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function lu(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=qa(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=au(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Pe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jn(e,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jn(t.times,Array),values:Jn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fr(t.settings)&&(n.settings={inTangents:Jn(t.settings.inTangents,Array),outTangents:Jn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yi:e=this.InterpolantFactoryMethodDiscrete;break;case _r:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break;case zs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yi;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return zs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fr(this.settings)&&(ba(this.settings.inTangents,t),ba(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fr(this.settings)&&(va(this.settings.inTangents,t),va(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&hc(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dr,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let h=0;h!==n;++h){let m=e[d+h];if(m!==e[f+h]||m!==e[p+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ba(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function va(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Pe.prototype.ValueTypeName="";Pe.prototype.TimeBufferType=Float32Array;Pe.prototype.ValueBufferType=Float32Array;Pe.prototype.DefaultInterpolation=_r;var Mn=class extends Pe{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=yi;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Or.prototype.ValueTypeName="color";var Br=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Br.prototype.ValueTypeName="number";var zr=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)ye.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ii=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends Pe{constructor(t,e,n){super(t,e,n)}};Sn.prototype.ValueTypeName="string";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=yi;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="vector";var Gr=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],h=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ya=new Gr,Vr=class{constructor(t){this.manager=t!==void 0?t:Ya,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo="\\[\\]\\.:\\/",cu=new RegExp("["+fo+"]","g"),po="[^"+fo+"]",uu="[^"+fo.replace("\\.","")+"]",hu=/((?:WC+[\/:])*)/.source.replace("WC",po),fu=/(WCOD+)?/.source.replace("WCOD",uu),du=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",po),pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",po),mu=new RegExp("^"+hu+fu+du+pu+"$"),gu=["material","materials","bones","map"],Js=class{constructor(t,e,n){let i=n||qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cu,"")}static parseTrackName(t){let e=mu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);gu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Js;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tp=new Float32Array(1);var yo=class yo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};yo.prototype.isMatrix2=!0;var js=yo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,$u=`vec3 transformedNormal = objectNormal;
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
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",th=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eh=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ih=`#ifdef USE_ENVMAP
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
#endif`,rh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sh=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uh=`#ifdef USE_GRADIENTMAP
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
}`,hh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ph=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,mh=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bh=`PhysicalMaterial material;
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
#endif`,vh=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mh=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Th=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wh=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Ah=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ph=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ih=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Nh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zh=`#ifdef USE_MORPHTARGETS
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
#endif`,kh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qh=`#ifdef USE_NORMALMAP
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
#endif`,Yh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$h=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cf=`float getShadowMask() {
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
}`,uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,If=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Df=`#define DISTANCE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,zf=`uniform vec3 diffuse;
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
}`,kf=`#define LAMBERT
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
}`,Gf=`#define LAMBERT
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
}`,Vf=`#define MATCAP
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
}`,Hf=`#define MATCAP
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define NORMAL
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
}`,qf=`#define PHONG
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
}`,Yf=`#define PHONG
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
}`,$f=`#define STANDARD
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
}`,Zf=`#define STANDARD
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
}`,Kf=`#define TOON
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
}`,Jf=`#define TOON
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
}`,jf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 color;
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
}`,nd=`uniform float rotation;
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
}`,id=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Tu,alphahash_pars_fragment:wu,alphamap_fragment:Au,alphamap_pars_fragment:Eu,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:Iu,batching_pars_vertex:Lu,batching_vertex:Du,begin_vertex:Nu,beginnormal_vertex:Uu,bsdfs:Fu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:ku,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Vu,color_fragment:Hu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:qu,common:Yu,defaultnormal_vertex:$u,displacementmap_pars_vertex:Zu,displacementmap_vertex:Ku,emissivemap_fragment:Ju,emissivemap_pars_fragment:ju,colorspace_fragment:Qu,colorspace_pars_fragment:th,envmap_fragment:eh,envmap_common_pars_fragment:nh,envmap_pars_fragment:ih,envmap_pars_vertex:rh,envmap_physical_pars_fragment:mh,envmap_vertex:sh,fog_vertex:oh,fog_pars_vertex:ah,fog_fragment:lh,fog_pars_fragment:ch,gradientmap_pars_fragment:uh,lightmap_pars_fragment:hh,lights_lambert_fragment:fh,lights_lambert_pars_fragment:dh,lights_pars_begin:ph,lights_toon_fragment:gh,lights_toon_pars_fragment:xh,lights_phong_fragment:_h,lights_phong_pars_fragment:yh,lights_physical_fragment:bh,lights_physical_pars_fragment:vh,lights_fragment_begin:Mh,lights_fragment_maps:Sh,lights_fragment_end:Th,lightprobes_pars_fragment:wh,logdepthbuf_fragment:Ah,logdepthbuf_pars_fragment:Eh,logdepthbuf_pars_vertex:Rh,logdepthbuf_vertex:Ch,map_fragment:Ph,map_pars_fragment:Ih,map_particle_fragment:Lh,map_particle_pars_fragment:Dh,metalnessmap_fragment:Nh,metalnessmap_pars_fragment:Uh,morphinstance_vertex:Fh,morphcolor_vertex:Oh,morphnormal_vertex:Bh,morphtarget_pars_vertex:zh,morphtarget_vertex:kh,normal_fragment_begin:Gh,normal_fragment_maps:Vh,normal_pars_fragment:Hh,normal_pars_vertex:Wh,normal_vertex:Xh,normalmap_pars_fragment:qh,clearcoat_normal_fragment_begin:Yh,clearcoat_normal_fragment_maps:$h,clearcoat_pars_fragment:Zh,iridescence_pars_fragment:Kh,opaque_fragment:Jh,packing:jh,premultiplied_alpha_fragment:Qh,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:rf,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:of,shadowmap_pars_vertex:af,shadowmap_vertex:lf,shadowmask_pars_fragment:cf,skinbase_vertex:uf,skinning_pars_vertex:hf,skinning_vertex:ff,skinnormal_vertex:df,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:xf,transmission_fragment:_f,transmission_pars_fragment:yf,uv_pars_fragment:bf,uv_pars_vertex:vf,uv_vertex:Mf,worldpos_vertex:Sf,background_vert:Tf,background_frag:wf,backgroundCube_vert:Af,backgroundCube_frag:Ef,cube_vert:Rf,cube_frag:Cf,depth_vert:Pf,depth_frag:If,distance_vert:Lf,distance_frag:Df,equirect_vert:Nf,equirect_frag:Uf,linedashed_vert:Ff,linedashed_frag:Of,meshbasic_vert:Bf,meshbasic_frag:zf,meshlambert_vert:kf,meshlambert_frag:Gf,meshmatcap_vert:Vf,meshmatcap_frag:Hf,meshnormal_vert:Wf,meshnormal_frag:Xf,meshphong_vert:qf,meshphong_frag:Yf,meshphysical_vert:$f,meshphysical_frag:Zf,meshtoon_vert:Kf,meshtoon_frag:Jf,points_vert:jf,points_frag:Qf,shadow_vert:td,shadow_frag:ed,sprite_vert:nd,sprite_frag:id},ft={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},$a={basic:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:be([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:be([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Et(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:be([ft.points,ft.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:be([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:be([ft.common,ft.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:be([ft.sprite,ft.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:be([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:be([ft.lights,ft.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};$a.physical={uniforms:be([$a.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var rd=new It;rd.set(-1,0,0,0,1,0,0,0,1);var I_={[eo]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[oo]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[so]:"CUSTOM_TONE_MAPPING"};var L_=new Float32Array(16),D_=new Float32Array(9),N_=new Float32Array(4);var U_={[eo]:"Linear",[no]:"Reinhard",[io]:"Cineon",[ro]:"ACESFilmic",[oo]:"AgX",[ao]:"Neutral",[so]:"Custom"};var F_={[Ma]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};var O_={[Ia]:"ENVMAP_MODE_REFRACTION"};var B_={[to]:"ENVMAP_BLENDING_MULTIPLY",[Ra]:"ENVMAP_BLENDING_MIX",[Ca]:"ENVMAP_BLENDING_ADD"};var sd=new It;sd.set(-1,0,0,0,1,0,0,0,1);var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Xe(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[h].length!==r[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,d=[];for(let f=0;f<r.length;++f){let p=r[f].index;for(let h=0;h<p.count;++h)d.push(p.getX(h)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Za(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let m=0;m<a[u].length;++m)p.push(a[u][m][f]);let h=Za(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}}return l}function Za(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let a=new t(s),o=new ge(a,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=u.count;f<p;f++)for(let h=0;h<e;h++){let m=u.getComponent(f,h);o.setComponent(f+d,h,m)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var od="summer";function tl(r){od=r}var Tn=new Map,ad=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],ld=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function el(r,t=!1){for(let e of ad)Tn.has(e)||Tn.set(e,await r(e));if(t)for(let e of ld)Tn.has(e)||Tn.set(e,await r(e))}function cd(r){let t=Tn.get(r);if(!t)throw Error("surface not loaded: "+r);return t}var Ka=new Map;function ct(r,t={}){let e=JSON.stringify([new Et(r).getHex(),t]),n=Ka.get(e);return n||(n=new se({color:r,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?cd(t.map):null,side:t.side??Li}),t.map&&Tn.has(t.map+"_nor")&&(n.normalMap=Tn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Et(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Ka.set(e,n)),n}var Nt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Yt(r,t,e,n={}){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new Me(i);s.colorSpace=Wt,n.repeat&&(s.wrapS=s.wrapT=_e);let a=new se({map:s,roughness:n.rough??.7});return n.glow&&(a.emissive=new Et(16777215),a.emissiveMap=s,a.emissiveIntensity=n.glow),n.lamp&&(a.userData.lamp=!0),n.indoor&&(a.userData.indoor=!0),n.clean&&(a.userData.clean=!0),n.metal&&(a.metalness=n.metal),a}function jt(r,t,e,n){let i=te(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let a=i()*t,o=i()*e,l=6+i()*t*.18,c=4+i()*e*.12,u=r.createRadialGradient(a,o,0,a,o,Math.max(l,c)),d=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),r.fillStyle=u,r.beginPath(),r.ellipse(a,o,l,c,i()*3,0,7),r.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let a=i()*t,o=e*(.2+i()*.8),l=1+i()*3,c=r.createLinearGradient(0,0,0,o);c.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),r.fillStyle=c,r.fillRect(a,0,l,o)}r.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let a=i()*t,o=i()*e,l=i()*6.28;r.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,r.lineWidth=.6+i()*.8,r.beginPath(),r.moveTo(a,o);for(let c=0;c<6+i()*14;c++)l+=(i()-.5)*1.2,a+=Math.cos(l)*(3+i()*6),o+=Math.sin(l)*(3+i()*6),r.lineTo(a,o);r.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let a=i()*t,o=i()*e,l=1+i()*2.2;r.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,r.beginPath(),r.ellipse(a,o,l,l*(.7+i()*.3),i()*3,0,7),r.fill()}for(let s=0;s<(n.rust??0)*24;s++){let a=i()*t,o=i()*e,l=1+i()*4;if(r.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,r.beginPath(),r.ellipse(a,o,l,l*.7,i()*3,0,7),r.fill(),i()<.5){let c=r.createLinearGradient(0,o,0,o+12+i()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),r.fillStyle=c,r.fillRect(a-1,o,2,40)}}if(n.moss){let s=r.createLinearGradient(0,e*.7,0,e);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),r.fillStyle=s,r.fillRect(0,e*.7,t,e*.3);for(let a=0;a<40*n.moss;a++)r.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,r.beginPath(),r.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),r.fill()}}function nl(r="#77736d"){return bo("wa"+r,()=>Yt(512,512,(t,e,n)=>{let i=Tn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=r,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let s=te(5);for(let a=0;a<5;a++)t.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,t.fillRect(s()*e*.8,s()*n*.8,30+s()*140,20+s()*90);jt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let a=0;a<7;a++){let o=s()*e,l=s()*n,c=20+s()*60,u=t.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(o-c,l-c,2*c,2*c)}{let a=t.createLinearGradient(e*.3,0,e*.7,0);a.addColorStop(0,"rgba(230,225,215,0)"),a.addColorStop(.5,"rgba(230,225,215,.12)"),a.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=a,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function il(r="#6d7678"){return bo("ps"+r,()=>Yt(128,128,(t,e,n)=>{t.fillStyle=r,t.fillRect(0,0,e,n),rl(t,e,n,600,.06,13),jt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Ja=new Map;function bo(r,t,e=!1){let n=Ja.get(r);return n||(n=t(),e&&(n.userData.cleared=!0),Ja.set(r,n)),n}function rl(r,t,e,n,i,s){let a=te(s);for(let o=0;o<n;o++)r.fillStyle=a()<.5?`rgba(0,0,0,${i*a()})`:`rgba(255,255,255,${i*a()})`,r.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}function vo(r,t=8,e={}){return bo("sd"+r+t+e.roof,()=>Yt(128,128,(n,i,s)=>{n.fillStyle=r,n.fillRect(0,0,i,s);let a=i/t;for(let l=0;l<i;l+=a){let c=e.roof?n.createLinearGradient(0,l,0,l+a):n.createLinearGradient(l,0,l+a,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,e.roof?n.fillRect(0,l,i,a):n.fillRect(l,0,a,s)}let o=te(r.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+o()*.05})`,n.fillRect(o()*i,o()*s,2+o()*6,10+o()*40);rl(n,i,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+o()*.05})`,n.fillRect(0,0,i,s);{let l=Math.floor(o()*4)*i/4;n.fillStyle=`rgba(${o()<.5?"40,30,25":"150,140,125"},${.12+o()*.1})`,n.fillRect(l,o()*s*.5,i/4,s*.5)}jt(n,i,s,{rust:1.2,streaks:.6,stains:.7,seed:r.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var ja=new Map;function qe(r="#bdbab3",t=!0){let e=r+t,n=ja.get(e);if(!n){let i=te(7);n=Yt(256,256,(s,a,o)=>{s.fillStyle=r,s.fillRect(0,0,a,o);for(let l=0;l<5e3;l++){let c=i();s.fillStyle=c<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,s.fillRect(i()*a,i()*o,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,s.beginPath(),s.ellipse(i()*a,i()*o,20+i()*50,10+i()*30,i()*3,0,7),s.fill();t&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,a,2),s.fillRect(0,0,2,o)),jt(s,a,o,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:r.length*13+(t?1:0)});for(let l=0;l<60;l++)s.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,s.fillRect(i()*a,i()*o,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),ja.set(e,n)}return n}var W_=new N(0,1,0);function te(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var Ni=[],Yr=[],$r=!0;function Mo(r){$r=r}var qr=null;var ri=r=>qr?qr.ax-r:r,si=r=>qr?qr.az-r:r;function ln(r,t,e,n,i){r=ri(r),e=ri(e),t=si(t),n=si(n),$r&&Ni.push({x0:Math.min(r,e),z0:Math.min(t,n),x1:Math.max(r,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function sl(r,t,e,n,i,s){r=ri(r),t=ri(t),e=si(e),n=si(n),$r&&Ni.push({x0:Math.min(r,t),z0:e,x1:Math.max(r,t),z1:n,y0:i,y1:s,axis:1})}function wn(r,t,e,n,i,s){r=ri(r),e=ri(e),t=si(t),n=si(n),$r&&Yr.push({x:(r+e)/2,z:(t+n)/2,w:Math.abs(e-r)/2,d:Math.abs(n-t)/2,y0:i,y1:s})}function Zr(r,t,e){if(!e.length)return;let n=Xe(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new yt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&r.add(new Xt(n,t))}var Ui=(r,t,e,n,i=1,s=1,a=1,o=0,l=0,c=0)=>{let u=new zt().compose(new N(t,e,n),new ye().setFromEuler(new rn(c,o,l)),new N(i,s,a)),d=r.clone().applyMatrix4(u);return d.userData={...r.userData},d},Qa=new Map;function So(r,t="leaf"){let e=r+t,n=Qa.get(e);if(!n){let i=te(t==="needle"?5:9);n=Yt(128,128,(s,a,o)=>{s.clearRect(0,0,a,o);let l={r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let d=16+i()*96,f=16+i()*96;for(let p=0;p<40;p++){let h=i()*6.283,m=8+i()*16;s.strokeStyle=c(.6+i()*.7),s.lineWidth=1.2+i()*.8,s.beginPath(),s.moveTo(d,f),s.lineTo(d+Math.cos(h)*m,f+Math.sin(h)*m),s.stroke()}}else for(let u=0;u<70;u++){let d=12+i()*104,f=12+i()*104,p=i()*6.283,h=5+i()*7;s.fillStyle=c(.55+i()*.8),s.beginPath(),s.ellipse(d,f,h,h*.5,p,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ie,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Xr,Qa.set(e,n)}return n}function ol(r,t,e,n,i,s,a,o){let l=new Jt(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*o*a*7),u=n+a*.45;for(let d=0;d<c;d++){let f=t()*6.283,p=Math.acos(1-t()*1.6),h=.5+.5*Math.sqrt(t()),m=Math.sin(p)*Math.cos(f)*h,y=Math.cos(p)*h,x=Math.sin(p)*Math.sin(f)*h,_=(.35+t()*.35)*Math.min(s,o,1.6),g=y<.3?0:y<.7?1:2,b=e+m*s*.5,M=n+y*a,S=i+x*o*.5;for(let A of[0,1.5708]){let E=Ui(l,b,M,S,_,_,_,t()*6.283+A,(t()-.5)*1.2,(t()-.5)*1.2),I=new N(b-e,(M-u)*1.5,S-i).normalize(),R=E.attributes.normal;for(let D=0;D<R.count;D++)R.setXYZ(D,I.x,I.y,I.z);r[Math.min(3,g+(t()<.25?1:0))].push(E)}}}function wo(r){let t=new DataView(r),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(r,16,e*e)}}function al(r,t,e){let n=(t+r.half)/r.spacing,i=(e+r.half)/r.spacing;if(n<0||i<0||n>r.n-1.001||i>r.n-1.001)return NaN;let s=Math.floor(n),a=Math.floor(i),o=n-s,l=i-a,c=r.n,u=r.h[a*c+s],d=r.h[a*c+s+1],f=r.h[(a+1)*c+s],p=r.h[(a+1)*c+s+1];return(u*(1-o)+d*o)*(1-l)+(f*(1-o)+p*o)*l}var Jr=class{constructor(t,e){this.near=t;this.far=e;Ke(this,"base",0);Ke(this,"override",null);Ke(this,"hole",null)}raw(t,e){let n=al(this.near,t,e);return n!==n&&(n=al(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,s=new Uint8Array(n*n);for(let a=0;a<n;a++)for(let o=0;o<n;o++)s[a*n+o]=t(-e.half+o*e.spacing,-e.half+a*e.spacing)?1:0;for(let a=0;a<2;a++){let o=e.h.slice();for(let l=i;l<n-i;l++)for(let c=i;c<n-i;c++){if(s[l*n+c])continue;let u=0,d=0;for(let f=-i;f<=i;f++)for(let p=-i;p<=i;p++){let h=(l+f)*n+c+p;if(s[h])continue;let m=3-Math.max(Math.abs(p),Math.abs(f));u+=o[h]*m,d+=m}d&&(e.h[l*n+c]=u/d)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function ll(r,t,e,n,i){let s=Math.round(2*t/e)+1,a=new Float32Array(s*s*3),o=new Float32Array(s*s*2);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-t+d*e,p=-t+u*e,h=u*s+d,m=r.height(f,p);n>0&&Math.abs(f)<n&&Math.abs(p)<n&&(m-=i),a[h*3]=f,a[h*3+1]=m,a[h*3+2]=p,o[h*2]=d/(s-1),o[h*2+1]=1-u/(s-1)}let l=[];for(let u=0;u<s-1;u++)for(let d=0;d<s-1;d++){let f=u*s+d,p=f+1,h=f+s,m=h+1;if(r.hole){let y=-t+(d+.5)*e,x=-t+(u+.5)*e,_=e*.5;if(r.hole(y-_,x-_)||r.hole(y+_,x-_)||r.hole(y-_,x+_)||r.hole(y+_,x+_)||r.hole(y,x))continue}l.push(f,h,p,p,h,m)}let c=new kt;return c.setAttribute("position",new ge(a,3)),c.setAttribute("uv",new ge(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function Ue(r,t){let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Kr(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let a=Ue(e,n),o=Ue(e+1,n),l=Ue(e,n+1),c=Ue(e+1,n+1);return a+(o-a)*i+(l-a)*s+(a-o-l+c)*i*s}var ud=r=>(r/=255,r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)),To=r=>(r=Math.max(0,Math.min(1,r)),255*(r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055));function Ao(r,t,e){let n=r.width,i=r.height,s=document.createElement("canvas");s.width=n,s.height=i;let a=s.getContext("2d");a.drawImage(r,0,0);let o=a.getImageData(0,0,n,i),l=o.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=ud(u);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let f=(u*n+d)*4,p=c[l[f]],h=c[l[f+1]],m=c[l[f+2]],y=.2126*p+.7152*h+.0722*m;p=(y+(p-y)*.8)*.9+.012,h=(y+(h-y)*.8)*.9+.013,m=(y+(m-y)*.8)*.9+.013;let x=.2126*p+.7152*h+.0722*m;if(x>.1){let _=(.1+(x-.1)*.35)/x;p*=_,h*=_,m*=_}if(t<1e3&&!(h>p*1.1&&h>m*1.06&&h>.02)){let _=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,b=Ue(Math.floor(_/3),Math.floor(g/3)),M=.95+.1*Ue(d,u),S=(.2+.035*b)*M;p=S*1.02*.8+p*.2,h=S*.8+h*.2,m=S*.94*.8+m*.2}else if(t<1e3&&(()=>{let _=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i;if(_<-10||_>120||g<-50||g>35)return!1;let b=e.height(_,g);return b>4.5&&b<12})()){let _=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,b=.85+.3*Ue(d,u);if(Kr(_*.35,g*.35)>.5)p=.034*b,h=.058*b,m=.022*b;else{let S=Math.floor(e.height(_,g)*2.5)%2?1:.86;p=.13*S*b,h=.118*S*b,m=.098*S*b}}else if(t<1e3){let _=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,b=Kr(_*.22+11,g*.22+5)*.7+Kr(_*.6,g*.6)*.3,M=.8+.4*Ue(d,u);if(b>.6)p=(.045*.7+p*.3)*M,h=(.085*.7+h*.3)*M,m=(.03*.7+m*.3)*M;else if(b>.57){let S=.26*(.95+.1*Ue(d,u));p=S*1.01,h=S,m=S*.96}else{let S=Ue(Math.floor(_/3),Math.floor(g/3)),A=.95+.1*Ue(d,u),E=(.2+.035*S)*A;p=E*1.02*.85+p*.15,h=E*.85+h*.15,m=E*.94*.85+m*.15}}l[f]=To(p),l[f+1]=To(h),l[f+2]=To(m),l[f+3]=255}return a.putImageData(o,0,0),s}function cl(r,t){let e=new Me(r);e.colorSpace=Wt,e.anisotropy=8,e.name=t;let n=new se({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new gt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vCanW;uniform vec2 canSun;
      float vhash(ivec2 p){
        uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;
        h^=h>>16;h*=2246822519u;h^=h>>13;
        return float(h&65535u)/65535.;
      }
      float vnoise(vec2 x){
        vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
        float a=vhash(k),b=vhash(k+ivec2(1,0)),c=vhash(k+ivec2(0,1)),d=vhash(k+ivec2(1,1));
        return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;
      }`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float wg=clamp((c.g-max(c.r,c.b))/(c.g+1e-4)*3.,0.,1.)*clamp((.25-dot(c,vec3(.2126,.7152,.0722)))/.1,0.,1.);
        float footM=length(vViewPosition)*.00055;   // ~ the start view (31 deg, 1000 px)
        float amp=wg*clamp(1.-(footM-1.2)/2.5,0.,1.);
        float g2=(1.-wg)*clamp(1.-(footM-.04)/.5,0.,1.);
        if(g2>0.){   // yards, lots, verges: patches and a fine grit (as render.cpp)
          vec2 p=vCanW.xz;
          float m=vnoise(p*.35+vec2(3,9))*.6+vnoise(p*1.1)*.4;
          float fine=vnoise(p*7.)*.55+vnoise(p*19.+vec2(5,0))*.45;
          float fa=clamp(1.-(footM-.02)/.12,0.,1.);
          diffuseColor.rgb*=1.+((m-.5)*.45+(fine-.5)*.55*fa)*g2;
        }
        if(amp>0.){
          vec2 p=vCanW.xz;
          float n0=vnoise(p*.22);
          float n=.65*n0+.35*vnoise(p*.09+vec2(17,5));
          float lit=vnoise((p+canSun*1.6)*.22)-n0;
          float t=smoothstep(.2,.8,n);
          diffuseColor.rgb*=1.+(max(.15,.4+1.2*t+lit*.9)-1.)*amp;
        }
      }`)},n.customProgramCacheKey=()=>"canopy",n}function ul(r,t,e,n=1){let i=new re,s=new Xt(ll(r,3e3,25*n,630,4),cl(e,"photo_far"));s.receiveShadow=!0,i.add(s);let a=new Xt(ll(r,640,2.5*n,0,0),cl(t,"photo_near"));return a.receiveShadow=!0,i.add(a),i}var cn=class r{constructor(t){Ke(this,"pts");Ke(this,"cum");Ke(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let d=1,f=e.length-1;for(;d<f;){let p=d+f>>1;e[p]<t?d=p+1:f=p}i=d}let s=n[i-1],a=n[i],o=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/o,c=(a[0]-s[0])/o,u=(a[1]-s[1])/o;return{x:s[0]+(a[0]-s[0])*l,z:s[1]+(a[1]-s[1])*l,dx:c,dz:u}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),s=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/s,dz:(i.z-n.z)/s}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=i;s++){let a=this.at(this.len*s/i);n.push([a.x,a.z])}for(let s=0;s<e;s++){let a=[n[0]];for(let o=1;o<n.length-1;o++)a.push([(n[o-1][0]+2*n[o][0]+n[o+1][0])/4,(n[o-1][1]+2*n[o][1]+n[o+1][1])/4]);a.push(n[n.length-1]),n=a}return new r(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=i;s++){let a=this.len*s/i,o=this.at(a),l=this.dir(a,Math.min(2,e*2)),c=typeof t=="number"?t:t(a);n.push([o.x+l.dz*c,o.z-l.dx*c])}return new r(n)}slice(t,e,n=1){let i=[],s=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let a=0;a<=s;a++){let o=this.at(t+(e-t)*a/s);i.push([o.x,o.z])}return new r(i)}reversed(){return new r([...this.pts].reverse())}project(t,e){let n=1e18,i=0,s=0;for(let a=1;a<this.pts.length;a++){let o=this.pts[a-1],l=this.pts[a],c=l[0]-o[0],u=l[1]-o[1],d=c*c+u*u||1e-9,f=((t-o[0])*c+(e-o[1])*u)/d;f=Math.max(0,Math.min(1,f));let p=o[0]+c*f,h=o[1]+u*f,m=(t-p)**2+(e-h)**2;if(m<n){n=m,i=this.cum[a-1]+Math.sqrt(d)*f;let y=Math.sqrt(d);s=((t-o[0])*u-(e-o[1])*c)/y*-1}}return{s:i,lat:-s,dist:Math.sqrt(n)}}};function Ye(r,t,e,n={}){let i=n.step??2,s=n.tile??2,a=n.s0??0,o=n.s1??r.len,l=Math.max(1,Math.ceil((o-a)/i)),c=t.length,u=n.closed?[...t,t[0]]:t,d=u.length,f=[0];for(let x=1;x<d;x++)f.push(f[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));let p=[],h=[],m=[];for(let x=0;x<=l;x++){let _=a+(o-a)*x/l,g=r.at(_),b=r.dir(_,Math.min(3,i)),M=e(_),S=n.lateral?n.lateral(_):0;for(let A=0;A<d;A++){let E=u[A][0]+S;p.push(g.x+b.dz*E,M+u[A][1],g.z-b.dx*E),h.push(_/s,f[A]/s)}}for(let x=0;x<l;x++)for(let _=0;_<d-1;_++){let g=x*d+_,b=g+1,M=g+d,S=M+1;m.push(g,b,M,b,S,M)}let y=new kt;return y.setAttribute("position",new yt(p,3)),y.setAttribute("uv",new yt(h,2)),y.setIndex(m),y.computeVertexNormals(),y}function Fi(r,t,e=0,n=r.len,i){let s=[];for(let a=e;a<=n;a+=t){let o=a+(i?i():0),l=r.at(o),c=r.dir(o,1.5);s.push({s:o,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return s}var hl=Math.hypot(2385,-1970),ce={x:2385/hl,z:-1970/hl},Ve={x:ce.z,z:-ce.x},Eo=(r,t)=>({x:r*ce.x+t*Ve.x,z:r*ce.z+t*Ve.z}),xe=(r,t)=>({u:r*ce.x+t*ce.z,v:r*Ve.x+t*Ve.z}),Nn=-1.2,Te=Nn-1,ee=1.75,$e=2.4,Ft=$e+1.1,hn=[-124,98],He=[-224,98],fl=-185,dl=1.62,Ro=[-31,-17],un={u:-99,v:28.6,eyeH:1.55,look:Math.PI,pitch:.05,fov:70},pl=(()=>{let r=Eo(un.u,un.v),t=Math.cos(un.look)*ce.x+Math.sin(un.look)*Ve.x,e=Math.cos(un.look)*ce.z+Math.sin(un.look)*Ve.z;return{x:r.x,z:r.z,y:Ft+un.eyeH,yaw:Math.atan2(e,t),pitch:un.pitch,fov:un.fov}})();var K_={u0:-260,v0:-14,y0:Nn-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};var J_=Nn-1.5;var ml=r=>Math.round(r[0]*10)+","+Math.round(r[1]*10);function gl(r,t,e,n=1100){let i=r.rails.filter(c=>c!==t&&e(c)&&c.g.length>1),s=new Set([t.id]),a=[...t.g];for(let c of[1,0])for(let u=0;u<60;u++){let d=c?a[a.length-1]:a[0],f=c?a[a.length-2]:a[1];if(Math.hypot(d[0],d[1])>n)break;let p=ml(d),h=d[0]-f[0],m=d[1]-f[1],y=Math.hypot(h,m)||1,x=null,_=-2,g=!1;for(let M of i)if(!s.has(M.id))for(let S of[!1,!0]){let A=S?[...M.g].reverse():M.g;if(ml(A[0])!==p)continue;let E=A[1][0]-A[0][0],I=A[1][1]-A[0][1],R=Math.hypot(E,I)||1,D=(h*E+m*I)/(y*R);D>_&&(_=D,x=M,g=S)}if(!x||_<.9)break;s.add(x.id);let b=g?[...x.g].reverse():x.g;a=c?[...a,...b.slice(1)]:[...[...b].reverse().slice(0,-1),...a]}let o=xe(a[0][0],a[0][1]).u,l=xe(a[a.length-1][0],a[a.length-1][1]).u;return new cn(o<l?a:[...a].reverse())}function Co(r,t){let e=r.pts.map(n=>xe(n[0],n[1]));for(let n=1;n<e.length;n++){let i=e[n-1],s=e[n];if((i.u-t)*(s.u-t)<=0&&i.u!==s.u){let a=(t-i.u)/(s.u-i.u);return i.v+(s.v-i.v)*a}}return NaN}function xl(r){let e=r.rails.filter(p=>!p.tunnel&&p.svc===null&&(p.name??"").match(/総武|越中島|新金/)).map(p=>({r:p,v:Co(new cn(p.g),-60)})).filter(p=>p.v===p.v&&Math.abs(p.v)<70).sort((p,h)=>p.v-h.v),n=p=>(p.name??"").match(/緩行/)?"local":(p.name??"").match(/総武本線|快速/)?"rapid":"freight",i=e.filter(p=>n(p.r)==="local"),s=e.filter(p=>n(p.r)==="rapid"),a=e.filter(p=>n(p.r)==="freight");if(i.length<2||s.length<2)throw Error("tracks not found in osm.json");let o=p=>h=>h.name===p.name&&h.svc===null,c=[i[0],i[1],s[0],s[1]].map(p=>gl(r,p.r,o(p.r))).map(p=>p.smooth(2,8)),u=a.map(p=>gl(r,p.r,h=>n(h)==="freight",700).smooth(2,8)),d=(p,h,m)=>{let y=Eo((h+m)/2,Co(p,(h+m)/2));return p.project(y.x,y.z).s},f=(p,h)=>Co(c[p],h);return{tracks:c,freight:u,mids:c.map((p,h)=>h<2?d(p,hn[0],hn[1]):d(p,He[0],He[1])),railY:()=>$e,vAt:f}}var z=(r,t,e)=>{e.attributes.uv||e.setAttribute("uv",new yt(new Float32Array(e.attributes.position.count*2),2));let n=r.get(t);n||(n=[],r.set(t,n)),n.push(e)},Po=(r,t,e,n,i,s,a=0,o=0,l=0)=>{let c=new ne(r,t,e);return c.rotateZ(l),c.rotateX(o),c.rotateY(a),c.translate(n,i,s),c},Zt=(r,t,e,n=4)=>{let i=new N().subVectors(t,r),s=new ae(e,e,i.length(),n,1,!0);return s.applyQuaternion(new ye().setFromUnitVectors(new N(0,1,0),i.clone().normalize())),s.translate((r.x+t.x)/2,(r.y+t.y)/2,(r.z+t.z)/2),s},Io=(r,t)=>Math.atan2(r,t);function Un(r,t,e,n=1500){for(let i=0;i<e.length;i+=n){let s=Xe(e.slice(i,i+n).map(a=>{let o=a.index?a.toNonIndexed():a;for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&o.deleteAttribute(l);return o.attributes.normal||o.computeVertexNormals(),o}),!1);if(s){let a=new Xt(s,t);a.castShadow=!0,a.receiveShadow=!0,r.add(a)}}}function jr(r,t,e=800){for(let[n,i]of t)Un(r,n,i,e);t.clear()}function ue(r,t){let e=0,n=r.len;for(let i=0;i<44;i++){let s=(e+n)/2,a=r.at(s);xe(a.x,a.z).u<t?e=s:n=s}return(e+n)/2}function Ot(r,t,e){let n=r.at(ue(r,e)),i=t.at(ue(t,e)),s=r.dir(ue(r,e),4),a=t.dir(ue(t,e),4),o=s.dx+a.dx,l=s.dz+a.dz,c=Math.hypot(o,l);o/=c,l/=c;let u=l,d=-o,f=Math.abs((i.x-n.x)*u+(i.z-n.z)*d)/2;return{x:(n.x+i.x)/2,z:(n.z+i.z)/2,dx:o,dz:l,nx:u,nz:d,half:f}}var it=(r,t,e,n)=>new N(r.x+r.dx*t+r.nx*e,n,r.z+r.dz*t+r.nz*e);function he(r,t,e,n,i,s=0){let a=new zt().makeBasis(new N(t.nx,0,t.nz),new N(0,1,0),new N(t.dx,0,t.dz));s&&r.rotateY(s),r.applyMatrix4(a);let o=it(t,e,n,i);return r.translate(o.x,o.y,o.z),r}var xt=(r,t,e,n,i,s,a,o=0)=>he(new ne(t,e,n),r,i,s,a,o);function _l(r,t,e,n,i,s,a=2,o=1.5){let l=typeof t=="number"?()=>t:t,c=typeof e=="number"?()=>e:e,u=typeof s=="number"?()=>s:s,d=Math.max(1,Math.ceil(Math.abs(i-n)/o)),f=[],p=[],h=[];for(let x=0;x<=d;x++){let _=n+(i-n)*x/d,g=r.at(_),b=r.dir(_,2),M=u(_);for(let S of[l(_),c(_)]){let A=g.x+b.dz*S,E=g.z-b.dx*S;f.push(A,M,E),p.push(A/a,-E/a)}}for(let x=0;x<d;x++){let _=x*2,g=_+1,b=_+2,M=_+3;h.push(_,b,g,g,b,M)}let m=new kt;if(m.setAttribute("position",new yt(f,3)),m.setAttribute("uv",new yt(p,2)),m.setIndex(h),m.computeVertexNormals(),m.attributes.normal.getY(0)<0){for(let x=0;x<h.length;x+=3){let _=h[x+1];h[x+1]=h[x+2],h[x+2]=_}m.setIndex(h),m.computeVertexNormals()}return m}var hd=()=>({ballast:ct(13813430,{map:"ballast_light",rough:.95}),sleeper:qe("#77726a",!1),rail:ct(6109736,{rough:.8,metal:.3}),head:ct(12894908,{rough:.22,metal:.9}),steel:il("#7c8480"),galv:ct(13225160,{rough:.45,metal:.35}),wire:ct(2762274,{rough:.5,metal:.6}),copper:ct(5982776,{rough:.45,metal:.7}),insul:ct(7031354,{rough:.4}),conc:qe("#a8a49c"),concDark:qe("#85817a",!1),wall:Yt(256,256,(r,t,e)=>{r.fillStyle="#a29e95",r.fillRect(0,0,t,e);let n=te(23);for(let i=0;i<4e3;i++)r.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,r.fillRect(n()*t,n()*e,1.5,1.5);jt(r,t,e,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),r.fillStyle="rgba(50,48,44,.35)",r.fillRect(0,0,2,e),r.fillStyle="rgba(50,48,44,.2)",r.fillRect(0,e*.5,t,1.5)},{repeat:!0,rough:.9})});function yl(r,t,e,n,i,s,a){let l=()=>s;if(z(r,t.ballast,Ye(e,[[2,ee-s],[1.4,-.32],[-1.4,-.32],[-2,ee-s]],l,{s0:n,s1:i,step:3,tile:3})),a)for(let c of Fi(e,.62,n+.3,i))z(r,t.sleeper,Po(2,.16,.24,c.x,s-.25,c.z,Io(c.dx,c.dz)+Math.PI/2));for(let c of[.5335,-.5335])z(r,t.rail,Ye(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4})),z(r,t.head,Ye(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4}))}function fd(r,t,e,n,i,s,a,o,l){for(let c of Fi(n,a,i,s)){if(l(c.s))continue;let u=c.dz,d=-c.dx,f=e.map(_=>{let g=_.project(c.x,c.z);return g.dist<20?(_.at(g.s).x-c.x)*u+(_.at(g.s).z-c.z)*d:NaN}).filter(_=>_===_);if(!f.length)continue;let p=Math.min(...f)-2.6,h=Math.max(...f)+2.6,m=o-.4,y=7,x=(_,g)=>new N(c.x+u*_,m+g,c.z+d*_);for(let _ of[p,h]){z(r,t.galv,Po(.34,y,.24,c.x+u*_,m+y/2,c.z+d*_,Io(c.dx,c.dz)));for(let g=.6;g<y-.4;g+=.55)z(r,t.galv,Zt(x(_-.15,g),x(_+.15,g+.5),.018))}for(let _ of[y-.15,y-.85])z(r,t.galv,Zt(x(p,_),x(h,_),.05,5));for(let _=p;_<h-.6;_+=.7)z(r,t.galv,Zt(x(_,y-.85),x(_+.7,y-.15),.02));for(let _ of f)z(r,t.galv,Zt(x(_+.2,y-.85),x(_+.2,5.95),.03)),z(r,t.insul,Zt(x(_+.2,6.2),x(_+.2,5.85),.05,6)),z(r,t.galv,Zt(x(_+.2,5.85),x(_,5.25),.022))}dd(r,t,e,n,i,s,a,o)}function dd(r,t,e,n,i,s,a,o){for(let l of e){let c=l.project(n.at(i).x,n.at(i).z).s,u=l.project(n.at(s).x,n.at(s).z).s,d=2.5,f=null,p=null;for(let h=c;h<=u;h+=d){let m=l.at(h),y=(h-c)%a/a,x=4*y*(1-y)*.55,_=Math.sin((h-c)/a*Math.PI)*.2,g=l.dir(h),b=g.dz,M=-g.dx,S=new N(m.x+b*_*.3,o+6.35-x,m.z+M*_*.3),A=new N(m.x+b*_,o+5.1,m.z+M*_);f&&(z(r,t.wire,Zt(f,S,.014,3)),z(r,t.copper,Zt(p,A,.012,3))),Math.round(h/d)%2===0&&z(r,t.wire,Zt(S,A,.005,3)),f=S,p=A}}}var Oi=[-720,520];function vl(r){let t=new re,e=new Map,n=hd(),[i,s,a,o]=r.tracks,l=r.freight.length?r.freight:[o],c=g=>{let b=-1e9;for(let M of[o,...l]){let S=ue(M,g),A=M.at(S),E=bl(A.x,A.z);Math.abs(Lo(A.x,A.z)-g)<3&&(b=Math.max(b,E))}return b},u=Oi[0],d=Oi[1],f=ue(i,u),p=ue(i,d),h=g=>{let b=i.at(g),M=Lo(b.x,b.z),S=c(M),A=bl(b.x,b.z);return S-A+3};z(e,n.concDark,_l(i,-3.4,h,f,p,ee-.02,4,4));let m=$e+1.1,y=(g,b)=>{let M=[],S=[],A=[],E=Math.ceil((p-f)/4);for(let R=0;R<=E;R++){let D=f+(p-f)*R/E,C=i.at(D),v=i.dir(D,2),w=g(D),T=C.x+v.dz*w,P=C.z-v.dx*w;for(let[L,F]of[[Nn-.3,0],[m,1],[m,2],[m,3]]){let B=F>=2?-b*.25:0,K=v.dz*B,j=-v.dx*B;M.push(T+K,F===3?ee:L,P+j),S.push(D/3,(F===3?ee:L)/3)}}for(let R=0;R<E;R++)for(let D=0;D<3;D++){let C=R*4+D,v=C+1,w=C+4,T=w+1;b>0?A.push(C,w,v,v,w,T):A.push(C,v,w,v,T,w)}let I=new kt;I.setAttribute("position",new yt(M,3)),I.setAttribute("uv",new yt(S,2)),I.setIndex(A),I.computeVertexNormals(),z(e,n.wall,I)};y(()=>-3.4,-1),y(h,1);for(let g of[i,s,a,o]){let b=ue(g,u),M=ue(g,d);for(let[S,A,E]of[[b,ue(g,-420),!1],[ue(g,-420),ue(g,300),!0],[ue(g,300),M,!1]])yl(e,n,g,S,A,$e,E)}for(let g of r.freight){let b=Math.max(0,ue(g,u)),M=Math.min(g.len,ue(g,d));M>b&&yl(e,n,g,b,M,$e,!1)}let x=g=>{let b=o.at(g),M=Lo(b.x,b.z);return M>He[0]-6&&M<He[1]+6},_=[i,s,a,o,...r.freight];return fd(e,n,_,o,ue(o,u),ue(o,d),50,$e,x),jr(t,e),t}var Lo=(r,t)=>xe(r,t).u,bl=(r,t)=>xe(r,t).v;var pd=()=>({asphalt:(()=>{let r=Ml("#787772",11);return r.userData.weather=.08,r})(),worn:(()=>{let r=Ml("#83827d",12);return r.userData.weather=.05,r})(),coping:qe("#bdbab2",!1),white:ct(15658730,{rough:.7}),tactile:Yt(128,128,(r,t,e)=>{r.fillStyle="#d4ad2e",r.fillRect(0,0,t,e);for(let n=8;n<e;n+=16)for(let i=8;i<t;i+=16)r.fillStyle="rgba(255,238,160,.55)",r.beginPath(),r.arc(i,n,4.2,0,7),r.fill(),r.fillStyle="rgba(90,70,10,.3)",r.beginPath(),r.arc(i+1,n+1.6,3.4,0,3.2),r.fill();r.fillStyle="rgba(70,55,10,.35)",r.fillRect(0,0,t,1.5),r.fillRect(0,0,1.5,e),jt(r,t,e,{stains:.5,gum:.4,seed:8})},{repeat:!0,rough:.6}),edgeTile:Yt(128,128,(r,t,e)=>{r.fillStyle="#a9a8a2",r.fillRect(0,0,t,e),r.fillStyle="rgba(60,60,58,.25)",r.fillRect(0,0,t,1.5),r.fillRect(0,0,1.5,e),jt(r,t,e,{stains:.6,gum:.5,seed:9})},{repeat:!0,rough:.7}),queue:ct(2781904,{rough:.5}),platFace:qe("#a39f97",!1),under:ct(2828840,{rough:.95}),pipe:ct(6120036,{rough:.6,metal:.4}),trough:qe("#8f8c85",!1),column:Yt(64,256,(r,t,e)=>{r.fillStyle="#c4d1cd",r.fillRect(0,0,t,e),jt(r,t,e,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:Yt(128,128,(r,t,e)=>{r.fillStyle="#f2f0ea",r.fillRect(0,0,t,e),r.fillStyle="#d23a2c";for(let n=-4;n<8;n++)r.beginPath(),r.moveTo(n*32,0),r.lineTo(n*32+16,0),r.lineTo(n*32+16+e,e),r.lineTo(n*32+e,e),r.fill()},{repeat:!0,rough:.5}),orange:ct(14715428,{rough:.55}),steel:ct(5918790,{rough:.65,metal:.1}),girder:ct(8023387,{rough:.65,metal:.05}),steelL:ct(3814961,{rough:.7,metal:.1}),girderL:ct(4867133,{rough:.7,metal:.05}),deckUnderL:vo("#2a2622",10,{roof:!0}),ladderL:ct(7106156,{rough:.6,metal:.3}),steelLight:ct(11120298,{rough:.5,metal:.3}),deckUnder:vo("#3a322a",10,{roof:!0}),roofTop:ct(14277334,{rough:.5,metal:.3}),fascia:ct(15790316,{rough:.45,metal:.1}),skylight:(()=>{let r=ct(4241640,{rough:.3,emissive:6081268,glow:1.3});return r.side=Ie,r.userData.clean=!0,r.userData.giEmit=.1,r.userData.giAlbedo=.2,r})(),lamp:(()=>{let r=ct(16776694,{emissive:16775404,glow:1.5,rough:.4});return r.userData.clean=!0,r})(),blueLamp:(()=>{let r=ct(10474751,{emissive:4037887,glow:1.3,rough:.4});return r.userData.clean=!0,r})(),housing:ct(14211798,{rough:.5,metal:.2}),mirror:ct(14673642,{rough:.06,metal:1}),black:ct(1447704,{rough:.6}),bench:ct(2778040,{rough:.45}),benchFrame:ct(10396579,{rough:.4,metal:.6}),room:(()=>{let r=Yt(256,256,(t,e,n)=>{t.fillStyle="#f1f0eb",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=64)t.fillStyle="rgba(0,0,0,.08)",t.fillRect(i,0,2,n);jt(t,e,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return r.userData.weather=.06,r})(),pdWhite:(()=>{let r=ct(15922161,{rough:.4,metal:.02});return r.userData.clean=!0,r.userData.weather=.04,r})(),pdCap:(()=>{let r=ct(16185076,{rough:.35,metal:.05});return r.userData.clean=!0,r})(),pdGlass:(()=>{let r=ct(11058368,{opacity:.28,rough:.05,metal:.4});return r.side=Ie,r.userData.clean=!0,r})(),pdGrey:ct(12172476,{rough:.4,metal:.3}),pdBlue:ct(2381744,{rough:.4}),glass:(()=>{let r=ct(2831416,{rough:.08,metal:.6});return r.userData.clean=!0,r})(),alu:ct(13817300,{rough:.3,metal:.7}),concFloor:qe("#c7c3ba",!1),tile:Yt(256,256,(r,t,e)=>{r.fillStyle="#d8d4ca",r.fillRect(0,0,t,e);for(let n=0;n<=8;n++)r.fillStyle="rgba(80,76,70,.25)",r.fillRect(n*32,0,1.5,e),r.fillRect(0,n*32,t,1.5);jt(r,t,e,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:ct(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let r=ct(10467516,{opacity:.35,rough:.1,metal:.3});return r.side=Ie,r})(),stairStep:qe("#9e9a92",!1),nosing:ct(13938746,{rough:.6}),escal:ct(3816768,{rough:.4,metal:.6}),vend:Yt(256,512,(r,t,e)=>{r.fillStyle="#eceef0",r.fillRect(0,0,t,e),r.fillStyle="#1f6fb8",r.fillRect(0,0,t,40),r.fillStyle="#20262a",r.fillRect(18,56,t-36,250);let n=te(4);for(let i=0;i<4;i++)for(let s=0;s<7;s++)r.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],r.fillRect(28+s*29,70+i*60,18,40),r.fillStyle="#d23",r.fillRect(30+s*29,114+i*60,14,4);r.fillStyle="rgba(255,255,255,.14)",r.fillRect(18,56,(t-36)*.45,250),r.fillStyle="#c9ccd0",r.fillRect(18,320,t-36,90),r.fillStyle="#2b2f33",r.fillRect(40,430,t-80,50)},{rough:.4,glow:.25})});function Ml(r,t){return Yt(512,512,(e,n,i)=>{e.fillStyle=r,e.fillRect(0,0,n,i);let s=te(t);for(let a=0;a<26e3;a++){let o=s();e.fillStyle=o<.5?`rgba(0,0,0,${.03+s()*.06})`:`rgba(255,255,255,${.03+s()*.05})`,e.fillRect(s()*n,s()*i,1+s()*1.6,1+s()*1.6)}for(let a=0;a<40;a++){let o=s()*n,l=s()*i,c=30+s()*90,u=e.createRadialGradient(o,l,0,o,l,c),d=s()<.5;u.addColorStop(0,d?`rgba(40,40,42,${.04+s()*.05})`:`rgba(235,235,230,${.04+s()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(o-c,l-c,2*c,2*c)}jt(e,n,i,{stains:.5,cracks:.35,gum:.8,seed:t})},{repeat:!0,rough:.8})}function Bt(r,t,e,n,i,s=2,a=!0){let o=Math.max(1,Math.ceil((e-t)/n)),l=[],c=[],u=[];for(let m=0;m<=o;m++){let y=t+(e-t)*m/o,x=Ot(r.A,r.B,y),[_,g]=i(x,y);l.push(_.x,_.y,_.z,g.x,g.y,g.z);let b=Math.hypot(g.x-_.x,g.z-_.z)+Math.abs(g.y-_.y);c.push(y/s,0,y/s,b/s)}for(let m=0;m<o;m++){let y=m*2,x=y+1,_=y+2,g=y+3;u.push(y,_,x,x,_,g)}let d=new kt;if(d.setAttribute("position",new yt(l,3)),d.setAttribute("uv",new yt(c,2)),d.setIndex(u),d.computeVertexNormals(),Math.abs(l[4]-l[1])<.001){if(d.attributes.normal.getY(0)<0!=(a==="down")){for(let m=0;m<u.length;m+=3){let y=u[m+1];u[m+1]=u[m+2],u[m+2]=y}d.setIndex(u),d.computeVertexNormals()}return d}if(!a)return d;let p=d.clone(),h=[...u];for(let m=0;m<h.length;m+=3){let y=h[m+1];h[m+1]=h[m+2],h[m+2]=y}return p.setIndex(h),p.computeVertexNormals(),Xe([d.toNonIndexed(),p.toNonIndexed()],!1)}var Rt=r=>r.half-dl;function md(r,t){let e=t>0,[n,i]=r.prev,[s,a]=r.next;return Yt(1024,320,(o,l,c)=>{o.fillStyle="#fbfbf8",o.fillRect(0,0,l,c),o.fillStyle="#fff",o.strokeStyle=r.color,o.lineWidth=9,o.beginPath(),o.roundRect(40,30,96,96,14),o.fill(),o.stroke(),o.fillStyle="#222",o.font=`700 30px ${Nt}`,o.textAlign="center",o.fillText(r.code,88,72),o.font=`700 40px ${Nt}`,o.fillText(r.num,88,113),o.fillStyle="#1b1b1b",o.font=`700 118px ${Nt}`,o.fillText("\u3057\u3093\u3053\u3044\u308F",l/2+30,128),o.font=`500 40px ${Nt}`,o.fillText("\u65B0\u5C0F\u5CA9",l/2+30,180),o.font=`500 30px ${Nt}`,o.fillText("Shin-Koiwa",l/2+30,214),o.fillStyle="#1f8a4c",o.fillRect(0,232,l,c-232),o.fillStyle="#fff",o.font=`600 34px ${Nt}`;let u=e?[n,i]:[s,a],d=e?[s,a]:[n,i];o.textAlign="left",o.fillText("\u25C0 "+u[0],34,276),o.font=`400 22px ${Nt}`,o.fillText(u[1],66,304),o.font=`600 34px ${Nt}`,o.textAlign="right",o.fillText(d[0]+" \u25B6",l-34,276),o.font=`400 22px ${Nt}`,o.fillText(d[1],l-66,304),jt(o,l,c,{stains:.15,seed:12})},{rough:.45})}function gd(r,t,e){let n=r.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)",i=r.name==="rapid"?"S\u014Dbu Line (Rapid)":"S\u014Dbu Line (Local)";return Yt(1024,352,(s,a,o)=>{s.fillStyle="#34383c",s.fillRect(0,0,a,o);for(let u of[8,a-120])s.fillStyle="#f6f6f3",s.fillRect(u,10,112,128),s.fillStyle="#1e1e1e",s.font=`700 104px ${Nt}`,s.textAlign="center",s.fillText(String(t),u+56,114);s.fillStyle=r.color,s.fillRect(132,16,14,116),s.fillStyle="#f4f4f0",s.textAlign="left",s.font=`700 46px ${Nt}`,s.fillText(n,160,62),s.font=`400 24px ${Nt}`,s.fillText(i,162,96),s.font=`600 34px ${Nt}`,s.textAlign="right",s.fillText(e,a-140,62),s.font=`400 20px ${Nt}`,s.fillStyle="#d8d8d4",s.fillText("for "+(r.name==="rapid"?t===3?"Kinshich\u014D, T\u014Dky\u014D":"Funabashi, Chiba":t===1?"Akihabara, Shinjuku":"Funabashi, Chiba"),a-140,96),s.fillStyle="#08090a",s.fillRect(10,150,a-20,192);let l=r.name==="rapid"?[["\u5FEB\u901F","15\u4E21","16:12"],["\u5FEB\u901F","11\u4E21","16:24"]]:[["\u5404\u505C","10\u4E21","16:09"],["\u5404\u505C","10\u4E21","16:13"]],c=(e.split("\u30FB")[t%2?1:0]??e).replace("\u65B9\u9762","");l.forEach((u,d)=>{let f=210+d*86;s.font=`700 52px ${Nt}`,s.textAlign="left",s.fillStyle="#ff8a28",s.fillText(u[0],30,f),s.fillText(u[1],170,f),s.fillStyle="#ffb33a",s.fillText(u[2],330,f),s.fillStyle="#ff6a3a",s.fillText(c,520,f)}),s.fillStyle="rgba(0,0,0,.4)";for(let u=150;u<342;u+=4)s.fillRect(10,u,a-20,1.3);for(let u=10;u<a-10;u+=4)s.fillStyle="rgba(0,0,0,.25)",s.fillRect(u,150,1.2,192)},{rough:.5,glow:.7})}function xd(r){return Yt(512,160,(t,e,n)=>{t.fillStyle="#f3c623",t.fillRect(0,0,e,n),t.fillStyle="#1b1b1b",t.font=`700 64px ${Nt}`,t.textAlign="left",t.fillText("\u2193",22,98),t.font=`700 54px ${Nt}`,t.fillText("\u51FA\u53E3",96,82),t.font=`500 22px ${Nt}`,t.fillText("Exit",100,116),t.fillRect(232,22,3,n-44),t.font=`700 34px ${Nt}`,t.fillText(r.name==="rapid"?"\u5404\u99C5\u505C\u8ECA":"\u5FEB\u901F",254,66),t.font=`600 26px ${Nt}`,t.fillText(r.name==="rapid"?"1\u30FB2\u756A\u7DDA \u306E\u308A\u304B\u3048":"3\u30FB4\u756A\u7DDA \u306E\u308A\u304B\u3048",254,104),t.font=`400 18px ${Nt}`,t.fillText("Transfer",256,136)},{rough:.45,glow:.15})}function _d(r,t){return Yt(128,160,(e,n,i)=>{e.fillStyle="#f6f6f2",e.fillRect(0,0,n,i),e.fillStyle=r.color,e.fillRect(0,i-26,n,26),e.fillStyle="#1b1b1b",e.font=`700 104px ${Nt}`,e.textAlign="center",e.fillText(String(t),n/2,106),e.fillStyle="#fff",e.font=`700 18px ${Nt}`,e.fillText("\u756A\u7DDA",n/2,i-7)},{rough:.45,glow:.1})}var yd=()=>Yt(128,192,(r,t,e)=>{r.fillStyle="#f6f6f2",r.fillRect(0,0,t,e),r.fillStyle="#d32a24",r.fillRect(0,0,t,56),r.fillStyle="#fff",r.font=`700 26px ${Nt}`,r.textAlign="center",r.fillText("\u975E\u5E38\u505C\u6B62",t/2,38),r.fillStyle="#222",r.font=`600 22px ${Nt}`,r.fillText("\u30DC\u30BF\u30F3",t/2,90),r.fillText("\u25BC",t/2,128),r.fillStyle="#e8c42a",r.beginPath(),r.arc(t/2,166,16,0,7),r.fill()},{rough:.5}),bd=r=>Yt(256,192,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#e3e5e4"),i.addColorStop(1,"#c9cccc"),t.fillStyle=i,t.fillRect(0,0,e,n),t.fillStyle="#2457b0",t.fillRect(0,16,e*.82,14),t.fillStyle="#8fb0e0",t.fillRect(e*.82,16,e*.18,14),t.strokeStyle="rgba(60,64,66,.35)",t.lineWidth=1.5,t.strokeRect(e*.12,46,e*.5,78),t.strokeRect(2,2,e-4,n-4),t.fillStyle="rgba(60,64,66,.3)",t.fillRect(0,n*.62,e,1.2),t.fillStyle="#fafaf8",t.fillRect(e*.7,44,58,30),t.fillStyle="#1e1e1e",t.font=`700 20px ${Nt}`,t.textAlign="center",t.fillText(String(r),e*.7+16,66),t.font=`600 11px ${Nt}`,t.fillText("\u53F7\u8ECA",e*.7+42,64);for(let s=0;s<3;s++)t.fillStyle="#f4f4f2",t.fillRect(e*.7+s*20,80,17,22),t.fillStyle=s===1?"#d23a2c":"#c0563a",t.beginPath(),t.arc(e*.7+s*20+8.5,90,5.5,0,7),t.fill();jt(t,e,n,{stains:.25,streaks:.25,seed:20+r})},{rough:.35,metal:.08}),vd=()=>ct(13028042,{rough:.35,metal:.3});function Md(r,t,e,n){r.name==="local"&&(t={...t,steel:t.steelL,girder:t.girderL,deckUnder:t.deckUnderL,steelLight:t.ladderL});let{u0:i,u1:s}=r,[a,o]=Ro,l=2.35,c=Ft,u=(v,w,T,P,L)=>{for(let B=0;B<8;B++)z(e,t.asphalt,Bt(r,v,w,T,K=>{let j=P(K),_t=L(K);return[it(K,0,j+(_t-j)*B/8,c),it(K,0,j+(_t-j)*(B+1)/8,c)]},3))};u(i,a,2,v=>-Rt(v)+.25,v=>Rt(v)-.25),u(o,s,2,v=>-Rt(v)+.25,v=>Rt(v)-.25),u(a,o,1,v=>-Rt(v)+.25,()=>-l),u(a,o,1,()=>l,v=>Rt(v)-.25);for(let[v,w]of[[i+2,a-.3],[o+.3,s-2]])for(let T=0;T<4;T++)z(e,t.worn,Bt(r,v,w,2,P=>{let L=Math.max(.3,Math.min(1.7,Rt(P)-2.6));return[it(P,0,-L+L*T/2,c+.002),it(P,0,-L+L*(T+1)/2,c+.002)]},3));for(let v of[-1,1]){z(e,t.coping,Bt(r,i,s,2,w=>[it(w,0,v*Rt(w),c),it(w,0,v*(Rt(w)-.25),c)],1)),z(e,t.white,Bt(r,i,s,2,w=>[it(w,0,v*(Rt(w)-.05),c+.003),it(w,0,v*(Rt(w)-.15),c+.003)],1)),z(e,t.edgeTile,Bt(r,i,s,2,w=>[it(w,0,v*(Rt(w)-.25),c+.003),it(w,0,v*(Rt(w)-.8),c+.003)],.6)),z(e,t.tactile,Bt(r,i,s,2,w=>[it(w,0,v*(Rt(w)-.8),c+.004),it(w,0,v*(Rt(w)-1.2),c+.004)],.4));{let w=r.cars,T=(r.berth[0]+r.berth[1])/2;for(let P=0;P<w;P++)for(let L of[-7,-2.35,2.35,7]){let F=T+(P-(w-1)/2)*20.5+L;for(let B of[-1,1]){let K=Ot(r.A,r.B,F+B),j=v*(Rt(K)-1.35),_t=v*(Rt(K)-2.2),q=new Jt(.07,Math.abs(_t-j));q.rotateX(-Math.PI/2),q.rotateY(B*.35),z(e,t.queue,he(q,K,0,(j+_t)/2,c+.005))}}}z(e,t.platFace,Bt(r,i,s,2,w=>[it(w,0,v*Rt(w),c),it(w,0,v*Rt(w),c-.3)],1,!0)),z(e,t.under,Bt(r,i,s,2,w=>[it(w,0,v*Rt(w),c-.3),it(w,0,v*(Rt(w)-.6),c-.3)],1)),z(e,t.under,Bt(r,i,s,2,w=>[it(w,0,v*(Rt(w)-.6),c-.3),it(w,0,v*(Rt(w)-.6),ee)],1,!0));for(let[w,T,P]of[[.25,-.5,.05],[.38,-.62,.04],[.3,-.78,.06]])z(e,t.pipe,Bt(r,i+.5,s-.5,2,L=>[it(L,0,v*(Rt(L)-w),c+T+P),it(L,0,v*(Rt(L)-w),c+T-P)],1,!0));for(let w=i+1.8;w<s-1;w+=1.8){let T=Ot(r.A,r.B,w);z(e,t.steel,xt(T,.5,.04,.05,0,v*(Rt(T)-.35),c-.45)),Math.round((w-i-1.8)/1.8)%2===0&&z(e,t.platFace,xt(T,.26,c-.3-ee,.26,0,v*(Rt(T)-.42),(c-.3+ee)/2))}z(e,t.trough,Bt(r,i+.5,s-.5,2,w=>[it(w,0,v*(Rt(w)+.05),ee+.25),it(w,0,v*(Rt(w)+.4),ee+.25)],1)),z(e,t.trough,Bt(r,i+.5,s-.5,2,w=>[it(w,0,v*(Rt(w)+.4),ee+.25),it(w,0,v*(Rt(w)+.4),ee)],1,!0))}for(let[v,w]of[[i,-1],[s,1]]){let T=Ot(r.A,r.B,v),P=Rt(T)*2;z(e,t.platFace,xt(T,P,c-ee,.3,w*.15,0,(c+ee)/2));for(let L=-Rt(T)+.2;L<=Rt(T)-.2;L+=1.2)z(e,t.steelLight,xt(T,.05,1.1,.05,w*-.2,L,c+.55));for(let L of[.5,1.05])z(e,t.steelLight,xt(T,P-.4,.04,.04,w*-.2,0,c+L))}let d=(r.berth[0]+r.berth[1])/2,f=i+(r.name==="rapid"?10:6),p=s-4,h=v=>Math.max(1.1,Math.min(2.4,Rt(v)-.95),Rt(v)-1.95),m=3.45,y=r.name==="local"?.9:0,x=(v,w)=>{let T=Rt(v)+.45;return c+m+.62+y+.3*Math.min(1,Math.abs(w)/T)},_=1.35,g=.4;for(let v of[-1,1]){let w=(L,F,B=0)=>it(L,0,v*F,x(L,F)+B);z(e,t.deckUnder,Bt(r,f,p,3,L=>[w(L,_),w(L,Rt(L)+.45)],2)),z(e,t.roofTop,Bt(r,f,p,3,L=>[w(L,Rt(L)+.45,.12),w(L,_,.12)],3)),z(e,t.fascia,Bt(r,f,p,3,L=>[w(L,Rt(L)+.45,.18),w(L,Rt(L)+.45,-.3)],2,!0)),z(e,t.skylight,Bt(r,f,p,3,L=>[w(L,_,0),w(L,_,g)],2,!0));for(let L of[F=>Rt(F)-.62,F=>h(F)-.75]){z(e,t.housing,Bt(r,f+1,p-1,3,F=>[it(F,0,v*(L(F)+.1),c+m-.1),it(F,0,v*(L(F)-.1),c+m-.1)],1)),z(e,t.housing,Bt(r,f+1,p-1,3,F=>[it(F,0,v*(L(F)+.1),c+m-.1),it(F,0,v*(L(F)+.1),c+m-.02)],1,!0)),z(e,t.lamp,Bt(r,f+1,p-1,3,F=>[it(F,0,v*(L(F)+.06),c+m-.11),it(F,0,v*(L(F)-.06),c+m-.11)],1,"down"));for(let F=f+2;F<p-1;F+=3){let B=Ot(r.A,r.B,F);z(e,t.steel,Zt(it(B,0,v*L(B),c+m-.1),it(B,0,v*L(B),x(B,L(B))),.012,4))}}z(e,t.blueLamp,Bt(r,f+3,p-3,3,L=>[it(L,0,v*(_+.2),x(L,_+.2)-.4),it(L,0,v*(_+.32),x(L,_+.32)-.4)],1,"down"));let T=L=>h(L)+.45;for(let L of[-.22,.22])z(e,t.steelLight,Bt(r,f+1,p-1,3,F=>[it(F,0,v*(T(F)+L),c+m+.02),it(F,0,v*(T(F)+L),c+m+.12)],1,!0));for(let L=f+1.2;L<p-1;L+=.5){let F=Ot(r.A,r.B,L);z(e,t.steelLight,xt(F,.44,.02,.04,0,v*T(F),c+m+.03))}let P=L=>_+1.05;for(let L of[-.25,.25])z(e,t.steelLight,Bt(r,f+1,p-1,3,F=>[it(F,0,v*(P(F)+L),x(F,P(F))-.62),it(F,0,v*(P(F)+L),x(F,P(F))-.52)],1,!0));for(let L=f+1.2;L<p-1;L+=.45){let F=Ot(r.A,r.B,L);z(e,t.steelLight,xt(F,.5,.025,.04,0,v*P(F),x(F,P(F))-.6))}for(let L of[.12,.3,.48,.66,.84,.97]){let F=B=>_+(Rt(B)+.45-_)*L;z(e,t.steel,Bt(r,f,p,3,B=>[it(B,0,v*F(B),x(B,F(B))-.01),it(B,0,v*F(B),x(B,F(B))-.17)],2,!0)),z(e,t.steel,Bt(r,f,p,3,B=>[it(B,0,v*(F(B)-.05),x(B,F(B))-.17),it(B,0,v*(F(B)+.05),x(B,F(B))-.17)],2,"down"))}}z(e,t.skylight,Bt(r,f,p,3,v=>[it(v,0,-_,x(v,_)+g),it(v,0,_,x(v,_)+g)],2)),z(e,t.skylight,Bt(r,f,p,3,v=>[it(v,0,-_,x(v,_)+g-.01),it(v,0,_,x(v,_)+g-.01)],2,"down"));for(let v=f+.75;v<p;v+=1.5){let w=Ot(r.A,r.B,v);z(e,t.steel,Zt(it(w,0,-_,x(w,_)+g-.04),it(w,0,_,x(w,_)+g-.04),.025,4))}for(let v of[-.7,.7])z(e,t.steel,Bt(r,f,p,3,w=>[it(w,0,v-.03,x(w,_)+g-.03),it(w,0,v+.03,x(w,_)+g-.03)],2,"down"));{let v=(T,P,L,F,B,K,j,_t)=>{B<L&&([L,F,B,K]=[B,K,L,F]);let q=Math.hypot(B-L,K-F),lt=new ne(q,j,_t);lt.translate(0,-j/2,0),lt.rotateZ(Math.atan2(K-F,B-L)),z(e,T,he(lt,P,0,(L+B)/2,(F+K)/2))},w=d;for(let T=w+Math.ceil((f+1-w)/3)*3;T<p-.5;T+=3){let P=Ot(r.A,r.B,T),L=Rt(P)+.45,B=Math.abs(((T-w)%12+12)%12)<.5?.62:.46;for(let K of[-1,1]){let j=x(P,0)-.01,_t=x(P,L)-.01;if(v(t.girder,P,0,j,K*L,_t,B,.025),v(t.girder,P,0,j-B+.02,K*L,_t-B+.02,.03,.28),v(t.girder,P,0,j,K*L,_t,.03,.28),z(e,t.steel,Zt(it(P,0,K*_,x(P,_)-.02),it(P,0,K*_,x(P,_)+g),.04,4)),T+3<p){let q=Ot(r.A,r.B,T+3);z(e,t.steel,Zt(it(P,0,K*(_+.2),x(P,_+.2)-.2),it(q,0,K*(L-.4),x(q,L-.4)-.2),.03,4)),z(e,t.steel,Zt(it(q,0,K*(_+.2),x(q,_+.2)-.2),it(P,0,K*(L-.4),x(P,L-.4)-.2),.03,4))}}z(e,t.steel,Zt(it(P,0,-_,x(P,_)+g),it(P,0,_,x(P,_)+g),.04,4))}}let b=12,M=Math.ceil((f+2-d)/b),S=Math.floor((p-2-d)/b),A=yd(),E=0;for(let v=M;v<=S;v++){let w=d+v*b;if(w>a-1&&w<o+1)continue;let T=Ot(r.A,r.B,w),P=h(T),L=Rt(T)+.45;for(let F of[-1,1]){let B=F*P;if(z(e,t.column,xt(T,.3,m,.3,0,B,c+m/2)),z(e,t.stripes,xt(T,.32,.62,.32,0,B,c+2.55)),z(e,t.orange,xt(T,.32,.38,.32,0,B,c+.55)),z(e,t.steelLight,xt(T,.5,.12,.5,0,B,c+.06)),wn(...Fn(T,0,B,.3,.3),c-.5,c+3),E%2===0&&z(e,A,he(new Jt(.26,.39),T,.16,B,c+1.85,0)),E%3===1){let K=new ae(.28,.28,.05,20);K.rotateX(Math.PI/2),z(e,t.mirror,he(K,T,-.2,B+F*.05,c+2.95)),z(e,t.steelLight,xt(T,.04,.04,.25,-.08,B,c+2.95))}E++}for(let F of[-1,1])z(e,t.steel,Zt(it(T,0,F*P,c+m-.5),it(T,0,F*(P-1.1),x(T,P-1.1)-.55),.05,4)),z(e,t.steel,Zt(it(T,0,F*P,c+m-.5),it(T,0,F*(P+1.1),x(T,P+1.1)-.55),.05,4));z(e,t.steel,Zt(it(T,0,-P,c+m),it(T,0,P,c+m),.08,4))}for(let v of[-1,1])z(e,t.girder,Bt(r,f,p,3,w=>[it(w,0,v*h(w),x(w,h(w))),it(w,0,v*h(w),c+m-.12)],2,!0)),z(e,t.girder,Bt(r,f,p,3,w=>[it(w,0,v*(h(w)-.12),c+m-.12),it(w,0,v*(h(w)+.12),c+m-.12)],2,"down"));for(let v of[-1,1])z(e,t.steel,Bt(r,f,p,3,w=>[it(w,0,v*.12,x(w,0)+g-.05),it(w,0,v*.12,x(w,0)-.35)],2,!0));z(e,t.steel,Bt(r,f,p,3,v=>[it(v,0,-.12,x(v,0)-.35),it(v,0,.12,x(v,0)-.35)],2,"down")),wd(r,t,e),Ad(r,t,e);let I=te(r.name.length*7);for(let v of[d-58,d+30,d+54,...r.name==="rapid"?[d-112,d-136]:[]]){if(v<f+4||v>p-4||v>a-6&&v<o+6)continue;let w=Ot(r.A,r.B,v);for(let T of[-1,1]){for(let P=0;P<4;P++){let L=-1.35+P*.9;z(e,t.bench,xt(w,.42,.05,.46,L,T*.42,c+.43)),z(e,t.bench,xt(w,.06,.42,.46,L,T*.18,c+.66))}z(e,t.benchFrame,xt(w,.05,.42,3.6,0,T*.42,c+.21)),wn(...Fn(w,0,T*.42,.9,3.6),c-.5,c+1)}}{let v=r.name==="rapid"?d-64:d+18,w=Ot(r.A,r.B,v);z(e,t.room,xt(w,2.4,3.4,5.2,0,0,c+1.7)),z(e,t.black,xt(w,.9,2,.03,-0,0,c+1).translate(0,0,0)),z(e,t.steelLight,xt(w,2.6,.12,5.4,0,0,c+3.46)),wn(...Fn(w,0,0,2.5,5.3),c-.5,c+3);let T=r.name==="rapid"?-1:1,P=he(new ne(.95,1.83,.75),w,T*4.2,-.6,c+.92,Math.PI/2);z(e,t.vend,P),z(e,t.vend,he(new ne(.95,1.83,.75),w,T*5.2,-.6,c+.92,Math.PI/2)),wn(...Fn(w,T*4.7,-.6,.8,2),c-.5,c+2)}if(r.name==="local")for(let[v,w]of[[-150,8.4],[-126,10.8],[-104,7.2]]){let T=Ot(r.A,r.B,v+w/2),P=Math.min(2.6,2*(Rt(T)-1.45)),L=2.55;if(!(P<1.2)){z(e,t.pdGlass,xt(T,P-.06,L-1.05,w-.06,0,0,c+.95+(L-1.05)/2)),z(e,t.pdGrey,xt(T,P-.08,.9,w-.08,0,0,c+.5));for(let F=-w/2;F<=w/2+.01;F+=w/Math.round(w/1.2))for(let B of[-1,1])z(e,t.alu,xt(T,.07,L,.07,F,B*P/2,c+L/2));for(let F of[-w/2,w/2])z(e,t.alu,xt(T,P,L,.07,F,0,c+L/2));for(let F of[-1,1])for(let B of[.05,.95,L-.05])z(e,t.alu,xt(T,.08,.08,w,0,F*P/2,c+B));z(e,t.white,xt(T,P+.2,.14,w+.2,0,0,c+L+.07)),z(e,t.bench,xt(T,.42,.05,w-1.2,0,0,c+.43)),wn(...Fn(T,0,0,P+.1,w+.1),c-.5,c+3);for(let F of[0,1]){let B=Ot(r.A,r.B,v-.7),K=(F?.5:-.5)*Math.min(1,P/2);z(e,t.vend,he(new ne(.95,1.83,.75),B,-.1,K,c+.92,-Math.PI/2))}wn(...Fn(Ot(r.A,r.B,v-.7),0,0,P,1),c-.5,c+2)}}{let v=o+7,w=Ot(r.A,r.B,v);z(e,t.alu,xt(w,2.2,3.6,2.4,0,0,c+1.8)),z(e,t.glass,xt(w,1.9,2.6,2.42,0,0,c+1.6)),z(e,t.steelLight,xt(w,2.4,.25,2.6,0,0,c+3.7)),wn(...Fn(w,0,0,2.3,2.5),c-.5,c+3)}let R=[o+16,a-22,r.name==="rapid"?d-48:d-56,...r.name==="rapid"?[d-118]:[]].filter(v=>v>f+3&&v<p-3),D=xd(r);for(let v of R){let w=Ot(r.A,r.B,v);z(e,t.black,xt(w,1.42,.44,.08,0,0,c+2.62));for(let T of[1,-1])z(e,D,he(new Jt(1.36,.42),w,T*.045,0,c+2.62,T>0?0:Math.PI));for(let T of[-.55,.55])z(e,t.steelLight,Zt(it(w,0,T,c+2.84),it(w,0,T,x(w,T)-.02),.015,4))}for(let[v,w,T]of[[-1,r.tracks[0],r.dest[0]],[1,r.tracks[1],r.dest[1]]]){let P=gd(r,w,T);for(let B of R){let K=Ot(r.A,r.B,B),j=v*h(K),_t=c+2.7;z(e,t.black,xt(K,3.55,1.26,.2,0,j,_t)),z(e,P,he(new Jt(3.44,1.18),K,.105,j,_t,0)),z(e,P,he(new Jt(3.44,1.18),K,-.105,j,_t,Math.PI));for(let q of[-1.4,1.4])z(e,t.steelLight,Zt(it(K,0,j+q,_t+.63),it(K,0,j+q,c+m-.12),.025,4))}let L=_d(r,w);for(let B=d-100;B<p-4;B+=24){if(B<f+4||B>a-3&&B<o+3)continue;let K=Ot(r.A,r.B,B),j=v*(Rt(K)-.95);z(e,t.black,xt(K,.5,.62,.05,0,j,c+2.72));for(let _t of[1,-1])z(e,L,he(new Jt(.46,.58),K,_t*.03,j,c+2.72,_t>0?0:Math.PI));z(e,t.steelLight,Zt(it(K,0,j,c+3.03),it(K,0,j,x(K,Math.abs(j))-.02),.015,4))}let F=md(r,v<0?1:-1);for(let B of[d-48,d+42,...r.name==="rapid"?[d-110]:[]]){let K=Ot(r.A,r.B,B),j=v*(Rt(K)-1.75);z(e,t.black,xt(K,.08,.72,2,0,j,c+2.6)),z(e,F,he(new Jt(1.94,.62),K,0,j+v*.045,c+2.6,v<0?Math.PI/2:-Math.PI/2));for(let _t of[-.8,.8])z(e,t.steelLight,Zt(it(K,_t,j,c+2.95),it(K,_t,j,c+m),.02,4))}}let C=r.doors==="panel"?.75:.7;for(let v=i+.3;v<s-.3;v+=4){let w=v,T=Math.min(s-.3,v+4),P=Ot(r.A,r.B,(w+T)/2),L=Rt(P)-C,F=xe(P.x,P.z),B=K=>F.v+K*(P.nx*Sd()+P.nz*Td());if(T>a&&w<o){ln(B(-L),w,B(-l-.15),T,c),ln(B(l+.15),w,B(L),T,c),T>o&&ln(B(-l-.15),Math.max(w,o-.85),B(l+.15),T,c),w<a&&ln(B(-l-.15),w,B(l+.15),a,c);continue}ln(B(-L),w,B(L),T,c)}}var Sd=()=>Ve.x,Td=()=>Ve.z;function Fn(r,t,e,n,i){let s=it(r,t,e,0),a=xe(s.x,s.z);return[a.v-n/2,a.u-i/2,a.v+n/2,a.u+i/2]}function wd(r,t,e){let n=(r.berth[0]+r.berth[1])/2,i=r.cars,s=[-7,-2.35,2.35,7],a=2.8,o=[];for(let f=0;f<i;f++)for(let p of s)o.push(n+(f-(i-1)/2)*20.5+p);let l=new Map,c=f=>{let p=Math.max(1,Math.min(i,Math.round((f-n)/20.5+(i-1)/2)+1)),h=l.get(p);return h||(h=bd(p),l.set(p,h)),h},u=vd(),d=(f,p,h,m,y,x)=>{let _=Ot(r.A,r.B,(f+p)/2),g=p-f,b=y-m,M=Ft+(m+y)/2,S=g*.56,A=b*.5,E=Ft+m+b*.6;z(e,u,xt(_,x,b,(g-S)/2,-(g+S)/4,h,M)),z(e,u,xt(_,x,b,(g-S)/2,(g+S)/4,h,M)),z(e,u,xt(_,x,E-A/2-Ft-m,S,0,h,Ft+m+(E-A/2-Ft-m)/2)),z(e,u,xt(_,x,Ft+y-(E+A/2),S,0,h,(E+A/2+Ft+y)/2)),z(e,t.black,xt(_,x+.004,.025,S,0,h,E+A/2)),z(e,t.black,xt(_,x+.004,.025,S,0,h,E-A/2)),z(e,t.black,xt(_,x+.004,A,.025,-S/2,h,E)),z(e,t.black,xt(_,x+.004,A,.025,S/2,h,E)),z(e,t.pdGlass,xt(_,.012,A,S,0,h,E))};for(let f of[-1,1]){let p=m=>f*(Rt(m)-.42);for(let m of o){let y=Ot(r.A,r.B,m),x=p(y);if(r.doors==="panel"){for(let _ of[-.7,.7])d(m+_-.68,m+_+.68,x,.04,1.24,.04);z(e,t.black,xt(y,.05,1.2,.02,0,x,Ft+.64))}else for(let _ of[-.7,.7]){for(let g of[.2,.62,1.04,1.28])z(e,t.alu,xt(y,.04,.04,1.34,_,x,Ft+g));for(let g of[-.66,.66])z(e,t.alu,xt(y,.045,1.1,.045,_+g,x,Ft+.73))}}let h=[r.u0+1.5,...o.flatMap(m=>[m-a/2,m+a/2]),r.u1-1.5];for(let m=0;m+1<h.length;m+=2){let y=h[m],x=h[m+1];if(!(x-y<.3))if(r.doors==="panel"){let _=x-y>3.6?[[y,y+1.55],[x-1.55,x]]:[[y,x]];for(let[g,b]of _){let M=Ot(r.A,r.B,(g+b)/2),S=p(M),A=c((g+b)/2);z(e,t.pdWhite,xt(M,.34,1.3,b-g,0,S,Ft+.65));for(let E of[-1,1])z(e,A,he(new Jt(b-g,1.28),M,0,S+E*.172,Ft+.65,E>0?Math.PI/2:-Math.PI/2));z(e,t.pdCap,xt(M,.37,.04,b-g+.02,0,S,Ft+1.32));for(let E of[-(b-g)/2+.3,(b-g)/2-.3]){let I=S+f*.185;z(e,t.pdWhite,xt(M,.04,.42,.07,E,I,Ft+.86)),z(e,t.pdWhite,xt(M,.04,.07,.26,E+Math.sign(E)*-.1,I,Ft+1.04))}z(e,t.black,xt(M,.35,.05,b-g-.02,0,S,Ft+.025))}if(x-y>3.6)for(let g=y+1.55;g<x-1.55-.05;g+=2.2){let b=Math.min(x-1.55,g+2.2),M=Ot(r.A,r.B,(g+b)/2),S=p(M);d(g+.02,b-.02,S,.06,1.24,.07)}}else{let _=Ot(r.A,r.B,y),g=Ot(r.A,r.B,x);for(let[M,S]of[[_,0],[g,0]])z(e,t.alu,xt(M,.14,1.38,.14,S,p(M),Ft+.69));let b=Math.max(1,Math.round((x-y)/2));for(let M=0;M<b;M++){let S=y+(x-y)*M/b,A=y+(x-y)*(M+1)/b,E=Ot(r.A,r.B,(S+A)/2),I=p(E);for(let R of[.25,.7,1.15])z(e,t.alu,xt(E,.04,.04,A-S,0,I,Ft+R));z(e,t.pdGrey,xt(E,.1,.06,A-S,0,I,Ft+1.36)),M>0&&z(e,t.alu,xt(E,.06,1.34,.06,-(A-S)/2,I,Ft+.67))}}}}}function Ad(r,t,e){let[n,i]=Ro,s=2.35,a=Ot(r.A,r.B,(n+i)/2),o=i-n,l=Ft-Te,c=Math.round(l/.165),u=o-1.6,d=u/c;for(let g=0;g<c;g++){let b=o/2-.8-(g+.5)*d,M=Ft-(g+1)*(l/c);z(e,t.stairStep,xt(a,s+.8,l/c,d,b,(-s+.8)/2,M+l/c/2)),z(e,t.nosing,xt(a,s+.8,.012,.05,b+d/2-.03,(-s+.8)/2,M+l/c+.006))}{let g=o/2-.8,b=g-u,M=it(a,g,1.6,Ft),S=it(a,b,1.6,Te),A=new ne(1.25,.4,Math.hypot(u,l));A.rotateX(Math.atan2(l,u));let E=he(A,a,(g+b)/2,1.6,(Ft+Te)/2);z(e,t.escal,E);for(let I of[.95,2.25]){let R=new ne(.03,.9,Math.hypot(u,l));R.rotateX(Math.atan2(l,u)),z(e,t.glassRail,he(R,a,(g+b)/2,I,(Ft+Te)/2+.6))}}for(let g of[-1,1])z(e,t.platFace,xt(a,.2,Ft-Te+1.2,o,0,g*(s+.1),(Ft+Te)/2-.6)),z(e,t.glassRail,xt(a,.03,1,o,0,g*(s+.05),Ft+.55)),z(e,t.alu,xt(a,.06,.06,o,0,g*(s+.05),Ft+1.08));z(e,t.glassRail,xt(a,s*2,1,.03,-o/2,0,Ft+.55)),z(e,t.alu,xt(a,s*2,.06,.06,-o/2,0,Ft+1.08));let f=Ot(r.A,r.B,n-6);z(e,t.tile,xt(f,14,.1,26,0,0,Te-.05)),z(e,t.ceiling,xt(f,14,.1,26,0,0,ee-1.3));for(let g of[-1,1])z(e,t.ceiling,xt(f,.2,ee-1.3-Te,26,0,g*7,(ee-1.3+Te)/2));z(e,t.ceiling,xt(f,14,ee-1.3-Te,.2,-13,0,(ee-1.3+Te)/2));for(let g=-10;g<=10;g+=4)for(let b of[-4,0,4]){let M=new ae(.3,.3,.04,16);z(e,t.lamp,he(M,f,g,b,ee-1.37))}let p=xe(a.x,a.z),h=p.v+(-s+.1)*Sl(a),m=p.v+.7*Sl(a),y=p.u+(o/2-.8)*Tl(a),x=p.u+(o/2-.8-u)*Tl(a);sl(Math.min(h,m),Math.max(h,m),y,x,Ft,Te);let _=xe(f.x,f.z);ln(_.v-6.5,_.u-12.5,_.v+6.5,x+.5,Te)}var Sl=r=>r.nx*Ve.x+r.nz*Ve.z,Tl=r=>r.dx*wl().x+r.dz*wl().z,wl=()=>ce;function Al(r){let t=new re,e=new Map,n=pd(),[i,s,a,o]=r.tracks,l=[{name:"local",A:i,B:s,u0:fl,u1:hn[1],berth:[hn[0],hn[1]],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:a,B:o,u0:He[0],u1:He[1],berth:[He[0],He[1]],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let c of l)Md(c,n,e,t);return jr(t,e),t.traverse(c=>{c instanceof Xt&&(c.castShadow=!0,c.receiveShadow=!0)}),t}var Do=["flats","office","tile","panel","old","hotel","grid","band"],El={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Ed={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},Tt=512,ut=Tt/4;function Rl(r,t){let e=document.createElement("canvas");e.width=e.height=Tt;let n=document.createElement("canvas");n.width=n.height=Tt;let i=e.getContext("2d"),s=n.getContext("2d"),a=te(t);s.fillStyle="#fff",s.fillRect(0,0,Tt,Tt);let o=(h,m,y,x)=>{let _=a(),g=i.createLinearGradient(0,m,0,m+x);g.addColorStop(0,`rgb(${120+_*30|0},${130+_*30|0},${140+_*28|0})`),g.addColorStop(1,`rgb(${92+_*26|0},${100+_*26|0},${108+_*24|0})`),i.fillStyle=g,i.fillRect(h,m,y,x),a()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+a()*.3})`,i.fillRect(h,m,y,x*(.15+a()*.5))),s.fillStyle="#000",s.fillRect(h,m,y,x)},l=(h,m,y,x,_)=>{i.fillStyle=_,i.fillRect(h,m,y,x),s.fillStyle="#fff",s.fillRect(h,m,y,x)},c=(h,m)=>{for(let y=0;y<h;y++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*m})`,i.fillRect(a()*Tt,a()*Tt,2,2)},u=a()<.5?"#b4b8bb":"#8a8e90";if(r==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,Tt,Tt),c(1200,.03);let h=t%2===0;for(let m=0;m<4;m++){let y=m*ut;i.fillStyle="#7d8288",i.fillRect(0,y+8,Tt,ut-44);for(let x=0;x<4;x++){let _=x*ut;o(_+12,y+14,ut-24,ut-62),l(_+ut/2-2,y+14,4,ut-62,u),l(_+12,y+12,ut-24,3,u),l(_,y+8,7,ut-40,"#d9d6ce")}if(h){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,y+ut-38,Tt,32);for(let x=0;x<8;x++)i.fillStyle="#c8ccd0",i.fillRect(x*ut/2,y+ut-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,y+ut-40,Tt,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,y+ut-38,Tt,32),i.fillStyle="rgba(0,0,0,.06)";for(let x=0;x<4;x++)i.fillRect(x*ut,y+ut-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,y+ut-38,Tt,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,y+ut-5,Tt,5);for(let x=0;x<4;x++)a()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(x*ut+ut-48,y+ut-60,34,22),i.fillStyle="#9a9892",i.fillRect(x*ut+ut-44,y+ut-56,14,14))}}else if(r==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,Tt,Tt),c(1e3,.03);for(let h=0;h<4;h++){let m=h*ut,y=m+ut*.3,x=ut*.5;for(let _=0;_<16;_++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(_*ut/4,m,1.5,y-m-4),i.fillRect(_*ut/4,y+x+4,1.5,m+ut-y-x-4);l(0,y-4,Tt,x+8,u);for(let _=0;_<8;_++)o(_*ut/2+3,y+2,ut/2-6,x-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,y-4,Tt,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,y+x+4,Tt,3)}}else if(r==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,Tt,Tt);for(let h=0;h<Tt;h+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,h,Tt,1);for(let h=0;h<Tt;h+=4)for(let m=h/4%2*5;m<Tt;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,h,1,4);for(let h=0;h<3e3;h++){let m=a();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${a()*.06})`,i.fillRect(a()*Tt,(a()*Tt/4|0)*4,9,3)}for(let h=0;h<4;h++){let m=h*ut,y=m+ut*.26,x=ut*.5;for(let _=0;_<4;_++){let g=ut*.7,b=_*ut+(ut-g)/2;l(b-4,y-4,g+8,x+8,u),o(b,y,g/2-2,x*.78),o(b+g/2+2,y,g/2-2,x*.78),o(b,y+x*.82,g,x*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(b,y,g,5),i.fillStyle="#c8bca6",i.fillRect(b-8,y+x+4,g+16,6)}}}else if(r==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,Tt,Tt),c(1500,.035);for(let h=0;h<Tt;h+=ut/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(h,0,1.5,Tt);for(let h=0;h<Tt;h+=ut/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,h,Tt,1.5);for(let h=0;h<4;h++){let m=h*ut;for(let y=0;y<4;y++){let x=1+(a()<.6?1:0);for(let _=0;_<x;_++){let g=ut*(.14+a()*.06),b=y*ut+ut*(x===1?.43:.18+_*.46)+(a()-.5)*6,M=m+ut*.16,S=ut*.68;l(b-3,M-3,g+6,S+6,u),o(b,M,g,S),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(b,M,g,6)}}}}else if(r==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,Tt,Tt),c(2500,.05);for(let h=0;h<4;h++){let m=h*ut;for(let y=0;y<4;y++){if(a()<.08)continue;let x=ut*(.5+a()*.15),_=y*ut+(ut-x)/2,g=m+ut*.24,b=ut*.48;if(l(_-4,g-4,x+8,b+8,u),o(_,g,x/2-1.5,b),o(_+x/2+1.5,g,x/2-1.5,b),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(_,g,x,b*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(_-6,g+b+4,x+12,4),a()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(_+x+8,g+b*.55,30,20),i.fillStyle="#8a8985",i.fillRect(_+x+10,g+b*.55+4,12,12)),a()<.35){let M=i.createLinearGradient(0,g+b,0,g+b+44);M.addColorStop(0,"rgba(70,66,60,.16)"),M.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=M,i.fillRect(_+a()*x,g+b+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+ut-5,Tt,5)}}else if(r==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,Tt,Tt),c(900,.025);for(let h=0;h<4;h++){let m=h*ut;for(let y=0;y<4;y++){let x=ut*.42,_=y*ut+(ut-x)/2,g=m+ut*.3,b=ut*.42;l(_-3,g-3,x+6,b+6,"#c0c2c4"),o(_,g,x,b),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(_,g,x,5),i.fillRect(_,g,4,b)}}for(let h=0;h<=4;h+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(h*ut-3,0,6,Tt)}else if(r==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,Tt,Tt),c(1200,.04);for(let h=0;h<4;h++)for(let m=0;m<4;m++){let y=m*ut,x=h*ut;o(y+16,x+14,ut-32,ut-40),l(y+ut/2-2,x+14,4,ut-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(y+16,x+14,ut-32,6),i.fillRect(y+16,x+14,5,ut-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(y+12,x+ut-26,ut-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,Tt,Tt),c(800,.025);for(let h=0;h<4;h++){let m=h*ut,y=m+ut*.22,x=ut*.6;for(let _=0;_<12;_++)o(_*Tt/12+2,y,Tt/12-4,x);for(let _=0;_<=12;_++)l(_*Tt/12-2,y,4,x,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,y,Tt,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+ut-14,Tt,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+ut-4,Tt,4)}}jt(i,Tt,Tt,{streaks:r==="old"?.25:r==="tile"?.12:.05,stains:r==="old"?.15:.03,cracks:0,seed:t+3});let d=i.getImageData(0,0,Tt,Tt),f=s.getImageData(0,0,Tt,Tt).data;for(let h=0;h<Tt*Tt;h++)d.data[h*4+3]=128+(f[h*4]>>1);i.putImageData(d,0,0);let p=new Me(e);return p.colorSpace=Wt,p.wrapS=p.wrapT=_e,p.anisotropy=8,p.name="win:"+r+t,p.premultiplyAlpha=!1,p}function Cl(r){let t=Ed[r];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}var An=(r,t)=>{let e=r*ce.x+t*ce.z;return[e*ce.x-r,e*ce.z-t]};function Pl(r){let t=0;for(let e=0;e<r.length-1;e++)t+=r[e][0]*r[e+1][1]-r[e+1][0]*r[e][1];return t/2}var rt=(r,t,e=0)=>Math.abs(Math.sin(r*12.9898+t*78.233+e*37.719)*43758.5453)%1;function No(r,t,e,n,i){let s=r.slice(0,-1),a=[],o=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<s.length;l++){let c=s[l],u=s[(l+1)%s.length],d=o(c),f=o(u);if(d>=0&&a.push(c),d>=0!=f>=0){let p=d/(d-f);a.push([c[0]+(u[0]-c[0])*p,c[1]+(u[1]-c[1])*p])}}return a.length<3?null:(a.push(a[0]),a)}function Rd(r,t){let e=r.g,n=1e9,i=-1e9;for(let u of e){let d=u[0]*t.tx+u[1]*t.tz;n=Math.min(n,d),i=Math.max(i,d)}if(i-n<8.5)return[r];let s=(()=>{let u=7,d=r.key??String(r.id);for(let f=0;f<d.length;f++)u=u*31+d.charCodeAt(f)|0;return u})(),a=[n],o=n,l=0;for(;;){let u=4.5+3*rt(s*.013,l++,140);if(o+u>i-4)break;o+=u,a.push(o)}a.push(i);let c=[];for(let u=0;u<a.length-1;u++){let d=e;if(d=No(d,t.tx*a[u],t.tz*a[u],t.tx,t.tz),!d||(d=No(d,t.tx*a[u+1],t.tz*a[u+1],-t.tx,-t.tz),!d))continue;let f=rt(s*.017,u,141),p=3.05,h=r.h??10,m=Math.max(6.6,Math.min(h+3.2,h+(f<.3?-p:f<.75?0:f<.92?p:-2*p)));c.push({...r,key:(r.key??"o"+r.id)+"#"+u,g:d,h:m})}return c}var Cd=["\u30AB\u30E9\u30AA\u30B1","\u5C45\u9152\u5C4B","\u6B6F\u79D1","\u4E0D\u52D5\u7523","\u713C\u8089","\u5B66\u7FD2\u587E","\u6574\u9AA8\u9662","\u30E9\u30FC\u30E1\u30F3"];function Pd(){let r=document.createElement("canvas");r.width=512,r.height=512;let t=r.getContext("2d"),e=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let s=0;s<8;s++){let a=s*64;t.fillStyle=e[s],t.fillRect(a+3,2,58,508),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,506);let o=s===0||s===5||s===3?s===3?"#b8312a":"#c02a22":"#f8f6ee";t.fillStyle=o,t.textAlign="center",t.font=`700 46px ${Nt}`;let l=[...Cd[s]],c=Math.min(62,470/l.length);l.forEach((u,d)=>t.fillText(u,a+32,52+d*c))}let n=new Me(r);n.colorSpace=Wt;let i=new se({map:n,roughness:.6,side:Ie,emissive:new Et(16777215),emissiveMap:n,emissiveIntensity:.22});return i.userData.weather=.1,i}var Id=["\u30AB\u30E9\u30AA\u30B1 2F","\u5C45\u9152\u5C4B 3F","\u6B6F\u79D1\u30AF\u30EA\u30CB\u30C3\u30AF","\u82F1\u4F1A\u8A71","\u6574\u4F53\u30FB\u30DE\u30C3\u30B5\u30FC\u30B8","\u713C\u8089","\u4E0D\u52D5\u7523","\u30D1\u30FC\u30AD\u30F3\u30B0"];function Ld(){let r=document.createElement("canvas");r.width=512,r.height=512;let t=r.getContext("2d"),e=["#c02a22","#f4f2ea","#1f4f8a","#e8c330","#2f6a3c","#d8641f","#f4f2ea","#2a62b8"];for(let s=0;s<8;s++){let a=s*64;t.fillStyle=e[s],t.fillRect(2,a+3,508,58),t.strokeStyle="rgba(0,0,0,.35)",t.lineWidth=3,t.strokeRect(3,a+4,506,56),t.fillStyle=s===1||s===6||s===3?"#c02a22":"#f8f6ee",t.font=`700 44px ${Nt}`,t.textAlign="center",t.fillText(Id[s],256,a+48)}let n=new Me(r);n.colorSpace=Wt;let i=new se({map:n,roughness:.55,side:Ie,emissive:new Et(16777215),emissiveMap:n,emissiveIntensity:.22});return i.userData.weather=.08,i}function Dd(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=te(303),s=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],a=c=>(2-c)*128;{let c=a(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=s[Math.floor(i()*s.length)];n.fillStyle=f,n.fillRect(d+2,c+2,124,22),n.fillStyle=f==="#f2f0ea"||f==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let h=0;h<5+i()*4;h++)n.fillRect(d+10+h*12+i()*3,c+7,8,3),n.fillRect(d+12+h*12,c+9+i()*4,3,8);let p=n.createLinearGradient(0,c+30,0,c+128);p.addColorStop(0,"#8c867a"),p.addColorStop(1,"#5a564e"),n.fillStyle=p,n.fillRect(d+6,c+34,116,90);for(let h=0;h<14;h++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(d+10+i()*100,c+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),i()<.5){n.fillStyle=f;for(let h=0;h<8;h++)n.fillStyle=h%2?f:"#f2f0ea",n.fillRect(d+6+h*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=a(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,f=n.createLinearGradient(0,c+10,0,c+128);f.addColorStop(0,"#5a5e60"),f.addColorStop(.5,"#8a8274"),f.addColorStop(1,"#4a4844"),n.fillStyle=f,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(d+8+i()*20,c+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=a(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=i();if(f<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let p=c+20;p<c+128;p+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,p,116,1.5)}else if(f<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let p=0;p<6;p++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(d+35+p%3*8,c+48+Math.floor(p/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let o=new Me(e);o.colorSpace=Wt,o.wrapS=_e,o.anisotropy=8;let l=new se({map:o,roughness:.3,metalness:.05,emissive:new Et(.2,.18,.15),emissiveMap:o});return l.name="lobby",l.userData.weather=0,l}function Nd(r,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),s=te(t),a=512,o=512,l=o/4,c=()=>{let d=s();return d<.2?`rgb(${160+s()*25|0},${166+s()*25|0},${172+s()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(r==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,a,o);for(let d=0;d<4;d++)for(let f=0;f<8;f++){let p=f*a/8,h=d*l,m=s();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(p+2,h+3,a/8-4,l-6),s()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(p+2,h+3,a/8-4,(l-6)*(.3+s()*.5)))}for(let d=0;d<4;d++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,d*l+l-9,a,7);for(let d=0;d<=8;d++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(d*a/8-1,0,2,o)}else if(r==="wood"){let d=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,a,o),d)for(let f=0;f<a;f+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f,0,2,o),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(f+3,0,1,o);else for(let f=0;f<2500;f++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.06})`,i.fillRect(s()*a,s()*o,3,3);for(let f=0;f<4;f++){let p=f*l;for(let h=0;h<4;h++){let m=h*a/4,y=s();if(y<.35){let x=a/4*.6,_=m+(a/4-x)/2,g=p+l*.3,b=l*.35;i.fillStyle="#b4b6b4",i.fillRect(_-3,g-3,x+6,b+6),i.fillStyle=s()<.5?"#c8ccc8":"#8e969c",i.fillRect(_,g,x,b),i.fillStyle="#a2a4a2",i.fillRect(_+x/2-1.5,g,3,b);for(let S=_+6;S<_+x;S+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(S,g,1.5,b);let M=i.createLinearGradient(0,g+b,0,g+b+50);M.addColorStop(0,"rgba(60,56,50,.22)"),M.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=M,i.fillRect(_+s()*x,g+b+4,3,50)}else if(y<.6){let x=a/4*.7,_=m+(a/4-x)/2,g=p+l*.12,b=l*.72;i.fillStyle="#a8aaa8",i.fillRect(_-3,g-3,x+6,b+6),i.fillStyle="#6e767c",i.fillRect(_,g,x,b),s()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(_,g,x*.5,b)),i.fillStyle="#9a9c9a",i.fillRect(_+x/2-1.5,g,3,b)}else y<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+a/8-8,p+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,p+l-4,a,4)}jt(i,a,o,{streaks:.35,stains:.22,cracks:d?0:.15,seed:t+3})}else{let d=r==="tile"?"#d8cfbe":r==="old"?"#d2ccbf":r==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=d,i.fillRect(0,0,a,o),r==="tile"||r==="old")for(let f=0;f<o;f+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,f,a,1);for(let f=0;f<1500;f++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.025})`,i.fillRect(s()*a,s()*o,2,2);for(let f=0;f<4;f++){let p=f*l;if(r==="flats"){i.fillStyle="#8c9196",i.fillRect(0,p+6,a,l-40);for(let h=0;h<4;h++){let m=h*a/4;i.fillStyle=c(),i.fillRect(m+14,p+12,a/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+a/8-2,p+12,4,l-56),s()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,p+12,(a/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,p+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,p+l-36,a,32);for(let h=0;h<8;h++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(h*a/8,p+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,p+l-38,a,4)}else i.fillStyle="#f0eee8",i.fillRect(0,p+l-36,a,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,p+l-36,a,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,p+l-4,a,4);for(let h=0;h<4;h++)s()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(h*a/4+a/4-46,p+l-58,34,22))}else if(r==="office"){let h=p+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,h-3,a,m+6);for(let y=0;y<16;y++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(y*a/16,p,1.5,h-p-3),i.fillRect(y*a/16,h+m+3,1.5,p+l-h-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p+(h-p)*.5,a,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,h-3,a,8);for(let y=0;y<8;y++)i.fillStyle=c(),i.fillRect(y*a/8+3,h+5,a/8-6,m-5),s()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(y*a/8+3,h,a/8-6,m*(.15+s()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,h,a,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,p+l-5,a,5)}else{for(let h=0;h<4;h++){if(r==="old"&&s()<.1)continue;let m=a/4*.58,y=h*a/4+(a/4-m)/2,x=p+l*.24,_=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(y-4,x-4,m+8,_+8),i.fillStyle=c(),i.fillRect(y,x,m,_),i.fillStyle="#b9bcba",i.fillRect(y+m/2-2,x,4,_),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(y,x,m,_*.16),i.fillRect(y,x,m*.06,_),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(y-5,x+_+4,m+10,4),s()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(y,x,m,_*(.2+s()*.5))),s()<.35)i.fillStyle="#c4c3bd",i.fillRect(y+m+8,x+_*.55,30,20),i.fillStyle="#8a8985",i.fillRect(y+m+10,x+_*.55+4,12,12);else if(s()<.25){i.fillStyle="#c9ccce",i.fillRect(y+m+8,x+_*.2,26,_*.7);for(let g=0;g<_*.7;g+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(y+m+8,x+_*.2+g,26,2)}if(r==="old"&&s()<.3){let g=i.createLinearGradient(0,x+_,0,x+_+40);g.addColorStop(0,"rgba(70,68,64,.12)"),g.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=g,i.fillRect(y+s()*m,x+_+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,p+l-5,a,5)}}jt(i,a,o,{streaks:r==="old"?.25:.08,stains:r==="old"?.15:.04,cracks:0,seed:t+3})}let u=new Me(n);return u.colorSpace=Wt,u.wrapS=u.wrapT=_e,u.anisotropy=8,u}var Ud={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Il=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Fd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Ll(r,t,e,n){let i={};for(let g of["glass","wood",...Do])for(let b=0;b<3;b++)i[g+b]=[];let s=[],a=[],o=[],l=[],c=[],u=[],d=r.filter(g=>g.part),f=new Set,p=(g,b)=>{let M=!1;for(let S=0,A=b.length-1;S<b.length;A=S++){let E=b[S],I=b[A];E[1]>g[1]!=I[1]>g[1]&&g[0]<(I[0]-E[0])*(g[1]-E[1])/(I[1]-E[1])+E[0]&&(M=!M)}return M};for(let g of d){let b=0,M=0;for(let S of g.g)b+=S[0],M+=S[1];b/=g.g.length,M/=g.g.length;for(let S of r)!S.part&&Math.abs(S.g[0][0]-b)<300&&Math.abs(S.g[0][1]-M)<300&&p([b,M],S.g)&&f.add(S.id)}if(n.riverside){let g=[];for(let b of r){if(b.part||b.key==="13105-bldg-35587"){g.push(b);continue}let M=0,S=0;for(let E of b.g)M+=E[0],S+=E[1];M/=b.g.length,S/=b.g.length;let A=n.riverside(M,S);A&&(b.h??0)<20?g.push(...Rd(b,A)):g.push(b)}r=g}let h=new Et,m=0;for(let g of r){if(!g.part&&f.has(g.id))continue;let b=g.g;if(b.length<4)continue;let M=0,S=0;for(let G of b)M+=G[0],S+=G[1];M/=b.length,S/=b.length;let A=Math.hypot(M,S);if(A>n.radius||!n.keep(M,S)||e(M,S))continue;let E=Math.abs(Pl(b));if(E<8)continue;let I=b.map(G=>t.height(G[0],G[1])).sort((G,V)=>G-V),R=I[Math.floor(I.length/4)],D=g.key?(()=>{let G=7;for(let V=0;V<g.key.length;V++)G=G*31+g.key.charCodeAt(V)|0;return G})():0,C=g.key?D*.0137:M,v=g.key?D*.0071:S,w=rt(C,v),T=g.h??(g.lv?g.lv*3.35+1.2:0);T||(T=(E<60?2+Math.floor(w*3):E<250?3+Math.floor(w*5):E<900?5+Math.floor(w*6):6+Math.floor(w*7))*3.3+1);let P=g.mh??(g.ml?g.ml*3.35:0);if(T-P<1)continue;let L=T<20&&E<420?n.riverside?.(M,S)??null:null,F=!!L&&!g.key?.startsWith("13105-bldg-35587"),B=rt(C,v,142)<.42?"old":rt(C,v,143)<.4?"tile":rt(C,v,144)<.6||T>10.5?"flats":"wood";F&&B==="wood"&&(T=Math.min(10,Math.max(6,T)));let j=g.key==="13101-bldg-7903",_t=G=>{let V=0;for(let[O,U]of G)if(V+=U,w<V)return O;return G[G.length-1][0]},q=g.key?Fd[g.key]:void 0,lt=q?.kind??(j?"office":F?B:T>55||T>35&&E>1500?"glass":T>24?_t([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):E<200?_t([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):_t([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),W=b.slice(0,-1);Pl(b)<0&&(W=[...W].reverse());let we=Math.floor(rt(C,v,8)*3),Ze=lt==="glass"?[1.6,3.9]:lt==="wood"?[2.6,3.1]:El[lt],Gt=Ze[1]*(lt==="glass"?1:.96+.08*rt(C,v,6)),Vt=Ze[0]*(lt==="glass"?1:.92+.16*rt(C,v,5)),fe=Math.floor(rt(C,v,4)*4)/4,fn=Ud[lt],oe=fn[Math.floor(rt(C,v,2)*fn.length)],Le={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};lt==="glass"&&g.key&&Le[g.key]!==void 0&&(oe=Le[g.key]),q?.tone!==void 0&&(oe=q.tone),F&&(oe=Il[Math.floor(rt(C,v,145)*Il.length)]),j&&(oe=15131870),h.setHex(oe).lerp(new Et(11052188),.1*rt(C,v,3)),lt!=="glass"&&!F&&q?.tone===void 0&&!j&&h.multiplyScalar(.86+.08*rt(C,v,171)),lt==="wood"&&h.lerp(new Et(9078139),.12+.2*rt(C,v,3));let ot=new Et(lt==="glass"?5593178:7828332).multiplyScalar(.8+.3*rt(M,S,4)),Q=R+T,pt=R+P-(P>0?0:.5),bt=(G,V,O)=>{let U=.01+.03*(Math.abs(Math.sin(M*12.7+S*4.3)*9631.7)%1),k=1-U/(Math.sqrt(E)/2),H=G.map(ht=>[M+(ht[0]-M)*k,S+(ht[1]-S)*k]),X=new an;X.moveTo(H[0][0],-H[0][1]);for(let ht of H.slice(1))X.lineTo(ht[0],-ht[1]);let Y=new bn(X,{depth:O-V,bevelEnabled:!1});Y.rotateX(-Math.PI/2),Y.translate(0,V,0);let $=Y.attributes.position,Z=Y.attributes.normal,tt=Y.attributes.uv;for(let ht=0;ht<$.count;ht++){let At=Z.getX(ht),Ct=Z.getZ(ht);if(Math.abs(Z.getY(ht))>.5){tt.setXY(ht,0,0);continue}let de=Math.abs(At)>Math.abs(Ct)?$.getZ(ht)*Math.sign(At):-$.getX(ht)*Math.sign(Ct);tt.setXY(ht,de/(Vt*4)+fe,($.getY(ht)-R-.8)/(Gt*4))}let J=Y.index?Y.toNonIndexed():Y,dt=J.attributes.position,et=J.attributes.normal,mt=J.attributes.uv,at=[],St=[],wt=[],nt=[];for(let ht=0;ht<dt.count;ht+=3){let At=et.getY(ht);if(Math.abs(At)>.5){if(At>0)for(let Ct=0;Ct<3;Ct++)nt.push(dt.getX(ht+Ct),dt.getY(ht+Ct),dt.getZ(ht+Ct));continue}for(let Ct=0;Ct<3;Ct++)at.push(dt.getX(ht+Ct),dt.getY(ht+Ct),dt.getZ(ht+Ct)),St.push(et.getX(ht+Ct),et.getY(ht+Ct),et.getZ(ht+Ct)),wt.push(mt.getX(ht+Ct),mt.getY(ht+Ct))}let Mt=new kt;Mt.setAttribute("position",new yt(at,3)),Mt.setAttribute("normal",new yt(St,3)),Mt.setAttribute("uv",new yt(wt,2)),Mt.setAttribute("color",new yt(new Float32Array(at.length).map((ht,At)=>[h.r,h.g,h.b][At%3]),3)),i[lt+we].push(Mt);let Pt=new kt;Pt.setAttribute("position",new yt(nt,3)),Pt.computeVertexNormals(),Pt.setAttribute("color",new yt(new Float32Array(nt.length).map((ht,At)=>[ot.r,ot.g,ot.b][At%3]),3)),Pt.setAttribute("uv",new yt(new Float32Array(nt.length/3*2),2)),c.push(Pt)},vt=F&&lt!=="wood"&&T>9&&E>25&&rt(C,v,146)<.5,Ut=lt!=="glass"&&!F&&T>17&&E>150&&!g.part&&rt(C,v,7)<.45;if(Ut){let G=Gt*(1+Math.floor(rt(C,v,9)*2)),V=Math.sqrt(E/Math.PI),O=Math.max(.55,1-1.8/V);bt(W,pt,Q-G),bt(W.map(U=>[M+(U[0]-M)*O,S+(U[1]-S)*O]),Q-G,Q)}else if(vt){let G=1e9;for(let U of W)G=Math.min(G,(U[0]-M)*L.nx+(U[1]-S)*L.nz);let V=1.4+rt(C,v,147)*1.4,O=No([...W,W[0]],M+L.nx*(G+V),S+L.nz*(G+V),L.nx,L.nz);bt(W,pt,Q-Gt),O&&bt(O.slice(0,-1),Q-Gt,Q)}else bt(W,pt,Q);if(lt==="wood"){let G=0,V=0;for(let ht=0;ht<W.length;ht++){let At=W[ht],Ct=W[(ht+1)%W.length],de=Math.hypot(Ct[0]-At[0],Ct[1]-At[1]);de>V&&(V=de,G=ht)}let O=W[G],U=W[(G+1)%W.length],k=(U[0]-O[0])/V,H=(U[1]-O[1])/V,X=-H,Y=k,$=1e9,Z=-1e9,tt=1e9,J=-1e9;for(let ht of W){let At=(ht[0]-M)*k+(ht[1]-S)*H,Ct=(ht[0]-M)*X+(ht[1]-S)*Y;$=Math.min($,At),Z=Math.max(Z,At),tt=Math.min(tt,Ct),J=Math.max(J,Ct)}let dt=.35;$-=dt,Z+=dt,tt-=dt,J+=dt;let et=(ht,At)=>[M+k*ht[0]+X*ht[1],At,S+H*ht[0]+Y*ht[1]],mt=rt(C,v,60)<.3,at=Math.min(2.2,(J-tt)*(mt?.18:.3)),St=[],wt=(ht,At,Ct)=>{St.push(...ht,...At,...Ct,...ht,...Ct,...At)},nt=Q-.1;if(mt){let ht=et([$,tt],nt),At=et([Z,tt],nt),Ct=et([Z,J],nt+at),de=et([$,J],nt+at);wt(ht,At,Ct),wt(ht,Ct,de),wt(et([$,tt],nt),et([$,J],nt),de),wt(et([Z,tt],nt),Ct,et([Z,J],nt)),wt(et([$,J],nt),et([Z,J],nt),Ct),wt(et([$,J],nt),Ct,de)}else{let ht=(tt+J)/2,At=et([$,ht],nt+at),Ct=et([Z,ht],nt+at);wt(et([$,tt],nt),et([Z,tt],nt),Ct),wt(et([$,tt],nt),Ct,At),wt(et([Z,J],nt),et([$,J],nt),At),wt(et([Z,J],nt),At,Ct),wt(et([$,tt],nt),At,et([$,J],nt)),wt(et([Z,tt],nt),et([Z,J],nt),Ct)}let Mt=new kt;Mt.setAttribute("position",new yt(St,3)),Mt.computeVertexNormals(),Mt.setAttribute("uv",new yt(new Float32Array(St.length/3*2),2));let Pt=new Et([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(rt(C,v,61)*8)]).multiplyScalar(.85+.3*rt(C,v,62));Mt.setAttribute("color",new yt(new Float32Array(St.length).map((ht,At)=>[Pt.r,Pt.g,Pt.b][At%3]),3)),l.push(Mt)}if(A<380&&lt!=="glass"&&!g.part&&T<40&&E>40){let G=-1,V=0;for(let O=0;O<W.length;O++){let U=W[O],k=W[(O+1)%W.length],H=k[0]-U[0],X=k[1]-U[1],Y=Math.hypot(H,X);if(Y<5)continue;let $=X/Y,Z=-H/Y,tt=An(U[0],U[1]),J=tt[0],dt=tt[1],et=($*J+Z*dt)/Math.hypot(J,dt);et>G&&(G=et,V=O)}if(G>0){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]),H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=(tt,J,dt,et,mt,at,St)=>{let wt=new ne(tt,J,dt);wt.rotateY(Math.atan2(H,X)-Math.PI/2),wt.translate(et,mt,at),wt.deleteAttribute("uv"),wt.setAttribute("uv",new yt(new Float32Array(wt.attributes.position.count*2),2));let nt=new Et(St);wt.setAttribute("color",new yt(new Float32Array(wt.attributes.position.count*3).map((Mt,Pt)=>[nt.r,nt.g,nt.b][Pt%3]),3)),u.push(wt)};for(let tt of[.15+rt(C,v,15)*.2,.6+rt(C,v,16)*.3]){let J=O[0]+H*k*tt+Y*.18,dt=O[1]+X*k*tt+$*.18;Z(.12,T,.12,J,R+T/2,dt,rt(C,v,17)<.5?9211014:7237740)}if(rt(C,v,18)<.4&&T<26){let tt=O[0]+H*(k-1.3)+Y*1,J=O[1]+X*(k-1.3)+$*1,dt=rt(C,v,19)<.5?7305844:9078912,et=Math.max(1,Math.floor(T/3.1));for(let mt=1;mt<=et;mt++){let at=R+mt*3.1;Z(2.4,.12,1.6,tt,at,J,dt),Z(2.4,1,.06,tt+Y*.8,at+.55,J+$*.8,dt)}for(let[mt,at]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])Z(.1,T,.1,tt+H*mt+Y*at,R+T/2,J+X*mt+$*at,dt)}}}if(A<500&&!g.part&&P===0&&lt!=="wood"&&!F&&g.key!=="13105-bldg-35587"&&E>(lt==="old"?40:80)&&T>6)for(let G=0;G<W.length;G++){let V=W[G],O=W[(G+1)%W.length],U=Math.hypot(O[0]-V[0],O[1]-V[1]);if(U<2.5)continue;let k=(O[0]-V[0])/U,H=(O[1]-V[1])/U,X=H,Y=-k,$=lt==="glass"?5.5:3.6,Z=(V[0]+O[0])/2+X*.08,tt=(V[1]+O[1])/2+Y*.08,J=new Jt(U,$+.6);J.rotateY(Math.atan2(X,Y)),J.translate(Z,R-.6+($+.6)/2,tt);let dt=lt==="glass"||lt==="office"||lt==="band"||lt==="grid"?rt(C,v,80)<.75?1:0:rt(C+G,v,81)<.7?0:rt(C+G,v,82)<.5?2:1,et=J.attributes.uv;for(let mt=0;mt<et.count;mt++)et.setXY(mt,et.getX(mt)*U/12+rt(C+G,v,83),(dt+et.getY(mt))/3);o.push(J.toNonIndexed())}if(A<480&&T<45&&T>7&&lt!=="glass"&&!g.part&&rt(C,v,12)<(A<260?.85:lt==="old"||lt==="tile"?.7:.45)){let G=-1,V=0;for(let O=0;O<W.length;O++){let U=W[O],k=W[(O+1)%W.length],H=k[0]-U[0],X=k[1]-U[1],Y=Math.hypot(H,X);if(Y<4)continue;let $=X/Y,Z=-H/Y,tt=An(U[0],U[1]),J=tt[0],dt=tt[1],et=($*J+Z*dt)/Math.hypot(J,dt);et>G&&(G=et,V=O)}if(G>.2){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]),H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=Math.min(T-5,3+rt(C,v,13)*5),tt=R+3.2+Z/2,J=O[0]+H*.7+Y*.55,dt=O[1]+X*.7+$*.55,et=new Jt(.9,Z);et.rotateY(Math.atan2(H,X)),et.translate(J,tt,dt);let mt=Math.floor(rt(C,v,14)*8),at=et.attributes.uv;for(let St=0;St<at.count;St++)at.setXY(St,(mt+at.getX(St))/8,at.getY(St));s.push(et.toNonIndexed())}}if(A<420&&T>8&&T<60&&lt!=="glass"&&lt!=="wood"&&!g.part&&(A<260?rt(C,v,90)<.8:rt(C,v,90)<.35)){let G=-1,V=0;for(let O=0;O<W.length;O++){let U=W[O],k=W[(O+1)%W.length],H=k[0]-U[0],X=k[1]-U[1],Y=Math.hypot(H,X);if(Y<5)continue;let $=X/Y,Z=-H/Y,tt=An(U[0],U[1]),J=tt[0],dt=tt[1],et=($*J+Z*dt)/Math.hypot(J,dt);et>G&&(G=et,V=O)}if(G>.3){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]),H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=A<260?Math.min(4,Math.max(1,Math.floor((T-4)/3.2))):1;for(let tt=0;tt<Z;tt++){let J=Math.min(k*.8,3.5+rt(C+tt,v,91)*5),dt=tt?.9:1.2,et=k*(.15+.7*rt(C,v+tt,92)),mt=Math.max(J/2+.2,Math.min(k-J/2-.2,et)),at=new Jt(J,dt);at.rotateY(Math.atan2(Y,$)),at.translate(O[0]+H*mt+Y*.12,Q-1.4-tt*3.2,O[1]+X*mt+$*.12);let St=Math.floor(rt(C+tt*7,v,93)*8),wt=at.attributes.uv;for(let nt=0;nt<wt.count;nt++)wt.setXY(nt,wt.getX(nt),1-(St+1)/8+wt.getY(nt)/8);a.push(at.toNonIndexed())}}}if(A<230&&T>8&&lt!=="glass"&&!g.part)for(let G=0;G<W.length;G++){let V=W[G],O=W[(G+1)%W.length],U=Math.hypot(O[0]-V[0],O[1]-V[1]);if(U<5)continue;let k=(O[0]-V[0])/U,H=(O[1]-V[1])/U,X=H,Y=-k,$=An(V[0],V[1]);if((X*$[0]+Y*$[1])/Math.hypot($[0],$[1])<.5)continue;let Z=Math.min(4,Math.floor((T-3.5)/3.2)),tt=Math.max(1,Math.floor(U/5.5));for(let J=0;J<Z;J++)for(let dt=0;dt<tt;dt++){if(rt(C+G*13+dt,v+J*7,140)>(J<2?.5:.3))continue;let mt=3.4+rt(C+dt,v+J,141)*1.8,at=1+rt(C+J,v+dt,142)*.4,St=(dt+.5)*U/tt,wt=new Jt(Math.min(mt,U/tt-.3),at);wt.rotateY(Math.atan2(X,Y)),wt.translate(V[0]+k*St+X*.14,R+4.4+J*3.2,V[1]+H*St+Y*.14);let nt=Math.floor(rt(C+dt*3,v+J*5,143)*8),Mt=wt.attributes.uv;for(let Pt=0;Pt<Mt.count;Pt++)Mt.setXY(Pt,Mt.getX(Pt),1-(nt+1)/8+Mt.getY(Pt)/8);a.push(wt.toNonIndexed())}for(let J=1.2;J<U-1;J+=7){if(rt(C+J,v+G,144)>.6)continue;let dt=Math.min(T-4.5,3.5+rt(C,v+J,145)*5),et=new Jt(.85,dt);et.rotateY(Math.atan2(k,H)),et.translate(V[0]+k*J+X*.6,R+3.6+dt/2,V[1]+H*J+Y*.6);let mt=Math.floor(rt(C+J*3,v,146)*8),at=et.attributes.uv;for(let St=0;St<at.count;St++)at.setXY(St,(mt+at.getX(St))/8,at.getY(St));s.push(et.toNonIndexed())}}if(A<450&&E>40&&!g.part){let G=Math.min(10,2+Math.floor(E/90));for(let V=0;V<G;V++){let O=W[Math.floor(rt(M,S,10+V)*W.length)],U=.25+.5*rt(M,S,20+V),k=M+(O[0]-M)*U,H=S+(O[1]-S)*U,X=V===0&&E>200,Y=X?3+rt(M,S,30)*4:.8+rt(M,S,31+V)*1.2,$=X?2.4+rt(M,S,32)*1.5:.7+rt(M,S,33+V)*.6,Z=new ne(Y,$,X?Y*.8:Y*.6);Z.rotateY(rt(M,S,34)*3),Z.translate(k,Q+$/2,H);let tt=new Et(X?10525844:12763320).multiplyScalar(.85+.2*rt(M,S,35+V));Z.deleteAttribute("uv"),Z.setAttribute("uv",new yt(new Float32Array(Z.attributes.position.count*2),2)),Z.setAttribute("color",new yt(new Float32Array(Z.attributes.position.count*3).map((J,dt)=>[tt.r,tt.g,tt.b][dt%3]),3)),u.push(Z)}}let st=(G,V,O,U,k,H,X,Y)=>{let $=new ne(G,V,O);$.rotateY(X),$.translate(U,k,H),$.deleteAttribute("uv"),$.setAttribute("uv",new yt(new Float32Array($.attributes.position.count*2),2));let Z=Y instanceof Et?Y:new Et(Y);$.setAttribute("color",new yt(new Float32Array($.attributes.position.count*3).map((tt,J)=>[Z.r,Z.g,Z.b][J%3]),3)),u.push($)},Ht=(G,V,O,U,k,H)=>{let X=new ae(G,G,V,10);X.translate(O,U,k),X.deleteAttribute("uv"),X.setAttribute("uv",new yt(new Float32Array(X.attributes.position.count*2),2));let Y=new Et(H);X.setAttribute("color",new yt(new Float32Array(X.attributes.position.count*3).map(($,Z)=>[Y.r,Y.g,Y.b][Z%3]),3)),u.push(X.toNonIndexed())};if((A<450||lt==="glass"&&A<900)&&!g.part){let G=Ut?W.map(U=>{let k=Math.sqrt(E/Math.PI),H=Math.max(.55,1-1.8/k);return[M+(U[0]-M)*H,S+(U[1]-S)*H]}):W,V=lt==="glass"?new Et(6975604):h.clone().multiplyScalar(.9),O=lt==="glass"?2.2:.9+.4*rt(C,v,40);for(let U=0;U<G.length;U++){let k=G[U],H=G[(U+1)%G.length],X=Math.hypot(H[0]-k[0],H[1]-k[1]);X<.5||st(X+.2,O,.22,(k[0]+H[0])/2,Q+O/2,(k[1]+H[1])/2,Math.atan2(H[0]-k[0],H[1]-k[1])+Math.PI/2,V)}if(lt!=="glass"&&E>40&&E<500&&rt(C,v,41)<.4){let U=M+(rt(C,v,42)-.5)*2,k=S+(rt(C,v,43)-.5)*2;Ht(.85,1.5,U,Q+1.2+.75,k,12105390);for(let[H,X]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])st(.1,1.2,.1,U+H,Q+.6,k+X,0,7105640)}if(T>24&&rt(C,v,44)<.35){let U=M+(rt(C,v,45)-.5)*3,k=S+(rt(C,v,46)-.5)*3,H=3+rt(C,v,47)*6;Ht(.05,H,U,Q+H/2,k,9079430)}if(lt!=="glass"&&A<600&&T<40&&rt(C,v,48)<.2){let U=rt(C,v,49)*3;st(5.5,2.4,.15,M,Q+2.6,S,U,[15263456,12073518,2775690][Math.floor(rt(C,v,50)*3)]);for(let k of[-2.2,0,2.2])st(.12,1.4,.12,M+Math.cos(U)*k,Q+.7,S-Math.sin(U)*k,U,5921366)}}if(q?.fins!==void 0)for(let G=0;G<W.length;G++){let V=W[G],O=W[(G+1)%W.length],U=Math.hypot(O[0]-V[0],O[1]-V[1]);if(U<3)continue;let k=(O[0]-V[0])/U,H=(O[1]-V[1])/U,X=H,Y=-k,$=Math.atan2(k,H)-Math.PI/2;for(let Z=.75;Z<U-.3;Z+=1.5)st(.12,T,.55,V[0]+k*Z+X*.28,R+T/2,V[1]+H*Z+Y*.28,$,q.fins)}if(g.key==="13101-bldg-9348"){let G=Math.min(9,Math.sqrt(E)*.5),V=9,O=5921886;for(let[U,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])st(.18,V,.18,M+U*G/2,Q+V/2,S+k*G/2,0,O);for(let U=Q+1.5;U<=Q+V;U+=1.5){for(let H of[-1,1])st(G,.1,.1,M,U,S+H*G/2,0,O),st(.1,.1,G,M+H*G/2,U,S,0,O);let k=Math.hypot(G,1.5);for(let H of[-1,1]){let X=new ne(.07,k,.07);X.rotateZ(Math.atan2(G,1.5)*(H>0?1:-1)),X.translate(M,U-.75,S+H*G/2),X.deleteAttribute("uv"),X.setAttribute("uv",new yt(new Float32Array(X.attributes.position.count*2),2));let Y=new Et(O);X.setAttribute("color",new yt(new Float32Array(X.attributes.position.count*3).map(($,Z)=>[Y.r,Y.g,Y.b][Z%3]),3)),u.push(X)}}}if(g.key==="13101-bldg-9349"){let G=[],V=[M,Q+6.5,S];for(let nt=0;nt<W.length;nt++){let Mt=W[nt],Pt=W[(nt+1)%W.length];G.push(Mt[0],Q,Mt[1],Pt[0],Q,Pt[1],V[0],V[1],V[2])}let O=new kt;O.setAttribute("position",new yt(G,3)),O.computeVertexNormals(),O.setAttribute("uv",new yt(new Float32Array(G.length/3*2),2));let U=new Et(9212054);O.setAttribute("color",new yt(new Float32Array(G.length).map((nt,Mt)=>[U.r,U.g,U.b][Mt%3]),3)),l.push(O);let k=0,H=1;for(let nt=0;nt<W.length;nt++){let Mt=W[nt],Pt=W[(nt+1)%W.length],ht=Math.hypot(Pt[0]-Mt[0],Pt[1]-Mt[1]);if(ht<3)continue;let At=(Pt[1]-Mt[1])/ht;At<H&&(H=At,k=nt)}let X=W[k],Y=W[(k+1)%W.length],$=Math.hypot(Y[0]-X[0],Y[1]-X[1]),Z=(Y[0]-X[0])/$,tt=(Y[1]-X[1])/$,J=tt,dt=-Z,et=Math.atan2(Z,tt)-Math.PI/2,mt=7314636,at=$*.22,St=X[0]+Z*at+J*1.1,wt=X[1]+tt*at+dt*1.1;for(let nt=R+3;nt<Q-.5;nt+=3)st(3.2,.12,2,St,nt,wt,et,8225416),st(3.2,1.1,.05,St+J*1,nt+.6,wt+dt*1,et,mt),st(.05,1.1,2,St+Z*1.6,nt+.6,wt+tt*1.6,et,mt),st(.05,1.1,2,St-Z*1.6,nt+.6,wt-tt*1.6,et,mt);for(let[nt,Mt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])st(.12,Q-R,.12,St+Z*nt+J*Mt,R+(Q-R)/2,wt+tt*nt+dt*Mt,et,mt)}if(A<320&&!g.part&&P===0&&T<70&&(lt==="office"||lt==="tile"||lt==="old"||lt==="flats"||lt==="grid"||lt==="hotel")||j){let G=h.clone().lerp(new Et(15921386),.25),V=h.clone().multiplyScalar(.92);for(let O=0;O<W.length;O++){let U=W[O],k=W[(O+1)%W.length],H=Math.hypot(k[0]-U[0],k[1]-U[1]);if(H<4)continue;let X=(k[0]-U[0])/H,Y=(k[1]-U[1])/H,$=Y,Z=-X,tt=Math.atan2(X,Y)-Math.PI/2,J=An(U[0],U[1]),dt=J[0],et=J[1];if(($*dt+Z*et)/Math.hypot(dt,et)<-.25)continue;let mt=(wt,nt)=>Math.abs($)>Math.abs(Z)?nt*Math.sign($):-wt*Math.sign(Z),at=mt(U[0],U[1]),St=mt(k[0],k[1]);if(lt!=="flats"||rt(C,v,70)<.5){let wt=Math.min(at,St),nt=Math.max(at,St),Mt=-fe*4*Vt;for(let Pt=Math.ceil((wt+.4-Mt)/Vt);Pt*Vt+Mt<nt-.4;Pt++){let ht=(Pt*Vt+Mt-at)/(St-at)*H;ht<.4||ht>H-.4||st(.32,T-.4,.2,U[0]+X*ht+$*.1,R+(T-.4)/2,U[1]+Y*ht+Z*.1,tt,G)}}if(!j)for(let wt=R+.8+Gt;wt<Q-1.5;wt+=Gt)st(H,.22,.16,(U[0]+k[0])/2+$*.08,wt-.11,(U[1]+k[1])/2+Z*.08,tt,V);st(H+.3,.45,.4,(U[0]+k[0])/2+$*.18,Q-.25,(U[1]+k[1])/2+Z*.18,tt,G)}}if(A<320&&!g.part&&!F&&(lt==="old"||lt==="tile"||lt==="office"||lt==="grid")&&T<45){let G=0;for(let V=0;V<W.length&&G<36;V++){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]);if(k<4)continue;let H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=Math.atan2(H,X)-Math.PI/2,tt=An(O[0],O[1]),J=tt[0],dt=tt[1];if((Y*J+$*dt)/Math.hypot(J,dt)<-.1)continue;let et=Math.floor((T-.8)/Gt);for(let mt=1;mt<et&&G<36;mt++)for(let at=Vt*.5;at<k-.6&&G<36;at+=Vt){if(rt(C+at*1.3,v+mt*2.1+V,176)>.16)continue;let St=O[0]+H*at+Y*.22,wt=O[1]+X*at+$*.22,nt=R+.8+mt*Gt-Gt*.08;st(.78,.56,.3,St,nt,wt,Z,13289664),st(.7,.04,.45,St+Y*.02,nt-.3,wt+$*.02,Z,5921366),G++}}}if((lt==="flats"||lt==="wood")&&A<360&&!g.part){let G=-1,V=0;for(let O=0;O<W.length;O++){let U=W[O],k=W[(O+1)%W.length],H=k[0]-U[0],X=k[1]-U[1],Y=Math.hypot(H,X);if(Y<(lt==="wood"?3:5))continue;let $=X/Y,Z=-H/Y,tt=An(U[0],U[1]),J=tt[0],dt=tt[1],et=($*J+Z*dt)/Math.hypot(J,dt);et>G&&(G=et,V=O)}if(G>0){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]),H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=Math.atan2(H,X)-Math.PI/2,tt=(O[0]+U[0])/2,J=(O[1]+U[1])/2,dt=Math.floor((Q-R)/Gt);for(let et=1;et<dt;et++){let mt=R+.8+et*Gt;if(lt==="wood"){if(rt(C,v+et,52)<.3)continue;let at=Math.min(k-.6,3.6);st(at,.08,.8,tt+Y*.4,mt,J+$*.4,Z,9079428),st(at,.05,.05,tt+Y*.8,mt+.95,J+$*.8,Z,10132632);for(let St of[-at/2,0,at/2])st(.04,.95,.04,tt+H*St+Y*.8,mt+.48,J+X*St+$*.8,Z,10132632);st(at*.9,.035,.035,tt+Y*.55,mt+1.75,J+$*.55,Z,13158592),rt(C,v+et,53)<.6&&st(.75,.55,.28,tt+H*(at/2-.5)+Y*.3,mt+.32,J+X*(at/2-.5)+$*.3,Z,13947594);continue}st(k-.4,.16,1,tt+Y*.5,mt,J+$*.5,Z,14210768),st(k-.4,1,.1,tt+Y*1,mt+.55,J+$*1,Z,h.clone().lerp(new Et(15789800),.5));for(let at=-k/2+1;at<k/2-1;at+=Vt){rt(C+at,v+et,51)<.45&&st(.8,.55,.3,tt+H*at+Y*.35,mt+.36,J+X*at+$*.35,Z,13684422);let St=rt(C+at,v+et,172);if(St<.3&&A<300){let wt=.5+St*1.2,nt=.4+rt(C+at,v+et,173)*.5;st(wt,nt,.04,tt+H*(at+.6)+Y*.75,mt+1.6-nt/2,J+X*(at+.6)+$*.75,Z,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(rt(C+at,v+et,174)*6)])}else St<.45&&st(.6,.7,.5,tt+H*(at-.5)+Y*.45,mt+.43,J+X*(at-.5)+$*.45,Z,[6974576,9075298,4872810][Math.floor(rt(C+at,v+et,175)*3)])}}}}if(F&&A<420&&lt!=="wood"){let G=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let V=0;V<W.length;V++){let O=W[V],U=W[(V+1)%W.length],k=Math.hypot(U[0]-O[0],U[1]-O[1]);if(k<3)continue;let H=(U[0]-O[0])/k,X=(U[1]-O[1])/k,Y=X,$=-H,Z=Math.atan2(H,X)-Math.PI/2,tt=-(Y*L.nx+$*L.nz),J=An(O[0],O[1]),dt=J[0],et=J[1],mt=(Y*dt+$*et)/Math.hypot(dt,et);if(tt<.5&&mt<.4)continue;let at=(O[0]+U[0])/2,St=(O[1]+U[1])/2,wt=Math.floor((T-.8)/Gt),nt=(Mt,Pt)=>rt(C+V*3.1,v+Mt*1.7,Pt);for(let Mt=1;Mt<=wt-(vt&&tt>.5?1:0);Mt++){let Pt=R+.8+Mt*Gt-Gt+.05;if(Mt===1)continue;let ht=nt(Mt,150);if(tt>.5&&ht<.62){let At=Math.min(k-.5,2.4+nt(Mt,151)*3),Ct=(nt(Mt,152)-.5)*(k-At)*.8,de=at+H*Ct,dn=St+X*Ct,Ae=.75+nt(Mt,153)*.35;st(At,.14,Ae,de+Y*Ae/2,Pt,dn+$*Ae/2,Z,10131086);let Vo=nt(Mt,154)<.45,Wi=Vo?h.clone().lerp(new Et(14210252),.4):new Et(6185054);if(Vo)st(At,1,.06,de+Y*Ae,Pt+.55,dn+$*Ae,Z,Wi);else{st(At,.05,.06,de+Y*Ae,Pt+1.05,dn+$*Ae,Z,Wi);for(let ve=-At/2;ve<=At/2+.01;ve+=.12)st(.025,1,.025,de+H*ve+Y*Ae,Pt+.55,dn+X*ve+$*Ae,Z,Wi);for(let ve of[-1,1])st(.05,1,Ae,de+H*ve*At/2+Y*Ae/2,Pt+.55,dn+X*ve*At/2+$*Ae/2,Z,Wi)}if(nt(Mt,155)<.75){let ve=At/2-.5;st(.78,.58,.3,de+H*ve+Y*.3,Pt+.36,dn+X*ve+$*.3,Z,13618372)}if(nt(Mt,156)<.6){let ve=At*.85,Xi=Ae*.55;st(ve,.035,.035,de+Y*Xi,Pt+1.85,dn+$*Xi,Z,12105904);let Ho=2+Math.floor(nt(Mt,157)*4);for(let zn=0;zn<Ho;zn++){let Wo=-ve/2+.3+(ve-.6)*(zn+.5)/Ho,ac=.35+nt(Mt+zn,158)*.35,Xo=.45+nt(Mt+zn,159)*.5;st(ac,Xo,.03,de+H*Wo+Y*Xi,Pt+1.83-Xo/2,dn+X*Wo+$*Xi,Z,G[Math.floor(nt(Mt+zn,160)*G.length)])}}}else if(ht<.85){let At=(nt(Mt,161)-.5)*(k-1.2);st(.78,.56,.3,at+H*At+Y*.2,Pt+.45,St+X*At+$*.2,Z,13289664),st(.7,.04,.4,at+H*At+Y*.22,Pt+.15,St+X*At+$*.22,Z,6974054)}}if(tt>.5||mt>.6){let Mt=(rt(C+V,v,162)-.5)*(k-.6);if(st(.1,T-.4,.1,at+H*Mt+Y*.1,R+(T-.4)/2,St+X*Mt+$*.1,Z,9079428),st(.06,T*.6,.06,at+H*(Mt+.25)+Y*.08,R+T*.3,St+X*(Mt+.25)+$*.08,Z,10127978),rt(C+V,v,163)<.35&&k>3.5){let Pt=new Jt(.55,1.4+rt(C+V,v,164)*1.2);Pt.rotateZ(Math.PI/2),Pt.rotateY(Math.atan2(Y,$)),Pt.translate(at+H*(-Mt*.5)+Y*.08,R+3.4+rt(C+V,v,165)*1.5,St+X*(-Mt*.5)+$*.08);let ht=Math.floor(rt(C+V,v,166)*8),At=Pt.attributes.uv;for(let Ct=0;Ct<At.count;Ct++)At.setXY(Ct,(ht+At.getX(Ct))/8,At.getY(Ct));s.push(Pt.toNonIndexed())}}}if(vt){let V=1e9,O=0;for(let mt=0;mt<W.length;mt++){let at=W[mt],St=W[(mt+1)%W.length];if(Math.hypot(St[0]-at[0],St[1]-at[1])<2)continue;let nt=((at[0]+St[0])/2-M)*L.nx+((at[1]+St[1])/2-S)*L.nz;nt<V&&(V=nt,O=mt)}let U=W[O],k=W[(O+1)%W.length],H=Math.hypot(k[0]-U[0],k[1]-U[1]),X=(k[0]-U[0])/H,Y=(k[1]-U[1])/H,$=Y,Z=-X,tt=Math.atan2(X,Y)-Math.PI/2,J=(U[0]+k[0])/2,dt=(U[1]+k[1])/2,et=Q-Gt;st(H,.05,.05,J+$*.1,et+1.1,dt+Z*.1,tt,6974570);for(let mt=-H/2;mt<=H/2;mt+=1.2)st(.04,1.1,.04,J+X*mt+$*.1,et+.55,dt+Y*mt+Z*.1,tt,6974570);rt(C,v,167)<.5&&st(.9,.6,.35,J+X*H*.25+$*.6,et+.3,dt+Y*H*.25+Z*.6,tt,13158078)}if(rt(C,v,168)<.45&&E>30){let O=(rt(C,v,169)-.5)*2,U=(rt(C,v,170)-.5)*2;st(2.2,2.5,2.2*1.2,M+O,Q+1.25,S+U,Math.atan2(L.tx,L.tz),h.clone().multiplyScalar(.92))}}m++}let y=new re,x=(g,b)=>{for(let M=0;M<g.length;M+=500){let S=Xe(g.slice(M,M+500).map(E=>E.index?E.toNonIndexed():E),!1);if(!S)continue;let A=new Xt(S,b);A.castShadow=!0,A.receiveShadow=!0,y.add(A)}};["glass","wood",...Do].forEach((g,b)=>{for(let M=0;M<3;M++){if(!i[g+M].length)continue;let S=g==="glass"||g==="wood"?Nd(g,11+b*7+M*101):Rl(g,11+b*7+M*101),A=new se({vertexColors:!0,map:S,roughness:g==="glass"?.06:.85,metalness:g==="glass"?.75:0});A.name="facade_"+g,A.userData.weather=g==="wood"?.45:g==="old"?.15:g==="tile"?.1:.06,g!=="glass"&&g!=="wood"&&Object.assign(A.userData,Cl(g)),x(i[g+M],A)}});{let g=new se({vertexColors:!0,roughness:.75,metalness:.15,side:Ie});g.userData.weather=.8,x(l,g)}x(s,Pd()),x(a,Ld()),x(o,Dd());{let g=new se({vertexColors:!0,roughness:.9});g.userData.weather=.3,x(c,g)}{let g=new se({vertexColors:!0,roughness:.7,metalness:.1});g.userData.weather=.15,x(u,g)}return console.log("town:",m,"buildings"),y}var Uo={kept:0,dropped:0,trees:[]};function Dl(r,t,e=()=>!0){let n=te(91),i=[];for(let h of r.roads){let m={primary:14,secondary:12,tertiary:9}[h.k];if(!m||h.bridge)continue;let y=new cn(h.g);if(!(y.len<20))for(let x of[1,-1]){let _=y.offset(x*(m/2+1.3),2);for(let g=6+n()*8;g<_.len;g+=11+n()*6){let b=_.at(g);Math.hypot(b.x,b.z)>700||i.push({x:b.x,z:b.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let h of r.landuse??[]){if(!["park","grass","recreation_ground"].includes(h.k))continue;let m=1e9,y=1e9,x=-1e9,_=-1e9;for(let[b,M]of h.g)m=Math.min(m,b),x=Math.max(x,b),y=Math.min(y,M),_=Math.max(_,M);if(Math.hypot((m+x)/2,(y+_)/2)>800)continue;let g=(b,M)=>{let S=!1,A=h.g;for(let E=0,I=A.length-1;E<A.length;I=E++){let[R,D]=A[E],[C,v]=A[I];D>M!=v>M&&b<(C-R)*(M-D)/(v-D)+R&&(S=!S)}return S};for(let b=m;b<x;b+=9)for(let M=y;M<_;M+=9){let S=b+n()*6,A=M+n()*6;!g(S,A)||n()<.35||i.push({x:S,z:A,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let s=i.length;for(let h=i.length-1;h>=0;h--)e(i[h].x,i[h].z,1)||i.splice(h,1);Uo.kept=i.length,Uo.dropped=s-i.length,Uo.trees=i.map(h=>[h.x,h.z]);let a=[[],[],[],[]],o=[[],[],[],[]],l=[],c=new ae(.09,.16,1,6);c.translate(0,.5,0);let u=new Jt(1,1);u.userData.keepUV=!0;for(let h of i){let m=t.height(h.x,h.z);l.push(Ui(c,h.x,m,h.z,1.6,h.h*.55,1.6));let y=h.tone==="autumn"?o:a;if(h.h>=5){let _=h.w,g=h.h*.62,b=m+h.h-g*.55,M=h.x,S=h.z,A=h.tone==="autumn"?.6:1,E=Math.round(_*_*g*5.5*A),I=new N(.45,.75,.48).normalize();for(let R=0;R<E;R++){let D=n()*6.283,C=1-n()*1.75,v=Math.sqrt(Math.max(0,1-C*C)),w=.86+.14*Math.sin(D*3+h.x)*Math.cos(C*4+h.z),T=Math.pow(n(),.35),P=(.55+.45*T)*w,L=Math.cos(D)*v*P,F=C*P,B=Math.sin(D)*v*P,K=M+L*_,j=b+F*g*.55,_t=S+B*_,q=new N(L,F*1.3+.15,B).normalize(),lt=q.dot(I),W=T<.55?0:lt<-.1?1:lt<.45?2:3,we=.55+n()*.45;for(let Ze of[0,1.5708]){let Gt=Ui(u,K,j,_t,we,we,we,n()*6.283+Ze,(n()-.5)*1.4,(n()-.5)*1.4),Vt=Gt.attributes.normal;for(let fe=0;fe<Vt.count;fe++)Vt.setXYZ(fe,q.x,q.y,q.z);y[W].push(Gt)}}for(let R=0;R<6;R++){let D=n()*6.283,C=_*(.4+n()*.35),v=g*(.2+n()*.3),w=Math.hypot(C,v),T=new ae(.05,.11,w,5);T.translate(0,w/2,0),l.push(Ui(T,h.x,m+h.h*.42,h.z,1,1,1,-D,-Math.atan2(C,v)))}continue}let x=3+Math.floor(n()*3);for(let _=0;_<x;_++){let g=n()*6.283,b=h.w*(.2+n()*.4),M=h.x+Math.cos(g)*b,S=h.z+Math.sin(g)*b,A=m+h.h*(.3+n()*.4),E=h.w*(.4+n()*.3),I=h.h*(.4+n()*.3);ol(y,n,M,A-I*.3,S,E,I,E*(.7+n()*.5))}}let d=new re,f=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return a.forEach((h,m)=>Zr(d,So(f[m]),h)),o.forEach((h,m)=>Zr(d,So(p[m]),h)),Zr(d,new se({color:3879208,roughness:.9}),l),d.traverse(h=>{h instanceof Xt&&(h.castShadow=!0,h.receiveShadow=!0)}),d}var Qr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Nl(r,t,e,n){let i=new re,s=ct(15658214,{map:"asphalt_02",rough:.92}),a=ct(12434098,{rough:.8}),o=ct(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],f=[];for(let p of r.roads){let h=Qr[p.k];if(!h||p.bridge)continue;let m=p.g.filter(b=>Math.hypot(b[0],b[1])<900);if(m.length<2)continue;let y=new cn(m);if(y.len<4)continue;let x=b=>{let M=y.at(b);return e.height(M.x,M.z)+.06},_=-1,g=b=>{if(_>=0&&b-_>2){if(l.push(Ye(y,[[h/2,0],[-h/2,0]],x,{s0:_,s1:b,step:3,tile:6})),h>=9)for(let M of[h/2-.4,-(h/2-.4)])c.push(Ye(y,[[M+.08,.01],[M-.08,.01]],x,{s0:_,s1:b,step:3}));if(h>=8)for(let M=_+2;M+5<b;M+=10)c.push(Ye(y,[[.07,.012],[-.07,.012]],x,{s0:M,s1:M+5,step:2.5}));if(h>=6)for(let M of[1,-1]){let S=M*h/2,A=M>0?[[S+.22,-.05],[S+.22,.15],[S,.15],[S,-.05]]:[[S,-.05],[S,.15],[S-.22,.15],[S-.22,-.05]];d.push(Ye(y,A,x,{s0:_,s1:b,step:3}))}for(let M=_+7;M<b;M+=23+M*7.3%11){let S=y.at(M),A=(M*3.1%1-.5)*h*.5,E=new ae(.32,.32,.02,14);E.translate(S.x+S.dz*A,x(M)+.012,S.z-S.dx*A),f.push(E.toNonIndexed())}if(h>=6){for(let[M,S]of[[_,1],[b,-1]])if(!(b-_<30))for(let A=-h/2+.6;A<h/2-.5;A+=.9)c.push(Ye(y,[[A+.225,.013],[A-.225,.013]],x,{s0:M+S*3.5-1.5,s1:M+S*3.5+1.5,step:1.5}))}}_=-1};for(let b=0;b<=y.len;b+=2){let M=y.at(b);n(M.x,M.z)?g(b):_<0&&(_=b)}g(y.len)}return Un(i,s,l,300),Un(i,a,c,300),Un(i,o,u,300),Un(i,ct(10262672,{rough:.8}),d,300),Un(i,ct(3815734,{rough:.6,metal:.4}),f,300),i.traverse(p=>{p instanceof Xt&&(p.receiveShadow=!0,p.castShadow=!1)}),i}var Ul={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Ol={jr:3.22,maru:3.18},Oo={jr:1.475,maru:1.398},Bl=r=>r==="maru"?Ul.maru:Ul.jr,Bi=r=>r==="maru"?"maru":"jr";function zl(r){let t=0;for(let e=1;e<r.length;e++)t+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);return t}function Od(r){let t=[r[0]];for(let e=1;e<r.length;e++){let[n,i]=r[e-1],[s,a]=r[e],o=Math.max(1,Math.ceil(Math.hypot(s-n,a-i)/.16));for(let l=1;l<=o;l++)t.push([n+(s-n)*l/o,i+(a-i)*l/o])}return t}var kl={rapid:"#1f3f8f",local:"#f5c81a"},Fo="#e6d7a6",Gl=r=>r==="maru"?18:20,Bd=(r,t)=>r==="nex"?[-8.75]:r==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Fl(r,t,e){let n=Math.min(1,Math.abs(t)/Oo[Bi(r)]);if(r==="maru"){let o=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-o-c-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}if(r==="nex"){let o=Wl,l=1.35,c=e<l?o-(l-e)*1.6:o*(1-Math.pow(Math.min(1,(e-l)/2.32),1.6));return Math.max(0,c)*Math.pow(Math.max(0,1-Math.pow(n,2.4)),.62)}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,s=Math.max(0,(e-3.2)/.47),a=.28*(1-Math.sqrt(Math.max(0,1-s*s)));return .32-i-a-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function oi(r,t,e,n,i,s,a,o,l="#0e1113"){n<t&&([t,n]=[n,t]),r.fillStyle=l,r.beginPath(),r.roundRect(t-4*a,e-4*a,n-t+8*a,i-e+8*a,s+3*a),r.fill(),r.save(),r.beginPath(),r.roundRect(t,e,n-t,i-e,s),r.clip();let c=r.createLinearGradient(0,e,0,i);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),r.fillStyle=c,r.fillRect(t,e,n-t,i-e),r.fillStyle="rgba(150,170,175,.32)",r.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),r.fillStyle="rgba(255,250,235,.6)",r.fillRect(t,e+2*a,n-t,3.5*a);for(let d=t+7*a;d<n-4*a;d+=13*a)r.fillStyle="rgba(20,22,24,.7)",r.fillRect(d,e+7*a,1.4*a,9*a),r.beginPath(),r.arc(d+.7*a,e+19*a,2.6*a,0,7),r.strokeStyle="rgba(30,30,30,.7)",r.lineWidth=1.1*a,r.stroke();r.fillStyle=o,r.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let u=r.createLinearGradient(t,e,n,i);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),r.fillStyle=u,r.fillRect(t,e,n-t,i-e),r.restore()}function zd(r,t){let e=Bl(r),n=zl(e),i=Gl(r),s=r==="maru",a=Yt(4096,1024,(o,l,c)=>{let u=l/2048,d=te(r.length*13+(t?5:0)),f=M=>{let S=0;for(let A=1;A<e.length;A++){let[E,I]=e[A-1],[R,D]=e[A],C=Math.hypot(R-E,D-I);if(M<=D){S+=C*Math.max(0,Math.min(1,(M-I)/(D-I)));break}S+=C}return c-S/n*c},p=M=>(M/i+.5)*l,h=Ol[Bi(r)],m=Bd(r,t),y=s?.64:.67,x=s?"rgba(150,40,50,.8)":r==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(r==="nex"){let M=o.createLinearGradient(0,f(3.2),0,f(1));M.addColorStop(0,"#eef1f3"),M.addColorStop(.45,"#f3f4f2"),M.addColorStop(1,"#d9dbd9"),o.fillStyle=M,o.fillRect(0,0,l,c),o.fillStyle="#9ea2a4",o.fillRect(0,0,l,f(h));for(let S=0;S<300;S++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else if(s){let M=o.createLinearGradient(0,f(3.15),0,f(1));M.addColorStop(0,"#d72d24"),M.addColorStop(.55,"#c9261e"),M.addColorStop(1,"#b0201a"),o.fillStyle=M,o.fillRect(0,0,l,c),o.fillStyle="#5a5754",o.fillRect(0,0,l,f(h));for(let S=0;S<300;S++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else{let M=o.createLinearGradient(0,f(3.2),0,f(1));M.addColorStop(0,"#d9dcde"),M.addColorStop(.3,"#c6cacd"),M.addColorStop(.48,"#d6d9db"),M.addColorStop(.62,"#bfc3c6"),M.addColorStop(1,"#a9adb0"),o.fillStyle=M,o.fillRect(0,0,l,c);for(let S=0;S<5e3;S++)o.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,o.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let S=-i/2+1.6;S<i/2;S+=2.4)o.fillStyle="rgba(60,62,64,.10)",o.fillRect(p(S),f(3.15),1.2*u,f(1.05)-f(3.15));o.fillStyle="#8e9295",o.fillRect(0,0,l,f(h));for(let S=0;S<300;S++)o.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}o.fillStyle="rgba(30,30,30,.4)",o.fillRect(0,f(h),l,2.5*u);let _=s?2.88:2.86,g=s?1.96:1.92;if(r==="nex"){o.fillStyle="#08090b",o.fillRect(0,f(2.92),l,f(1.88)-f(2.92)),o.fillStyle="rgba(255,255,255,.07)",o.fillRect(0,f(2.92),l,3*u);let M=i/2-(t?2.2:1.2);for(let S=-i/2+1.9;S<M;S+=1.02)Math.abs(S-m[0])<1.05||oi(o,p(S),f(2.78),p(S+.86),f(2.02),6*u,u,"rgba(120,40,45,.75)","#0c0e10");o.fillStyle="#b5141e",o.fillRect(0,f(3.03),l,f(2.96)-f(3.03)),o.fillStyle="#8a8f93",o.fillRect(0,f(1.2),l,f(1.14)-f(1.2));for(let S of m){let A=p(S-.46),E=p(S+.46),I=f(2.98),R=f(1.02);o.fillStyle="#eceeed",o.fillRect(A,I,E-A,R-I),o.strokeStyle="rgba(15,15,15,.85)",o.lineWidth=2.6*u,o.beginPath(),o.roundRect(A,I,E-A,R-I,6*u),o.stroke(),oi(o,p(S-.2),f(2.8),p(S+.2),f(1.75),6*u,u,"rgba(120,40,45,.7)","#0c0e10");let D=p(S+.8),C=f(2.8),v=p(S+1.45)-D,w=f(2.62)-f(2.8);o.fillStyle="#050607",o.fillRect(D,C,v,w),o.fillStyle="#ff9a2a",o.font=`700 ${w*.78}px ${Nt}`,o.textAlign="center",o.textBaseline="middle",o.fillText("\u7279\u6025",D+v/2,C+w*.54),o.textBaseline="alphabetic"}if(t){let S=i/2-1.45,A=p(S-.28),E=p(S+.28);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(A,f(3),E-A,f(1.1)-f(3)),o.fillStyle="#b5141e",o.beginPath(),o.moveTo(p(i/2-7.5),f(3.03)),o.bezierCurveTo(p(i/2-4.5),f(3.03),p(i/2-2),f(3.2),p(i/2),f(3.4)),o.lineTo(p(i/2),f(2.96)),o.bezierCurveTo(p(i/2-2.5),f(2.96),p(i/2-5),f(2.96),p(i/2-7.5),f(2.96)),o.fill()}}else{let M=[-i/2+(s?1.75:.7),i/2-(t?s?2.35:2.6:s?1.75:.7)],S=[M[0],...m.flatMap(A=>[A-y-.32,A+y+.32]),M[1]];for(let A=0;A<S.length;A+=2){let E=S[A]+.2,I=S[A+1]-.2;if(I-E<.45)continue;let R=Math.max(1,Math.round((I-E)/1.75));for(let D=0;D<R;D++){let C=E+(I-E)*D/R+(D?.07:0),v=E+(I-E)*(D+1)/R-(D<R-1?.07:0);oi(o,p(C),f(_),p(v),f(g),(s?9:5)*u,u,x)}}for(let A of m){let E=p(A-y),I=p(A+y),R=f(s?3:3.08),D=f(1);if(o.fillStyle=s?"#c4241d":"#bcc0c3",o.fillRect(E,R,I-E,D-R),!s){let C=o.createLinearGradient(E,0,I,0);C.addColorStop(0,"rgba(255,255,255,.08)"),C.addColorStop(.5,"rgba(0,0,0,.06)"),C.addColorStop(1,"rgba(255,255,255,.08)"),o.fillStyle=C,o.fillRect(E,R,I-E,D-R)}o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.strokeRect(E,R,I-E,D-R),o.lineWidth=2*u,o.beginPath(),o.moveTo((E+I)/2,R),o.lineTo((E+I)/2,D),o.stroke();for(let C of[-1,1])oi(o,p(A+C*y*.5-.15),f(s?2.92:2.88),p(A+C*y*.5+.15),f(s?1.6:1.7),5*u,u,x)}}if(r!=="nex")if(s){let M=f(3.115),S=f(3.025);o.fillStyle="#f4f2ec",o.fillRect(0,M,l,S-M),o.strokeStyle="#c9261e",o.lineWidth=1.5*u,o.beginPath();for(let A=0;A<=l;A+=2){let E=(M+S)/2+Math.sin(A/l*i/.5*Math.PI*2)*(S-M)*.26;A?o.lineTo(A,E):o.moveTo(A,E)}o.stroke();for(let A of[-i/2+.95,...t?[]:[i/2-.95]]){let E=p(A),I=f(2.42),R=(f(2.18)-f(2.66))/2;o.fillStyle="#e8e6e0",o.beginPath(),o.arc(E,I,R+7*u,0,7),o.fill(),o.fillStyle="#0f1214",o.beginPath(),o.arc(E,I,R+3*u,0,7),o.fill();let D=o.createLinearGradient(E-R,I-R,E+R,I+R);D.addColorStop(0,"#5c6a70"),D.addColorStop(.5,"#283236"),D.addColorStop(1,"#1a2023"),o.fillStyle=D,o.beginPath(),o.arc(E,I,R,0,7),o.fill()}if(t){let A=i/2-1.15;o.fillStyle="#0e1012",o.beginPath(),o.roundRect(p(A),f(3.28),l-p(A)+60*u,f(1.34)-f(3.28),[80*u,0,0,80*u]),o.fill();let E=o.createLinearGradient(0,f(3),0,f(2));E.addColorStop(0,"#55636b"),E.addColorStop(.5,"#232d33"),E.addColorStop(1,"#151b1f"),o.fillStyle=E,o.beginPath(),o.roundRect(p(A+.28),f(2.98),l-p(A+.28)+40*u,f(2.02)-f(2.98),[50*u,0,0,50*u]),o.fill();let I=i/2-1.5,R=p(I-.27),D=p(I+.27);o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.beginPath(),o.roundRect(R,f(3),D-R,f(1.05)-f(3),8*u),o.stroke(),oi(o,p(I-.19),f(2.88),p(I+.19),f(2.1),8*u,u,x),o.fillStyle="#cfd1d2",o.fillRect(D+6*u,f(2.2),4*u,f(1.4)-f(2.2)),o.fillStyle="#f4f2ec",o.beginPath(),o.moveTo(p(i/2-3.15),f(3.11)),o.lineTo(p(i/2-2.8),f(3.11)),o.bezierCurveTo(p(i/2-2.6),f(2.4),p(i/2-2.1),f(1.6),p(i/2-1.95),f(.98)),o.lineTo(p(i/2-2.75),f(.98)),o.bezierCurveTo(p(i/2-2.85),f(1.6),p(i/2-3.05),f(2.4),p(i/2-3.15),f(3.11)),o.fill(),o.strokeStyle="#f4f2ec",o.lineWidth=5*u,o.beginPath(),o.moveTo(p(i/2-3.4),f(3.07)),o.bezierCurveTo(p(i/2-3.32),f(2.4),p(i/2-3.1),f(1.6),p(i/2-3),f(.98)),o.stroke()}}else{let M=kl[r];if(r==="rapid"?(o.fillStyle=M,o.fillRect(0,f(1.88),l,f(1.7)-f(1.88)),o.fillStyle=Fo,o.fillRect(0,f(1.7),l,f(1.62)-f(1.7)),o.fillStyle="rgba(255,255,255,.16)",o.fillRect(0,f(1.88),l,2*u),o.fillStyle=M,o.fillRect(0,f(3.1),l,f(3.02)-f(3.1)),o.fillStyle=Fo,o.fillRect(0,f(3.02),l,f(2.99)-f(3.02))):(o.fillStyle=M,o.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(0,f(1.86),l,2*u),o.fillStyle=M,o.fillRect(0,f(3.08),l,f(2.99)-f(3.08))),o.fillStyle="#141617",o.fillRect(p(m[1]+1.2),f(3.04),70*u,f(2.9)-f(3.04)),o.fillStyle="rgba(255,170,60,.85)",o.fillRect(p(m[1]+1.2)+8*u,f(3),50*u,4*u),t){let S=i/2-.75;o.fillStyle="#0e1012",o.fillRect(p(S),f(3.12),l,f(1.95)-f(3.12));let A=i/2-1.6,E=p(A-.3),I=p(A+.3);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(E,f(3.05),I-E,f(1.05)-f(3.05)),oi(o,p(A-.22),f(2.86),p(A+.22),f(2.1),5*u,u,x)}}o.fillStyle="rgba(25,25,25,.45)",o.fillRect(0,f(1.02),l,3*u);let b=o.createLinearGradient(0,f(1.45),0,f(.98));b.addColorStop(0,"rgba(70,58,48,0)"),b.addColorStop(1,"rgba(70,58,48,.32)"),o.fillStyle=b,o.fillRect(0,f(1.45),l,f(.98)-f(1.45)),jt(o,l,c,{streaks:r==="nex"?.12:.35,stains:r==="nex"?.08:.25,rust:r==="nex"?0:.05,seed:71+r.length})},{rough:s?.3:r==="nex"?.22:.2,metal:s?.08:r==="nex"?.05:.5,clean:!0});return a.map.userData.maxTex=4096,a.map.anisotropy=8,a}function kd(r){return Yt(1024,1024,(t,e,n)=>{let i=e/512,s=Oo[Bi(r)],a=l=>(l/(2*s)+.5)*e,o=l=>n-(l-.95)/2.75*n;if(r==="nex"){let l=f=>f*e,c=t.createLinearGradient(0,o(3.6),0,o(1));c.addColorStop(0,"#eef1f3"),c.addColorStop(.5,"#f4f5f3"),c.addColorStop(1,"#dcdedc"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#9ea2a4",t.fillRect(0,0,e,o(3.22)),t.fillStyle="#b5141e",t.beginPath(),t.moveTo(0,o(3.03)),t.bezierCurveTo(l(.22),o(3.03),l(.3),o(3.5),l(.5),o(3.62)),t.bezierCurveTo(l(.7),o(3.5),l(.78),o(3.03),e,o(3.03)),t.lineTo(e,o(2.96)),t.bezierCurveTo(l(.76),o(2.96),l(.64),o(3.1),l(.5),o(3.12)),t.bezierCurveTo(l(.36),o(3.1),l(.24),o(2.96),0,o(2.96)),t.fill(),t.fillStyle="#0c0e10",t.beginPath(),t.moveTo(0,o(2.92)),t.bezierCurveTo(l(.25),o(2.92),l(.32),o(3.06),l(.5),o(3.07)),t.bezierCurveTo(l(.68),o(3.06),l(.75),o(2.92),e,o(2.92)),t.lineTo(e,o(1.88)),t.bezierCurveTo(l(.75),o(1.88),l(.66),o(2.12),l(.5),o(2.16)),t.bezierCurveTo(l(.34),o(2.12),l(.25),o(1.88),0,o(1.88)),t.fill();let u=t.createLinearGradient(0,o(3),0,o(2.25));u.addColorStop(0,"#62727c"),u.addColorStop(.4,"#2a3741"),u.addColorStop(1,"#151b20"),t.fillStyle=u,t.beginPath(),t.roundRect(l(.37),o(2.99),l(.26),o(2.28)-o(2.99),[40*i,40*i,24*i,24*i]),t.fill(),t.fillStyle="rgba(230,238,245,.16)",t.beginPath(),t.ellipse(l(.45),o(2.85),70*i,18*i,-.1,0,7),t.fill();for(let f of[-1,1])t.fillStyle="#1a1c1e",t.beginPath(),t.roundRect(l(.5+f*.17)-36*i,o(1.66)-9*i,72*i,18*i,8*i),t.fill(),t.fillStyle="#fffbe8",t.beginPath(),t.roundRect(l(.5+f*.15)-18*i,o(1.66)-5*i,36*i,10*i,4*i),t.fill(),t.fillStyle="#6a1512",t.beginPath(),t.roundRect(l(.5+f*.205)-9*i,o(1.66)-4*i,18*i,8*i,3*i),t.fill();t.fillStyle="rgba(0,0,0,.25)",t.fillRect(l(.47),o(1.42),l(.06),2*i),t.fillStyle="#8a8f93",t.fillRect(0,o(1.2),e,o(1.14)-o(1.2));let d=t.createLinearGradient(0,o(1.4),0,o(.95));d.addColorStop(0,"rgba(60,50,40,0)"),d.addColorStop(1,"rgba(50,42,35,.3)"),t.fillStyle=d,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}else if(r==="maru"){let l=t.createLinearGradient(0,o(3.5),0,o(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(a(-1.36),o(3.4),a(1.36)-a(-1.36),o(1.3)-o(3.4),[170*i,170*i,110*i,110*i]),t.fill();let c=t.createLinearGradient(0,o(3),0,o(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),t.fillStyle=c,t.beginPath(),t.roundRect(a(-1.14),o(3),a(1.14)-a(-1.14),o(2.02)-o(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(a(-.42),o(3),5*i,o(2.02)-o(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(a(-.4),o(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(a(-.75),o(3.24),a(.75)-a(-.75),o(3.05)-o(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Nt}`,t.textAlign="center",t.fillText("\u6C60\u888B",a(.25),o(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Nt}`,t.fillText("A",a(-.55),o(3.09));for(let d of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(a(d*.98)-34*i,o(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let f of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(a(d*.98)+f*12*i,o(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(a(d*.72),o(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(a(-.18),o(1.25),a(.18)-a(-.18),4*i);let u=t.createLinearGradient(0,o(1.3),0,o(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=u,t.fillRect(0,o(1.3),e,o(.95)-o(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(a(-1.42),o(3.42),a(1.42)-a(-1.42),o(1.95)-o(3.42),30*i),t.fill();let l=t.createLinearGradient(0,o(3.2),0,o(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(a(-1.3),o(3.12),a(1.3)-a(-1.3),o(2.05)-o(3.12)),t.fillStyle="#0a0b0c",t.fillRect(a(-.36),o(3.12),a(.36)-a(-.36),o(2.05)-o(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(a(-.3),o(3),a(.3)-a(-.3),o(2.3)-o(3)),t.fillStyle="#050607",t.fillRect(a(-.78),o(3.37),a(.78)-a(-.78),o(3.17)-o(3.37)),t.fillStyle=r==="rapid"?"#ff9a3a":"#ffd23a",t.font=`700 ${20*i}px ${Nt}`,t.textAlign="center",t.fillText(r==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",a(0),o(3.21)),t.fillStyle=kl[r],t.fillRect(0,o(1.95),e,o(1.62)-o(1.95)),r==="rapid"&&(t.fillStyle=Fo,t.fillRect(0,o(1.66),e,o(1.58)-o(1.66)));for(let u of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(a(u*1.02)-34*i,o(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(a(u*1.02)-26*i,o(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(a(u*1.02)+8*i,o(1.47)-6*i,16*i,12*i);let c=t.createLinearGradient(0,o(1.4),0,o(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=c,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}jt(t,e,n,{streaks:r==="nex"?.1:.3,stains:r==="nex"?.06:.2,seed:81})},{rough:r==="maru"?.3:r==="nex"?.22:.32,metal:r==="maru"?.08:r==="nex"?.05:.3,clean:!0})}function Vl(r,t){let e=Bl(r),n=Od(e),i=zl(e),s=Gl(r),a=s-.5,o=a/2,l=r==="maru",c=Ol[Bi(r)],u=Oo[Bi(r)],d=new re,f=new Map,p=(A,E)=>{E.attributes.uv||E.setAttribute("uv",new yt(new Float32Array(E.attributes.position.count*2),2));let I=f.get(A);I||(I=[],f.set(A,I)),I.push(E.index?E.toNonIndexed():E)},h=(A,E,I,R,D,C,v,w=0)=>{let T=new ne(D,C,v);w&&T.rotateX(w),T.translate(E,I,R),p(A,T)},m=(A,E,I,R,D,C,v,w)=>{let T=new an,P=D/2-w,L=v/2-w;T.moveTo(-P,-v/2),T.lineTo(P,-v/2),T.absarc(P,-L,w,-Math.PI/2,0,!1),T.lineTo(D/2,L),T.absarc(P,L,w,0,Math.PI/2,!1),T.lineTo(-P,v/2),T.absarc(-P,L,w,Math.PI/2,Math.PI,!1),T.lineTo(-D/2,-L),T.absarc(-P,-L,w,Math.PI,Math.PI*1.5,!1);let F=new bn(T,{depth:C,bevelEnabled:!0,bevelSize:Math.min(.04,C*.3),bevelThickness:Math.min(.04,C*.3),bevelSegments:2,curveSegments:4});F.rotateX(-Math.PI/2),F.translate(E,I-C/2,R),p(A,F)},y=(A,E,I,R,D,C,v,w=12)=>{let T=new ae(D,D,C,w);v==="x"?T.rotateZ(Math.PI/2):v==="z"&&T.rotateX(Math.PI/2),T.translate(E,I,R),p(A,T)},x=(A,E,I,R,D)=>{let C=[],v=[],w=[];for(let j=0;j<E;j++)for(let _t=0;_t<A;_t++){let q=I(_t,j);C.push(q[0],q[1],q[2]),v.push(q[3],q[4])}for(let j=0;j+1<E;j++)for(let _t=0;_t+1<A;_t++){let q=j*A+_t,lt=q+1,W=q+A,we=W+1;w.push(q,lt,we,q,we,W)}let T=new kt;T.setAttribute("position",new yt(C,3)),T.setAttribute("uv",new yt(v,2)),T.setIndex(w),T.computeVertexNormals();let P=0,L=T.attributes.normal,F=T.attributes.position,B=new N,K=new N;for(let j=0;j<L.count;j++)B.fromBufferAttribute(F,j),K.fromBufferAttribute(L,j),P+=Math.sign(D(B,K));if(P<0){for(let j=0;j<w.length;j+=3){let _t=w[j+1];w[j+1]=w[j+2],w[j+2]=_t}T.setIndex(w),T.computeVertexNormals()}p(R,T)},_=zd(r,t),g=ct(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),b=(A,E,I)=>I>0&&t?o+Fl(r,A,E):I*o;{let A=[0];for(let R=1;R<n.length;R++)A.push(A[R-1]+Math.hypot(n[R][0]-n[R-1][0],n[R][1]-n[R-1][1]));let E=n.findIndex(R=>R[1]>=c-.01),I=4;for(let R of[1,-1])for(let[D,C,v]of[[0,E,_],[E,n.length-1,g]])x(I+1,C-D+1,(w,T)=>{let P=n[D+T],L=w/I,F=L<=0?b(P[0],P[1],-1):L>=1?b(P[0],P[1],1):-o+a*L;return[R*P[0],P[1],F,Math.min(1,F/s+.5),A[D+T]/i]},v,(w,T)=>T.x*w.x+T.y*(w.y-2))}let M=ct(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),S=kd(r);for(let A of[-1,1]){let E=t&&A>0;if(E&&r==="nex"){let R=[];for(let[v,w]of n){let T=[];for(let P=0;P<=36;P++){let L=-v*Math.cos(Math.PI*P/36);T.push([L,w,b(L,w,1)])}R.push(T)}let D=R.map(v=>{let w=[0];for(let T=1;T<v.length;T++)w.push(w[T-1]+Math.hypot(v[T][0]-v[T-1][0],v[T][2]-v[T-1][2]));return w.map(T=>T/w[w.length-1])});x(37,n.length,(v,w)=>{let T=R[w][v];return[T[0],T[1],T[2],D[w][v],(T[1]-.95)/2.75]},S,(v,w)=>w.z*.3+w.x*Math.sign(v.x)*.7+w.y*.2);let C=ct(5593436,{rough:.55,metal:.3});x(37,2,(v,w)=>{let T=-n[0][0]*.94*Math.cos(Math.PI*v/36);return[T,w?1:.42,o+Math.max(.05,Fl(r,T,1)-.08-(1-w)*.25),0,0]},C,(v,w)=>w.z+w.x*Math.sign(v.x))}else if(E){x(23,n.length,(D,C)=>{let[v,w]=n[C],T=v*(-1+2*D/22);return[T,w,b(T,w,1),T/(2*u)+.5,(w-.95)/2.75]},S,(D,C)=>C.z);let R=ct(2763822,{rough:.6,metal:.4});l?(x(23,2,(D,C)=>{let v=n[0][0]*.92*(-1+2*D/22);return[v,C?1:.42,b(v,1,1)-.06-(1-C)*.05,0,0]},R,(D,C)=>C.z),h(ct(3815478,{rough:.5,metal:.6}),0,.78,o+.55,.28,.2,.5)):(h(R,0,.6,o+.12,2.4,.5,.1,.3),h(ct(3815478,{rough:.5,metal:.6}),0,.82,o+.35,.3,.22,.55));for(let D of[-1,1])h(ct(1118481),D*.55,2.12,b(D*.55,2.12,1)+.02,.03,.5,.02)}else{let I=[...e.map(([T,P])=>[-T,P]),...[...e].reverse().map(([T,P])=>[T,P])];I.push(I[0]);let R=[],D=[],C=0,v=2.2;for(let T=0;T+1<I.length;T++){let P=I[T],L=I[T+1],F=[P,L,[C,v]],B=A>0?[0,1,2]:[0,2,1];for(let K of B){let j=F[K];R.push(j[0],j[1],A*o),D.push(0,0)}}for(let T=0;T<R.length;T+=9){let P=R[T+3]-R[T],L=R[T+4]-R[T+1],F=R[T+6]-R[T],B=R[T+7]-R[T+1];if((P*B-L*F)*A<0)for(let K=0;K<3;K++){let j=R[T+3+K];R[T+3+K]=R[T+6+K],R[T+6+K]=j}}let w=new kt;w.setAttribute("position",new yt(R,3)),w.setAttribute("uv",new yt(D,2)),w.computeVertexNormals(),p(M,w),h(ct(1842462,{rough:.9}),0,2,A*(o+.12),1.05,2.05,.24);for(let T=0;T<4;T++)h(ct(2895150,{rough:.8}),0,2,A*(o+.03+T*.055),1.09,2.09,.015)}}{let A=e[e.length-1][1];if(l){let E=ct(8224897,{rough:.6,metal:.2}),I=ct(6975089,{rough:.6,metal:.3});for(let R of[-4.4,4.4]){m(E,0,A+.08,R,1.9,.16,3.3,.35);for(let D=-5;D<=5;D++)h(I,0,A+.165,R+D*.26,1.4,.01,.07)}}else{let E=ct(12172736,{rough:.45,metal:.55}),I=ct(4869713,{rough:.6,metal:.4});for(let R of[-4.6,4.6]){m(E,0,A+.14,R,1.9,.28,2.6,.2);for(let D of[-1,1])y(I,D*.45,A+.29,R,.32,.03,"y",16)}}for(let E of[-1,1])h(ct(7238261,{rough:.5,metal:.6}),E*(e[5][0]-.02),c,0,.05,.05,a);if(!l&&!t&&r!=="nex"){let E=ct(3948353,{rough:.5,metal:.6}),I=ct(14078664,{rough:.4}),R=1.2;for(let v of[-1,1])y(I,v*.5,A+.12,R,.08,.22,"y",8);h(E,0,A+.26,R,1.2,.06,.6);let D=(v,w,T,P,L,F,B)=>{let K=new N(v,w,T),j=new N(P,L,F),_t=K.distanceTo(j),q=new ae(B,B,_t,6);q.applyQuaternion(new ye().setFromUnitVectors(new N(0,1,0),j.clone().sub(K).normalize())),q.translate((v+P)/2,(w+L)/2,(T+F)/2),p(E,q)},C=4.95;D(0,A+.3,R-.3,0,A+.85,R+.9,.05),D(0,A+.85,R+.9,0,C-.05,R-.2,.035),h(E,0,C,R-.2,1.8,.05,.1),h(E,0,C-.06,R-.2,1.4,.04,.3)}}{let A=ct(1513498,{rough:.85}),E=ct(5001041,{rough:.6,metal:.4}),I=ct(2763564,{rough:.7,metal:.3});h(A,0,.94,0,2.5,.1,a-6.4);let R=te(r.length*3+(t?1:0));for(let D=-o+4.6;D<o-4.6;){let C=.8+R()*1.8,v=(R()<.5?-1:1)*(.55+R()*.35);h(R()<.5?E:I,v,.68,D+C/2,.7+R()*.4,.45+R()*.15,C),D+=C+.2+R()*.6}if(l&&h(ct(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,a-5.6),r==="nex")for(let D of[-1,1])h(ct(6119780,{rough:.6,metal:.3}),D*(e[0][0]-.06),.72,0,.04,.5,a-6.2)}{let A=ct(2960169,{rough:.6,metal:.5}),E=ct(3814448,{rough:.4,metal:.7}),I=ct(10131606,{rough:.25,metal:.9}),R=ct(4867908,{rough:.5,metal:.5}),D=l?.7175:.5335;for(let C of[-o+2.6,o-2.6]){for(let v of[-1,1]){h(A,v*(D+.3),.62,C,.14,.22,2.5);for(let w of[-1.05,1.05])h(A,v*(D+.3),.46,C+w,.2,.24,.36),y(R,v*(D+.3),.66,C+w,.09,.22,"y",8),y(E,v*(D+.02),.43,C+w,.43,.1,"x",18),y(I,v*D,.43,C+w,.43,.04,"x",18);l&&(h(A,v*1.25,.45,C,.5,.08,.35),h(ct(5920336,{rough:.5,metal:.6}),v*1.45,.22,C,.3,.05,.4))}for(let v of[-1.05,1.05])y(A,0,.43,C+v,.08,2*D,"x",8);h(A,0,.78,C,2,.16,.5)}}for(let[A,E]of f){let I=Xe(E.map(R=>{let D=R.clone();for(let C of Object.keys(D.attributes))C!=="position"&&C!=="normal"&&C!=="uv"&&D.deleteAttribute(C);return D}),!1);I&&d.add(new Xt(I,A))}return d.traverse(A=>{A instanceof Xt&&(A.castShadow=!0,A.receiveShadow=!0)}),{name:r+(t?"_cab":""),kind:r,cab:t,len:s,group:d}}function Gd(r,t,e,n,i,s,a,o=22){let l=n*n/(2*i),c=n/i;return u=>{let d=u-s;if(d<-c){let m=t-l+(d+c)*n;return m<r?null:m}if(d<0){let m=d+c;return t-l+n*m-.5*i*m*m}if(d<a)return t;let f=d-a,p=o/i,h=f<p?t+.5*i*f*f:t+.5*i*p*p+o*(f-p);return h>e?null:h}}function Hl(r){let e=l=>c=>r.railY(l.at(c).x,l.at(c).z),n=l=>l.reversed(),i=(l,c,u,d,f=0)=>(d>0?u:l.len-u)+c*20.5/2+f,s=[],a=r.tracks,o=(l,c,u,d,f,p,h=0)=>{let m=a[c],y=r.mids[c],x=u>0?m:n(m),_=i(m,d,y,u,h),g=l==="rapid"?25:16,b=l==="rapid"?25:22;s.push({kind:l,path:x,y:e(x),cars:d,len:20,gap:.5,head:Gd(80,_,x.len-40,g,.9,f,p,b)})};o("rapid",2,-1,15,36,36),o("local",1,1,10,30,30),o("rapid",3,1,15,62,24),o("local",0,-1,10,55,30);for(let l of[...s]){let c=l.head,u=l.kind==="rapid"?11:l.cars,d=l.kind==="rapid"?(l.path===a[3]?1:-1)*4*20.5/2:0;s.push({...l,cars:u,head:f=>{let p=c(f-120);return p===null?null:p+d}})}for(let l of Hd){let c=a[3],u=Vd,d=12,f=2*Wl,p=d*20.5+f,h=r.mids[3];s.push({kind:"nex",path:c,y:e(c),cars:d,len:20,gap:.5,split:6,splitGap:f,head:m=>{let y=h+u*(m-l);return y<80||y-p>c.len+50?null:y}})}return{runs:s,period:240}}var Vd=33.3,Hd=[18,132],Wl=3.4;function Xl(r,t){let e=[];for(let n of r.runs){let i=(t%r.period+r.period)%r.period;for(let s of[i-r.period,i,i+r.period]){let a=n.head(s);if(a!==null)for(let o=0;o<n.cars;o++){let l=a-o*(n.len+n.gap)-(n.split&&o>=n.split?n.splitGap:0)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),f=n.y(l),p=n.y(c),h=new N((u.x+d.x)/2,(f+p)/2,(u.z+d.z)/2),m=new N(u.x-d.x,f-p,u.z-d.z).normalize(),y=new N().crossVectors(m,new N(0,1,0)).normalize(),x=new N().crossVectors(y,m),_=new zt().makeBasis(y.multiplyScalar(-1),x,m).setPosition(h),g=o===0||o===n.cars-1||!!n.split&&(o===n.split-1||o===n.split);(o===n.cars-1||!!n.split&&o===n.split-1)&&_.multiply(new zt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:g,front:o===0,m:_})}}}return e}function Wd(r){return(t,e,n=0)=>{let i=xe(t,e);if(i.u<Oi[0]-20||i.u>Oi[1]+20)return!1;let s=r.vAt(0,i.u);return s!==s?!1:i.v>s-3.6-n&&i.v<s+50+n}}function Xd(r,t,e){let n=r.roads.filter(o=>Qr[o.k]&&!o.bridge).map(o=>({w:Qr[o.k],g:o.g})),i=(o,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let f=c[d-1][0],p=c[d-1][1],h=c[d][0]-f,m=c[d][1]-p,y=h*h+m*m||1,x=Math.max(0,Math.min(1,((o-f)*h+(l-p)*m)/y));u=Math.min(u,Math.hypot(o-f-h*x,l-p-m*x))}return u},s=(o,l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){let[p,h]=c[d],[m,y]=c[f];h>l!=y>l&&o<(m-p)*(l-h)/(y-h)+p&&(u=!u)}return u},a=e.filter(o=>Math.hypot(o.g[0][0],o.g[0][1])<900);return(o,l,c)=>{if(t(o,l,c+1))return!1;for(let u of n)if(i(o,l,u.g)<u.w/2+c)return!1;for(let u of a)if(Math.abs(u.g[0][0]-o)<150&&Math.abs(u.g[0][1]-l)<150&&s(o,l,u.g))return!1;return!0}}async function ql(r,t=()=>{},e={}){tl("summer");let[n,i,s,a,o,l]=await Promise.all([r.bin("dem_near.bin"),r.bin("dem_far.bin"),r.json("osm.json"),r.json("plateau.json"),r.image("photo_near.jpg"),r.image("photo_far.jpg")]);await el(r.texture,e.normals),Ni.length=0,Yr.length=0,Mo(!0),await t("data");let c=new Jr(wo(n),wo(i)),u=xl(s),d=Wd(u);c.flatten(()=>!1),c.override=(x,_,g)=>d(x,_,6)?Nn:g;let f=new re;f.add(ul(c,Ao(o,640,c),Ao(l,3e3,c),e.detail??1)),await t("ground"),f.add(vl(u)),f.add(Al(u)),await t("rail");let p=(x,_)=>d(x,_,0),h=a.buildings.map((x,_)=>({id:-1-_,key:x.id,g:x.g,h:x.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));Mo(!1),f.add(Ll(h,c,p,{radius:1400,keep:()=>!0})),f.add(Dl(s,c,Xd(s,d,h))),f.add(Nl(s,u,c,(x,_)=>d(x,_,0))),await t("town");let m=Hl(u),y=[];for(let x of["local","rapid","nex"])for(let _ of[!1,!0])y.push(Vl(x,_));return{world:f,ground:c,lines:u,models:y,timetable:m,walkways:[...Ni],obstacles:[...Yr]}}function Yl(){let r=pl,t=Math.cos(r.yaw),e=Math.sin(r.yaw);return{spawn:[r.x,r.z,Math.atan2(-t,-e),r.pitch],view:[ce.x,ce.z,r.y,r.fov],region:[-420,-380,420,380,-1e9]}}function $l(r,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let s=r.findIndex(o=>o.kind===n.kind&&o.cab===n.cab),a=n.m.elements;e[i*13]=s;for(let o=0;o<3;o++)for(let l=0;l<4;l++)e[i*13+1+o*4+l]=a[l*4+o]}),e}var qd=Number(globalThis.process?.env?.MAX_TEX??2048);function Zl(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Kl(r){let t=r.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Zl(e,n);return i.getContext("2d").drawImage(t,0,0),Kl(Object.assign(Object.create(r),{image:i}))}if(t.getContext){let i=1,s=Math.max(qd,r.userData?.maxTex??0);for(;Math.max(e*i,n*i)>s;)i/=2;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=Zl(a,o);let u=l.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,a,o)}let c=l.getContext("2d").getImageData(0,0,a,o).data;return{w:a,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(t.data){let i=t.data,s=e*n,a=i.length/s,o=new Uint8Array(s*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<s;u++)for(let d=0;d<4;d++){let f=d<a?i[u*a+d]*l:d===3?255:a===1?i[u*a]*l:0;o[u*4+d]=Math.max(0,Math.min(255,Math.round(f)))}let c=new Uint8Array(s*4);for(let u=0;u<n;u++)c.set(o.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:c}}return console.warn("unreadable texture",r.name),null}async function Jl(r,t,e,n){let i=new Map,s=new Map,a=[],o=Object.keys(r);e.begin(o);let l=0,c=0;function u(g){if(!g)return-1;if(i.has(g))return i.get(g);let b=Kl(g);if(!b)return i.set(g,-1),-1;let M=g.image,S=(g.wrapS===_e?1:0)|(g.wrapT===_e?2:0)|(g.colorSpace===Wt?4:0)|(M.getContext?g.flipY?8:0:8);return e.texture(b.w,b.h,S,g.name||g.userData.surface||"",b.data),i.set(g,l),l++}function d(g){if(s.has(g))return s.get(g);let b=g,M=b.color??new Et(1,1,1),S=b.emissive?b.emissive.clone().multiplyScalar(b.emissiveIntensity??1):new Et(0,0,0),A=new Int32Array([u(b.map),u(b.emissiveMap),u(b.alphaMap)]),E=new Float32Array([M.r,M.g,M.b,S.r,S.g,S.b,b.roughness??1,b.metalness??0,b.opacity??1,b.alphaTest??0]),I=(b.transparent?1:0)|(b.side===Ie?2:0)|(b.side===Wr?4:0)|(b.vertexColors?8:0)|(g instanceof Ln?16:0)|(b.depthWrite===!1?32:0)|(b.blending===Qs?64:0);return e.material(E,A,I,JSON.stringify({type:g.type,name:g.name,...g.userData})),s.set(g,c),c++}let f=new Set;o.forEach((g,b)=>{let M=r[g];M.updateMatrixWorld(!0),M.traverseVisible(S=>{if(!(S instanceof Xt)||S instanceof Mi)return;if(Array.isArray(S.material)){f.add("multi-material "+S.name);return}!(S.material instanceof se)&&!(S.material instanceof Ln)&&f.add(S.material.type+" "+(S.material.name||S.name));let A=S instanceof ti?S.count:1;for(let E=0;E<A;E++)a.push({era:b,mesh:S,instance:S instanceof ti?E:-1})})});for(let g of f)console.warn("material kept as plain colour:",g);let p=new zt,h=new zt,m=new It,y=new N,x=new Et,_=0;if(globalThis.process?.env?.GEOSTATS){let g=new Map;for(let{mesh:b}of a){let M=b.geometry,S=M.attributes.position;if(!S)continue;let A=b.material,E=A.name||(A.vertexColors?"vc ":"")+(A.map?.name||A.map?.image?.width||"")+" #"+(A.color?.getHexString?.()??"")+(A.userData?.organic?" org":"")+(A.alphaTest?" cut":"");M.computeBoundingSphere();let I=M.boundingSphere.center.clone().applyMatrix4(b.matrixWorld),R=Math.hypot(I.x-10,I.z+8),D=R<150?0:R<300?1:R<600?2:3,C=g.get(E);C||(C=[0,0,0,0],g.set(E,C)),C[D]+=S.count}for(let[b,M]of[...g].sort((S,A)=>A[1].reduce((E,I)=>E+I)-S[1].reduce((E,I)=>E+I)).slice(0,30))console.log("geo",b.padEnd(28),M.map(S=>(S/1e3).toFixed(0)+"k").join(" "))}for(let{era:g,mesh:b,instance:M}of a){let S=b.geometry,A=S.attributes.position;if(!A)continue;S.attributes.normal||S.computeVertexNormals();let E=S.attributes.normal,I=S.attributes.uv,R=S.attributes.color,D=S.attributes.emissiveGain;p.copy(b.matrixWorld);let C=null;if(M>=0){let q=b;q.getMatrixAt(M,h),p.multiply(h),q.instanceColor&&(q.getColorAt(M,x),C=x)}m.getNormalMatrix(p);let v=A.count,w=S.index,T=w?w.count:v,P=d(b.material),L=new Float32Array(v*3),F=new Float32Array(v*3);for(let q=0;q<v;q++)y.fromBufferAttribute(A,q).applyMatrix4(p).toArray(L,q*3),y.fromBufferAttribute(E,q).applyNormalMatrix(m).toArray(F,q*3);let B=null,K=null,j=null;if(I){B=new Float32Array(v*2);for(let q=0;q<v;q++)B[q*2]=I.getX(q),B[q*2+1]=I.getY(q)}if(R||C){K=new Float32Array(v*3);for(let q=0;q<v;q++)K[q*3]=R?R.getX(q):1,K[q*3+1]=R?R.getY(q):1,K[q*3+2]=R?R.getZ(q):1,C&&(K[q*3]*=C.r,K[q*3+1]*=C.g,K[q*3+2]*=C.b)}if(D){j=new Float32Array(v);for(let q=0;q<v;q++)j[q]=D.getX(q)}let _t=new Uint32Array(T);for(let q=0;q<T;q++)_t[q]=w?w.getX(q):q;if(p.determinant()<0)for(let q=0;q<T;q+=3){let lt=_t[q+1];_t[q+1]=_t[q+2],_t[q+2]=lt}await e.mesh({era:g,material:P,pos:L,nrm:F,uv:B,col:K,gain:j,idx:_t}),n&&await n(++_,a.length)}for(let g of t.obstacles)e.obstacle(g);for(let g of t.walkways)e.walkway(g);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var zi={path:""};async function jl(r){let t=await fetch(zi.path+"textures/"+r+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+r+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new We(n);return i.name=r,i.colorSpace=r.endsWith("_nor")?Di:Wt,i.anisotropy=8,i.wrapS=i.wrapT=_e,i.needsUpdate=!0,i}var Ql={bin:async r=>{let t=await fetch(zi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.arrayBuffer()},json:async r=>{let t=await fetch(zi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.json()},image:async r=>{let t=await fetch(zi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:jl};var zo=null;function rc(){return zo.wasmMemory?.buffer??zo.HEAPU8.buffer}var ts=null,es=null;function Vi(){let r=rc();return(!ts||ts.buffer!==r)&&(ts=new Uint8Array(r)),ts}function tc(){let r=rc();return(!es||es.buffer!==r)&&(es=new Float32Array(r)),es}var Fe=r=>document.getElementById(r),ko=document.getElementById("stage");function ec(){let r=document,t=ko;r.fullscreenElement||r.webkitFullscreenElement?(r.exitFullscreen||r.webkitExitFullscreen).call(r):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var En=new URLSearchParams(location.search),ns=["overcast","clear"],Bn=ns.includes(En.get("sky")??"")?En.get("sky"):"clear",Hi=Bn==="clear"?"clear":"day",nc=[Hi],Yd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},sc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},$d=Hi,oc=Fe("status"),Zd=Fe("bar");function On(r,t){Zd.style.width=Math.round(r)+"%",t&&(oc.textContent=t)}var ki=()=>new Promise(r=>setTimeout(r,0));async function Bo(r){let t=await fetch(r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return new Uint8Array(await t.arrayBuffer())}var Go=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Vi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=sc[e];if(!i)return;let s=this.put(this.skies[e]);this.M._tp_sky(n,s,this.skies[e].length,i[1]),this.M._free(s)})}texture(t,e,n,i,s){let a=this.put(s);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,a]),this.M._free(a)}material(t,e,n,i){let s=this.put(t),a=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[s,a,n,i]),this.M._free(s),this.M._free(a)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Kd(){On(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[r,...t]=await Promise.all([createShinkoiwa(),...nc.map(p=>Bo(sc[p][0]))]);zo=r,r._tp_threads(SHINKOIWA_THREADS),On(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await ki();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u9AD8\u67B6\u3068\u99C5",town:"\u753A\u3068\u6728"},{world:i,models:s,timetable:a,walkways:o,obstacles:l}=await ql(Ql,async p=>{let h=e.indexOf(p);On(5+(h+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[p]??p)),await ki()}),c={[Hi]:i};for(let p of s)c["car:"+p.name]=p.group;is={models:s,timetable:a},On(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await ki();let u={};nc.forEach((p,h)=>u[p]=t[h]);let d=new Go(r,u),f=performance.now();await Jl(c,{obstacles:l,walkways:o,layout:Yl()},d,async(p,h)=>{performance.now()-f>60&&(On(42+40*p/h),f=performance.now(),await ki())});try{let[p,h,m]=await Promise.all([fetch(`data/clouds_${Bn}.json`).then(E=>E.json()),fetch(`data/clouds_${Bn}.webp`).then(E=>E.blob()).then(E=>createImageBitmap(E)),Bo(`data/clouds_${Bn}_clear.bin`)]),y=p.w,x=p.h,_=document.createElement("canvas");_.width=y,_.height=2*x;let g=_.getContext("2d",{willReadFrequently:!0});g.drawImage(h,0,0);let b=g.getImageData(0,0,y,2*x).data,M=new Uint8Array(y*x*4);for(let E=0;E<y*x;E++){let I=E*4;M[I]=b[I],M[I+1]=b[I+1],M[I+2]=b[I+2],M[I+3]=b[(y*x+E)*4]}let S=r._malloc(M.length),A=r._malloc(m.length);Vi().set(M,S),Vi().set(m,A),r.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Hi,S,y,x,p.e0,p.e1,p.scale,A,m.length]),r._free(S),r._free(A)}catch(p){console.warn("no clouds",p)}try{let p=await Bo(`data/gi_${Bn}.bin`),h=r._malloc(p.length);Vi().set(p,h),r._tp_gi(h,p.length),r._free(h)}catch(p){console.warn("no gi.bin",p)}On(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await ki(),r.ccall("tp_finish",null,["string"],[$d]),On(100,""),Jd(r)}var is=null,Gi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function ic(){let r=new URLSearchParams(location.search),t=ns[(ns.indexOf(Bn)+1)%ns.length];t==="clear"?r.delete("sky"):r.set("sky",t),location.search=r.toString()}function Jd(r){let t=Fe("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),s=!1;navigator.gpu?.requestAdapter().then(P=>{s=!!P},()=>{});let a=Fe("engine"),o=0;document.body.classList.add("ready");let l=Fe("info"),c=[.25,.33,.4,.5,.6,.75,1],u=Number(En.get("scale")??0)||.5,d=0,f=!En.get("scale"),p=(()=>{try{return localStorage.getItem("shinkoiwa_quality")}catch{return null}})(),h=En.has("quality")?En.get("quality")!=="0":p!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),y=-1e9,x=.5,_=new Set;function g(P){h=P,u=P?m():x,d=performance.now();try{localStorage.setItem("shinkoiwa_quality",P?"1":"0")}catch{}Fe("quality").textContent=P?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}g(h),Fe("quality").addEventListener("click",P=>{P.stopPropagation(),g(!h)}),Fe("season").textContent=Bn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Fe("season").addEventListener("click",P=>{P.stopPropagation(),ic()});let b=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",P=>{b.has(P.code)&&!P.metaKey&&!P.ctrlKey&&!P.altKey&&_.add(P.code)}),window.addEventListener("keyup",P=>_.delete(P.code)),window.addEventListener("blur",()=>_.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(y=performance.now())}),window.addEventListener("pointermove",P=>{P.pointerType!=="mouse"&&(y=performance.now())});let M=En.get("perf")==="1";l.hidden=!M;let S=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",S),Fe("help").addEventListener("click",S),window.addEventListener("mousemove",P=>{document.pointerLockElement===t&&r._tp_look(P.movementX,P.movementY)}),window.addEventListener("keydown",P=>{if(!(P.metaKey||P.ctrlKey||P.altKey)){if(P.code in Gi){P.preventDefault(),r._tp_key(Gi[P.code],1);return}P.repeat||(P.code==="KeyT"?D=0:P.code==="KeyR"?r._tp_restart():P.code==="KeyH"?document.body.classList.toggle("help"):P.code==="KeyF"?ec():P.code==="KeyP"?(M=!M,l.hidden=!M):P.code==="KeyG"?g(!h):P.code==="KeyY"?ic():P.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",P=>{P.code in Gi&&r._tp_key(Gi[P.code],0)}),window.addEventListener("blur",()=>{for(let P of Object.values(Gi))r._tp_key(P,0)}),Fe("full").addEventListener("click",P=>{P.stopPropagation(),ec()});let A=new Map;t.addEventListener("pointerdown",P=>{P.pointerType!=="mouse"&&(A.set(P.pointerId,{x:P.clientX,y:P.clientY}),document.body.classList.remove("help"),A.size>=2&&r._tp_key(0,1))}),t.addEventListener("pointermove",P=>{let L=A.get(P.pointerId);L&&(r._tp_look((P.clientX-L.x)*1.6,(P.clientY-L.y)*1.6),L.x=P.clientX,L.y=P.clientY)});let E=P=>{A.delete(P.pointerId),A.size<2&&r._tp_key(0,0)};t.addEventListener("pointerup",E),t.addEventListener("pointercancel",E);let I=performance.now(),R=40,D=Number(En.get("tt")??0),C=0,v=0,w=null;function T(P){let L=Math.min(.072,(P-I)/1e3);I=P,_.size&&(y=P),h&&(u=P-y<400?x:m());let F=Math.max(1,Math.round(ko.clientWidth*u)),B=Math.max(1,Math.round(ko.clientHeight*u));(t.width!==F||t.height!==B)&&(t.width=F,t.height=B);let K=performance.now();if(D+=L,is){let W=$l(is.models,Xl(is.timetable,D));W.byteLength>v&&(C&&r._free(C),v=W.byteLength+1024,C=r._malloc(v)),tc().set(W,C>>2),r._tp_cars(C,W.length/13)}let j=r._tp_frame(L,F,B);(!w||w.width!==F||w.height!==B)&&(w=new ImageData(F,B)),w.data.set(Vi().subarray(j,j+F*B*4)),e.putImageData(w,0,0);let _t=performance.now()-K;if(R=R*.9+_t*.1,f&&!h&&P-d>1500){let W=c.indexOf(u);R>42&&W>0?(u=c[W-1],d=P):R<20&&W<c.length-1&&(u=c[W+1],d=P),x=u}let q=r._tp_info()>>2,lt=tc();M&&(l.textContent=`${F}x${B}  ${R.toFixed(1)} ms  ${SHINKOIWA_THREADS} threads  ${lt[q+1]} clusters  ${lt[q+2]} tris  ${(lt[q+3]/1e3).toFixed(0)}k px  x ${lt[q+4].toFixed(2)} y ${lt[q+10].toFixed(2)} z ${lt[q+5].toFixed(2)}  scene ${lt[q+9].toFixed(2)}M tris`),P-o>500&&(o=P,a.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${SHINKOIWA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${h?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${F}\xD7${B} ${R.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${s?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Fe("year").textContent=Yd[Hi]??"",requestAnimationFrame(T)}requestAnimationFrame(T)}Kd().catch(r=>{console.error(r),oc.textContent="\u30A8\u30E9\u30FC: "+(r?.message??r),document.body.classList.add("failed")});})();
