(()=>{var ac=Object.defineProperty;var lc=(s,t,e)=>t in s?ac(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Ze=(s,t,e)=>lc(s,typeof t!="symbol"?t+"":t,e);var va=1;var Ma=3,Ii=0,Wr=1,Ie=2;var Sa=1,Qs=2;var Ta=100;var wa=204,Aa=205;var Cs=0,Ps=1,Is=2,xr=3,Ls=4,Ds=5,Ns=6,Us=7,to=0,Ea=1,Ra=2;var eo=1,no=2,io=3,ro=4,so=5,oo=6,ao=7,Fs="attached",Ca="detached",lo=300;var Pa=302;var _e=1e3,di=1001,Os=1002,Bs=1003;var Xr=1006;var Ia=1008;var La=1009;var co=1015;var Da=1023;var Na=1028;var _i=2300,_r=2301,dr=2302,zs=2303,ks=2400,Gs=2401,Vs=2402;var Ua=0;var Li="",Wt="srgb",Hs="srgb-linear",Ws="linear",pr="srgb";var mr=7680;var Fa=519;var Oa=35044;var pi=2e3,Xs=2001;function cc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function uc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Xo={},yr=null;function Ba(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=Ba(s);let t="THREE."+s.shift();if(yr)yr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=Ba(s);let t="THREE."+s.shift();if(yr)yr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function gr(...s){let t=s.join(" ");t in Xo||(Xo[t]=!0,Qt(...s))}var hc={[Cs]:Cs,[Is]:Ns,[Ls]:Ls,[xr]:Ds,[Ps]:Ps,[Ns]:Is,[Us]:Us,[Ds]:xr},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jd=Math.PI/180,fc=180/Math.PI;function ei(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pe[s&255]+pe[s>>8&255]+pe[s>>16&255]+pe[s>>24&255]+"-"+pe[t&255]+pe[t>>8&255]+"-"+pe[t>>16&15|64]+pe[t>>24&255]+"-"+pe[e&63|128]+pe[e>>8&255]+"-"+pe[e>>16&255]+pe[e>>24&255]+pe[n&255]+pe[n>>8&255]+pe[n>>16&255]+pe[n>>24&255]).toLowerCase()}function Lt(s,t,e){return Math.max(t,Math.min(e,s))}function dc(s,t){return(s%t+t)%t}function rs(s,t,e){return(1-e)*s+e*t}function uo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pc(s,t){if(t.constructor===Float32Array)return s;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function mc(s,t){if(t.constructor===Float32Array)return s;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var mo=class mo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mo.prototype.isVector2=!0;var gt=mo,ye=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[a+0],p=r[a+1],h=r[a+2],m=r[a+3];if(d!==m||l!==f||c!==p||u!==h){let _=l*f+c*p+u*h+d*m;_<0&&(f=-f,p=-p,h=-h,m=-m,_=-_);let x=1-o;if(_<.9995){let b=Math.acos(_),g=Math.sin(b);x=Math.sin(x*b)/g,o=Math.sin(o*b)/g,l=l*x+f*o,c=c*x+p*o,u=u*x+h*o,d=d*x+m*o}else{l=l*x+f*o,c=c*x+p*o,u=u*x+h*o,d=d*x+m*o;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],f=r[a+1],p=r[a+2],h=r[a+3];return t[e]=o*h+u*d+l*p-c*f,t[e+1]=l*h+u*f+c*d-o*p,t[e+2]=c*h+u*p+o*f-l*d,t[e+3]=u*h-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),h=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"YXZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"ZXY":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"ZYX":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"YZX":this._x=f*u*d+c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d-f*p*h;break;case"XZY":this._x=f*u*d-c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d+f*p*h;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},go=class go{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ss.copy(this).projectOnVector(t),this.sub(ss)}reflect(t){return this.sub(ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};go.prototype.isVector3=!0;var D=go,ss=new D,qo=new ye,xo=class xo{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],h=n[8],m=i[0],_=i[3],x=i[6],b=i[1],g=i[4],y=i[7],S=i[2],T=i[5],w=i[8];return r[0]=a*m+o*b+l*S,r[3]=a*_+o*g+l*T,r[6]=a*x+o*y+l*w,r[1]=c*m+u*b+d*S,r[4]=c*_+u*g+d*T,r[7]=c*x+u*y+d*w,r[2]=f*m+p*b+h*S,r[5]=f*_+p*g+h*T,r[8]=f*x+p*y+h*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,h=e*d+n*f+i*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=d*m,t[1]=(i*c-u*n)*m,t[2]=(o*n-i*a)*m,t[3]=f*m,t[4]=(u*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=p*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(os.makeScale(t,e)),this}rotate(t){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(os.makeRotation(-t)),this}translate(t,e){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(os.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xo.prototype.isMatrix3=!0;var It=xo,os=new It,Yo=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$o=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gc(){let s={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pr&&(i.r=en(i.r),i.g=en(i.g),i.b=en(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pr&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hs]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:Yo,fromXYZ:$o,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:Yo,fromXYZ:$o,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),s}var Ne=gc();function en(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bn,br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bn===void 0&&(Bn=qs("canvas")),Bn.width=t.width,Bn.height=t.height;let i=Bn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Bn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=en(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(en(e[n]/255)*255):e[n]=en(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xc=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(as(i[a].image)):r.push(as(i[a]))}else r=as(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function as(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?br.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var _c=0,ls=new D,He=class s extends _n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=di,i=di,r=Xr,a=Ia,o=Da,l=La,c=s.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ei(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ls).x}get height(){return this.source.getSize(ls).y}get depth(){return this.source.getSize(ls).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _e:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Os:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _e:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Os:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=lo;He.DEFAULT_ANISOTROPY=1;var _o=class _o{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],h=l[9],m=l[2],_=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-m)<.01&&Math.abs(h-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+m)<.1&&Math.abs(h+_)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,y=(p+1)/2,S=(x+1)/2,T=(u+f)/4,w=(d+m)/4,E=(h+_)/4;return g>y&&g>S?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=T/n,r=w/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=E/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=E/r),this.set(n,i,r,e),this}let b=Math.sqrt((_-h)*(_-h)+(d-m)*(d-m)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(_-h)/b,this.y=(d-m)/b,this.z=(f-u)/b,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this.w=Lt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this.w=Lt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_o.prototype.isVector4=!0;var ke=_o;var Hr=class Hr{constructor(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,_)}set(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=p,x[7]=h,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/zn.setFromMatrixColumn(t,0).length(),r=1/zn.setFromMatrixColumn(t,1).length(),a=1/zn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+h*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=h+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f+m*o,e[4]=h*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-h,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f-m*o,e[4]=-a*d,e[8]=h+p*o,e[1]=p+h*o,e[5]=a*u,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=h*c-p,e[8]=f*c+m,e[1]=l*d,e[5]=m*c+f,e[9]=p*c-h,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=m-f*d,e[8]=h*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+h,e[10]=f-m*d}else if(t.order==="XZY"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+m,e[5]=a*u,e[9]=p*d-h,e[2]=h*d-p,e[6]=o*u,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yc,t,bc)}lookAt(t,e,n){let i=this.elements;return Ee.subVectors(t,e),Ee.lengthSq()===0&&(Ee.z=1),Ee.normalize(),dn.crossVectors(n,Ee),dn.lengthSq()===0&&(Math.abs(n.z)===1?Ee.x+=1e-4:Ee.z+=1e-4,Ee.normalize(),dn.crossVectors(n,Ee)),dn.normalize(),qi.crossVectors(Ee,dn),i[0]=dn.x,i[4]=qi.x,i[8]=Ee.x,i[1]=dn.y,i[5]=qi.y,i[9]=Ee.y,i[2]=dn.z,i[6]=qi.z,i[10]=Ee.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],h=n[2],m=n[6],_=n[10],x=n[14],b=n[3],g=n[7],y=n[11],S=n[15],T=i[0],w=i[4],E=i[8],I=i[12],C=i[1],L=i[5],v=i[9],M=i[13],P=i[2],A=i[6],R=i[10],N=i[14],O=i[3],Y=i[7],nt=i[11],Q=i[15];return r[0]=a*T+o*C+l*P+c*O,r[4]=a*w+o*L+l*A+c*Y,r[8]=a*E+o*v+l*R+c*nt,r[12]=a*I+o*M+l*N+c*Q,r[1]=u*T+d*C+f*P+p*O,r[5]=u*w+d*L+f*A+p*Y,r[9]=u*E+d*v+f*R+p*nt,r[13]=u*I+d*M+f*N+p*Q,r[2]=h*T+m*C+_*P+x*O,r[6]=h*w+m*L+_*A+x*Y,r[10]=h*E+m*v+_*R+x*nt,r[14]=h*I+m*M+_*N+x*Q,r[3]=b*T+g*C+y*P+S*O,r[7]=b*w+g*L+y*A+S*Y,r[11]=b*E+g*v+y*R+S*nt,r[15]=b*I+g*M+y*N+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],h=t[3],m=t[7],_=t[11],x=t[15],b=l*p-c*f,g=o*p-c*d,y=o*f-l*d,S=a*p-c*u,T=a*f-l*u,w=a*d-o*u;return e*(m*b-_*g+x*y)-n*(h*b-_*S+x*T)+i*(h*g-m*S+x*w)-r*(h*y-m*T+_*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],h=t[12],m=t[13],_=t[14],x=t[15],b=e*o-n*a,g=e*l-i*a,y=e*c-r*a,S=n*l-i*o,T=n*c-r*o,w=i*c-r*l,E=u*m-d*h,I=u*_-f*h,C=u*x-p*h,L=d*_-f*m,v=d*x-p*m,M=f*x-p*_,P=b*M-g*v+y*L+S*C-T*I+w*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return t[0]=(o*M-l*v+c*L)*A,t[1]=(i*v-n*M-r*L)*A,t[2]=(m*w-_*T+x*S)*A,t[3]=(f*T-d*w-p*S)*A,t[4]=(l*C-a*M-c*I)*A,t[5]=(e*M-i*C+r*I)*A,t[6]=(_*y-h*w-x*g)*A,t[7]=(u*w-f*y+p*g)*A,t[8]=(a*v-o*C+c*E)*A,t[9]=(n*C-e*v-r*E)*A,t[10]=(h*T-m*y+x*b)*A,t[11]=(d*y-u*T-p*b)*A,t[12]=(o*I-a*L-l*E)*A,t[13]=(e*L-n*I+i*E)*A,t[14]=(m*g-h*S-_*b)*A,t[15]=(u*S-d*g+f*b)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,h=r*d,m=a*u,_=a*d,x=o*d,b=l*c,g=l*u,y=l*d,S=n.x,T=n.y,w=n.z;return i[0]=(1-(m+x))*S,i[1]=(p+y)*S,i[2]=(h-g)*S,i[3]=0,i[4]=(p-y)*T,i[5]=(1-(f+x))*T,i[6]=(_+b)*T,i[7]=0,i[8]=(h+g)*w,i[9]=(_-b)*w,i[10]=(1-(f+m))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zn.set(i[0],i[1],i[2]).length(),o=zn.set(i[4],i[5],i[6]).length(),l=zn.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Oe.copy(this);let c=1/a,u=1/o,d=1/l;return Oe.elements[0]*=c,Oe.elements[1]*=c,Oe.elements[2]*=c,Oe.elements[4]*=u,Oe.elements[5]*=u,Oe.elements[6]*=u,Oe.elements[8]*=d,Oe.elements[9]*=d,Oe.elements[10]*=d,e.setFromRotationMatrix(Oe),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),h,m;if(l)h=r/(a-r),m=a*r/(a-r);else if(o===pi)h=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xs)h=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=pi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),h,m;if(l)h=1/(a-r),m=a/(a-r);else if(o===pi)h=-2/(a-r),m=-(a+r)/(a-r);else if(o===Xs)h=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hr.prototype.isMatrix4=!0;var Bt=Hr,zn=new D,Oe=new Bt,yc=new D(0,0,0),bc=new D(1,1,1),dn=new D,qi=new D,Ee=new D,Zo=new Bt,Ko=new ye,nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ko.setFromEuler(this),this.setFromQuaternion(Ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vc=0,Jo=new D,kn=new ye,Ke=new Bt,Yi=new D,oi=new D,Mc=new D,Sc=new ye,jo=new D(1,0,0),Qo=new D(0,1,0),ta=new D(0,0,1),ea={type:"added"},Tc={type:"removed"},Gn={type:"childadded",child:null},cs={type:"childremoved",child:null},rn=class s extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new nn,n=new ye,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new It}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(jo,t)}rotateY(t){return this.rotateOnAxis(Qo,t)}rotateZ(t){return this.rotateOnAxis(ta,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jo,t)}translateY(t){return this.translateOnAxis(Qo,t)}translateZ(t){return this.translateOnAxis(ta,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ke.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yi.copy(t):Yi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ke.lookAt(oi,Yi,this.up):Ke.lookAt(Yi,oi,this.up),this.quaternion.setFromRotationMatrix(Ke),i&&(Ke.extractRotation(i.matrixWorld),kn.setFromRotationMatrix(Ke),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ea),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tc),cs.child=t,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ea),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,t,Mc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,Sc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),h=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new D(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var za={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function us(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=dc(t,1),e=Lt(e,0,1),n=Lt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=us(a,r,t+1/3),this.g=us(a,r,t),this.b=us(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wt){let n=za[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wt){return Ne.workingToColorSpace(me.copy(this),t),Math.round(Lt(me.r*255,0,255))*65536+Math.round(Lt(me.g*255,0,255))*256+Math.round(Lt(me.b*255,0,255))}getHexString(t=Wt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(me.copy(this),e);let n=me.r,i=me.g,r=me.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(me.copy(this),e),t.r=me.r,t.g=me.g,t.b=me.b,t}getStyle(t=Wt){Ne.workingToColorSpace(me.copy(this),t);let e=me.r,n=me.g,i=me.b;return t!==Wt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL($i);let n=rs(pn.h,$i.h,e),i=rs(pn.s,$i.s,e),r=rs(pn.l,$i.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new Et;Et.NAMES=za;var Be=new D,Je=new D,hs=new D,je=new D,Vn=new D,Hn=new D,na=new D,fs=new D,ds=new D,ps=new D,ms=new ke,gs=new ke,xs=new ke,xn=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Be.subVectors(i,e),Je.subVectors(n,e),hs.subVectors(t,e);let a=Be.dot(Be),o=Be.dot(Je),l=Be.dot(hs),c=Je.dot(Je),u=Je.dot(hs),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return r.set(1-p-h,h,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,je)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,je.x),l.addScaledVector(a,je.y),l.addScaledVector(o,je.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ms.setScalar(0),gs.setScalar(0),xs.setScalar(0),ms.fromBufferAttribute(t,e),gs.fromBufferAttribute(t,n),xs.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ms,r.x),a.addScaledVector(gs,r.y),a.addScaledVector(xs,r.z),a}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),Je.subVectors(t,e),Be.cross(Je).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),Je.subVectors(this.a,this.b),Be.cross(Je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Vn.subVectors(i,n),Hn.subVectors(r,n),fs.subVectors(t,n);let l=Vn.dot(fs),c=Hn.dot(fs);if(l<=0&&c<=0)return e.copy(n);ds.subVectors(t,i);let u=Vn.dot(ds),d=Hn.dot(ds);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Vn,a);ps.subVectors(t,r);let p=Vn.dot(ps),h=Hn.dot(ps);if(h>=0&&p<=h)return e.copy(r);let m=p*c-l*h;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hn,o);let _=u*h-p*d;if(_<=0&&d-u>=0&&p-h>=0)return na.subVectors(r,i),o=(d-u)/(d-u+(p-h)),e.copy(i).addScaledVector(na,o);let x=1/(_+m+f);return a=m*x,o=f*x,e.copy(n).addScaledVector(Vn,a).addScaledVector(Hn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ge=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ze):ze.fromBufferAttribute(r,a),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zi.copy(n.boundingBox)),Zi.applyMatrix4(t.matrixWorld),this.union(Zi)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ai),Ki.subVectors(this.max,ai),Wn.subVectors(t.a,ai),Xn.subVectors(t.b,ai),qn.subVectors(t.c,ai),mn.subVectors(Xn,Wn),gn.subVectors(qn,Xn),En.subVectors(Wn,qn);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-En.z,En.y,mn.z,0,-mn.x,gn.z,0,-gn.x,En.z,0,-En.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-En.y,En.x,0];return!_s(e,Wn,Xn,qn,Ki)||(e=[1,0,0,0,1,0,0,0,1],!_s(e,Wn,Xn,qn,Ki))?!1:(Ji.crossVectors(mn,gn),e=[Ji.x,Ji.y,Ji.z],_s(e,Wn,Xn,qn,Ki))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qe=[new D,new D,new D,new D,new D,new D,new D,new D],ze=new D,Zi=new Ge,Wn=new D,Xn=new D,qn=new D,mn=new D,gn=new D,En=new D,ai=new D,Ki=new D,Ji=new D,Rn=new D;function _s(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rn.fromArray(s,r);let o=i.x*Math.abs(Rn.x)+i.y*Math.abs(Rn.y)+i.z*Math.abs(Rn.z),l=t.dot(Rn),c=e.dot(Rn),u=n.dot(Rn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ne=new D,ji=new gt,wc=0,ge=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=co,this.version=0,this._normalizationScale=t!==void 0?uo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ji.fromBufferAttribute(this,e),ji.applyMatrix3(t),this.setXY(e,ji.x,ji.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ne.fromBufferAttribute(this,e),ne.applyMatrix3(t),this.setXYZ(e,ne.x,ne.y,ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ne.fromBufferAttribute(this,e),ne.applyMatrix4(t),this.setXYZ(e,ne.x,ne.y,ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ne.fromBufferAttribute(this,e),ne.applyNormalMatrix(t),this.setXYZ(e,ne.x,ne.y,ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ne.fromBufferAttribute(this,e),ne.transformDirection(t),this.setXYZ(e,ne.x,ne.y,ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mc(t,this.array)}};var Sr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ac=new Ge,li=new D,ys=new D,sn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ac.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;li.subVectors(t,this.center);let e=li.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(li,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ys.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(li.copy(t.center).add(ys)),this.expandByPoint(li.copy(t.center).sub(ys))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ec=0,De=new Bt,bs=new rn,Yn=new D,Re=new Ge,ci=new Ge,le=new D,zt=class s extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cc(t)?Tr:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return De.makeRotationFromQuaternion(t),this.applyMatrix4(De),this}rotateX(t){return De.makeRotationX(t),this.applyMatrix4(De),this}rotateY(t){return De.makeRotationY(t),this.applyMatrix4(De),this}rotateZ(t){return De.makeRotationZ(t),this.applyMatrix4(De),this}translate(t,e,n){return De.makeTranslation(t,e,n),this.applyMatrix4(De),this}scale(t,e,n){return De.makeScale(t,e,n),this.applyMatrix4(De),this}lookAt(t){return bs.lookAt(t),bs.updateMatrix(),this.applyMatrix4(bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Re.setFromBufferAttribute(r),this.morphTargetsRelative?(le.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(le),le.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(le)):(this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Re.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(le.addVectors(Re.min,ci.min),Re.expandByPoint(le),le.addVectors(Re.max,ci.max),Re.expandByPoint(le)):(Re.expandByPoint(ci.min),Re.expandByPoint(ci.max))}Re.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)le.fromBufferAttribute(o,c),l&&(Yn.fromBufferAttribute(t,c),le.add(Yn)),i=Math.max(i,n.distanceToSquared(le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let u=new D,d=new D,f=new D,p=new gt,h=new gt,m=new gt,_=new D,x=new D;function b(I,C,L){c[I]=c[C]=c[L]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),h.fromBufferAttribute(r,C),m.fromBufferAttribute(r,L),d.sub(u),f.sub(u),h.sub(p),m.sub(p);let v=1/(h.x*m.y-m.x*h.y);isFinite(v)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(v),x.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(v),o[I].add(_),o[C].add(_),o[L].add(_),l[I].add(x),l[C].add(x),l[L].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let I=0,C=g.length;I<C;++I){let L=g[I],v=L.start,M=L.count;for(let P=v,A=v+M;P<A;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new D,S=new D,T=new D,w=new D;function E(I){T.fromBufferAttribute(i,I),w.copy(T);let C=o[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),S.crossVectors(w,C);let v=S.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,v)}for(let I=0,C=n.count;I<C;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let h=t.getX(f+0),m=t.getX(f+1),_=t.getX(f+2);i.fromBufferAttribute(e,h),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)le.fromBufferAttribute(t,e),le.normalize(),t.setXYZ(e,le.x,le.y,le.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let x=0;x<u;x++)f[h++]=c[p++]}return new ge(f,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vs=new D,Rc=new D,Cc=new It,wr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vs.subVectors(n,e).cross(Rc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cc.getNormalMatrix(t),i=this.coplanarPoint(vs).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pc=0,yi=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Sa,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=Ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var tn=new D,Ms=new D,Qi=new D,tr=new D,bi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ms.copy(t).add(e).multiplyScalar(.5),Qi.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(Ms);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qi),o=tr.dot(this.direction),l=-tr.dot(Qi),c=tr.lengthSq(),u=Math.abs(1-a*a),d,f,p,h;if(u>0)if(d=a*l-o,f=a*o-l,h=r*u,d>=0)if(f>=-h)if(f<=h){let m=1/u;d*=m,f*=m,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-h?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=h?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ms).addScaledVector(Qi,f),p}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let n=tn.dot(this.direction),i=tn.dot(tn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,h=e.x-a.x,m=e.y-a.y,_=e.z-a.z,x=n.x-a.x,b=n.y-a.y,g=n.z-a.z,y=Math.abs(l),S=Math.abs(c),T=Math.abs(u),w,E,I,C,L,v,M,P,A,R,N,O;if(y>=S&&y>=T?(I=l,v=d,A=h,O=x,l>=0?(w=c,E=u,C=f,L=p,M=m,P=_,R=b,N=g):(w=u,E=c,C=p,L=f,M=_,P=m,R=g,N=b)):S>=T?(I=c,v=f,A=m,O=b,c>=0?(w=u,E=l,C=p,L=d,M=_,P=h,R=g,N=x):(w=l,E=u,C=d,L=p,M=h,P=_,R=x,N=g)):(I=u,v=p,A=_,O=g,u>=0?(w=l,E=c,C=d,L=f,M=h,P=m,R=x,N=b):(w=c,E=l,C=f,L=d,M=m,P=h,R=b,N=x)),I===0)return null;let Y=w/I,nt=E/I,Q=1/I,wt=C-Y*v,K=L-nt*v,ct=M-Y*A,H=P-nt*A,we=R-Y*O,$e=N-nt*O,Gt=we*H-$e*ct,Vt=wt*$e-K*we,he=ct*K-H*wt;if(i){if(Gt<0||Vt<0||he<0)return null}else if((Gt<0||Vt<0||he<0)&&(Gt>0||Vt>0||he>0))return null;let hn=Gt+Vt+he;if(hn===0)return null;let oe=Q*(Gt*v+Vt*A+he*O);return(hn>0?oe<0:oe>0)?null:this.at(oe/hn,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ia=new Bt,Cn=new bi,er=new sn,ra=new D,nr=new D,ir=new D,rr=new D,Ss=new D,sr=new D,sa=new D,or=new D,Xt=class extends rn{constructor(t=new zt,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ss.fromBufferAttribute(d,t),a?sr.addScaledVector(Ss,u):sr.addScaledVector(Ss.sub(e),u))}e.add(sr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),Cn.copy(t.ray).recast(t.near),!(er.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere(er,ra)===null||Cn.origin.distanceToSquared(ra)>(t.far-t.near)**2))&&(ia.copy(r).invert(),Cn.copy(t.ray).applyMatrix4(ia),!(n.boundingBox!==null&&Cn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cn)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let _=f[h],x=a[_.materialIndex],b=Math.max(_.start,p.start),g=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let y=b,S=g;y<S;y+=3){let T=o.getX(y),w=o.getX(y+1),E=o.getX(y+2);i=ar(this,x,t,n,c,u,d,T,w,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let _=h,x=m;_<x;_+=3){let b=o.getX(_),g=o.getX(_+1),y=o.getX(_+2);i=ar(this,a,t,n,c,u,d,b,g,y),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let _=f[h],x=a[_.materialIndex],b=Math.max(_.start,p.start),g=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let y=b,S=g;y<S;y+=3){let T=y,w=y+1,E=y+2;i=ar(this,x,t,n,c,u,d,T,w,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let _=h,x=m;_<x;_+=3){let b=_,g=_+1,y=_+2;i=ar(this,a,t,n,c,u,d,b,g,y),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function Ic(s,t,e,n,i,r,a,o){let l;if(t.side===Wr?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ii,o),l===null)return null;or.copy(o),or.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:s}}function ar(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,nr),s.getVertexPosition(l,ir),s.getVertexPosition(c,rr);let u=Ic(s,t,e,n,nr,ir,rr,sa);if(u){let d=new D;xn.getBarycoord(sa,nr,ir,rr,d),i&&(u.uv=xn.getInterpolatedAttribute(i,o,l,c,d,new gt)),r&&(u.uv1=xn.getInterpolatedAttribute(r,o,l,c,d,new gt)),a&&(u.normal=xn.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};xn.getNormal(nr,ir,rr,f.normal),u.face=f,u.barycoord=d}return u}var ui=new ke,oa=new ke,aa=new ke,Lc=new ke,la=new Bt,lr=new D,Ts=new sn,ca=new Bt,ws=new bi,vi=class extends Xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fs,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingBox.expandByPoint(lr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingSphere.expandByPoint(lr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),t.ray.intersectsSphere(Ts)!==!1&&(ca.copy(i).invert(),ws.copy(t.ray).applyMatrix4(ca),!(this.boundingBox!==null&&ws.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ca?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;oa.fromBufferAttribute(i.attributes.skinIndex,t),aa.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(ui.copy(e),e.set(0,0,0,0)):(ui.set(e.x,e.y,e.z,1),e.set(0,0,0)),ui.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=aa.getComponent(r);if(a!==0){let o=oa.getComponent(r);la.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Lc.copy(ui).applyMatrix4(la),a)}}return e.isVector4&&(e.w=ui.w),e.applyMatrix4(this.bindMatrixInverse)}};var Ar=class extends He{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Bs,u=Bs,d,f){super(null,a,o,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$n=new Bt,ua=new Bt,cr=[],ha=new Ge,Dc=new Bt,hi=new Xt,fi=new sn,jn=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$n),ha.copy(t.boundingBox).applyMatrix4($n),this.boundingBox.union(ha)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$n),fi.copy(t.boundingSphere).applyMatrix4($n),this.boundingSphere.union(fi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fi.copy(this.boundingSphere),fi.applyMatrix4(n),t.ray.intersectsSphere(fi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$n),ua.multiplyMatrices(n,$n),hi.matrixWorld=ua,hi.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){let l=cr[a];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(i*this.count),i,this.count,Na,co));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Me=class extends He{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var re=class s extends zt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;h("z","y","x",-1,-1,n,e,t,a,r,0),h("z","y","x",1,-1,n,e,-t,a,r,1),h("x","z","y",1,1,t,n,e,i,a,2),h("x","z","y",1,-1,t,n,-e,i,a,3),h("x","y","z",1,-1,t,e,n,i,r,4),h("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function h(m,_,x,b,g,y,S,T,w,E,I){let C=y/w,L=S/E,v=y/2,M=S/2,P=T/2,A=w+1,R=E+1,N=0,O=0,Y=new D;for(let nt=0;nt<R;nt++){let Q=nt*L-M;for(let wt=0;wt<A;wt++){let K=wt*C-v;Y[m]=K*b,Y[_]=Q*g,Y[x]=P,c.push(Y.x,Y.y,Y.z),Y[m]=0,Y[_]=0,Y[x]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(wt/w),d.push(1-nt/E),N+=1}}for(let nt=0;nt<E;nt++)for(let Q=0;Q<w;Q++){let wt=f+Q+A*nt,K=f+Q+A*(nt+1),ct=f+(Q+1)+A*(nt+1),H=f+(Q+1)+A*nt;l.push(wt,K,H),l.push(K,ct,H),O+=6}o.addGroup(p,O,I),p+=O,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ae=class s extends zt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],p=[],h=0,m=[],_=n/2,x=0;b(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function b(){let y=new D,S=new D,T=0,w=(e-t)/n;for(let E=0;E<=r;E++){let I=[],C=E/r,L=C*(e-t)+t;for(let v=0;v<=i;v++){let M=v/i,P=M*l+o,A=Math.sin(P),R=Math.cos(P);S.x=L*A,S.y=-C*n+_,S.z=L*R,d.push(S.x,S.y,S.z),y.set(A,w,R).normalize(),f.push(y.x,y.y,y.z),p.push(M,1-C),I.push(h++)}m.push(I)}for(let E=0;E<i;E++)for(let I=0;I<r;I++){let C=m[I][E],L=m[I+1][E],v=m[I+1][E+1],M=m[I][E+1];(t>0||I!==0)&&(u.push(C,L,M),T+=3),(e>0||I!==r-1)&&(u.push(L,v,M),T+=3)}c.addGroup(x,T,0),x+=T}function g(y){let S=h,T=new gt,w=new D,E=0,I=y===!0?t:e,C=y===!0?1:-1;for(let v=1;v<=i;v++)d.push(0,_*C,0),f.push(0,C,0),p.push(.5,.5),h++;let L=h;for(let v=0;v<=i;v++){let P=v/i*l+o,A=Math.cos(P),R=Math.sin(P);w.x=I*R,w.y=_*C,w.z=I*A,d.push(w.x,w.y,w.z),f.push(0,C,0),T.x=A*.5+.5,T.y=R*.5*C+.5,p.push(T.x,T.y),h++}for(let v=0;v<i;v++){let M=S+v,P=L+v;y===!0?u.push(P,P+1,M):u.push(P+1,P,M),E+=3}c.addGroup(x,E,y===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ce=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(a-u)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new gt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new Bt;for(let p=0;p<=t;p++){let h=p/t;i[p]=this.getTangentAt(h,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Lt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Lt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(i[h],p*h)),a[h].crossVectors(i[h],r[h])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qn=class extends Ce{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Er=class extends Qn{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ho(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var fa=new D,da=new D,As=new ho,Es=new ho,Rs=new ho,Rr=class extends Ce{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(da.subVectors(i[0],i[1]).add(i[0]),c=da);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(fa.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p);m<1e-4&&(m=1),h<1e-4&&(h=m),_<1e-4&&(_=m),As.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,h,m,_),Es.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,h,m,_),Rs.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,h,m,_)}else this.curveType==="catmullrom"&&(As.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Es.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Rs.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(As.calc(l),Es.calc(l),Rs.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pa(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Nc(s,t){let e=1-s;return e*e*t}function Uc(s,t){return 2*(1-s)*s*t}function Fc(s,t){return s*s*t}function gi(s,t,e,n){return Nc(s,t)+Uc(s,e)+Fc(s,n)}function Oc(s,t){let e=1-s;return e*e*e*t}function Bc(s,t){let e=1-s;return 3*e*e*s*t}function zc(s,t){return 3*(1-s)*s*s*t}function kc(s,t){return s*s*s*t}function xi(s,t,e,n,i){return Oc(s,t)+Bc(s,e)+zc(s,n)+kc(s,i)}var Mi=class extends Ce{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xi(t,i.x,r.x,a.x,o.x),xi(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Ce{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xi(t,i.x,r.x,a.x,o.x),xi(t,i.y,r.y,a.y,o.y),xi(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Si=class extends Ce{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Ce{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ti=class extends Ce{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(gi(t,i.x,r.x,a.x),gi(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Ce{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(gi(t,i.x,r.x,a.x),gi(t,i.y,r.y,a.y),gi(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends Ce{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(pa(o,l.x,c.x,u.x,d.x),pa(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Ys=Object.freeze({__proto__:null,ArcCurve:Er,CatmullRomCurve3:Rr,CubicBezierCurve:Mi,CubicBezierCurve3:Cr,EllipseCurve:Qn,LineCurve:Si,LineCurve3:Pr,QuadraticBezierCurve:Ti,QuadraticBezierCurve3:Ir,SplineCurve:wi}),Lr=class extends Ce{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ys[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ys[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ai=class extends Lr{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Si(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ti(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Mi(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Qn(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},on=class extends Ai{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ai().fromJSON(i))}return this}};function Gc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ka(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qc(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let f=e;f<i;f+=e){let p=s[f],h=s[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>d&&(d=h)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ei(r,a,e,o,l,c,0),a}function ka(s,t,e,n,i){let r;if(i===iu(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=ma(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ma(a/n|0,s[a],s[a+1],r);return r&&ti(r,r.next)&&(Ci(r),r=r.next),r}function Ln(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ti(e,e.next)||Kt(e.prev,e,e.next)===0)){if(Ci(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ei(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Jc(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Hc(s,n,i,r):Vc(s)){t.push(l.i,s.i,c.i),Ci(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Wc(Ln(s),t),Ei(s,t,e,n,i,r,2)):a===2&&Xc(s,t,e,n,i,r):Ei(Ln(s),t,e,n,i,r,1);break}}}function Vc(s){let t=s.prev,e=s,n=s.next;if(Kt(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),h=n.next;for(;h!==t;){if(h.x>=u&&h.x<=f&&h.y>=d&&h.y<=p&&mi(i,o,r,l,a,c,h.x,h.y)&&Kt(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Hc(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Kt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,d,f),m=Math.max(o,l,c),_=Math.max(u,d,f),x=$s(p,h,t,e,n),b=$s(m,_,t,e,n),g=s.prevZ,y=s.nextZ;for(;g&&g.z>=x&&y&&y.z<=b;){if(g.x>=p&&g.x<=m&&g.y>=h&&g.y<=_&&g!==i&&g!==a&&mi(o,u,l,d,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=p&&y.x<=m&&y.y>=h&&y.y<=_&&y!==i&&y!==a&&mi(o,u,l,d,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=x;){if(g.x>=p&&g.x<=m&&g.y>=h&&g.y<=_&&g!==i&&g!==a&&mi(o,u,l,d,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=m&&y.y>=h&&y.y<=_&&y!==i&&y!==a&&mi(o,u,l,d,c,f,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ti(n,i)&&Va(n,e,e.next,i)&&Ri(n,i)&&Ri(i,n)&&(t.push(n.i,e.i,i.i),Ci(e),Ci(e.next),e=s=i),e=e.next}while(e!==s);return Ln(e)}function Xc(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tu(a,o)){let l=Ha(a,o);a=Ln(a,a.next),l=Ln(l,l.next),Ei(a,t,e,n,i,r,0),Ei(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function qc(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=ka(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Qc(c))}i.sort(Yc);for(let r=0;r<i.length;r++)e=$c(i[r],e);return e}function Yc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function $c(s,t){let e=Zc(s,t);if(!e)return t;let n=Ha(e,s);return Ln(n,n.next),Ln(e,e.next)}function Zc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(ti(s,e))return e;do{if(ti(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ga(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ri(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Kc(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Kc(s,t){return Kt(s.prev,s,t.prev)<0&&Kt(t.next,s,s.next)<0}function Jc(s,t,e,n){let i=s;do i.z===0&&(i.z=$s(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jc(i)}function jc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function $s(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Qc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ga(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function mi(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ga(s,t,e,n,i,r,a,o)}function tu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!eu(s,t)&&(Ri(s,t)&&Ri(t,s)&&nu(s,t)&&(Kt(s.prev,s,t.prev)||Kt(s,t.prev,t))||ti(s,t)&&Kt(s.prev,s,s.next)>0&&Kt(t.prev,t,t.next)>0)}function Kt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ti(s,t){return s.x===t.x&&s.y===t.y}function Va(s,t,e,n){let i=hr(Kt(s,t,e)),r=hr(Kt(s,t,n)),a=hr(Kt(e,n,s)),o=hr(Kt(e,n,t));return!!(i!==r&&a!==o||i===0&&ur(s,e,t)||r===0&&ur(s,n,t)||a===0&&ur(e,s,n)||o===0&&ur(e,t,n))}function ur(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function hr(s){return s>0?1:s<0?-1:0}function eu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Va(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ri(s,t){return Kt(s.prev,s,s.next)<0?Kt(s,t,s.next)>=0&&Kt(s,s.prev,t)>=0:Kt(s,t,s.prev)<0||Kt(s,s.next,t)<0}function nu(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ha(s,t){let e=Zs(s.i,s.x,s.y),n=Zs(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ma(s,t,e,n){let i=Zs(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ci(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zs(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ks=class{static triangulate(t,e,n=2){return Gc(t,e,n)}},Pn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ga(t),xa(n,t);let a=t.length;e.forEach(ga);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,xa(n,e[l]);let o=Ks.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ga(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xa(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var yn=class s extends zt{constructor(t=new on([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ru,g,y=!1,S,T,w,E;if(x){g=x.getSpacedPoints(u),y=!0,f=!1;let ot=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(u,ot),T=new D,w=new D,E=new D}f||(_=0,p=0,h=0,m=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!Pn.isClockWise(C)){C=C.reverse();for(let ot=0,J=L.length;ot<J;ot++){let pt=L[ot];Pn.isClockWise(pt)&&(L[ot]=pt.reverse())}}function M(ot){let pt=10000000000000001e-36,_t=ot[0];for(let yt=1;yt<=ot.length;yt++){let Ut=yt%ot.length,st=ot[Ut],Ht=st.x-_t.x,k=st.y-_t.y,G=Ht*Ht+k*k,F=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(_t.x),Math.abs(_t.y)),U=pt*F*F;if(G<=U){ot.splice(Ut,1),yt--;continue}_t=st}}M(C),L.forEach(M);let P=L.length,A=C;for(let ot=0;ot<P;ot++){let J=L[ot];C=C.concat(J)}function R(ot,J,pt){return J||$t("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(J,pt)}let N=C.length;function O(ot,J,pt){let _t,yt,Ut,st=ot.x-J.x,Ht=ot.y-J.y,k=pt.x-ot.x,G=pt.y-ot.y,F=st*st+Ht*Ht,U=st*G-Ht*k;if(Math.abs(U)>Number.EPSILON){let z=Math.sqrt(F),V=Math.sqrt(k*k+G*G),W=J.x-Ht/z,X=J.y+st/z,q=pt.x-G/V,$=pt.y+k/V,j=((q-W)*G-($-X)*k)/(st*G-Ht*k);_t=W+st*j-ot.x,yt=X+Ht*j-ot.y;let Z=_t*_t+yt*yt;if(Z<=2)return new gt(_t,yt);Ut=Math.sqrt(Z/2)}else{let z=!1;st>Number.EPSILON?k>Number.EPSILON&&(z=!0):st<-Number.EPSILON?k<-Number.EPSILON&&(z=!0):Math.sign(Ht)===Math.sign(G)&&(z=!0),z?(_t=-Ht,yt=st,Ut=Math.sqrt(F)):(_t=st,yt=Ht,Ut=Math.sqrt(F/2))}return new gt(_t/Ut,yt/Ut)}let Y=[];for(let ot=0,J=A.length,pt=J-1,_t=ot+1;ot<J;ot++,pt++,_t++)pt===J&&(pt=0),_t===J&&(_t=0),Y[ot]=O(A[ot],A[pt],A[_t]);let nt=[],Q,wt=Y.concat();for(let ot=0,J=P;ot<J;ot++){let pt=L[ot];Q=[];for(let _t=0,yt=pt.length,Ut=yt-1,st=_t+1;_t<yt;_t++,Ut++,st++)Ut===yt&&(Ut=0),st===yt&&(st=0),Q[_t]=O(pt[_t],pt[Ut],pt[st]);nt.push(Q),wt=wt.concat(Q)}let K;if(_===0)K=Pn.triangulateShape(A,L);else{let ot=[],J=[];for(let pt=0;pt<_;pt++){let _t=pt/_,yt=p*Math.cos(_t*Math.PI/2),Ut=h*Math.sin(_t*Math.PI/2)+m;for(let st=0,Ht=A.length;st<Ht;st++){let k=R(A[st],Y[st],Ut);Vt(k.x,k.y,-yt),_t===0&&ot.push(k)}for(let st=0,Ht=P;st<Ht;st++){let k=L[st];Q=nt[st];let G=[];for(let F=0,U=k.length;F<U;F++){let z=R(k[F],Q[F],Ut);Vt(z.x,z.y,-yt),_t===0&&G.push(z)}_t===0&&J.push(G)}}K=Pn.triangulateShape(ot,J)}let ct=K.length,H=h+m;for(let ot=0;ot<N;ot++){let J=f?R(C[ot],wt[ot],H):C[ot];y?(w.copy(S.normals[0]).multiplyScalar(J.x),T.copy(S.binormals[0]).multiplyScalar(J.y),E.copy(g[0]).add(w).add(T),Vt(E.x,E.y,E.z)):Vt(J.x,J.y,0)}for(let ot=1;ot<=u;ot++)for(let J=0;J<N;J++){let pt=f?R(C[J],wt[J],H):C[J];y?(w.copy(S.normals[ot]).multiplyScalar(pt.x),T.copy(S.binormals[ot]).multiplyScalar(pt.y),E.copy(g[ot]).add(w).add(T),Vt(E.x,E.y,E.z)):Vt(pt.x,pt.y,d/u*ot)}for(let ot=_-1;ot>=0;ot--){let J=ot/_,pt=p*Math.cos(J*Math.PI/2),_t=h*Math.sin(J*Math.PI/2)+m;for(let yt=0,Ut=A.length;yt<Ut;yt++){let st=R(A[yt],Y[yt],_t);Vt(st.x,st.y,d+pt)}for(let yt=0,Ut=L.length;yt<Ut;yt++){let st=L[yt];Q=nt[yt];for(let Ht=0,k=st.length;Ht<k;Ht++){let G=R(st[Ht],Q[Ht],_t);y?Vt(G.x,G.y+g[u-1].y,g[u-1].x+pt):Vt(G.x,G.y,d+pt)}}}we(),$e();function we(){let ot=i.length/3;if(f){let J=0,pt=N*J;for(let _t=0;_t<ct;_t++){let yt=K[_t];he(yt[2]+pt,yt[1]+pt,yt[0]+pt)}J=u+_*2,pt=N*J;for(let _t=0;_t<ct;_t++){let yt=K[_t];he(yt[0]+pt,yt[1]+pt,yt[2]+pt)}}else{for(let J=0;J<ct;J++){let pt=K[J];he(pt[2],pt[1],pt[0])}for(let J=0;J<ct;J++){let pt=K[J];he(pt[0]+N*u,pt[1]+N*u,pt[2]+N*u)}}n.addGroup(ot,i.length/3-ot,0)}function $e(){let ot=i.length/3,J=0;Gt(A,J),J+=A.length;for(let pt=0,_t=L.length;pt<_t;pt++){let yt=L[pt];Gt(yt,J),J+=yt.length}n.addGroup(ot,i.length/3-ot,1)}function Gt(ot,J){let pt=ot.length;for(;--pt>=0;){let _t=pt,yt=pt-1;yt<0&&(yt=ot.length-1);for(let Ut=0,st=u+_*2;Ut<st;Ut++){let Ht=N*Ut,k=N*(Ut+1),G=J+_t+Ht,F=J+yt+Ht,U=J+yt+k,z=J+_t+k;hn(G,F,U,z)}}}function Vt(ot,J,pt){l.push(ot),l.push(J),l.push(pt)}function he(ot,J,pt){oe(ot),oe(J),oe(pt);let _t=i.length/3,yt=b.generateTopUV(n,i,_t-3,_t-2,_t-1);Le(yt[0]),Le(yt[1]),Le(yt[2])}function hn(ot,J,pt,_t){oe(ot),oe(J),oe(_t),oe(J),oe(pt),oe(_t);let yt=i.length/3,Ut=b.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);Le(Ut[0]),Le(Ut[1]),Le(Ut[3]),Le(Ut[1]),Le(Ut[2]),Le(Ut[3])}function oe(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function Le(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return su(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ys[i.type]().fromJSON(i)),new s(n,t.options)}},ru={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new gt(r,a),new gt(o,l),new gt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],p=t[i*3+1],h=t[i*3+2],m=t[r*3],_=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-d),new gt(f,1-h),new gt(m,1-x)]:[new gt(o,1-l),new gt(u,1-d),new gt(p,1-h),new gt(_,1-x)]}};function su(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jt=class s extends zt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,f=e/l,p=[],h=[],m=[],_=[];for(let x=0;x<u;x++){let b=x*f-a;for(let g=0;g<c;g++){let y=g*d-r;h.push(y,-b,0),m.push(0,0,1),_.push(g/o),_.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let g=b+c*x,y=b+c*(x+1),S=b+1+c*(x+1),T=b+1+c*x;p.push(g,y,T),p.push(y,S,T)}this.setIndex(p),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(m,3)),this.setAttribute("uv",new xt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Wa(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(_a(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_a(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function be(s){let t={};for(let e=0;e<s.length;e++){let n=Wa(s[e]);for(let i in n)t[i]=n[i]}return t}function _a(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var se=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function fr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var bn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dr=class extends bn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gs:r=t,o=2*e-n;break;case Vs:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:a=t,l=2*n-e;break;case Vs:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-e)/(i-e),m=h*h,_=m*h,x=-f*_+2*f*m-f*h,b=(1+f)*_+(-1.5-2*f)*m+(-.5+f)*h+1,g=(-1-p)*_+(1.5+p)*m+.5*h,y=p*_-p*m;for(let S=0;S!==o;++S)r[S]=x*a[u+S]+b*a[c+S]+g*a[l+S]+y*a[d+S];return r}},Nr=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},Ur=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fr=class extends bn{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(n-e)/(i-e),m=1-h;for(let _=0;_!==o;++_)r[_]=a[c+_]*m+a[l+_]*h;return r}let f=o*2,p=t-1;for(let h=0;h!==o;++h){let m=a[c+h],_=a[l+h],x=p*f+h*2,b=d[x],g=d[x+1],y=t*f+h*2,S=u[y],T=u[y+1],w=au(n,e,b,S,i);r[h]=Xa(w,m,g,T,_)}return r}};function Xa(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ou(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function au(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Xa(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ou(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zn(e,this.TimeBufferType),this.values=Zn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zn(t.times,Array),values:Zn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fr(t.settings)&&(n.settings={inTangents:Zn(t.settings.inTangents,Array),outTangents:Zn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _i:e=this.InterpolantFactoryMethodDiscrete;break;case _r:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break;case zs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _i;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return zs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fr(this.settings)&&(ya(this.settings.inTangents,t),ya(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fr(this.settings)&&(ba(this.settings.inTangents,t),ba(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&uc(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let h=0;h!==n;++h){let m=e[d+h];if(m!==e[f+h]||m!==e[p+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ya(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ba(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pe.prototype.ValueTypeName="";Pe.prototype.TimeBufferType=Float32Array;Pe.prototype.ValueBufferType=Float32Array;Pe.prototype.DefaultInterpolation=_r;var vn=class extends Pe{constructor(t,e,n){super(t,e,n)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=_i;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Or.prototype.ValueTypeName="color";var Br=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Br.prototype.ValueTypeName="number";var zr=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pi=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends Pe{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=_i;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="vector";var Gr=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],h=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qa=new Gr,Vr=class{constructor(t){this.manager=t!==void 0?t:qa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo="\\[\\]\\.:\\/",lu=new RegExp("["+fo+"]","g"),po="[^"+fo+"]",cu="[^"+fo.replace("\\.","")+"]",uu=/((?:WC+[\/:])*)/.source.replace("WC",po),hu=/(WCOD+)?/.source.replace("WCOD",cu),fu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",po),du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",po),pu=new RegExp("^"+uu+hu+fu+du+"$"),mu=["material","materials","bones","map"],Js=class{constructor(t,e,n){let i=n||qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lu,"")}static parseTrackName(t){let e=pu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);mu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Js;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qd=new Float32Array(1);var yo=class yo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};yo.prototype.isMatrix2=!0;var js=yo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,th=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ch=`#ifdef USE_GRADIENTMAP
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
}`,uh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ph=`#ifdef USE_ENVMAP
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
#endif`,mh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yh=`PhysicalMaterial material;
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
#endif`,bh=`uniform sampler2D dfgLUT;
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
}`,vh=`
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
#endif`,Mh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Th=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ah=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ch=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ih=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lh=`#if defined( USE_POINTS_UV )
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
#endif`,Dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Oh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bh=`#ifdef USE_MORPHTARGETS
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
#endif`,zh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xh=`#ifdef USE_NORMALMAP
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
#endif`,qh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$h=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`uniform float backgroundBlurriness;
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`#include <common>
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
}`,Pf=`#if DEPTH_PACKING == 3200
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
}`,If=`#define DISTANCE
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
}`,Lf=`#define DISTANCE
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`uniform float scale;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Gf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define PHONG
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
}`,qf=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,$f=`#define STANDARD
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
}`,Zf=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,td=`uniform vec3 color;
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
}`,ed=`uniform float rotation;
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
}`,nd=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Su,alphahash_pars_fragment:Tu,alphamap_fragment:wu,alphamap_pars_fragment:Au,alphatest_fragment:Eu,alphatest_pars_fragment:Ru,aomap_fragment:Cu,aomap_pars_fragment:Pu,batching_pars_vertex:Iu,batching_vertex:Lu,begin_vertex:Du,beginnormal_vertex:Nu,bsdfs:Uu,iridescence_fragment:Fu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Gu,color_fragment:Vu,color_pars_fragment:Hu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:$u,displacementmap_vertex:Zu,emissivemap_fragment:Ku,emissivemap_pars_fragment:Ju,colorspace_fragment:ju,colorspace_pars_fragment:Qu,envmap_fragment:th,envmap_common_pars_fragment:eh,envmap_pars_fragment:nh,envmap_pars_vertex:ih,envmap_physical_pars_fragment:ph,envmap_vertex:rh,fog_vertex:sh,fog_pars_vertex:oh,fog_fragment:ah,fog_pars_fragment:lh,gradientmap_pars_fragment:ch,lightmap_pars_fragment:uh,lights_lambert_fragment:hh,lights_lambert_pars_fragment:fh,lights_pars_begin:dh,lights_toon_fragment:mh,lights_toon_pars_fragment:gh,lights_phong_fragment:xh,lights_phong_pars_fragment:_h,lights_physical_fragment:yh,lights_physical_pars_fragment:bh,lights_fragment_begin:vh,lights_fragment_maps:Mh,lights_fragment_end:Sh,lightprobes_pars_fragment:Th,logdepthbuf_fragment:wh,logdepthbuf_pars_fragment:Ah,logdepthbuf_pars_vertex:Eh,logdepthbuf_vertex:Rh,map_fragment:Ch,map_pars_fragment:Ph,map_particle_fragment:Ih,map_particle_pars_fragment:Lh,metalnessmap_fragment:Dh,metalnessmap_pars_fragment:Nh,morphinstance_vertex:Uh,morphcolor_vertex:Fh,morphnormal_vertex:Oh,morphtarget_pars_vertex:Bh,morphtarget_vertex:zh,normal_fragment_begin:kh,normal_fragment_maps:Gh,normal_pars_fragment:Vh,normal_pars_vertex:Hh,normal_vertex:Wh,normalmap_pars_fragment:Xh,clearcoat_normal_fragment_begin:qh,clearcoat_normal_fragment_maps:Yh,clearcoat_pars_fragment:$h,iridescence_pars_fragment:Zh,opaque_fragment:Kh,packing:Jh,premultiplied_alpha_fragment:jh,project_vertex:Qh,dithering_fragment:tf,dithering_pars_fragment:ef,roughnessmap_fragment:nf,roughnessmap_pars_fragment:rf,shadowmap_pars_fragment:sf,shadowmap_pars_vertex:of,shadowmap_vertex:af,shadowmask_pars_fragment:lf,skinbase_vertex:cf,skinning_pars_vertex:uf,skinning_vertex:hf,skinnormal_vertex:ff,specularmap_fragment:df,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:xf,transmission_pars_fragment:_f,uv_pars_fragment:yf,uv_pars_vertex:bf,uv_vertex:vf,worldpos_vertex:Mf,background_vert:Sf,background_frag:Tf,backgroundCube_vert:wf,backgroundCube_frag:Af,cube_vert:Ef,cube_frag:Rf,depth_vert:Cf,depth_frag:Pf,distance_vert:If,distance_frag:Lf,equirect_vert:Df,equirect_frag:Nf,linedashed_vert:Uf,linedashed_frag:Ff,meshbasic_vert:Of,meshbasic_frag:Bf,meshlambert_vert:zf,meshlambert_frag:kf,meshmatcap_vert:Gf,meshmatcap_frag:Vf,meshnormal_vert:Hf,meshnormal_frag:Wf,meshphong_vert:Xf,meshphong_frag:qf,meshphysical_vert:Yf,meshphysical_frag:$f,meshtoon_vert:Zf,meshtoon_frag:Kf,points_vert:Jf,points_frag:jf,shadow_vert:Qf,shadow_frag:td,sprite_vert:ed,sprite_frag:nd},ft={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Ya={basic:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:be([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:be([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Et(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:be([ft.points,ft.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:be([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:be([ft.common,ft.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:be([ft.sprite,ft.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:be([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:be([ft.lights,ft.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Ya.physical={uniforms:be([Ya.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var id=new It;id.set(-1,0,0,0,1,0,0,0,1);var P_={[eo]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[oo]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[so]:"CUSTOM_TONE_MAPPING"};var I_=new Float32Array(16),L_=new Float32Array(9),D_=new Float32Array(4);var N_={[eo]:"Linear",[no]:"Reinhard",[io]:"Cineon",[ro]:"ACESFilmic",[oo]:"AgX",[ao]:"Neutral",[so]:"Custom"};var U_={[va]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};var F_={[Pa]:"ENVMAP_MODE_REFRACTION"};var O_={[to]:"ENVMAP_BLENDING_MULTIPLY",[Ea]:"ENVMAP_BLENDING_MIX",[Ra]:"ENVMAP_BLENDING_ADD"};var rd=new It;rd.set(-1,0,0,0,1,0,0,0,1);var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function We(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[h].length!==s[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let h=0;h<p.count;++h)d.push(p.getX(h)+u);u+=s[f].attributes.position.count}l.setIndex(d)}for(let u in r){let d=$a(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let m=0;m<a[u].length;++m)p.push(a[u][m][f]);let h=$a(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}}return l}function $a(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new ge(a,e,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=u.count;f<p;f++)for(let h=0;h<e;h++){let m=u.getComponent(f,h);o.setComponent(f+d,h,m)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var sd="summer";function Qa(s){sd=s}var Sn=new Map,od=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],ad=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function tl(s,t=!1){for(let e of od)Sn.has(e)||Sn.set(e,await s(e));if(t)for(let e of ad)Sn.has(e)||Sn.set(e,await s(e))}function ld(s){let t=Sn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var Za=new Map;function ht(s,t={}){let e=JSON.stringify([new Et(s).getHex(),t]),n=Za.get(e);return n||(n=new se({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?ld(t.map):null,side:t.side??Ii}),t.map&&Sn.has(t.map+"_nor")&&(n.normalMap=Sn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Et(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Za.set(e,n)),n}var Nt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Yt(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Me(i);r.colorSpace=Wt,n.repeat&&(r.wrapS=r.wrapT=_e);let a=new se({map:r,roughness:n.rough??.7});return n.glow&&(a.emissive=new Et(16777215),a.emissiveMap=r,a.emissiveIntensity=n.glow),n.lamp&&(a.userData.lamp=!0),n.indoor&&(a.userData.indoor=!0),n.clean&&(a.userData.clean=!0),n.metal&&(a.metalness=n.metal),a}function jt(s,t,e,n){let i=te(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let a=i()*t,o=i()*e,l=6+i()*t*.18,c=4+i()*e*.12,u=s.createRadialGradient(a,o,0,a,o,Math.max(l,c)),d=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(a,o,l,c,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let a=i()*t,o=e*(.2+i()*.8),l=1+i()*3,c=s.createLinearGradient(0,0,0,o);c.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=c,s.fillRect(a,0,l,o)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let a=i()*t,o=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(a,o);for(let c=0;c<6+i()*14;c++)l+=(i()-.5)*1.2,a+=Math.cos(l)*(3+i()*6),o+=Math.sin(l)*(3+i()*6),s.lineTo(a,o);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let a=i()*t,o=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(a,o,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let a=i()*t,o=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(a,o,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let c=s.createLinearGradient(0,o,0,o+12+i()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=c,s.fillRect(a-1,o,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let a=0;a<40*n.moss;a++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function el(s="#77736d"){return bo("wa"+s,()=>Yt(512,512,(t,e,n)=>{let i=Sn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=te(5);for(let a=0;a<5;a++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);jt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let a=0;a<7;a++){let o=r()*e,l=r()*n,c=20+r()*60,u=t.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(o-c,l-c,2*c,2*c)}{let a=t.createLinearGradient(e*.3,0,e*.7,0);a.addColorStop(0,"rgba(230,225,215,0)"),a.addColorStop(.5,"rgba(230,225,215,.12)"),a.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=a,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function nl(s="#6d7678"){return bo("ps"+s,()=>Yt(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),il(t,e,n,600,.06,13),jt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Ka=new Map;function bo(s,t,e=!1){let n=Ka.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),Ka.set(s,n)),n}function il(s,t,e,n,i,r){let a=te(r);for(let o=0;o<n;o++)s.fillStyle=a()<.5?`rgba(0,0,0,${i*a()})`:`rgba(255,255,255,${i*a()})`,s.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}function rl(s,t=8,e={}){return bo("sd"+s+t+e.roof,()=>Yt(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let a=i/t;for(let l=0;l<i;l+=a){let c=e.roof?n.createLinearGradient(0,l,0,l+a):n.createLinearGradient(l,0,l+a,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,e.roof?n.fillRect(0,l,i,a):n.fillRect(l,0,a,r)}let o=te(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,2+o()*6,10+o()*40);il(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+o()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(o()*4)*i/4;n.fillStyle=`rgba(${o()<.5?"40,30,25":"150,140,125"},${.12+o()*.1})`,n.fillRect(l,o()*r*.5,i/4,r*.5)}jt(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var Ja=new Map;function Xe(s="#bdbab3",t=!0){let e=s+t,n=Ja.get(e);if(!n){let i=te(7);n=Yt(256,256,(r,a,o)=>{r.fillStyle=s,r.fillRect(0,0,a,o);for(let l=0;l<5e3;l++){let c=i();r.fillStyle=c<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*a,i()*o,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*a,i()*o,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,a,2),r.fillRect(0,0,2,o)),jt(r,a,o,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*a,i()*o,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),Ja.set(e,n)}return n}var H_=new D(0,1,0);function te(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Di=[],Yr=[],$r=!0;function vo(s){$r=s}var qr=null;var ni=s=>qr?qr.ax-s:s,ii=s=>qr?qr.az-s:s;function an(s,t,e,n,i){s=ni(s),e=ni(e),t=ii(t),n=ii(n),$r&&Di.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function sl(s,t,e,n,i,r){s=ni(s),t=ni(t),e=ii(e),n=ii(n),$r&&Di.push({x0:Math.min(s,t),z0:e,x1:Math.max(s,t),z1:n,y0:i,y1:r,axis:1})}function ri(s,t,e,n,i,r){s=ni(s),e=ni(e),t=ii(t),n=ii(n),$r&&Yr.push({x:(s+e)/2,z:(t+n)/2,w:Math.abs(e-s)/2,d:Math.abs(n-t)/2,y0:i,y1:r})}function Zr(s,t,e){if(!e.length)return;let n=We(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new xt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Xt(n,t))}var Ni=(s,t,e,n,i=1,r=1,a=1,o=0,l=0,c=0)=>{let u=new Bt().compose(new D(t,e,n),new ye().setFromEuler(new nn(c,o,l)),new D(i,r,a)),d=s.clone().applyMatrix4(u);return d.userData={...s.userData},d},ja=new Map;function Mo(s,t="leaf"){let e=s+t,n=ja.get(e);if(!n){let i=te(t==="needle"?5:9);n=Yt(128,128,(r,a,o)=>{r.clearRect(0,0,a,o);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let d=16+i()*96,f=16+i()*96;for(let p=0;p<40;p++){let h=i()*6.283,m=8+i()*16;r.strokeStyle=c(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(d,f),r.lineTo(d+Math.cos(h)*m,f+Math.sin(h)*m),r.stroke()}}else for(let u=0;u<70;u++){let d=12+i()*104,f=12+i()*104,p=i()*6.283,h=5+i()*7;r.fillStyle=c(.55+i()*.8),r.beginPath(),r.ellipse(d,f,h,h*.5,p,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ie,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Xr,ja.set(e,n)}return n}function ol(s,t,e,n,i,r,a,o){let l=new Jt(1,1);l.userData.keepUV=!0;let c=Math.round(8+r*o*a*7),u=n+a*.45;for(let d=0;d<c;d++){let f=t()*6.283,p=Math.acos(1-t()*1.6),h=.5+.5*Math.sqrt(t()),m=Math.sin(p)*Math.cos(f)*h,_=Math.cos(p)*h,x=Math.sin(p)*Math.sin(f)*h,b=(.35+t()*.35)*Math.min(r,o,1.6),g=_<.3?0:_<.7?1:2,y=e+m*r*.5,S=n+_*a,T=i+x*o*.5;for(let w of[0,1.5708]){let E=Ni(l,y,S,T,b,b,b,t()*6.283+w,(t()-.5)*1.2,(t()-.5)*1.2),I=new D(y-e,(S-u)*1.5,T-i).normalize(),C=E.attributes.normal;for(let L=0;L<C.count;L++)C.setXYZ(L,I.x,I.y,I.z);s[Math.min(3,g+(t()<.25?1:0))].push(E)}}}function To(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function al(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=s.n,u=s.h[a*c+r],d=s.h[a*c+r+1],f=s.h[(a+1)*c+r],p=s.h[(a+1)*c+r+1];return(u*(1-o)+d*o)*(1-l)+(f*(1-o)+p*o)*l}var Jr=class{constructor(t,e){this.near=t;this.far=e;Ze(this,"base",0);Ze(this,"override",null);Ze(this,"hole",null)}raw(t,e){let n=al(this.near,t,e);return n!==n&&(n=al(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let a=0;a<n;a++)for(let o=0;o<n;o++)r[a*n+o]=t(-e.half+o*e.spacing,-e.half+a*e.spacing)?1:0;for(let a=0;a<2;a++){let o=e.h.slice();for(let l=i;l<n-i;l++)for(let c=i;c<n-i;c++){if(r[l*n+c])continue;let u=0,d=0;for(let f=-i;f<=i;f++)for(let p=-i;p<=i;p++){let h=(l+f)*n+c+p;if(r[h])continue;let m=3-Math.max(Math.abs(p),Math.abs(f));u+=o[h]*m,d+=m}d&&(e.h[l*n+c]=u/d)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function ll(s,t,e,n,i){let r=Math.round(2*t/e)+1,a=new Float32Array(r*r*3),o=new Float32Array(r*r*2);for(let u=0;u<r;u++)for(let d=0;d<r;d++){let f=-t+d*e,p=-t+u*e,h=u*r+d,m=s.height(f,p);n>0&&Math.abs(f)<n&&Math.abs(p)<n&&(m-=i),a[h*3]=f,a[h*3+1]=m,a[h*3+2]=p,o[h*2]=d/(r-1),o[h*2+1]=1-u/(r-1)}let l=[];for(let u=0;u<r-1;u++)for(let d=0;d<r-1;d++){let f=u*r+d,p=f+1,h=f+r,m=h+1;if(s.hole){let _=-t+(d+.5)*e,x=-t+(u+.5)*e,b=e*.5;if(s.hole(_-b,x-b)||s.hole(_+b,x-b)||s.hole(_-b,x+b)||s.hole(_+b,x+b)||s.hole(_,x))continue}l.push(f,h,p,p,h,m)}let c=new zt;return c.setAttribute("position",new ge(a,3)),c.setAttribute("uv",new ge(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function Ue(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Kr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let a=Ue(e,n),o=Ue(e+1,n),l=Ue(e,n+1),c=Ue(e+1,n+1);return a+(o-a)*i+(l-a)*r+(a-o-l+c)*i*r}var cd=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),So=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function wo(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let a=r.getContext("2d");a.drawImage(s,0,0);let o=a.getImageData(0,0,n,i),l=o.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=cd(u);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let f=(u*n+d)*4,p=c[l[f]],h=c[l[f+1]],m=c[l[f+2]],_=.2126*p+.7152*h+.0722*m;p=(_+(p-_)*.8)*.9+.012,h=(_+(h-_)*.8)*.9+.013,m=(_+(m-_)*.8)*.9+.013;let x=.2126*p+.7152*h+.0722*m;if(x>.1){let b=(.1+(x-.1)*.35)/x;p*=b,h*=b,m*=b}if(t<1e3&&!(h>p*1.1&&h>m*1.06&&h>.02)){let b=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,y=Ue(Math.floor(b/3),Math.floor(g/3)),S=.95+.1*Ue(d,u),T=(.2+.035*y)*S;p=T*1.02*.8+p*.2,h=T*.8+h*.2,m=T*.94*.8+m*.2}else if(t<1e3&&(()=>{let b=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i;if(b<-10||b>120||g<-50||g>35)return!1;let y=e.height(b,g);return y>4.5&&y<12})()){let b=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,y=.85+.3*Ue(d,u);if(Kr(b*.35,g*.35)>.5)p=.034*y,h=.058*y,m=.022*y;else{let T=Math.floor(e.height(b,g)*2.5)%2?1:.86;p=.13*T*y,h=.118*T*y,m=.098*T*y}}else if(t<1e3){let b=-t+(d+.5)*2*t/n,g=-t+(u+.5)*2*t/i,y=Kr(b*.22+11,g*.22+5)*.7+Kr(b*.6,g*.6)*.3,S=.8+.4*Ue(d,u);if(y>.6)p=(.045*.7+p*.3)*S,h=(.085*.7+h*.3)*S,m=(.03*.7+m*.3)*S;else if(y>.57){let T=.26*(.95+.1*Ue(d,u));p=T*1.01,h=T,m=T*.96}else{let T=Ue(Math.floor(b/3),Math.floor(g/3)),w=.95+.1*Ue(d,u),E=(.2+.035*T)*w;p=E*1.02*.85+p*.15,h=E*.85+h*.15,m=E*.94*.85+m*.15}}l[f]=So(p),l[f+1]=So(h),l[f+2]=So(m),l[f+3]=255}return a.putImageData(o,0,0),r}function cl(s,t){let e=new Me(s);e.colorSpace=Wt,e.anisotropy=8,e.name=t;let n=new se({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new gt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function ul(s,t,e,n=1){let i=new ie,r=new Xt(ll(s,3e3,25*n,630,4),cl(e,"photo_far"));r.receiveShadow=!0,i.add(r);let a=new Xt(ll(s,640,2.5*n,0,0),cl(t,"photo_near"));return a.receiveShadow=!0,i.add(a),i}var ln=class s{constructor(t){Ze(this,"pts");Ze(this,"cum");Ze(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let d=1,f=e.length-1;for(;d<f;){let p=d+f>>1;e[p]<t?d=p+1:f=p}i=d}let r=n[i-1],a=n[i],o=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/o,c=(a[0]-r[0])/o,u=(a[1]-r[1])/o;return{x:r[0]+(a[0]-r[0])*l,z:r[1]+(a[1]-r[1])*l,dx:c,dz:u}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let a=this.at(this.len*r/i);n.push([a.x,a.z])}for(let r=0;r<e;r++){let a=[n[0]];for(let o=1;o<n.length-1;o++)a.push([(n[o-1][0]+2*n[o][0]+n[o+1][0])/4,(n[o-1][1]+2*n[o][1]+n[o+1][1])/4]);a.push(n[n.length-1]),n=a}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let a=this.len*r/i,o=this.at(a),l=this.dir(a,Math.min(2,e*2)),c=typeof t=="number"?t:t(a);n.push([o.x+l.dz*c,o.z-l.dx*c])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let a=0;a<=r;a++){let o=this.at(t+(e-t)*a/r);i.push([o.x,o.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let a=1;a<this.pts.length;a++){let o=this.pts[a-1],l=this.pts[a],c=l[0]-o[0],u=l[1]-o[1],d=c*c+u*u||1e-9,f=((t-o[0])*c+(e-o[1])*u)/d;f=Math.max(0,Math.min(1,f));let p=o[0]+c*f,h=o[1]+u*f,m=(t-p)**2+(e-h)**2;if(m<n){n=m,i=this.cum[a-1]+Math.sqrt(d)*f;let _=Math.sqrt(d);r=((t-o[0])*u-(e-o[1])*c)/_*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function qe(s,t,e,n={}){let i=n.step??2,r=n.tile??2,a=n.s0??0,o=n.s1??s.len,l=Math.max(1,Math.ceil((o-a)/i)),c=t.length,u=n.closed?[...t,t[0]]:t,d=u.length,f=[0];for(let x=1;x<d;x++)f.push(f[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));let p=[],h=[],m=[];for(let x=0;x<=l;x++){let b=a+(o-a)*x/l,g=s.at(b),y=s.dir(b,Math.min(3,i)),S=e(b),T=n.lateral?n.lateral(b):0;for(let w=0;w<d;w++){let E=u[w][0]+T;p.push(g.x+y.dz*E,S+u[w][1],g.z-y.dx*E),h.push(b/r,f[w]/r)}}for(let x=0;x<l;x++)for(let b=0;b<d-1;b++){let g=x*d+b,y=g+1,S=g+d,T=S+1;m.push(g,y,S,y,T,S)}let _=new zt;return _.setAttribute("position",new xt(p,3)),_.setAttribute("uv",new xt(h,2)),_.setIndex(m),_.computeVertexNormals(),_}function Ui(s,t,e=0,n=s.len,i){let r=[];for(let a=e;a<=n;a+=t){let o=a+(i?i():0),l=s.at(o),c=s.dir(o,1.5);r.push({s:o,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return r}var hl=Math.hypot(2385,-1970),ce={x:2385/hl,z:-1970/hl},Ve={x:ce.z,z:-ce.x},Ao=(s,t)=>({x:s*ce.x+t*Ve.x,z:s*ce.z+t*Ve.z}),xe=(s,t)=>({u:s*ce.x+t*ce.z,v:s*Ve.x+t*Ve.z}),Dn=-1.2,Te=Dn-1,ee=1.75,Ye=2.4,Ft=Ye+1.1,Tn=[-124,98],un=[-224,98],fl=1.62,Eo=[-31,-17],cn={u:-99,v:28.6,eyeH:1.55,look:Math.PI,pitch:.05,fov:70},dl=(()=>{let s=Ao(cn.u,cn.v),t=Math.cos(cn.look)*ce.x+Math.sin(cn.look)*Ve.x,e=Math.cos(cn.look)*ce.z+Math.sin(cn.look)*Ve.z;return{x:s.x,z:s.z,y:Ft+cn.eyeH,yaw:Math.atan2(e,t),pitch:cn.pitch,fov:cn.fov}})();var Z_={u0:-260,v0:-14,y0:Dn-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};var K_=Dn-1.5;var pl=s=>Math.round(s[0]*10)+","+Math.round(s[1]*10);function ml(s,t,e,n=1100){let i=s.rails.filter(c=>c!==t&&e(c)&&c.g.length>1),r=new Set([t.id]),a=[...t.g];for(let c of[1,0])for(let u=0;u<60;u++){let d=c?a[a.length-1]:a[0],f=c?a[a.length-2]:a[1];if(Math.hypot(d[0],d[1])>n)break;let p=pl(d),h=d[0]-f[0],m=d[1]-f[1],_=Math.hypot(h,m)||1,x=null,b=-2,g=!1;for(let S of i)if(!r.has(S.id))for(let T of[!1,!0]){let w=T?[...S.g].reverse():S.g;if(pl(w[0])!==p)continue;let E=w[1][0]-w[0][0],I=w[1][1]-w[0][1],C=Math.hypot(E,I)||1,L=(h*E+m*I)/(_*C);L>b&&(b=L,x=S,g=T)}if(!x||b<.9)break;r.add(x.id);let y=g?[...x.g].reverse():x.g;a=c?[...a,...y.slice(1)]:[...[...y].reverse().slice(0,-1),...a]}let o=xe(a[0][0],a[0][1]).u,l=xe(a[a.length-1][0],a[a.length-1][1]).u;return new ln(o<l?a:[...a].reverse())}function Ro(s,t){let e=s.pts.map(n=>xe(n[0],n[1]));for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n];if((i.u-t)*(r.u-t)<=0&&i.u!==r.u){let a=(t-i.u)/(r.u-i.u);return i.v+(r.v-i.v)*a}}return NaN}function gl(s){let e=s.rails.filter(p=>!p.tunnel&&p.svc===null&&(p.name??"").match(/総武|越中島|新金/)).map(p=>({r:p,v:Ro(new ln(p.g),-60)})).filter(p=>p.v===p.v&&Math.abs(p.v)<70).sort((p,h)=>p.v-h.v),n=p=>(p.name??"").match(/緩行/)?"local":(p.name??"").match(/総武本線|快速/)?"rapid":"freight",i=e.filter(p=>n(p.r)==="local"),r=e.filter(p=>n(p.r)==="rapid"),a=e.filter(p=>n(p.r)==="freight");if(i.length<2||r.length<2)throw Error("tracks not found in osm.json");let o=p=>h=>h.name===p.name&&h.svc===null,c=[i[0],i[1],r[0],r[1]].map(p=>ml(s,p.r,o(p.r))).map(p=>p.smooth(2,8)),u=a.map(p=>ml(s,p.r,h=>n(h)==="freight",700).smooth(2,8)),d=(p,h,m)=>{let _=Ao((h+m)/2,Ro(p,(h+m)/2));return p.project(_.x,_.z).s},f=(p,h)=>Ro(c[p],h);return{tracks:c,freight:u,mids:c.map((p,h)=>h<2?d(p,Tn[0],Tn[1]):d(p,un[0],un[1])),railY:()=>Ye,vAt:f}}var B=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new xt(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Co=(s,t,e,n,i,r,a=0,o=0,l=0)=>{let c=new re(s,t,e);return c.rotateZ(l),c.rotateX(o),c.rotateY(a),c.translate(n,i,r),c},Zt=(s,t,e,n=4)=>{let i=new D().subVectors(t,s),r=new ae(e,e,i.length(),n,1,!0);return r.applyQuaternion(new ye().setFromUnitVectors(new D(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Po=(s,t)=>Math.atan2(s,t);function Nn(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=We(e.slice(i,i+n).map(a=>{let o=a.index?a.toNonIndexed():a;for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&o.deleteAttribute(l);return o.attributes.normal||o.computeVertexNormals(),o}),!1);if(r){let a=new Xt(r,t);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}}}function jr(s,t,e=800){for(let[n,i]of t)Nn(s,n,i,e);t.clear()}function ue(s,t){let e=0,n=s.len;for(let i=0;i<44;i++){let r=(e+n)/2,a=s.at(r);xe(a.x,a.z).u<t?e=r:n=r}return(e+n)/2}function kt(s,t,e){let n=s.at(ue(s,e)),i=t.at(ue(t,e)),r=s.dir(ue(s,e),4),a=t.dir(ue(t,e),4),o=r.dx+a.dx,l=r.dz+a.dz,c=Math.hypot(o,l);o/=c,l/=c;let u=l,d=-o,f=Math.abs((i.x-n.x)*u+(i.z-n.z)*d)/2;return{x:(n.x+i.x)/2,z:(n.z+i.z)/2,dx:o,dz:l,nx:u,nz:d,half:f}}var it=(s,t,e,n)=>new D(s.x+s.dx*t+s.nx*e,n,s.z+s.dz*t+s.nz*e);function de(s,t,e,n,i,r=0){let a=new Bt().makeBasis(new D(t.nx,0,t.nz),new D(0,1,0),new D(t.dx,0,t.dz));r&&s.rotateY(r),s.applyMatrix4(a);let o=it(t,e,n,i);return s.translate(o.x,o.y,o.z),s}var Mt=(s,t,e,n,i,r,a,o=0)=>de(new re(t,e,n),s,i,r,a,o);function xl(s,t,e,n,i,r,a=2,o=1.5){let l=typeof t=="number"?()=>t:t,c=typeof e=="number"?()=>e:e,u=typeof r=="number"?()=>r:r,d=Math.max(1,Math.ceil(Math.abs(i-n)/o)),f=[],p=[],h=[];for(let x=0;x<=d;x++){let b=n+(i-n)*x/d,g=s.at(b),y=s.dir(b,2),S=u(b);for(let T of[l(b),c(b)]){let w=g.x+y.dz*T,E=g.z-y.dx*T;f.push(w,S,E),p.push(w/a,-E/a)}}for(let x=0;x<d;x++){let b=x*2,g=b+1,y=b+2,S=b+3;h.push(b,y,g,g,y,S)}let m=new zt;if(m.setAttribute("position",new xt(f,3)),m.setAttribute("uv",new xt(p,2)),m.setIndex(h),m.computeVertexNormals(),m.attributes.normal.getY(0)<0){for(let x=0;x<h.length;x+=3){let b=h[x+1];h[x+1]=h[x+2],h[x+2]=b}m.setIndex(h),m.computeVertexNormals()}return m}var ud=()=>({ballast:ht(13813430,{map:"ballast_light",rough:.95}),sleeper:Xe("#77726a",!1),rail:ht(6109736,{rough:.8,metal:.3}),head:ht(12894908,{rough:.22,metal:.9}),steel:nl("#7c8480"),galv:ht(13225160,{rough:.45,metal:.35}),wire:ht(2762274,{rough:.5,metal:.6}),copper:ht(5982776,{rough:.45,metal:.7}),insul:ht(7031354,{rough:.4}),conc:Xe("#a8a49c"),concDark:Xe("#85817a",!1),wall:Yt(256,256,(s,t,e)=>{s.fillStyle="#a29e95",s.fillRect(0,0,t,e);let n=te(23);for(let i=0;i<4e3;i++)s.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,s.fillRect(n()*t,n()*e,1.5,1.5);jt(s,t,e,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),s.fillStyle="rgba(50,48,44,.35)",s.fillRect(0,0,2,e),s.fillStyle="rgba(50,48,44,.2)",s.fillRect(0,e*.5,t,1.5)},{repeat:!0,rough:.9})});function _l(s,t,e,n,i,r,a){let l=()=>r;if(B(s,t.ballast,qe(e,[[2,ee-r],[1.4,-.32],[-1.4,-.32],[-2,ee-r]],l,{s0:n,s1:i,step:3,tile:3})),a)for(let c of Ui(e,.62,n+.3,i))B(s,t.sleeper,Co(2,.16,.24,c.x,r-.25,c.z,Po(c.dx,c.dz)+Math.PI/2));for(let c of[.5335,-.5335])B(s,t.rail,qe(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4})),B(s,t.head,qe(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4}))}function hd(s,t,e,n,i,r,a,o,l){for(let c of Ui(n,a,i,r)){if(l(c.s))continue;let u=c.dz,d=-c.dx,f=e.map(b=>{let g=b.project(c.x,c.z);return g.dist<20?(b.at(g.s).x-c.x)*u+(b.at(g.s).z-c.z)*d:NaN}).filter(b=>b===b);if(!f.length)continue;let p=Math.min(...f)-2.6,h=Math.max(...f)+2.6,m=o-.4,_=7,x=(b,g)=>new D(c.x+u*b,m+g,c.z+d*b);for(let b of[p,h]){B(s,t.galv,Co(.34,_,.24,c.x+u*b,m+_/2,c.z+d*b,Po(c.dx,c.dz)));for(let g=.6;g<_-.4;g+=.55)B(s,t.galv,Zt(x(b-.15,g),x(b+.15,g+.5),.018))}for(let b of[_-.15,_-.85])B(s,t.galv,Zt(x(p,b),x(h,b),.05,5));for(let b=p;b<h-.6;b+=.7)B(s,t.galv,Zt(x(b,_-.85),x(b+.7,_-.15),.02));for(let b of f)B(s,t.galv,Zt(x(b+.2,_-.85),x(b+.2,5.95),.03)),B(s,t.insul,Zt(x(b+.2,6.2),x(b+.2,5.85),.05,6)),B(s,t.galv,Zt(x(b+.2,5.85),x(b,5.25),.022))}fd(s,t,e,n,i,r,a,o)}function fd(s,t,e,n,i,r,a,o){for(let l of e){let c=l.project(n.at(i).x,n.at(i).z).s,u=l.project(n.at(r).x,n.at(r).z).s,d=2.5,f=null,p=null;for(let h=c;h<=u;h+=d){let m=l.at(h),_=(h-c)%a/a,x=4*_*(1-_)*.55,b=Math.sin((h-c)/a*Math.PI)*.2,g=l.dir(h),y=g.dz,S=-g.dx,T=new D(m.x+y*b*.3,o+6.35-x,m.z+S*b*.3),w=new D(m.x+y*b,o+5.1,m.z+S*b);f&&(B(s,t.wire,Zt(f,T,.014,3)),B(s,t.copper,Zt(p,w,.012,3))),Math.round(h/d)%2===0&&B(s,t.wire,Zt(T,w,.005,3)),f=T,p=w}}}var Fi=[-720,520];function bl(s){let t=new ie,e=new Map,n=ud(),[i,r,a,o]=s.tracks,l=s.freight.length?s.freight:[o],c=g=>{let y=-1e9;for(let S of[o,...l]){let T=ue(S,g),w=S.at(T),E=yl(w.x,w.z);Math.abs(Io(w.x,w.z)-g)<3&&(y=Math.max(y,E))}return y},u=Fi[0],d=Fi[1],f=ue(i,u),p=ue(i,d),h=g=>{let y=i.at(g),S=Io(y.x,y.z),T=c(S),w=yl(y.x,y.z);return T-w+3};B(e,n.concDark,xl(i,-3.4,h,f,p,ee-.02,4,4));let m=Ye+1.1,_=(g,y)=>{let S=[],T=[],w=[],E=Math.ceil((p-f)/4);for(let C=0;C<=E;C++){let L=f+(p-f)*C/E,v=i.at(L),M=i.dir(L,2),P=g(L),A=v.x+M.dz*P,R=v.z-M.dx*P;for(let[N,O]of[[Dn-.3,0],[m,1],[m,2],[m,3]]){let Y=O>=2?-y*.25:0,nt=M.dz*Y,Q=-M.dx*Y;S.push(A+nt,O===3?ee:N,R+Q),T.push(L/3,(O===3?ee:N)/3)}}for(let C=0;C<E;C++)for(let L=0;L<3;L++){let v=C*4+L,M=v+1,P=v+4,A=P+1;y>0?w.push(v,P,M,M,P,A):w.push(v,M,P,M,A,P)}let I=new zt;I.setAttribute("position",new xt(S,3)),I.setAttribute("uv",new xt(T,2)),I.setIndex(w),I.computeVertexNormals(),B(e,n.wall,I)};_(()=>-3.4,-1),_(h,1);for(let g of[i,r,a,o]){let y=ue(g,u),S=ue(g,d);for(let[T,w,E]of[[y,ue(g,-420),!1],[ue(g,-420),ue(g,300),!0],[ue(g,300),S,!1]])_l(e,n,g,T,w,Ye,E)}for(let g of s.freight){let y=Math.max(0,ue(g,u)),S=Math.min(g.len,ue(g,d));S>y&&_l(e,n,g,y,S,Ye,!1)}let x=g=>{let y=o.at(g),S=Io(y.x,y.z);return S>un[0]-6&&S<un[1]+6},b=[i,r,a,o,...s.freight];return hd(e,n,b,o,ue(o,u),ue(o,d),50,Ye,x),jr(t,e),t}var Io=(s,t)=>xe(s,t).u,yl=(s,t)=>xe(s,t).v;var dd=()=>({asphalt:(()=>{let s=vl("#787772",11);return s.userData.weather=.08,s})(),worn:(()=>{let s=vl("#83827d",12);return s.userData.weather=.05,s})(),coping:Xe("#bdbab2",!1),white:ht(15658730,{rough:.7}),tactile:Yt(128,128,(s,t,e)=>{s.fillStyle="#d4ad2e",s.fillRect(0,0,t,e);for(let n=8;n<e;n+=16)for(let i=8;i<t;i+=16)s.fillStyle="rgba(255,238,160,.55)",s.beginPath(),s.arc(i,n,4.2,0,7),s.fill(),s.fillStyle="rgba(90,70,10,.3)",s.beginPath(),s.arc(i+1,n+1.6,3.4,0,3.2),s.fill();s.fillStyle="rgba(70,55,10,.35)",s.fillRect(0,0,t,1.5),s.fillRect(0,0,1.5,e),jt(s,t,e,{stains:.5,gum:.4,seed:8})},{repeat:!0,rough:.6}),edgeTile:Yt(128,128,(s,t,e)=>{s.fillStyle="#a9a8a2",s.fillRect(0,0,t,e),s.fillStyle="rgba(60,60,58,.25)",s.fillRect(0,0,t,1.5),s.fillRect(0,0,1.5,e),jt(s,t,e,{stains:.6,gum:.5,seed:9})},{repeat:!0,rough:.7}),queue:ht(2781904,{rough:.5}),platFace:Xe("#a39f97",!1),under:ht(2828840,{rough:.95}),pipe:ht(6120036,{rough:.6,metal:.4}),trough:Xe("#8f8c85",!1),column:Yt(64,256,(s,t,e)=>{s.fillStyle="#c4d1cd",s.fillRect(0,0,t,e),jt(s,t,e,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:Yt(128,128,(s,t,e)=>{s.fillStyle="#f2f0ea",s.fillRect(0,0,t,e),s.fillStyle="#d23a2c";for(let n=-4;n<8;n++)s.beginPath(),s.moveTo(n*32,0),s.lineTo(n*32+16,0),s.lineTo(n*32+16+e,e),s.lineTo(n*32+e,e),s.fill()},{repeat:!0,rough:.5}),orange:ht(14715428,{rough:.55}),steel:ht(5918790,{rough:.65,metal:.1}),girder:ht(8023387,{rough:.65,metal:.05}),steelLight:ht(11120298,{rough:.5,metal:.3}),deckUnder:rl("#3a322a",10,{roof:!0}),roofTop:ht(14277334,{rough:.5,metal:.3}),fascia:ht(15790316,{rough:.45,metal:.1}),skylight:(()=>{let s=ht(4241640,{rough:.3,emissive:6081268,glow:1.3});return s.side=Ie,s.userData.clean=!0,s.userData.giEmit=.1,s.userData.giAlbedo=.2,s})(),lamp:(()=>{let s=ht(16776694,{emissive:16775404,glow:1.5,rough:.4});return s.userData.clean=!0,s})(),blueLamp:(()=>{let s=ht(10474751,{emissive:4037887,glow:1.3,rough:.4});return s.userData.clean=!0,s})(),housing:ht(14211798,{rough:.5,metal:.2}),mirror:ht(14673642,{rough:.06,metal:1}),black:ht(1447704,{rough:.6}),bench:ht(2778040,{rough:.45}),benchFrame:ht(10396579,{rough:.4,metal:.6}),room:(()=>{let s=Yt(256,256,(t,e,n)=>{t.fillStyle="#f1f0eb",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=64)t.fillStyle="rgba(0,0,0,.08)",t.fillRect(i,0,2,n);jt(t,e,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return s.userData.weather=.06,s})(),pdWhite:(()=>{let s=ht(15922161,{rough:.4,metal:.02});return s.userData.clean=!0,s.userData.weather=.04,s})(),pdCap:(()=>{let s=ht(16185076,{rough:.35,metal:.05});return s.userData.clean=!0,s})(),pdGlass:(()=>{let s=ht(11058368,{opacity:.28,rough:.05,metal:.4});return s.side=Ie,s.userData.clean=!0,s})(),pdGrey:ht(12172476,{rough:.4,metal:.3}),pdBlue:ht(2381744,{rough:.4}),glass:(()=>{let s=ht(2831416,{rough:.08,metal:.6});return s.userData.clean=!0,s})(),alu:ht(13817300,{rough:.3,metal:.7}),concFloor:Xe("#c7c3ba",!1),tile:Yt(256,256,(s,t,e)=>{s.fillStyle="#d8d4ca",s.fillRect(0,0,t,e);for(let n=0;n<=8;n++)s.fillStyle="rgba(80,76,70,.25)",s.fillRect(n*32,0,1.5,e),s.fillRect(0,n*32,t,1.5);jt(s,t,e,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:ht(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let s=ht(10467516,{opacity:.35,rough:.1,metal:.3});return s.side=Ie,s})(),stairStep:Xe("#9e9a92",!1),nosing:ht(13938746,{rough:.6}),escal:ht(3816768,{rough:.4,metal:.6}),vend:Yt(256,512,(s,t,e)=>{s.fillStyle="#eceef0",s.fillRect(0,0,t,e),s.fillStyle="#1f6fb8",s.fillRect(0,0,t,40),s.fillStyle="#20262a",s.fillRect(18,56,t-36,250);let n=te(4);for(let i=0;i<4;i++)for(let r=0;r<7;r++)s.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],s.fillRect(28+r*29,70+i*60,18,40),s.fillStyle="#d23",s.fillRect(30+r*29,114+i*60,14,4);s.fillStyle="rgba(255,255,255,.14)",s.fillRect(18,56,(t-36)*.45,250),s.fillStyle="#c9ccd0",s.fillRect(18,320,t-36,90),s.fillStyle="#2b2f33",s.fillRect(40,430,t-80,50)},{rough:.4,glow:.25})});function vl(s,t){return Yt(512,512,(e,n,i)=>{e.fillStyle=s,e.fillRect(0,0,n,i);let r=te(t);for(let a=0;a<26e3;a++){let o=r();e.fillStyle=o<.5?`rgba(0,0,0,${.03+r()*.06})`:`rgba(255,255,255,${.03+r()*.05})`,e.fillRect(r()*n,r()*i,1+r()*1.6,1+r()*1.6)}for(let a=0;a<40;a++){let o=r()*n,l=r()*i,c=30+r()*90,u=e.createRadialGradient(o,l,0,o,l,c),d=r()<.5;u.addColorStop(0,d?`rgba(40,40,42,${.04+r()*.05})`:`rgba(235,235,230,${.04+r()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(o-c,l-c,2*c,2*c)}jt(e,n,i,{stains:.5,cracks:.35,gum:.8,seed:t})},{repeat:!0,rough:.8})}function Ot(s,t,e,n,i,r=2,a=!0){let o=Math.max(1,Math.ceil((e-t)/n)),l=[],c=[],u=[];for(let m=0;m<=o;m++){let _=t+(e-t)*m/o,x=kt(s.A,s.B,_),[b,g]=i(x,_);l.push(b.x,b.y,b.z,g.x,g.y,g.z);let y=Math.hypot(g.x-b.x,g.z-b.z)+Math.abs(g.y-b.y);c.push(_/r,0,_/r,y/r)}for(let m=0;m<o;m++){let _=m*2,x=_+1,b=_+2,g=_+3;u.push(_,b,x,x,b,g)}let d=new zt;if(d.setAttribute("position",new xt(l,3)),d.setAttribute("uv",new xt(c,2)),d.setIndex(u),d.computeVertexNormals(),Math.abs(l[4]-l[1])<.001){if(d.attributes.normal.getY(0)<0!=(a==="down")){for(let m=0;m<u.length;m+=3){let _=u[m+1];u[m+1]=u[m+2],u[m+2]=_}d.setIndex(u),d.computeVertexNormals()}return d}if(!a)return d;let p=d.clone(),h=[...u];for(let m=0;m<h.length;m+=3){let _=h[m+1];h[m+1]=h[m+2],h[m+2]=_}return p.setIndex(h),p.computeVertexNormals(),We([d.toNonIndexed(),p.toNonIndexed()],!1)}var Ct=s=>s.half-fl;function pd(s,t){let e=t>0,[n,i]=s.prev,[r,a]=s.next;return Yt(1024,320,(o,l,c)=>{o.fillStyle="#fbfbf8",o.fillRect(0,0,l,c),o.fillStyle="#fff",o.strokeStyle=s.color,o.lineWidth=9,o.beginPath(),o.roundRect(40,30,96,96,14),o.fill(),o.stroke(),o.fillStyle="#222",o.font=`700 30px ${Nt}`,o.textAlign="center",o.fillText(s.code,88,72),o.font=`700 40px ${Nt}`,o.fillText(s.num,88,113),o.fillStyle="#1b1b1b",o.font=`700 118px ${Nt}`,o.fillText("\u3057\u3093\u3053\u3044\u308F",l/2+30,128),o.font=`500 40px ${Nt}`,o.fillText("\u65B0\u5C0F\u5CA9",l/2+30,180),o.font=`500 30px ${Nt}`,o.fillText("Shin-Koiwa",l/2+30,214),o.fillStyle="#1f8a4c",o.fillRect(0,232,l,c-232),o.fillStyle="#fff",o.font=`600 34px ${Nt}`;let u=e?[n,i]:[r,a],d=e?[r,a]:[n,i];o.textAlign="left",o.fillText("\u25C0 "+u[0],34,276),o.font=`400 22px ${Nt}`,o.fillText(u[1],66,304),o.font=`600 34px ${Nt}`,o.textAlign="right",o.fillText(d[0]+" \u25B6",l-34,276),o.font=`400 22px ${Nt}`,o.fillText(d[1],l-66,304),jt(o,l,c,{stains:.15,seed:12})},{rough:.45})}function md(s,t,e){let n=s.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)",i=s.name==="rapid"?"S\u014Dbu Line (Rapid)":"S\u014Dbu Line (Local)";return Yt(1024,352,(r,a,o)=>{r.fillStyle="#34383c",r.fillRect(0,0,a,o);for(let u of[8,a-120])r.fillStyle="#f6f6f3",r.fillRect(u,10,112,128),r.fillStyle="#1e1e1e",r.font=`700 104px ${Nt}`,r.textAlign="center",r.fillText(String(t),u+56,114);r.fillStyle=s.color,r.fillRect(132,16,14,116),r.fillStyle="#f4f4f0",r.textAlign="left",r.font=`700 46px ${Nt}`,r.fillText(n,160,62),r.font=`400 24px ${Nt}`,r.fillText(i,162,96),r.font=`600 34px ${Nt}`,r.textAlign="right",r.fillText(e,a-140,62),r.font=`400 20px ${Nt}`,r.fillStyle="#d8d8d4",r.fillText("for "+(s.name==="rapid"?t===3?"Kinshich\u014D, T\u014Dky\u014D":"Funabashi, Chiba":t===1?"Akihabara, Shinjuku":"Funabashi, Chiba"),a-140,96),r.fillStyle="#08090a",r.fillRect(10,150,a-20,192);let l=s.name==="rapid"?[["\u5FEB\u901F","15\u4E21","16:12"],["\u5FEB\u901F","11\u4E21","16:24"]]:[["\u5404\u505C","10\u4E21","16:09"],["\u5404\u505C","10\u4E21","16:13"]],c=(e.split("\u30FB")[t%2?1:0]??e).replace("\u65B9\u9762","");l.forEach((u,d)=>{let f=210+d*86;r.font=`700 52px ${Nt}`,r.textAlign="left",r.fillStyle="#ff8a28",r.fillText(u[0],30,f),r.fillText(u[1],170,f),r.fillStyle="#ffb33a",r.fillText(u[2],330,f),r.fillStyle="#ff6a3a",r.fillText(c,520,f)}),r.fillStyle="rgba(0,0,0,.4)";for(let u=150;u<342;u+=4)r.fillRect(10,u,a-20,1.3);for(let u=10;u<a-10;u+=4)r.fillStyle="rgba(0,0,0,.25)",r.fillRect(u,150,1.2,192)},{rough:.5,glow:.7})}function gd(s){return Yt(512,160,(t,e,n)=>{t.fillStyle="#f3c623",t.fillRect(0,0,e,n),t.fillStyle="#1b1b1b",t.font=`700 64px ${Nt}`,t.textAlign="left",t.fillText("\u2193",22,98),t.font=`700 54px ${Nt}`,t.fillText("\u51FA\u53E3",96,82),t.font=`500 22px ${Nt}`,t.fillText("Exit",100,116),t.fillRect(232,22,3,n-44),t.font=`700 34px ${Nt}`,t.fillText(s.name==="rapid"?"\u5404\u99C5\u505C\u8ECA":"\u5FEB\u901F",254,66),t.font=`600 26px ${Nt}`,t.fillText(s.name==="rapid"?"1\u30FB2\u756A\u7DDA \u306E\u308A\u304B\u3048":"3\u30FB4\u756A\u7DDA \u306E\u308A\u304B\u3048",254,104),t.font=`400 18px ${Nt}`,t.fillText("Transfer",256,136)},{rough:.45,glow:.15})}function xd(s,t){return Yt(128,160,(e,n,i)=>{e.fillStyle="#f6f6f2",e.fillRect(0,0,n,i),e.fillStyle=s.color,e.fillRect(0,i-26,n,26),e.fillStyle="#1b1b1b",e.font=`700 104px ${Nt}`,e.textAlign="center",e.fillText(String(t),n/2,106),e.fillStyle="#fff",e.font=`700 18px ${Nt}`,e.fillText("\u756A\u7DDA",n/2,i-7)},{rough:.45,glow:.1})}var _d=()=>Yt(128,192,(s,t,e)=>{s.fillStyle="#f6f6f2",s.fillRect(0,0,t,e),s.fillStyle="#d32a24",s.fillRect(0,0,t,56),s.fillStyle="#fff",s.font=`700 26px ${Nt}`,s.textAlign="center",s.fillText("\u975E\u5E38\u505C\u6B62",t/2,38),s.fillStyle="#222",s.font=`600 22px ${Nt}`,s.fillText("\u30DC\u30BF\u30F3",t/2,90),s.fillText("\u25BC",t/2,128),s.fillStyle="#e8c42a",s.beginPath(),s.arc(t/2,166,16,0,7),s.fill()},{rough:.5}),yd=s=>Yt(256,192,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#e3e5e4"),i.addColorStop(1,"#c9cccc"),t.fillStyle=i,t.fillRect(0,0,e,n),t.fillStyle="#2457b0",t.fillRect(0,16,e*.82,14),t.fillStyle="#8fb0e0",t.fillRect(e*.82,16,e*.18,14),t.strokeStyle="rgba(60,64,66,.35)",t.lineWidth=1.5,t.strokeRect(e*.12,46,e*.5,78),t.strokeRect(2,2,e-4,n-4),t.fillStyle="rgba(60,64,66,.3)",t.fillRect(0,n*.62,e,1.2),t.fillStyle="#fafaf8",t.fillRect(e*.7,44,58,30),t.fillStyle="#1e1e1e",t.font=`700 20px ${Nt}`,t.textAlign="center",t.fillText(String(s),e*.7+16,66),t.font=`600 11px ${Nt}`,t.fillText("\u53F7\u8ECA",e*.7+42,64);for(let r=0;r<3;r++)t.fillStyle="#f4f4f2",t.fillRect(e*.7+r*20,80,17,22),t.fillStyle=r===1?"#d23a2c":"#c0563a",t.beginPath(),t.arc(e*.7+r*20+8.5,90,5.5,0,7),t.fill();jt(t,e,n,{stains:.25,streaks:.25,seed:20+s})},{rough:.35,metal:.08}),bd=()=>ht(13028042,{rough:.35,metal:.3});function vd(s,t,e,n){let{u0:i,u1:r}=s,[a,o]=Eo,l=2.35,c=Ft,u=(v,M,P,A,R)=>{for(let O=0;O<8;O++)B(e,t.asphalt,Ot(s,v,M,P,Y=>{let nt=A(Y),Q=R(Y);return[it(Y,0,nt+(Q-nt)*O/8,c),it(Y,0,nt+(Q-nt)*(O+1)/8,c)]},3))};u(i,a,2,v=>-Ct(v)+.25,v=>Ct(v)-.25),u(o,r,2,v=>-Ct(v)+.25,v=>Ct(v)-.25),u(a,o,1,v=>-Ct(v)+.25,()=>-l),u(a,o,1,()=>l,v=>Ct(v)-.25);for(let[v,M]of[[i+2,a-.3],[o+.3,r-2]])for(let P=0;P<4;P++)B(e,t.worn,Ot(s,v,M,2,A=>{let R=Math.max(.3,Math.min(1.7,Ct(A)-2.6));return[it(A,0,-R+R*P/2,c+.002),it(A,0,-R+R*(P+1)/2,c+.002)]},3));for(let v of[-1,1]){B(e,t.coping,Ot(s,i,r,2,M=>[it(M,0,v*Ct(M),c),it(M,0,v*(Ct(M)-.25),c)],1)),B(e,t.white,Ot(s,i,r,2,M=>[it(M,0,v*(Ct(M)-.05),c+.003),it(M,0,v*(Ct(M)-.15),c+.003)],1)),B(e,t.edgeTile,Ot(s,i,r,2,M=>[it(M,0,v*(Ct(M)-.25),c+.003),it(M,0,v*(Ct(M)-.8),c+.003)],.6)),B(e,t.tactile,Ot(s,i,r,2,M=>[it(M,0,v*(Ct(M)-.8),c+.004),it(M,0,v*(Ct(M)-1.2),c+.004)],.4));{let M=s.cars,P=(i+r)/2;for(let A=0;A<M;A++)for(let R of[-7,-2.35,2.35,7]){let N=P+(A-(M-1)/2)*20.5+R;for(let O of[-1,1]){let Y=kt(s.A,s.B,N+O),nt=v*(Ct(Y)-1.35),Q=v*(Ct(Y)-2.2),wt=new Jt(.07,Math.abs(Q-nt));wt.rotateX(-Math.PI/2),wt.rotateY(O*.35),B(e,t.queue,de(wt,Y,0,(nt+Q)/2,c+.005))}}}B(e,t.platFace,Ot(s,i,r,2,M=>[it(M,0,v*Ct(M),c),it(M,0,v*Ct(M),c-.3)],1,!0)),B(e,t.under,Ot(s,i,r,2,M=>[it(M,0,v*Ct(M),c-.3),it(M,0,v*(Ct(M)-.6),c-.3)],1)),B(e,t.under,Ot(s,i,r,2,M=>[it(M,0,v*(Ct(M)-.6),c-.3),it(M,0,v*(Ct(M)-.6),ee)],1,!0));for(let[M,P,A]of[[.25,-.5,.05],[.38,-.62,.04],[.3,-.78,.06]])B(e,t.pipe,Ot(s,i+.5,r-.5,2,R=>[it(R,0,v*(Ct(R)-M),c+P+A),it(R,0,v*(Ct(R)-M),c+P-A)],1,!0));for(let M=i+1.8;M<r-1;M+=1.8){let P=kt(s.A,s.B,M);B(e,t.steel,Mt(P,.5,.04,.05,0,v*(Ct(P)-.35),c-.45)),Math.round((M-i-1.8)/1.8)%2===0&&B(e,t.platFace,Mt(P,.26,c-.3-ee,.26,0,v*(Ct(P)-.42),(c-.3+ee)/2))}B(e,t.trough,Ot(s,i+.5,r-.5,2,M=>[it(M,0,v*(Ct(M)+.05),ee+.25),it(M,0,v*(Ct(M)+.4),ee+.25)],1)),B(e,t.trough,Ot(s,i+.5,r-.5,2,M=>[it(M,0,v*(Ct(M)+.4),ee+.25),it(M,0,v*(Ct(M)+.4),ee)],1,!0))}for(let[v,M]of[[i,-1],[r,1]]){let P=kt(s.A,s.B,v),A=Ct(P)*2;B(e,t.platFace,Mt(P,A,c-ee,.3,M*.15,0,(c+ee)/2));for(let R=-Ct(P)+.2;R<=Ct(P)-.2;R+=1.2)B(e,t.steelLight,Mt(P,.05,1.1,.05,M*-.2,R,c+.55));for(let R of[.5,1.05])B(e,t.steelLight,Mt(P,A-.4,.04,.04,M*-.2,0,c+R))}let d=(i+r)/2,f=i+(s.name==="rapid"?10:6),p=r-4,h=v=>Math.max(2.4,Ct(v)-1.95),m=3.45,_=(v,M)=>{let P=Ct(v)+.45;return c+m+.62+.3*Math.min(1,Math.abs(M)/P)},x=1.35,b=.4;for(let v of[-1,1]){let M=(R,N,O=0)=>it(R,0,v*N,_(R,N)+O);B(e,t.deckUnder,Ot(s,f,p,3,R=>[M(R,x),M(R,Ct(R)+.45)],2)),B(e,t.roofTop,Ot(s,f,p,3,R=>[M(R,Ct(R)+.45,.12),M(R,x,.12)],3)),B(e,t.fascia,Ot(s,f,p,3,R=>[M(R,Ct(R)+.45,.18),M(R,Ct(R)+.45,-.3)],2,!0)),B(e,t.skylight,Ot(s,f,p,3,R=>[M(R,x,0),M(R,x,b)],2,!0));for(let R of[N=>Ct(N)-.62,N=>h(N)-.75]){B(e,t.housing,Ot(s,f+1,p-1,3,N=>[it(N,0,v*(R(N)+.1),c+m-.1),it(N,0,v*(R(N)-.1),c+m-.1)],1)),B(e,t.housing,Ot(s,f+1,p-1,3,N=>[it(N,0,v*(R(N)+.1),c+m-.1),it(N,0,v*(R(N)+.1),c+m-.02)],1,!0)),B(e,t.lamp,Ot(s,f+1,p-1,3,N=>[it(N,0,v*(R(N)+.06),c+m-.11),it(N,0,v*(R(N)-.06),c+m-.11)],1,"down"));for(let N=f+2;N<p-1;N+=3){let O=kt(s.A,s.B,N);B(e,t.steel,Zt(it(O,0,v*R(O),c+m-.1),it(O,0,v*R(O),_(O,R(O))),.012,4))}}B(e,t.blueLamp,Ot(s,f+3,p-3,3,R=>[it(R,0,v*(x+.2),_(R,x+.2)-.4),it(R,0,v*(x+.32),_(R,x+.32)-.4)],1,"down"));let P=R=>h(R)+.45;for(let R of[-.22,.22])B(e,t.steelLight,Ot(s,f+1,p-1,3,N=>[it(N,0,v*(P(N)+R),c+m+.02),it(N,0,v*(P(N)+R),c+m+.12)],1,!0));for(let R=f+1.2;R<p-1;R+=.5){let N=kt(s.A,s.B,R);B(e,t.steelLight,Mt(N,.44,.02,.04,0,v*P(N),c+m+.03))}let A=R=>x+1.05;for(let R of[-.25,.25])B(e,t.steelLight,Ot(s,f+1,p-1,3,N=>[it(N,0,v*(A(N)+R),_(N,A(N))-.62),it(N,0,v*(A(N)+R),_(N,A(N))-.52)],1,!0));for(let R=f+1.2;R<p-1;R+=.45){let N=kt(s.A,s.B,R);B(e,t.steelLight,Mt(N,.5,.025,.04,0,v*A(N),_(N,A(N))-.6))}for(let R of[.12,.3,.48,.66,.84,.97]){let N=O=>x+(Ct(O)+.45-x)*R;B(e,t.steel,Ot(s,f,p,3,O=>[it(O,0,v*N(O),_(O,N(O))-.01),it(O,0,v*N(O),_(O,N(O))-.17)],2,!0)),B(e,t.steel,Ot(s,f,p,3,O=>[it(O,0,v*(N(O)-.05),_(O,N(O))-.17),it(O,0,v*(N(O)+.05),_(O,N(O))-.17)],2,"down"))}}B(e,t.skylight,Ot(s,f,p,3,v=>[it(v,0,-x,_(v,x)+b),it(v,0,x,_(v,x)+b)],2)),B(e,t.skylight,Ot(s,f,p,3,v=>[it(v,0,-x,_(v,x)+b-.01),it(v,0,x,_(v,x)+b-.01)],2,"down"));for(let v=f+.75;v<p;v+=1.5){let M=kt(s.A,s.B,v);B(e,t.steel,Zt(it(M,0,-x,_(M,x)+b-.04),it(M,0,x,_(M,x)+b-.04),.025,4))}for(let v of[-.7,.7])B(e,t.steel,Ot(s,f,p,3,M=>[it(M,0,v-.03,_(M,x)+b-.03),it(M,0,v+.03,_(M,x)+b-.03)],2,"down"));{let v=(P,A,R,N,O,Y,nt,Q)=>{O<R&&([R,N,O,Y]=[O,Y,R,N]);let wt=Math.hypot(O-R,Y-N),K=new re(wt,nt,Q);K.translate(0,-nt/2,0),K.rotateZ(Math.atan2(Y-N,O-R)),B(e,P,de(K,A,0,(R+O)/2,(N+Y)/2))},M=(i+r)/2;for(let P=M+Math.ceil((f+1-M)/3)*3;P<p-.5;P+=3){let A=kt(s.A,s.B,P),R=Ct(A)+.45,O=Math.abs(((P-M)%12+12)%12)<.5?.62:.46;for(let Y of[-1,1]){let nt=_(A,0)-.01,Q=_(A,R)-.01;if(v(t.girder,A,0,nt,Y*R,Q,O,.025),v(t.girder,A,0,nt-O+.02,Y*R,Q-O+.02,.03,.28),v(t.girder,A,0,nt,Y*R,Q,.03,.28),B(e,t.steel,Zt(it(A,0,Y*x,_(A,x)-.02),it(A,0,Y*x,_(A,x)+b),.04,4)),P+3<p){let wt=kt(s.A,s.B,P+3);B(e,t.steel,Zt(it(A,0,Y*(x+.2),_(A,x+.2)-.2),it(wt,0,Y*(R-.4),_(wt,R-.4)-.2),.03,4)),B(e,t.steel,Zt(it(wt,0,Y*(x+.2),_(wt,x+.2)-.2),it(A,0,Y*(R-.4),_(A,R-.4)-.2),.03,4))}}B(e,t.steel,Zt(it(A,0,-x,_(A,x)+b),it(A,0,x,_(A,x)+b),.04,4))}}let g=12,y=Math.ceil((f+2-d)/g),S=Math.floor((p-2-d)/g),T=_d(),w=0;for(let v=y;v<=S;v++){let M=d+v*g;if(M>a-1&&M<o+1)continue;let P=kt(s.A,s.B,M),A=h(P),R=Ct(P)+.45;for(let N of[-1,1]){let O=N*A;if(B(e,t.column,Mt(P,.3,m,.3,0,O,c+m/2)),B(e,t.stripes,Mt(P,.32,.62,.32,0,O,c+2.55)),B(e,t.orange,Mt(P,.32,.38,.32,0,O,c+.55)),B(e,t.steelLight,Mt(P,.5,.12,.5,0,O,c+.06)),ri(...Oi(P,0,O,.3,.3),c-.5,c+3),w%2===0&&B(e,T,de(new Jt(.26,.39),P,.16,O,c+1.85,0)),w%3===1){let Y=new ae(.28,.28,.05,20);Y.rotateX(Math.PI/2),B(e,t.mirror,de(Y,P,-.2,O+N*.05,c+2.95)),B(e,t.steelLight,Mt(P,.04,.04,.25,-.08,O,c+2.95))}w++}for(let N of[-1,1])B(e,t.steel,Zt(it(P,0,N*A,c+m-.5),it(P,0,N*(A-1.1),_(P,A-1.1)-.55),.05,4)),B(e,t.steel,Zt(it(P,0,N*A,c+m-.5),it(P,0,N*(A+1.1),_(P,A+1.1)-.55),.05,4));B(e,t.steel,Zt(it(P,0,-A,c+m),it(P,0,A,c+m),.08,4))}for(let v of[-1,1])B(e,t.girder,Ot(s,f,p,3,M=>[it(M,0,v*h(M),_(M,h(M))),it(M,0,v*h(M),c+m-.12)],2,!0)),B(e,t.girder,Ot(s,f,p,3,M=>[it(M,0,v*(h(M)-.12),c+m-.12),it(M,0,v*(h(M)+.12),c+m-.12)],2,"down"));for(let v of[-1,1])B(e,t.steel,Ot(s,f,p,3,M=>[it(M,0,v*.12,_(M,0)+b-.05),it(M,0,v*.12,_(M,0)-.35)],2,!0));B(e,t.steel,Ot(s,f,p,3,v=>[it(v,0,-.12,_(v,0)-.35),it(v,0,.12,_(v,0)-.35)],2,"down")),Td(s,t,e),wd(s,t,e);let E=te(s.name.length*7);for(let v of[d-58,d+30,d+54,...s.name==="rapid"?[d-112,d-136]:[]]){if(v<f+4||v>p-4||v>a-6&&v<o+6)continue;let M=kt(s.A,s.B,v);for(let P of[-1,1]){for(let A=0;A<4;A++){let R=-1.35+A*.9;B(e,t.bench,Mt(M,.42,.05,.46,R,P*.42,c+.43)),B(e,t.bench,Mt(M,.06,.42,.46,R,P*.18,c+.66))}B(e,t.benchFrame,Mt(M,.05,.42,3.6,0,P*.42,c+.21)),ri(...Oi(M,0,P*.42,.9,3.6),c-.5,c+1)}}{let v=s.name==="rapid"?d-64:d+18,M=kt(s.A,s.B,v);B(e,t.room,Mt(M,2.4,3.4,5.2,0,0,c+1.7)),B(e,t.black,Mt(M,.9,2,.03,-0,0,c+1).translate(0,0,0)),B(e,t.steelLight,Mt(M,2.6,.12,5.4,0,0,c+3.46)),ri(...Oi(M,0,0,2.5,5.3),c-.5,c+3);let P=s.name==="rapid"?-1:1,A=de(new re(.95,1.83,.75),M,P*4.2,-.6,c+.92,Math.PI/2);B(e,t.vend,A),B(e,t.vend,de(new re(.95,1.83,.75),M,P*5.2,-.6,c+.92,Math.PI/2)),ri(...Oi(M,P*4.7,-.6,.8,2),c-.5,c+2)}{let v=o+7,M=kt(s.A,s.B,v);B(e,t.alu,Mt(M,2.2,3.6,2.4,0,0,c+1.8)),B(e,t.glass,Mt(M,1.9,2.6,2.42,0,0,c+1.6)),B(e,t.steelLight,Mt(M,2.4,.25,2.6,0,0,c+3.7)),ri(...Oi(M,0,0,2.3,2.5),c-.5,c+3)}let I=[o+16,a-22,s.name==="rapid"?d-48:d-56,...s.name==="rapid"?[d-118]:[]].filter(v=>v>f+3&&v<p-3),C=gd(s);for(let v of I){let M=kt(s.A,s.B,v);B(e,t.black,Mt(M,1.42,.44,.08,0,0,c+2.62));for(let P of[1,-1])B(e,C,de(new Jt(1.36,.42),M,P*.045,0,c+2.62,P>0?0:Math.PI));for(let P of[-.55,.55])B(e,t.steelLight,Zt(it(M,0,P,c+2.84),it(M,0,P,_(M,P)-.02),.015,4))}for(let[v,M,P]of[[-1,s.tracks[0],s.dest[0]],[1,s.tracks[1],s.dest[1]]]){let A=md(s,M,P);for(let O of I){let Y=kt(s.A,s.B,O),nt=v*h(Y),Q=c+2.7;B(e,t.black,Mt(Y,3.55,1.26,.2,0,nt,Q)),B(e,A,de(new Jt(3.44,1.18),Y,.105,nt,Q,0)),B(e,A,de(new Jt(3.44,1.18),Y,-.105,nt,Q,Math.PI));for(let wt of[-1.4,1.4])B(e,t.steelLight,Zt(it(Y,0,nt+wt,Q+.63),it(Y,0,nt+wt,c+m-.12),.025,4))}let R=xd(s,M);for(let O=d-100;O<p-4;O+=24){if(O<f+4||O>a-3&&O<o+3)continue;let Y=kt(s.A,s.B,O),nt=v*(Ct(Y)-.95);B(e,t.black,Mt(Y,.5,.62,.05,0,nt,c+2.72));for(let Q of[1,-1])B(e,R,de(new Jt(.46,.58),Y,Q*.03,nt,c+2.72,Q>0?0:Math.PI));B(e,t.steelLight,Zt(it(Y,0,nt,c+3.03),it(Y,0,nt,_(Y,Math.abs(nt))-.02),.015,4))}let N=pd(s,v<0?1:-1);for(let O of[d-48,d+42,...s.name==="rapid"?[d-110]:[]]){let Y=kt(s.A,s.B,O),nt=v*(Ct(Y)-1.75);B(e,t.black,Mt(Y,.08,.72,2,0,nt,c+2.6)),B(e,N,de(new Jt(1.94,.62),Y,0,nt+v*.045,c+2.6,v<0?Math.PI/2:-Math.PI/2));for(let Q of[-.8,.8])B(e,t.steelLight,Zt(it(Y,Q,nt,c+2.95),it(Y,Q,nt,c+m),.02,4))}}let L=s.doors==="panel"?.75:.7;for(let v=i+.3;v<r-.3;v+=4){let M=v,P=Math.min(r-.3,v+4),A=kt(s.A,s.B,(M+P)/2),R=Ct(A)-L,N=xe(A.x,A.z),O=Y=>N.v+Y*(A.nx*Md()+A.nz*Sd());if(P>a&&M<o){an(O(-R),M,O(-l-.15),P,c),an(O(l+.15),M,O(R),P,c),P>o&&an(O(-l-.15),Math.max(M,o-.85),O(l+.15),P,c),M<a&&an(O(-l-.15),M,O(l+.15),a,c);continue}an(O(-R),M,O(R),P,c)}}var Md=()=>Ve.x,Sd=()=>Ve.z;function Oi(s,t,e,n,i){let r=it(s,t,e,0),a=xe(r.x,r.z);return[a.v-n/2,a.u-i/2,a.v+n/2,a.u+i/2]}function Td(s,t,e){let n=(s.u0+s.u1)/2,i=s.cars,r=[-7,-2.35,2.35,7],a=2.8,o=[];for(let f=0;f<i;f++)for(let p of r)o.push(n+(f-(i-1)/2)*20.5+p);let l=new Map,c=f=>{let p=Math.max(1,Math.min(i,Math.round((f-n)/20.5+(i-1)/2)+1)),h=l.get(p);return h||(h=yd(p),l.set(p,h)),h},u=bd(),d=(f,p,h,m,_,x)=>{let b=kt(s.A,s.B,(f+p)/2),g=p-f,y=_-m,S=Ft+(m+_)/2,T=g*.56,w=y*.5,E=Ft+m+y*.6;B(e,u,Mt(b,x,y,(g-T)/2,-(g+T)/4,h,S)),B(e,u,Mt(b,x,y,(g-T)/2,(g+T)/4,h,S)),B(e,u,Mt(b,x,E-w/2-Ft-m,T,0,h,Ft+m+(E-w/2-Ft-m)/2)),B(e,u,Mt(b,x,Ft+_-(E+w/2),T,0,h,(E+w/2+Ft+_)/2)),B(e,t.black,Mt(b,x+.004,.025,T,0,h,E+w/2)),B(e,t.black,Mt(b,x+.004,.025,T,0,h,E-w/2)),B(e,t.black,Mt(b,x+.004,w,.025,-T/2,h,E)),B(e,t.black,Mt(b,x+.004,w,.025,T/2,h,E)),B(e,t.pdGlass,Mt(b,.012,w,T,0,h,E))};for(let f of[-1,1]){let p=m=>f*(Ct(m)-.42);for(let m of o){let _=kt(s.A,s.B,m),x=p(_);if(s.doors==="panel"){for(let b of[-.7,.7])d(m+b-.68,m+b+.68,x,.04,1.24,.04);B(e,t.black,Mt(_,.05,1.2,.02,0,x,Ft+.64))}else for(let b of[-.7,.7]){for(let g of[.2,.62,1.04,1.28])B(e,t.alu,Mt(_,.04,.04,1.34,b,x,Ft+g));for(let g of[-.66,.66])B(e,t.alu,Mt(_,.045,1.1,.045,b+g,x,Ft+.73))}}let h=[s.u0+1.5,...o.flatMap(m=>[m-a/2,m+a/2]),s.u1-1.5];for(let m=0;m+1<h.length;m+=2){let _=h[m],x=h[m+1];if(!(x-_<.3))if(s.doors==="panel"){let b=x-_>3.6?[[_,_+1.55],[x-1.55,x]]:[[_,x]];for(let[g,y]of b){let S=kt(s.A,s.B,(g+y)/2),T=p(S),w=c((g+y)/2);B(e,t.pdWhite,Mt(S,.34,1.3,y-g,0,T,Ft+.65));for(let E of[-1,1])B(e,w,de(new Jt(y-g,1.28),S,0,T+E*.172,Ft+.65,E>0?Math.PI/2:-Math.PI/2));B(e,t.pdCap,Mt(S,.37,.04,y-g+.02,0,T,Ft+1.32));for(let E of[-(y-g)/2+.3,(y-g)/2-.3]){let I=T+f*.185;B(e,t.pdWhite,Mt(S,.04,.42,.07,E,I,Ft+.86)),B(e,t.pdWhite,Mt(S,.04,.07,.26,E+Math.sign(E)*-.1,I,Ft+1.04))}B(e,t.black,Mt(S,.35,.05,y-g-.02,0,T,Ft+.025))}if(x-_>3.6)for(let g=_+1.55;g<x-1.55-.05;g+=2.2){let y=Math.min(x-1.55,g+2.2),S=kt(s.A,s.B,(g+y)/2),T=p(S);d(g+.02,y-.02,T,.06,1.24,.07)}}else{let b=kt(s.A,s.B,_),g=kt(s.A,s.B,x);for(let[S,T]of[[b,0],[g,0]])B(e,t.alu,Mt(S,.14,1.38,.14,T,p(S),Ft+.69));let y=Math.max(1,Math.round((x-_)/2));for(let S=0;S<y;S++){let T=_+(x-_)*S/y,w=_+(x-_)*(S+1)/y,E=kt(s.A,s.B,(T+w)/2),I=p(E);for(let C of[.25,.7,1.15])B(e,t.alu,Mt(E,.04,.04,w-T,0,I,Ft+C));B(e,t.pdGrey,Mt(E,.1,.06,w-T,0,I,Ft+1.36)),S>0&&B(e,t.alu,Mt(E,.06,1.34,.06,-(w-T)/2,I,Ft+.67))}}}}}function wd(s,t,e){let[n,i]=Eo,r=2.35,a=kt(s.A,s.B,(n+i)/2),o=i-n,l=Ft-Te,c=Math.round(l/.165),u=o-1.6,d=u/c;for(let g=0;g<c;g++){let y=o/2-.8-(g+.5)*d,S=Ft-(g+1)*(l/c);B(e,t.stairStep,Mt(a,r+.8,l/c,d,y,(-r+.8)/2,S+l/c/2)),B(e,t.nosing,Mt(a,r+.8,.012,.05,y+d/2-.03,(-r+.8)/2,S+l/c+.006))}{let g=o/2-.8,y=g-u,S=it(a,g,1.6,Ft),T=it(a,y,1.6,Te),w=new re(1.25,.4,Math.hypot(u,l));w.rotateX(Math.atan2(l,u));let E=de(w,a,(g+y)/2,1.6,(Ft+Te)/2);B(e,t.escal,E);for(let I of[.95,2.25]){let C=new re(.03,.9,Math.hypot(u,l));C.rotateX(Math.atan2(l,u)),B(e,t.glassRail,de(C,a,(g+y)/2,I,(Ft+Te)/2+.6))}}for(let g of[-1,1])B(e,t.platFace,Mt(a,.2,Ft-Te+1.2,o,0,g*(r+.1),(Ft+Te)/2-.6)),B(e,t.glassRail,Mt(a,.03,1,o,0,g*(r+.05),Ft+.55)),B(e,t.alu,Mt(a,.06,.06,o,0,g*(r+.05),Ft+1.08));B(e,t.glassRail,Mt(a,r*2,1,.03,-o/2,0,Ft+.55)),B(e,t.alu,Mt(a,r*2,.06,.06,-o/2,0,Ft+1.08));let f=kt(s.A,s.B,n-6);B(e,t.tile,Mt(f,14,.1,26,0,0,Te-.05)),B(e,t.ceiling,Mt(f,14,.1,26,0,0,ee-1.3));for(let g of[-1,1])B(e,t.ceiling,Mt(f,.2,ee-1.3-Te,26,0,g*7,(ee-1.3+Te)/2));B(e,t.ceiling,Mt(f,14,ee-1.3-Te,.2,-13,0,(ee-1.3+Te)/2));for(let g=-10;g<=10;g+=4)for(let y of[-4,0,4]){let S=new ae(.3,.3,.04,16);B(e,t.lamp,de(S,f,g,y,ee-1.37))}let p=xe(a.x,a.z),h=p.v+(-r+.1)*Ml(a),m=p.v+.7*Ml(a),_=p.u+(o/2-.8)*Sl(a),x=p.u+(o/2-.8-u)*Sl(a);sl(Math.min(h,m),Math.max(h,m),_,x,Ft,Te);let b=xe(f.x,f.z);an(b.v-6.5,b.u-12.5,b.v+6.5,x+.5,Te)}var Ml=s=>s.nx*Ve.x+s.nz*Ve.z,Sl=s=>s.dx*Tl().x+s.dz*Tl().z,Tl=()=>ce;function wl(s){let t=new ie,e=new Map,n=dd(),[i,r,a,o]=s.tracks,l=[{name:"local",A:i,B:r,u0:Tn[0],u1:Tn[1],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:a,B:o,u0:un[0],u1:un[1],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let c of l)vd(c,n,e,t);return jr(t,e),t.traverse(c=>{c instanceof Xt&&(c.castShadow=!0,c.receiveShadow=!0)}),t}var Lo=["flats","office","tile","panel","old","hotel","grid","band"],Al={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Ad={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},St=512,lt=St/4;function El(s,t){let e=document.createElement("canvas");e.width=e.height=St;let n=document.createElement("canvas");n.width=n.height=St;let i=e.getContext("2d"),r=n.getContext("2d"),a=te(t);r.fillStyle="#fff",r.fillRect(0,0,St,St);let o=(h,m,_,x)=>{let b=a(),g=i.createLinearGradient(0,m,0,m+x);g.addColorStop(0,`rgb(${120+b*30|0},${130+b*30|0},${140+b*28|0})`),g.addColorStop(1,`rgb(${92+b*26|0},${100+b*26|0},${108+b*24|0})`),i.fillStyle=g,i.fillRect(h,m,_,x),a()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+a()*.3})`,i.fillRect(h,m,_,x*(.15+a()*.5))),r.fillStyle="#000",r.fillRect(h,m,_,x)},l=(h,m,_,x,b)=>{i.fillStyle=b,i.fillRect(h,m,_,x),r.fillStyle="#fff",r.fillRect(h,m,_,x)},c=(h,m)=>{for(let _=0;_<h;_++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*m})`,i.fillRect(a()*St,a()*St,2,2)},u=a()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,St,St),c(1200,.03);let h=t%2===0;for(let m=0;m<4;m++){let _=m*lt;i.fillStyle="#7d8288",i.fillRect(0,_+8,St,lt-44);for(let x=0;x<4;x++){let b=x*lt;o(b+12,_+14,lt-24,lt-62),l(b+lt/2-2,_+14,4,lt-62,u),l(b+12,_+12,lt-24,3,u),l(b,_+8,7,lt-40,"#d9d6ce")}if(h){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,_+lt-38,St,32);for(let x=0;x<8;x++)i.fillStyle="#c8ccd0",i.fillRect(x*lt/2,_+lt-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,_+lt-40,St,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,_+lt-38,St,32),i.fillStyle="rgba(0,0,0,.06)";for(let x=0;x<4;x++)i.fillRect(x*lt,_+lt-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,_+lt-38,St,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,_+lt-5,St,5);for(let x=0;x<4;x++)a()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(x*lt+lt-48,_+lt-60,34,22),i.fillStyle="#9a9892",i.fillRect(x*lt+lt-44,_+lt-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,St,St),c(1e3,.03);for(let h=0;h<4;h++){let m=h*lt,_=m+lt*.3,x=lt*.5;for(let b=0;b<16;b++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(b*lt/4,m,1.5,_-m-4),i.fillRect(b*lt/4,_+x+4,1.5,m+lt-_-x-4);l(0,_-4,St,x+8,u);for(let b=0;b<8;b++)o(b*lt/2+3,_+2,lt/2-6,x-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,_-4,St,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,_+x+4,St,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,St,St);for(let h=0;h<St;h+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,h,St,1);for(let h=0;h<St;h+=4)for(let m=h/4%2*5;m<St;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,h,1,4);for(let h=0;h<3e3;h++){let m=a();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${a()*.06})`,i.fillRect(a()*St,(a()*St/4|0)*4,9,3)}for(let h=0;h<4;h++){let m=h*lt,_=m+lt*.26,x=lt*.5;for(let b=0;b<4;b++){let g=lt*.7,y=b*lt+(lt-g)/2;l(y-4,_-4,g+8,x+8,u),o(y,_,g/2-2,x*.78),o(y+g/2+2,_,g/2-2,x*.78),o(y,_+x*.82,g,x*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(y,_,g,5),i.fillStyle="#c8bca6",i.fillRect(y-8,_+x+4,g+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,St,St),c(1500,.035);for(let h=0;h<St;h+=lt/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(h,0,1.5,St);for(let h=0;h<St;h+=lt/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,h,St,1.5);for(let h=0;h<4;h++){let m=h*lt;for(let _=0;_<4;_++){let x=1+(a()<.6?1:0);for(let b=0;b<x;b++){let g=lt*(.14+a()*.06),y=_*lt+lt*(x===1?.43:.18+b*.46)+(a()-.5)*6,S=m+lt*.16,T=lt*.68;l(y-3,S-3,g+6,T+6,u),o(y,S,g,T),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(y,S,g,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,St,St),c(2500,.05);for(let h=0;h<4;h++){let m=h*lt;for(let _=0;_<4;_++){if(a()<.08)continue;let x=lt*(.5+a()*.15),b=_*lt+(lt-x)/2,g=m+lt*.24,y=lt*.48;if(l(b-4,g-4,x+8,y+8,u),o(b,g,x/2-1.5,y),o(b+x/2+1.5,g,x/2-1.5,y),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(b,g,x,y*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(b-6,g+y+4,x+12,4),a()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(b+x+8,g+y*.55,30,20),i.fillStyle="#8a8985",i.fillRect(b+x+10,g+y*.55+4,12,12)),a()<.35){let S=i.createLinearGradient(0,g+y,0,g+y+44);S.addColorStop(0,"rgba(70,66,60,.16)"),S.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=S,i.fillRect(b+a()*x,g+y+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+lt-5,St,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,St,St),c(900,.025);for(let h=0;h<4;h++){let m=h*lt;for(let _=0;_<4;_++){let x=lt*.42,b=_*lt+(lt-x)/2,g=m+lt*.3,y=lt*.42;l(b-3,g-3,x+6,y+6,"#c0c2c4"),o(b,g,x,y),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(b,g,x,5),i.fillRect(b,g,4,y)}}for(let h=0;h<=4;h+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(h*lt-3,0,6,St)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,St,St),c(1200,.04);for(let h=0;h<4;h++)for(let m=0;m<4;m++){let _=m*lt,x=h*lt;o(_+16,x+14,lt-32,lt-40),l(_+lt/2-2,x+14,4,lt-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(_+16,x+14,lt-32,6),i.fillRect(_+16,x+14,5,lt-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(_+12,x+lt-26,lt-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,St,St),c(800,.025);for(let h=0;h<4;h++){let m=h*lt,_=m+lt*.22,x=lt*.6;for(let b=0;b<12;b++)o(b*St/12+2,_,St/12-4,x);for(let b=0;b<=12;b++)l(b*St/12-2,_,4,x,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,_,St,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+lt-14,St,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+lt-4,St,4)}}jt(i,St,St,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let d=i.getImageData(0,0,St,St),f=r.getImageData(0,0,St,St).data;for(let h=0;h<St*St;h++)d.data[h*4+3]=128+(f[h*4]>>1);i.putImageData(d,0,0);let p=new Me(e);return p.colorSpace=Wt,p.wrapS=p.wrapT=_e,p.anisotropy=8,p.name="win:"+s+t,p.premultiplyAlpha=!1,p}function Rl(s){let t=Ad[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}var wn=(s,t)=>{let e=s*ce.x+t*ce.z;return[e*ce.x-s,e*ce.z-t]};function Cl(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var rt=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Do(s,t,e,n,i){let r=s.slice(0,-1),a=[],o=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<r.length;l++){let c=r[l],u=r[(l+1)%r.length],d=o(c),f=o(u);if(d>=0&&a.push(c),d>=0!=f>=0){let p=d/(d-f);a.push([c[0]+(u[0]-c[0])*p,c[1]+(u[1]-c[1])*p])}}return a.length<3?null:(a.push(a[0]),a)}function Ed(s,t){let e=s.g,n=1e9,i=-1e9;for(let u of e){let d=u[0]*t.tx+u[1]*t.tz;n=Math.min(n,d),i=Math.max(i,d)}if(i-n<8.5)return[s];let r=(()=>{let u=7,d=s.key??String(s.id);for(let f=0;f<d.length;f++)u=u*31+d.charCodeAt(f)|0;return u})(),a=[n],o=n,l=0;for(;;){let u=4.5+3*rt(r*.013,l++,140);if(o+u>i-4)break;o+=u,a.push(o)}a.push(i);let c=[];for(let u=0;u<a.length-1;u++){let d=e;if(d=Do(d,t.tx*a[u],t.tz*a[u],t.tx,t.tz),!d||(d=Do(d,t.tx*a[u+1],t.tz*a[u+1],-t.tx,-t.tz),!d))continue;let f=rt(r*.017,u,141),p=3.05,h=s.h??10,m=Math.max(6.6,Math.min(h+3.2,h+(f<.3?-p:f<.75?0:f<.92?p:-2*p)));c.push({...s,key:(s.key??"o"+s.id)+"#"+u,g:d,h:m})}return c}var Rd=["\u30AB\u30E9\u30AA\u30B1","\u5C45\u9152\u5C4B","\u6B6F\u79D1","\u4E0D\u52D5\u7523","\u713C\u8089","\u5B66\u7FD2\u587E","\u6574\u9AA8\u9662","\u30E9\u30FC\u30E1\u30F3"];function Cd(){let s=document.createElement("canvas");s.width=512,s.height=512;let t=s.getContext("2d"),e=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let r=0;r<8;r++){let a=r*64;t.fillStyle=e[r],t.fillRect(a+3,2,58,508),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,506);let o=r===0||r===5||r===3?r===3?"#b8312a":"#c02a22":"#f8f6ee";t.fillStyle=o,t.textAlign="center",t.font=`700 46px ${Nt}`;let l=[...Rd[r]],c=Math.min(62,470/l.length);l.forEach((u,d)=>t.fillText(u,a+32,52+d*c))}let n=new Me(s);n.colorSpace=Wt;let i=new se({map:n,roughness:.6,side:Ie,emissive:new Et(16777215),emissiveMap:n,emissiveIntensity:.22});return i.userData.weather=.1,i}var Pd=["\u30AB\u30E9\u30AA\u30B1 2F","\u5C45\u9152\u5C4B 3F","\u6B6F\u79D1\u30AF\u30EA\u30CB\u30C3\u30AF","\u82F1\u4F1A\u8A71","\u6574\u4F53\u30FB\u30DE\u30C3\u30B5\u30FC\u30B8","\u713C\u8089","\u4E0D\u52D5\u7523","\u30D1\u30FC\u30AD\u30F3\u30B0"];function Id(){let s=document.createElement("canvas");s.width=512,s.height=512;let t=s.getContext("2d"),e=["#c02a22","#f4f2ea","#1f4f8a","#e8c330","#2f6a3c","#d8641f","#f4f2ea","#2a62b8"];for(let r=0;r<8;r++){let a=r*64;t.fillStyle=e[r],t.fillRect(2,a+3,508,58),t.strokeStyle="rgba(0,0,0,.35)",t.lineWidth=3,t.strokeRect(3,a+4,506,56),t.fillStyle=r===1||r===6||r===3?"#c02a22":"#f8f6ee",t.font=`700 44px ${Nt}`,t.textAlign="center",t.fillText(Pd[r],256,a+48)}let n=new Me(s);n.colorSpace=Wt;let i=new se({map:n,roughness:.55,side:Ie,emissive:new Et(16777215),emissiveMap:n,emissiveIntensity:.22});return i.userData.weather=.08,i}function Ld(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=te(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],a=c=>(2-c)*128;{let c=a(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=r[Math.floor(i()*r.length)];n.fillStyle=f,n.fillRect(d+2,c+2,124,22),n.fillStyle=f==="#f2f0ea"||f==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let h=0;h<5+i()*4;h++)n.fillRect(d+10+h*12+i()*3,c+7,8,3),n.fillRect(d+12+h*12,c+9+i()*4,3,8);let p=n.createLinearGradient(0,c+30,0,c+128);p.addColorStop(0,"#8c867a"),p.addColorStop(1,"#5a564e"),n.fillStyle=p,n.fillRect(d+6,c+34,116,90);for(let h=0;h<14;h++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(d+10+i()*100,c+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),i()<.5){n.fillStyle=f;for(let h=0;h<8;h++)n.fillStyle=h%2?f:"#f2f0ea",n.fillRect(d+6+h*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=a(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,f=n.createLinearGradient(0,c+10,0,c+128);f.addColorStop(0,"#5a5e60"),f.addColorStop(.5,"#8a8274"),f.addColorStop(1,"#4a4844"),n.fillStyle=f,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(d+8+i()*20,c+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=a(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=i();if(f<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let p=c+20;p<c+128;p+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,p,116,1.5)}else if(f<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let p=0;p<6;p++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(d+35+p%3*8,c+48+Math.floor(p/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let o=new Me(e);o.colorSpace=Wt,o.wrapS=_e,o.anisotropy=8;let l=new se({map:o,roughness:.3,metalness:.05,emissive:new Et(.2,.18,.15),emissiveMap:o});return l.name="lobby",l.userData.weather=0,l}function Dd(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=te(t),a=512,o=512,l=o/4,c=()=>{let d=r();return d<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,a,o);for(let d=0;d<4;d++)for(let f=0;f<8;f++){let p=f*a/8,h=d*l,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(p+2,h+3,a/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(p+2,h+3,a/8-4,(l-6)*(.3+r()*.5)))}for(let d=0;d<4;d++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,d*l+l-9,a,7);for(let d=0;d<=8;d++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(d*a/8-1,0,2,o)}else if(s==="wood"){let d=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,a,o),d)for(let f=0;f<a;f+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f,0,2,o),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(f+3,0,1,o);else for(let f=0;f<2500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*a,r()*o,3,3);for(let f=0;f<4;f++){let p=f*l;for(let h=0;h<4;h++){let m=h*a/4,_=r();if(_<.35){let x=a/4*.6,b=m+(a/4-x)/2,g=p+l*.3,y=l*.35;i.fillStyle="#b4b6b4",i.fillRect(b-3,g-3,x+6,y+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(b,g,x,y),i.fillStyle="#a2a4a2",i.fillRect(b+x/2-1.5,g,3,y);for(let T=b+6;T<b+x;T+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(T,g,1.5,y);let S=i.createLinearGradient(0,g+y,0,g+y+50);S.addColorStop(0,"rgba(60,56,50,.22)"),S.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=S,i.fillRect(b+r()*x,g+y+4,3,50)}else if(_<.6){let x=a/4*.7,b=m+(a/4-x)/2,g=p+l*.12,y=l*.72;i.fillStyle="#a8aaa8",i.fillRect(b-3,g-3,x+6,y+6),i.fillStyle="#6e767c",i.fillRect(b,g,x,y),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(b,g,x*.5,y)),i.fillStyle="#9a9c9a",i.fillRect(b+x/2-1.5,g,3,y)}else _<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+a/8-8,p+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,p+l-4,a,4)}jt(i,a,o,{streaks:.35,stains:.22,cracks:d?0:.15,seed:t+3})}else{let d=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=d,i.fillRect(0,0,a,o),s==="tile"||s==="old")for(let f=0;f<o;f+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,f,a,1);for(let f=0;f<1500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*a,r()*o,2,2);for(let f=0;f<4;f++){let p=f*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,p+6,a,l-40);for(let h=0;h<4;h++){let m=h*a/4;i.fillStyle=c(),i.fillRect(m+14,p+12,a/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+a/8-2,p+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,p+12,(a/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,p+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,p+l-36,a,32);for(let h=0;h<8;h++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(h*a/8,p+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,p+l-38,a,4)}else i.fillStyle="#f0eee8",i.fillRect(0,p+l-36,a,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,p+l-36,a,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,p+l-4,a,4);for(let h=0;h<4;h++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(h*a/4+a/4-46,p+l-58,34,22))}else if(s==="office"){let h=p+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,h-3,a,m+6);for(let _=0;_<16;_++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(_*a/16,p,1.5,h-p-3),i.fillRect(_*a/16,h+m+3,1.5,p+l-h-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p+(h-p)*.5,a,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,h-3,a,8);for(let _=0;_<8;_++)i.fillStyle=c(),i.fillRect(_*a/8+3,h+5,a/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(_*a/8+3,h,a/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,h,a,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,p+l-5,a,5)}else{for(let h=0;h<4;h++){if(s==="old"&&r()<.1)continue;let m=a/4*.58,_=h*a/4+(a/4-m)/2,x=p+l*.24,b=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(_-4,x-4,m+8,b+8),i.fillStyle=c(),i.fillRect(_,x,m,b),i.fillStyle="#b9bcba",i.fillRect(_+m/2-2,x,4,b),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(_,x,m,b*.16),i.fillRect(_,x,m*.06,b),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(_-5,x+b+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(_,x,m,b*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(_+m+8,x+b*.55,30,20),i.fillStyle="#8a8985",i.fillRect(_+m+10,x+b*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(_+m+8,x+b*.2,26,b*.7);for(let g=0;g<b*.7;g+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(_+m+8,x+b*.2+g,26,2)}if(s==="old"&&r()<.3){let g=i.createLinearGradient(0,x+b,0,x+b+40);g.addColorStop(0,"rgba(70,68,64,.12)"),g.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=g,i.fillRect(_+r()*m,x+b+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,p+l-5,a,5)}}jt(i,a,o,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let u=new Me(n);return u.colorSpace=Wt,u.wrapS=u.wrapT=_e,u.anisotropy=8,u}var Nd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Pl=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Ud={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Il(s,t,e,n){let i={};for(let g of["glass","wood",...Lo])for(let y=0;y<3;y++)i[g+y]=[];let r=[],a=[],o=[],l=[],c=[],u=[],d=s.filter(g=>g.part),f=new Set,p=(g,y)=>{let S=!1;for(let T=0,w=y.length-1;T<y.length;w=T++){let E=y[T],I=y[w];E[1]>g[1]!=I[1]>g[1]&&g[0]<(I[0]-E[0])*(g[1]-E[1])/(I[1]-E[1])+E[0]&&(S=!S)}return S};for(let g of d){let y=0,S=0;for(let T of g.g)y+=T[0],S+=T[1];y/=g.g.length,S/=g.g.length;for(let T of s)!T.part&&Math.abs(T.g[0][0]-y)<300&&Math.abs(T.g[0][1]-S)<300&&p([y,S],T.g)&&f.add(T.id)}if(n.riverside){let g=[];for(let y of s){if(y.part||y.key==="13105-bldg-35587"){g.push(y);continue}let S=0,T=0;for(let E of y.g)S+=E[0],T+=E[1];S/=y.g.length,T/=y.g.length;let w=n.riverside(S,T);w&&(y.h??0)<20?g.push(...Ed(y,w)):g.push(y)}s=g}let h=new Et,m=0;for(let g of s){if(!g.part&&f.has(g.id))continue;let y=g.g;if(y.length<4)continue;let S=0,T=0;for(let k of y)S+=k[0],T+=k[1];S/=y.length,T/=y.length;let w=Math.hypot(S,T);if(w>n.radius||!n.keep(S,T)||e(S,T))continue;let E=Math.abs(Cl(y));if(E<8)continue;let I=y.map(k=>t.height(k[0],k[1])).sort((k,G)=>k-G),C=I[Math.floor(I.length/4)],L=g.key?(()=>{let k=7;for(let G=0;G<g.key.length;G++)k=k*31+g.key.charCodeAt(G)|0;return k})():0,v=g.key?L*.0137:S,M=g.key?L*.0071:T,P=rt(v,M),A=g.h??(g.lv?g.lv*3.35+1.2:0);A||(A=(E<60?2+Math.floor(P*3):E<250?3+Math.floor(P*5):E<900?5+Math.floor(P*6):6+Math.floor(P*7))*3.3+1);let R=g.mh??(g.ml?g.ml*3.35:0);if(A-R<1)continue;let N=A<20&&E<420?n.riverside?.(S,T)??null:null,O=!!N&&!g.key?.startsWith("13105-bldg-35587"),Y=rt(v,M,142)<.42?"old":rt(v,M,143)<.4?"tile":rt(v,M,144)<.6||A>10.5?"flats":"wood";O&&Y==="wood"&&(A=Math.min(10,Math.max(6,A)));let Q=g.key==="13101-bldg-7903",wt=k=>{let G=0;for(let[F,U]of k)if(G+=U,P<G)return F;return k[k.length-1][0]},K=g.key?Ud[g.key]:void 0,ct=K?.kind??(Q?"office":O?Y:A>55||A>35&&E>1500?"glass":A>24?wt([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):E<200?wt([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):wt([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),H=y.slice(0,-1);Cl(y)<0&&(H=[...H].reverse());let we=Math.floor(rt(v,M,8)*3),$e=ct==="glass"?[1.6,3.9]:ct==="wood"?[2.6,3.1]:Al[ct],Gt=$e[1]*(ct==="glass"?1:.96+.08*rt(v,M,6)),Vt=$e[0]*(ct==="glass"?1:.92+.16*rt(v,M,5)),he=Math.floor(rt(v,M,4)*4)/4,hn=Nd[ct],oe=hn[Math.floor(rt(v,M,2)*hn.length)],Le={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};ct==="glass"&&g.key&&Le[g.key]!==void 0&&(oe=Le[g.key]),K?.tone!==void 0&&(oe=K.tone),O&&(oe=Pl[Math.floor(rt(v,M,145)*Pl.length)]),Q&&(oe=15131870),h.setHex(oe).lerp(new Et(11052188),.1*rt(v,M,3)),ct!=="glass"&&!O&&K?.tone===void 0&&!Q&&h.multiplyScalar(.86+.08*rt(v,M,171)),ct==="wood"&&h.lerp(new Et(9078139),.12+.2*rt(v,M,3));let ot=new Et(ct==="glass"?5593178:7828332).multiplyScalar(.8+.3*rt(S,T,4)),J=C+A,pt=C+R-(R>0?0:.5),_t=(k,G,F)=>{let U=.01+.03*(Math.abs(Math.sin(S*12.7+T*4.3)*9631.7)%1),z=1-U/(Math.sqrt(E)/2),V=k.map(ut=>[S+(ut[0]-S)*z,T+(ut[1]-T)*z]),W=new on;W.moveTo(V[0][0],-V[0][1]);for(let ut of V.slice(1))W.lineTo(ut[0],-ut[1]);let X=new yn(W,{depth:F-G,bevelEnabled:!1});X.rotateX(-Math.PI/2),X.translate(0,G,0);let q=X.attributes.position,$=X.attributes.normal,j=X.attributes.uv;for(let ut=0;ut<q.count;ut++){let At=$.getX(ut),Rt=$.getZ(ut);if(Math.abs($.getY(ut))>.5){j.setXY(ut,0,0);continue}let fe=Math.abs(At)>Math.abs(Rt)?q.getZ(ut)*Math.sign(At):-q.getX(ut)*Math.sign(Rt);j.setXY(ut,fe/(Vt*4)+he,(q.getY(ut)-C-.8)/(Gt*4))}let Z=X.index?X.toNonIndexed():X,dt=Z.attributes.position,tt=Z.attributes.normal,mt=Z.attributes.uv,at=[],vt=[],Tt=[],et=[];for(let ut=0;ut<dt.count;ut+=3){let At=tt.getY(ut);if(Math.abs(At)>.5){if(At>0)for(let Rt=0;Rt<3;Rt++)et.push(dt.getX(ut+Rt),dt.getY(ut+Rt),dt.getZ(ut+Rt));continue}for(let Rt=0;Rt<3;Rt++)at.push(dt.getX(ut+Rt),dt.getY(ut+Rt),dt.getZ(ut+Rt)),vt.push(tt.getX(ut+Rt),tt.getY(ut+Rt),tt.getZ(ut+Rt)),Tt.push(mt.getX(ut+Rt),mt.getY(ut+Rt))}let bt=new zt;bt.setAttribute("position",new xt(at,3)),bt.setAttribute("normal",new xt(vt,3)),bt.setAttribute("uv",new xt(Tt,2)),bt.setAttribute("color",new xt(new Float32Array(at.length).map((ut,At)=>[h.r,h.g,h.b][At%3]),3)),i[ct+we].push(bt);let Pt=new zt;Pt.setAttribute("position",new xt(et,3)),Pt.computeVertexNormals(),Pt.setAttribute("color",new xt(new Float32Array(et.length).map((ut,At)=>[ot.r,ot.g,ot.b][At%3]),3)),Pt.setAttribute("uv",new xt(new Float32Array(et.length/3*2),2)),c.push(Pt)},yt=O&&ct!=="wood"&&A>9&&E>25&&rt(v,M,146)<.5,Ut=ct!=="glass"&&!O&&A>17&&E>150&&!g.part&&rt(v,M,7)<.45;if(Ut){let k=Gt*(1+Math.floor(rt(v,M,9)*2)),G=Math.sqrt(E/Math.PI),F=Math.max(.55,1-1.8/G);_t(H,pt,J-k),_t(H.map(U=>[S+(U[0]-S)*F,T+(U[1]-T)*F]),J-k,J)}else if(yt){let k=1e9;for(let U of H)k=Math.min(k,(U[0]-S)*N.nx+(U[1]-T)*N.nz);let G=1.4+rt(v,M,147)*1.4,F=Do([...H,H[0]],S+N.nx*(k+G),T+N.nz*(k+G),N.nx,N.nz);_t(H,pt,J-Gt),F&&_t(F.slice(0,-1),J-Gt,J)}else _t(H,pt,J);if(ct==="wood"){let k=0,G=0;for(let ut=0;ut<H.length;ut++){let At=H[ut],Rt=H[(ut+1)%H.length],fe=Math.hypot(Rt[0]-At[0],Rt[1]-At[1]);fe>G&&(G=fe,k=ut)}let F=H[k],U=H[(k+1)%H.length],z=(U[0]-F[0])/G,V=(U[1]-F[1])/G,W=-V,X=z,q=1e9,$=-1e9,j=1e9,Z=-1e9;for(let ut of H){let At=(ut[0]-S)*z+(ut[1]-T)*V,Rt=(ut[0]-S)*W+(ut[1]-T)*X;q=Math.min(q,At),$=Math.max($,At),j=Math.min(j,Rt),Z=Math.max(Z,Rt)}let dt=.35;q-=dt,$+=dt,j-=dt,Z+=dt;let tt=(ut,At)=>[S+z*ut[0]+W*ut[1],At,T+V*ut[0]+X*ut[1]],mt=rt(v,M,60)<.3,at=Math.min(2.2,(Z-j)*(mt?.18:.3)),vt=[],Tt=(ut,At,Rt)=>{vt.push(...ut,...At,...Rt,...ut,...Rt,...At)},et=J-.1;if(mt){let ut=tt([q,j],et),At=tt([$,j],et),Rt=tt([$,Z],et+at),fe=tt([q,Z],et+at);Tt(ut,At,Rt),Tt(ut,Rt,fe),Tt(tt([q,j],et),tt([q,Z],et),fe),Tt(tt([$,j],et),Rt,tt([$,Z],et)),Tt(tt([q,Z],et),tt([$,Z],et),Rt),Tt(tt([q,Z],et),Rt,fe)}else{let ut=(j+Z)/2,At=tt([q,ut],et+at),Rt=tt([$,ut],et+at);Tt(tt([q,j],et),tt([$,j],et),Rt),Tt(tt([q,j],et),Rt,At),Tt(tt([$,Z],et),tt([q,Z],et),At),Tt(tt([$,Z],et),At,Rt),Tt(tt([q,j],et),At,tt([q,Z],et)),Tt(tt([$,j],et),tt([$,Z],et),Rt)}let bt=new zt;bt.setAttribute("position",new xt(vt,3)),bt.computeVertexNormals(),bt.setAttribute("uv",new xt(new Float32Array(vt.length/3*2),2));let Pt=new Et([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(rt(v,M,61)*8)]).multiplyScalar(.85+.3*rt(v,M,62));bt.setAttribute("color",new xt(new Float32Array(vt.length).map((ut,At)=>[Pt.r,Pt.g,Pt.b][At%3]),3)),l.push(bt)}if(w<380&&ct!=="glass"&&!g.part&&A<40&&E>40){let k=-1,G=0;for(let F=0;F<H.length;F++){let U=H[F],z=H[(F+1)%H.length],V=z[0]-U[0],W=z[1]-U[1],X=Math.hypot(V,W);if(X<5)continue;let q=W/X,$=-V/X,j=wn(U[0],U[1]),Z=j[0],dt=j[1],tt=(q*Z+$*dt)/Math.hypot(Z,dt);tt>k&&(k=tt,G=F)}if(k>0){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]),V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=(j,Z,dt,tt,mt,at,vt)=>{let Tt=new re(j,Z,dt);Tt.rotateY(Math.atan2(V,W)-Math.PI/2),Tt.translate(tt,mt,at),Tt.deleteAttribute("uv"),Tt.setAttribute("uv",new xt(new Float32Array(Tt.attributes.position.count*2),2));let et=new Et(vt);Tt.setAttribute("color",new xt(new Float32Array(Tt.attributes.position.count*3).map((bt,Pt)=>[et.r,et.g,et.b][Pt%3]),3)),u.push(Tt)};for(let j of[.15+rt(v,M,15)*.2,.6+rt(v,M,16)*.3]){let Z=F[0]+V*z*j+X*.18,dt=F[1]+W*z*j+q*.18;$(.12,A,.12,Z,C+A/2,dt,rt(v,M,17)<.5?9211014:7237740)}if(rt(v,M,18)<.4&&A<26){let j=F[0]+V*(z-1.3)+X*1,Z=F[1]+W*(z-1.3)+q*1,dt=rt(v,M,19)<.5?7305844:9078912,tt=Math.max(1,Math.floor(A/3.1));for(let mt=1;mt<=tt;mt++){let at=C+mt*3.1;$(2.4,.12,1.6,j,at,Z,dt),$(2.4,1,.06,j+X*.8,at+.55,Z+q*.8,dt)}for(let[mt,at]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])$(.1,A,.1,j+V*mt+X*at,C+A/2,Z+W*mt+q*at,dt)}}}if(w<500&&!g.part&&R===0&&ct!=="wood"&&!O&&g.key!=="13105-bldg-35587"&&E>(ct==="old"?40:80)&&A>6)for(let k=0;k<H.length;k++){let G=H[k],F=H[(k+1)%H.length],U=Math.hypot(F[0]-G[0],F[1]-G[1]);if(U<2.5)continue;let z=(F[0]-G[0])/U,V=(F[1]-G[1])/U,W=V,X=-z,q=ct==="glass"?5.5:3.6,$=(G[0]+F[0])/2+W*.08,j=(G[1]+F[1])/2+X*.08,Z=new Jt(U,q+.6);Z.rotateY(Math.atan2(W,X)),Z.translate($,C-.6+(q+.6)/2,j);let dt=ct==="glass"||ct==="office"||ct==="band"||ct==="grid"?rt(v,M,80)<.75?1:0:rt(v+k,M,81)<.7?0:rt(v+k,M,82)<.5?2:1,tt=Z.attributes.uv;for(let mt=0;mt<tt.count;mt++)tt.setXY(mt,tt.getX(mt)*U/12+rt(v+k,M,83),(dt+tt.getY(mt))/3);o.push(Z.toNonIndexed())}if(w<480&&A<45&&A>7&&ct!=="glass"&&!g.part&&rt(v,M,12)<(w<260?.85:ct==="old"||ct==="tile"?.7:.45)){let k=-1,G=0;for(let F=0;F<H.length;F++){let U=H[F],z=H[(F+1)%H.length],V=z[0]-U[0],W=z[1]-U[1],X=Math.hypot(V,W);if(X<4)continue;let q=W/X,$=-V/X,j=wn(U[0],U[1]),Z=j[0],dt=j[1],tt=(q*Z+$*dt)/Math.hypot(Z,dt);tt>k&&(k=tt,G=F)}if(k>.2){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]),V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=Math.min(A-5,3+rt(v,M,13)*5),j=C+3.2+$/2,Z=F[0]+V*.7+X*.55,dt=F[1]+W*.7+q*.55,tt=new Jt(.9,$);tt.rotateY(Math.atan2(V,W)),tt.translate(Z,j,dt);let mt=Math.floor(rt(v,M,14)*8),at=tt.attributes.uv;for(let vt=0;vt<at.count;vt++)at.setXY(vt,(mt+at.getX(vt))/8,at.getY(vt));r.push(tt.toNonIndexed())}}if(w<420&&A>8&&A<60&&ct!=="glass"&&ct!=="wood"&&!g.part&&(w<260?rt(v,M,90)<.8:rt(v,M,90)<.35)){let k=-1,G=0;for(let F=0;F<H.length;F++){let U=H[F],z=H[(F+1)%H.length],V=z[0]-U[0],W=z[1]-U[1],X=Math.hypot(V,W);if(X<5)continue;let q=W/X,$=-V/X,j=wn(U[0],U[1]),Z=j[0],dt=j[1],tt=(q*Z+$*dt)/Math.hypot(Z,dt);tt>k&&(k=tt,G=F)}if(k>.3){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]),V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=w<260?Math.min(4,Math.max(1,Math.floor((A-4)/3.2))):1;for(let j=0;j<$;j++){let Z=Math.min(z*.8,3.5+rt(v+j,M,91)*5),dt=j?.9:1.2,tt=z*(.15+.7*rt(v,M+j,92)),mt=Math.max(Z/2+.2,Math.min(z-Z/2-.2,tt)),at=new Jt(Z,dt);at.rotateY(Math.atan2(X,q)),at.translate(F[0]+V*mt+X*.12,J-1.4-j*3.2,F[1]+W*mt+q*.12);let vt=Math.floor(rt(v+j*7,M,93)*8),Tt=at.attributes.uv;for(let et=0;et<Tt.count;et++)Tt.setXY(et,Tt.getX(et),1-(vt+1)/8+Tt.getY(et)/8);a.push(at.toNonIndexed())}}}if(w<230&&A>8&&ct!=="glass"&&!g.part)for(let k=0;k<H.length;k++){let G=H[k],F=H[(k+1)%H.length],U=Math.hypot(F[0]-G[0],F[1]-G[1]);if(U<5)continue;let z=(F[0]-G[0])/U,V=(F[1]-G[1])/U,W=V,X=-z,q=wn(G[0],G[1]);if((W*q[0]+X*q[1])/Math.hypot(q[0],q[1])<.5)continue;let $=Math.min(4,Math.floor((A-3.5)/3.2)),j=Math.max(1,Math.floor(U/5.5));for(let Z=0;Z<$;Z++)for(let dt=0;dt<j;dt++){if(rt(v+k*13+dt,M+Z*7,140)>(Z<2?.5:.3))continue;let mt=3.4+rt(v+dt,M+Z,141)*1.8,at=1+rt(v+Z,M+dt,142)*.4,vt=(dt+.5)*U/j,Tt=new Jt(Math.min(mt,U/j-.3),at);Tt.rotateY(Math.atan2(W,X)),Tt.translate(G[0]+z*vt+W*.14,C+4.4+Z*3.2,G[1]+V*vt+X*.14);let et=Math.floor(rt(v+dt*3,M+Z*5,143)*8),bt=Tt.attributes.uv;for(let Pt=0;Pt<bt.count;Pt++)bt.setXY(Pt,bt.getX(Pt),1-(et+1)/8+bt.getY(Pt)/8);a.push(Tt.toNonIndexed())}for(let Z=1.2;Z<U-1;Z+=7){if(rt(v+Z,M+k,144)>.6)continue;let dt=Math.min(A-4.5,3.5+rt(v,M+Z,145)*5),tt=new Jt(.85,dt);tt.rotateY(Math.atan2(z,V)),tt.translate(G[0]+z*Z+W*.6,C+3.6+dt/2,G[1]+V*Z+X*.6);let mt=Math.floor(rt(v+Z*3,M,146)*8),at=tt.attributes.uv;for(let vt=0;vt<at.count;vt++)at.setXY(vt,(mt+at.getX(vt))/8,at.getY(vt));r.push(tt.toNonIndexed())}}if(w<450&&E>40&&!g.part){let k=Math.min(10,2+Math.floor(E/90));for(let G=0;G<k;G++){let F=H[Math.floor(rt(S,T,10+G)*H.length)],U=.25+.5*rt(S,T,20+G),z=S+(F[0]-S)*U,V=T+(F[1]-T)*U,W=G===0&&E>200,X=W?3+rt(S,T,30)*4:.8+rt(S,T,31+G)*1.2,q=W?2.4+rt(S,T,32)*1.5:.7+rt(S,T,33+G)*.6,$=new re(X,q,W?X*.8:X*.6);$.rotateY(rt(S,T,34)*3),$.translate(z,J+q/2,V);let j=new Et(W?10525844:12763320).multiplyScalar(.85+.2*rt(S,T,35+G));$.deleteAttribute("uv"),$.setAttribute("uv",new xt(new Float32Array($.attributes.position.count*2),2)),$.setAttribute("color",new xt(new Float32Array($.attributes.position.count*3).map((Z,dt)=>[j.r,j.g,j.b][dt%3]),3)),u.push($)}}let st=(k,G,F,U,z,V,W,X)=>{let q=new re(k,G,F);q.rotateY(W),q.translate(U,z,V),q.deleteAttribute("uv"),q.setAttribute("uv",new xt(new Float32Array(q.attributes.position.count*2),2));let $=X instanceof Et?X:new Et(X);q.setAttribute("color",new xt(new Float32Array(q.attributes.position.count*3).map((j,Z)=>[$.r,$.g,$.b][Z%3]),3)),u.push(q)},Ht=(k,G,F,U,z,V)=>{let W=new ae(k,k,G,10);W.translate(F,U,z),W.deleteAttribute("uv"),W.setAttribute("uv",new xt(new Float32Array(W.attributes.position.count*2),2));let X=new Et(V);W.setAttribute("color",new xt(new Float32Array(W.attributes.position.count*3).map((q,$)=>[X.r,X.g,X.b][$%3]),3)),u.push(W.toNonIndexed())};if((w<450||ct==="glass"&&w<900)&&!g.part){let k=Ut?H.map(U=>{let z=Math.sqrt(E/Math.PI),V=Math.max(.55,1-1.8/z);return[S+(U[0]-S)*V,T+(U[1]-T)*V]}):H,G=ct==="glass"?new Et(6975604):h.clone().multiplyScalar(.9),F=ct==="glass"?2.2:.9+.4*rt(v,M,40);for(let U=0;U<k.length;U++){let z=k[U],V=k[(U+1)%k.length],W=Math.hypot(V[0]-z[0],V[1]-z[1]);W<.5||st(W+.2,F,.22,(z[0]+V[0])/2,J+F/2,(z[1]+V[1])/2,Math.atan2(V[0]-z[0],V[1]-z[1])+Math.PI/2,G)}if(ct!=="glass"&&E>40&&E<500&&rt(v,M,41)<.4){let U=S+(rt(v,M,42)-.5)*2,z=T+(rt(v,M,43)-.5)*2;Ht(.85,1.5,U,J+1.2+.75,z,12105390);for(let[V,W]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])st(.1,1.2,.1,U+V,J+.6,z+W,0,7105640)}if(A>24&&rt(v,M,44)<.35){let U=S+(rt(v,M,45)-.5)*3,z=T+(rt(v,M,46)-.5)*3,V=3+rt(v,M,47)*6;Ht(.05,V,U,J+V/2,z,9079430)}if(ct!=="glass"&&w<600&&A<40&&rt(v,M,48)<.2){let U=rt(v,M,49)*3;st(5.5,2.4,.15,S,J+2.6,T,U,[15263456,12073518,2775690][Math.floor(rt(v,M,50)*3)]);for(let z of[-2.2,0,2.2])st(.12,1.4,.12,S+Math.cos(U)*z,J+.7,T-Math.sin(U)*z,U,5921366)}}if(K?.fins!==void 0)for(let k=0;k<H.length;k++){let G=H[k],F=H[(k+1)%H.length],U=Math.hypot(F[0]-G[0],F[1]-G[1]);if(U<3)continue;let z=(F[0]-G[0])/U,V=(F[1]-G[1])/U,W=V,X=-z,q=Math.atan2(z,V)-Math.PI/2;for(let $=.75;$<U-.3;$+=1.5)st(.12,A,.55,G[0]+z*$+W*.28,C+A/2,G[1]+V*$+X*.28,q,K.fins)}if(g.key==="13101-bldg-9348"){let k=Math.min(9,Math.sqrt(E)*.5),G=9,F=5921886;for(let[U,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])st(.18,G,.18,S+U*k/2,J+G/2,T+z*k/2,0,F);for(let U=J+1.5;U<=J+G;U+=1.5){for(let V of[-1,1])st(k,.1,.1,S,U,T+V*k/2,0,F),st(.1,.1,k,S+V*k/2,U,T,0,F);let z=Math.hypot(k,1.5);for(let V of[-1,1]){let W=new re(.07,z,.07);W.rotateZ(Math.atan2(k,1.5)*(V>0?1:-1)),W.translate(S,U-.75,T+V*k/2),W.deleteAttribute("uv"),W.setAttribute("uv",new xt(new Float32Array(W.attributes.position.count*2),2));let X=new Et(F);W.setAttribute("color",new xt(new Float32Array(W.attributes.position.count*3).map((q,$)=>[X.r,X.g,X.b][$%3]),3)),u.push(W)}}}if(g.key==="13101-bldg-9349"){let k=[],G=[S,J+6.5,T];for(let et=0;et<H.length;et++){let bt=H[et],Pt=H[(et+1)%H.length];k.push(bt[0],J,bt[1],Pt[0],J,Pt[1],G[0],G[1],G[2])}let F=new zt;F.setAttribute("position",new xt(k,3)),F.computeVertexNormals(),F.setAttribute("uv",new xt(new Float32Array(k.length/3*2),2));let U=new Et(9212054);F.setAttribute("color",new xt(new Float32Array(k.length).map((et,bt)=>[U.r,U.g,U.b][bt%3]),3)),l.push(F);let z=0,V=1;for(let et=0;et<H.length;et++){let bt=H[et],Pt=H[(et+1)%H.length],ut=Math.hypot(Pt[0]-bt[0],Pt[1]-bt[1]);if(ut<3)continue;let At=(Pt[1]-bt[1])/ut;At<V&&(V=At,z=et)}let W=H[z],X=H[(z+1)%H.length],q=Math.hypot(X[0]-W[0],X[1]-W[1]),$=(X[0]-W[0])/q,j=(X[1]-W[1])/q,Z=j,dt=-$,tt=Math.atan2($,j)-Math.PI/2,mt=7314636,at=q*.22,vt=W[0]+$*at+Z*1.1,Tt=W[1]+j*at+dt*1.1;for(let et=C+3;et<J-.5;et+=3)st(3.2,.12,2,vt,et,Tt,tt,8225416),st(3.2,1.1,.05,vt+Z*1,et+.6,Tt+dt*1,tt,mt),st(.05,1.1,2,vt+$*1.6,et+.6,Tt+j*1.6,tt,mt),st(.05,1.1,2,vt-$*1.6,et+.6,Tt-j*1.6,tt,mt);for(let[et,bt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])st(.12,J-C,.12,vt+$*et+Z*bt,C+(J-C)/2,Tt+j*et+dt*bt,tt,mt)}if(w<320&&!g.part&&R===0&&A<70&&(ct==="office"||ct==="tile"||ct==="old"||ct==="flats"||ct==="grid"||ct==="hotel")||Q){let k=h.clone().lerp(new Et(15921386),.25),G=h.clone().multiplyScalar(.92);for(let F=0;F<H.length;F++){let U=H[F],z=H[(F+1)%H.length],V=Math.hypot(z[0]-U[0],z[1]-U[1]);if(V<4)continue;let W=(z[0]-U[0])/V,X=(z[1]-U[1])/V,q=X,$=-W,j=Math.atan2(W,X)-Math.PI/2,Z=wn(U[0],U[1]),dt=Z[0],tt=Z[1];if((q*dt+$*tt)/Math.hypot(dt,tt)<-.25)continue;let mt=(Tt,et)=>Math.abs(q)>Math.abs($)?et*Math.sign(q):-Tt*Math.sign($),at=mt(U[0],U[1]),vt=mt(z[0],z[1]);if(ct!=="flats"||rt(v,M,70)<.5){let Tt=Math.min(at,vt),et=Math.max(at,vt),bt=-he*4*Vt;for(let Pt=Math.ceil((Tt+.4-bt)/Vt);Pt*Vt+bt<et-.4;Pt++){let ut=(Pt*Vt+bt-at)/(vt-at)*V;ut<.4||ut>V-.4||st(.32,A-.4,.2,U[0]+W*ut+q*.1,C+(A-.4)/2,U[1]+X*ut+$*.1,j,k)}}if(!Q)for(let Tt=C+.8+Gt;Tt<J-1.5;Tt+=Gt)st(V,.22,.16,(U[0]+z[0])/2+q*.08,Tt-.11,(U[1]+z[1])/2+$*.08,j,G);st(V+.3,.45,.4,(U[0]+z[0])/2+q*.18,J-.25,(U[1]+z[1])/2+$*.18,j,k)}}if(w<320&&!g.part&&!O&&(ct==="old"||ct==="tile"||ct==="office"||ct==="grid")&&A<45){let k=0;for(let G=0;G<H.length&&k<36;G++){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]);if(z<4)continue;let V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=Math.atan2(V,W)-Math.PI/2,j=wn(F[0],F[1]),Z=j[0],dt=j[1];if((X*Z+q*dt)/Math.hypot(Z,dt)<-.1)continue;let tt=Math.floor((A-.8)/Gt);for(let mt=1;mt<tt&&k<36;mt++)for(let at=Vt*.5;at<z-.6&&k<36;at+=Vt){if(rt(v+at*1.3,M+mt*2.1+G,176)>.16)continue;let vt=F[0]+V*at+X*.22,Tt=F[1]+W*at+q*.22,et=C+.8+mt*Gt-Gt*.08;st(.78,.56,.3,vt,et,Tt,$,13289664),st(.7,.04,.45,vt+X*.02,et-.3,Tt+q*.02,$,5921366),k++}}}if((ct==="flats"||ct==="wood")&&w<360&&!g.part){let k=-1,G=0;for(let F=0;F<H.length;F++){let U=H[F],z=H[(F+1)%H.length],V=z[0]-U[0],W=z[1]-U[1],X=Math.hypot(V,W);if(X<(ct==="wood"?3:5))continue;let q=W/X,$=-V/X,j=wn(U[0],U[1]),Z=j[0],dt=j[1],tt=(q*Z+$*dt)/Math.hypot(Z,dt);tt>k&&(k=tt,G=F)}if(k>0){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]),V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=Math.atan2(V,W)-Math.PI/2,j=(F[0]+U[0])/2,Z=(F[1]+U[1])/2,dt=Math.floor((J-C)/Gt);for(let tt=1;tt<dt;tt++){let mt=C+.8+tt*Gt;if(ct==="wood"){if(rt(v,M+tt,52)<.3)continue;let at=Math.min(z-.6,3.6);st(at,.08,.8,j+X*.4,mt,Z+q*.4,$,9079428),st(at,.05,.05,j+X*.8,mt+.95,Z+q*.8,$,10132632);for(let vt of[-at/2,0,at/2])st(.04,.95,.04,j+V*vt+X*.8,mt+.48,Z+W*vt+q*.8,$,10132632);st(at*.9,.035,.035,j+X*.55,mt+1.75,Z+q*.55,$,13158592),rt(v,M+tt,53)<.6&&st(.75,.55,.28,j+V*(at/2-.5)+X*.3,mt+.32,Z+W*(at/2-.5)+q*.3,$,13947594);continue}st(z-.4,.16,1,j+X*.5,mt,Z+q*.5,$,14210768),st(z-.4,1,.1,j+X*1,mt+.55,Z+q*1,$,h.clone().lerp(new Et(15789800),.5));for(let at=-z/2+1;at<z/2-1;at+=Vt){rt(v+at,M+tt,51)<.45&&st(.8,.55,.3,j+V*at+X*.35,mt+.36,Z+W*at+q*.35,$,13684422);let vt=rt(v+at,M+tt,172);if(vt<.3&&w<300){let Tt=.5+vt*1.2,et=.4+rt(v+at,M+tt,173)*.5;st(Tt,et,.04,j+V*(at+.6)+X*.75,mt+1.6-et/2,Z+W*(at+.6)+q*.75,$,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(rt(v+at,M+tt,174)*6)])}else vt<.45&&st(.6,.7,.5,j+V*(at-.5)+X*.45,mt+.43,Z+W*(at-.5)+q*.45,$,[6974576,9075298,4872810][Math.floor(rt(v+at,M+tt,175)*3)])}}}}if(O&&w<420&&ct!=="wood"){let k=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let G=0;G<H.length;G++){let F=H[G],U=H[(G+1)%H.length],z=Math.hypot(U[0]-F[0],U[1]-F[1]);if(z<3)continue;let V=(U[0]-F[0])/z,W=(U[1]-F[1])/z,X=W,q=-V,$=Math.atan2(V,W)-Math.PI/2,j=-(X*N.nx+q*N.nz),Z=wn(F[0],F[1]),dt=Z[0],tt=Z[1],mt=(X*dt+q*tt)/Math.hypot(dt,tt);if(j<.5&&mt<.4)continue;let at=(F[0]+U[0])/2,vt=(F[1]+U[1])/2,Tt=Math.floor((A-.8)/Gt),et=(bt,Pt)=>rt(v+G*3.1,M+bt*1.7,Pt);for(let bt=1;bt<=Tt-(yt&&j>.5?1:0);bt++){let Pt=C+.8+bt*Gt-Gt+.05;if(bt===1)continue;let ut=et(bt,150);if(j>.5&&ut<.62){let At=Math.min(z-.5,2.4+et(bt,151)*3),Rt=(et(bt,152)-.5)*(z-At)*.8,fe=at+V*Rt,fn=vt+W*Rt,Ae=.75+et(bt,153)*.35;st(At,.14,Ae,fe+X*Ae/2,Pt,fn+q*Ae/2,$,10131086);let Go=et(bt,154)<.45,Wi=Go?h.clone().lerp(new Et(14210252),.4):new Et(6185054);if(Go)st(At,1,.06,fe+X*Ae,Pt+.55,fn+q*Ae,$,Wi);else{st(At,.05,.06,fe+X*Ae,Pt+1.05,fn+q*Ae,$,Wi);for(let ve=-At/2;ve<=At/2+.01;ve+=.12)st(.025,1,.025,fe+V*ve+X*Ae,Pt+.55,fn+W*ve+q*Ae,$,Wi);for(let ve of[-1,1])st(.05,1,Ae,fe+V*ve*At/2+X*Ae/2,Pt+.55,fn+W*ve*At/2+q*Ae/2,$,Wi)}if(et(bt,155)<.75){let ve=At/2-.5;st(.78,.58,.3,fe+V*ve+X*.3,Pt+.36,fn+W*ve+q*.3,$,13618372)}if(et(bt,156)<.6){let ve=At*.85,Xi=Ae*.55;st(ve,.035,.035,fe+X*Xi,Pt+1.85,fn+q*Xi,$,12105904);let Vo=2+Math.floor(et(bt,157)*4);for(let On=0;On<Vo;On++){let Ho=-ve/2+.3+(ve-.6)*(On+.5)/Vo,oc=.35+et(bt+On,158)*.35,Wo=.45+et(bt+On,159)*.5;st(oc,Wo,.03,fe+V*Ho+X*Xi,Pt+1.83-Wo/2,fn+W*Ho+q*Xi,$,k[Math.floor(et(bt+On,160)*k.length)])}}}else if(ut<.85){let At=(et(bt,161)-.5)*(z-1.2);st(.78,.56,.3,at+V*At+X*.2,Pt+.45,vt+W*At+q*.2,$,13289664),st(.7,.04,.4,at+V*At+X*.22,Pt+.15,vt+W*At+q*.22,$,6974054)}}if(j>.5||mt>.6){let bt=(rt(v+G,M,162)-.5)*(z-.6);if(st(.1,A-.4,.1,at+V*bt+X*.1,C+(A-.4)/2,vt+W*bt+q*.1,$,9079428),st(.06,A*.6,.06,at+V*(bt+.25)+X*.08,C+A*.3,vt+W*(bt+.25)+q*.08,$,10127978),rt(v+G,M,163)<.35&&z>3.5){let Pt=new Jt(.55,1.4+rt(v+G,M,164)*1.2);Pt.rotateZ(Math.PI/2),Pt.rotateY(Math.atan2(X,q)),Pt.translate(at+V*(-bt*.5)+X*.08,C+3.4+rt(v+G,M,165)*1.5,vt+W*(-bt*.5)+q*.08);let ut=Math.floor(rt(v+G,M,166)*8),At=Pt.attributes.uv;for(let Rt=0;Rt<At.count;Rt++)At.setXY(Rt,(ut+At.getX(Rt))/8,At.getY(Rt));r.push(Pt.toNonIndexed())}}}if(yt){let G=1e9,F=0;for(let mt=0;mt<H.length;mt++){let at=H[mt],vt=H[(mt+1)%H.length];if(Math.hypot(vt[0]-at[0],vt[1]-at[1])<2)continue;let et=((at[0]+vt[0])/2-S)*N.nx+((at[1]+vt[1])/2-T)*N.nz;et<G&&(G=et,F=mt)}let U=H[F],z=H[(F+1)%H.length],V=Math.hypot(z[0]-U[0],z[1]-U[1]),W=(z[0]-U[0])/V,X=(z[1]-U[1])/V,q=X,$=-W,j=Math.atan2(W,X)-Math.PI/2,Z=(U[0]+z[0])/2,dt=(U[1]+z[1])/2,tt=J-Gt;st(V,.05,.05,Z+q*.1,tt+1.1,dt+$*.1,j,6974570);for(let mt=-V/2;mt<=V/2;mt+=1.2)st(.04,1.1,.04,Z+W*mt+q*.1,tt+.55,dt+X*mt+$*.1,j,6974570);rt(v,M,167)<.5&&st(.9,.6,.35,Z+W*V*.25+q*.6,tt+.3,dt+X*V*.25+$*.6,j,13158078)}if(rt(v,M,168)<.45&&E>30){let F=(rt(v,M,169)-.5)*2,U=(rt(v,M,170)-.5)*2;st(2.2,2.5,2.2*1.2,S+F,J+1.25,T+U,Math.atan2(N.tx,N.tz),h.clone().multiplyScalar(.92))}}m++}let _=new ie,x=(g,y)=>{for(let S=0;S<g.length;S+=500){let T=We(g.slice(S,S+500).map(E=>E.index?E.toNonIndexed():E),!1);if(!T)continue;let w=new Xt(T,y);w.castShadow=!0,w.receiveShadow=!0,_.add(w)}};["glass","wood",...Lo].forEach((g,y)=>{for(let S=0;S<3;S++){if(!i[g+S].length)continue;let T=g==="glass"||g==="wood"?Dd(g,11+y*7+S*101):El(g,11+y*7+S*101),w=new se({vertexColors:!0,map:T,roughness:g==="glass"?.06:.85,metalness:g==="glass"?.75:0});w.name="facade_"+g,w.userData.weather=g==="wood"?.45:g==="old"?.15:g==="tile"?.1:.06,g!=="glass"&&g!=="wood"&&Object.assign(w.userData,Rl(g)),x(i[g+S],w)}});{let g=new se({vertexColors:!0,roughness:.75,metalness:.15,side:Ie});g.userData.weather=.8,x(l,g)}x(r,Cd()),x(a,Id()),x(o,Ld());{let g=new se({vertexColors:!0,roughness:.9});g.userData.weather=.3,x(c,g)}{let g=new se({vertexColors:!0,roughness:.7,metalness:.1});g.userData.weather=.15,x(u,g)}return console.log("town:",m,"buildings"),_}var No={kept:0,dropped:0,trees:[]};function Ll(s,t,e=()=>!0){let n=te(91),i=[];for(let h of s.roads){let m={primary:14,secondary:12,tertiary:9}[h.k];if(!m||h.bridge)continue;let _=new ln(h.g);if(!(_.len<20))for(let x of[1,-1]){let b=_.offset(x*(m/2+1.3),2);for(let g=6+n()*8;g<b.len;g+=11+n()*6){let y=b.at(g);Math.hypot(y.x,y.z)>700||i.push({x:y.x,z:y.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let h of s.landuse??[]){if(!["park","grass","recreation_ground"].includes(h.k))continue;let m=1e9,_=1e9,x=-1e9,b=-1e9;for(let[y,S]of h.g)m=Math.min(m,y),x=Math.max(x,y),_=Math.min(_,S),b=Math.max(b,S);if(Math.hypot((m+x)/2,(_+b)/2)>800)continue;let g=(y,S)=>{let T=!1,w=h.g;for(let E=0,I=w.length-1;E<w.length;I=E++){let[C,L]=w[E],[v,M]=w[I];L>S!=M>S&&y<(v-C)*(S-L)/(M-L)+C&&(T=!T)}return T};for(let y=m;y<x;y+=9)for(let S=_;S<b;S+=9){let T=y+n()*6,w=S+n()*6;!g(T,w)||n()<.35||i.push({x:T,z:w,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let r=i.length;for(let h=i.length-1;h>=0;h--)e(i[h].x,i[h].z,1)||i.splice(h,1);No.kept=i.length,No.dropped=r-i.length,No.trees=i.map(h=>[h.x,h.z]);let a=[[],[],[],[]],o=[[],[],[],[]],l=[],c=new ae(.09,.16,1,6);c.translate(0,.5,0);let u=new Jt(1,1);u.userData.keepUV=!0;for(let h of i){let m=t.height(h.x,h.z);l.push(Ni(c,h.x,m,h.z,1.6,h.h*.55,1.6));let _=h.tone==="autumn"?o:a;if(h.h>=5){let b=h.w,g=h.h*.62,y=m+h.h-g*.55,S=h.x,T=h.z,w=h.tone==="autumn"?.6:1,E=Math.round(b*b*g*5.5*w),I=new D(.45,.75,.48).normalize();for(let C=0;C<E;C++){let L=n()*6.283,v=1-n()*1.75,M=Math.sqrt(Math.max(0,1-v*v)),P=.86+.14*Math.sin(L*3+h.x)*Math.cos(v*4+h.z),A=Math.pow(n(),.35),R=(.55+.45*A)*P,N=Math.cos(L)*M*R,O=v*R,Y=Math.sin(L)*M*R,nt=S+N*b,Q=y+O*g*.55,wt=T+Y*b,K=new D(N,O*1.3+.15,Y).normalize(),ct=K.dot(I),H=A<.55?0:ct<-.1?1:ct<.45?2:3,we=.55+n()*.45;for(let $e of[0,1.5708]){let Gt=Ni(u,nt,Q,wt,we,we,we,n()*6.283+$e,(n()-.5)*1.4,(n()-.5)*1.4),Vt=Gt.attributes.normal;for(let he=0;he<Vt.count;he++)Vt.setXYZ(he,K.x,K.y,K.z);_[H].push(Gt)}}for(let C=0;C<6;C++){let L=n()*6.283,v=b*(.4+n()*.35),M=g*(.2+n()*.3),P=Math.hypot(v,M),A=new ae(.05,.11,P,5);A.translate(0,P/2,0),l.push(Ni(A,h.x,m+h.h*.42,h.z,1,1,1,-L,-Math.atan2(v,M)))}continue}let x=3+Math.floor(n()*3);for(let b=0;b<x;b++){let g=n()*6.283,y=h.w*(.2+n()*.4),S=h.x+Math.cos(g)*y,T=h.z+Math.sin(g)*y,w=m+h.h*(.3+n()*.4),E=h.w*(.4+n()*.3),I=h.h*(.4+n()*.3);ol(_,n,S,w-I*.3,T,E,I,E*(.7+n()*.5))}}let d=new ie,f=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return a.forEach((h,m)=>Zr(d,Mo(f[m]),h)),o.forEach((h,m)=>Zr(d,Mo(p[m]),h)),Zr(d,new se({color:3879208,roughness:.9}),l),d.traverse(h=>{h instanceof Xt&&(h.castShadow=!0,h.receiveShadow=!0)}),d}var Qr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Dl(s,t,e,n){let i=new ie,r=ht(15658214,{map:"asphalt_02",rough:.92}),a=ht(12434098,{rough:.8}),o=ht(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],f=[];for(let p of s.roads){let h=Qr[p.k];if(!h||p.bridge)continue;let m=p.g.filter(y=>Math.hypot(y[0],y[1])<900);if(m.length<2)continue;let _=new ln(m);if(_.len<4)continue;let x=y=>{let S=_.at(y);return e.height(S.x,S.z)+.06},b=-1,g=y=>{if(b>=0&&y-b>2){if(l.push(qe(_,[[h/2,0],[-h/2,0]],x,{s0:b,s1:y,step:3,tile:6})),h>=9)for(let S of[h/2-.4,-(h/2-.4)])c.push(qe(_,[[S+.08,.01],[S-.08,.01]],x,{s0:b,s1:y,step:3}));if(h>=8)for(let S=b+2;S+5<y;S+=10)c.push(qe(_,[[.07,.012],[-.07,.012]],x,{s0:S,s1:S+5,step:2.5}));if(h>=6)for(let S of[1,-1]){let T=S*h/2,w=S>0?[[T+.22,-.05],[T+.22,.15],[T,.15],[T,-.05]]:[[T,-.05],[T,.15],[T-.22,.15],[T-.22,-.05]];d.push(qe(_,w,x,{s0:b,s1:y,step:3}))}for(let S=b+7;S<y;S+=23+S*7.3%11){let T=_.at(S),w=(S*3.1%1-.5)*h*.5,E=new ae(.32,.32,.02,14);E.translate(T.x+T.dz*w,x(S)+.012,T.z-T.dx*w),f.push(E.toNonIndexed())}if(h>=6){for(let[S,T]of[[b,1],[y,-1]])if(!(y-b<30))for(let w=-h/2+.6;w<h/2-.5;w+=.9)c.push(qe(_,[[w+.225,.013],[w-.225,.013]],x,{s0:S+T*3.5-1.5,s1:S+T*3.5+1.5,step:1.5}))}}b=-1};for(let y=0;y<=_.len;y+=2){let S=_.at(y);n(S.x,S.z)?g(y):b<0&&(b=y)}g(_.len)}return Nn(i,r,l,300),Nn(i,a,c,300),Nn(i,o,u,300),Nn(i,ht(10262672,{rough:.8}),d,300),Nn(i,ht(3815734,{rough:.6,metal:.4}),f,300),i.traverse(p=>{p instanceof Xt&&(p.receiveShadow=!0,p.castShadow=!1)}),i}var Nl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Fl={jr:3.22,maru:3.18},Fo={jr:1.475,maru:1.398},Ol=s=>s==="maru"?Nl.maru:Nl.jr,Bi=s=>s==="maru"?"maru":"jr";function Bl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Fd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,a]=s[e],o=Math.max(1,Math.ceil(Math.hypot(r-n,a-i)/.16));for(let l=1;l<=o;l++)t.push([n+(r-n)*l/o,i+(a-i)*l/o])}return t}var zl={rapid:"#1f3f8f",local:"#f5c81a"},Uo="#e6d7a6",kl=s=>s==="maru"?18:20,Od=(s,t)=>s==="nex"?[-8.75]:s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Ul(s,t,e){let n=Math.min(1,Math.abs(t)/Fo[Bi(s)]);if(s==="maru"){let o=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-o-c-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}if(s==="nex"){let o=Hl,l=1.35,c=e<l?o-(l-e)*1.6:o*(1-Math.pow(Math.min(1,(e-l)/2.32),1.6));return Math.max(0,c)*Math.pow(Math.max(0,1-Math.pow(n,2.4)),.62)}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),a=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-a-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function si(s,t,e,n,i,r,a,o,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*a,e-4*a,n-t+8*a,i-e+8*a,r+3*a),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let c=s.createLinearGradient(0,e,0,i);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*a,n-t,3.5*a);for(let d=t+7*a;d<n-4*a;d+=13*a)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(d,e+7*a,1.4*a,9*a),s.beginPath(),s.arc(d+.7*a,e+19*a,2.6*a,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*a,s.stroke();s.fillStyle=o,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let u=s.createLinearGradient(t,e,n,i);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.restore()}function Bd(s,t){let e=Ol(s),n=Bl(e),i=kl(s),r=s==="maru",a=Yt(4096,1024,(o,l,c)=>{let u=l/2048,d=te(s.length*13+(t?5:0)),f=S=>{let T=0;for(let w=1;w<e.length;w++){let[E,I]=e[w-1],[C,L]=e[w],v=Math.hypot(C-E,L-I);if(S<=L){T+=v*Math.max(0,Math.min(1,(S-I)/(L-I)));break}T+=v}return c-T/n*c},p=S=>(S/i+.5)*l,h=Fl[Bi(s)],m=Od(s,t),_=r?.64:.67,x=r?"rgba(150,40,50,.8)":s==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(s==="nex"){let S=o.createLinearGradient(0,f(3.2),0,f(1));S.addColorStop(0,"#eef1f3"),S.addColorStop(.45,"#f3f4f2"),S.addColorStop(1,"#d9dbd9"),o.fillStyle=S,o.fillRect(0,0,l,c),o.fillStyle="#9ea2a4",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else if(r){let S=o.createLinearGradient(0,f(3.15),0,f(1));S.addColorStop(0,"#d72d24"),S.addColorStop(.55,"#c9261e"),S.addColorStop(1,"#b0201a"),o.fillStyle=S,o.fillRect(0,0,l,c),o.fillStyle="#5a5754",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else{let S=o.createLinearGradient(0,f(3.2),0,f(1));S.addColorStop(0,"#d9dcde"),S.addColorStop(.3,"#c6cacd"),S.addColorStop(.48,"#d6d9db"),S.addColorStop(.62,"#bfc3c6"),S.addColorStop(1,"#a9adb0"),o.fillStyle=S,o.fillRect(0,0,l,c);for(let T=0;T<5e3;T++)o.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,o.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)o.fillStyle="rgba(60,62,64,.10)",o.fillRect(p(T),f(3.15),1.2*u,f(1.05)-f(3.15));o.fillStyle="#8e9295",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}o.fillStyle="rgba(30,30,30,.4)",o.fillRect(0,f(h),l,2.5*u);let b=r?2.88:2.86,g=r?1.96:1.92;if(s==="nex"){o.fillStyle="#08090b",o.fillRect(0,f(2.92),l,f(1.88)-f(2.92)),o.fillStyle="rgba(255,255,255,.07)",o.fillRect(0,f(2.92),l,3*u);let S=i/2-(t?2.2:1.2);for(let T=-i/2+1.9;T<S;T+=1.02)Math.abs(T-m[0])<1.05||si(o,p(T),f(2.78),p(T+.86),f(2.02),6*u,u,"rgba(120,40,45,.75)","#0c0e10");o.fillStyle="#b5141e",o.fillRect(0,f(3.03),l,f(2.96)-f(3.03)),o.fillStyle="#8a8f93",o.fillRect(0,f(1.2),l,f(1.14)-f(1.2));for(let T of m){let w=p(T-.46),E=p(T+.46),I=f(2.98),C=f(1.02);o.fillStyle="#eceeed",o.fillRect(w,I,E-w,C-I),o.strokeStyle="rgba(15,15,15,.85)",o.lineWidth=2.6*u,o.beginPath(),o.roundRect(w,I,E-w,C-I,6*u),o.stroke(),si(o,p(T-.2),f(2.8),p(T+.2),f(1.75),6*u,u,"rgba(120,40,45,.7)","#0c0e10");let L=p(T+.8),v=f(2.8),M=p(T+1.45)-L,P=f(2.62)-f(2.8);o.fillStyle="#050607",o.fillRect(L,v,M,P),o.fillStyle="#ff9a2a",o.font=`700 ${P*.78}px ${Nt}`,o.textAlign="center",o.textBaseline="middle",o.fillText("\u7279\u6025",L+M/2,v+P*.54),o.textBaseline="alphabetic"}if(t){let T=i/2-1.45,w=p(T-.28),E=p(T+.28);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(w,f(3),E-w,f(1.1)-f(3)),o.fillStyle="#b5141e",o.beginPath(),o.moveTo(p(i/2-7.5),f(3.03)),o.bezierCurveTo(p(i/2-4.5),f(3.03),p(i/2-2),f(3.2),p(i/2),f(3.4)),o.lineTo(p(i/2),f(2.96)),o.bezierCurveTo(p(i/2-2.5),f(2.96),p(i/2-5),f(2.96),p(i/2-7.5),f(2.96)),o.fill()}}else{let S=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],T=[S[0],...m.flatMap(w=>[w-_-.32,w+_+.32]),S[1]];for(let w=0;w<T.length;w+=2){let E=T[w]+.2,I=T[w+1]-.2;if(I-E<.45)continue;let C=Math.max(1,Math.round((I-E)/1.75));for(let L=0;L<C;L++){let v=E+(I-E)*L/C+(L?.07:0),M=E+(I-E)*(L+1)/C-(L<C-1?.07:0);si(o,p(v),f(b),p(M),f(g),(r?9:5)*u,u,x)}}for(let w of m){let E=p(w-_),I=p(w+_),C=f(r?3:3.08),L=f(1);if(o.fillStyle=r?"#c4241d":"#bcc0c3",o.fillRect(E,C,I-E,L-C),!r){let v=o.createLinearGradient(E,0,I,0);v.addColorStop(0,"rgba(255,255,255,.08)"),v.addColorStop(.5,"rgba(0,0,0,.06)"),v.addColorStop(1,"rgba(255,255,255,.08)"),o.fillStyle=v,o.fillRect(E,C,I-E,L-C)}o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.strokeRect(E,C,I-E,L-C),o.lineWidth=2*u,o.beginPath(),o.moveTo((E+I)/2,C),o.lineTo((E+I)/2,L),o.stroke();for(let v of[-1,1])si(o,p(w+v*_*.5-.15),f(r?2.92:2.88),p(w+v*_*.5+.15),f(r?1.6:1.7),5*u,u,x)}}if(s!=="nex")if(r){let S=f(3.115),T=f(3.025);o.fillStyle="#f4f2ec",o.fillRect(0,S,l,T-S),o.strokeStyle="#c9261e",o.lineWidth=1.5*u,o.beginPath();for(let w=0;w<=l;w+=2){let E=(S+T)/2+Math.sin(w/l*i/.5*Math.PI*2)*(T-S)*.26;w?o.lineTo(w,E):o.moveTo(w,E)}o.stroke();for(let w of[-i/2+.95,...t?[]:[i/2-.95]]){let E=p(w),I=f(2.42),C=(f(2.18)-f(2.66))/2;o.fillStyle="#e8e6e0",o.beginPath(),o.arc(E,I,C+7*u,0,7),o.fill(),o.fillStyle="#0f1214",o.beginPath(),o.arc(E,I,C+3*u,0,7),o.fill();let L=o.createLinearGradient(E-C,I-C,E+C,I+C);L.addColorStop(0,"#5c6a70"),L.addColorStop(.5,"#283236"),L.addColorStop(1,"#1a2023"),o.fillStyle=L,o.beginPath(),o.arc(E,I,C,0,7),o.fill()}if(t){let w=i/2-1.15;o.fillStyle="#0e1012",o.beginPath(),o.roundRect(p(w),f(3.28),l-p(w)+60*u,f(1.34)-f(3.28),[80*u,0,0,80*u]),o.fill();let E=o.createLinearGradient(0,f(3),0,f(2));E.addColorStop(0,"#55636b"),E.addColorStop(.5,"#232d33"),E.addColorStop(1,"#151b1f"),o.fillStyle=E,o.beginPath(),o.roundRect(p(w+.28),f(2.98),l-p(w+.28)+40*u,f(2.02)-f(2.98),[50*u,0,0,50*u]),o.fill();let I=i/2-1.5,C=p(I-.27),L=p(I+.27);o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.beginPath(),o.roundRect(C,f(3),L-C,f(1.05)-f(3),8*u),o.stroke(),si(o,p(I-.19),f(2.88),p(I+.19),f(2.1),8*u,u,x),o.fillStyle="#cfd1d2",o.fillRect(L+6*u,f(2.2),4*u,f(1.4)-f(2.2)),o.fillStyle="#f4f2ec",o.beginPath(),o.moveTo(p(i/2-3.15),f(3.11)),o.lineTo(p(i/2-2.8),f(3.11)),o.bezierCurveTo(p(i/2-2.6),f(2.4),p(i/2-2.1),f(1.6),p(i/2-1.95),f(.98)),o.lineTo(p(i/2-2.75),f(.98)),o.bezierCurveTo(p(i/2-2.85),f(1.6),p(i/2-3.05),f(2.4),p(i/2-3.15),f(3.11)),o.fill(),o.strokeStyle="#f4f2ec",o.lineWidth=5*u,o.beginPath(),o.moveTo(p(i/2-3.4),f(3.07)),o.bezierCurveTo(p(i/2-3.32),f(2.4),p(i/2-3.1),f(1.6),p(i/2-3),f(.98)),o.stroke()}}else{let S=zl[s];if(s==="rapid"?(o.fillStyle=S,o.fillRect(0,f(1.88),l,f(1.7)-f(1.88)),o.fillStyle=Uo,o.fillRect(0,f(1.7),l,f(1.62)-f(1.7)),o.fillStyle="rgba(255,255,255,.16)",o.fillRect(0,f(1.88),l,2*u),o.fillStyle=S,o.fillRect(0,f(3.1),l,f(3.02)-f(3.1)),o.fillStyle=Uo,o.fillRect(0,f(3.02),l,f(2.99)-f(3.02))):(o.fillStyle=S,o.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(0,f(1.86),l,2*u),o.fillStyle=S,o.fillRect(0,f(3.08),l,f(2.99)-f(3.08))),o.fillStyle="#141617",o.fillRect(p(m[1]+1.2),f(3.04),70*u,f(2.9)-f(3.04)),o.fillStyle="rgba(255,170,60,.85)",o.fillRect(p(m[1]+1.2)+8*u,f(3),50*u,4*u),t){let T=i/2-.75;o.fillStyle="#0e1012",o.fillRect(p(T),f(3.12),l,f(1.95)-f(3.12));let w=i/2-1.6,E=p(w-.3),I=p(w+.3);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(E,f(3.05),I-E,f(1.05)-f(3.05)),si(o,p(w-.22),f(2.86),p(w+.22),f(2.1),5*u,u,x)}}o.fillStyle="rgba(25,25,25,.45)",o.fillRect(0,f(1.02),l,3*u);let y=o.createLinearGradient(0,f(1.45),0,f(.98));y.addColorStop(0,"rgba(70,58,48,0)"),y.addColorStop(1,"rgba(70,58,48,.32)"),o.fillStyle=y,o.fillRect(0,f(1.45),l,f(.98)-f(1.45)),jt(o,l,c,{streaks:s==="nex"?.12:.35,stains:s==="nex"?.08:.25,rust:s==="nex"?0:.05,seed:71+s.length})},{rough:r?.3:s==="nex"?.22:.2,metal:r?.08:s==="nex"?.05:.5,clean:!0});return a.map.userData.maxTex=4096,a.map.anisotropy=8,a}function zd(s){return Yt(1024,1024,(t,e,n)=>{let i=e/512,r=Fo[Bi(s)],a=l=>(l/(2*r)+.5)*e,o=l=>n-(l-.95)/2.75*n;if(s==="nex"){let l=f=>f*e,c=t.createLinearGradient(0,o(3.6),0,o(1));c.addColorStop(0,"#eef1f3"),c.addColorStop(.5,"#f4f5f3"),c.addColorStop(1,"#dcdedc"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#9ea2a4",t.fillRect(0,0,e,o(3.22)),t.fillStyle="#b5141e",t.beginPath(),t.moveTo(0,o(3.03)),t.bezierCurveTo(l(.22),o(3.03),l(.3),o(3.5),l(.5),o(3.62)),t.bezierCurveTo(l(.7),o(3.5),l(.78),o(3.03),e,o(3.03)),t.lineTo(e,o(2.96)),t.bezierCurveTo(l(.76),o(2.96),l(.64),o(3.1),l(.5),o(3.12)),t.bezierCurveTo(l(.36),o(3.1),l(.24),o(2.96),0,o(2.96)),t.fill(),t.fillStyle="#0c0e10",t.beginPath(),t.moveTo(0,o(2.92)),t.bezierCurveTo(l(.25),o(2.92),l(.32),o(3.06),l(.5),o(3.07)),t.bezierCurveTo(l(.68),o(3.06),l(.75),o(2.92),e,o(2.92)),t.lineTo(e,o(1.88)),t.bezierCurveTo(l(.75),o(1.88),l(.66),o(2.12),l(.5),o(2.16)),t.bezierCurveTo(l(.34),o(2.12),l(.25),o(1.88),0,o(1.88)),t.fill();let u=t.createLinearGradient(0,o(3),0,o(2.25));u.addColorStop(0,"#62727c"),u.addColorStop(.4,"#2a3741"),u.addColorStop(1,"#151b20"),t.fillStyle=u,t.beginPath(),t.roundRect(l(.37),o(2.99),l(.26),o(2.28)-o(2.99),[40*i,40*i,24*i,24*i]),t.fill(),t.fillStyle="rgba(230,238,245,.16)",t.beginPath(),t.ellipse(l(.45),o(2.85),70*i,18*i,-.1,0,7),t.fill();for(let f of[-1,1])t.fillStyle="#1a1c1e",t.beginPath(),t.roundRect(l(.5+f*.17)-36*i,o(1.66)-9*i,72*i,18*i,8*i),t.fill(),t.fillStyle="#fffbe8",t.beginPath(),t.roundRect(l(.5+f*.15)-18*i,o(1.66)-5*i,36*i,10*i,4*i),t.fill(),t.fillStyle="#6a1512",t.beginPath(),t.roundRect(l(.5+f*.205)-9*i,o(1.66)-4*i,18*i,8*i,3*i),t.fill();t.fillStyle="rgba(0,0,0,.25)",t.fillRect(l(.47),o(1.42),l(.06),2*i),t.fillStyle="#8a8f93",t.fillRect(0,o(1.2),e,o(1.14)-o(1.2));let d=t.createLinearGradient(0,o(1.4),0,o(.95));d.addColorStop(0,"rgba(60,50,40,0)"),d.addColorStop(1,"rgba(50,42,35,.3)"),t.fillStyle=d,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}else if(s==="maru"){let l=t.createLinearGradient(0,o(3.5),0,o(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(a(-1.36),o(3.4),a(1.36)-a(-1.36),o(1.3)-o(3.4),[170*i,170*i,110*i,110*i]),t.fill();let c=t.createLinearGradient(0,o(3),0,o(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),t.fillStyle=c,t.beginPath(),t.roundRect(a(-1.14),o(3),a(1.14)-a(-1.14),o(2.02)-o(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(a(-.42),o(3),5*i,o(2.02)-o(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(a(-.4),o(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(a(-.75),o(3.24),a(.75)-a(-.75),o(3.05)-o(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Nt}`,t.textAlign="center",t.fillText("\u6C60\u888B",a(.25),o(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Nt}`,t.fillText("A",a(-.55),o(3.09));for(let d of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(a(d*.98)-34*i,o(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let f of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(a(d*.98)+f*12*i,o(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(a(d*.72),o(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(a(-.18),o(1.25),a(.18)-a(-.18),4*i);let u=t.createLinearGradient(0,o(1.3),0,o(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=u,t.fillRect(0,o(1.3),e,o(.95)-o(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(a(-1.42),o(3.42),a(1.42)-a(-1.42),o(1.95)-o(3.42),30*i),t.fill();let l=t.createLinearGradient(0,o(3.2),0,o(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(a(-1.3),o(3.12),a(1.3)-a(-1.3),o(2.05)-o(3.12)),t.fillStyle="#0a0b0c",t.fillRect(a(-.36),o(3.12),a(.36)-a(-.36),o(2.05)-o(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(a(-.3),o(3),a(.3)-a(-.3),o(2.3)-o(3)),t.fillStyle="#050607",t.fillRect(a(-.78),o(3.37),a(.78)-a(-.78),o(3.17)-o(3.37)),t.fillStyle=s==="rapid"?"#ff9a3a":"#ffd23a",t.font=`700 ${20*i}px ${Nt}`,t.textAlign="center",t.fillText(s==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",a(0),o(3.21)),t.fillStyle=zl[s],t.fillRect(0,o(1.95),e,o(1.62)-o(1.95)),s==="rapid"&&(t.fillStyle=Uo,t.fillRect(0,o(1.66),e,o(1.58)-o(1.66)));for(let u of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(a(u*1.02)-34*i,o(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(a(u*1.02)-26*i,o(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(a(u*1.02)+8*i,o(1.47)-6*i,16*i,12*i);let c=t.createLinearGradient(0,o(1.4),0,o(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=c,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}jt(t,e,n,{streaks:s==="nex"?.1:.3,stains:s==="nex"?.06:.2,seed:81})},{rough:s==="maru"?.3:s==="nex"?.22:.32,metal:s==="maru"?.08:s==="nex"?.05:.3,clean:!0})}function Gl(s,t){let e=Ol(s),n=Fd(e),i=Bl(e),r=kl(s),a=r-.5,o=a/2,l=s==="maru",c=Fl[Bi(s)],u=Fo[Bi(s)],d=new ie,f=new Map,p=(w,E)=>{E.attributes.uv||E.setAttribute("uv",new xt(new Float32Array(E.attributes.position.count*2),2));let I=f.get(w);I||(I=[],f.set(w,I)),I.push(E.index?E.toNonIndexed():E)},h=(w,E,I,C,L,v,M,P=0)=>{let A=new re(L,v,M);P&&A.rotateX(P),A.translate(E,I,C),p(w,A)},m=(w,E,I,C,L,v,M,P)=>{let A=new on,R=L/2-P,N=M/2-P;A.moveTo(-R,-M/2),A.lineTo(R,-M/2),A.absarc(R,-N,P,-Math.PI/2,0,!1),A.lineTo(L/2,N),A.absarc(R,N,P,0,Math.PI/2,!1),A.lineTo(-R,M/2),A.absarc(-R,N,P,Math.PI/2,Math.PI,!1),A.lineTo(-L/2,-N),A.absarc(-R,-N,P,Math.PI,Math.PI*1.5,!1);let O=new yn(A,{depth:v,bevelEnabled:!0,bevelSize:Math.min(.04,v*.3),bevelThickness:Math.min(.04,v*.3),bevelSegments:2,curveSegments:4});O.rotateX(-Math.PI/2),O.translate(E,I-v/2,C),p(w,O)},_=(w,E,I,C,L,v,M,P=12)=>{let A=new ae(L,L,v,P);M==="x"?A.rotateZ(Math.PI/2):M==="z"&&A.rotateX(Math.PI/2),A.translate(E,I,C),p(w,A)},x=(w,E,I,C,L)=>{let v=[],M=[],P=[];for(let Q=0;Q<E;Q++)for(let wt=0;wt<w;wt++){let K=I(wt,Q);v.push(K[0],K[1],K[2]),M.push(K[3],K[4])}for(let Q=0;Q+1<E;Q++)for(let wt=0;wt+1<w;wt++){let K=Q*w+wt,ct=K+1,H=K+w,we=H+1;P.push(K,ct,we,K,we,H)}let A=new zt;A.setAttribute("position",new xt(v,3)),A.setAttribute("uv",new xt(M,2)),A.setIndex(P),A.computeVertexNormals();let R=0,N=A.attributes.normal,O=A.attributes.position,Y=new D,nt=new D;for(let Q=0;Q<N.count;Q++)Y.fromBufferAttribute(O,Q),nt.fromBufferAttribute(N,Q),R+=Math.sign(L(Y,nt));if(R<0){for(let Q=0;Q<P.length;Q+=3){let wt=P[Q+1];P[Q+1]=P[Q+2],P[Q+2]=wt}A.setIndex(P),A.computeVertexNormals()}p(C,A)},b=Bd(s,t),g=ht(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),y=(w,E,I)=>I>0&&t?o+Ul(s,w,E):I*o;{let w=[0];for(let C=1;C<n.length;C++)w.push(w[C-1]+Math.hypot(n[C][0]-n[C-1][0],n[C][1]-n[C-1][1]));let E=n.findIndex(C=>C[1]>=c-.01),I=4;for(let C of[1,-1])for(let[L,v,M]of[[0,E,b],[E,n.length-1,g]])x(I+1,v-L+1,(P,A)=>{let R=n[L+A],N=P/I,O=N<=0?y(R[0],R[1],-1):N>=1?y(R[0],R[1],1):-o+a*N;return[C*R[0],R[1],O,Math.min(1,O/r+.5),w[L+A]/i]},M,(P,A)=>A.x*P.x+A.y*(P.y-2))}let S=ht(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),T=zd(s);for(let w of[-1,1]){let E=t&&w>0;if(E&&s==="nex"){let C=[];for(let[M,P]of n){let A=[];for(let R=0;R<=36;R++){let N=-M*Math.cos(Math.PI*R/36);A.push([N,P,y(N,P,1)])}C.push(A)}let L=C.map(M=>{let P=[0];for(let A=1;A<M.length;A++)P.push(P[A-1]+Math.hypot(M[A][0]-M[A-1][0],M[A][2]-M[A-1][2]));return P.map(A=>A/P[P.length-1])});x(37,n.length,(M,P)=>{let A=C[P][M];return[A[0],A[1],A[2],L[P][M],(A[1]-.95)/2.75]},T,(M,P)=>P.z*.3+P.x*Math.sign(M.x)*.7+P.y*.2);let v=ht(5593436,{rough:.55,metal:.3});x(37,2,(M,P)=>{let A=-n[0][0]*.94*Math.cos(Math.PI*M/36);return[A,P?1:.42,o+Math.max(.05,Ul(s,A,1)-.08-(1-P)*.25),0,0]},v,(M,P)=>P.z+P.x*Math.sign(M.x))}else if(E){x(23,n.length,(L,v)=>{let[M,P]=n[v],A=M*(-1+2*L/22);return[A,P,y(A,P,1),A/(2*u)+.5,(P-.95)/2.75]},T,(L,v)=>v.z);let C=ht(2763822,{rough:.6,metal:.4});l?(x(23,2,(L,v)=>{let M=n[0][0]*.92*(-1+2*L/22);return[M,v?1:.42,y(M,1,1)-.06-(1-v)*.05,0,0]},C,(L,v)=>v.z),h(ht(3815478,{rough:.5,metal:.6}),0,.78,o+.55,.28,.2,.5)):(h(C,0,.6,o+.12,2.4,.5,.1,.3),h(ht(3815478,{rough:.5,metal:.6}),0,.82,o+.35,.3,.22,.55));for(let L of[-1,1])h(ht(1118481),L*.55,2.12,y(L*.55,2.12,1)+.02,.03,.5,.02)}else{let I=[...e.map(([A,R])=>[-A,R]),...[...e].reverse().map(([A,R])=>[A,R])];I.push(I[0]);let C=[],L=[],v=0,M=2.2;for(let A=0;A+1<I.length;A++){let R=I[A],N=I[A+1],O=[R,N,[v,M]],Y=w>0?[0,1,2]:[0,2,1];for(let nt of Y){let Q=O[nt];C.push(Q[0],Q[1],w*o),L.push(0,0)}}for(let A=0;A<C.length;A+=9){let R=C[A+3]-C[A],N=C[A+4]-C[A+1],O=C[A+6]-C[A],Y=C[A+7]-C[A+1];if((R*Y-N*O)*w<0)for(let nt=0;nt<3;nt++){let Q=C[A+3+nt];C[A+3+nt]=C[A+6+nt],C[A+6+nt]=Q}}let P=new zt;P.setAttribute("position",new xt(C,3)),P.setAttribute("uv",new xt(L,2)),P.computeVertexNormals(),p(S,P),h(ht(1842462,{rough:.9}),0,2,w*(o+.12),1.05,2.05,.24);for(let A=0;A<4;A++)h(ht(2895150,{rough:.8}),0,2,w*(o+.03+A*.055),1.09,2.09,.015)}}{let w=e[e.length-1][1];if(l){let E=ht(8224897,{rough:.6,metal:.2}),I=ht(6975089,{rough:.6,metal:.3});for(let C of[-4.4,4.4]){m(E,0,w+.08,C,1.9,.16,3.3,.35);for(let L=-5;L<=5;L++)h(I,0,w+.165,C+L*.26,1.4,.01,.07)}}else{let E=ht(12172736,{rough:.45,metal:.55}),I=ht(4869713,{rough:.6,metal:.4});for(let C of[-4.6,4.6]){m(E,0,w+.14,C,1.9,.28,2.6,.2);for(let L of[-1,1])_(I,L*.45,w+.29,C,.32,.03,"y",16)}}for(let E of[-1,1])h(ht(7238261,{rough:.5,metal:.6}),E*(e[5][0]-.02),c,0,.05,.05,a);if(!l&&!t&&s!=="nex"){let E=ht(3948353,{rough:.5,metal:.6}),I=ht(14078664,{rough:.4}),C=1.2;for(let M of[-1,1])_(I,M*.5,w+.12,C,.08,.22,"y",8);h(E,0,w+.26,C,1.2,.06,.6);let L=(M,P,A,R,N,O,Y)=>{let nt=new D(M,P,A),Q=new D(R,N,O),wt=nt.distanceTo(Q),K=new ae(Y,Y,wt,6);K.applyQuaternion(new ye().setFromUnitVectors(new D(0,1,0),Q.clone().sub(nt).normalize())),K.translate((M+R)/2,(P+N)/2,(A+O)/2),p(E,K)},v=4.95;L(0,w+.3,C-.3,0,w+.85,C+.9,.05),L(0,w+.85,C+.9,0,v-.05,C-.2,.035),h(E,0,v,C-.2,1.8,.05,.1),h(E,0,v-.06,C-.2,1.4,.04,.3)}}{let w=ht(1513498,{rough:.85}),E=ht(5001041,{rough:.6,metal:.4}),I=ht(2763564,{rough:.7,metal:.3});h(w,0,.94,0,2.5,.1,a-6.4);let C=te(s.length*3+(t?1:0));for(let L=-o+4.6;L<o-4.6;){let v=.8+C()*1.8,M=(C()<.5?-1:1)*(.55+C()*.35);h(C()<.5?E:I,M,.68,L+v/2,.7+C()*.4,.45+C()*.15,v),L+=v+.2+C()*.6}if(l&&h(ht(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,a-5.6),s==="nex")for(let L of[-1,1])h(ht(6119780,{rough:.6,metal:.3}),L*(e[0][0]-.06),.72,0,.04,.5,a-6.2)}{let w=ht(2960169,{rough:.6,metal:.5}),E=ht(3814448,{rough:.4,metal:.7}),I=ht(10131606,{rough:.25,metal:.9}),C=ht(4867908,{rough:.5,metal:.5}),L=l?.7175:.5335;for(let v of[-o+2.6,o-2.6]){for(let M of[-1,1]){h(w,M*(L+.3),.62,v,.14,.22,2.5);for(let P of[-1.05,1.05])h(w,M*(L+.3),.46,v+P,.2,.24,.36),_(C,M*(L+.3),.66,v+P,.09,.22,"y",8),_(E,M*(L+.02),.43,v+P,.43,.1,"x",18),_(I,M*L,.43,v+P,.43,.04,"x",18);l&&(h(w,M*1.25,.45,v,.5,.08,.35),h(ht(5920336,{rough:.5,metal:.6}),M*1.45,.22,v,.3,.05,.4))}for(let M of[-1.05,1.05])_(w,0,.43,v+M,.08,2*L,"x",8);h(w,0,.78,v,2,.16,.5)}}for(let[w,E]of f){let I=We(E.map(C=>{let L=C.clone();for(let v of Object.keys(L.attributes))v!=="position"&&v!=="normal"&&v!=="uv"&&L.deleteAttribute(v);return L}),!1);I&&d.add(new Xt(I,w))}return d.traverse(w=>{w instanceof Xt&&(w.castShadow=!0,w.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:d}}function kd(s,t,e,n,i,r,a,o=22){let l=n*n/(2*i),c=n/i;return u=>{let d=u-r;if(d<-c){let m=t-l+(d+c)*n;return m<s?null:m}if(d<0){let m=d+c;return t-l+n*m-.5*i*m*m}if(d<a)return t;let f=d-a,p=o/i,h=f<p?t+.5*i*f*f:t+.5*i*p*p+o*(f-p);return h>e?null:h}}function Vl(s){let e=l=>c=>s.railY(l.at(c).x,l.at(c).z),n=l=>l.reversed(),i=(l,c,u,d,f=0)=>(d>0?u:l.len-u)+c*20.5/2+f,r=[],a=s.tracks,o=(l,c,u,d,f,p,h=0)=>{let m=a[c],_=s.mids[c],x=u>0?m:n(m),b=i(m,d,_,u,h),g=l==="rapid"?25:16,y=l==="rapid"?25:22;r.push({kind:l,path:x,y:e(x),cars:d,len:20,gap:.5,head:kd(80,b,x.len-40,g,.9,f,p,y)})};o("rapid",2,-1,15,-18,40),o("local",1,1,10,-20,32),o("rapid",3,1,15,40,32),o("local",0,-1,10,62,30);for(let l of[...r]){let c=l.head,u=l.kind==="rapid"?11:l.cars,d=l.kind==="rapid"?(l.path===a[3]?1:-1)*4*20.5/2:0;r.push({...l,cars:u,head:f=>{let p=c(f-120);return p===null?null:p+d}})}for(let l of Vd){let c=a[3],u=Gd,d=12,f=2*Hl,p=d*20.5+f,h=s.mids[3];r.push({kind:"nex",path:c,y:e(c),cars:d,len:20,gap:.5,split:6,splitGap:f,head:m=>{let _=h+u*(m-l);return _<80||_-p>c.len+50?null:_}})}return{runs:r,period:240}}var Gd=33.3,Vd=[-14,110],Hl=3.4;function Wl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let a=n.head(r);if(a!==null)for(let o=0;o<n.cars;o++){let l=a-o*(n.len+n.gap)-(n.split&&o>=n.split?n.splitGap:0)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),f=n.y(l),p=n.y(c),h=new D((u.x+d.x)/2,(f+p)/2,(u.z+d.z)/2),m=new D(u.x-d.x,f-p,u.z-d.z).normalize(),_=new D().crossVectors(m,new D(0,1,0)).normalize(),x=new D().crossVectors(_,m),b=new Bt().makeBasis(_.multiplyScalar(-1),x,m).setPosition(h),g=o===0||o===n.cars-1||!!n.split&&(o===n.split-1||o===n.split);(o===n.cars-1||!!n.split&&o===n.split-1)&&b.multiply(new Bt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:g,front:o===0,m:b})}}}return e}function Hd(s){return(t,e,n=0)=>{let i=xe(t,e);if(i.u<Fi[0]-20||i.u>Fi[1]+20)return!1;let r=s.vAt(0,i.u);return r!==r?!1:i.v>r-3.6-n&&i.v<r+50+n}}function Wd(s,t,e){let n=s.roads.filter(o=>Qr[o.k]&&!o.bridge).map(o=>({w:Qr[o.k],g:o.g})),i=(o,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let f=c[d-1][0],p=c[d-1][1],h=c[d][0]-f,m=c[d][1]-p,_=h*h+m*m||1,x=Math.max(0,Math.min(1,((o-f)*h+(l-p)*m)/_));u=Math.min(u,Math.hypot(o-f-h*x,l-p-m*x))}return u},r=(o,l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){let[p,h]=c[d],[m,_]=c[f];h>l!=_>l&&o<(m-p)*(l-h)/(_-h)+p&&(u=!u)}return u},a=e.filter(o=>Math.hypot(o.g[0][0],o.g[0][1])<900);return(o,l,c)=>{if(t(o,l,c+1))return!1;for(let u of n)if(i(o,l,u.g)<u.w/2+c)return!1;for(let u of a)if(Math.abs(u.g[0][0]-o)<150&&Math.abs(u.g[0][1]-l)<150&&r(o,l,u.g))return!1;return!0}}async function Xl(s,t=()=>{},e={}){Qa("summer");let[n,i,r,a,o,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await tl(s.texture,e.normals),Di.length=0,Yr.length=0,vo(!0),await t("data");let c=new Jr(To(n),To(i)),u=gl(r),d=Hd(u);c.flatten(()=>!1),c.override=(x,b,g)=>d(x,b,6)?Dn:g;let f=new ie;f.add(ul(c,wo(o,640,c),wo(l,3e3,c),e.detail??1)),await t("ground"),f.add(bl(u)),f.add(wl(u)),await t("rail");let p=(x,b)=>d(x,b,0),h=a.buildings.map((x,b)=>({id:-1-b,key:x.id,g:x.g,h:x.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));vo(!1),f.add(Il(h,c,p,{radius:1400,keep:()=>!0})),f.add(Ll(r,c,Wd(r,d,h))),f.add(Dl(r,u,c,(x,b)=>d(x,b,0))),await t("town");let m=Vl(u),_=[];for(let x of["local","rapid","nex"])for(let b of[!1,!0])_.push(Gl(x,b));return{world:f,ground:c,lines:u,models:_,timetable:m,walkways:[...Di],obstacles:[...Yr]}}function ql(){let s=dl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[ce.x,ce.z,s.y,s.fov],region:[-420,-380,420,380,-1e9]}}function Yl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(o=>o.kind===n.kind&&o.cab===n.cab),a=n.m.elements;e[i*13]=r;for(let o=0;o<3;o++)for(let l=0;l<4;l++)e[i*13+1+o*4+l]=a[l*4+o]}),e}var Xd=Number(globalThis.process?.env?.MAX_TEX??2048);function $l(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Zl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=$l(e,n);return i.getContext("2d").drawImage(t,0,0),Zl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(Xd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=$l(a,o);let u=l.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,a,o)}let c=l.getContext("2d").getImageData(0,0,a,o).data;return{w:a,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(t.data){let i=t.data,r=e*n,a=i.length/r,o=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<r;u++)for(let d=0;d<4;d++){let f=d<a?i[u*a+d]*l:d===3?255:a===1?i[u*a]*l:0;o[u*4+d]=Math.max(0,Math.min(255,Math.round(f)))}let c=new Uint8Array(r*4);for(let u=0;u<n;u++)c.set(o.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:c}}return console.warn("unreadable texture",s.name),null}async function Kl(s,t,e,n){let i=new Map,r=new Map,a=[],o=Object.keys(s);e.begin(o);let l=0,c=0;function u(g){if(!g)return-1;if(i.has(g))return i.get(g);let y=Zl(g);if(!y)return i.set(g,-1),-1;let S=g.image,T=(g.wrapS===_e?1:0)|(g.wrapT===_e?2:0)|(g.colorSpace===Wt?4:0)|(S.getContext?g.flipY?8:0:8);return e.texture(y.w,y.h,T,g.name||g.userData.surface||"",y.data),i.set(g,l),l++}function d(g){if(r.has(g))return r.get(g);let y=g,S=y.color??new Et(1,1,1),T=y.emissive?y.emissive.clone().multiplyScalar(y.emissiveIntensity??1):new Et(0,0,0),w=new Int32Array([u(y.map),u(y.emissiveMap),u(y.alphaMap)]),E=new Float32Array([S.r,S.g,S.b,T.r,T.g,T.b,y.roughness??1,y.metalness??0,y.opacity??1,y.alphaTest??0]),I=(y.transparent?1:0)|(y.side===Ie?2:0)|(y.side===Wr?4:0)|(y.vertexColors?8:0)|(g instanceof In?16:0)|(y.depthWrite===!1?32:0)|(y.blending===Qs?64:0);return e.material(E,w,I,JSON.stringify({type:g.type,name:g.name,...g.userData})),r.set(g,c),c++}let f=new Set;o.forEach((g,y)=>{let S=s[g];S.updateMatrixWorld(!0),S.traverseVisible(T=>{if(!(T instanceof Xt)||T instanceof vi)return;if(Array.isArray(T.material)){f.add("multi-material "+T.name);return}!(T.material instanceof se)&&!(T.material instanceof In)&&f.add(T.material.type+" "+(T.material.name||T.name));let w=T instanceof jn?T.count:1;for(let E=0;E<w;E++)a.push({era:y,mesh:T,instance:T instanceof jn?E:-1})})});for(let g of f)console.warn("material kept as plain colour:",g);let p=new Bt,h=new Bt,m=new It,_=new D,x=new Et,b=0;if(globalThis.process?.env?.GEOSTATS){let g=new Map;for(let{mesh:y}of a){let S=y.geometry,T=S.attributes.position;if(!T)continue;let w=y.material,E=w.name||(w.vertexColors?"vc ":"")+(w.map?.name||w.map?.image?.width||"")+" #"+(w.color?.getHexString?.()??"")+(w.userData?.organic?" org":"")+(w.alphaTest?" cut":"");S.computeBoundingSphere();let I=S.boundingSphere.center.clone().applyMatrix4(y.matrixWorld),C=Math.hypot(I.x-10,I.z+8),L=C<150?0:C<300?1:C<600?2:3,v=g.get(E);v||(v=[0,0,0,0],g.set(E,v)),v[L]+=T.count}for(let[y,S]of[...g].sort((T,w)=>w[1].reduce((E,I)=>E+I)-T[1].reduce((E,I)=>E+I)).slice(0,30))console.log("geo",y.padEnd(28),S.map(T=>(T/1e3).toFixed(0)+"k").join(" "))}for(let{era:g,mesh:y,instance:S}of a){let T=y.geometry,w=T.attributes.position;if(!w)continue;T.attributes.normal||T.computeVertexNormals();let E=T.attributes.normal,I=T.attributes.uv,C=T.attributes.color,L=T.attributes.emissiveGain;p.copy(y.matrixWorld);let v=null;if(S>=0){let K=y;K.getMatrixAt(S,h),p.multiply(h),K.instanceColor&&(K.getColorAt(S,x),v=x)}m.getNormalMatrix(p);let M=w.count,P=T.index,A=P?P.count:M,R=d(y.material),N=new Float32Array(M*3),O=new Float32Array(M*3);for(let K=0;K<M;K++)_.fromBufferAttribute(w,K).applyMatrix4(p).toArray(N,K*3),_.fromBufferAttribute(E,K).applyNormalMatrix(m).toArray(O,K*3);let Y=null,nt=null,Q=null;if(I){Y=new Float32Array(M*2);for(let K=0;K<M;K++)Y[K*2]=I.getX(K),Y[K*2+1]=I.getY(K)}if(C||v){nt=new Float32Array(M*3);for(let K=0;K<M;K++)nt[K*3]=C?C.getX(K):1,nt[K*3+1]=C?C.getY(K):1,nt[K*3+2]=C?C.getZ(K):1,v&&(nt[K*3]*=v.r,nt[K*3+1]*=v.g,nt[K*3+2]*=v.b)}if(L){Q=new Float32Array(M);for(let K=0;K<M;K++)Q[K]=L.getX(K)}let wt=new Uint32Array(A);for(let K=0;K<A;K++)wt[K]=P?P.getX(K):K;if(p.determinant()<0)for(let K=0;K<A;K+=3){let ct=wt[K+1];wt[K+1]=wt[K+2],wt[K+2]=ct}await e.mesh({era:g,material:R,pos:N,nrm:O,uv:Y,col:nt,gain:Q,idx:wt}),n&&await n(++b,a.length)}for(let g of t.obstacles)e.obstacle(g);for(let g of t.walkways)e.walkway(g);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var zi={path:""};async function Jl(s){let t=await fetch(zi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new He(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Li:Wt,i.anisotropy=8,i.wrapS=i.wrapT=_e,i.needsUpdate=!0,i}var jl={bin:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:Jl};var Bo=null;function ic(){return Bo.wasmMemory?.buffer??Bo.HEAPU8.buffer}var ts=null,es=null;function Vi(){let s=ic();return(!ts||ts.buffer!==s)&&(ts=new Uint8Array(s)),ts}function Ql(){let s=ic();return(!es||es.buffer!==s)&&(es=new Float32Array(s)),es}var Fe=s=>document.getElementById(s),zo=document.getElementById("stage");function tc(){let s=document,t=zo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var An=new URLSearchParams(location.search),ns=["overcast","clear"],Fn=ns.includes(An.get("sky")??"")?An.get("sky"):"clear",Hi=Fn==="clear"?"clear":"day",ec=[Hi],qd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},rc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Yd=Hi,sc=Fe("status"),$d=Fe("bar");function Un(s,t){$d.style.width=Math.round(s)+"%",t&&(sc.textContent=t)}var ki=()=>new Promise(s=>setTimeout(s,0));async function Oo(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var ko=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Vi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=rc[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let a=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,a]),this.M._free(a)}material(t,e,n,i){let r=this.put(t),a=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,a,n,i]),this.M._free(r),this.M._free(a)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Zd(){Un(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createShinkoiwa(),...ec.map(p=>Oo(rc[p][0]))]);Bo=s,s._tp_threads(SHINKOIWA_THREADS),Un(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await ki();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u9AD8\u67B6\u3068\u99C5",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:a,walkways:o,obstacles:l}=await Xl(jl,async p=>{let h=e.indexOf(p);Un(5+(h+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[p]??p)),await ki()}),c={[Hi]:i};for(let p of r)c["car:"+p.name]=p.group;is={models:r,timetable:a},Un(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await ki();let u={};ec.forEach((p,h)=>u[p]=t[h]);let d=new ko(s,u),f=performance.now();await Kl(c,{obstacles:l,walkways:o,layout:ql()},d,async(p,h)=>{performance.now()-f>60&&(Un(42+40*p/h),f=performance.now(),await ki())});try{let[p,h,m]=await Promise.all([fetch(`data/clouds_${Fn}.json`).then(E=>E.json()),fetch(`data/clouds_${Fn}.webp`).then(E=>E.blob()).then(E=>createImageBitmap(E)),Oo(`data/clouds_${Fn}_clear.bin`)]),_=p.w,x=p.h,b=document.createElement("canvas");b.width=_,b.height=2*x;let g=b.getContext("2d",{willReadFrequently:!0});g.drawImage(h,0,0);let y=g.getImageData(0,0,_,2*x).data,S=new Uint8Array(_*x*4);for(let E=0;E<_*x;E++){let I=E*4;S[I]=y[I],S[I+1]=y[I+1],S[I+2]=y[I+2],S[I+3]=y[(_*x+E)*4]}let T=s._malloc(S.length),w=s._malloc(m.length);Vi().set(S,T),Vi().set(m,w),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Hi,T,_,x,p.e0,p.e1,p.scale,w,m.length]),s._free(T),s._free(w)}catch(p){console.warn("no clouds",p)}try{let p=await Oo(`data/gi_${Fn}.bin`),h=s._malloc(p.length);Vi().set(p,h),s._tp_gi(h,p.length),s._free(h)}catch(p){console.warn("no gi.bin",p)}Un(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await ki(),s.ccall("tp_finish",null,["string"],[Yd]),Un(100,""),Kd(s)}var is=null,Gi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function nc(){let s=new URLSearchParams(location.search),t=ns[(ns.indexOf(Fn)+1)%ns.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function Kd(s){let t=Fe("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(R=>{r=!!R},()=>{});let a=Fe("engine"),o=0;document.body.classList.add("ready");let l=Fe("info"),c=[.25,.33,.4,.5,.6,.75,1],u=Number(An.get("scale")??0)||.5,d=0,f=!An.get("scale"),p=(()=>{try{return localStorage.getItem("shinkoiwa_quality")}catch{return null}})(),h=An.has("quality")?An.get("quality")!=="0":p!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),_=-1e9,x=.5,b=new Set;function g(R){h=R,u=R?m():x,d=performance.now();try{localStorage.setItem("shinkoiwa_quality",R?"1":"0")}catch{}Fe("quality").textContent=R?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}g(h),Fe("quality").addEventListener("click",R=>{R.stopPropagation(),g(!h)}),Fe("season").textContent=Fn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Fe("season").addEventListener("click",R=>{R.stopPropagation(),nc()});let y=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",R=>{y.has(R.code)&&!R.metaKey&&!R.ctrlKey&&!R.altKey&&b.add(R.code)}),window.addEventListener("keyup",R=>b.delete(R.code)),window.addEventListener("blur",()=>b.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(_=performance.now())}),window.addEventListener("pointermove",R=>{R.pointerType!=="mouse"&&(_=performance.now())});let S=An.get("perf")==="1";l.hidden=!S;let T=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",T),Fe("help").addEventListener("click",T),window.addEventListener("mousemove",R=>{document.pointerLockElement===t&&s._tp_look(R.movementX,R.movementY)}),window.addEventListener("keydown",R=>{if(!(R.metaKey||R.ctrlKey||R.altKey)){if(R.code in Gi){R.preventDefault(),s._tp_key(Gi[R.code],1);return}R.repeat||(R.code==="KeyT"?L=0:R.code==="KeyR"?s._tp_restart():R.code==="KeyH"?document.body.classList.toggle("help"):R.code==="KeyF"?tc():R.code==="KeyP"?(S=!S,l.hidden=!S):R.code==="KeyG"?g(!h):R.code==="KeyY"?nc():R.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",R=>{R.code in Gi&&s._tp_key(Gi[R.code],0)}),window.addEventListener("blur",()=>{for(let R of Object.values(Gi))s._tp_key(R,0)}),Fe("full").addEventListener("click",R=>{R.stopPropagation(),tc()});let w=new Map;t.addEventListener("pointerdown",R=>{R.pointerType!=="mouse"&&(w.set(R.pointerId,{x:R.clientX,y:R.clientY}),document.body.classList.remove("help"),w.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",R=>{let N=w.get(R.pointerId);N&&(s._tp_look((R.clientX-N.x)*1.6,(R.clientY-N.y)*1.6),N.x=R.clientX,N.y=R.clientY)});let E=R=>{w.delete(R.pointerId),w.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",E),t.addEventListener("pointercancel",E);let I=performance.now(),C=40,L=Number(An.get("tt")??-30),v=0,M=0,P=null;function A(R){let N=Math.min(.072,(R-I)/1e3);I=R,b.size&&(_=R),h&&(u=R-_<400?x:m());let O=Math.max(1,Math.round(zo.clientWidth*u)),Y=Math.max(1,Math.round(zo.clientHeight*u));(t.width!==O||t.height!==Y)&&(t.width=O,t.height=Y);let nt=performance.now();if(L+=N,is){let H=Yl(is.models,Wl(is.timetable,L));H.byteLength>M&&(v&&s._free(v),M=H.byteLength+1024,v=s._malloc(M)),Ql().set(H,v>>2),s._tp_cars(v,H.length/13)}let Q=s._tp_frame(N,O,Y);(!P||P.width!==O||P.height!==Y)&&(P=new ImageData(O,Y)),P.data.set(Vi().subarray(Q,Q+O*Y*4)),e.putImageData(P,0,0);let wt=performance.now()-nt;if(C=C*.9+wt*.1,f&&!h&&R-d>1500){let H=c.indexOf(u);C>42&&H>0?(u=c[H-1],d=R):C<20&&H<c.length-1&&(u=c[H+1],d=R),x=u}let K=s._tp_info()>>2,ct=Ql();S&&(l.textContent=`${O}x${Y}  ${C.toFixed(1)} ms  ${SHINKOIWA_THREADS} threads  ${ct[K+1]} clusters  ${ct[K+2]} tris  ${(ct[K+3]/1e3).toFixed(0)}k px  x ${ct[K+4].toFixed(2)} y ${ct[K+10].toFixed(2)} z ${ct[K+5].toFixed(2)}  scene ${ct[K+9].toFixed(2)}M tris`),R-o>500&&(o=R,a.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${SHINKOIWA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${h?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${O}\xD7${Y} ${C.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Fe("year").textContent=qd[Hi]??"",requestAnimationFrame(A)}requestAnimationFrame(A)}Zd().catch(s=>{console.error(s),sc.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
