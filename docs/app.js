(()=>{var rc=Object.defineProperty;var sc=(s,t,e)=>t in s?rc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var $e=(s,t,e)=>sc(s,typeof t!="symbol"?t+"":t,e);var _a=1;var ya=3,Ri=0,Gr=1,Ne=2;var ba=1,Ks=2;var va=100;var Ma=204,Sa=205;var As=0,Es=1,Rs=2,pr=3,Cs=4,Ps=5,Is=6,Ls=7,Js=0,Ta=1,wa=2;var js=1,Qs=2,to=3,eo=4,no=5,io=6,ro=7,Ds="attached",Aa="detached",so=300;var Ea=302;var xe=1e3,ui=1001,Ns=1002,Us=1003;var Vr=1006;var Ra=1008;var Ca=1009;var oo=1015;var Pa=1023;var Ia=1028;var mi=2300,mr=2301,ur=2302,Fs=2303,Os=2400,Bs=2401,zs=2402;var La=0;var Ci="",zt="srgb",ks="srgb-linear",Gs="linear",hr="srgb";var fr=7680;var Da=519;var Na=35044;var hi=2e3,Vs=2001;function oc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ac(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Vo={},gr=null;function Ua(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Jt(...s){s=Ua(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=Ua(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function dr(...s){let t=s.join(" ");t in Vo||(Vo[t]=!0,Jt(...s))}var lc={[As]:As,[Rs]:Is,[Cs]:Cs,[pr]:Ps,[Es]:Es,[Is]:Rs,[Ls]:Ls,[Ps]:pr},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qd=Math.PI/180,cc=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[s&255]+fe[s>>8&255]+fe[s>>16&255]+fe[s>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function It(s,t,e){return Math.max(t,Math.min(e,s))}function uc(s,t){return(s%t+t)%t}function es(s,t,e){return(1-e)*s+e*t}function ao(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hc(s,t){if(t.constructor===Float32Array)return s;let e=ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function fc(s,t){if(t.constructor===Float32Array)return s;let e=ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ho=class ho{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ho.prototype.isVector2=!0;var mt=ho,_e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[a+0],p=r[a+1],h=r[a+2],m=r[a+3];if(d!==m||l!==f||c!==p||u!==h){let x=l*f+c*p+u*h+d*m;x<0&&(f=-f,p=-p,h=-h,m=-m,x=-x);let _=1-o;if(x<.9995){let g=Math.acos(x),b=Math.sin(g);_=Math.sin(_*g)/b,o=Math.sin(o*g)/b,l=l*_+f*o,c=c*_+p*o,u=u*_+h*o,d=d*_+m*o}else{l=l*_+f*o,c=c*_+p*o,u=u*_+h*o,d=d*_+m*o;let g=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=g,c*=g,u*=g,d*=g}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],f=r[a+1],p=r[a+2],h=r[a+3];return t[e]=o*h+u*d+l*p-c*f,t[e+1]=l*h+u*f+c*d-o*p,t[e+2]=c*h+u*p+o*f-l*d,t[e+3]=u*h-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),h=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"YXZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"ZXY":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"ZYX":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"YZX":this._x=f*u*d+c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d-f*p*h;break;case"XZY":this._x=f*u*d-c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d+f*p*h;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fo=class fo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ho.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ho.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ns.copy(this).projectOnVector(t),this.sub(ns)}reflect(t){return this.sub(ns.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fo.prototype.isVector3=!0;var D=fo,ns=new D,Ho=new _e,po=class po{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],h=n[8],m=i[0],x=i[3],_=i[6],g=i[1],b=i[4],y=i[7],v=i[2],T=i[5],S=i[8];return r[0]=a*m+o*g+l*v,r[3]=a*x+o*b+l*T,r[6]=a*_+o*y+l*S,r[1]=c*m+u*g+d*v,r[4]=c*x+u*b+d*T,r[7]=c*_+u*y+d*S,r[2]=f*m+p*g+h*v,r[5]=f*x+p*b+h*T,r[8]=f*_+p*y+h*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,h=e*d+n*f+i*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=d*m,t[1]=(i*c-u*n)*m,t[2]=(o*n-i*a)*m,t[3]=f*m,t[4]=(u*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=p*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(is.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(is.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(is.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};po.prototype.isMatrix3=!0;var Et=po,is=new Et,Wo=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xo=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dc(){let s={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hr&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hr&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?Gs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ks]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}var De=dc();function tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Un,xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Un===void 0&&(Un=Hs("canvas")),Un.width=t.width,Un.height=t.height;let i=Un.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Un}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=tn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pc=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(rs(i[a].image)):r.push(rs(i[a]))}else r=rs(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var mc=0,ss=new D,We=class s extends gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ui,i=ui,r=Vr,a=Ra,o=Pa,l=Ca,c=s.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=jn(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==so)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xe:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xe:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=so;We.DEFAULT_ANISOTROPY=1;var mo=class mo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],h=l[9],m=l[2],x=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-m)<.01&&Math.abs(h-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+m)<.1&&Math.abs(h+x)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(p+1)/2,v=(_+1)/2,T=(u+f)/4,S=(d+m)/4,P=(h+x)/4;return b>y&&b>v?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=S/n):y>v?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=P/i):v<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=S/r,i=P/r),this.set(n,i,r,e),this}let g=Math.sqrt((x-h)*(x-h)+(d-m)*(d-m)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(x-h)/g,this.y=(d-m)/g,this.z=(f-u)/g,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this.w=It(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this.w=It(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mo.prototype.isVector4=!0;var Ge=mo;var kr=class kr{constructor(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,x)}set(t,e,n,i,r,a,o,l,c,u,d,f,p,h,m,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=p,_[7]=h,_[11]=m,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fn.setFromMatrixColumn(t,0).length(),r=1/Fn.setFromMatrixColumn(t,1).length(),a=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+h*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=h+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f+m*o,e[4]=h*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-h,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,h=c*u,m=c*d;e[0]=f-m*o,e[4]=-a*d,e[8]=h+p*o,e[1]=p+h*o,e[5]=a*u,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*d,h=o*u,m=o*d;e[0]=l*u,e[4]=h*c-p,e[8]=f*c+m,e[1]=l*d,e[5]=m*c+f,e[9]=p*c-h,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=m-f*d,e[8]=h*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+h,e[10]=f-m*d}else if(t.order==="XZY"){let f=a*l,p=a*c,h=o*l,m=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+m,e[5]=a*u,e[9]=p*d-h,e[2]=h*d-p,e[6]=o*u,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gc,t,xc)}lookAt(t,e,n){let i=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),hn.crossVectors(n,Ae),hn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),hn.crossVectors(n,Ae)),hn.normalize(),Hi.crossVectors(Ae,hn),i[0]=hn.x,i[4]=Hi.x,i[8]=Ae.x,i[1]=hn.y,i[5]=Hi.y,i[9]=Ae.y,i[2]=hn.z,i[6]=Hi.z,i[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],h=n[2],m=n[6],x=n[10],_=n[14],g=n[3],b=n[7],y=n[11],v=n[15],T=i[0],S=i[4],P=i[8],I=i[12],L=i[1],R=i[5],M=i[9],A=i[13],E=i[2],w=i[6],C=i[10],O=i[14],K=i[3],q=i[7],J=i[11],Q=i[15];return r[0]=a*T+o*L+l*E+c*K,r[4]=a*S+o*R+l*w+c*q,r[8]=a*P+o*M+l*C+c*J,r[12]=a*I+o*A+l*O+c*Q,r[1]=u*T+d*L+f*E+p*K,r[5]=u*S+d*R+f*w+p*q,r[9]=u*P+d*M+f*C+p*J,r[13]=u*I+d*A+f*O+p*Q,r[2]=h*T+m*L+x*E+_*K,r[6]=h*S+m*R+x*w+_*q,r[10]=h*P+m*M+x*C+_*J,r[14]=h*I+m*A+x*O+_*Q,r[3]=g*T+b*L+y*E+v*K,r[7]=g*S+b*R+y*w+v*q,r[11]=g*P+b*M+y*C+v*J,r[15]=g*I+b*A+y*O+v*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],h=t[3],m=t[7],x=t[11],_=t[15],g=l*p-c*f,b=o*p-c*d,y=o*f-l*d,v=a*p-c*u,T=a*f-l*u,S=a*d-o*u;return e*(m*g-x*b+_*y)-n*(h*g-x*v+_*T)+i*(h*b-m*v+_*S)-r*(h*y-m*T+x*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],h=t[12],m=t[13],x=t[14],_=t[15],g=e*o-n*a,b=e*l-i*a,y=e*c-r*a,v=n*l-i*o,T=n*c-r*o,S=i*c-r*l,P=u*m-d*h,I=u*x-f*h,L=u*_-p*h,R=d*x-f*m,M=d*_-p*m,A=f*_-p*x,E=g*A-b*M+y*R+v*L-T*I+S*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=(o*A-l*M+c*R)*w,t[1]=(i*M-n*A-r*R)*w,t[2]=(m*S-x*T+_*v)*w,t[3]=(f*T-d*S-p*v)*w,t[4]=(l*L-a*A-c*I)*w,t[5]=(e*A-i*L+r*I)*w,t[6]=(x*y-h*S-_*b)*w,t[7]=(u*S-f*y+p*b)*w,t[8]=(a*M-o*L+c*P)*w,t[9]=(n*L-e*M-r*P)*w,t[10]=(h*T-m*y+_*g)*w,t[11]=(d*y-u*T-p*g)*w,t[12]=(o*I-a*R-l*P)*w,t[13]=(e*R-n*I+i*P)*w,t[14]=(m*b-h*v-x*g)*w,t[15]=(u*v-d*b+f*g)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,h=r*d,m=a*u,x=a*d,_=o*d,g=l*c,b=l*u,y=l*d,v=n.x,T=n.y,S=n.z;return i[0]=(1-(m+_))*v,i[1]=(p+y)*v,i[2]=(h-b)*v,i[3]=0,i[4]=(p-y)*T,i[5]=(1-(f+_))*T,i[6]=(x+g)*T,i[7]=0,i[8]=(h+b)*S,i[9]=(x-g)*S,i[10]=(1-(f+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fn.set(i[0],i[1],i[2]).length(),o=Fn.set(i[4],i[5],i[6]).length(),l=Fn.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Be.copy(this);let c=1/a,u=1/o,d=1/l;return Be.elements[0]*=c,Be.elements[1]*=c,Be.elements[2]*=c,Be.elements[4]*=u,Be.elements[5]*=u,Be.elements[6]*=u,Be.elements[8]*=d,Be.elements[9]*=d,Be.elements[10]*=d,e.setFromRotationMatrix(Be),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=hi,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),h,m;if(l)h=r/(a-r),m=a*r/(a-r);else if(o===hi)h=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Vs)h=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=hi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),h,m;if(l)h=1/(a-r),m=a/(a-r);else if(o===hi)h=-2/(a-r),m=-(a+r)/(a-r);else if(o===Vs)h=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kr.prototype.isMatrix4=!0;var Ut=kr,Fn=new D,Be=new Ut,gc=new D(0,0,0),xc=new D(1,1,1),hn=new D,Hi=new D,Ae=new D,qo=new Ut,Yo=new _e,en=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yo.setFromEuler(this),this.setFromQuaternion(Yo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_c=0,$o=new D,On=new _e,Ze=new Ut,Wi=new D,ii=new D,yc=new D,bc=new _e,Zo=new D(1,0,0),Ko=new D(0,1,0),Jo=new D(0,0,1),jo={type:"added"},vc={type:"removed"},Bn={type:"childadded",child:null},os={type:"childremoved",child:null},nn=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new en,n=new _e,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Et}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(Zo,t)}rotateY(t){return this.rotateOnAxis(Ko,t)}rotateZ(t){return this.rotateOnAxis(Jo,t)}translateOnAxis(t,e){return $o.copy(t).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zo,t)}translateY(t){return this.translateOnAxis(Ko,t)}translateZ(t){return this.translateOnAxis(Jo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ze.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wi.copy(t):Wi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ze.lookAt(ii,Wi,this.up):Ze.lookAt(Wi,ii,this.up),this.quaternion.setFromRotationMatrix(Ze),i&&(Ze.extractRotation(i.matrixWorld),On.setFromRotationMatrix(Ze),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jo),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vc),os.child=t,this.dispatchEvent(os),os.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ze.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ze.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ze),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jo),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,t,yc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,bc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),h=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new D(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Fa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function as(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=uc(t,1),e=It(e,0,1),n=It(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=as(a,r,t+1/3),this.g=as(a,r,t),this.b=as(a,r,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zt){let n=Fa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zt){return De.workingToColorSpace(de.copy(this),t),Math.round(It(de.r*255,0,255))*65536+Math.round(It(de.g*255,0,255))*256+Math.round(It(de.b*255,0,255))}getHexString(t=zt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(de.copy(this),e);let n=de.r,i=de.g,r=de.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(de.copy(this),e),t.r=de.r,t.g=de.g,t.b=de.b,t}getStyle(t=zt){De.workingToColorSpace(de.copy(this),t);let e=de.r,n=de.g,i=de.b;return t!==zt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Xi);let n=es(fn.h,Xi.h,e),i=es(fn.s,Xi.s,e),r=es(fn.l,Xi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},de=new St;St.NAMES=Fa;var ze=new D,Ke=new D,ls=new D,Je=new D,zn=new D,kn=new D,Qo=new D,cs=new D,us=new D,hs=new D,fs=new Ge,ds=new Ge,ps=new Ge,mn=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ze.subVectors(t,e),i.cross(ze);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ze.subVectors(i,e),Ke.subVectors(n,e),ls.subVectors(t,e);let a=ze.dot(ze),o=ze.dot(Ke),l=ze.dot(ls),c=Ke.dot(Ke),u=Ke.dot(ls),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return r.set(1-p-h,h,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Je)===null?!1:Je.x>=0&&Je.y>=0&&Je.x+Je.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Je)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Je.x),l.addScaledVector(a,Je.y),l.addScaledVector(o,Je.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return fs.setScalar(0),ds.setScalar(0),ps.setScalar(0),fs.fromBufferAttribute(t,e),ds.fromBufferAttribute(t,n),ps.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(fs,r.x),a.addScaledVector(ds,r.y),a.addScaledVector(ps,r.z),a}static isFrontFacing(t,e,n,i){return ze.subVectors(n,e),Ke.subVectors(t,e),ze.cross(Ke).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ze.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),ze.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;zn.subVectors(i,n),kn.subVectors(r,n),cs.subVectors(t,n);let l=zn.dot(cs),c=kn.dot(cs);if(l<=0&&c<=0)return e.copy(n);us.subVectors(t,i);let u=zn.dot(us),d=kn.dot(us);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(zn,a);hs.subVectors(t,r);let p=zn.dot(hs),h=kn.dot(hs);if(h>=0&&p<=h)return e.copy(r);let m=p*c-l*h;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(kn,o);let x=u*h-p*d;if(x<=0&&d-u>=0&&p-h>=0)return Qo.subVectors(r,i),o=(d-u)/(d-u+(p-h)),e.copy(i).addScaledVector(Qo,o);let _=1/(x+m+f);return a=m*_,o=f*_,e.copy(n).addScaledVector(zn,a).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ve=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ke):ke.fromBufferAttribute(r,a),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qi.copy(n.boundingBox)),qi.applyMatrix4(t.matrixWorld),this.union(qi)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ri),Yi.subVectors(this.max,ri),Gn.subVectors(t.a,ri),Vn.subVectors(t.b,ri),Hn.subVectors(t.c,ri),dn.subVectors(Vn,Gn),pn.subVectors(Hn,Vn),Tn.subVectors(Gn,Hn);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Tn.z,Tn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Tn.z,0,-Tn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Tn.y,Tn.x,0];return!ms(e,Gn,Vn,Hn,Yi)||(e=[1,0,0,0,1,0,0,0,1],!ms(e,Gn,Vn,Hn,Yi))?!1:($i.crossVectors(dn,pn),e=[$i.x,$i.y,$i.z],ms(e,Gn,Vn,Hn,Yi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},je=[new D,new D,new D,new D,new D,new D,new D,new D],ke=new D,qi=new Ve,Gn=new D,Vn=new D,Hn=new D,dn=new D,pn=new D,Tn=new D,ri=new D,Yi=new D,$i=new D,wn=new D;function ms(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wn.fromArray(s,r);let o=i.x*Math.abs(wn.x)+i.y*Math.abs(wn.y)+i.z*Math.abs(wn.z),l=t.dot(wn),c=e.dot(wn),u=n.dot(wn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ee=new D,Zi=new mt,Mc=0,pe=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Na,this.updateRanges=[],this.gpuType=oo,this.version=0,this._normalizationScale=t!==void 0?ao(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zi.fromBufferAttribute(this,e),Zi.applyMatrix3(t),this.setXY(e,Zi.x,Zi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ee.fromBufferAttribute(this,e),ee.applyMatrix3(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ee.fromBufferAttribute(this,e),ee.applyMatrix4(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ee.fromBufferAttribute(this,e),ee.applyNormalMatrix(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ee.fromBufferAttribute(this,e),ee.transformDirection(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fc(t,this.array)}};var br=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var gt=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sc=new Ve,si=new D,gs=new D,rn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;si.subVectors(t,this.center);let e=si.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(si,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(si.copy(t.center).add(gs)),this.expandByPoint(si.copy(t.center).sub(gs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tc=0,Le=new Ut,xs=new nn,Wn=new D,Ee=new Ve,oi=new Ve,oe=new D,Ft=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oc(t)?vr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return xs.lookAt(t),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ee.setFromBufferAttribute(r),this.morphTargetsRelative?(oe.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(oe),oe.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(oe)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(oe.addVectors(Ee.min,oi.min),Ee.expandByPoint(oe),oe.addVectors(Ee.max,oi.max),Ee.expandByPoint(oe)):(Ee.expandByPoint(oi.min),Ee.expandByPoint(oi.max))}Ee.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)oe.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(t,c),oe.add(Wn)),i=Math.max(i,n.distanceToSquared(oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let u=new D,d=new D,f=new D,p=new mt,h=new mt,m=new mt,x=new D,_=new D;function g(I,L,R){c[I]=c[L]=c[R]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,I),h.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),d.sub(u),f.sub(u),h.sub(p),m.sub(p);let M=1/(h.x*m.y-m.x*h.y);isFinite(M)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(M),_.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(M),o[I].add(x),o[L].add(x),o[R].add(x),l[I].add(_),l[L].add(_),l[R].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,L=b.length;I<L;++I){let R=b[I],M=R.start,A=R.count;for(let E=M,w=M+A;E<w;E+=3)g(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new D,v=new D,T=new D,S=new D;function P(I){T.fromBufferAttribute(i,I),S.copy(T);let L=o[I];y.copy(L),y.sub(T.multiplyScalar(T.dot(L))).normalize(),v.crossVectors(S,L);let M=v.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,M)}for(let I=0,L=n.count;I<L;++I)c[I]&&P(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let h=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,h),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oe.fromBufferAttribute(t,e),oe.normalize(),t.setXYZ(e,oe.x,oe.y,oe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let m=0,x=l.length;m<x;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let _=0;_<u;_++)f[h++]=c[p++]}return new pe(f,u,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _s=new D,wc=new D,Ac=new Et,Mr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_s.subVectors(n,e).cross(wc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(_s),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ac.getNormalMatrix(t),i=this.coplanarPoint(_s).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ec=0,gi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=ba,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qe=new D,ys=new D,Ki=new D,Ji=new D,xi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qe.copy(this.origin).addScaledVector(this.direction,e),Qe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ys.copy(t).add(e).multiplyScalar(.5),Ki.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(ys);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ki),o=Ji.dot(this.direction),l=-Ji.dot(Ki),c=Ji.lengthSq(),u=Math.abs(1-a*a),d,f,p,h;if(u>0)if(d=a*l-o,f=a*o-l,h=r*u,d>=0)if(f>=-h)if(f<=h){let m=1/u;d*=m,f*=m,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-h?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=h?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ys).addScaledVector(Ki,f),p}intersectSphere(t,e){if(t.radius<0)return null;Qe.subVectors(t.center,this.origin);let n=Qe.dot(this.direction),i=Qe.dot(Qe)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qe)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,h=e.x-a.x,m=e.y-a.y,x=e.z-a.z,_=n.x-a.x,g=n.y-a.y,b=n.z-a.z,y=Math.abs(l),v=Math.abs(c),T=Math.abs(u),S,P,I,L,R,M,A,E,w,C,O,K;if(y>=v&&y>=T?(I=l,M=d,w=h,K=_,l>=0?(S=c,P=u,L=f,R=p,A=m,E=x,C=g,O=b):(S=u,P=c,L=p,R=f,A=x,E=m,C=b,O=g)):v>=T?(I=c,M=f,w=m,K=g,c>=0?(S=u,P=l,L=p,R=d,A=x,E=h,C=b,O=_):(S=l,P=u,L=d,R=p,A=h,E=x,C=_,O=b)):(I=u,M=p,w=x,K=b,u>=0?(S=l,P=c,L=d,R=f,A=h,E=m,C=_,O=g):(S=c,P=l,L=f,R=d,A=m,E=h,C=g,O=_)),I===0)return null;let q=S/I,J=P/I,Q=1/I,bt=L-q*M,F=R-J*M,H=A-q*w,Gt=E-J*w,be=C-q*K,Kt=O-J*K,te=be*Gt-Kt*H,jt=bt*Kt-F*be,le=H*F-Gt*bt;if(i){if(te<0||jt<0||le<0)return null}else if((te<0||jt<0||le<0)&&(te>0||jt>0||le>0))return null;let Oe=te+jt+le;if(Oe===0)return null;let he=Q*(te*M+jt*w+le*K);return(Oe>0?he<0:he>0)?null:this.at(he/Oe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Js,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ta=new Ut,An=new xi,ji=new rn,ea=new D,Qi=new D,tr=new D,er=new D,bs=new D,nr=new D,na=new D,ir=new D,kt=class extends nn{constructor(t=new Ft,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(bs.fromBufferAttribute(d,t),a?nr.addScaledVector(bs,u):nr.addScaledVector(bs.sub(e),u))}e.add(nr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(r),An.copy(t.ray).recast(t.near),!(ji.containsPoint(An.origin)===!1&&(An.intersectSphere(ji,ea)===null||An.origin.distanceToSquared(ea)>(t.far-t.near)**2))&&(ta.copy(r).invert(),An.copy(t.ray).applyMatrix4(ta),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,An)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let x=f[h],_=a[x.materialIndex],g=Math.max(x.start,p.start),b=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let y=g,v=b;y<v;y+=3){let T=o.getX(y),S=o.getX(y+1),P=o.getX(y+2);i=rr(this,_,t,n,c,u,d,T,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let x=h,_=m;x<_;x+=3){let g=o.getX(x),b=o.getX(x+1),y=o.getX(x+2);i=rr(this,a,t,n,c,u,d,g,b,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,m=f.length;h<m;h++){let x=f[h],_=a[x.materialIndex],g=Math.max(x.start,p.start),b=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=g,v=b;y<v;y+=3){let T=y,S=y+1,P=y+2;i=rr(this,_,t,n,c,u,d,T,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let h=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let x=h,_=m;x<_;x+=3){let g=x,b=x+1,y=x+2;i=rr(this,a,t,n,c,u,d,g,b,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Rc(s,t,e,n,i,r,a,o){let l;if(t.side===Gr?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ri,o),l===null)return null;ir.copy(o),ir.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ir);return c<e.near||c>e.far?null:{distance:c,point:ir.clone(),object:s}}function rr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Qi),s.getVertexPosition(l,tr),s.getVertexPosition(c,er);let u=Rc(s,t,e,n,Qi,tr,er,na);if(u){let d=new D;mn.getBarycoord(na,Qi,tr,er,d),i&&(u.uv=mn.getInterpolatedAttribute(i,o,l,c,d,new mt)),r&&(u.uv1=mn.getInterpolatedAttribute(r,o,l,c,d,new mt)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};mn.getNormal(Qi,tr,er,f.normal),u.face=f,u.barycoord=d}return u}var ai=new Ge,ia=new Ge,ra=new Ge,Cc=new Ge,sa=new Ut,sr=new D,vs=new rn,oa=new Ut,Ms=new xi,_i=class extends kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ds,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sr),this.boundingBox.expandByPoint(sr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sr),this.boundingSphere.expandByPoint(sr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(i),t.ray.intersectsSphere(vs)!==!1&&(oa.copy(i).invert(),Ms.copy(t.ray).applyMatrix4(oa),!(this.boundingBox!==null&&Ms.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ds?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Aa?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ia.fromBufferAttribute(i.attributes.skinIndex,t),ra.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(ai.copy(e),e.set(0,0,0,0)):(ai.set(e.x,e.y,e.z,1),e.set(0,0,0)),ai.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ra.getComponent(r);if(a!==0){let o=ia.getComponent(r);sa.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Cc.copy(ai).applyMatrix4(sa),a)}}return e.isVector4&&(e.w=ai.w),e.applyMatrix4(this.bindMatrixInverse)}};var Sr=class extends We{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Us,u=Us,d,f){super(null,a,o,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xn=new Ut,aa=new Ut,or=[],la=new Ve,Pc=new Ut,li=new kt,ci=new rn,Zn=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),la.copy(t.boundingBox).applyMatrix4(Xn),this.boundingBox.union(la)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),ci.copy(t.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(ci)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ci.copy(this.boundingSphere),ci.applyMatrix4(n),t.ray.intersectsSphere(ci)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xn),aa.multiplyMatrices(n,Xn),li.matrixWorld=aa,li.raycast(t,or);for(let a=0,o=or.length;a<o;a++){let l=or[a];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(i*this.count),i,this.count,Ia,oo));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Re=class extends We{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ie=class s extends Ft{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;h("z","y","x",-1,-1,n,e,t,a,r,0),h("z","y","x",1,-1,n,e,-t,a,r,1),h("x","z","y",1,1,t,n,e,i,a,2),h("x","z","y",1,-1,t,n,-e,i,a,3),h("x","y","z",1,-1,t,e,n,i,r,4),h("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function h(m,x,_,g,b,y,v,T,S,P,I){let L=y/S,R=v/P,M=y/2,A=v/2,E=T/2,w=S+1,C=P+1,O=0,K=0,q=new D;for(let J=0;J<C;J++){let Q=J*R-A;for(let bt=0;bt<w;bt++){let F=bt*L-M;q[m]=F*g,q[x]=Q*b,q[_]=E,c.push(q.x,q.y,q.z),q[m]=0,q[x]=0,q[_]=T>0?1:-1,u.push(q.x,q.y,q.z),d.push(bt/S),d.push(1-J/P),O+=1}}for(let J=0;J<P;J++)for(let Q=0;Q<S;Q++){let bt=f+Q+w*J,F=f+Q+w*(J+1),H=f+(Q+1)+w*(J+1),Gt=f+(Q+1)+w*J;l.push(bt,F,Gt),l.push(F,H,Gt),K+=6}o.addGroup(p,K,I),p+=K,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var re=class s extends Ft{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],p=[],h=0,m=[],x=n/2,_=0;g(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function g(){let y=new D,v=new D,T=0,S=(e-t)/n;for(let P=0;P<=r;P++){let I=[],L=P/r,R=L*(e-t)+t;for(let M=0;M<=i;M++){let A=M/i,E=A*l+o,w=Math.sin(E),C=Math.cos(E);v.x=R*w,v.y=-L*n+x,v.z=R*C,d.push(v.x,v.y,v.z),y.set(w,S,C).normalize(),f.push(y.x,y.y,y.z),p.push(A,1-L),I.push(h++)}m.push(I)}for(let P=0;P<i;P++)for(let I=0;I<r;I++){let L=m[I][P],R=m[I+1][P],M=m[I+1][P+1],A=m[I][P+1];(t>0||I!==0)&&(u.push(L,R,A),T+=3),(e>0||I!==r-1)&&(u.push(R,M,A),T+=3)}c.addGroup(_,T,0),_+=T}function b(y){let v=h,T=new mt,S=new D,P=0,I=y===!0?t:e,L=y===!0?1:-1;for(let M=1;M<=i;M++)d.push(0,x*L,0),f.push(0,L,0),p.push(.5,.5),h++;let R=h;for(let M=0;M<=i;M++){let E=M/i*l+o,w=Math.cos(E),C=Math.sin(E);S.x=I*C,S.y=x*L,S.z=I*w,d.push(S.x,S.y,S.z),f.push(0,L,0),T.x=w*.5+.5,T.y=C*.5*L+.5,p.push(T.x,T.y),h++}for(let M=0;M<i;M++){let A=v+M,E=R+M;y===!0?u.push(E,E+1,A):u.push(E+1,E,A),P+=3}c.addGroup(_,P,y===!0?1:2),_+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ce=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(a-u)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new Ut;for(let p=0;p<=t;p++){let h=p/t;i[p]=this.getTangentAt(h,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(It(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(It(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(i[h],p*h)),a[h].crossVectors(i[h],r[h])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kn=class extends Ce{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tr=class extends Kn{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ca=new D,ua=new D,Ss=new lo,Ts=new lo,ws=new lo,wr=class extends Ce{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(ua.subVectors(i[0],i[1]).add(i[0]),c=ua);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(ca.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);m<1e-4&&(m=1),h<1e-4&&(h=m),x<1e-4&&(x=m),Ss.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,h,m,x),Ts.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,h,m,x),ws.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,h,m,x)}else this.curveType==="catmullrom"&&(Ss.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ts.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),ws.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Ss.calc(l),Ts.calc(l),ws.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ha(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Ic(s,t){let e=1-s;return e*e*t}function Lc(s,t){return 2*(1-s)*s*t}function Dc(s,t){return s*s*t}function di(s,t,e,n){return Ic(s,t)+Lc(s,e)+Dc(s,n)}function Nc(s,t){let e=1-s;return e*e*e*t}function Uc(s,t){let e=1-s;return 3*e*e*s*t}function Fc(s,t){return 3*(1-s)*s*s*t}function Oc(s,t){return s*s*s*t}function pi(s,t,e,n,i){return Nc(s,t)+Uc(s,e)+Fc(s,n)+Oc(s,i)}var yi=class extends Ce{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pi(t,i.x,r.x,a.x,o.x),pi(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends Ce{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pi(t,i.x,r.x,a.x,o.x),pi(t,i.y,r.y,a.y,o.y),pi(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bi=class extends Ce{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Ce{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vi=class extends Ce{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(di(t,i.x,r.x,a.x),di(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Ce{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(di(t,i.x,r.x,a.x),di(t,i.y,r.y,a.y),di(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mi=class extends Ce{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ha(o,l.x,c.x,u.x,d.x),ha(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},Ws=Object.freeze({__proto__:null,ArcCurve:Tr,CatmullRomCurve3:wr,CubicBezierCurve:yi,CubicBezierCurve3:Ar,EllipseCurve:Kn,LineCurve:bi,LineCurve3:Er,QuadraticBezierCurve:vi,QuadraticBezierCurve3:Rr,SplineCurve:Mi}),Cr=class extends Ce{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ws[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ws[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Si=class extends Cr{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bi(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new vi(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new yi(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Kn(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sn=class extends Si{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Si().fromJSON(i))}return this}};function Bc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Oa(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hc(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let f=e;f<i;f+=e){let p=s[f],h=s[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>d&&(d=h)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ti(r,a,e,o,l,c,0),a}function Oa(s,t,e,n,i){let r;if(i===tu(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=fa(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=fa(a/n|0,s[a],s[a+1],r);return r&&Jn(r,r.next)&&(Ai(r),r=r.next),r}function Cn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Jn(e,e.next)||Yt(e.prev,e,e.next)===0)){if(Ai(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ti(s,t,e,n,i,r,a){if(!s)return;!a&&r&&$c(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?kc(s,n,i,r):zc(s)){t.push(l.i,s.i,c.i),Ai(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Gc(Cn(s),t),Ti(s,t,e,n,i,r,2)):a===2&&Vc(s,t,e,n,i,r):Ti(Cn(s),t,e,n,i,r,1);break}}}function zc(s){let t=s.prev,e=s,n=s.next;if(Yt(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),h=n.next;for(;h!==t;){if(h.x>=u&&h.x<=f&&h.y>=d&&h.y<=p&&fi(i,o,r,l,a,c,h.x,h.y)&&Yt(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function kc(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Yt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,d,f),m=Math.max(o,l,c),x=Math.max(u,d,f),_=Xs(p,h,t,e,n),g=Xs(m,x,t,e,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=_&&y&&y.z<=g;){if(b.x>=p&&b.x<=m&&b.y>=h&&b.y<=x&&b!==i&&b!==a&&fi(o,u,l,d,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=m&&y.y>=h&&y.y<=x&&y!==i&&y!==a&&fi(o,u,l,d,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=_;){if(b.x>=p&&b.x<=m&&b.y>=h&&b.y<=x&&b!==i&&b!==a&&fi(o,u,l,d,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=m&&y.y>=h&&y.y<=x&&y!==i&&y!==a&&fi(o,u,l,d,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Jn(n,i)&&za(n,e,e.next,i)&&wi(n,i)&&wi(i,n)&&(t.push(n.i,e.i,i.i),Ai(e),Ai(e.next),e=s=i),e=e.next}while(e!==s);return Cn(e)}function Vc(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jc(a,o)){let l=ka(a,o);a=Cn(a,a.next),l=Cn(l,l.next),Ti(a,t,e,n,i,r,0),Ti(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Hc(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Oa(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Kc(c))}i.sort(Wc);for(let r=0;r<i.length;r++)e=Xc(i[r],e);return e}function Wc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Xc(s,t){let e=qc(s,t);if(!e)return t;let n=ka(e,s);return Cn(n,n.next),Cn(e,e.next)}function qc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Jn(s,e))return e;do{if(Jn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ba(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);wi(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Yc(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Yc(s,t){return Yt(s.prev,s,t.prev)<0&&Yt(t.next,s,s.next)<0}function $c(s,t,e,n){let i=s;do i.z===0&&(i.z=Xs(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Zc(i)}function Zc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Xs(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Kc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ba(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function fi(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ba(s,t,e,n,i,r,a,o)}function Jc(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!jc(s,t)&&(wi(s,t)&&wi(t,s)&&Qc(s,t)&&(Yt(s.prev,s,t.prev)||Yt(s,t.prev,t))||Jn(s,t)&&Yt(s.prev,s,s.next)>0&&Yt(t.prev,t,t.next)>0)}function Yt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Jn(s,t){return s.x===t.x&&s.y===t.y}function za(s,t,e,n){let i=lr(Yt(s,t,e)),r=lr(Yt(s,t,n)),a=lr(Yt(e,n,s)),o=lr(Yt(e,n,t));return!!(i!==r&&a!==o||i===0&&ar(s,e,t)||r===0&&ar(s,n,t)||a===0&&ar(e,s,n)||o===0&&ar(e,t,n))}function ar(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lr(s){return s>0?1:s<0?-1:0}function jc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&za(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wi(s,t){return Yt(s.prev,s,s.next)<0?Yt(s,t,s.next)>=0&&Yt(s,s.prev,t)>=0:Yt(s,t,s.prev)<0||Yt(s,s.next,t)<0}function Qc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ka(s,t){let e=qs(s.i,s.x,s.y),n=qs(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fa(s,t,e,n){let i=qs(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ai(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qs(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ys=class{static triangulate(t,e,n=2){return Bc(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];da(t),pa(n,t);let a=t.length;e.forEach(da);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,pa(n,e[l]);let o=Ys.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function da(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pa(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var xn=class s extends Ft{constructor(t=new sn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:eu,b,y=!1,v,T,S,P;if(_){b=_.getSpacedPoints(u),y=!0,f=!1;let X=_.isCatmullRomCurve3?_.closed:!1;v=_.computeFrenetFrames(u,X),T=new D,S=new D,P=new D}f||(x=0,p=0,h=0,m=0);let I=o.extractPoints(c),L=I.shape,R=I.holes;if(!En.isClockWise(L)){L=L.reverse();for(let X=0,dt=R.length;X<dt;X++){let ht=R[X];En.isClockWise(ht)&&(R[X]=ht.reverse())}}function A(X){let ht=10000000000000001e-36,yt=X[0];for(let xt=1;xt<=X.length;xt++){let it=xt%X.length,Rt=X[it],z=Rt.x-yt.x,G=Rt.y-yt.y,U=z*z+G*G,N=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(yt.x),Math.abs(yt.y)),V=ht*N*N;if(U<=V){X.splice(it,1),xt--;continue}yt=Rt}}A(L),R.forEach(A);let E=R.length,w=L;for(let X=0;X<E;X++){let dt=R[X];L=L.concat(dt)}function C(X,dt,ht){return dt||Wt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(dt,ht)}let O=L.length;function K(X,dt,ht){let yt,xt,it,Rt=X.x-dt.x,z=X.y-dt.y,G=ht.x-X.x,U=ht.y-X.y,N=Rt*Rt+z*z,V=Rt*U-z*G;if(Math.abs(V)>Number.EPSILON){let B=Math.sqrt(N),W=Math.sqrt(G*G+U*U),Y=dt.x-z/B,$=dt.y+Rt/B,Z=ht.x-U/W,tt=ht.y+G/W,et=((Z-Y)*U-(tt-$)*G)/(Rt*U-z*G);yt=Y+Rt*et-X.x,xt=$+z*et-X.y;let pt=yt*yt+xt*xt;if(pt<=2)return new mt(yt,xt);it=Math.sqrt(pt/2)}else{let B=!1;Rt>Number.EPSILON?G>Number.EPSILON&&(B=!0):Rt<-Number.EPSILON?G<-Number.EPSILON&&(B=!0):Math.sign(z)===Math.sign(U)&&(B=!0),B?(yt=-z,xt=Rt,it=Math.sqrt(N)):(yt=Rt,xt=z,it=Math.sqrt(N/2))}return new mt(yt/it,xt/it)}let q=[];for(let X=0,dt=w.length,ht=dt-1,yt=X+1;X<dt;X++,ht++,yt++)ht===dt&&(ht=0),yt===dt&&(yt=0),q[X]=K(w[X],w[ht],w[yt]);let J=[],Q,bt=q.concat();for(let X=0,dt=E;X<dt;X++){let ht=R[X];Q=[];for(let yt=0,xt=ht.length,it=xt-1,Rt=yt+1;yt<xt;yt++,it++,Rt++)it===xt&&(it=0),Rt===xt&&(Rt=0),Q[yt]=K(ht[yt],ht[it],ht[Rt]);J.push(Q),bt=bt.concat(Q)}let F;if(x===0)F=En.triangulateShape(w,R);else{let X=[],dt=[];for(let ht=0;ht<x;ht++){let yt=ht/x,xt=p*Math.cos(yt*Math.PI/2),it=h*Math.sin(yt*Math.PI/2)+m;for(let Rt=0,z=w.length;Rt<z;Rt++){let G=C(w[Rt],q[Rt],it);jt(G.x,G.y,-xt),yt===0&&X.push(G)}for(let Rt=0,z=E;Rt<z;Rt++){let G=R[Rt];Q=J[Rt];let U=[];for(let N=0,V=G.length;N<V;N++){let B=C(G[N],Q[N],it);jt(B.x,B.y,-xt),yt===0&&U.push(B)}yt===0&&dt.push(U)}}F=En.triangulateShape(X,dt)}let H=F.length,Gt=h+m;for(let X=0;X<O;X++){let dt=f?C(L[X],bt[X],Gt):L[X];y?(S.copy(v.normals[0]).multiplyScalar(dt.x),T.copy(v.binormals[0]).multiplyScalar(dt.y),P.copy(b[0]).add(S).add(T),jt(P.x,P.y,P.z)):jt(dt.x,dt.y,0)}for(let X=1;X<=u;X++)for(let dt=0;dt<O;dt++){let ht=f?C(L[dt],bt[dt],Gt):L[dt];y?(S.copy(v.normals[X]).multiplyScalar(ht.x),T.copy(v.binormals[X]).multiplyScalar(ht.y),P.copy(b[X]).add(S).add(T),jt(P.x,P.y,P.z)):jt(ht.x,ht.y,d/u*X)}for(let X=x-1;X>=0;X--){let dt=X/x,ht=p*Math.cos(dt*Math.PI/2),yt=h*Math.sin(dt*Math.PI/2)+m;for(let xt=0,it=w.length;xt<it;xt++){let Rt=C(w[xt],q[xt],yt);jt(Rt.x,Rt.y,d+ht)}for(let xt=0,it=R.length;xt<it;xt++){let Rt=R[xt];Q=J[xt];for(let z=0,G=Rt.length;z<G;z++){let U=C(Rt[z],Q[z],yt);y?jt(U.x,U.y+b[u-1].y,b[u-1].x+ht):jt(U.x,U.y,d+ht)}}}be(),Kt();function be(){let X=i.length/3;if(f){let dt=0,ht=O*dt;for(let yt=0;yt<H;yt++){let xt=F[yt];le(xt[2]+ht,xt[1]+ht,xt[0]+ht)}dt=u+x*2,ht=O*dt;for(let yt=0;yt<H;yt++){let xt=F[yt];le(xt[0]+ht,xt[1]+ht,xt[2]+ht)}}else{for(let dt=0;dt<H;dt++){let ht=F[dt];le(ht[2],ht[1],ht[0])}for(let dt=0;dt<H;dt++){let ht=F[dt];le(ht[0]+O*u,ht[1]+O*u,ht[2]+O*u)}}n.addGroup(X,i.length/3-X,0)}function Kt(){let X=i.length/3,dt=0;te(w,dt),dt+=w.length;for(let ht=0,yt=R.length;ht<yt;ht++){let xt=R[ht];te(xt,dt),dt+=xt.length}n.addGroup(X,i.length/3-X,1)}function te(X,dt){let ht=X.length;for(;--ht>=0;){let yt=ht,xt=ht-1;xt<0&&(xt=X.length-1);for(let it=0,Rt=u+x*2;it<Rt;it++){let z=O*it,G=O*(it+1),U=dt+yt+z,N=dt+xt+z,V=dt+xt+G,B=dt+yt+G;Oe(U,N,V,B)}}}function jt(X,dt,ht){l.push(X),l.push(dt),l.push(ht)}function le(X,dt,ht){he(X),he(dt),he(ht);let yt=i.length/3,xt=g.generateTopUV(n,i,yt-3,yt-2,yt-1);Te(xt[0]),Te(xt[1]),Te(xt[2])}function Oe(X,dt,ht,yt){he(X),he(dt),he(yt),he(dt),he(ht),he(yt);let xt=i.length/3,it=g.generateSideWallUV(n,i,xt-6,xt-3,xt-2,xt-1);Te(it[0]),Te(it[1]),Te(it[3]),Te(it[1]),Te(it[2]),Te(it[3])}function he(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function Te(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ws[i.type]().fromJSON(i)),new s(n,t.options)}},eu={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new mt(r,a),new mt(o,l),new mt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],p=t[i*3+1],h=t[i*3+2],m=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-d),new mt(f,1-h),new mt(m,1-_)]:[new mt(o,1-l),new mt(u,1-d),new mt(p,1-h),new mt(x,1-_)]}};function nu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qt=class s extends Ft{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,f=e/l,p=[],h=[],m=[],x=[];for(let _=0;_<u;_++){let g=_*f-a;for(let b=0;b<c;b++){let y=b*d-r;h.push(y,-g,0),m.push(0,0,1),x.push(b/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let g=0;g<o;g++){let b=g+c*_,y=g+c*(_+1),v=g+1+c*(_+1),T=g+1+c*_;p.push(b,y,T),p.push(y,v,T)}this.setIndex(p),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ga(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ma(i))i.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ma(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ye(s){let t={};for(let e=0;e<s.length;e++){let n=Ga(s[e]);for(let i in n)t[i]=n[i]}return t}function ma(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var se=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var _n=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pr=class extends _n{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bs:r=t,o=2*e-n;break;case zs:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:a=t,l=2*n-e;break;case zs:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-e)/(i-e),m=h*h,x=m*h,_=-f*x+2*f*m-f*h,g=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*h+1,b=(-1-p)*x+(1.5+p)*m+.5*h,y=p*x-p*m;for(let v=0;v!==o;++v)r[v]=_*a[u+v]+g*a[c+v]+b*a[l+v]+y*a[d+v];return r}},Ir=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},Lr=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends _n{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(n-e)/(i-e),m=1-h;for(let x=0;x!==o;++x)r[x]=a[c+x]*m+a[l+x]*h;return r}let f=o*2,p=t-1;for(let h=0;h!==o;++h){let m=a[c+h],x=a[l+h],_=p*f+h*2,g=d[_],b=d[_+1],y=t*f+h*2,v=u[y],T=u[y+1],S=ru(n,e,g,v,i);r[h]=Va(S,m,b,T,x)}return r}};function Va(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function iu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function ru(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Va(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=iu(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qn(e,this.TimeBufferType),this.values=qn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qn(t.times,Array),values:qn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),cr(t.settings)&&(n.settings={inTangents:qn(t.settings.inTangents,Array),outTangents:qn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mi:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case ur:e=this.InterpolantFactoryMethodSmooth;break;case Fs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mi;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ur;case this.InterpolantFactoryMethodBezier:return Fs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;cr(this.settings)&&(ga(this.settings.inTangents,t),ga(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;cr(this.settings)&&(xa(this.settings.inTangents,t),xa(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&ac(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ur,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let h=0;h!==n;++h){let m=e[d+h];if(m!==e[f+h]||m!==e[p+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,cr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ga(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function xa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pe.prototype.ValueTypeName="";Pe.prototype.TimeBufferType=Float32Array;Pe.prototype.ValueBufferType=Float32Array;Pe.prototype.DefaultInterpolation=mr;var yn=class extends Pe{constructor(t,e,n){super(t,e,n)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=mi;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Nr.prototype.ValueTypeName="color";var Ur=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Ur.prototype.ValueTypeName="number";var Fr=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)_e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ei=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var bn=class extends Pe{constructor(t,e,n){super(t,e,n)}};bn.prototype.ValueTypeName="string";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=mi;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Or.prototype.ValueTypeName="vector";var Br=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],h=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ha=new Br,zr=class{constructor(t){this.manager=t!==void 0?t:Ha,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var co="\\[\\]\\.:\\/",su=new RegExp("["+co+"]","g"),uo="[^"+co+"]",ou="[^"+co.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",uo),lu=/(WCOD+)?/.source.replace("WCOD",ou),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uo),uu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uo),hu=new RegExp("^"+au+lu+cu+uu+"$"),fu=["material","materials","bones","map"],$s=class{constructor(t,e,n){let i=n||Vt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Vt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(su,"")}static parseTrackName(t){let e=hu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=$s;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yd=new Float32Array(1);var go=class go{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};go.prototype.isMatrix2=!0;var Zs=go;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Au=`#ifdef USE_AOMAP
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
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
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
#endif`,Cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Du=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,Wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ku=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,th=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ih=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oh=`#ifdef USE_GRADIENTMAP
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
}`,ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hh=`#ifdef USE_ENVMAP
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
#endif`,fh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ph=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gh=`PhysicalMaterial material;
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
#endif`,xh=`uniform sampler2D dfgLUT;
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
}`,_h=`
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
#endif`,yh=`#if defined( RE_IndirectDiffuse )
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
#endif`,bh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Th=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ah=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ch=`#if defined( USE_POINTS_UV )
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
#endif`,Ph=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`#ifdef USE_MORPHTARGETS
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
#endif`,Fh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vh=`#ifdef USE_NORMALMAP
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
#endif`,Hh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sf=`float getShadowMask() {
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform float backgroundBlurriness;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`#include <common>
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
}`,Ef=`#if DEPTH_PACKING == 3200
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
}`,Rf=`#define DISTANCE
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
}`,Cf=`#define DISTANCE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`uniform float scale;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,Gf=`#define NORMAL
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,qf=`#define TOON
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
}`,Yf=`#define TOON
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
}`,$f=`uniform float size;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Kf=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,jf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:bu,alphahash_pars_fragment:vu,alphamap_fragment:Mu,alphamap_pars_fragment:Su,alphatest_fragment:Tu,alphatest_pars_fragment:wu,aomap_fragment:Au,aomap_pars_fragment:Eu,batching_pars_vertex:Ru,batching_vertex:Cu,begin_vertex:Pu,beginnormal_vertex:Iu,bsdfs:Lu,iridescence_fragment:Du,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Uu,clipping_planes_pars_fragment:Fu,clipping_planes_pars_vertex:Ou,clipping_planes_vertex:Bu,color_fragment:zu,color_pars_fragment:ku,color_pars_vertex:Gu,color_vertex:Vu,common:Hu,defaultnormal_vertex:Wu,displacementmap_pars_vertex:Xu,displacementmap_vertex:qu,emissivemap_fragment:Yu,emissivemap_pars_fragment:$u,colorspace_fragment:Zu,colorspace_pars_fragment:Ku,envmap_fragment:Ju,envmap_common_pars_fragment:ju,envmap_pars_fragment:Qu,envmap_pars_vertex:th,envmap_physical_pars_fragment:hh,envmap_vertex:eh,fog_vertex:nh,fog_pars_vertex:ih,fog_fragment:rh,fog_pars_fragment:sh,gradientmap_pars_fragment:oh,lightmap_pars_fragment:ah,lights_lambert_fragment:lh,lights_lambert_pars_fragment:ch,lights_pars_begin:uh,lights_toon_fragment:fh,lights_toon_pars_fragment:dh,lights_phong_fragment:ph,lights_phong_pars_fragment:mh,lights_physical_fragment:gh,lights_physical_pars_fragment:xh,lights_fragment_begin:_h,lights_fragment_maps:yh,lights_fragment_end:bh,lightprobes_pars_fragment:vh,logdepthbuf_fragment:Mh,logdepthbuf_pars_fragment:Sh,logdepthbuf_pars_vertex:Th,logdepthbuf_vertex:wh,map_fragment:Ah,map_pars_fragment:Eh,map_particle_fragment:Rh,map_particle_pars_fragment:Ch,metalnessmap_fragment:Ph,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Lh,morphcolor_vertex:Dh,morphnormal_vertex:Nh,morphtarget_pars_vertex:Uh,morphtarget_vertex:Fh,normal_fragment_begin:Oh,normal_fragment_maps:Bh,normal_pars_fragment:zh,normal_pars_vertex:kh,normal_vertex:Gh,normalmap_pars_fragment:Vh,clearcoat_normal_fragment_begin:Hh,clearcoat_normal_fragment_maps:Wh,clearcoat_pars_fragment:Xh,iridescence_pars_fragment:qh,opaque_fragment:Yh,packing:$h,premultiplied_alpha_fragment:Zh,project_vertex:Kh,dithering_fragment:Jh,dithering_pars_fragment:jh,roughnessmap_fragment:Qh,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:nf,shadowmap_vertex:rf,shadowmask_pars_fragment:sf,skinbase_vertex:of,skinning_pars_vertex:af,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:uf,specularmap_pars_fragment:hf,tonemapping_fragment:ff,tonemapping_pars_fragment:df,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:xf,uv_vertex:_f,worldpos_vertex:yf,background_vert:bf,background_frag:vf,backgroundCube_vert:Mf,backgroundCube_frag:Sf,cube_vert:Tf,cube_frag:wf,depth_vert:Af,depth_frag:Ef,distance_vert:Rf,distance_frag:Cf,equirect_vert:Pf,equirect_frag:If,linedashed_vert:Lf,linedashed_frag:Df,meshbasic_vert:Nf,meshbasic_frag:Uf,meshlambert_vert:Ff,meshlambert_frag:Of,meshmatcap_vert:Bf,meshmatcap_frag:zf,meshnormal_vert:kf,meshnormal_frag:Gf,meshphong_vert:Vf,meshphong_frag:Hf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:qf,meshtoon_frag:Yf,points_vert:$f,points_frag:Zf,shadow_vert:Kf,shadow_frag:Jf,sprite_vert:jf,sprite_frag:Qf},ut={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Wa={basic:{uniforms:ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ye([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ye([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ye([ut.points,ut.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ye([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ye([ut.common,ut.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ye([ut.sprite,ut.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:ye([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:ye([ut.lights,ut.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Wa.physical={uniforms:ye([Wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var td=new Et;td.set(-1,0,0,0,1,0,0,0,1);var T_={[js]:"LINEAR_TONE_MAPPING",[Qs]:"REINHARD_TONE_MAPPING",[to]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[io]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[no]:"CUSTOM_TONE_MAPPING"};var w_=new Float32Array(16),A_=new Float32Array(9),E_=new Float32Array(4);var R_={[js]:"Linear",[Qs]:"Reinhard",[to]:"Cineon",[eo]:"ACESFilmic",[io]:"AgX",[ro]:"Neutral",[no]:"Custom"};var C_={[_a]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};var P_={[Ea]:"ENVMAP_MODE_REFRACTION"};var I_={[Js]:"ENVMAP_BLENDING_MULTIPLY",[Ta]:"ENVMAP_BLENDING_MIX",[wa]:"ENVMAP_BLENDING_ADD"};var ed=new Et;ed.set(-1,0,0,0,1,0,0,0,1);var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Xe(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[h].length!==s[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let h=0;h<p.count;++h)d.push(p.getX(h)+u);u+=s[f].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Xa(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let m=0;m<a[u].length;++m)p.push(a[u][m][f]);let h=Xa(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}}return l}function Xa(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new pe(a,e,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=u.count;f<p;f++)for(let h=0;h<e;h++){let m=u.getComponent(f,h);o.setComponent(f+d,h,m)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var nd="summer";function Ka(s){nd=s}var vn=new Map,id=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],rd=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Ja(s,t=!1){for(let e of id)vn.has(e)||vn.set(e,await s(e));if(t)for(let e of rd)vn.has(e)||vn.set(e,await s(e))}function sd(s){let t=vn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var qa=new Map;function ft(s,t={}){let e=JSON.stringify([new St(s).getHex(),t]),n=qa.get(e);return n||(n=new se({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?sd(t.map):null,side:t.side??Ri}),t.map&&vn.has(t.map+"_nor")&&(n.normalMap=vn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new St(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),qa.set(e,n)),n}var Dt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Ht(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Re(i);r.colorSpace=zt,n.repeat&&(r.wrapS=r.wrapT=xe);let a=new se({map:r,roughness:n.rough??.7});return n.glow&&(a.emissive=new St(16777215),a.emissiveMap=r,a.emissiveIntensity=n.glow),n.lamp&&(a.userData.lamp=!0),n.indoor&&(a.userData.indoor=!0),n.clean&&(a.userData.clean=!0),n.metal&&(a.metalness=n.metal),a}function $t(s,t,e,n){let i=Zt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let a=i()*t,o=i()*e,l=6+i()*t*.18,c=4+i()*e*.12,u=s.createRadialGradient(a,o,0,a,o,Math.max(l,c)),d=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(a,o,l,c,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let a=i()*t,o=e*(.2+i()*.8),l=1+i()*3,c=s.createLinearGradient(0,0,0,o);c.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=c,s.fillRect(a,0,l,o)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let a=i()*t,o=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(a,o);for(let c=0;c<6+i()*14;c++)l+=(i()-.5)*1.2,a+=Math.cos(l)*(3+i()*6),o+=Math.sin(l)*(3+i()*6),s.lineTo(a,o);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let a=i()*t,o=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(a,o,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let a=i()*t,o=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(a,o,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let c=s.createLinearGradient(0,o,0,o+12+i()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=c,s.fillRect(a-1,o,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let a=0;a<40*n.moss;a++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function ja(s="#77736d"){return xo("wa"+s,()=>Ht(512,512,(t,e,n)=>{let i=vn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Zt(5);for(let a=0;a<5;a++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);$t(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let a=0;a<7;a++){let o=r()*e,l=r()*n,c=20+r()*60,u=t.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(o-c,l-c,2*c,2*c)}{let a=t.createLinearGradient(e*.3,0,e*.7,0);a.addColorStop(0,"rgba(230,225,215,0)"),a.addColorStop(.5,"rgba(230,225,215,.12)"),a.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=a,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function Qa(s="#6d7678"){return xo("ps"+s,()=>Ht(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),tl(t,e,n,600,.06,13),$t(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Ya=new Map;function xo(s,t,e=!1){let n=Ya.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),Ya.set(s,n)),n}function tl(s,t,e,n,i,r){let a=Zt(r);for(let o=0;o<n;o++)s.fillStyle=a()<.5?`rgba(0,0,0,${i*a()})`:`rgba(255,255,255,${i*a()})`,s.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}function el(s,t=8,e={}){return xo("sd"+s+t+e.roof,()=>Ht(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let a=i/t;for(let l=0;l<i;l+=a){let c=e.roof?n.createLinearGradient(0,l,0,l+a):n.createLinearGradient(l,0,l+a,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,e.roof?n.fillRect(0,l,i,a):n.fillRect(l,0,a,r)}let o=Zt(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,2+o()*6,10+o()*40);tl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+o()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(o()*4)*i/4;n.fillStyle=`rgba(${o()<.5?"40,30,25":"150,140,125"},${.12+o()*.1})`,n.fillRect(l,o()*r*.5,i/4,r*.5)}$t(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var $a=new Map;function on(s="#bdbab3",t=!0){let e=s+t,n=$a.get(e);if(!n){let i=Zt(7);n=Ht(256,256,(r,a,o)=>{r.fillStyle=s,r.fillRect(0,0,a,o);for(let l=0;l<5e3;l++){let c=i();r.fillStyle=c<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*a,i()*o,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*a,i()*o,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,a,2),r.fillRect(0,0,2,o)),$t(r,a,o,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*a,i()*o,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),$a.set(e,n)}return n}var O_=new D(0,1,0);function Zt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Pi=[],Wr=[],Xr=!0;function _o(s){Xr=s}var Hr=null;var Qn=s=>Hr?Hr.ax-s:s,ti=s=>Hr?Hr.az-s:s;function an(s,t,e,n,i){s=Qn(s),e=Qn(e),t=ti(t),n=ti(n),Xr&&Pi.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function nl(s,t,e,n,i,r){s=Qn(s),t=Qn(t),e=ti(e),n=ti(n),Xr&&Pi.push({x0:Math.min(s,t),z0:e,x1:Math.max(s,t),z1:n,y0:i,y1:r,axis:1})}function ei(s,t,e,n,i,r){s=Qn(s),e=Qn(e),t=ti(t),n=ti(n),Xr&&Wr.push({x:(s+e)/2,z:(t+n)/2,w:Math.abs(e-s)/2,d:Math.abs(n-t)/2,y0:i,y1:r})}function qr(s,t,e){if(!e.length)return;let n=Xe(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new gt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new kt(n,t))}var Ii=(s,t,e,n,i=1,r=1,a=1,o=0,l=0,c=0)=>{let u=new Ut().compose(new D(t,e,n),new _e().setFromEuler(new en(c,o,l)),new D(i,r,a)),d=s.clone().applyMatrix4(u);return d.userData={...s.userData},d},Za=new Map;function yo(s,t="leaf"){let e=s+t,n=Za.get(e);if(!n){let i=Zt(t==="needle"?5:9);n=Ht(128,128,(r,a,o)=>{r.clearRect(0,0,a,o);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let d=16+i()*96,f=16+i()*96;for(let p=0;p<40;p++){let h=i()*6.283,m=8+i()*16;r.strokeStyle=c(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(d,f),r.lineTo(d+Math.cos(h)*m,f+Math.sin(h)*m),r.stroke()}}else for(let u=0;u<70;u++){let d=12+i()*104,f=12+i()*104,p=i()*6.283,h=5+i()*7;r.fillStyle=c(.55+i()*.8),r.beginPath(),r.ellipse(d,f,h,h*.5,p,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ne,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Vr,Za.set(e,n)}return n}function il(s,t,e,n,i,r,a,o){let l=new Qt(1,1);l.userData.keepUV=!0;let c=Math.round(8+r*o*a*7),u=n+a*.45;for(let d=0;d<c;d++){let f=t()*6.283,p=Math.acos(1-t()*1.6),h=.5+.5*Math.sqrt(t()),m=Math.sin(p)*Math.cos(f)*h,x=Math.cos(p)*h,_=Math.sin(p)*Math.sin(f)*h,g=(.35+t()*.35)*Math.min(r,o,1.6),b=x<.3?0:x<.7?1:2,y=e+m*r*.5,v=n+x*a,T=i+_*o*.5;for(let S of[0,1.5708]){let P=Ii(l,y,v,T,g,g,g,t()*6.283+S,(t()-.5)*1.2,(t()-.5)*1.2),I=new D(y-e,(v-u)*1.5,T-i).normalize(),L=P.attributes.normal;for(let R=0;R<L.count;R++)L.setXYZ(R,I.x,I.y,I.z);s[Math.min(3,b+(t()<.25?1:0))].push(P)}}}function vo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function rl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=s.n,u=s.h[a*c+r],d=s.h[a*c+r+1],f=s.h[(a+1)*c+r],p=s.h[(a+1)*c+r+1];return(u*(1-o)+d*o)*(1-l)+(f*(1-o)+p*o)*l}var $r=class{constructor(t,e){this.near=t;this.far=e;$e(this,"base",0);$e(this,"override",null);$e(this,"hole",null)}raw(t,e){let n=rl(this.near,t,e);return n!==n&&(n=rl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let a=0;a<n;a++)for(let o=0;o<n;o++)r[a*n+o]=t(-e.half+o*e.spacing,-e.half+a*e.spacing)?1:0;for(let a=0;a<2;a++){let o=e.h.slice();for(let l=i;l<n-i;l++)for(let c=i;c<n-i;c++){if(r[l*n+c])continue;let u=0,d=0;for(let f=-i;f<=i;f++)for(let p=-i;p<=i;p++){let h=(l+f)*n+c+p;if(r[h])continue;let m=3-Math.max(Math.abs(p),Math.abs(f));u+=o[h]*m,d+=m}d&&(e.h[l*n+c]=u/d)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function sl(s,t,e,n,i){let r=Math.round(2*t/e)+1,a=new Float32Array(r*r*3),o=new Float32Array(r*r*2);for(let u=0;u<r;u++)for(let d=0;d<r;d++){let f=-t+d*e,p=-t+u*e,h=u*r+d,m=s.height(f,p);n>0&&Math.abs(f)<n&&Math.abs(p)<n&&(m-=i),a[h*3]=f,a[h*3+1]=m,a[h*3+2]=p,o[h*2]=d/(r-1),o[h*2+1]=1-u/(r-1)}let l=[];for(let u=0;u<r-1;u++)for(let d=0;d<r-1;d++){let f=u*r+d,p=f+1,h=f+r,m=h+1;if(s.hole){let x=-t+(d+.5)*e,_=-t+(u+.5)*e,g=e*.5;if(s.hole(x-g,_-g)||s.hole(x+g,_-g)||s.hole(x-g,_+g)||s.hole(x+g,_+g)||s.hole(x,_))continue}l.push(f,h,p,p,h,m)}let c=new Ft;return c.setAttribute("position",new pe(a,3)),c.setAttribute("uv",new pe(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function Ue(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Yr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let a=Ue(e,n),o=Ue(e+1,n),l=Ue(e,n+1),c=Ue(e+1,n+1);return a+(o-a)*i+(l-a)*r+(a-o-l+c)*i*r}var od=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),bo=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function Mo(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let a=r.getContext("2d");a.drawImage(s,0,0);let o=a.getImageData(0,0,n,i),l=o.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=od(u);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let f=(u*n+d)*4,p=c[l[f]],h=c[l[f+1]],m=c[l[f+2]],x=.2126*p+.7152*h+.0722*m;p=(x+(p-x)*.8)*.9+.012,h=(x+(h-x)*.8)*.9+.013,m=(x+(m-x)*.8)*.9+.013;let _=.2126*p+.7152*h+.0722*m;if(_>.1){let g=(.1+(_-.1)*.35)/_;p*=g,h*=g,m*=g}if(t<1e3&&!(h>p*1.1&&h>m*1.06&&h>.02)){let g=-t+(d+.5)*2*t/n,b=-t+(u+.5)*2*t/i,y=Ue(Math.floor(g/3),Math.floor(b/3)),v=.95+.1*Ue(d,u),T=(.2+.035*y)*v;p=T*1.02*.8+p*.2,h=T*.8+h*.2,m=T*.94*.8+m*.2}else if(t<1e3&&(()=>{let g=-t+(d+.5)*2*t/n,b=-t+(u+.5)*2*t/i;if(g<-10||g>120||b<-50||b>35)return!1;let y=e.height(g,b);return y>4.5&&y<12})()){let g=-t+(d+.5)*2*t/n,b=-t+(u+.5)*2*t/i,y=.85+.3*Ue(d,u);if(Yr(g*.35,b*.35)>.5)p=.034*y,h=.058*y,m=.022*y;else{let T=Math.floor(e.height(g,b)*2.5)%2?1:.86;p=.13*T*y,h=.118*T*y,m=.098*T*y}}else if(t<1e3){let g=-t+(d+.5)*2*t/n,b=-t+(u+.5)*2*t/i,y=Yr(g*.22+11,b*.22+5)*.7+Yr(g*.6,b*.6)*.3,v=.8+.4*Ue(d,u);if(y>.6)p=(.045*.7+p*.3)*v,h=(.085*.7+h*.3)*v,m=(.03*.7+m*.3)*v;else if(y>.57){let T=.26*(.95+.1*Ue(d,u));p=T*1.01,h=T,m=T*.96}else{let T=Ue(Math.floor(g/3),Math.floor(b/3)),S=.95+.1*Ue(d,u),P=(.2+.035*T)*S;p=P*1.02*.85+p*.15,h=P*.85+h*.15,m=P*.94*.85+m*.15}}l[f]=bo(p),l[f+1]=bo(h),l[f+2]=bo(m),l[f+3]=255}return a.putImageData(o,0,0),r}function ol(s,t){let e=new Re(s);e.colorSpace=zt,e.anisotropy=8,e.name=t;let n=new se({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new mt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function al(s,t,e,n=1){let i=new ne,r=new kt(sl(s,3e3,25*n,630,4),ol(e,"photo_far"));r.receiveShadow=!0,i.add(r);let a=new kt(sl(s,640,2.5*n,0,0),ol(t,"photo_near"));return a.receiveShadow=!0,i.add(a),i}var ln=class s{constructor(t){$e(this,"pts");$e(this,"cum");$e(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let d=1,f=e.length-1;for(;d<f;){let p=d+f>>1;e[p]<t?d=p+1:f=p}i=d}let r=n[i-1],a=n[i],o=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/o,c=(a[0]-r[0])/o,u=(a[1]-r[1])/o;return{x:r[0]+(a[0]-r[0])*l,z:r[1]+(a[1]-r[1])*l,dx:c,dz:u}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let a=this.at(this.len*r/i);n.push([a.x,a.z])}for(let r=0;r<e;r++){let a=[n[0]];for(let o=1;o<n.length-1;o++)a.push([(n[o-1][0]+2*n[o][0]+n[o+1][0])/4,(n[o-1][1]+2*n[o][1]+n[o+1][1])/4]);a.push(n[n.length-1]),n=a}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let a=this.len*r/i,o=this.at(a),l=this.dir(a,Math.min(2,e*2)),c=typeof t=="number"?t:t(a);n.push([o.x+l.dz*c,o.z-l.dx*c])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let a=0;a<=r;a++){let o=this.at(t+(e-t)*a/r);i.push([o.x,o.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let a=1;a<this.pts.length;a++){let o=this.pts[a-1],l=this.pts[a],c=l[0]-o[0],u=l[1]-o[1],d=c*c+u*u||1e-9,f=((t-o[0])*c+(e-o[1])*u)/d;f=Math.max(0,Math.min(1,f));let p=o[0]+c*f,h=o[1]+u*f,m=(t-p)**2+(e-h)**2;if(m<n){n=m,i=this.cum[a-1]+Math.sqrt(d)*f;let x=Math.sqrt(d);r=((t-o[0])*u-(e-o[1])*c)/x*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function qe(s,t,e,n={}){let i=n.step??2,r=n.tile??2,a=n.s0??0,o=n.s1??s.len,l=Math.max(1,Math.ceil((o-a)/i)),c=t.length,u=n.closed?[...t,t[0]]:t,d=u.length,f=[0];for(let _=1;_<d;_++)f.push(f[_-1]+Math.hypot(u[_][0]-u[_-1][0],u[_][1]-u[_-1][1]));let p=[],h=[],m=[];for(let _=0;_<=l;_++){let g=a+(o-a)*_/l,b=s.at(g),y=s.dir(g,Math.min(3,i)),v=e(g),T=n.lateral?n.lateral(g):0;for(let S=0;S<d;S++){let P=u[S][0]+T;p.push(b.x+y.dz*P,v+u[S][1],b.z-y.dx*P),h.push(g/r,f[S]/r)}}for(let _=0;_<l;_++)for(let g=0;g<d-1;g++){let b=_*d+g,y=b+1,v=b+d,T=v+1;m.push(b,y,v,y,T,v)}let x=new Ft;return x.setAttribute("position",new gt(p,3)),x.setAttribute("uv",new gt(h,2)),x.setIndex(m),x.computeVertexNormals(),x}function Li(s,t,e=0,n=s.len,i){let r=[];for(let a=e;a<=n;a+=t){let o=a+(i?i():0),l=s.at(o),c=s.dir(o,1.5);r.push({s:o,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return r}var ll=Math.hypot(2385,-1970),Ie={x:2385/ll,z:-1970/ll},He={x:Ie.z,z:-Ie.x},So=(s,t)=>({x:s*Ie.x+t*He.x,z:s*Ie.z+t*He.z}),me=(s,t)=>({u:s*Ie.x+t*Ie.z,v:s*He.x+t*He.z}),Pn=-1.2,Se=Pn-1,ge=1.75,Ye=2.4,Nt=Ye+1.1,Mn=[-124,98],un=[-224,98],cl=1.62,To=[-31,-17],cn={u:-95,v:28.6,eyeH:1.55,look:Math.PI,pitch:-.02,fov:58},ul=(()=>{let s=So(cn.u,cn.v),t=Math.cos(cn.look)*Ie.x+Math.sin(cn.look)*He.x,e=Math.cos(cn.look)*Ie.z+Math.sin(cn.look)*He.z;return{x:s.x,z:s.z,y:Nt+cn.eyeH,yaw:Math.atan2(e,t),pitch:cn.pitch,fov:cn.fov}})();var H_={u0:-260,v0:-14,y0:Pn-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};var W_=Pn-1.5;var hl=s=>Math.round(s[0]*10)+","+Math.round(s[1]*10);function fl(s,t,e,n=1100){let i=s.rails.filter(c=>c!==t&&e(c)&&c.g.length>1),r=new Set([t.id]),a=[...t.g];for(let c of[1,0])for(let u=0;u<60;u++){let d=c?a[a.length-1]:a[0],f=c?a[a.length-2]:a[1];if(Math.hypot(d[0],d[1])>n)break;let p=hl(d),h=d[0]-f[0],m=d[1]-f[1],x=Math.hypot(h,m)||1,_=null,g=-2,b=!1;for(let v of i)if(!r.has(v.id))for(let T of[!1,!0]){let S=T?[...v.g].reverse():v.g;if(hl(S[0])!==p)continue;let P=S[1][0]-S[0][0],I=S[1][1]-S[0][1],L=Math.hypot(P,I)||1,R=(h*P+m*I)/(x*L);R>g&&(g=R,_=v,b=T)}if(!_||g<.9)break;r.add(_.id);let y=b?[..._.g].reverse():_.g;a=c?[...a,...y.slice(1)]:[...[...y].reverse().slice(0,-1),...a]}let o=me(a[0][0],a[0][1]).u,l=me(a[a.length-1][0],a[a.length-1][1]).u;return new ln(o<l?a:[...a].reverse())}function wo(s,t){let e=s.pts.map(n=>me(n[0],n[1]));for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n];if((i.u-t)*(r.u-t)<=0&&i.u!==r.u){let a=(t-i.u)/(r.u-i.u);return i.v+(r.v-i.v)*a}}return NaN}function dl(s){let e=s.rails.filter(p=>!p.tunnel&&p.svc===null&&(p.name??"").match(/総武|越中島|新金/)).map(p=>({r:p,v:wo(new ln(p.g),-60)})).filter(p=>p.v===p.v&&Math.abs(p.v)<70).sort((p,h)=>p.v-h.v),n=p=>(p.name??"").match(/緩行/)?"local":(p.name??"").match(/総武本線|快速/)?"rapid":"freight",i=e.filter(p=>n(p.r)==="local"),r=e.filter(p=>n(p.r)==="rapid"),a=e.filter(p=>n(p.r)==="freight");if(i.length<2||r.length<2)throw Error("tracks not found in osm.json");let o=p=>h=>h.name===p.name&&h.svc===null,c=[i[0],i[1],r[0],r[1]].map(p=>fl(s,p.r,o(p.r))).map(p=>p.smooth(2,8)),u=a.map(p=>fl(s,p.r,h=>n(h)==="freight",700).smooth(2,8)),d=(p,h,m)=>{let x=So((h+m)/2,wo(p,(h+m)/2));return p.project(x.x,x.z).s},f=(p,h)=>wo(c[p],h);return{tracks:c,freight:u,mids:c.map((p,h)=>h<2?d(p,Mn[0],Mn[1]):d(p,un[0],un[1])),railY:()=>Ye,vAt:f}}var k=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new gt(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Ao=(s,t,e,n,i,r,a=0,o=0,l=0)=>{let c=new ie(s,t,e);return c.rotateZ(l),c.rotateX(o),c.rotateY(a),c.translate(n,i,r),c},Xt=(s,t,e,n=4)=>{let i=new D().subVectors(t,s),r=new re(e,e,i.length(),n,1,!0);return r.applyQuaternion(new _e().setFromUnitVectors(new D(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Eo=(s,t)=>Math.atan2(s,t);function In(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=Xe(e.slice(i,i+n).map(a=>{let o=a.index?a.toNonIndexed():a;for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&o.deleteAttribute(l);return o.attributes.normal||o.computeVertexNormals(),o}),!1);if(r){let a=new kt(r,t);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}}}function Zr(s,t,e=800){for(let[n,i]of t)In(s,n,i,e);t.clear()}function ae(s,t){let e=0,n=s.len;for(let i=0;i<44;i++){let r=(e+n)/2,a=s.at(r);me(a.x,a.z).u<t?e=r:n=r}return(e+n)/2}function Bt(s,t,e){let n=s.at(ae(s,e)),i=t.at(ae(t,e)),r=s.dir(ae(s,e),4),a=t.dir(ae(t,e),4),o=r.dx+a.dx,l=r.dz+a.dz,c=Math.hypot(o,l);o/=c,l/=c;let u=l,d=-o,f=Math.abs((i.x-n.x)*u+(i.z-n.z)*d)/2;return{x:(n.x+i.x)/2,z:(n.z+i.z)/2,dx:o,dz:l,nx:u,nz:d,half:f}}var lt=(s,t,e,n)=>new D(s.x+s.dx*t+s.nx*e,n,s.z+s.dz*t+s.nz*e);function ue(s,t,e,n,i,r=0){let a=new Ut().makeBasis(new D(t.nx,0,t.nz),new D(0,1,0),new D(t.dx,0,t.dz));r&&s.rotateY(r),s.applyMatrix4(a);let o=lt(t,e,n,i);return s.translate(o.x,o.y,o.z),s}var Mt=(s,t,e,n,i,r,a,o=0)=>ue(new ie(t,e,n),s,i,r,a,o);function pl(s,t,e,n,i,r,a=2,o=1.5){let l=typeof t=="number"?()=>t:t,c=typeof e=="number"?()=>e:e,u=typeof r=="number"?()=>r:r,d=Math.max(1,Math.ceil(Math.abs(i-n)/o)),f=[],p=[],h=[];for(let _=0;_<=d;_++){let g=n+(i-n)*_/d,b=s.at(g),y=s.dir(g,2),v=u(g);for(let T of[l(g),c(g)]){let S=b.x+y.dz*T,P=b.z-y.dx*T;f.push(S,v,P),p.push(S/a,-P/a)}}for(let _=0;_<d;_++){let g=_*2,b=g+1,y=g+2,v=g+3;h.push(g,y,b,b,y,v)}let m=new Ft;if(m.setAttribute("position",new gt(f,3)),m.setAttribute("uv",new gt(p,2)),m.setIndex(h),m.computeVertexNormals(),m.attributes.normal.getY(0)<0){for(let _=0;_<h.length;_+=3){let g=h[_+1];h[_+1]=h[_+2],h[_+2]=g}m.setIndex(h),m.computeVertexNormals()}return m}var ad=()=>({ballast:ft(13813430,{map:"ballast_light",rough:.95}),sleeper:on("#77726a",!1),rail:ft(6109736,{rough:.8,metal:.3}),head:ft(12894908,{rough:.22,metal:.9}),steel:Qa("#7c8480"),galv:ft(13225160,{rough:.45,metal:.35}),wire:ft(2762274,{rough:.5,metal:.6}),copper:ft(5982776,{rough:.45,metal:.7}),insul:ft(7031354,{rough:.4}),conc:on("#a8a49c"),concDark:on("#85817a",!1),wall:Ht(256,256,(s,t,e)=>{s.fillStyle="#a29e95",s.fillRect(0,0,t,e);let n=Zt(23);for(let i=0;i<4e3;i++)s.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,s.fillRect(n()*t,n()*e,1.5,1.5);$t(s,t,e,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),s.fillStyle="rgba(50,48,44,.35)",s.fillRect(0,0,2,e),s.fillStyle="rgba(50,48,44,.2)",s.fillRect(0,e*.5,t,1.5)},{repeat:!0,rough:.9})});function ml(s,t,e,n,i,r,a){let l=()=>r;if(k(s,t.ballast,qe(e,[[2,ge-r],[1.4,-.32],[-1.4,-.32],[-2,ge-r]],l,{s0:n,s1:i,step:3,tile:3})),a)for(let c of Li(e,.62,n+.3,i))k(s,t.sleeper,Ao(2,.16,.24,c.x,r-.25,c.z,Eo(c.dx,c.dz)+Math.PI/2));for(let c of[.5335,-.5335])k(s,t.rail,qe(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4})),k(s,t.head,qe(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4}))}function ld(s,t,e,n,i,r,a,o,l){for(let c of Li(n,a,i,r)){if(l(c.s))continue;let u=c.dz,d=-c.dx,f=e.map(g=>{let b=g.project(c.x,c.z);return b.dist<20?(g.at(b.s).x-c.x)*u+(g.at(b.s).z-c.z)*d:NaN}).filter(g=>g===g);if(!f.length)continue;let p=Math.min(...f)-2.6,h=Math.max(...f)+2.6,m=o-.4,x=7,_=(g,b)=>new D(c.x+u*g,m+b,c.z+d*g);for(let g of[p,h]){k(s,t.galv,Ao(.34,x,.24,c.x+u*g,m+x/2,c.z+d*g,Eo(c.dx,c.dz)));for(let b=.6;b<x-.4;b+=.55)k(s,t.galv,Xt(_(g-.15,b),_(g+.15,b+.5),.018))}for(let g of[x-.15,x-.85])k(s,t.galv,Xt(_(p,g),_(h,g),.05,5));for(let g=p;g<h-.6;g+=.7)k(s,t.galv,Xt(_(g,x-.85),_(g+.7,x-.15),.02));for(let g of f)k(s,t.galv,Xt(_(g+.2,x-.85),_(g+.2,5.95),.03)),k(s,t.insul,Xt(_(g+.2,6.2),_(g+.2,5.85),.05,6)),k(s,t.galv,Xt(_(g+.2,5.85),_(g,5.25),.022))}cd(s,t,e,n,i,r,a,o)}function cd(s,t,e,n,i,r,a,o){for(let l of e){let c=l.project(n.at(i).x,n.at(i).z).s,u=l.project(n.at(r).x,n.at(r).z).s,d=2.5,f=null,p=null;for(let h=c;h<=u;h+=d){let m=l.at(h),x=(h-c)%a/a,_=4*x*(1-x)*.55,g=Math.sin((h-c)/a*Math.PI)*.2,b=l.dir(h),y=b.dz,v=-b.dx,T=new D(m.x+y*g*.3,o+6.35-_,m.z+v*g*.3),S=new D(m.x+y*g,o+5.1,m.z+v*g);f&&(k(s,t.wire,Xt(f,T,.014,3)),k(s,t.copper,Xt(p,S,.012,3))),Math.round(h/d)%2===0&&k(s,t.wire,Xt(T,S,.005,3)),f=T,p=S}}}var Di=[-720,520];function xl(s){let t=new ne,e=new Map,n=ad(),[i,r,a,o]=s.tracks,l=s.freight.length?s.freight:[o],c=b=>{let y=-1e9;for(let v of[o,...l]){let T=ae(v,b),S=v.at(T),P=gl(S.x,S.z);Math.abs(Ro(S.x,S.z)-b)<3&&(y=Math.max(y,P))}return y},u=Di[0],d=Di[1],f=ae(i,u),p=ae(i,d),h=b=>{let y=i.at(b),v=Ro(y.x,y.z),T=c(v),S=gl(y.x,y.z);return T-S+3};k(e,n.concDark,pl(i,-3.4,h,f,p,ge-.02,4,4));let m=Ye+1.1,x=(b,y)=>{let v=[],T=[],S=[],P=Math.ceil((p-f)/4);for(let L=0;L<=P;L++){let R=f+(p-f)*L/P,M=i.at(R),A=i.dir(R,2),E=b(R),w=M.x+A.dz*E,C=M.z-A.dx*E;for(let[O,K]of[[Pn-.3,0],[m,1],[m,2],[m,3]]){let q=K>=2?-y*.25:0,J=A.dz*q,Q=-A.dx*q;v.push(w+J,K===3?ge:O,C+Q),T.push(R/3,(K===3?ge:O)/3)}}for(let L=0;L<P;L++)for(let R=0;R<3;R++){let M=L*4+R,A=M+1,E=M+4,w=E+1;y>0?S.push(M,E,A,A,E,w):S.push(M,A,E,A,w,E)}let I=new Ft;I.setAttribute("position",new gt(v,3)),I.setAttribute("uv",new gt(T,2)),I.setIndex(S),I.computeVertexNormals(),k(e,n.wall,I)};x(()=>-3.4,-1),x(h,1);for(let b of[i,r,a,o]){let y=ae(b,u),v=ae(b,d);for(let[T,S,P]of[[y,ae(b,-420),!1],[ae(b,-420),ae(b,300),!0],[ae(b,300),v,!1]])ml(e,n,b,T,S,Ye,P)}for(let b of s.freight){let y=Math.max(0,ae(b,u)),v=Math.min(b.len,ae(b,d));v>y&&ml(e,n,b,y,v,Ye,!1)}let _=b=>{let y=o.at(b),v=Ro(y.x,y.z);return v>un[0]-6&&v<un[1]+6},g=[i,r,a,o,...s.freight];return ld(e,n,g,o,ae(o,u),ae(o,d),50,Ye,_),Zr(t,e),t}var Ro=(s,t)=>me(s,t).u,gl=(s,t)=>me(s,t).v;var ud=()=>({asphalt:(()=>{let s=_l("#787772",11);return s.userData.weather=.08,s})(),worn:(()=>{let s=_l("#83827d",12);return s.userData.weather=.05,s})(),coping:on("#bdbab2",!1),white:ft(15658730,{rough:.7}),tactile:Ht(128,128,(s,t,e)=>{s.fillStyle="#d4ad2e",s.fillRect(0,0,t,e);for(let n=8;n<e;n+=16)for(let i=8;i<t;i+=16)s.fillStyle="rgba(255,238,160,.55)",s.beginPath(),s.arc(i,n,4.2,0,7),s.fill(),s.fillStyle="rgba(90,70,10,.3)",s.beginPath(),s.arc(i+1,n+1.6,3.4,0,3.2),s.fill();s.fillStyle="rgba(70,55,10,.35)",s.fillRect(0,0,t,1.5),s.fillRect(0,0,1.5,e),$t(s,t,e,{stains:.5,gum:.4,seed:8})},{repeat:!0,rough:.6}),edgeTile:Ht(128,128,(s,t,e)=>{s.fillStyle="#a9a8a2",s.fillRect(0,0,t,e),s.fillStyle="rgba(60,60,58,.25)",s.fillRect(0,0,t,1.5),s.fillRect(0,0,1.5,e),$t(s,t,e,{stains:.6,gum:.5,seed:9})},{repeat:!0,rough:.7}),queue:ft(2781904,{rough:.5}),platFace:on("#a39f97",!1),under:ft(2828840,{rough:.95}),column:Ht(64,256,(s,t,e)=>{s.fillStyle="#c4d1cd",s.fillRect(0,0,t,e),$t(s,t,e,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:Ht(128,128,(s,t,e)=>{s.fillStyle="#f2f0ea",s.fillRect(0,0,t,e),s.fillStyle="#d23a2c";for(let n=-4;n<8;n++)s.beginPath(),s.moveTo(n*32,0),s.lineTo(n*32+16,0),s.lineTo(n*32+16+e,e),s.lineTo(n*32+e,e),s.fill()},{repeat:!0,rough:.5}),orange:ft(14715428,{rough:.55}),steel:ft(4936020,{rough:.55,metal:.35}),steelLight:ft(11120298,{rough:.5,metal:.3}),deckUnder:el("#303436",10,{roof:!0}),roofTop:ft(14277334,{rough:.5,metal:.3}),fascia:ft(15790316,{rough:.45,metal:.1}),skylight:(()=>{let s=ft(2791640,{rough:.3,emissive:3453172,glow:.55});return s.side=Ne,s.userData.clean=!0,s})(),lamp:(()=>{let s=ft(16776694,{emissive:16775404,glow:1.5,rough:.4});return s.userData.clean=!0,s})(),blueLamp:(()=>{let s=ft(10474751,{emissive:4037887,glow:1.3,rough:.4});return s.userData.clean=!0,s})(),housing:ft(14211798,{rough:.5,metal:.2}),mirror:ft(14673642,{rough:.06,metal:1}),black:ft(1447704,{rough:.6}),bench:ft(2778040,{rough:.45}),benchFrame:ft(10396579,{rough:.4,metal:.6}),room:(()=>{let s=Ht(256,256,(t,e,n)=>{t.fillStyle="#f1f0eb",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=64)t.fillStyle="rgba(0,0,0,.08)",t.fillRect(i,0,2,n);$t(t,e,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return s.userData.weather=.06,s})(),pdWhite:(()=>{let s=ft(14475230,{rough:.35,metal:.25});return s.userData.clean=!0,s.userData.weather=.04,s})(),pdCap:(()=>{let s=ft(15527661,{rough:.3,metal:.3});return s.userData.clean=!0,s})(),pdGlass:(()=>{let s=ft(11058368,{opacity:.28,rough:.05,metal:.4});return s.side=Ne,s.userData.clean=!0,s})(),pdGrey:ft(12172476,{rough:.4,metal:.3}),pdBlue:ft(2381744,{rough:.4}),glass:(()=>{let s=ft(2831416,{rough:.08,metal:.6});return s.userData.clean=!0,s})(),alu:ft(13817300,{rough:.3,metal:.7}),concFloor:on("#c7c3ba",!1),tile:Ht(256,256,(s,t,e)=>{s.fillStyle="#d8d4ca",s.fillRect(0,0,t,e);for(let n=0;n<=8;n++)s.fillStyle="rgba(80,76,70,.25)",s.fillRect(n*32,0,1.5,e),s.fillRect(0,n*32,t,1.5);$t(s,t,e,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:ft(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let s=ft(10467516,{opacity:.35,rough:.1,metal:.3});return s.side=Ne,s})(),stairStep:on("#9e9a92",!1),nosing:ft(13938746,{rough:.6}),escal:ft(3816768,{rough:.4,metal:.6}),vend:Ht(256,512,(s,t,e)=>{s.fillStyle="#eceef0",s.fillRect(0,0,t,e),s.fillStyle="#1f6fb8",s.fillRect(0,0,t,40),s.fillStyle="#20262a",s.fillRect(18,56,t-36,250);let n=Zt(4);for(let i=0;i<4;i++)for(let r=0;r<7;r++)s.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],s.fillRect(28+r*29,70+i*60,18,40),s.fillStyle="#d23",s.fillRect(30+r*29,114+i*60,14,4);s.fillStyle="rgba(255,255,255,.14)",s.fillRect(18,56,(t-36)*.45,250),s.fillStyle="#c9ccd0",s.fillRect(18,320,t-36,90),s.fillStyle="#2b2f33",s.fillRect(40,430,t-80,50)},{rough:.4,glow:.25})});function _l(s,t){return Ht(512,512,(e,n,i)=>{e.fillStyle=s,e.fillRect(0,0,n,i);let r=Zt(t);for(let a=0;a<26e3;a++){let o=r();e.fillStyle=o<.5?`rgba(0,0,0,${.03+r()*.06})`:`rgba(255,255,255,${.03+r()*.05})`,e.fillRect(r()*n,r()*i,1+r()*1.6,1+r()*1.6)}for(let a=0;a<40;a++){let o=r()*n,l=r()*i,c=30+r()*90,u=e.createRadialGradient(o,l,0,o,l,c),d=r()<.5;u.addColorStop(0,d?`rgba(40,40,42,${.04+r()*.05})`:`rgba(235,235,230,${.04+r()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(o-c,l-c,2*c,2*c)}$t(e,n,i,{stains:.5,cracks:.35,gum:.8,seed:t})},{repeat:!0,rough:.8})}function qt(s,t,e,n,i,r=2,a=!0){let o=Math.max(1,Math.ceil((e-t)/n)),l=[],c=[],u=[];for(let m=0;m<=o;m++){let x=t+(e-t)*m/o,_=Bt(s.A,s.B,x),[g,b]=i(_,x);l.push(g.x,g.y,g.z,b.x,b.y,b.z);let y=Math.hypot(b.x-g.x,b.z-g.z)+Math.abs(b.y-g.y);c.push(x/r,0,x/r,y/r)}for(let m=0;m<o;m++){let x=m*2,_=x+1,g=x+2,b=x+3;u.push(x,g,_,_,g,b)}let d=new Ft;if(d.setAttribute("position",new gt(l,3)),d.setAttribute("uv",new gt(c,2)),d.setIndex(u),d.computeVertexNormals(),Math.abs(l[4]-l[1])<.001){if(d.attributes.normal.getY(0)<0!=(a==="down")){for(let m=0;m<u.length;m+=3){let x=u[m+1];u[m+1]=u[m+2],u[m+2]=x}d.setIndex(u),d.computeVertexNormals()}return d}if(!a)return d;let p=d.clone(),h=[...u];for(let m=0;m<h.length;m+=3){let x=h[m+1];h[m+1]=h[m+2],h[m+2]=x}return p.setIndex(h),p.computeVertexNormals(),Xe([d.toNonIndexed(),p.toNonIndexed()],!1)}var Pt=s=>s.half-cl;function hd(s,t){let e=t>0,[n,i]=s.prev,[r,a]=s.next;return Ht(1024,320,(o,l,c)=>{o.fillStyle="#fbfbf8",o.fillRect(0,0,l,c),o.fillStyle="#fff",o.strokeStyle=s.color,o.lineWidth=9,o.beginPath(),o.roundRect(40,30,96,96,14),o.fill(),o.stroke(),o.fillStyle="#222",o.font=`700 30px ${Dt}`,o.textAlign="center",o.fillText(s.code,88,72),o.font=`700 40px ${Dt}`,o.fillText(s.num,88,113),o.fillStyle="#1b1b1b",o.font=`700 118px ${Dt}`,o.fillText("\u3057\u3093\u3053\u3044\u308F",l/2+30,128),o.font=`500 40px ${Dt}`,o.fillText("\u65B0\u5C0F\u5CA9",l/2+30,180),o.font=`500 30px ${Dt}`,o.fillText("Shin-Koiwa",l/2+30,214),o.fillStyle="#1f8a4c",o.fillRect(0,232,l,c-232),o.fillStyle="#fff",o.font=`600 34px ${Dt}`;let u=e?[n,i]:[r,a],d=e?[r,a]:[n,i];o.textAlign="left",o.fillText("\u25C0 "+u[0],34,276),o.font=`400 22px ${Dt}`,o.fillText(u[1],66,304),o.font=`600 34px ${Dt}`,o.textAlign="right",o.fillText(d[0]+" \u25B6",l-34,276),o.font=`400 22px ${Dt}`,o.fillText(d[1],l-66,304),$t(o,l,c,{stains:.15,seed:12})},{rough:.45})}function fd(s,t,e){let n=s.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)",i=s.name==="rapid"?"S\u014Dbu Line (Rapid)":"S\u014Dbu Line (Local)";return Ht(1024,352,(r,a,o)=>{r.fillStyle="#34383c",r.fillRect(0,0,a,o);for(let u of[8,a-120])r.fillStyle="#f6f6f3",r.fillRect(u,10,112,128),r.fillStyle="#1e1e1e",r.font=`700 104px ${Dt}`,r.textAlign="center",r.fillText(String(t),u+56,114);r.fillStyle=s.color,r.fillRect(132,16,14,116),r.fillStyle="#f4f4f0",r.textAlign="left",r.font=`700 46px ${Dt}`,r.fillText(n,160,62),r.font=`400 24px ${Dt}`,r.fillText(i,162,96),r.font=`600 34px ${Dt}`,r.textAlign="right",r.fillText(e,a-140,62),r.font=`400 20px ${Dt}`,r.fillStyle="#d8d8d4",r.fillText("for "+(s.name==="rapid"?t===3?"Kinshich\u014D, T\u014Dky\u014D":"Funabashi, Chiba":t===1?"Akihabara, Shinjuku":"Funabashi, Chiba"),a-140,96),r.fillStyle="#08090a",r.fillRect(10,150,a-20,192);let l=s.name==="rapid"?[["\u5FEB\u901F","15\u4E21","16:12"],["\u5FEB\u901F","11\u4E21","16:24"]]:[["\u5404\u505C","10\u4E21","16:09"],["\u5404\u505C","10\u4E21","16:13"]],c=(e.split("\u30FB")[t%2?1:0]??e).replace("\u65B9\u9762","");l.forEach((u,d)=>{let f=210+d*86;r.font=`700 52px ${Dt}`,r.textAlign="left",r.fillStyle="#ff8a28",r.fillText(u[0],30,f),r.fillText(u[1],170,f),r.fillStyle="#ffb33a",r.fillText(u[2],330,f),r.fillStyle="#86e070",r.fillText(c,520,f)}),r.fillStyle="rgba(0,0,0,.4)";for(let u=150;u<342;u+=4)r.fillRect(10,u,a-20,1.3);for(let u=10;u<a-10;u+=4)r.fillStyle="rgba(0,0,0,.25)",r.fillRect(u,150,1.2,192)},{rough:.5,glow:.7})}function dd(s){return Ht(512,160,(t,e,n)=>{t.fillStyle="#f3c623",t.fillRect(0,0,e,n),t.fillStyle="#1b1b1b",t.font=`700 64px ${Dt}`,t.textAlign="left",t.fillText("\u2193",22,98),t.font=`700 54px ${Dt}`,t.fillText("\u51FA\u53E3",96,82),t.font=`500 22px ${Dt}`,t.fillText("Exit",100,116),t.fillRect(232,22,3,n-44),t.font=`700 34px ${Dt}`,t.fillText(s.name==="rapid"?"\u5404\u99C5\u505C\u8ECA":"\u5FEB\u901F",254,66),t.font=`600 26px ${Dt}`,t.fillText(s.name==="rapid"?"1\u30FB2\u756A\u7DDA \u306E\u308A\u304B\u3048":"3\u30FB4\u756A\u7DDA \u306E\u308A\u304B\u3048",254,104),t.font=`400 18px ${Dt}`,t.fillText("Transfer",256,136)},{rough:.45,glow:.15})}function pd(s,t){return Ht(128,160,(e,n,i)=>{e.fillStyle="#f6f6f2",e.fillRect(0,0,n,i),e.fillStyle=s.color,e.fillRect(0,i-26,n,26),e.fillStyle="#1b1b1b",e.font=`700 104px ${Dt}`,e.textAlign="center",e.fillText(String(t),n/2,106),e.fillStyle="#fff",e.font=`700 18px ${Dt}`,e.fillText("\u756A\u7DDA",n/2,i-7)},{rough:.45,glow:.1})}var md=()=>Ht(128,192,(s,t,e)=>{s.fillStyle="#f6f6f2",s.fillRect(0,0,t,e),s.fillStyle="#d32a24",s.fillRect(0,0,t,56),s.fillStyle="#fff",s.font=`700 26px ${Dt}`,s.textAlign="center",s.fillText("\u975E\u5E38\u505C\u6B62",t/2,38),s.fillStyle="#222",s.font=`600 22px ${Dt}`,s.fillText("\u30DC\u30BF\u30F3",t/2,90),s.fillText("\u25BC",t/2,128),s.fillStyle="#e8c42a",s.beginPath(),s.arc(t/2,166,16,0,7),s.fill()},{rough:.5}),gd=s=>Ht(256,192,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#e3e5e4"),i.addColorStop(1,"#c9cccc"),t.fillStyle=i,t.fillRect(0,0,e,n),t.fillStyle="#2457b0",t.fillRect(0,16,e*.82,14),t.fillStyle="#8fb0e0",t.fillRect(e*.82,16,e*.18,14),t.strokeStyle="rgba(60,64,66,.35)",t.lineWidth=1.5,t.strokeRect(e*.12,46,e*.5,78),t.strokeRect(2,2,e-4,n-4),t.fillStyle="rgba(60,64,66,.3)",t.fillRect(0,n*.62,e,1.2),t.fillStyle="#fafaf8",t.fillRect(e*.7,44,58,30),t.fillStyle="#1e1e1e",t.font=`700 20px ${Dt}`,t.textAlign="center",t.fillText(String(s),e*.7+16,66),t.font=`600 11px ${Dt}`,t.fillText("\u53F7\u8ECA",e*.7+42,64);for(let r=0;r<3;r++)t.fillStyle="#f4f4f2",t.fillRect(e*.7+r*20,80,17,22),t.fillStyle=r===1?"#d23a2c":"#c0563a",t.beginPath(),t.arc(e*.7+r*20+8.5,90,5.5,0,7),t.fill();$t(t,e,n,{stains:.25,streaks:.25,seed:20+s})},{rough:.35,metal:.25}),xd=()=>ft(13028042,{rough:.35,metal:.3});function _d(s,t,e,n){let{u0:i,u1:r}=s,[a,o]=To,l=2.35,c=Nt,u=(M,A,E,w,C)=>{for(let K=0;K<8;K++)k(e,t.asphalt,qt(s,M,A,E,q=>{let J=w(q),Q=C(q);return[lt(q,0,J+(Q-J)*K/8,c),lt(q,0,J+(Q-J)*(K+1)/8,c)]},3))};u(i,a,2,M=>-Pt(M)+.25,M=>Pt(M)-.25),u(o,r,2,M=>-Pt(M)+.25,M=>Pt(M)-.25),u(a,o,1,M=>-Pt(M)+.25,()=>-l),u(a,o,1,()=>l,M=>Pt(M)-.25);for(let[M,A]of[[i+2,a-.3],[o+.3,r-2]])for(let E=0;E<4;E++)k(e,t.worn,qt(s,M,A,2,w=>{let C=Math.max(.3,Math.min(1.7,Pt(w)-2.6));return[lt(w,0,-C+C*E/2,c+.002),lt(w,0,-C+C*(E+1)/2,c+.002)]},3));for(let M of[-1,1]){k(e,t.coping,qt(s,i,r,2,A=>[lt(A,0,M*Pt(A),c),lt(A,0,M*(Pt(A)-.25),c)],1)),k(e,t.white,qt(s,i,r,2,A=>[lt(A,0,M*(Pt(A)-.05),c+.003),lt(A,0,M*(Pt(A)-.15),c+.003)],1)),k(e,t.edgeTile,qt(s,i,r,2,A=>[lt(A,0,M*(Pt(A)-.25),c+.003),lt(A,0,M*(Pt(A)-.8),c+.003)],.6)),k(e,t.tactile,qt(s,i,r,2,A=>[lt(A,0,M*(Pt(A)-.8),c+.004),lt(A,0,M*(Pt(A)-1.2),c+.004)],.4));{let A=s.cars,E=(i+r)/2;for(let w=0;w<A;w++)for(let C of[-7,-2.35,2.35,7]){let O=E+(w-(A-1)/2)*20.5+C;for(let K of[-1,1]){let q=Bt(s.A,s.B,O+K),J=M*(Pt(q)-1.35),Q=M*(Pt(q)-2.2),bt=new Qt(.07,Math.abs(Q-J));bt.rotateX(-Math.PI/2),bt.rotateY(K*.35),k(e,t.queue,ue(bt,q,0,(J+Q)/2,c+.005))}}}k(e,t.platFace,qt(s,i,r,2,A=>[lt(A,0,M*Pt(A),c),lt(A,0,M*Pt(A),c-.3)],1,!0)),k(e,t.under,qt(s,i,r,2,A=>[lt(A,0,M*Pt(A),c-.3),lt(A,0,M*(Pt(A)-.6),c-.3)],1)),k(e,t.under,qt(s,i,r,2,A=>[lt(A,0,M*(Pt(A)-.6),c-.3),lt(A,0,M*(Pt(A)-.6),ge)],1,!0))}for(let[M,A]of[[i,-1],[r,1]]){let E=Bt(s.A,s.B,M),w=Pt(E)*2;k(e,t.platFace,Mt(E,w,c-ge,.3,A*.15,0,(c+ge)/2));for(let C=-Pt(E)+.2;C<=Pt(E)-.2;C+=1.2)k(e,t.steelLight,Mt(E,.05,1.1,.05,A*-.2,C,c+.55));for(let C of[.5,1.05])k(e,t.steelLight,Mt(E,w-.4,.04,.04,A*-.2,0,c+C))}let d=(i+r)/2,f=i+(s.name==="rapid"?10:6),p=r-4,h=M=>Math.max(2.4,Pt(M)-1.95),m=3.45,x=(M,A)=>{let E=Pt(M)+.45;return c+m+.62+.3*Math.min(1,Math.abs(A)/E)},_=.55,g=.3;for(let M of[-1,1]){let A=(w,C,O=0)=>lt(w,0,M*C,x(w,C)+O);k(e,t.deckUnder,qt(s,f,p,3,w=>[A(w,_),A(w,Pt(w)+.45)],2)),k(e,t.roofTop,qt(s,f,p,3,w=>[A(w,Pt(w)+.45,.12),A(w,_,.12)],3)),k(e,t.fascia,qt(s,f,p,3,w=>[A(w,Pt(w)+.45,.18),A(w,Pt(w)+.45,-.3)],2,!0)),k(e,t.skylight,qt(s,f,p,3,w=>[A(w,_,0),A(w,_,g)],2,!0));for(let w of[C=>Pt(C)-.62,C=>h(C)-.75]){k(e,t.housing,qt(s,f+1,p-1,3,C=>[lt(C,0,M*(w(C)+.1),c+m-.1),lt(C,0,M*(w(C)-.1),c+m-.1)],1)),k(e,t.housing,qt(s,f+1,p-1,3,C=>[lt(C,0,M*(w(C)+.1),c+m-.1),lt(C,0,M*(w(C)+.1),c+m-.02)],1,!0)),k(e,t.lamp,qt(s,f+1,p-1,3,C=>[lt(C,0,M*(w(C)+.06),c+m-.11),lt(C,0,M*(w(C)-.06),c+m-.11)],1,"down"));for(let C=f+2;C<p-1;C+=3){let O=Bt(s.A,s.B,C);k(e,t.steel,Xt(lt(O,0,M*w(O),c+m-.1),lt(O,0,M*w(O),x(O,w(O))),.012,4))}}k(e,t.blueLamp,qt(s,f+3,p-3,3,w=>[lt(w,0,M*(_+.2),x(w,_+.2)-.4),lt(w,0,M*(_+.32),x(w,_+.32)-.4)],1,"down"));let E=w=>h(w)+.45;for(let w of[-.22,.22])k(e,t.steelLight,qt(s,f+1,p-1,3,C=>[lt(C,0,M*(E(C)+w),c+m+.02),lt(C,0,M*(E(C)+w),c+m+.12)],1,!0));for(let w=f+1.2;w<p-1;w+=.5){let C=Bt(s.A,s.B,w);k(e,t.steelLight,Mt(C,.44,.02,.04,0,M*E(C),c+m+.03))}for(let w of[.12,.3,.48,.66,.84,.97]){let C=O=>_+(Pt(O)+.45-_)*w;k(e,t.steel,qt(s,f,p,3,O=>[lt(O,0,M*C(O),x(O,C(O))-.01),lt(O,0,M*C(O),x(O,C(O))-.17)],2,!0)),k(e,t.steel,qt(s,f,p,3,O=>[lt(O,0,M*(C(O)-.05),x(O,C(O))-.17),lt(O,0,M*(C(O)+.05),x(O,C(O))-.17)],2,"down"))}}k(e,t.skylight,qt(s,f,p,3,M=>[lt(M,0,-_,x(M,_)+g),lt(M,0,_,x(M,_)+g)],2)),k(e,t.skylight,qt(s,f,p,3,M=>[lt(M,0,-_,x(M,_)+g-.01),lt(M,0,_,x(M,_)+g-.01)],2,"down"));for(let M=f+.75;M<p;M+=1.5){let A=Bt(s.A,s.B,M);k(e,t.steel,Xt(lt(A,0,-_,x(A,_)+g-.04),lt(A,0,_,x(A,_)+g-.04),.025,4))}{let M=(E,w,C,O,K,q,J,Q)=>{K<C&&([C,O,K,q]=[K,q,C,O]);let bt=Math.hypot(K-C,q-O),F=new ie(bt,J,Q);F.translate(0,-J/2,0),F.rotateZ(Math.atan2(q-O,K-C)),k(e,E,ue(F,w,0,(C+K)/2,(O+q)/2))},A=(i+r)/2;for(let E=A+Math.ceil((f+1-A)/6)*6;E<p-.5;E+=6){let w=Bt(s.A,s.B,E),C=Pt(w)+.45,K=Math.abs(((E-A)%12+12)%12)<.5?.6:.42;for(let q of[-1,1]){let J=x(w,0)-.01,Q=x(w,C)-.01;if(M(t.steel,w,0,J,q*C,Q,K,.025),M(t.steel,w,0,J-K+.02,q*C,Q-K+.02,.03,.28),M(t.steel,w,0,J,q*C,Q,.03,.28),k(e,t.steel,Xt(lt(w,0,q*_,x(w,_)-.02),lt(w,0,q*_,x(w,_)+g),.04,4)),E+6<p){let bt=Bt(s.A,s.B,E+6);k(e,t.steel,Xt(lt(w,0,q*(_+.2),x(w,_+.2)-.2),lt(bt,0,q*(C-.4),x(bt,C-.4)-.2),.03,4)),k(e,t.steel,Xt(lt(bt,0,q*(_+.2),x(bt,_+.2)-.2),lt(w,0,q*(C-.4),x(w,C-.4)-.2),.03,4))}}k(e,t.steel,Xt(lt(w,0,-_,x(w,_)+g),lt(w,0,_,x(w,_)+g),.04,4))}}let b=12,y=Math.ceil((f+2-d)/b),v=Math.floor((p-2-d)/b),T=md(),S=0;for(let M=y;M<=v;M++){let A=d+M*b;if(A>a-1&&A<o+1)continue;let E=Bt(s.A,s.B,A),w=h(E),C=Pt(E)+.45;for(let O of[-1,1]){let K=O*w;if(k(e,t.column,Mt(E,.3,m,.3,0,K,c+m/2)),k(e,t.stripes,Mt(E,.32,.62,.32,0,K,c+2.55)),k(e,t.orange,Mt(E,.32,.38,.32,0,K,c+.55)),k(e,t.steelLight,Mt(E,.5,.12,.5,0,K,c+.06)),ei(...Ni(E,0,K,.3,.3),c-.5,c+3),S%2===0&&k(e,T,ue(new Qt(.26,.39),E,.16,K,c+1.85,0)),S%3===1){let q=new re(.28,.28,.05,20);q.rotateX(Math.PI/2),k(e,t.mirror,ue(q,E,-.2,K+O*.05,c+2.95)),k(e,t.steelLight,Mt(E,.04,.04,.25,-.08,K,c+2.95))}S++}for(let O of[-1,1])k(e,t.steel,Xt(lt(E,0,O*w,c+m-.5),lt(E,0,O*(w-1.1),x(E,w-1.1)-.55),.05,4)),k(e,t.steel,Xt(lt(E,0,O*w,c+m-.5),lt(E,0,O*(w+1.1),x(E,w+1.1)-.55),.05,4));k(e,t.steel,Xt(lt(E,0,-w,c+m),lt(E,0,w,c+m),.08,4))}for(let M of[-1,1])k(e,t.steel,qt(s,f,p,3,A=>[lt(A,0,M*h(A),x(A,h(A))),lt(A,0,M*h(A),c+m-.12)],2,!0)),k(e,t.steel,qt(s,f,p,3,A=>[lt(A,0,M*(h(A)-.12),c+m-.12),lt(A,0,M*(h(A)+.12),c+m-.12)],2,"down"));vd(s,t,e),Md(s,t,e);let P=Zt(s.name.length*7);for(let M of[d-58,d+30,d+54,...s.name==="rapid"?[d-112,d-136]:[]]){if(M<f+4||M>p-4||M>a-6&&M<o+6)continue;let A=Bt(s.A,s.B,M);for(let E of[-1,1]){for(let w=0;w<4;w++){let C=-1.35+w*.9;k(e,t.bench,Mt(A,.42,.05,.46,C,E*.42,c+.43)),k(e,t.bench,Mt(A,.06,.42,.46,C,E*.18,c+.66))}k(e,t.benchFrame,Mt(A,.05,.42,3.6,0,E*.42,c+.21)),ei(...Ni(A,0,E*.42,.9,3.6),c-.5,c+1)}}{let M=s.name==="rapid"?d-82:d+18,A=Bt(s.A,s.B,M);k(e,t.room,Mt(A,2.4,3.4,5.2,0,0,c+1.7)),k(e,t.black,Mt(A,.9,2,.03,-0,0,c+1).translate(0,0,0)),k(e,t.steelLight,Mt(A,2.6,.12,5.4,0,0,c+3.46)),ei(...Ni(A,0,0,2.5,5.3),c-.5,c+3);let E=ue(new ie(.95,1.83,.75),A,4.2,-.6,c+.92,Math.PI/2);k(e,t.vend,E),k(e,t.vend,ue(new ie(.95,1.83,.75),A,5.2,-.6,c+.92,Math.PI/2)),ei(...Ni(A,4.7,-.6,.8,2),c-.5,c+2)}{let M=o+7,A=Bt(s.A,s.B,M);k(e,t.alu,Mt(A,2.2,3.6,2.4,0,0,c+1.8)),k(e,t.glass,Mt(A,1.9,2.6,2.42,0,0,c+1.6)),k(e,t.steelLight,Mt(A,2.4,.25,2.6,0,0,c+3.7)),ei(...Ni(A,0,0,2.3,2.5),c-.5,c+3)}let I=[o+16,a-22,d-56,...s.name==="rapid"?[d-118]:[]].filter(M=>M>f+3&&M<p-3),L=dd(s);for(let M of I){let A=Bt(s.A,s.B,M);k(e,t.black,Mt(A,1.42,.44,.08,0,0,c+2.62));for(let E of[1,-1])k(e,L,ue(new Qt(1.36,.42),A,E*.045,0,c+2.62,E>0?0:Math.PI));for(let E of[-.55,.55])k(e,t.steelLight,Xt(lt(A,0,E,c+2.84),lt(A,0,E,x(A,E)-.02),.015,4))}for(let[M,A,E]of[[-1,s.tracks[0],s.dest[0]],[1,s.tracks[1],s.dest[1]]]){let w=fd(s,A,E);for(let K of I){let q=Bt(s.A,s.B,K),J=M*h(q);k(e,t.black,Mt(q,3.1,1.1,.16,0,J,c+2.72)),k(e,w,ue(new Qt(3,1.03),q,.085,J,c+2.72,0)),k(e,w,ue(new Qt(3,1.03),q,-.085,J,c+2.72,Math.PI));for(let Q of[-1.2,1.2])k(e,t.steelLight,Xt(lt(q,0,J+Q,c+3.27),lt(q,0,J+Q,c+m-.12),.025,4))}let C=pd(s,A);for(let K=d-100;K<p-4;K+=24){if(K<f+4||K>a-3&&K<o+3)continue;let q=Bt(s.A,s.B,K),J=M*(Pt(q)-.95);k(e,t.black,Mt(q,.5,.62,.05,0,J,c+2.72));for(let Q of[1,-1])k(e,C,ue(new Qt(.46,.58),q,Q*.03,J,c+2.72,Q>0?0:Math.PI));k(e,t.steelLight,Xt(lt(q,0,J,c+3.03),lt(q,0,J,x(q,Math.abs(J))-.02),.015,4))}let O=hd(s,M<0?1:-1);for(let K of[d-48,d+42,...s.name==="rapid"?[d-110]:[]]){let q=Bt(s.A,s.B,K),J=M*(Pt(q)-1.75);k(e,t.black,Mt(q,.08,.72,2,0,J,c+2.6)),k(e,O,ue(new Qt(1.94,.62),q,0,J+M*.045,c+2.6,M<0?Math.PI/2:-Math.PI/2));for(let Q of[-.8,.8])k(e,t.steelLight,Xt(lt(q,Q,J,c+2.95),lt(q,Q,J,c+m),.02,4))}}let R=s.doors==="panel"?.75:.7;for(let M=i+.3;M<r-.3;M+=4){let A=M,E=Math.min(r-.3,M+4),w=Bt(s.A,s.B,(A+E)/2),C=Pt(w)-R,O=me(w.x,w.z),K=q=>O.v+q*(w.nx*yd()+w.nz*bd());if(E>a&&A<o){an(K(-C),A,K(-l-.15),E,c),an(K(l+.15),A,K(C),E,c),E>o&&an(K(-l-.15),Math.max(A,o-.85),K(l+.15),E,c),A<a&&an(K(-l-.15),A,K(l+.15),a,c);continue}an(K(-C),A,K(C),E,c)}}var yd=()=>He.x,bd=()=>He.z;function Ni(s,t,e,n,i){let r=lt(s,t,e,0),a=me(r.x,r.z);return[a.v-n/2,a.u-i/2,a.v+n/2,a.u+i/2]}function vd(s,t,e){let n=(s.u0+s.u1)/2,i=s.cars,r=[-7,-2.35,2.35,7],a=2.8,o=[];for(let f=0;f<i;f++)for(let p of r)o.push(n+(f-(i-1)/2)*20.5+p);let l=new Map,c=f=>{let p=Math.max(1,Math.min(i,Math.round((f-n)/20.5+(i-1)/2)+1)),h=l.get(p);return h||(h=gd(p),l.set(p,h)),h},u=xd(),d=(f,p,h,m,x,_)=>{let g=Bt(s.A,s.B,(f+p)/2),b=p-f,y=x-m,v=Nt+(m+x)/2,T=b*.56,S=y*.5,P=Nt+m+y*.6;k(e,u,Mt(g,_,y,(b-T)/2,-(b+T)/4,h,v)),k(e,u,Mt(g,_,y,(b-T)/2,(b+T)/4,h,v)),k(e,u,Mt(g,_,P-S/2-Nt-m,T,0,h,Nt+m+(P-S/2-Nt-m)/2)),k(e,u,Mt(g,_,Nt+x-(P+S/2),T,0,h,(P+S/2+Nt+x)/2)),k(e,t.black,Mt(g,_+.004,.025,T,0,h,P+S/2)),k(e,t.black,Mt(g,_+.004,.025,T,0,h,P-S/2)),k(e,t.black,Mt(g,_+.004,S,.025,-T/2,h,P)),k(e,t.black,Mt(g,_+.004,S,.025,T/2,h,P)),k(e,t.pdGlass,Mt(g,.012,S,T,0,h,P))};for(let f of[-1,1]){let p=m=>f*(Pt(m)-.42);for(let m of o){let x=Bt(s.A,s.B,m),_=p(x);if(s.doors==="panel"){for(let g of[-.7,.7])d(m+g-.68,m+g+.68,_,.04,1.24,.04);k(e,t.black,Mt(x,.05,1.2,.02,0,_,Nt+.64))}else for(let g of[-.7,.7]){for(let b of[.2,.62,1.04,1.28])k(e,t.alu,Mt(x,.04,.04,1.34,g,_,Nt+b));for(let b of[-.66,.66])k(e,t.alu,Mt(x,.045,1.1,.045,g+b,_,Nt+.73))}}let h=[s.u0+1.5,...o.flatMap(m=>[m-a/2,m+a/2]),s.u1-1.5];for(let m=0;m+1<h.length;m+=2){let x=h[m],_=h[m+1];if(!(_-x<.3))if(s.doors==="panel"){let g=_-x>3.6?[[x,x+1.55],[_-1.55,_]]:[[x,_]];for(let[b,y]of g){let v=Bt(s.A,s.B,(b+y)/2),T=p(v),S=c((b+y)/2);k(e,t.pdWhite,Mt(v,.34,1.3,y-b,0,T,Nt+.65));for(let P of[-1,1])k(e,S,ue(new Qt(y-b,1.28),v,0,T+P*.172,Nt+.65,P>0?Math.PI/2:-Math.PI/2));k(e,t.pdCap,Mt(v,.37,.04,y-b+.02,0,T,Nt+1.32)),k(e,t.black,Mt(v,.35,.05,y-b-.02,0,T,Nt+.025))}if(_-x>3.6)for(let b=x+1.55;b<_-1.55-.05;b+=2.2){let y=Math.min(_-1.55,b+2.2),v=Bt(s.A,s.B,(b+y)/2),T=p(v);d(b+.02,y-.02,T,.06,1.24,.07)}}else{let g=Bt(s.A,s.B,x),b=Bt(s.A,s.B,_);for(let[v,T]of[[g,0],[b,0]])k(e,t.alu,Mt(v,.14,1.38,.14,T,p(v),Nt+.69));let y=Math.max(1,Math.round((_-x)/2));for(let v=0;v<y;v++){let T=x+(_-x)*v/y,S=x+(_-x)*(v+1)/y,P=Bt(s.A,s.B,(T+S)/2),I=p(P);for(let L of[.25,.7,1.15])k(e,t.alu,Mt(P,.04,.04,S-T,0,I,Nt+L));k(e,t.pdGrey,Mt(P,.1,.06,S-T,0,I,Nt+1.36)),v>0&&k(e,t.alu,Mt(P,.06,1.34,.06,-(S-T)/2,I,Nt+.67))}}}}}function Md(s,t,e){let[n,i]=To,r=2.35,a=Bt(s.A,s.B,(n+i)/2),o=i-n,l=Nt-Se,c=Math.round(l/.165),u=o-1.6,d=u/c;for(let b=0;b<c;b++){let y=o/2-.8-(b+.5)*d,v=Nt-(b+1)*(l/c);k(e,t.stairStep,Mt(a,r+.8,l/c,d,y,(-r+.8)/2,v+l/c/2)),k(e,t.nosing,Mt(a,r+.8,.012,.05,y+d/2-.03,(-r+.8)/2,v+l/c+.006))}{let b=o/2-.8,y=b-u,v=lt(a,b,1.6,Nt),T=lt(a,y,1.6,Se),S=new ie(1.25,.4,Math.hypot(u,l));S.rotateX(Math.atan2(l,u));let P=ue(S,a,(b+y)/2,1.6,(Nt+Se)/2);k(e,t.escal,P);for(let I of[.95,2.25]){let L=new ie(.03,.9,Math.hypot(u,l));L.rotateX(Math.atan2(l,u)),k(e,t.glassRail,ue(L,a,(b+y)/2,I,(Nt+Se)/2+.6))}}for(let b of[-1,1])k(e,t.platFace,Mt(a,.2,Nt-Se+1.2,o,0,b*(r+.1),(Nt+Se)/2-.6)),k(e,t.glassRail,Mt(a,.03,1,o,0,b*(r+.05),Nt+.55)),k(e,t.alu,Mt(a,.06,.06,o,0,b*(r+.05),Nt+1.08));k(e,t.glassRail,Mt(a,r*2,1,.03,-o/2,0,Nt+.55)),k(e,t.alu,Mt(a,r*2,.06,.06,-o/2,0,Nt+1.08));let f=Bt(s.A,s.B,n-6);k(e,t.tile,Mt(f,14,.1,26,0,0,Se-.05)),k(e,t.ceiling,Mt(f,14,.1,26,0,0,ge-1.3));for(let b of[-1,1])k(e,t.ceiling,Mt(f,.2,ge-1.3-Se,26,0,b*7,(ge-1.3+Se)/2));k(e,t.ceiling,Mt(f,14,ge-1.3-Se,.2,-13,0,(ge-1.3+Se)/2));for(let b=-10;b<=10;b+=4)for(let y of[-4,0,4]){let v=new re(.3,.3,.04,16);k(e,t.lamp,ue(v,f,b,y,ge-1.37))}let p=me(a.x,a.z),h=p.v+(-r+.1)*yl(a),m=p.v+.7*yl(a),x=p.u+(o/2-.8)*bl(a),_=p.u+(o/2-.8-u)*bl(a);nl(Math.min(h,m),Math.max(h,m),x,_,Nt,Se);let g=me(f.x,f.z);an(g.v-6.5,g.u-12.5,g.v+6.5,_+.5,Se)}var yl=s=>s.nx*He.x+s.nz*He.z,bl=s=>s.dx*vl().x+s.dz*vl().z,vl=()=>Ie;function Ml(s){let t=new ne,e=new Map,n=ud(),[i,r,a,o]=s.tracks,l=[{name:"local",A:i,B:r,u0:Mn[0],u1:Mn[1],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:a,B:o,u0:un[0],u1:un[1],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let c of l)_d(c,n,e,t);return Zr(t,e),t.traverse(c=>{c instanceof kt&&(c.castShadow=!0,c.receiveShadow=!0)}),t}var Co=["flats","office","tile","panel","old","hotel","grid","band"],Sl={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Sd={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},_t=512,ot=_t/4;function Tl(s,t){let e=document.createElement("canvas");e.width=e.height=_t;let n=document.createElement("canvas");n.width=n.height=_t;let i=e.getContext("2d"),r=n.getContext("2d"),a=Zt(t);r.fillStyle="#fff",r.fillRect(0,0,_t,_t);let o=(h,m,x,_)=>{let g=a(),b=i.createLinearGradient(0,m,0,m+_);b.addColorStop(0,`rgb(${120+g*30|0},${130+g*30|0},${140+g*28|0})`),b.addColorStop(1,`rgb(${92+g*26|0},${100+g*26|0},${108+g*24|0})`),i.fillStyle=b,i.fillRect(h,m,x,_),a()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+a()*.3})`,i.fillRect(h,m,x,_*(.15+a()*.5))),r.fillStyle="#000",r.fillRect(h,m,x,_)},l=(h,m,x,_,g)=>{i.fillStyle=g,i.fillRect(h,m,x,_),r.fillStyle="#fff",r.fillRect(h,m,x,_)},c=(h,m)=>{for(let x=0;x<h;x++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*m})`,i.fillRect(a()*_t,a()*_t,2,2)},u=a()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,_t,_t),c(1200,.03);let h=t%2===0;for(let m=0;m<4;m++){let x=m*ot;i.fillStyle="#7d8288",i.fillRect(0,x+8,_t,ot-44);for(let _=0;_<4;_++){let g=_*ot;o(g+12,x+14,ot-24,ot-62),l(g+ot/2-2,x+14,4,ot-62,u),l(g+12,x+12,ot-24,3,u),l(g,x+8,7,ot-40,"#d9d6ce")}if(h){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,x+ot-38,_t,32);for(let _=0;_<8;_++)i.fillStyle="#c8ccd0",i.fillRect(_*ot/2,x+ot-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,x+ot-40,_t,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,x+ot-38,_t,32),i.fillStyle="rgba(0,0,0,.06)";for(let _=0;_<4;_++)i.fillRect(_*ot,x+ot-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,x+ot-38,_t,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,x+ot-5,_t,5);for(let _=0;_<4;_++)a()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(_*ot+ot-48,x+ot-60,34,22),i.fillStyle="#9a9892",i.fillRect(_*ot+ot-44,x+ot-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,_t,_t),c(1e3,.03);for(let h=0;h<4;h++){let m=h*ot,x=m+ot*.3,_=ot*.5;for(let g=0;g<16;g++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(g*ot/4,m,1.5,x-m-4),i.fillRect(g*ot/4,x+_+4,1.5,m+ot-x-_-4);l(0,x-4,_t,_+8,u);for(let g=0;g<8;g++)o(g*ot/2+3,x+2,ot/2-6,_-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,x-4,_t,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,x+_+4,_t,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,_t,_t);for(let h=0;h<_t;h+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,h,_t,1);for(let h=0;h<_t;h+=4)for(let m=h/4%2*5;m<_t;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,h,1,4);for(let h=0;h<3e3;h++){let m=a();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${a()*.06})`,i.fillRect(a()*_t,(a()*_t/4|0)*4,9,3)}for(let h=0;h<4;h++){let m=h*ot,x=m+ot*.26,_=ot*.5;for(let g=0;g<4;g++){let b=ot*.7,y=g*ot+(ot-b)/2;l(y-4,x-4,b+8,_+8,u),o(y,x,b/2-2,_*.78),o(y+b/2+2,x,b/2-2,_*.78),o(y,x+_*.82,b,_*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(y,x,b,5),i.fillStyle="#c8bca6",i.fillRect(y-8,x+_+4,b+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,_t,_t),c(1500,.035);for(let h=0;h<_t;h+=ot/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(h,0,1.5,_t);for(let h=0;h<_t;h+=ot/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,h,_t,1.5);for(let h=0;h<4;h++){let m=h*ot;for(let x=0;x<4;x++){let _=1+(a()<.6?1:0);for(let g=0;g<_;g++){let b=ot*(.14+a()*.06),y=x*ot+ot*(_===1?.43:.18+g*.46)+(a()-.5)*6,v=m+ot*.16,T=ot*.68;l(y-3,v-3,b+6,T+6,u),o(y,v,b,T),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(y,v,b,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,_t,_t),c(2500,.05);for(let h=0;h<4;h++){let m=h*ot;for(let x=0;x<4;x++){if(a()<.08)continue;let _=ot*(.5+a()*.15),g=x*ot+(ot-_)/2,b=m+ot*.24,y=ot*.48;if(l(g-4,b-4,_+8,y+8,u),o(g,b,_/2-1.5,y),o(g+_/2+1.5,b,_/2-1.5,y),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(g,b,_,y*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(g-6,b+y+4,_+12,4),a()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(g+_+8,b+y*.55,30,20),i.fillStyle="#8a8985",i.fillRect(g+_+10,b+y*.55+4,12,12)),a()<.35){let v=i.createLinearGradient(0,b+y,0,b+y+44);v.addColorStop(0,"rgba(70,66,60,.16)"),v.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=v,i.fillRect(g+a()*_,b+y+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+ot-5,_t,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,_t,_t),c(900,.025);for(let h=0;h<4;h++){let m=h*ot;for(let x=0;x<4;x++){let _=ot*.42,g=x*ot+(ot-_)/2,b=m+ot*.3,y=ot*.42;l(g-3,b-3,_+6,y+6,"#c0c2c4"),o(g,b,_,y),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(g,b,_,5),i.fillRect(g,b,4,y)}}for(let h=0;h<=4;h+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(h*ot-3,0,6,_t)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,_t,_t),c(1200,.04);for(let h=0;h<4;h++)for(let m=0;m<4;m++){let x=m*ot,_=h*ot;o(x+16,_+14,ot-32,ot-40),l(x+ot/2-2,_+14,4,ot-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(x+16,_+14,ot-32,6),i.fillRect(x+16,_+14,5,ot-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(x+12,_+ot-26,ot-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,_t,_t),c(800,.025);for(let h=0;h<4;h++){let m=h*ot,x=m+ot*.22,_=ot*.6;for(let g=0;g<12;g++)o(g*_t/12+2,x,_t/12-4,_);for(let g=0;g<=12;g++)l(g*_t/12-2,x,4,_,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,x,_t,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+ot-14,_t,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+ot-4,_t,4)}}$t(i,_t,_t,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let d=i.getImageData(0,0,_t,_t),f=r.getImageData(0,0,_t,_t).data;for(let h=0;h<_t*_t;h++)d.data[h*4+3]=128+(f[h*4]>>1);i.putImageData(d,0,0);let p=new Re(e);return p.colorSpace=zt,p.wrapS=p.wrapT=xe,p.anisotropy=8,p.name="win:"+s+t,p.premultiplyAlpha=!1,p}function wl(s){let t=Sd[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function Al(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var rt=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Po(s,t,e,n,i){let r=s.slice(0,-1),a=[],o=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<r.length;l++){let c=r[l],u=r[(l+1)%r.length],d=o(c),f=o(u);if(d>=0&&a.push(c),d>=0!=f>=0){let p=d/(d-f);a.push([c[0]+(u[0]-c[0])*p,c[1]+(u[1]-c[1])*p])}}return a.length<3?null:(a.push(a[0]),a)}function Td(s,t){let e=s.g,n=1e9,i=-1e9;for(let u of e){let d=u[0]*t.tx+u[1]*t.tz;n=Math.min(n,d),i=Math.max(i,d)}if(i-n<8.5)return[s];let r=(()=>{let u=7,d=s.key??String(s.id);for(let f=0;f<d.length;f++)u=u*31+d.charCodeAt(f)|0;return u})(),a=[n],o=n,l=0;for(;;){let u=4.5+3*rt(r*.013,l++,140);if(o+u>i-4)break;o+=u,a.push(o)}a.push(i);let c=[];for(let u=0;u<a.length-1;u++){let d=e;if(d=Po(d,t.tx*a[u],t.tz*a[u],t.tx,t.tz),!d||(d=Po(d,t.tx*a[u+1],t.tz*a[u+1],-t.tx,-t.tz),!d))continue;let f=rt(r*.017,u,141),p=3.05,h=s.h??10,m=Math.max(6.6,Math.min(h+3.2,h+(f<.3?-p:f<.75?0:f<.92?p:-2*p)));c.push({...s,key:(s.key??"o"+s.id)+"#"+u,g:d,h:m})}return c}function wd(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Zt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let a=0;a<8;a++){let o=a*64;t.fillStyle=n[a],t.fillRect(o+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(o+4,3,56,250);let l=a===0||a===5||a===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let c=18;c<236;c+=30){let u=3+Math.floor(e()*4);for(let d=0;d<u;d++)e()<.5?t.fillRect(o+14+e()*24,c+e()*18,14+e()*14,3):t.fillRect(o+16+e()*28,c+e()*6,3,10+e()*14)}}let i=new Re(s);i.colorSpace=zt;let r=new se({map:i,roughness:.6,side:Ne});return r.userData.weather=.15,r}function Ad(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=Zt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],a=c=>(2-c)*128;{let c=a(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=r[Math.floor(i()*r.length)];n.fillStyle=f,n.fillRect(d+2,c+2,124,22),n.fillStyle=f==="#f2f0ea"||f==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let h=0;h<5+i()*4;h++)n.fillRect(d+10+h*12+i()*3,c+7,8,3),n.fillRect(d+12+h*12,c+9+i()*4,3,8);let p=n.createLinearGradient(0,c+30,0,c+128);p.addColorStop(0,"#8c867a"),p.addColorStop(1,"#5a564e"),n.fillStyle=p,n.fillRect(d+6,c+34,116,90);for(let h=0;h<14;h++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(d+10+i()*100,c+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),i()<.5){n.fillStyle=f;for(let h=0;h<8;h++)n.fillStyle=h%2?f:"#f2f0ea",n.fillRect(d+6+h*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=a(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,f=n.createLinearGradient(0,c+10,0,c+128);f.addColorStop(0,"#5a5e60"),f.addColorStop(.5,"#8a8274"),f.addColorStop(1,"#4a4844"),n.fillStyle=f,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(d+8+i()*20,c+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=a(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=i();if(f<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let p=c+20;p<c+128;p+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,p,116,1.5)}else if(f<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let p=0;p<6;p++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(d+35+p%3*8,c+48+Math.floor(p/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let o=new Re(e);o.colorSpace=zt,o.wrapS=xe,o.anisotropy=8;let l=new se({map:o,roughness:.3,metalness:.05,emissive:new St(.2,.18,.15),emissiveMap:o});return l.name="lobby",l.userData.weather=0,l}function Ed(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=Zt(t),a=512,o=512,l=o/4,c=()=>{let d=r();return d<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,a,o);for(let d=0;d<4;d++)for(let f=0;f<8;f++){let p=f*a/8,h=d*l,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(p+2,h+3,a/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(p+2,h+3,a/8-4,(l-6)*(.3+r()*.5)))}for(let d=0;d<4;d++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,d*l+l-9,a,7);for(let d=0;d<=8;d++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(d*a/8-1,0,2,o)}else if(s==="wood"){let d=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,a,o),d)for(let f=0;f<a;f+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f,0,2,o),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(f+3,0,1,o);else for(let f=0;f<2500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*a,r()*o,3,3);for(let f=0;f<4;f++){let p=f*l;for(let h=0;h<4;h++){let m=h*a/4,x=r();if(x<.35){let _=a/4*.6,g=m+(a/4-_)/2,b=p+l*.3,y=l*.35;i.fillStyle="#b4b6b4",i.fillRect(g-3,b-3,_+6,y+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(g,b,_,y),i.fillStyle="#a2a4a2",i.fillRect(g+_/2-1.5,b,3,y);for(let T=g+6;T<g+_;T+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(T,b,1.5,y);let v=i.createLinearGradient(0,b+y,0,b+y+50);v.addColorStop(0,"rgba(60,56,50,.22)"),v.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=v,i.fillRect(g+r()*_,b+y+4,3,50)}else if(x<.6){let _=a/4*.7,g=m+(a/4-_)/2,b=p+l*.12,y=l*.72;i.fillStyle="#a8aaa8",i.fillRect(g-3,b-3,_+6,y+6),i.fillStyle="#6e767c",i.fillRect(g,b,_,y),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(g,b,_*.5,y)),i.fillStyle="#9a9c9a",i.fillRect(g+_/2-1.5,b,3,y)}else x<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+a/8-8,p+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,p+l-4,a,4)}$t(i,a,o,{streaks:.35,stains:.22,cracks:d?0:.15,seed:t+3})}else{let d=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=d,i.fillRect(0,0,a,o),s==="tile"||s==="old")for(let f=0;f<o;f+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,f,a,1);for(let f=0;f<1500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*a,r()*o,2,2);for(let f=0;f<4;f++){let p=f*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,p+6,a,l-40);for(let h=0;h<4;h++){let m=h*a/4;i.fillStyle=c(),i.fillRect(m+14,p+12,a/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+a/8-2,p+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,p+12,(a/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,p+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,p+l-36,a,32);for(let h=0;h<8;h++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(h*a/8,p+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,p+l-38,a,4)}else i.fillStyle="#f0eee8",i.fillRect(0,p+l-36,a,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,p+l-36,a,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,p+l-4,a,4);for(let h=0;h<4;h++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(h*a/4+a/4-46,p+l-58,34,22))}else if(s==="office"){let h=p+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,h-3,a,m+6);for(let x=0;x<16;x++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(x*a/16,p,1.5,h-p-3),i.fillRect(x*a/16,h+m+3,1.5,p+l-h-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p+(h-p)*.5,a,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,h-3,a,8);for(let x=0;x<8;x++)i.fillStyle=c(),i.fillRect(x*a/8+3,h+5,a/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(x*a/8+3,h,a/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,h,a,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,p+l-5,a,5)}else{for(let h=0;h<4;h++){if(s==="old"&&r()<.1)continue;let m=a/4*.58,x=h*a/4+(a/4-m)/2,_=p+l*.24,g=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(x-4,_-4,m+8,g+8),i.fillStyle=c(),i.fillRect(x,_,m,g),i.fillStyle="#b9bcba",i.fillRect(x+m/2-2,_,4,g),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(x,_,m,g*.16),i.fillRect(x,_,m*.06,g),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(x-5,_+g+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(x,_,m,g*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(x+m+8,_+g*.55,30,20),i.fillStyle="#8a8985",i.fillRect(x+m+10,_+g*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(x+m+8,_+g*.2,26,g*.7);for(let b=0;b<g*.7;b+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(x+m+8,_+g*.2+b,26,2)}if(s==="old"&&r()<.3){let b=i.createLinearGradient(0,_+g,0,_+g+40);b.addColorStop(0,"rgba(70,68,64,.12)"),b.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=b,i.fillRect(x+r()*m,_+g+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,p+l-5,a,5)}}$t(i,a,o,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let u=new Re(n);return u.colorSpace=zt,u.wrapS=u.wrapT=xe,u.anisotropy=8,u}var Rd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},El=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Cd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Rl(s,t,e,n){let i={};for(let g of["glass","wood",...Co])for(let b=0;b<3;b++)i[g+b]=[];let r=[],a=[],o=[],l=[],c=[],u=s.filter(g=>g.part),d=new Set,f=(g,b)=>{let y=!1;for(let v=0,T=b.length-1;v<b.length;T=v++){let S=b[v],P=b[T];S[1]>g[1]!=P[1]>g[1]&&g[0]<(P[0]-S[0])*(g[1]-S[1])/(P[1]-S[1])+S[0]&&(y=!y)}return y};for(let g of u){let b=0,y=0;for(let v of g.g)b+=v[0],y+=v[1];b/=g.g.length,y/=g.g.length;for(let v of s)!v.part&&Math.abs(v.g[0][0]-b)<300&&Math.abs(v.g[0][1]-y)<300&&f([b,y],v.g)&&d.add(v.id)}if(n.riverside){let g=[];for(let b of s){if(b.part||b.key==="13105-bldg-35587"){g.push(b);continue}let y=0,v=0;for(let S of b.g)y+=S[0],v+=S[1];y/=b.g.length,v/=b.g.length;let T=n.riverside(y,v);T&&(b.h??0)<20?g.push(...Td(b,T)):g.push(b)}s=g}let p=new St,h=0;for(let g of s){if(!g.part&&d.has(g.id))continue;let b=g.g;if(b.length<4)continue;let y=0,v=0;for(let z of b)y+=z[0],v+=z[1];y/=b.length,v/=b.length;let T=Math.hypot(y,v);if(T>n.radius||!n.keep(y,v)||e(y,v))continue;let S=Math.abs(Al(b));if(S<8)continue;let P=b.map(z=>t.height(z[0],z[1])).sort((z,G)=>z-G),I=P[Math.floor(P.length/4)],L=g.key?(()=>{let z=7;for(let G=0;G<g.key.length;G++)z=z*31+g.key.charCodeAt(G)|0;return z})():0,R=g.key?L*.0137:y,M=g.key?L*.0071:v,A=rt(R,M),E=g.h??(g.lv?g.lv*3.35+1.2:0);E||(E=(S<60?2+Math.floor(A*3):S<250?3+Math.floor(A*5):S<900?5+Math.floor(A*6):6+Math.floor(A*7))*3.3+1);let w=g.mh??(g.ml?g.ml*3.35:0);if(E-w<1)continue;let C=E<20&&S<420?n.riverside?.(y,v)??null:null,O=!!C&&!g.key?.startsWith("13105-bldg-35587"),K=rt(R,M,142)<.42?"old":rt(R,M,143)<.4?"tile":rt(R,M,144)<.6||E>10.5?"flats":"wood";O&&K==="wood"&&(E=Math.min(10,Math.max(6,E)));let J=g.key==="13101-bldg-7903",Q=z=>{let G=0;for(let[U,N]of z)if(G+=N,A<G)return U;return z[z.length-1][0]},bt=g.key?Cd[g.key]:void 0,F=bt?.kind??(J?"office":O?K:E>55||E>35&&S>1500?"glass":E>24?Q([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):S<200?Q([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):Q([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),H=b.slice(0,-1);Al(b)<0&&(H=[...H].reverse());let Gt=Math.floor(rt(R,M,8)*3),be=F==="glass"?[1.6,3.9]:F==="wood"?[2.6,3.1]:Sl[F],Kt=be[1]*(F==="glass"?1:.96+.08*rt(R,M,6)),te=be[0]*(F==="glass"?1:.92+.16*rt(R,M,5)),jt=Math.floor(rt(R,M,4)*4)/4,le=Rd[F],Oe=le[Math.floor(rt(R,M,2)*le.length)],he={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};F==="glass"&&g.key&&he[g.key]!==void 0&&(Oe=he[g.key]),bt?.tone!==void 0&&(Oe=bt.tone),O&&(Oe=El[Math.floor(rt(R,M,145)*El.length)]),J&&(Oe=15131870),p.setHex(Oe).lerp(new St(11052188),.1*rt(R,M,3)),F!=="glass"&&!O&&bt?.tone===void 0&&!J&&p.multiplyScalar(.86+.08*rt(R,M,171)),F==="wood"&&p.lerp(new St(9078139),.12+.2*rt(R,M,3));let Te=new St(F==="glass"?5593178:7828332).multiplyScalar(.8+.3*rt(y,v,4)),X=I+E,dt=I+w-(w>0?0:.5),ht=(z,G,U)=>{let N=.01+.03*(Math.abs(Math.sin(y*12.7+v*4.3)*9631.7)%1),V=1-N/(Math.sqrt(S)/2),B=z.map(nt=>[y+(nt[0]-y)*V,v+(nt[1]-v)*V]),W=new sn;W.moveTo(B[0][0],-B[0][1]);for(let nt of B.slice(1))W.lineTo(nt[0],-nt[1]);let Y=new xn(W,{depth:U-G,bevelEnabled:!1});Y.rotateX(-Math.PI/2),Y.translate(0,G,0);let $=Y.attributes.position,Z=Y.attributes.normal,tt=Y.attributes.uv;for(let nt=0;nt<$.count;nt++){let Ct=Z.getX(nt),Tt=Z.getZ(nt);if(Math.abs(Z.getY(nt))>.5){tt.setXY(nt,0,0);continue}let ce=Math.abs(Ct)>Math.abs(Tt)?$.getZ(nt)*Math.sign(Ct):-$.getX(nt)*Math.sign(Tt);tt.setXY(nt,ce/(te*4)+jt,($.getY(nt)-I-.8)/(Kt*4))}let et=Y.index?Y.toNonIndexed():Y,pt=et.attributes.position,st=et.attributes.normal,at=et.attributes.uv,ct=[],At=[],vt=[],j=[];for(let nt=0;nt<pt.count;nt+=3){let Ct=st.getY(nt);if(Math.abs(Ct)>.5){if(Ct>0)for(let Tt=0;Tt<3;Tt++)j.push(pt.getX(nt+Tt),pt.getY(nt+Tt),pt.getZ(nt+Tt));continue}for(let Tt=0;Tt<3;Tt++)ct.push(pt.getX(nt+Tt),pt.getY(nt+Tt),pt.getZ(nt+Tt)),At.push(st.getX(nt+Tt),st.getY(nt+Tt),st.getZ(nt+Tt)),vt.push(at.getX(nt+Tt),at.getY(nt+Tt))}let wt=new Ft;wt.setAttribute("position",new gt(ct,3)),wt.setAttribute("normal",new gt(At,3)),wt.setAttribute("uv",new gt(vt,2)),wt.setAttribute("color",new gt(new Float32Array(ct.length).map((nt,Ct)=>[p.r,p.g,p.b][Ct%3]),3)),i[F+Gt].push(wt);let Ot=new Ft;Ot.setAttribute("position",new gt(j,3)),Ot.computeVertexNormals(),Ot.setAttribute("color",new gt(new Float32Array(j.length).map((nt,Ct)=>[Te.r,Te.g,Te.b][Ct%3]),3)),Ot.setAttribute("uv",new gt(new Float32Array(j.length/3*2),2)),l.push(Ot)},yt=O&&F!=="wood"&&E>9&&S>25&&rt(R,M,146)<.5,xt=F!=="glass"&&!O&&E>17&&S>150&&!g.part&&rt(R,M,7)<.45;if(xt){let z=Kt*(1+Math.floor(rt(R,M,9)*2)),G=Math.sqrt(S/Math.PI),U=Math.max(.55,1-1.8/G);ht(H,dt,X-z),ht(H.map(N=>[y+(N[0]-y)*U,v+(N[1]-v)*U]),X-z,X)}else if(yt){let z=1e9;for(let N of H)z=Math.min(z,(N[0]-y)*C.nx+(N[1]-v)*C.nz);let G=1.4+rt(R,M,147)*1.4,U=Po([...H,H[0]],y+C.nx*(z+G),v+C.nz*(z+G),C.nx,C.nz);ht(H,dt,X-Kt),U&&ht(U.slice(0,-1),X-Kt,X)}else ht(H,dt,X);if(F==="wood"){let z=0,G=0;for(let nt=0;nt<H.length;nt++){let Ct=H[nt],Tt=H[(nt+1)%H.length],ce=Math.hypot(Tt[0]-Ct[0],Tt[1]-Ct[1]);ce>G&&(G=ce,z=nt)}let U=H[z],N=H[(z+1)%H.length],V=(N[0]-U[0])/G,B=(N[1]-U[1])/G,W=-B,Y=V,$=1e9,Z=-1e9,tt=1e9,et=-1e9;for(let nt of H){let Ct=(nt[0]-y)*V+(nt[1]-v)*B,Tt=(nt[0]-y)*W+(nt[1]-v)*Y;$=Math.min($,Ct),Z=Math.max(Z,Ct),tt=Math.min(tt,Tt),et=Math.max(et,Tt)}let pt=.35;$-=pt,Z+=pt,tt-=pt,et+=pt;let st=(nt,Ct)=>[y+V*nt[0]+W*nt[1],Ct,v+B*nt[0]+Y*nt[1]],at=rt(R,M,60)<.3,ct=Math.min(2.2,(et-tt)*(at?.18:.3)),At=[],vt=(nt,Ct,Tt)=>{At.push(...nt,...Ct,...Tt,...nt,...Tt,...Ct)},j=X-.1;if(at){let nt=st([$,tt],j),Ct=st([Z,tt],j),Tt=st([Z,et],j+ct),ce=st([$,et],j+ct);vt(nt,Ct,Tt),vt(nt,Tt,ce),vt(st([$,tt],j),st([$,et],j),ce),vt(st([Z,tt],j),Tt,st([Z,et],j)),vt(st([$,et],j),st([Z,et],j),Tt),vt(st([$,et],j),Tt,ce)}else{let nt=(tt+et)/2,Ct=st([$,nt],j+ct),Tt=st([Z,nt],j+ct);vt(st([$,tt],j),st([Z,tt],j),Tt),vt(st([$,tt],j),Tt,Ct),vt(st([Z,et],j),st([$,et],j),Ct),vt(st([Z,et],j),Ct,Tt),vt(st([$,tt],j),Ct,st([$,et],j)),vt(st([Z,tt],j),st([Z,et],j),Tt)}let wt=new Ft;wt.setAttribute("position",new gt(At,3)),wt.computeVertexNormals(),wt.setAttribute("uv",new gt(new Float32Array(At.length/3*2),2));let Ot=new St([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(rt(R,M,61)*8)]).multiplyScalar(.85+.3*rt(R,M,62));wt.setAttribute("color",new gt(new Float32Array(At.length).map((nt,Ct)=>[Ot.r,Ot.g,Ot.b][Ct%3]),3)),o.push(wt)}if(T<380&&F!=="glass"&&!g.part&&E<40&&S>40){let z=-1,G=0;for(let U=0;U<H.length;U++){let N=H[U],V=H[(U+1)%H.length],B=V[0]-N[0],W=V[1]-N[1],Y=Math.hypot(B,W);if(Y<5)continue;let $=W/Y,Z=-B/Y,tt=10-N[0],et=-8-N[1],pt=($*tt+Z*et)/Math.hypot(tt,et);pt>z&&(z=pt,G=U)}if(z>0){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]),B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=(tt,et,pt,st,at,ct,At)=>{let vt=new ie(tt,et,pt);vt.rotateY(Math.atan2(B,W)-Math.PI/2),vt.translate(st,at,ct),vt.deleteAttribute("uv"),vt.setAttribute("uv",new gt(new Float32Array(vt.attributes.position.count*2),2));let j=new St(At);vt.setAttribute("color",new gt(new Float32Array(vt.attributes.position.count*3).map((wt,Ot)=>[j.r,j.g,j.b][Ot%3]),3)),c.push(vt)};for(let tt of[.15+rt(R,M,15)*.2,.6+rt(R,M,16)*.3]){let et=U[0]+B*V*tt+Y*.18,pt=U[1]+W*V*tt+$*.18;Z(.12,E,.12,et,I+E/2,pt,rt(R,M,17)<.5?9211014:7237740)}if(rt(R,M,18)<.4&&E<26){let tt=U[0]+B*(V-1.3)+Y*1,et=U[1]+W*(V-1.3)+$*1,pt=rt(R,M,19)<.5?7305844:9078912,st=Math.max(1,Math.floor(E/3.1));for(let at=1;at<=st;at++){let ct=I+at*3.1;Z(2.4,.12,1.6,tt,ct,et,pt),Z(2.4,1,.06,tt+Y*.8,ct+.55,et+$*.8,pt)}for(let[at,ct]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])Z(.1,E,.1,tt+B*at+Y*ct,I+E/2,et+W*at+$*ct,pt)}}}if(T<500&&!g.part&&w===0&&F!=="wood"&&!O&&g.key!=="13105-bldg-35587"&&S>(F==="old"?40:80)&&E>6)for(let z=0;z<H.length;z++){let G=H[z],U=H[(z+1)%H.length],N=Math.hypot(U[0]-G[0],U[1]-G[1]);if(N<2.5)continue;let V=(U[0]-G[0])/N,B=(U[1]-G[1])/N,W=B,Y=-V,$=F==="glass"?5.5:3.6,Z=(G[0]+U[0])/2+W*.08,tt=(G[1]+U[1])/2+Y*.08,et=new Qt(N,$+.6);et.rotateY(Math.atan2(W,Y)),et.translate(Z,I-.6+($+.6)/2,tt);let pt=F==="glass"||F==="office"||F==="band"||F==="grid"?rt(R,M,80)<.75?1:0:rt(R+z,M,81)<.7?0:rt(R+z,M,82)<.5?2:1,st=et.attributes.uv;for(let at=0;at<st.count;at++)st.setXY(at,st.getX(at)*N/12+rt(R+z,M,83),(pt+st.getY(at))/3);a.push(et.toNonIndexed())}if(T<480&&E<45&&F!=="glass"&&!g.part&&rt(R,M,12)<(F==="old"||F==="tile"?.7:.45)){let z=-1,G=0;for(let U=0;U<H.length;U++){let N=H[U],V=H[(U+1)%H.length],B=V[0]-N[0],W=V[1]-N[1],Y=Math.hypot(B,W);if(Y<4)continue;let $=W/Y,Z=-B/Y,tt=10-N[0],et=-8-N[1],pt=($*tt+Z*et)/Math.hypot(tt,et);pt>z&&(z=pt,G=U)}if(z>.2){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]),B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=Math.min(E-5,3+rt(R,M,13)*5),tt=I+3.2+Z/2,et=U[0]+B*.7+Y*.55,pt=U[1]+W*.7+$*.55,st=new Qt(.9,Z);st.rotateY(Math.atan2(B,W)),st.translate(et,tt,pt);let at=Math.floor(rt(R,M,14)*8),ct=st.attributes.uv;for(let At=0;At<ct.count;At++)ct.setXY(At,(at+ct.getX(At))/8,ct.getY(At));r.push(st.toNonIndexed())}}if(T<420&&E>10&&E<50&&F!=="glass"&&F!=="wood"&&!g.part&&(rt(R,M,90)<.35||g.key==="13105-bldg-35587")){let z=-1,G=0;for(let U=0;U<H.length;U++){let N=H[U],V=H[(U+1)%H.length],B=V[0]-N[0],W=V[1]-N[1],Y=Math.hypot(B,W);if(Y<6)continue;let $=W/Y,Z=-B/Y,tt=10-N[0],et=-8-N[1],pt=($*tt+Z*et)/Math.hypot(tt,et);pt>z&&(z=pt,G=U)}if(z>.3){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]),B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=Math.min(V*.5,3+rt(R,M,91)*4),tt=1.1,et=V*(.3+.4*rt(R,M,92)),pt=new Qt(tt,Z);pt.rotateZ(Math.PI/2),pt.rotateY(Math.atan2(Y,$)),pt.translate(U[0]+B*et+Y*.12,X-1.6,U[1]+W*et+$*.12);let st=g.key==="13105-bldg-35587"?0:Math.floor(rt(R,M,93)*8),at=pt.attributes.uv;for(let ct=0;ct<at.count;ct++)at.setXY(ct,(st+at.getX(ct))/8,at.getY(ct));r.push(pt.toNonIndexed())}}if(T<450&&S>40&&!g.part){let z=Math.min(10,2+Math.floor(S/90));for(let G=0;G<z;G++){let U=H[Math.floor(rt(y,v,10+G)*H.length)],N=.25+.5*rt(y,v,20+G),V=y+(U[0]-y)*N,B=v+(U[1]-v)*N,W=G===0&&S>200,Y=W?3+rt(y,v,30)*4:.8+rt(y,v,31+G)*1.2,$=W?2.4+rt(y,v,32)*1.5:.7+rt(y,v,33+G)*.6,Z=new ie(Y,$,W?Y*.8:Y*.6);Z.rotateY(rt(y,v,34)*3),Z.translate(V,X+$/2,B);let tt=new St(W?10525844:12763320).multiplyScalar(.85+.2*rt(y,v,35+G));Z.deleteAttribute("uv"),Z.setAttribute("uv",new gt(new Float32Array(Z.attributes.position.count*2),2)),Z.setAttribute("color",new gt(new Float32Array(Z.attributes.position.count*3).map((et,pt)=>[tt.r,tt.g,tt.b][pt%3]),3)),c.push(Z)}}let it=(z,G,U,N,V,B,W,Y)=>{let $=new ie(z,G,U);$.rotateY(W),$.translate(N,V,B),$.deleteAttribute("uv"),$.setAttribute("uv",new gt(new Float32Array($.attributes.position.count*2),2));let Z=Y instanceof St?Y:new St(Y);$.setAttribute("color",new gt(new Float32Array($.attributes.position.count*3).map((tt,et)=>[Z.r,Z.g,Z.b][et%3]),3)),c.push($)},Rt=(z,G,U,N,V,B)=>{let W=new re(z,z,G,10);W.translate(U,N,V),W.deleteAttribute("uv"),W.setAttribute("uv",new gt(new Float32Array(W.attributes.position.count*2),2));let Y=new St(B);W.setAttribute("color",new gt(new Float32Array(W.attributes.position.count*3).map(($,Z)=>[Y.r,Y.g,Y.b][Z%3]),3)),c.push(W.toNonIndexed())};if((T<450||F==="glass"&&T<900)&&!g.part){let z=xt?H.map(N=>{let V=Math.sqrt(S/Math.PI),B=Math.max(.55,1-1.8/V);return[y+(N[0]-y)*B,v+(N[1]-v)*B]}):H,G=F==="glass"?new St(6975604):p.clone().multiplyScalar(.9),U=F==="glass"?2.2:.9+.4*rt(R,M,40);for(let N=0;N<z.length;N++){let V=z[N],B=z[(N+1)%z.length],W=Math.hypot(B[0]-V[0],B[1]-V[1]);W<.5||it(W+.2,U,.22,(V[0]+B[0])/2,X+U/2,(V[1]+B[1])/2,Math.atan2(B[0]-V[0],B[1]-V[1])+Math.PI/2,G)}if(F!=="glass"&&S>40&&S<500&&rt(R,M,41)<.4){let N=y+(rt(R,M,42)-.5)*2,V=v+(rt(R,M,43)-.5)*2;Rt(.85,1.5,N,X+1.2+.75,V,12105390);for(let[B,W]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])it(.1,1.2,.1,N+B,X+.6,V+W,0,7105640)}if(E>24&&rt(R,M,44)<.35){let N=y+(rt(R,M,45)-.5)*3,V=v+(rt(R,M,46)-.5)*3,B=3+rt(R,M,47)*6;Rt(.05,B,N,X+B/2,V,9079430)}if(F!=="glass"&&T<600&&E<40&&rt(R,M,48)<.2){let N=rt(R,M,49)*3;it(5.5,2.4,.15,y,X+2.6,v,N,[15263456,12073518,2775690][Math.floor(rt(R,M,50)*3)]);for(let V of[-2.2,0,2.2])it(.12,1.4,.12,y+Math.cos(N)*V,X+.7,v-Math.sin(N)*V,N,5921366)}}if(bt?.fins!==void 0)for(let z=0;z<H.length;z++){let G=H[z],U=H[(z+1)%H.length],N=Math.hypot(U[0]-G[0],U[1]-G[1]);if(N<3)continue;let V=(U[0]-G[0])/N,B=(U[1]-G[1])/N,W=B,Y=-V,$=Math.atan2(V,B)-Math.PI/2;for(let Z=.75;Z<N-.3;Z+=1.5)it(.12,E,.55,G[0]+V*Z+W*.28,I+E/2,G[1]+B*Z+Y*.28,$,bt.fins)}if(g.key==="13101-bldg-9348"){let z=Math.min(9,Math.sqrt(S)*.5),G=9,U=5921886;for(let[N,V]of[[-1,-1],[1,-1],[-1,1],[1,1]])it(.18,G,.18,y+N*z/2,X+G/2,v+V*z/2,0,U);for(let N=X+1.5;N<=X+G;N+=1.5){for(let B of[-1,1])it(z,.1,.1,y,N,v+B*z/2,0,U),it(.1,.1,z,y+B*z/2,N,v,0,U);let V=Math.hypot(z,1.5);for(let B of[-1,1]){let W=new ie(.07,V,.07);W.rotateZ(Math.atan2(z,1.5)*(B>0?1:-1)),W.translate(y,N-.75,v+B*z/2),W.deleteAttribute("uv"),W.setAttribute("uv",new gt(new Float32Array(W.attributes.position.count*2),2));let Y=new St(U);W.setAttribute("color",new gt(new Float32Array(W.attributes.position.count*3).map(($,Z)=>[Y.r,Y.g,Y.b][Z%3]),3)),c.push(W)}}}if(g.key==="13101-bldg-9349"){let z=[],G=[y,X+6.5,v];for(let j=0;j<H.length;j++){let wt=H[j],Ot=H[(j+1)%H.length];z.push(wt[0],X,wt[1],Ot[0],X,Ot[1],G[0],G[1],G[2])}let U=new Ft;U.setAttribute("position",new gt(z,3)),U.computeVertexNormals(),U.setAttribute("uv",new gt(new Float32Array(z.length/3*2),2));let N=new St(9212054);U.setAttribute("color",new gt(new Float32Array(z.length).map((j,wt)=>[N.r,N.g,N.b][wt%3]),3)),o.push(U);let V=0,B=1;for(let j=0;j<H.length;j++){let wt=H[j],Ot=H[(j+1)%H.length],nt=Math.hypot(Ot[0]-wt[0],Ot[1]-wt[1]);if(nt<3)continue;let Ct=(Ot[1]-wt[1])/nt;Ct<B&&(B=Ct,V=j)}let W=H[V],Y=H[(V+1)%H.length],$=Math.hypot(Y[0]-W[0],Y[1]-W[1]),Z=(Y[0]-W[0])/$,tt=(Y[1]-W[1])/$,et=tt,pt=-Z,st=Math.atan2(Z,tt)-Math.PI/2,at=7314636,ct=$*.22,At=W[0]+Z*ct+et*1.1,vt=W[1]+tt*ct+pt*1.1;for(let j=I+3;j<X-.5;j+=3)it(3.2,.12,2,At,j,vt,st,8225416),it(3.2,1.1,.05,At+et*1,j+.6,vt+pt*1,st,at),it(.05,1.1,2,At+Z*1.6,j+.6,vt+tt*1.6,st,at),it(.05,1.1,2,At-Z*1.6,j+.6,vt-tt*1.6,st,at);for(let[j,wt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])it(.12,X-I,.12,At+Z*j+et*wt,I+(X-I)/2,vt+tt*j+pt*wt,st,at)}if(T<320&&!g.part&&w===0&&E<70&&(F==="office"||F==="tile"||F==="old"||F==="flats"||F==="grid"||F==="hotel")||J){let z=p.clone().lerp(new St(15921386),.25),G=p.clone().multiplyScalar(.92);for(let U=0;U<H.length;U++){let N=H[U],V=H[(U+1)%H.length],B=Math.hypot(V[0]-N[0],V[1]-N[1]);if(B<4)continue;let W=(V[0]-N[0])/B,Y=(V[1]-N[1])/B,$=Y,Z=-W,tt=Math.atan2(W,Y)-Math.PI/2,et=10-N[0],pt=-8-N[1];if(($*et+Z*pt)/Math.hypot(et,pt)<-.25)continue;let st=(At,vt)=>Math.abs($)>Math.abs(Z)?vt*Math.sign($):-At*Math.sign(Z),at=st(N[0],N[1]),ct=st(V[0],V[1]);if(F!=="flats"||rt(R,M,70)<.5){let At=Math.min(at,ct),vt=Math.max(at,ct),j=-jt*4*te;for(let wt=Math.ceil((At+.4-j)/te);wt*te+j<vt-.4;wt++){let Ot=(wt*te+j-at)/(ct-at)*B;Ot<.4||Ot>B-.4||it(.32,E-.4,.2,N[0]+W*Ot+$*.1,I+(E-.4)/2,N[1]+Y*Ot+Z*.1,tt,z)}}if(!J)for(let At=I+.8+Kt;At<X-1.5;At+=Kt)it(B,.22,.16,(N[0]+V[0])/2+$*.08,At-.11,(N[1]+V[1])/2+Z*.08,tt,G);it(B+.3,.45,.4,(N[0]+V[0])/2+$*.18,X-.25,(N[1]+V[1])/2+Z*.18,tt,z)}}if(T<320&&!g.part&&!O&&(F==="old"||F==="tile"||F==="office"||F==="grid")&&E<45){let z=0;for(let G=0;G<H.length&&z<36;G++){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]);if(V<4)continue;let B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=Math.atan2(B,W)-Math.PI/2,tt=10-U[0],et=-8-U[1];if((Y*tt+$*et)/Math.hypot(tt,et)<-.1)continue;let pt=Math.floor((E-.8)/Kt);for(let st=1;st<pt&&z<36;st++)for(let at=te*.5;at<V-.6&&z<36;at+=te){if(rt(R+at*1.3,M+st*2.1+G,176)>.16)continue;let ct=U[0]+B*at+Y*.22,At=U[1]+W*at+$*.22,vt=I+.8+st*Kt-Kt*.08;it(.78,.56,.3,ct,vt,At,Z,13289664),it(.7,.04,.45,ct+Y*.02,vt-.3,At+$*.02,Z,5921366),z++}}}if((F==="flats"||F==="wood")&&T<360&&!g.part){let z=-1,G=0;for(let U=0;U<H.length;U++){let N=H[U],V=H[(U+1)%H.length],B=V[0]-N[0],W=V[1]-N[1],Y=Math.hypot(B,W);if(Y<(F==="wood"?3:5))continue;let $=W/Y,Z=-B/Y,tt=10-N[0],et=-8-N[1],pt=($*tt+Z*et)/Math.hypot(tt,et);pt>z&&(z=pt,G=U)}if(z>0){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]),B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=Math.atan2(B,W)-Math.PI/2,tt=(U[0]+N[0])/2,et=(U[1]+N[1])/2,pt=Math.floor((X-I)/Kt);for(let st=1;st<pt;st++){let at=I+.8+st*Kt;if(F==="wood"){if(rt(R,M+st,52)<.3)continue;let ct=Math.min(V-.6,3.6);it(ct,.08,.8,tt+Y*.4,at,et+$*.4,Z,9079428),it(ct,.05,.05,tt+Y*.8,at+.95,et+$*.8,Z,10132632);for(let At of[-ct/2,0,ct/2])it(.04,.95,.04,tt+B*At+Y*.8,at+.48,et+W*At+$*.8,Z,10132632);it(ct*.9,.035,.035,tt+Y*.55,at+1.75,et+$*.55,Z,13158592),rt(R,M+st,53)<.6&&it(.75,.55,.28,tt+B*(ct/2-.5)+Y*.3,at+.32,et+W*(ct/2-.5)+$*.3,Z,13947594);continue}it(V-.4,.16,1,tt+Y*.5,at,et+$*.5,Z,14210768),it(V-.4,1,.1,tt+Y*1,at+.55,et+$*1,Z,p.clone().lerp(new St(15789800),.5));for(let ct=-V/2+1;ct<V/2-1;ct+=te){rt(R+ct,M+st,51)<.45&&it(.8,.55,.3,tt+B*ct+Y*.35,at+.36,et+W*ct+$*.35,Z,13684422);let At=rt(R+ct,M+st,172);if(At<.3&&T<300){let vt=.5+At*1.2,j=.4+rt(R+ct,M+st,173)*.5;it(vt,j,.04,tt+B*(ct+.6)+Y*.75,at+1.6-j/2,et+W*(ct+.6)+$*.75,Z,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(rt(R+ct,M+st,174)*6)])}else At<.45&&it(.6,.7,.5,tt+B*(ct-.5)+Y*.45,at+.43,et+W*(ct-.5)+$*.45,Z,[6974576,9075298,4872810][Math.floor(rt(R+ct,M+st,175)*3)])}}}}if(O&&T<420&&F!=="wood"){let z=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let G=0;G<H.length;G++){let U=H[G],N=H[(G+1)%H.length],V=Math.hypot(N[0]-U[0],N[1]-U[1]);if(V<3)continue;let B=(N[0]-U[0])/V,W=(N[1]-U[1])/V,Y=W,$=-B,Z=Math.atan2(B,W)-Math.PI/2,tt=-(Y*C.nx+$*C.nz),et=10-U[0],pt=-8-U[1],st=(Y*et+$*pt)/Math.hypot(et,pt);if(tt<.5&&st<.4)continue;let at=(U[0]+N[0])/2,ct=(U[1]+N[1])/2,At=Math.floor((E-.8)/Kt),vt=(j,wt)=>rt(R+G*3.1,M+j*1.7,wt);for(let j=1;j<=At-(yt&&tt>.5?1:0);j++){let wt=I+.8+j*Kt-Kt+.05;if(j===1)continue;let Ot=vt(j,150);if(tt>.5&&Ot<.62){let nt=Math.min(V-.5,2.4+vt(j,151)*3),Ct=(vt(j,152)-.5)*(V-nt)*.8,Tt=at+B*Ct,ce=ct+W*Ct,we=.75+vt(j,153)*.35;it(nt,.14,we,Tt+Y*we/2,wt,ce+$*we/2,Z,10131086);let Bo=vt(j,154)<.45,Gi=Bo?p.clone().lerp(new St(14210252),.4):new St(6185054);if(Bo)it(nt,1,.06,Tt+Y*we,wt+.55,ce+$*we,Z,Gi);else{it(nt,.05,.06,Tt+Y*we,wt+1.05,ce+$*we,Z,Gi);for(let ve=-nt/2;ve<=nt/2+.01;ve+=.12)it(.025,1,.025,Tt+B*ve+Y*we,wt+.55,ce+W*ve+$*we,Z,Gi);for(let ve of[-1,1])it(.05,1,we,Tt+B*ve*nt/2+Y*we/2,wt+.55,ce+W*ve*nt/2+$*we/2,Z,Gi)}if(vt(j,155)<.75){let ve=nt/2-.5;it(.78,.58,.3,Tt+B*ve+Y*.3,wt+.36,ce+W*ve+$*.3,Z,13618372)}if(vt(j,156)<.6){let ve=nt*.85,Vi=we*.55;it(ve,.035,.035,Tt+Y*Vi,wt+1.85,ce+$*Vi,Z,12105904);let zo=2+Math.floor(vt(j,157)*4);for(let Nn=0;Nn<zo;Nn++){let ko=-ve/2+.3+(ve-.6)*(Nn+.5)/zo,ic=.35+vt(j+Nn,158)*.35,Go=.45+vt(j+Nn,159)*.5;it(ic,Go,.03,Tt+B*ko+Y*Vi,wt+1.83-Go/2,ce+W*ko+$*Vi,Z,z[Math.floor(vt(j+Nn,160)*z.length)])}}}else if(Ot<.85){let nt=(vt(j,161)-.5)*(V-1.2);it(.78,.56,.3,at+B*nt+Y*.2,wt+.45,ct+W*nt+$*.2,Z,13289664),it(.7,.04,.4,at+B*nt+Y*.22,wt+.15,ct+W*nt+$*.22,Z,6974054)}}if(tt>.5||st>.6){let j=(rt(R+G,M,162)-.5)*(V-.6);if(it(.1,E-.4,.1,at+B*j+Y*.1,I+(E-.4)/2,ct+W*j+$*.1,Z,9079428),it(.06,E*.6,.06,at+B*(j+.25)+Y*.08,I+E*.3,ct+W*(j+.25)+$*.08,Z,10127978),rt(R+G,M,163)<.35&&V>3.5){let wt=new Qt(.55,1.4+rt(R+G,M,164)*1.2);wt.rotateZ(Math.PI/2),wt.rotateY(Math.atan2(Y,$)),wt.translate(at+B*(-j*.5)+Y*.08,I+3.4+rt(R+G,M,165)*1.5,ct+W*(-j*.5)+$*.08);let Ot=Math.floor(rt(R+G,M,166)*8),nt=wt.attributes.uv;for(let Ct=0;Ct<nt.count;Ct++)nt.setXY(Ct,(Ot+nt.getX(Ct))/8,nt.getY(Ct));r.push(wt.toNonIndexed())}}}if(yt){let G=1e9,U=0;for(let at=0;at<H.length;at++){let ct=H[at],At=H[(at+1)%H.length];if(Math.hypot(At[0]-ct[0],At[1]-ct[1])<2)continue;let j=((ct[0]+At[0])/2-y)*C.nx+((ct[1]+At[1])/2-v)*C.nz;j<G&&(G=j,U=at)}let N=H[U],V=H[(U+1)%H.length],B=Math.hypot(V[0]-N[0],V[1]-N[1]),W=(V[0]-N[0])/B,Y=(V[1]-N[1])/B,$=Y,Z=-W,tt=Math.atan2(W,Y)-Math.PI/2,et=(N[0]+V[0])/2,pt=(N[1]+V[1])/2,st=X-Kt;it(B,.05,.05,et+$*.1,st+1.1,pt+Z*.1,tt,6974570);for(let at=-B/2;at<=B/2;at+=1.2)it(.04,1.1,.04,et+W*at+$*.1,st+.55,pt+Y*at+Z*.1,tt,6974570);rt(R,M,167)<.5&&it(.9,.6,.35,et+W*B*.25+$*.6,st+.3,pt+Y*B*.25+Z*.6,tt,13158078)}if(rt(R,M,168)<.45&&S>30){let U=(rt(R,M,169)-.5)*2,N=(rt(R,M,170)-.5)*2;it(2.2,2.5,2.2*1.2,y+U,X+1.25,v+N,Math.atan2(C.tx,C.tz),p.clone().multiplyScalar(.92))}}h++}let m=new ne,x=(g,b)=>{for(let y=0;y<g.length;y+=500){let v=Xe(g.slice(y,y+500).map(S=>S.index?S.toNonIndexed():S),!1);if(!v)continue;let T=new kt(v,b);T.castShadow=!0,T.receiveShadow=!0,m.add(T)}};["glass","wood",...Co].forEach((g,b)=>{for(let y=0;y<3;y++){if(!i[g+y].length)continue;let v=g==="glass"||g==="wood"?Ed(g,11+b*7+y*101):Tl(g,11+b*7+y*101),T=new se({vertexColors:!0,map:v,roughness:g==="glass"?.06:.85,metalness:g==="glass"?.75:0});T.name="facade_"+g,T.userData.weather=g==="wood"?.45:g==="old"?.15:g==="tile"?.1:.06,g!=="glass"&&g!=="wood"&&Object.assign(T.userData,wl(g)),x(i[g+y],T)}});{let g=new se({vertexColors:!0,roughness:.75,metalness:.15,side:Ne});g.userData.weather=.8,x(o,g)}x(r,wd()),x(a,Ad());{let g=new se({vertexColors:!0,roughness:.9});g.userData.weather=.3,x(l,g)}{let g=new se({vertexColors:!0,roughness:.7,metalness:.1});g.userData.weather=.15,x(c,g)}return console.log("town:",h,"buildings"),m}var Io={kept:0,dropped:0,trees:[]};function Cl(s,t,e=()=>!0){let n=Zt(91),i=[];for(let h of s.roads){let m={primary:14,secondary:12,tertiary:9}[h.k];if(!m||h.bridge)continue;let x=new ln(h.g);if(!(x.len<20))for(let _ of[1,-1]){let g=x.offset(_*(m/2+1.3),2);for(let b=6+n()*8;b<g.len;b+=11+n()*6){let y=g.at(b);Math.hypot(y.x,y.z)>700||i.push({x:y.x,z:y.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let h of s.landuse??[]){if(!["park","grass","recreation_ground"].includes(h.k))continue;let m=1e9,x=1e9,_=-1e9,g=-1e9;for(let[y,v]of h.g)m=Math.min(m,y),_=Math.max(_,y),x=Math.min(x,v),g=Math.max(g,v);if(Math.hypot((m+_)/2,(x+g)/2)>800)continue;let b=(y,v)=>{let T=!1,S=h.g;for(let P=0,I=S.length-1;P<S.length;I=P++){let[L,R]=S[P],[M,A]=S[I];R>v!=A>v&&y<(M-L)*(v-R)/(A-R)+L&&(T=!T)}return T};for(let y=m;y<_;y+=9)for(let v=x;v<g;v+=9){let T=y+n()*6,S=v+n()*6;!b(T,S)||n()<.35||i.push({x:T,z:S,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let r=i.length;for(let h=i.length-1;h>=0;h--)e(i[h].x,i[h].z,1)||i.splice(h,1);Io.kept=i.length,Io.dropped=r-i.length,Io.trees=i.map(h=>[h.x,h.z]);let a=[[],[],[],[]],o=[[],[],[],[]],l=[],c=new re(.09,.16,1,6);c.translate(0,.5,0);let u=new Qt(1,1);u.userData.keepUV=!0;for(let h of i){let m=t.height(h.x,h.z);l.push(Ii(c,h.x,m,h.z,1.6,h.h*.55,1.6));let x=h.tone==="autumn"?o:a;if(h.h>=5){let g=h.w,b=h.h*.62,y=m+h.h-b*.55,v=h.x,T=h.z,S=h.tone==="autumn"?.6:1,P=Math.round(g*g*b*5.5*S),I=new D(.45,.75,.48).normalize();for(let L=0;L<P;L++){let R=n()*6.283,M=1-n()*1.75,A=Math.sqrt(Math.max(0,1-M*M)),E=.86+.14*Math.sin(R*3+h.x)*Math.cos(M*4+h.z),w=Math.pow(n(),.35),C=(.55+.45*w)*E,O=Math.cos(R)*A*C,K=M*C,q=Math.sin(R)*A*C,J=v+O*g,Q=y+K*b*.55,bt=T+q*g,F=new D(O,K*1.3+.15,q).normalize(),H=F.dot(I),Gt=w<.55?0:H<-.1?1:H<.45?2:3,be=.55+n()*.45;for(let Kt of[0,1.5708]){let te=Ii(u,J,Q,bt,be,be,be,n()*6.283+Kt,(n()-.5)*1.4,(n()-.5)*1.4),jt=te.attributes.normal;for(let le=0;le<jt.count;le++)jt.setXYZ(le,F.x,F.y,F.z);x[Gt].push(te)}}for(let L=0;L<6;L++){let R=n()*6.283,M=g*(.4+n()*.35),A=b*(.2+n()*.3),E=Math.hypot(M,A),w=new re(.05,.11,E,5);w.translate(0,E/2,0),l.push(Ii(w,h.x,m+h.h*.42,h.z,1,1,1,-R,-Math.atan2(M,A)))}continue}let _=3+Math.floor(n()*3);for(let g=0;g<_;g++){let b=n()*6.283,y=h.w*(.2+n()*.4),v=h.x+Math.cos(b)*y,T=h.z+Math.sin(b)*y,S=m+h.h*(.3+n()*.4),P=h.w*(.4+n()*.3),I=h.h*(.4+n()*.3);il(x,n,v,S-I*.3,T,P,I,P*(.7+n()*.5))}}let d=new ne,f=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return a.forEach((h,m)=>qr(d,yo(f[m]),h)),o.forEach((h,m)=>qr(d,yo(p[m]),h)),qr(d,new se({color:3879208,roughness:.9}),l),d.traverse(h=>{h instanceof kt&&(h.castShadow=!0,h.receiveShadow=!0)}),d}var Kr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Pl(s,t,e,n){let i=new ne,r=ft(15658214,{map:"asphalt_02",rough:.92}),a=ft(12434098,{rough:.8}),o=ft(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],f=[];for(let p of s.roads){let h=Kr[p.k];if(!h||p.bridge)continue;let m=p.g.filter(y=>Math.hypot(y[0],y[1])<900);if(m.length<2)continue;let x=new ln(m);if(x.len<4)continue;let _=y=>{let v=x.at(y);return e.height(v.x,v.z)+.06},g=-1,b=y=>{if(g>=0&&y-g>2){if(l.push(qe(x,[[h/2,0],[-h/2,0]],_,{s0:g,s1:y,step:3,tile:6})),h>=9)for(let v of[h/2-.4,-(h/2-.4)])c.push(qe(x,[[v+.08,.01],[v-.08,.01]],_,{s0:g,s1:y,step:3}));if(h>=8)for(let v=g+2;v+5<y;v+=10)c.push(qe(x,[[.07,.012],[-.07,.012]],_,{s0:v,s1:v+5,step:2.5}));if(h>=6)for(let v of[1,-1]){let T=v*h/2,S=v>0?[[T+.22,-.05],[T+.22,.15],[T,.15],[T,-.05]]:[[T,-.05],[T,.15],[T-.22,.15],[T-.22,-.05]];d.push(qe(x,S,_,{s0:g,s1:y,step:3}))}for(let v=g+7;v<y;v+=23+v*7.3%11){let T=x.at(v),S=(v*3.1%1-.5)*h*.5,P=new re(.32,.32,.02,14);P.translate(T.x+T.dz*S,_(v)+.012,T.z-T.dx*S),f.push(P.toNonIndexed())}if(h>=6){for(let[v,T]of[[g,1],[y,-1]])if(!(y-g<30))for(let S=-h/2+.6;S<h/2-.5;S+=.9)c.push(qe(x,[[S+.225,.013],[S-.225,.013]],_,{s0:v+T*3.5-1.5,s1:v+T*3.5+1.5,step:1.5}))}}g=-1};for(let y=0;y<=x.len;y+=2){let v=x.at(y);n(v.x,v.z)?b(y):g<0&&(g=y)}b(x.len)}return In(i,r,l,300),In(i,a,c,300),In(i,o,u,300),In(i,ft(10262672,{rough:.8}),d,300),In(i,ft(3815734,{rough:.6,metal:.4}),f,300),i.traverse(p=>{p instanceof kt&&(p.receiveShadow=!0,p.castShadow=!1)}),i}var Il={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Dl={jr:3.22,maru:3.18},Do={jr:1.475,maru:1.398},Nl=s=>s==="maru"?Il.maru:Il.jr,Ui=s=>s==="maru"?"maru":"jr";function Ul(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Pd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,a]=s[e],o=Math.max(1,Math.ceil(Math.hypot(r-n,a-i)/.16));for(let l=1;l<=o;l++)t.push([n+(r-n)*l/o,i+(a-i)*l/o])}return t}var Fl={rapid:"#1f3f8f",local:"#f5c81a"},Lo="#e6d7a6",Ol=s=>s==="maru"?18:20,Id=(s,t)=>s==="nex"?[-8.75]:s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Ll(s,t,e){let n=Math.min(1,Math.abs(t)/Do[Ui(s)]);if(s==="maru"){let o=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-o-c-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}if(s==="nex"){let o=kl,l=1.35,c=e<l?o-(l-e)*1.6:o*(1-Math.pow(Math.min(1,(e-l)/2.32),1.6));return Math.max(0,c)*Math.pow(Math.max(0,1-Math.pow(n,2.4)),.62)}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),a=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-a-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function ni(s,t,e,n,i,r,a,o,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*a,e-4*a,n-t+8*a,i-e+8*a,r+3*a),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let c=s.createLinearGradient(0,e,0,i);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*a,n-t,3.5*a);for(let d=t+7*a;d<n-4*a;d+=13*a)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(d,e+7*a,1.4*a,9*a),s.beginPath(),s.arc(d+.7*a,e+19*a,2.6*a,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*a,s.stroke();s.fillStyle=o,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let u=s.createLinearGradient(t,e,n,i);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.restore()}function Ld(s,t){let e=Nl(s),n=Ul(e),i=Ol(s),r=s==="maru",a=Ht(4096,1024,(o,l,c)=>{let u=l/2048,d=Zt(s.length*13+(t?5:0)),f=v=>{let T=0;for(let S=1;S<e.length;S++){let[P,I]=e[S-1],[L,R]=e[S],M=Math.hypot(L-P,R-I);if(v<=R){T+=M*Math.max(0,Math.min(1,(v-I)/(R-I)));break}T+=M}return c-T/n*c},p=v=>(v/i+.5)*l,h=Dl[Ui(s)],m=Id(s,t),x=r?.64:.67,_=r?"rgba(150,40,50,.8)":s==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(s==="nex"){let v=o.createLinearGradient(0,f(3.2),0,f(1));v.addColorStop(0,"#eef1f3"),v.addColorStop(.45,"#f3f4f2"),v.addColorStop(1,"#d9dbd9"),o.fillStyle=v,o.fillRect(0,0,l,c),o.fillStyle="#9ea2a4",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else if(r){let v=o.createLinearGradient(0,f(3.15),0,f(1));v.addColorStop(0,"#d72d24"),v.addColorStop(.55,"#c9261e"),v.addColorStop(1,"#b0201a"),o.fillStyle=v,o.fillRect(0,0,l,c),o.fillStyle="#5a5754",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}else{let v=o.createLinearGradient(0,f(3.2),0,f(1));v.addColorStop(0,"#d9dcde"),v.addColorStop(.3,"#c6cacd"),v.addColorStop(.48,"#d6d9db"),v.addColorStop(.62,"#bfc3c6"),v.addColorStop(1,"#a9adb0"),o.fillStyle=v,o.fillRect(0,0,l,c);for(let T=0;T<5e3;T++)o.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,o.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)o.fillStyle="rgba(60,62,64,.10)",o.fillRect(p(T),f(3.15),1.2*u,f(1.05)-f(3.15));o.fillStyle="#8e9295",o.fillRect(0,0,l,f(h));for(let T=0;T<300;T++)o.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,o.fillRect(d()*l,d()*f(h),20+d()*200,2+d()*6)}o.fillStyle="rgba(30,30,30,.4)",o.fillRect(0,f(h),l,2.5*u);let g=r?2.88:2.86,b=r?1.96:1.92;if(s==="nex"){o.fillStyle="#08090b",o.fillRect(0,f(2.92),l,f(1.88)-f(2.92)),o.fillStyle="rgba(255,255,255,.07)",o.fillRect(0,f(2.92),l,3*u);let v=i/2-(t?2.2:1.2);for(let T=-i/2+1.9;T<v;T+=1.02)Math.abs(T-m[0])<1.05||ni(o,p(T),f(2.78),p(T+.86),f(2.02),6*u,u,"rgba(120,40,45,.75)","#0c0e10");o.fillStyle="#b5141e",o.fillRect(0,f(3.03),l,f(2.96)-f(3.03)),o.fillStyle="#8a8f93",o.fillRect(0,f(1.2),l,f(1.14)-f(1.2));for(let T of m){let S=p(T-.46),P=p(T+.46),I=f(2.98),L=f(1.02);o.fillStyle="#eceeed",o.fillRect(S,I,P-S,L-I),o.strokeStyle="rgba(15,15,15,.85)",o.lineWidth=2.6*u,o.beginPath(),o.roundRect(S,I,P-S,L-I,6*u),o.stroke(),ni(o,p(T-.2),f(2.8),p(T+.2),f(1.75),6*u,u,"rgba(120,40,45,.7)","#0c0e10");let R=p(T+.8),M=f(2.8),A=p(T+1.45)-R,E=f(2.62)-f(2.8);o.fillStyle="#050607",o.fillRect(R,M,A,E),o.fillStyle="#ff9a2a",o.font=`700 ${E*.78}px ${Dt}`,o.textAlign="center",o.textBaseline="middle",o.fillText("\u7279\u6025",R+A/2,M+E*.54),o.textBaseline="alphabetic"}if(t){let T=i/2-1.45,S=p(T-.28),P=p(T+.28);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(S,f(3),P-S,f(1.1)-f(3)),o.fillStyle="#b5141e",o.beginPath(),o.moveTo(p(i/2-7.5),f(3.03)),o.bezierCurveTo(p(i/2-4.5),f(3.03),p(i/2-2),f(3.2),p(i/2),f(3.4)),o.lineTo(p(i/2),f(2.96)),o.bezierCurveTo(p(i/2-2.5),f(2.96),p(i/2-5),f(2.96),p(i/2-7.5),f(2.96)),o.fill()}}else{let v=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],T=[v[0],...m.flatMap(S=>[S-x-.32,S+x+.32]),v[1]];for(let S=0;S<T.length;S+=2){let P=T[S]+.2,I=T[S+1]-.2;if(I-P<.45)continue;let L=Math.max(1,Math.round((I-P)/1.75));for(let R=0;R<L;R++){let M=P+(I-P)*R/L+(R?.07:0),A=P+(I-P)*(R+1)/L-(R<L-1?.07:0);ni(o,p(M),f(g),p(A),f(b),(r?9:5)*u,u,_)}}for(let S of m){let P=p(S-x),I=p(S+x),L=f(r?3:3.08),R=f(1);if(o.fillStyle=r?"#c4241d":"#bcc0c3",o.fillRect(P,L,I-P,R-L),!r){let M=o.createLinearGradient(P,0,I,0);M.addColorStop(0,"rgba(255,255,255,.08)"),M.addColorStop(.5,"rgba(0,0,0,.06)"),M.addColorStop(1,"rgba(255,255,255,.08)"),o.fillStyle=M,o.fillRect(P,L,I-P,R-L)}o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.strokeRect(P,L,I-P,R-L),o.lineWidth=2*u,o.beginPath(),o.moveTo((P+I)/2,L),o.lineTo((P+I)/2,R),o.stroke();for(let M of[-1,1])ni(o,p(S+M*x*.5-.15),f(r?2.92:2.88),p(S+M*x*.5+.15),f(r?1.6:1.7),5*u,u,_)}}if(s!=="nex")if(r){let v=f(3.115),T=f(3.025);o.fillStyle="#f4f2ec",o.fillRect(0,v,l,T-v),o.strokeStyle="#c9261e",o.lineWidth=1.5*u,o.beginPath();for(let S=0;S<=l;S+=2){let P=(v+T)/2+Math.sin(S/l*i/.5*Math.PI*2)*(T-v)*.26;S?o.lineTo(S,P):o.moveTo(S,P)}o.stroke();for(let S of[-i/2+.95,...t?[]:[i/2-.95]]){let P=p(S),I=f(2.42),L=(f(2.18)-f(2.66))/2;o.fillStyle="#e8e6e0",o.beginPath(),o.arc(P,I,L+7*u,0,7),o.fill(),o.fillStyle="#0f1214",o.beginPath(),o.arc(P,I,L+3*u,0,7),o.fill();let R=o.createLinearGradient(P-L,I-L,P+L,I+L);R.addColorStop(0,"#5c6a70"),R.addColorStop(.5,"#283236"),R.addColorStop(1,"#1a2023"),o.fillStyle=R,o.beginPath(),o.arc(P,I,L,0,7),o.fill()}if(t){let S=i/2-1.15;o.fillStyle="#0e1012",o.beginPath(),o.roundRect(p(S),f(3.28),l-p(S)+60*u,f(1.34)-f(3.28),[80*u,0,0,80*u]),o.fill();let P=o.createLinearGradient(0,f(3),0,f(2));P.addColorStop(0,"#55636b"),P.addColorStop(.5,"#232d33"),P.addColorStop(1,"#151b1f"),o.fillStyle=P,o.beginPath(),o.roundRect(p(S+.28),f(2.98),l-p(S+.28)+40*u,f(2.02)-f(2.98),[50*u,0,0,50*u]),o.fill();let I=i/2-1.5,L=p(I-.27),R=p(I+.27);o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.beginPath(),o.roundRect(L,f(3),R-L,f(1.05)-f(3),8*u),o.stroke(),ni(o,p(I-.19),f(2.88),p(I+.19),f(2.1),8*u,u,_),o.fillStyle="#cfd1d2",o.fillRect(R+6*u,f(2.2),4*u,f(1.4)-f(2.2)),o.fillStyle="#f4f2ec",o.beginPath(),o.moveTo(p(i/2-3.15),f(3.11)),o.lineTo(p(i/2-2.8),f(3.11)),o.bezierCurveTo(p(i/2-2.6),f(2.4),p(i/2-2.1),f(1.6),p(i/2-1.95),f(.98)),o.lineTo(p(i/2-2.75),f(.98)),o.bezierCurveTo(p(i/2-2.85),f(1.6),p(i/2-3.05),f(2.4),p(i/2-3.15),f(3.11)),o.fill(),o.strokeStyle="#f4f2ec",o.lineWidth=5*u,o.beginPath(),o.moveTo(p(i/2-3.4),f(3.07)),o.bezierCurveTo(p(i/2-3.32),f(2.4),p(i/2-3.1),f(1.6),p(i/2-3),f(.98)),o.stroke()}}else{let v=Fl[s];if(s==="rapid"?(o.fillStyle=v,o.fillRect(0,f(1.88),l,f(1.7)-f(1.88)),o.fillStyle=Lo,o.fillRect(0,f(1.7),l,f(1.62)-f(1.7)),o.fillStyle="rgba(255,255,255,.16)",o.fillRect(0,f(1.88),l,2*u),o.fillStyle=v,o.fillRect(0,f(3.1),l,f(3.02)-f(3.1)),o.fillStyle=Lo,o.fillRect(0,f(3.02),l,f(2.99)-f(3.02))):(o.fillStyle=v,o.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(0,f(1.86),l,2*u),o.fillStyle=v,o.fillRect(0,f(3.08),l,f(2.99)-f(3.08))),o.fillStyle="#141617",o.fillRect(p(m[1]+1.2),f(3.04),70*u,f(2.9)-f(3.04)),o.fillStyle="rgba(255,170,60,.85)",o.fillRect(p(m[1]+1.2)+8*u,f(3),50*u,4*u),t){let T=i/2-.75;o.fillStyle="#0e1012",o.fillRect(p(T),f(3.12),l,f(1.95)-f(3.12));let S=i/2-1.6,P=p(S-.3),I=p(S+.3);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(P,f(3.05),I-P,f(1.05)-f(3.05)),ni(o,p(S-.22),f(2.86),p(S+.22),f(2.1),5*u,u,_)}}o.fillStyle="rgba(25,25,25,.45)",o.fillRect(0,f(1.02),l,3*u);let y=o.createLinearGradient(0,f(1.45),0,f(.98));y.addColorStop(0,"rgba(70,58,48,0)"),y.addColorStop(1,"rgba(70,58,48,.32)"),o.fillStyle=y,o.fillRect(0,f(1.45),l,f(.98)-f(1.45)),$t(o,l,c,{streaks:s==="nex"?.12:.35,stains:s==="nex"?.08:.25,rust:s==="nex"?0:.05,seed:71+s.length})},{rough:r?.3:s==="nex"?.22:.2,metal:r?.08:s==="nex"?.05:.5,clean:!0});return a.map.userData.maxTex=4096,a.map.anisotropy=8,a}function Dd(s){return Ht(1024,1024,(t,e,n)=>{let i=e/512,r=Do[Ui(s)],a=l=>(l/(2*r)+.5)*e,o=l=>n-(l-.95)/2.75*n;if(s==="nex"){let l=f=>f*e,c=t.createLinearGradient(0,o(3.6),0,o(1));c.addColorStop(0,"#eef1f3"),c.addColorStop(.5,"#f4f5f3"),c.addColorStop(1,"#dcdedc"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#9ea2a4",t.fillRect(0,0,e,o(3.22)),t.fillStyle="#b5141e",t.beginPath(),t.moveTo(0,o(3.03)),t.bezierCurveTo(l(.22),o(3.03),l(.3),o(3.5),l(.5),o(3.62)),t.bezierCurveTo(l(.7),o(3.5),l(.78),o(3.03),e,o(3.03)),t.lineTo(e,o(2.96)),t.bezierCurveTo(l(.76),o(2.96),l(.64),o(3.1),l(.5),o(3.12)),t.bezierCurveTo(l(.36),o(3.1),l(.24),o(2.96),0,o(2.96)),t.fill(),t.fillStyle="#0c0e10",t.beginPath(),t.moveTo(0,o(2.92)),t.bezierCurveTo(l(.25),o(2.92),l(.32),o(3.06),l(.5),o(3.07)),t.bezierCurveTo(l(.68),o(3.06),l(.75),o(2.92),e,o(2.92)),t.lineTo(e,o(1.88)),t.bezierCurveTo(l(.75),o(1.88),l(.66),o(2.12),l(.5),o(2.16)),t.bezierCurveTo(l(.34),o(2.12),l(.25),o(1.88),0,o(1.88)),t.fill();let u=t.createLinearGradient(0,o(3),0,o(2.25));u.addColorStop(0,"#62727c"),u.addColorStop(.4,"#2a3741"),u.addColorStop(1,"#151b20"),t.fillStyle=u,t.beginPath(),t.roundRect(l(.37),o(2.99),l(.26),o(2.28)-o(2.99),[40*i,40*i,24*i,24*i]),t.fill(),t.fillStyle="rgba(230,238,245,.16)",t.beginPath(),t.ellipse(l(.45),o(2.85),70*i,18*i,-.1,0,7),t.fill();for(let f of[-1,1])t.fillStyle="#1a1c1e",t.beginPath(),t.roundRect(l(.5+f*.17)-36*i,o(1.66)-9*i,72*i,18*i,8*i),t.fill(),t.fillStyle="#fffbe8",t.beginPath(),t.roundRect(l(.5+f*.15)-18*i,o(1.66)-5*i,36*i,10*i,4*i),t.fill(),t.fillStyle="#6a1512",t.beginPath(),t.roundRect(l(.5+f*.205)-9*i,o(1.66)-4*i,18*i,8*i,3*i),t.fill();t.fillStyle="rgba(0,0,0,.25)",t.fillRect(l(.47),o(1.42),l(.06),2*i),t.fillStyle="#8a8f93",t.fillRect(0,o(1.2),e,o(1.14)-o(1.2));let d=t.createLinearGradient(0,o(1.4),0,o(.95));d.addColorStop(0,"rgba(60,50,40,0)"),d.addColorStop(1,"rgba(50,42,35,.3)"),t.fillStyle=d,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}else if(s==="maru"){let l=t.createLinearGradient(0,o(3.5),0,o(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(a(-1.36),o(3.4),a(1.36)-a(-1.36),o(1.3)-o(3.4),[170*i,170*i,110*i,110*i]),t.fill();let c=t.createLinearGradient(0,o(3),0,o(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),t.fillStyle=c,t.beginPath(),t.roundRect(a(-1.14),o(3),a(1.14)-a(-1.14),o(2.02)-o(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(a(-.42),o(3),5*i,o(2.02)-o(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(a(-.4),o(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(a(-.75),o(3.24),a(.75)-a(-.75),o(3.05)-o(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Dt}`,t.textAlign="center",t.fillText("\u6C60\u888B",a(.25),o(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Dt}`,t.fillText("A",a(-.55),o(3.09));for(let d of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(a(d*.98)-34*i,o(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let f of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(a(d*.98)+f*12*i,o(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(a(d*.72),o(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(a(-.18),o(1.25),a(.18)-a(-.18),4*i);let u=t.createLinearGradient(0,o(1.3),0,o(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=u,t.fillRect(0,o(1.3),e,o(.95)-o(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(a(-1.42),o(3.42),a(1.42)-a(-1.42),o(1.95)-o(3.42),30*i),t.fill();let l=t.createLinearGradient(0,o(3.2),0,o(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(a(-1.3),o(3.12),a(1.3)-a(-1.3),o(2.05)-o(3.12)),t.fillStyle="#0a0b0c",t.fillRect(a(-.36),o(3.12),a(.36)-a(-.36),o(2.05)-o(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(a(-.3),o(3),a(.3)-a(-.3),o(2.3)-o(3)),t.fillStyle="#050607",t.fillRect(a(-.78),o(3.37),a(.78)-a(-.78),o(3.17)-o(3.37)),t.fillStyle=s==="rapid"?"#ff9a3a":"#ffd23a",t.font=`700 ${20*i}px ${Dt}`,t.textAlign="center",t.fillText(s==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",a(0),o(3.21)),t.fillStyle=Fl[s],t.fillRect(0,o(1.95),e,o(1.62)-o(1.95)),s==="rapid"&&(t.fillStyle=Lo,t.fillRect(0,o(1.66),e,o(1.58)-o(1.66)));for(let u of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(a(u*1.02)-34*i,o(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(a(u*1.02)-26*i,o(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(a(u*1.02)+8*i,o(1.47)-6*i,16*i,12*i);let c=t.createLinearGradient(0,o(1.4),0,o(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=c,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}$t(t,e,n,{streaks:s==="nex"?.1:.3,stains:s==="nex"?.06:.2,seed:81})},{rough:s==="maru"?.3:s==="nex"?.22:.32,metal:s==="maru"?.08:s==="nex"?.05:.3,clean:!0})}function Bl(s,t){let e=Nl(s),n=Pd(e),i=Ul(e),r=Ol(s),a=r-.5,o=a/2,l=s==="maru",c=Dl[Ui(s)],u=Do[Ui(s)],d=new ne,f=new Map,p=(S,P)=>{P.attributes.uv||P.setAttribute("uv",new gt(new Float32Array(P.attributes.position.count*2),2));let I=f.get(S);I||(I=[],f.set(S,I)),I.push(P.index?P.toNonIndexed():P)},h=(S,P,I,L,R,M,A,E=0)=>{let w=new ie(R,M,A);E&&w.rotateX(E),w.translate(P,I,L),p(S,w)},m=(S,P,I,L,R,M,A,E)=>{let w=new sn,C=R/2-E,O=A/2-E;w.moveTo(-C,-A/2),w.lineTo(C,-A/2),w.absarc(C,-O,E,-Math.PI/2,0,!1),w.lineTo(R/2,O),w.absarc(C,O,E,0,Math.PI/2,!1),w.lineTo(-C,A/2),w.absarc(-C,O,E,Math.PI/2,Math.PI,!1),w.lineTo(-R/2,-O),w.absarc(-C,-O,E,Math.PI,Math.PI*1.5,!1);let K=new xn(w,{depth:M,bevelEnabled:!0,bevelSize:Math.min(.04,M*.3),bevelThickness:Math.min(.04,M*.3),bevelSegments:2,curveSegments:4});K.rotateX(-Math.PI/2),K.translate(P,I-M/2,L),p(S,K)},x=(S,P,I,L,R,M,A,E=12)=>{let w=new re(R,R,M,E);A==="x"?w.rotateZ(Math.PI/2):A==="z"&&w.rotateX(Math.PI/2),w.translate(P,I,L),p(S,w)},_=(S,P,I,L,R)=>{let M=[],A=[],E=[];for(let Q=0;Q<P;Q++)for(let bt=0;bt<S;bt++){let F=I(bt,Q);M.push(F[0],F[1],F[2]),A.push(F[3],F[4])}for(let Q=0;Q+1<P;Q++)for(let bt=0;bt+1<S;bt++){let F=Q*S+bt,H=F+1,Gt=F+S,be=Gt+1;E.push(F,H,be,F,be,Gt)}let w=new Ft;w.setAttribute("position",new gt(M,3)),w.setAttribute("uv",new gt(A,2)),w.setIndex(E),w.computeVertexNormals();let C=0,O=w.attributes.normal,K=w.attributes.position,q=new D,J=new D;for(let Q=0;Q<O.count;Q++)q.fromBufferAttribute(K,Q),J.fromBufferAttribute(O,Q),C+=Math.sign(R(q,J));if(C<0){for(let Q=0;Q<E.length;Q+=3){let bt=E[Q+1];E[Q+1]=E[Q+2],E[Q+2]=bt}w.setIndex(E),w.computeVertexNormals()}p(L,w)},g=Ld(s,t),b=ft(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),y=(S,P,I)=>I>0&&t?o+Ll(s,S,P):I*o;{let S=[0];for(let L=1;L<n.length;L++)S.push(S[L-1]+Math.hypot(n[L][0]-n[L-1][0],n[L][1]-n[L-1][1]));let P=n.findIndex(L=>L[1]>=c-.01),I=4;for(let L of[1,-1])for(let[R,M,A]of[[0,P,g],[P,n.length-1,b]])_(I+1,M-R+1,(E,w)=>{let C=n[R+w],O=E/I,K=O<=0?y(C[0],C[1],-1):O>=1?y(C[0],C[1],1):-o+a*O;return[L*C[0],C[1],K,Math.min(1,K/r+.5),S[R+w]/i]},A,(E,w)=>w.x*E.x+w.y*(E.y-2))}let v=ft(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),T=Dd(s);for(let S of[-1,1]){let P=t&&S>0;if(P&&s==="nex"){let L=[];for(let[A,E]of n){let w=[];for(let C=0;C<=36;C++){let O=-A*Math.cos(Math.PI*C/36);w.push([O,E,y(O,E,1)])}L.push(w)}let R=L.map(A=>{let E=[0];for(let w=1;w<A.length;w++)E.push(E[w-1]+Math.hypot(A[w][0]-A[w-1][0],A[w][2]-A[w-1][2]));return E.map(w=>w/E[E.length-1])});_(37,n.length,(A,E)=>{let w=L[E][A];return[w[0],w[1],w[2],R[E][A],(w[1]-.95)/2.75]},T,(A,E)=>E.z*.3+E.x*Math.sign(A.x)*.7+E.y*.2);let M=ft(5593436,{rough:.55,metal:.3});_(37,2,(A,E)=>{let w=-n[0][0]*.94*Math.cos(Math.PI*A/36);return[w,E?1:.42,o+Math.max(.05,Ll(s,w,1)-.08-(1-E)*.25),0,0]},M,(A,E)=>E.z+E.x*Math.sign(A.x))}else if(P){_(23,n.length,(R,M)=>{let[A,E]=n[M],w=A*(-1+2*R/22);return[w,E,y(w,E,1),w/(2*u)+.5,(E-.95)/2.75]},T,(R,M)=>M.z);let L=ft(2763822,{rough:.6,metal:.4});l?(_(23,2,(R,M)=>{let A=n[0][0]*.92*(-1+2*R/22);return[A,M?1:.42,y(A,1,1)-.06-(1-M)*.05,0,0]},L,(R,M)=>M.z),h(ft(3815478,{rough:.5,metal:.6}),0,.78,o+.55,.28,.2,.5)):(h(L,0,.6,o+.12,2.4,.5,.1,.3),h(ft(3815478,{rough:.5,metal:.6}),0,.82,o+.35,.3,.22,.55));for(let R of[-1,1])h(ft(1118481),R*.55,2.12,y(R*.55,2.12,1)+.02,.03,.5,.02)}else{let I=[...e.map(([w,C])=>[-w,C]),...[...e].reverse().map(([w,C])=>[w,C])];I.push(I[0]);let L=[],R=[],M=0,A=2.2;for(let w=0;w+1<I.length;w++){let C=I[w],O=I[w+1],K=[C,O,[M,A]],q=S>0?[0,1,2]:[0,2,1];for(let J of q){let Q=K[J];L.push(Q[0],Q[1],S*o),R.push(0,0)}}for(let w=0;w<L.length;w+=9){let C=L[w+3]-L[w],O=L[w+4]-L[w+1],K=L[w+6]-L[w],q=L[w+7]-L[w+1];if((C*q-O*K)*S<0)for(let J=0;J<3;J++){let Q=L[w+3+J];L[w+3+J]=L[w+6+J],L[w+6+J]=Q}}let E=new Ft;E.setAttribute("position",new gt(L,3)),E.setAttribute("uv",new gt(R,2)),E.computeVertexNormals(),p(v,E),h(ft(1842462,{rough:.9}),0,2,S*(o+.12),1.05,2.05,.24);for(let w=0;w<4;w++)h(ft(2895150,{rough:.8}),0,2,S*(o+.03+w*.055),1.09,2.09,.015)}}{let S=e[e.length-1][1];if(l){let P=ft(8224897,{rough:.6,metal:.2}),I=ft(6975089,{rough:.6,metal:.3});for(let L of[-4.4,4.4]){m(P,0,S+.08,L,1.9,.16,3.3,.35);for(let R=-5;R<=5;R++)h(I,0,S+.165,L+R*.26,1.4,.01,.07)}}else{let P=ft(12172736,{rough:.45,metal:.55}),I=ft(4869713,{rough:.6,metal:.4});for(let L of[-4.6,4.6]){m(P,0,S+.14,L,1.9,.28,2.6,.2);for(let R of[-1,1])x(I,R*.45,S+.29,L,.32,.03,"y",16)}}for(let P of[-1,1])h(ft(7238261,{rough:.5,metal:.6}),P*(e[5][0]-.02),c,0,.05,.05,a);if(!l&&!t&&s!=="nex"){let P=ft(3948353,{rough:.5,metal:.6}),I=ft(14078664,{rough:.4}),L=1.2;for(let A of[-1,1])x(I,A*.5,S+.12,L,.08,.22,"y",8);h(P,0,S+.26,L,1.2,.06,.6);let R=(A,E,w,C,O,K,q)=>{let J=new D(A,E,w),Q=new D(C,O,K),bt=J.distanceTo(Q),F=new re(q,q,bt,6);F.applyQuaternion(new _e().setFromUnitVectors(new D(0,1,0),Q.clone().sub(J).normalize())),F.translate((A+C)/2,(E+O)/2,(w+K)/2),p(P,F)},M=4.95;R(0,S+.3,L-.3,0,S+.85,L+.9,.05),R(0,S+.85,L+.9,0,M-.05,L-.2,.035),h(P,0,M,L-.2,1.8,.05,.1),h(P,0,M-.06,L-.2,1.4,.04,.3)}}{let S=ft(1513498,{rough:.85}),P=ft(5001041,{rough:.6,metal:.4}),I=ft(2763564,{rough:.7,metal:.3});h(S,0,.94,0,2.5,.1,a-6.4);let L=Zt(s.length*3+(t?1:0));for(let R=-o+4.6;R<o-4.6;){let M=.8+L()*1.8,A=(L()<.5?-1:1)*(.55+L()*.35);h(L()<.5?P:I,A,.68,R+M/2,.7+L()*.4,.45+L()*.15,M),R+=M+.2+L()*.6}if(l&&h(ft(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,a-5.6),s==="nex")for(let R of[-1,1])h(ft(6119780,{rough:.6,metal:.3}),R*(e[0][0]-.06),.72,0,.04,.5,a-6.2)}{let S=ft(2960169,{rough:.6,metal:.5}),P=ft(3814448,{rough:.4,metal:.7}),I=ft(10131606,{rough:.25,metal:.9}),L=ft(4867908,{rough:.5,metal:.5}),R=l?.7175:.5335;for(let M of[-o+2.6,o-2.6]){for(let A of[-1,1]){h(S,A*(R+.3),.62,M,.14,.22,2.5);for(let E of[-1.05,1.05])h(S,A*(R+.3),.46,M+E,.2,.24,.36),x(L,A*(R+.3),.66,M+E,.09,.22,"y",8),x(P,A*(R+.02),.43,M+E,.43,.1,"x",18),x(I,A*R,.43,M+E,.43,.04,"x",18);l&&(h(S,A*1.25,.45,M,.5,.08,.35),h(ft(5920336,{rough:.5,metal:.6}),A*1.45,.22,M,.3,.05,.4))}for(let A of[-1.05,1.05])x(S,0,.43,M+A,.08,2*R,"x",8);h(S,0,.78,M,2,.16,.5)}}for(let[S,P]of f){let I=Xe(P.map(L=>{let R=L.clone();for(let M of Object.keys(R.attributes))M!=="position"&&M!=="normal"&&M!=="uv"&&R.deleteAttribute(M);return R}),!1);I&&d.add(new kt(I,S))}return d.traverse(S=>{S instanceof kt&&(S.castShadow=!0,S.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:d}}function Nd(s,t,e,n,i,r,a,o=22){let l=n*n/(2*i),c=n/i;return u=>{let d=u-r;if(d<-c){let m=t-l+(d+c)*n;return m<s?null:m}if(d<0){let m=d+c;return t-l+n*m-.5*i*m*m}if(d<a)return t;let f=d-a,p=o/i,h=f<p?t+.5*i*f*f:t+.5*i*p*p+o*(f-p);return h>e?null:h}}function zl(s){let e=l=>c=>s.railY(l.at(c).x,l.at(c).z),n=l=>l.reversed(),i=(l,c,u,d,f=0)=>(d>0?u:l.len-u)+c*20.5/2+f,r=[],a=s.tracks,o=(l,c,u,d,f,p,h=0)=>{let m=a[c],x=s.mids[c],_=u>0?m:n(m),g=i(m,d,x,u,h),b=l==="rapid"?25:16,y=l==="rapid"?25:22;r.push({kind:l,path:_,y:e(_),cars:d,len:20,gap:.5,head:Nd(80,g,_.len-40,b,.9,f,p,y)})};o("rapid",2,-1,15,-18,40),o("local",1,1,10,-20,32),o("rapid",3,1,15,40,32),o("local",0,-1,10,62,30);for(let l of[...r]){let c=l.head,u=l.kind==="rapid"?11:l.cars,d=l.kind==="rapid"?(l.path===a[3]?1:-1)*4*20.5/2:0;r.push({...l,cars:u,head:f=>{let p=c(f-120);return p===null?null:p+d}})}for(let l of Fd){let c=a[3],u=Ud,d=12,f=2*kl,p=d*20.5+f,h=s.mids[3];r.push({kind:"nex",path:c,y:e(c),cars:d,len:20,gap:.5,split:6,splitGap:f,head:m=>{let x=h+u*(m-l);return x<80||x-p>c.len+50?null:x}})}return{runs:r,period:240}}var Ud=33.3,Fd=[-14,110],kl=3.4;function Gl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let a=n.head(r);if(a!==null)for(let o=0;o<n.cars;o++){let l=a-o*(n.len+n.gap)-(n.split&&o>=n.split?n.splitGap:0)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),f=n.y(l),p=n.y(c),h=new D((u.x+d.x)/2,(f+p)/2,(u.z+d.z)/2),m=new D(u.x-d.x,f-p,u.z-d.z).normalize(),x=new D().crossVectors(m,new D(0,1,0)).normalize(),_=new D().crossVectors(x,m),g=new Ut().makeBasis(x.multiplyScalar(-1),_,m).setPosition(h),b=o===0||o===n.cars-1||!!n.split&&(o===n.split-1||o===n.split);(o===n.cars-1||!!n.split&&o===n.split-1)&&g.multiply(new Ut().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:b,front:o===0,m:g})}}}return e}function Od(s){return(t,e,n=0)=>{let i=me(t,e);if(i.u<Di[0]-20||i.u>Di[1]+20)return!1;let r=s.vAt(0,i.u);return r!==r?!1:i.v>r-3.6-n&&i.v<r+50+n}}function Bd(s,t,e){let n=s.roads.filter(o=>Kr[o.k]&&!o.bridge).map(o=>({w:Kr[o.k],g:o.g})),i=(o,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let f=c[d-1][0],p=c[d-1][1],h=c[d][0]-f,m=c[d][1]-p,x=h*h+m*m||1,_=Math.max(0,Math.min(1,((o-f)*h+(l-p)*m)/x));u=Math.min(u,Math.hypot(o-f-h*_,l-p-m*_))}return u},r=(o,l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){let[p,h]=c[d],[m,x]=c[f];h>l!=x>l&&o<(m-p)*(l-h)/(x-h)+p&&(u=!u)}return u},a=e.filter(o=>Math.hypot(o.g[0][0],o.g[0][1])<900);return(o,l,c)=>{if(t(o,l,c+1))return!1;for(let u of n)if(i(o,l,u.g)<u.w/2+c)return!1;for(let u of a)if(Math.abs(u.g[0][0]-o)<150&&Math.abs(u.g[0][1]-l)<150&&r(o,l,u.g))return!1;return!0}}async function Vl(s,t=()=>{},e={}){Ka("summer");let[n,i,r,a,o,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await Ja(s.texture,e.normals),Pi.length=0,Wr.length=0,_o(!0),await t("data");let c=new $r(vo(n),vo(i)),u=dl(r),d=Od(u);c.flatten(()=>!1),c.override=(_,g,b)=>d(_,g,6)?Pn:b;let f=new ne;f.add(al(c,Mo(o,640,c),Mo(l,3e3,c),e.detail??1)),await t("ground"),f.add(xl(u)),f.add(Ml(u)),await t("rail");let p=(_,g)=>d(_,g,0),h=a.buildings.map((_,g)=>({id:-1-g,key:_.id,g:_.g,h:_.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));_o(!1),f.add(Rl(h,c,p,{radius:1400,keep:()=>!0})),f.add(Cl(r,c,Bd(r,d,h))),f.add(Pl(r,u,c,(_,g)=>d(_,g,0))),await t("town");let m=zl(u),x=[];for(let _ of["local","rapid","nex"])for(let g of[!1,!0])x.push(Bl(_,g));return{world:f,ground:c,lines:u,models:x,timetable:m,walkways:[...Pi],obstacles:[...Wr]}}function Hl(){let s=ul,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[Ie.x,Ie.z,s.y,s.fov],region:[-420,-380,420,380,-1e9]}}function Wl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(o=>o.kind===n.kind&&o.cab===n.cab),a=n.m.elements;e[i*13]=r;for(let o=0;o<3;o++)for(let l=0;l<4;l++)e[i*13+1+o*4+l]=a[l*4+o]}),e}var zd=Number(globalThis.process?.env?.MAX_TEX??2048);function Xl(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ql(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Xl(e,n);return i.getContext("2d").drawImage(t,0,0),ql(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(zd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=Xl(a,o);let u=l.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,a,o)}let c=l.getContext("2d").getImageData(0,0,a,o).data;return{w:a,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(t.data){let i=t.data,r=e*n,a=i.length/r,o=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<r;u++)for(let d=0;d<4;d++){let f=d<a?i[u*a+d]*l:d===3?255:a===1?i[u*a]*l:0;o[u*4+d]=Math.max(0,Math.min(255,Math.round(f)))}let c=new Uint8Array(r*4);for(let u=0;u<n;u++)c.set(o.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:c}}return console.warn("unreadable texture",s.name),null}async function Yl(s,t,e,n){let i=new Map,r=new Map,a=[],o=Object.keys(s);e.begin(o);let l=0,c=0;function u(b){if(!b)return-1;if(i.has(b))return i.get(b);let y=ql(b);if(!y)return i.set(b,-1),-1;let v=b.image,T=(b.wrapS===xe?1:0)|(b.wrapT===xe?2:0)|(b.colorSpace===zt?4:0)|(v.getContext?b.flipY?8:0:8);return e.texture(y.w,y.h,T,b.name||b.userData.surface||"",y.data),i.set(b,l),l++}function d(b){if(r.has(b))return r.get(b);let y=b,v=y.color??new St(1,1,1),T=y.emissive?y.emissive.clone().multiplyScalar(y.emissiveIntensity??1):new St(0,0,0),S=new Int32Array([u(y.map),u(y.emissiveMap),u(y.alphaMap)]),P=new Float32Array([v.r,v.g,v.b,T.r,T.g,T.b,y.roughness??1,y.metalness??0,y.opacity??1,y.alphaTest??0]),I=(y.transparent?1:0)|(y.side===Ne?2:0)|(y.side===Gr?4:0)|(y.vertexColors?8:0)|(b instanceof Rn?16:0)|(y.depthWrite===!1?32:0)|(y.blending===Ks?64:0);return e.material(P,S,I,JSON.stringify({type:b.type,name:b.name,...b.userData})),r.set(b,c),c++}let f=new Set;o.forEach((b,y)=>{let v=s[b];v.updateMatrixWorld(!0),v.traverseVisible(T=>{if(!(T instanceof kt)||T instanceof _i)return;if(Array.isArray(T.material)){f.add("multi-material "+T.name);return}!(T.material instanceof se)&&!(T.material instanceof Rn)&&f.add(T.material.type+" "+(T.material.name||T.name));let S=T instanceof Zn?T.count:1;for(let P=0;P<S;P++)a.push({era:y,mesh:T,instance:T instanceof Zn?P:-1})})});for(let b of f)console.warn("material kept as plain colour:",b);let p=new Ut,h=new Ut,m=new Et,x=new D,_=new St,g=0;if(globalThis.process?.env?.GEOSTATS){let b=new Map;for(let{mesh:y}of a){let v=y.geometry,T=v.attributes.position;if(!T)continue;let S=y.material,P=S.name||(S.vertexColors?"vc ":"")+(S.map?.name||S.map?.image?.width||"")+" #"+(S.color?.getHexString?.()??"")+(S.userData?.organic?" org":"")+(S.alphaTest?" cut":"");v.computeBoundingSphere();let I=v.boundingSphere.center.clone().applyMatrix4(y.matrixWorld),L=Math.hypot(I.x-10,I.z+8),R=L<150?0:L<300?1:L<600?2:3,M=b.get(P);M||(M=[0,0,0,0],b.set(P,M)),M[R]+=T.count}for(let[y,v]of[...b].sort((T,S)=>S[1].reduce((P,I)=>P+I)-T[1].reduce((P,I)=>P+I)).slice(0,30))console.log("geo",y.padEnd(28),v.map(T=>(T/1e3).toFixed(0)+"k").join(" "))}for(let{era:b,mesh:y,instance:v}of a){let T=y.geometry,S=T.attributes.position;if(!S)continue;T.attributes.normal||T.computeVertexNormals();let P=T.attributes.normal,I=T.attributes.uv,L=T.attributes.color,R=T.attributes.emissiveGain;p.copy(y.matrixWorld);let M=null;if(v>=0){let F=y;F.getMatrixAt(v,h),p.multiply(h),F.instanceColor&&(F.getColorAt(v,_),M=_)}m.getNormalMatrix(p);let A=S.count,E=T.index,w=E?E.count:A,C=d(y.material),O=new Float32Array(A*3),K=new Float32Array(A*3);for(let F=0;F<A;F++)x.fromBufferAttribute(S,F).applyMatrix4(p).toArray(O,F*3),x.fromBufferAttribute(P,F).applyNormalMatrix(m).toArray(K,F*3);let q=null,J=null,Q=null;if(I){q=new Float32Array(A*2);for(let F=0;F<A;F++)q[F*2]=I.getX(F),q[F*2+1]=I.getY(F)}if(L||M){J=new Float32Array(A*3);for(let F=0;F<A;F++)J[F*3]=L?L.getX(F):1,J[F*3+1]=L?L.getY(F):1,J[F*3+2]=L?L.getZ(F):1,M&&(J[F*3]*=M.r,J[F*3+1]*=M.g,J[F*3+2]*=M.b)}if(R){Q=new Float32Array(A);for(let F=0;F<A;F++)Q[F]=R.getX(F)}let bt=new Uint32Array(w);for(let F=0;F<w;F++)bt[F]=E?E.getX(F):F;if(p.determinant()<0)for(let F=0;F<w;F+=3){let H=bt[F+1];bt[F+1]=bt[F+2],bt[F+2]=H}await e.mesh({era:b,material:C,pos:O,nrm:K,uv:q,col:J,gain:Q,idx:bt}),n&&await n(++g,a.length)}for(let b of t.obstacles)e.obstacle(b);for(let b of t.walkways)e.walkway(b);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Fi={path:""};async function $l(s){let t=await fetch(Fi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new We(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Ci:zt,i.anisotropy=8,i.wrapS=i.wrapT=xe,i.needsUpdate=!0,i}var Zl={bin:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:$l};var Uo=null;function tc(){return Uo.wasmMemory?.buffer??Uo.HEAPU8.buffer}var Jr=null,jr=null;function zi(){let s=tc();return(!Jr||Jr.buffer!==s)&&(Jr=new Uint8Array(s)),Jr}function Kl(){let s=tc();return(!jr||jr.buffer!==s)&&(jr=new Float32Array(s)),jr}var Fe=s=>document.getElementById(s),Fo=document.getElementById("stage");function Jl(){let s=document,t=Fo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var Sn=new URLSearchParams(location.search),Qr=["overcast","clear"],Dn=Qr.includes(Sn.get("sky")??"")?Sn.get("sky"):"clear",ki=Dn==="clear"?"clear":"day",jl=[ki],kd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},ec={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Gd=ki,nc=Fe("status"),Vd=Fe("bar");function Ln(s,t){Vd.style.width=Math.round(s)+"%",t&&(nc.textContent=t)}var Oi=()=>new Promise(s=>setTimeout(s,0));async function No(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Oo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return zi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=ec[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let a=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,a]),this.M._free(a)}material(t,e,n,i){let r=this.put(t),a=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,a,n,i]),this.M._free(r),this.M._free(a)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Hd(){Ln(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createShinkoiwa(),...jl.map(p=>No(ec[p][0]))]);Uo=s,s._tp_threads(SHINKOIWA_THREADS),Ln(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Oi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u9AD8\u67B6\u3068\u99C5",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:a,walkways:o,obstacles:l}=await Vl(Zl,async p=>{let h=e.indexOf(p);Ln(5+(h+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[p]??p)),await Oi()}),c={[ki]:i};for(let p of r)c["car:"+p.name]=p.group;ts={models:r,timetable:a},Ln(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Oi();let u={};jl.forEach((p,h)=>u[p]=t[h]);let d=new Oo(s,u),f=performance.now();await Yl(c,{obstacles:l,walkways:o,layout:Hl()},d,async(p,h)=>{performance.now()-f>60&&(Ln(42+40*p/h),f=performance.now(),await Oi())});try{let[p,h,m]=await Promise.all([fetch(`data/clouds_${Dn}.json`).then(P=>P.json()),fetch(`data/clouds_${Dn}.webp`).then(P=>P.blob()).then(P=>createImageBitmap(P)),No(`data/clouds_${Dn}_clear.bin`)]),x=p.w,_=p.h,g=document.createElement("canvas");g.width=x,g.height=2*_;let b=g.getContext("2d",{willReadFrequently:!0});b.drawImage(h,0,0);let y=b.getImageData(0,0,x,2*_).data,v=new Uint8Array(x*_*4);for(let P=0;P<x*_;P++){let I=P*4;v[I]=y[I],v[I+1]=y[I+1],v[I+2]=y[I+2],v[I+3]=y[(x*_+P)*4]}let T=s._malloc(v.length),S=s._malloc(m.length);zi().set(v,T),zi().set(m,S),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[ki,T,x,_,p.e0,p.e1,p.scale,S,m.length]),s._free(T),s._free(S)}catch(p){console.warn("no clouds",p)}try{let p=await No(`data/gi_${Dn}.bin`),h=s._malloc(p.length);zi().set(p,h),s._tp_gi(h,p.length),s._free(h)}catch(p){console.warn("no gi.bin",p)}Ln(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Oi(),s.ccall("tp_finish",null,["string"],[Gd]),Ln(100,""),Wd(s)}var ts=null,Bi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function Ql(){let s=new URLSearchParams(location.search),t=Qr[(Qr.indexOf(Dn)+1)%Qr.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function Wd(s){let t=Fe("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(C=>{r=!!C},()=>{});let a=Fe("engine"),o=0;document.body.classList.add("ready");let l=Fe("info"),c=[.25,.33,.4,.5,.6,.75,1],u=Number(Sn.get("scale")??0)||.5,d=0,f=!Sn.get("scale"),p=(()=>{try{return localStorage.getItem("shinkoiwa_quality")}catch{return null}})(),h=Sn.has("quality")?Sn.get("quality")!=="0":p!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),x=-1e9,_=.5,g=new Set;function b(C){h=C,u=C?m():_,d=performance.now();try{localStorage.setItem("shinkoiwa_quality",C?"1":"0")}catch{}Fe("quality").textContent=C?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}b(h),Fe("quality").addEventListener("click",C=>{C.stopPropagation(),b(!h)}),Fe("season").textContent=Dn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Fe("season").addEventListener("click",C=>{C.stopPropagation(),Ql()});let y=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",C=>{y.has(C.code)&&!C.metaKey&&!C.ctrlKey&&!C.altKey&&g.add(C.code)}),window.addEventListener("keyup",C=>g.delete(C.code)),window.addEventListener("blur",()=>g.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(x=performance.now())}),window.addEventListener("pointermove",C=>{C.pointerType!=="mouse"&&(x=performance.now())});let v=Sn.get("perf")==="1";l.hidden=!v;let T=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",T),Fe("help").addEventListener("click",T),window.addEventListener("mousemove",C=>{document.pointerLockElement===t&&s._tp_look(C.movementX,C.movementY)}),window.addEventListener("keydown",C=>{if(!(C.metaKey||C.ctrlKey||C.altKey)){if(C.code in Bi){C.preventDefault(),s._tp_key(Bi[C.code],1);return}C.repeat||(C.code==="KeyT"?R=0:C.code==="KeyR"?s._tp_restart():C.code==="KeyH"?document.body.classList.toggle("help"):C.code==="KeyF"?Jl():C.code==="KeyP"?(v=!v,l.hidden=!v):C.code==="KeyG"?b(!h):C.code==="KeyY"?Ql():C.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",C=>{C.code in Bi&&s._tp_key(Bi[C.code],0)}),window.addEventListener("blur",()=>{for(let C of Object.values(Bi))s._tp_key(C,0)}),Fe("full").addEventListener("click",C=>{C.stopPropagation(),Jl()});let S=new Map;t.addEventListener("pointerdown",C=>{C.pointerType!=="mouse"&&(S.set(C.pointerId,{x:C.clientX,y:C.clientY}),document.body.classList.remove("help"),S.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",C=>{let O=S.get(C.pointerId);O&&(s._tp_look((C.clientX-O.x)*1.6,(C.clientY-O.y)*1.6),O.x=C.clientX,O.y=C.clientY)});let P=C=>{S.delete(C.pointerId),S.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",P),t.addEventListener("pointercancel",P);let I=performance.now(),L=40,R=Number(Sn.get("tt")??-30),M=0,A=0,E=null;function w(C){let O=Math.min(.072,(C-I)/1e3);I=C,g.size&&(x=C),h&&(u=C-x<400?_:m());let K=Math.max(1,Math.round(Fo.clientWidth*u)),q=Math.max(1,Math.round(Fo.clientHeight*u));(t.width!==K||t.height!==q)&&(t.width=K,t.height=q);let J=performance.now();if(R+=O,ts){let Gt=Wl(ts.models,Gl(ts.timetable,R));Gt.byteLength>A&&(M&&s._free(M),A=Gt.byteLength+1024,M=s._malloc(A)),Kl().set(Gt,M>>2),s._tp_cars(M,Gt.length/13)}let Q=s._tp_frame(O,K,q);(!E||E.width!==K||E.height!==q)&&(E=new ImageData(K,q)),E.data.set(zi().subarray(Q,Q+K*q*4)),e.putImageData(E,0,0);let bt=performance.now()-J;if(L=L*.9+bt*.1,f&&!h&&C-d>1500){let Gt=c.indexOf(u);L>42&&Gt>0?(u=c[Gt-1],d=C):L<20&&Gt<c.length-1&&(u=c[Gt+1],d=C),_=u}let F=s._tp_info()>>2,H=Kl();v&&(l.textContent=`${K}x${q}  ${L.toFixed(1)} ms  ${SHINKOIWA_THREADS} threads  ${H[F+1]} clusters  ${H[F+2]} tris  ${(H[F+3]/1e3).toFixed(0)}k px  x ${H[F+4].toFixed(2)} y ${H[F+10].toFixed(2)} z ${H[F+5].toFixed(2)}  scene ${H[F+9].toFixed(2)}M tris`),C-o>500&&(o=C,a.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${SHINKOIWA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${h?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${K}\xD7${q} ${L.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Fe("year").textContent=kd[ki]??"",requestAnimationFrame(w)}requestAnimationFrame(w)}Hd().catch(s=>{console.error(s),nc.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
