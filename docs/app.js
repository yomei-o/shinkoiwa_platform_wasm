(()=>{var dc=Object.defineProperty;var pc=(r,t,e)=>t in r?dc(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Qe=(r,t,e)=>pc(r,typeof t!="symbol"?t+"":t,e);var wa=1;var Aa=3,Ni=0,qr=1,Re=2;var Ea=1,eo=2;var Ra=100;var Ca=204,Pa=205;var Is=0,Ls=1,Ds=2,yr=3,Ns=4,Us=5,Fs=6,Os=7,no=0,Ia=1,La=2;var io=1,ro=2,so=3,oo=4,ao=5,lo=6,co=7,Bs="attached",Da="detached",uo=300;var Na=302;var ve=1e3,gi=1001,zs=1002,ks=1003;var Yr=1006;var Ua=1008;var Fa=1009;var ho=1015;var Oa=1023;var Ba=1028;var vi=2300,br=2301,mr=2302,Gs=2303,Vs=2400,Hs=2401,Ws=2402;var za=0;var Ui="",Xt="srgb",Xs="srgb-linear",qs="linear",gr="srgb";var xr=7680;var ka=519;var Ga=35044;var xi=2e3,Ys=2001;function mc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gc(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Zo={},vr=null;function Va(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function re(...r){r=Va(r);let t="THREE."+r.shift();if(vr)vr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Qt(...r){r=Va(r);let t="THREE."+r.shift();if(vr)vr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function _r(...r){let t=r.join(" ");t in Zo||(Zo[t]=!0,re(...r))}var xc={[Is]:Is,[Ds]:Fs,[Ns]:Ns,[yr]:Us,[Ls]:Ls,[Fs]:Ds,[Os]:Os,[Us]:yr},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rp=Math.PI/180,_c=180/Math.PI;function si(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[r&255]+_e[r>>8&255]+_e[r>>16&255]+_e[r>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Ft(r,t,e){return Math.max(t,Math.min(e,r))}function yc(r,t){return(r%t+t)%t}function os(r,t,e){return(1-e)*r+e*t}function fo(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bc(r,t){if(t.constructor===Float32Array)return r;let e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function vc(r,t){if(t.constructor===Float32Array)return r;let e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var xo=class xo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xo.prototype.isVector2=!0;var yt=xo,Se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[a+0],p=s[a+1],f=s[a+2],m=s[a+3];if(d!==m||l!==h||c!==p||u!==f){let _=l*h+c*p+u*f+d*m;_<0&&(h=-h,p=-p,f=-f,m=-m,_=-_);let g=1-o;if(_<.9995){let x=Math.acos(_),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+m*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+m*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],h=s[a+1],p=s[a+2],f=s[a+3];return t[e]=o*f+u*d+l*p-c*h,t[e+1]=l*f+u*h+c*d-o*p,t[e+2]=c*f+u*p+o*h-l*d,t[e+3]=u*f-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),h=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"YXZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"ZXY":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"ZYX":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"YZX":this._x=h*u*d+c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d-h*p*f;break;case"XZY":this._x=h*u*d-c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d+h*p*f;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ft(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_o=class _o{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ko.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return as.copy(this).projectOnVector(t),this.sub(as)}reflect(t){return this.sub(as.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_o.prototype.isVector3=!0;var N=_o,as=new N,Ko=new Se,yo=class yo{constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],f=n[8],m=i[0],_=i[3],g=i[6],x=i[1],y=i[4],M=i[7],v=i[2],w=i[5],S=i[8];return s[0]=a*m+o*x+l*v,s[3]=a*_+o*y+l*w,s[6]=a*g+o*M+l*S,s[1]=c*m+u*x+d*v,s[4]=c*_+u*y+d*w,s[7]=c*g+u*M+d*S,s[2]=h*m+p*x+f*v,s[5]=h*_+p*y+f*w,s[8]=h*g+p*M+f*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,f=e*d+n*h+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=d*m,t[1]=(i*c-u*n)*m,t[2]=(o*n-i*a)*m,t[3]=h*m,t[4]=(u*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=p*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ls.makeScale(t,e)),this}rotate(t){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ls.makeRotation(-t)),this}translate(t,e){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ls.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yo.prototype.isMatrix3=!0;var Dt=yo,ls=new Dt,Jo=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mc(){let r={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gr&&(i.r=on(i.r),i.g=on(i.g),i.b=on(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gr&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?qs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xs]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:Jo,fromXYZ:jo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:Jo,fromXYZ:jo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),r}var Be=Mc();function on(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ti(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Vn,Mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vn===void 0&&(Vn=$s("canvas")),Vn.width=t.width,Vn.height=t.height;let i=Vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=on(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sc=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(cs(i[a].image)):s.push(cs(i[a]))}else s=cs(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function cs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Tc=0,us=new N,$e=class r extends vn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=gi,i=gi,s=Yr,a=Ua,o=Oa,l=Fa,c=r.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=si(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(us).x}get height(){return this.source.getSize(us).y}get depth(){return this.source.getSize(us).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ve:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ve:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=uo;$e.DEFAULT_ANISOTROPY=1;var bo=class bo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],f=l[9],m=l[2],_=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(f-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(f+_)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(p+1)/2,v=(g+1)/2,w=(u+h)/4,S=(d+m)/4,A=(f+_)/4;return y>M&&y>v?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=S/n):M>v?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=A/i):v<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),n=S/s,i=A/s),this.set(n,i,s,e),this}let x=Math.sqrt((_-f)*(_-f)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(_-f)/x,this.y=(d-m)/x,this.z=(h-u)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this.w=Ft(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this.w=Ft(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bo.prototype.isVector4=!0;var We=bo;var Xr=class Xr{constructor(t,e,n,i,s,a,o,l,c,u,d,h,p,f,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,u,d,h,p,f,m,_)}set(t,e,n,i,s,a,o,l,c,u,d,h,p,f,m,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=f,g[11]=m,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Hn.setFromMatrixColumn(t,0).length(),s=1/Hn.setFromMatrixColumn(t,1).length(),a=1/Hn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=a*u,p=a*d,f=o*u,m=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=h-m*c,e[9]=-o*l,e[2]=m-h*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,f=c*u,m=c*d;e[0]=h+m*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-f,e[6]=m+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,f=c*u,m=c*d;e[0]=h-m*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*u,e[9]=m-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,f=o*u,m=o*d;e[0]=l*u,e[4]=f*c-p,e[8]=h*c+m,e[1]=l*d,e[5]=m*c+h,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,f=o*l,m=o*c;e[0]=l*u,e[4]=m-h*d,e[8]=f*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+f,e[10]=h-m*d}else if(t.order==="XZY"){let h=a*l,p=a*c,f=o*l,m=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+m,e[5]=a*u,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*u,e[10]=m*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wc,t,Ac)}lookAt(t,e,n){let i=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),gn.crossVectors(n,Le),gn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),gn.crossVectors(n,Le)),gn.normalize(),$i.crossVectors(Le,gn),i[0]=gn.x,i[4]=$i.x,i[8]=Le.x,i[1]=gn.y,i[5]=$i.y,i[9]=Le.y,i[2]=gn.z,i[6]=$i.z,i[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],f=n[2],m=n[6],_=n[10],g=n[14],x=n[3],y=n[7],M=n[11],v=n[15],w=i[0],S=i[4],A=i[8],C=i[12],R=i[1],L=i[5],D=i[9],G=i[13],P=i[2],b=i[6],T=i[10],E=i[14],U=i[3],I=i[7],F=i[11],O=i[15];return s[0]=a*w+o*R+l*P+c*U,s[4]=a*S+o*L+l*b+c*I,s[8]=a*A+o*D+l*T+c*F,s[12]=a*C+o*G+l*E+c*O,s[1]=u*w+d*R+h*P+p*U,s[5]=u*S+d*L+h*b+p*I,s[9]=u*A+d*D+h*T+p*F,s[13]=u*C+d*G+h*E+p*O,s[2]=f*w+m*R+_*P+g*U,s[6]=f*S+m*L+_*b+g*I,s[10]=f*A+m*D+_*T+g*F,s[14]=f*C+m*G+_*E+g*O,s[3]=x*w+y*R+M*P+v*U,s[7]=x*S+y*L+M*b+v*I,s[11]=x*A+y*D+M*T+v*F,s[15]=x*C+y*G+M*E+v*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],f=t[3],m=t[7],_=t[11],g=t[15],x=l*p-c*h,y=o*p-c*d,M=o*h-l*d,v=a*p-c*u,w=a*h-l*u,S=a*d-o*u;return e*(m*x-_*y+g*M)-n*(f*x-_*v+g*w)+i*(f*y-m*v+g*S)-s*(f*M-m*w+_*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],f=t[12],m=t[13],_=t[14],g=t[15],x=e*o-n*a,y=e*l-i*a,M=e*c-s*a,v=n*l-i*o,w=n*c-s*o,S=i*c-s*l,A=u*m-d*f,C=u*_-h*f,R=u*g-p*f,L=d*_-h*m,D=d*g-p*m,G=h*g-p*_,P=x*G-y*D+M*L+v*R-w*C+S*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/P;return t[0]=(o*G-l*D+c*L)*b,t[1]=(i*D-n*G-s*L)*b,t[2]=(m*S-_*w+g*v)*b,t[3]=(h*w-d*S-p*v)*b,t[4]=(l*R-a*G-c*C)*b,t[5]=(e*G-i*R+s*C)*b,t[6]=(_*M-f*S-g*y)*b,t[7]=(u*S-h*M+p*y)*b,t[8]=(a*D-o*R+c*A)*b,t[9]=(n*R-e*D-s*A)*b,t[10]=(f*w-m*M+g*x)*b,t[11]=(d*M-u*w-p*x)*b,t[12]=(o*C-a*L-l*A)*b,t[13]=(e*L-n*C+i*A)*b,t[14]=(m*y-f*v-_*x)*b,t[15]=(u*v-d*y+h*x)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,f=s*d,m=a*u,_=a*d,g=o*d,x=l*c,y=l*u,M=l*d,v=n.x,w=n.y,S=n.z;return i[0]=(1-(m+g))*v,i[1]=(p+M)*v,i[2]=(f-y)*v,i[3]=0,i[4]=(p-M)*w,i[5]=(1-(h+g))*w,i[6]=(_+x)*w,i[7]=0,i[8]=(f+y)*S,i[9]=(_-x)*S,i[10]=(1-(h+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Hn.set(i[0],i[1],i[2]).length(),o=Hn.set(i[4],i[5],i[6]).length(),l=Hn.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Ge.copy(this);let c=1/a,u=1/o,d=1/l;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=u,Ge.elements[5]*=u,Ge.elements[6]*=u,Ge.elements[8]*=d,Ge.elements[9]*=d,Ge.elements[10]*=d,e.setFromRotationMatrix(Ge),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=xi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i),f,m;if(l)f=s/(a-s),m=a*s/(a-s);else if(o===xi)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Ys)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=xi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i),f,m;if(l)f=1/(a-s),m=a/(a-s);else if(o===xi)f=-2/(a-s),m=-(a+s)/(a-s);else if(o===Ys)f=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xr.prototype.isMatrix4=!0;var Ht=Xr,Hn=new N,Ge=new Ht,wc=new N(0,0,0),Ac=new N(1,1,1),gn=new N,$i=new N,Le=new N,Qo=new Ht,ta=new Se,an=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ta.setFromEuler(this),this.setFromQuaternion(ta,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ec=0,ea=new N,Wn=new Se,tn=new Ht,Zi=new N,ci=new N,Rc=new N,Cc=new Se,na=new N(1,0,0),ia=new N(0,1,0),ra=new N(0,0,1),sa={type:"added"},Pc={type:"removed"},Xn={type:"childadded",child:null},hs={type:"childremoved",child:null},ln=class r extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new an,n=new Se,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Dt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.premultiply(Wn),this}rotateX(t){return this.rotateOnAxis(na,t)}rotateY(t){return this.rotateOnAxis(ia,t)}rotateZ(t){return this.rotateOnAxis(ra,t)}translateOnAxis(t,e){return ea.copy(t).applyQuaternion(this.quaternion),this.position.add(ea.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(na,t)}translateY(t){return this.translateOnAxis(ia,t)}translateZ(t){return this.translateOnAxis(ra,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zi.copy(t):Zi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(ci,Zi,this.up):tn.lookAt(Zi,ci,this.up),this.quaternion.setFromRotationMatrix(tn),i&&(tn.extractRotation(i.matrixWorld),Wn.setFromRotationMatrix(tn),this.quaternion.premultiply(Wn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sa),Xn.child=t,this.dispatchEvent(Xn),Xn.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pc),hs.child=t,this.dispatchEvent(hs),hs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sa),Xn.child=t,this.dispatchEvent(Xn),Xn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,t,Rc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,Cc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new N(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ue=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ha={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function fs(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Be.workingColorSpace){if(t=yc(t,1),e=Ft(e,0,1),n=Ft(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=fs(a,s,t+1/3),this.g=fs(a,s,t),this.b=fs(a,s,t-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(t,e=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xt){let n=Ha[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xt){return Be.workingToColorSpace(ye.copy(this),t),Math.round(Ft(ye.r*255,0,255))*65536+Math.round(Ft(ye.g*255,0,255))*256+Math.round(Ft(ye.b*255,0,255))}getHexString(t=Xt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(ye.copy(this),e);let n=ye.r,i=ye.g,s=ye.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Xt){Be.workingToColorSpace(ye.copy(this),t);let e=ye.r,n=ye.g,i=ye.b;return t!==Xt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(Ki);let n=os(xn.h,Ki.h,e),i=os(xn.s,Ki.s,e),s=os(xn.l,Ki.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ye=new Rt;Rt.NAMES=Ha;var Ve=new N,en=new N,ds=new N,nn=new N,qn=new N,Yn=new N,oa=new N,ps=new N,ms=new N,gs=new N,xs=new We,_s=new We,ys=new We,bn=class r{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ve.subVectors(t,e),i.cross(Ve);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ve.subVectors(i,e),en.subVectors(n,e),ds.subVectors(t,e);let a=Ve.dot(Ve),o=Ve.dot(en),l=Ve.dot(ds),c=en.dot(en),u=en.dot(ds),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,f=(a*u-o*l)*h;return s.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return xs.setScalar(0),_s.setScalar(0),ys.setScalar(0),xs.fromBufferAttribute(t,e),_s.fromBufferAttribute(t,n),ys.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xs,s.x),a.addScaledVector(_s,s.y),a.addScaledVector(ys,s.z),a}static isFrontFacing(t,e,n,i){return Ve.subVectors(n,e),en.subVectors(t,e),Ve.cross(en).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ve.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Ve.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;qn.subVectors(i,n),Yn.subVectors(s,n),ps.subVectors(t,n);let l=qn.dot(ps),c=Yn.dot(ps);if(l<=0&&c<=0)return e.copy(n);ms.subVectors(t,i);let u=qn.dot(ms),d=Yn.dot(ms);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(qn,a);gs.subVectors(t,s);let p=qn.dot(gs),f=Yn.dot(gs);if(f>=0&&p<=f)return e.copy(s);let m=p*c-l*f;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Yn,o);let _=u*f-p*d;if(_<=0&&d-u>=0&&p-f>=0)return oa.subVectors(s,i),o=(d-u)/(d-u+(p-f)),e.copy(i).addScaledVector(oa,o);let g=1/(_+m+h);return a=m*g,o=h*g,e.copy(n).addScaledVector(qn,a).addScaledVector(Yn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xe=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(He.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(He.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=He.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,He):He.fromBufferAttribute(s,a),He.applyMatrix4(t.matrixWorld),this.expandByPoint(He);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ji.copy(n.boundingBox)),Ji.applyMatrix4(t.matrixWorld),this.union(Ji)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,He),He.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ui),ji.subVectors(this.max,ui),$n.subVectors(t.a,ui),Zn.subVectors(t.b,ui),Kn.subVectors(t.c,ui),_n.subVectors(Zn,$n),yn.subVectors(Kn,Zn),Pn.subVectors($n,Kn);let e=[0,-_n.z,_n.y,0,-yn.z,yn.y,0,-Pn.z,Pn.y,_n.z,0,-_n.x,yn.z,0,-yn.x,Pn.z,0,-Pn.x,-_n.y,_n.x,0,-yn.y,yn.x,0,-Pn.y,Pn.x,0];return!bs(e,$n,Zn,Kn,ji)||(e=[1,0,0,0,1,0,0,0,1],!bs(e,$n,Zn,Kn,ji))?!1:(Qi.crossVectors(_n,yn),e=[Qi.x,Qi.y,Qi.z],bs(e,$n,Zn,Kn,ji))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,He).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(He).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new N,new N,new N,new N,new N,new N,new N,new N],He=new N,Ji=new Xe,$n=new N,Zn=new N,Kn=new N,_n=new N,yn=new N,Pn=new N,ui=new N,ji=new N,Qi=new N,In=new N;function bs(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){In.fromArray(r,s);let o=i.x*Math.abs(In.x)+i.y*Math.abs(In.y)+i.z*Math.abs(In.z),l=t.dot(In),c=e.dot(In),u=n.dot(In);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ce=new N,tr=new yt,Ic=0,be=class extends vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ic++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=ho,this.version=0,this._normalizationScale=t!==void 0?fo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vc(t,this.array)}};var wr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mt=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lc=new Xe,hi=new N,vs=new N,cn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lc.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hi.subVectors(t,this.center);let e=hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(hi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hi.copy(t.center).add(vs)),this.expandByPoint(hi.copy(t.center).sub(vs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dc=0,Oe=new Ht,Ms=new ln,Jn=new N,De=new Xe,fi=new Xe,de=new N,Wt=class r extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?Ar:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Dt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oe.makeRotationFromQuaternion(t),this.applyMatrix4(Oe),this}rotateX(t){return Oe.makeRotationX(t),this.applyMatrix4(Oe),this}rotateY(t){return Oe.makeRotationY(t),this.applyMatrix4(Oe),this}rotateZ(t){return Oe.makeRotationZ(t),this.applyMatrix4(Oe),this}translate(t,e,n){return Oe.makeTranslation(t,e,n),this.applyMatrix4(Oe),this}scale(t,e,n){return Oe.makeScale(t,e,n),this.applyMatrix4(Oe),this}lookAt(t){return Ms.lookAt(t),Ms.updateMatrix(),this.applyMatrix4(Ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];De.setFromBufferAttribute(s),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,De.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,De.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(De.min),this.boundingBox.expandByPoint(De.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(De.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];fi.setFromBufferAttribute(o),this.morphTargetsRelative?(de.addVectors(De.min,fi.min),De.expandByPoint(de),de.addVectors(De.max,fi.max),De.expandByPoint(de)):(De.expandByPoint(fi.min),De.expandByPoint(fi.max))}De.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)de.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(de));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)de.fromBufferAttribute(o,c),l&&(Jn.fromBufferAttribute(t,c),de.add(Jn)),i=Math.max(i,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let u=new N,d=new N,h=new N,p=new yt,f=new yt,m=new yt,_=new N,g=new N;function x(C,R,L){c[C]=c[R]=c[L]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),p.fromBufferAttribute(s,C),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,L),d.sub(u),h.sub(u),f.sub(p),m.sub(p);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(D),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(D),o[C].add(_),o[R].add(_),o[L].add(_),l[C].add(g),l[R].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,R=y.length;C<R;++C){let L=y[C],D=L.start,G=L.count;for(let P=D,b=D+G;P<b;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new N,v=new N,w=new N,S=new N;function A(C){w.fromBufferAttribute(i,C),S.copy(w);let R=o[C];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),v.crossVectors(S,R);let D=v.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,R=n.count;C<R;++C)c[C]&&A(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(t)for(let h=0,p=t.count;h<p;h+=3){let f=t.getX(h+0),m=t.getX(h+1),_=t.getX(h+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)de.fromBufferAttribute(t,e),de.normalize(),t.setXYZ(e,de.x,de.y,de.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,f=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let g=0;g<u;g++)h[f++]=c[p++]}return new be(h,u,d)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ss=new N,Nc=new N,Uc=new Dt,Er=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ss.subVectors(n,e).cross(Nc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ss),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uc.getNormalMatrix(t),i=this.coplanarPoint(Ss).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fc=0,Mi=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Ea,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Er().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new N,Ts=new N,er=new N,nr=new N,Si=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ts.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Ts);let s=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=nr.dot(this.direction),l=-nr.dot(er),c=nr.lengthSq(),u=Math.abs(1-a*a),d,h,p,f;if(u>0)if(d=a*l-o,h=a*o-l,f=s*u,d>=0)if(h>=-f)if(h<=f){let m=1/u;d*=m,h*=m,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-f?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=f?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ts).addScaledVector(er,h),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),i=sn.dot(sn)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,f=e.x-a.x,m=e.y-a.y,_=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),v=Math.abs(c),w=Math.abs(u),S,A,C,R,L,D,G,P,b,T,E,U;if(M>=v&&M>=w?(C=l,D=d,b=f,U=g,l>=0?(S=c,A=u,R=h,L=p,G=m,P=_,T=x,E=y):(S=u,A=c,R=p,L=h,G=_,P=m,T=y,E=x)):v>=w?(C=c,D=h,b=m,U=x,c>=0?(S=u,A=l,R=p,L=d,G=_,P=f,T=y,E=g):(S=l,A=u,R=d,L=p,G=f,P=_,T=g,E=y)):(C=u,D=p,b=_,U=y,u>=0?(S=l,A=c,R=d,L=h,G=f,P=m,T=g,E=x):(S=c,A=l,R=h,L=d,G=m,P=f,T=x,E=g)),C===0)return null;let I=S/C,F=A/C,O=1/C,nt=R-I*D,V=L-F*D,Ct=G-I*b,St=P-F*b,pt=T-I*U,j=E-F*U,ne=pt*St-j*Ct,jt=nt*j-V*pt,Vt=Ct*V-St*nt;if(i){if(ne<0||jt<0||Vt<0)return null}else if((ne<0||jt<0||Vt<0)&&(ne>0||jt>0||Vt>0))return null;let Ae=ne+jt+Vt;if(Ae===0)return null;let xe=O*(ne*D+jt*b+Vt*U);return(Ae>0?xe<0:xe>0)?null:this.at(xe/Ae,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},aa=new Ht,Ln=new Si,ir=new cn,la=new N,rr=new N,sr=new N,or=new N,ws=new N,ar=new N,ca=new N,lr=new N,$t=class extends ln{constructor(t=new Wt,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(ws.fromBufferAttribute(d,t),a?ar.addScaledVector(ws,u):ar.addScaledVector(ws.sub(e),u))}e.add(ar)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),Ln.copy(t.ray).recast(t.near),!(ir.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(ir,la)===null||Ln.origin.distanceToSquared(la)>(t.far-t.near)**2))&&(aa.copy(s).invert(),Ln.copy(t.ray).applyMatrix4(aa),!(n.boundingBox!==null&&Ln.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ln)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,m=h.length;f<m;f++){let _=h[f],g=a[_.materialIndex],x=Math.max(_.start,p.start),y=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let M=x,v=y;M<v;M+=3){let w=o.getX(M),S=o.getX(M+1),A=o.getX(M+2);i=cr(this,g,t,n,c,u,d,w,S,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let _=f,g=m;_<g;_+=3){let x=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);i=cr(this,a,t,n,c,u,d,x,y,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,m=h.length;f<m;f++){let _=h[f],g=a[_.materialIndex],x=Math.max(_.start,p.start),y=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=x,v=y;M<v;M+=3){let w=M,S=M+1,A=M+2;i=cr(this,g,t,n,c,u,d,w,S,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let _=f,g=m;_<g;_+=3){let x=_,y=_+1,M=_+2;i=cr(this,a,t,n,c,u,d,x,y,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function Oc(r,t,e,n,i,s,a,o){let l;if(t.side===qr?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Ni,o),l===null)return null;lr.copy(o),lr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:r}}function cr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,rr),r.getVertexPosition(l,sr),r.getVertexPosition(c,or);let u=Oc(r,t,e,n,rr,sr,or,ca);if(u){let d=new N;bn.getBarycoord(ca,rr,sr,or,d),i&&(u.uv=bn.getInterpolatedAttribute(i,o,l,c,d,new yt)),s&&(u.uv1=bn.getInterpolatedAttribute(s,o,l,c,d,new yt)),a&&(u.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};bn.getNormal(rr,sr,or,h.normal),u.face=h,u.barycoord=d}return u}var di=new We,ua=new We,ha=new We,Bc=new We,fa=new Ht,ur=new N,As=new cn,da=new Ht,Es=new Si,Ti=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bs,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ur),this.boundingBox.expandByPoint(ur)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ur),this.boundingSphere.expandByPoint(ur)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(i),t.ray.intersectsSphere(As)!==!1&&(da.copy(i).invert(),Es.copy(t.ray).applyMatrix4(da),!(this.boundingBox!==null&&Es.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new We,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Da?this.bindMatrixInverse.copy(this.bindMatrix).invert():re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ua.fromBufferAttribute(i.attributes.skinIndex,t),ha.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(di.copy(e),e.set(0,0,0,0)):(di.set(e.x,e.y,e.z,1),e.set(0,0,0)),di.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=ha.getComponent(s);if(a!==0){let o=ua.getComponent(s);fa.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Bc.copy(di).applyMatrix4(fa),a)}}return e.isVector4&&(e.w=di.w),e.applyMatrix4(this.bindMatrixInverse)}};var Rr=class extends $e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=ks,u=ks,d,h){super(null,a,o,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jn=new Ht,pa=new Ht,hr=[],ma=new Xe,zc=new Ht,pi=new $t,mi=new cn,ni=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jn),ma.copy(t.boundingBox).applyMatrix4(jn),this.boundingBox.union(ma)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jn),mi.copy(t.boundingSphere).applyMatrix4(jn),this.boundingSphere.union(mi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pi.geometry=this.geometry,pi.material=this.material,pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mi.copy(this.boundingSphere),mi.applyMatrix4(n),t.ray.intersectsSphere(mi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,jn),pa.multiplyMatrices(n,jn),pi.matrixWorld=pa,pi.raycast(t,hr);for(let a=0,o=hr.length;a<o;a++){let l=hr[a];l.instanceId=s,l.object=this,e.push(l)}hr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,Ba,ho));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Te=class extends $e{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ae=class r extends Wt{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;f("z","y","x",-1,-1,n,e,t,a,s,0),f("z","y","x",1,-1,n,e,-t,a,s,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function f(m,_,g,x,y,M,v,w,S,A,C){let R=M/S,L=v/A,D=M/2,G=v/2,P=w/2,b=S+1,T=A+1,E=0,U=0,I=new N;for(let F=0;F<T;F++){let O=F*L-G;for(let nt=0;nt<b;nt++){let V=nt*R-D;I[m]=V*x,I[_]=O*y,I[g]=P,c.push(I.x,I.y,I.z),I[m]=0,I[_]=0,I[g]=w>0?1:-1,u.push(I.x,I.y,I.z),d.push(nt/S),d.push(1-F/A),E+=1}}for(let F=0;F<A;F++)for(let O=0;O<S;O++){let nt=h+O+b*F,V=h+O+b*(F+1),Ct=h+(O+1)+b*(F+1),St=h+(O+1)+b*F;l.push(nt,V,St),l.push(V,Ct,St),U+=6}o.addGroup(p,U,C),p+=U,h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fe=class r extends Wt{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],h=[],p=[],f=0,m=[],_=n/2,g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function x(){let M=new N,v=new N,w=0,S=(e-t)/n;for(let A=0;A<=s;A++){let C=[],R=A/s,L=R*(e-t)+t;for(let D=0;D<=i;D++){let G=D/i,P=G*l+o,b=Math.sin(P),T=Math.cos(P);v.x=L*b,v.y=-R*n+_,v.z=L*T,d.push(v.x,v.y,v.z),M.set(b,S,T).normalize(),h.push(M.x,M.y,M.z),p.push(G,1-R),C.push(f++)}m.push(C)}for(let A=0;A<i;A++)for(let C=0;C<s;C++){let R=m[C][A],L=m[C+1][A],D=m[C+1][A+1],G=m[C][A+1];(t>0||C!==0)&&(u.push(R,L,G),w+=3),(e>0||C!==s-1)&&(u.push(L,D,G),w+=3)}c.addGroup(g,w,0),g+=w}function y(M){let v=f,w=new yt,S=new N,A=0,C=M===!0?t:e,R=M===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,_*R,0),h.push(0,R,0),p.push(.5,.5),f++;let L=f;for(let D=0;D<=i;D++){let P=D/i*l+o,b=Math.cos(P),T=Math.sin(P);S.x=C*T,S.y=_*R,S.z=C*b,d.push(S.x,S.y,S.z),h.push(0,R,0),w.x=b*.5+.5,w.y=T*.5*R+.5,p.push(w.x,w.y),f++}for(let D=0;D<i;D++){let G=v+D,P=L+D;M===!0?u.push(P,P+1,G):u.push(P+1,P,G),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ne=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let u=n[i],h=n[i+1]-u,p=(a-u)/h;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new yt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],s=[],a=[],o=new N,l=new Ht;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ft(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(Ft(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let f=1;f<=t;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ii=class extends Ne{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cr=class extends ii{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function po(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,i(a,o,h,p)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var ga=new N,xa=new N,Rs=new po,Cs=new po,Ps=new po,Pr=class extends Ne{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(xa.subVectors(i[0],i[1]).add(i[0]),c=xa);let d=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(ga.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p);m<1e-4&&(m=1),f<1e-4&&(f=m),_<1e-4&&(_=m),Rs.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,f,m,_),Cs.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,f,m,_),Ps.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,f,m,_)}else this.curveType==="catmullrom"&&(Rs.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Cs.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ps.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Rs.calc(l),Cs.calc(l),Ps.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _a(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function kc(r,t){let e=1-r;return e*e*t}function Gc(r,t){return 2*(1-r)*r*t}function Vc(r,t){return r*r*t}function yi(r,t,e,n){return kc(r,t)+Gc(r,e)+Vc(r,n)}function Hc(r,t){let e=1-r;return e*e*e*t}function Wc(r,t){let e=1-r;return 3*e*e*r*t}function Xc(r,t){return 3*(1-r)*r*r*t}function qc(r,t){return r*r*r*t}function bi(r,t,e,n,i){return Hc(r,t)+Wc(r,e)+Xc(r,n)+qc(r,i)}var wi=class extends Ne{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bi(t,i.x,s.x,a.x,o.x),bi(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends Ne{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bi(t,i.x,s.x,a.x,o.x),bi(t,i.y,s.y,a.y,o.y),bi(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ai=class extends Ne{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Ne{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ei=class extends Ne{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(yi(t,i.x,s.x,a.x),yi(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Ne{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(yi(t,i.x,s.x,a.x),yi(t,i.y,s.y,a.y),yi(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ri=class extends Ne{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(_a(o,l.x,c.x,u.x,d.x),_a(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},Zs=Object.freeze({__proto__:null,ArcCurve:Cr,CatmullRomCurve3:Pr,CubicBezierCurve:wi,CubicBezierCurve3:Ir,EllipseCurve:ii,LineCurve:Ai,LineCurve3:Lr,QuadraticBezierCurve:Ei,QuadraticBezierCurve3:Dr,SplineCurve:Ri}),Nr=class extends Ne{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Zs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ci=class extends Nr{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ai(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ei(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new wi(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ri(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new ii(t,e,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends Ci{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ci().fromJSON(i))}return this}};function Yc(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Wa(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=jc(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let u=o,d=l;for(let h=e;h<i;h+=e){let p=r[h],f=r[h+1];p<o&&(o=p),f<l&&(l=f),p>u&&(u=p),f>d&&(d=f)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Pi(s,a,e,o,l,c,0),a}function Wa(r,t,e,n,i){let s;if(i===cu(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=ya(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=ya(a/n|0,r[a],r[a+1],s);return s&&ri(s,s.next)&&(Li(s),s=s.next),s}function Un(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ri(e,e.next)||te(e.prev,e,e.next)===0)){if(Li(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pi(r,t,e,n,i,s,a){if(!r)return;!a&&s&&iu(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Zc(r,n,i,s):$c(r)){t.push(l.i,r.i,c.i),Li(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Kc(Un(r),t),Pi(r,t,e,n,i,s,2)):a===2&&Jc(r,t,e,n,i,s):Pi(Un(r),t,e,n,i,s,1);break}}}function $c(r){let t=r.prev,e=r,n=r.next;if(te(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,s,a),d=Math.min(o,l,c),h=Math.max(i,s,a),p=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=u&&f.x<=h&&f.y>=d&&f.y<=p&&_i(i,o,s,l,a,c,f.x,f.y)&&te(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zc(r,t,e,n){let i=r.prev,s=r,a=r.next;if(te(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,u=i.y,d=s.y,h=a.y,p=Math.min(o,l,c),f=Math.min(u,d,h),m=Math.max(o,l,c),_=Math.max(u,d,h),g=Ks(p,f,t,e,n),x=Ks(m,_,t,e,n),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=p&&y.x<=m&&y.y>=f&&y.y<=_&&y!==i&&y!==a&&_i(o,u,l,d,c,h,y.x,y.y)&&te(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=m&&M.y>=f&&M.y<=_&&M!==i&&M!==a&&_i(o,u,l,d,c,h,M.x,M.y)&&te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=m&&y.y>=f&&y.y<=_&&y!==i&&y!==a&&_i(o,u,l,d,c,h,y.x,y.y)&&te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=m&&M.y>=f&&M.y<=_&&M!==i&&M!==a&&_i(o,u,l,d,c,h,M.x,M.y)&&te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kc(r,t){let e=r;do{let n=e.prev,i=e.next.next;!ri(n,i)&&qa(n,e,e.next,i)&&Ii(n,i)&&Ii(i,n)&&(t.push(n.i,e.i,i.i),Li(e),Li(e.next),e=r=i),e=e.next}while(e!==r);return Un(e)}function Jc(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ou(a,o)){let l=Ya(a,o);a=Un(a,a.next),l=Un(l,l.next),Pi(a,t,e,n,i,s,0),Pi(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function jc(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=Wa(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(su(c))}i.sort(Qc);for(let s=0;s<i.length;s++)e=tu(i[s],e);return e}function Qc(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function tu(r,t){let e=eu(r,t);if(!e)return t;let n=Ya(e,r);return Un(n,n.next),Un(e,e.next)}function eu(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(ri(r,e))return e;do{if(ri(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xa(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ii(e,r)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&nu(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function nu(r,t){return te(r.prev,r,t.prev)<0&&te(t.next,r,r.next)<0}function iu(r,t,e,n){let i=r;do i.z===0&&(i.z=Ks(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,ru(i)}function ru(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Ks(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function su(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Xa(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function _i(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Xa(r,t,e,n,i,s,a,o)}function ou(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!au(r,t)&&(Ii(r,t)&&Ii(t,r)&&lu(r,t)&&(te(r.prev,r,t.prev)||te(r,t.prev,t))||ri(r,t)&&te(r.prev,r,r.next)>0&&te(t.prev,t,t.next)>0)}function te(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ri(r,t){return r.x===t.x&&r.y===t.y}function qa(r,t,e,n){let i=dr(te(r,t,e)),s=dr(te(r,t,n)),a=dr(te(e,n,r)),o=dr(te(e,n,t));return!!(i!==s&&a!==o||i===0&&fr(r,e,t)||s===0&&fr(r,n,t)||a===0&&fr(e,r,n)||o===0&&fr(e,t,n))}function fr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function dr(r){return r>0?1:r<0?-1:0}function au(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&qa(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ii(r,t){return te(r.prev,r,r.next)<0?te(r,t,r.next)>=0&&te(r,r.prev,t)>=0:te(r,t,r.prev)<0||te(r,r.next,t)<0}function lu(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Ya(r,t){let e=Js(r.i,r.x,r.y),n=Js(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ya(r,t,e,n){let i=Js(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Li(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Js(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cu(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var js=class{static triangulate(t,e,n=2){return Yc(t,e,n)}},Dn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ba(t),va(n,t);let a=t.length;e.forEach(ba);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,va(n,e[l]);let o=js.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ba(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function va(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Mn=class r extends Wt{constructor(t=new un([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Mt(i,3)),this.setAttribute("uv",new Mt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:uu,y,M=!1,v,w,S,A;if(g){y=g.getSpacedPoints(u),M=!0,h=!1;let at=g.isCatmullRomCurve3?g.closed:!1;v=g.computeFrenetFrames(u,at),w=new N,S=new N,A=new N}h||(_=0,p=0,f=0,m=0);let C=o.extractPoints(c),R=C.shape,L=C.holes;if(!Dn.isClockWise(R)){R=R.reverse();for(let at=0,mt=L.length;at<mt;at++){let gt=L[at];Dn.isClockWise(gt)&&(L[at]=gt.reverse())}}function G(at){let gt=10000000000000001e-36,ot=at[0];for(let Tt=1;Tt<=at.length;Tt++){let Ut=Tt%at.length,Nt=at[Ut],qt=Nt.x-ot.x,xt=Nt.y-ot.y,ie=qt*qt+xt*xt,Y=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(ot.x),Math.abs(ot.y)),X=gt*Y*Y;if(ie<=X){at.splice(Ut,1),Tt--;continue}ot=Nt}}G(R),L.forEach(G);let P=L.length,b=R;for(let at=0;at<P;at++){let mt=L[at];R=R.concat(mt)}function T(at,mt,gt){return mt||Qt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,gt)}let E=R.length;function U(at,mt,gt){let ot,Tt,Ut,Nt=at.x-mt.x,qt=at.y-mt.y,xt=gt.x-at.x,ie=gt.y-at.y,Y=Nt*Nt+qt*qt,X=Nt*ie-qt*xt;if(Math.abs(X)>Number.EPSILON){let z=Math.sqrt(Y),k=Math.sqrt(xt*xt+ie*ie),H=mt.x-qt/z,W=mt.y+Nt/z,q=gt.x-ie/k,$=gt.y+xt/k,K=((q-H)*ie-($-W)*xt)/(Nt*ie-qt*xt);ot=H+Nt*K-at.x,Tt=W+qt*K-at.y;let Z=ot*ot+Tt*Tt;if(Z<=2)return new yt(ot,Tt);Ut=Math.sqrt(Z/2)}else{let z=!1;Nt>Number.EPSILON?xt>Number.EPSILON&&(z=!0):Nt<-Number.EPSILON?xt<-Number.EPSILON&&(z=!0):Math.sign(qt)===Math.sign(ie)&&(z=!0),z?(ot=-qt,Tt=Nt,Ut=Math.sqrt(Y)):(ot=Nt,Tt=qt,Ut=Math.sqrt(Y/2))}return new yt(ot/Ut,Tt/Ut)}let I=[];for(let at=0,mt=b.length,gt=mt-1,ot=at+1;at<mt;at++,gt++,ot++)gt===mt&&(gt=0),ot===mt&&(ot=0),I[at]=U(b[at],b[gt],b[ot]);let F=[],O,nt=I.concat();for(let at=0,mt=P;at<mt;at++){let gt=L[at];O=[];for(let ot=0,Tt=gt.length,Ut=Tt-1,Nt=ot+1;ot<Tt;ot++,Ut++,Nt++)Ut===Tt&&(Ut=0),Nt===Tt&&(Nt=0),O[ot]=U(gt[ot],gt[Ut],gt[Nt]);F.push(O),nt=nt.concat(O)}let V;if(_===0)V=Dn.triangulateShape(b,L);else{let at=[],mt=[];for(let gt=0;gt<_;gt++){let ot=gt/_,Tt=p*Math.cos(ot*Math.PI/2),Ut=f*Math.sin(ot*Math.PI/2)+m;for(let Nt=0,qt=b.length;Nt<qt;Nt++){let xt=T(b[Nt],I[Nt],Ut);jt(xt.x,xt.y,-Tt),ot===0&&at.push(xt)}for(let Nt=0,qt=P;Nt<qt;Nt++){let xt=L[Nt];O=F[Nt];let ie=[];for(let Y=0,X=xt.length;Y<X;Y++){let z=T(xt[Y],O[Y],Ut);jt(z.x,z.y,-Tt),ot===0&&ie.push(z)}ot===0&&mt.push(ie)}}V=Dn.triangulateShape(at,mt)}let Ct=V.length,St=f+m;for(let at=0;at<E;at++){let mt=h?T(R[at],nt[at],St):R[at];M?(S.copy(v.normals[0]).multiplyScalar(mt.x),w.copy(v.binormals[0]).multiplyScalar(mt.y),A.copy(y[0]).add(S).add(w),jt(A.x,A.y,A.z)):jt(mt.x,mt.y,0)}for(let at=1;at<=u;at++)for(let mt=0;mt<E;mt++){let gt=h?T(R[mt],nt[mt],St):R[mt];M?(S.copy(v.normals[at]).multiplyScalar(gt.x),w.copy(v.binormals[at]).multiplyScalar(gt.y),A.copy(y[at]).add(S).add(w),jt(A.x,A.y,A.z)):jt(gt.x,gt.y,d/u*at)}for(let at=_-1;at>=0;at--){let mt=at/_,gt=p*Math.cos(mt*Math.PI/2),ot=f*Math.sin(mt*Math.PI/2)+m;for(let Tt=0,Ut=b.length;Tt<Ut;Tt++){let Nt=T(b[Tt],I[Tt],ot);jt(Nt.x,Nt.y,d+gt)}for(let Tt=0,Ut=L.length;Tt<Ut;Tt++){let Nt=L[Tt];O=F[Tt];for(let qt=0,xt=Nt.length;qt<xt;qt++){let ie=T(Nt[qt],O[qt],ot);M?jt(ie.x,ie.y+y[u-1].y,y[u-1].x+gt):jt(ie.x,ie.y,d+gt)}}}pt(),j();function pt(){let at=i.length/3;if(h){let mt=0,gt=E*mt;for(let ot=0;ot<Ct;ot++){let Tt=V[ot];Vt(Tt[2]+gt,Tt[1]+gt,Tt[0]+gt)}mt=u+_*2,gt=E*mt;for(let ot=0;ot<Ct;ot++){let Tt=V[ot];Vt(Tt[0]+gt,Tt[1]+gt,Tt[2]+gt)}}else{for(let mt=0;mt<Ct;mt++){let gt=V[mt];Vt(gt[2],gt[1],gt[0])}for(let mt=0;mt<Ct;mt++){let gt=V[mt];Vt(gt[0]+E*u,gt[1]+E*u,gt[2]+E*u)}}n.addGroup(at,i.length/3-at,0)}function j(){let at=i.length/3,mt=0;ne(b,mt),mt+=b.length;for(let gt=0,ot=L.length;gt<ot;gt++){let Tt=L[gt];ne(Tt,mt),mt+=Tt.length}n.addGroup(at,i.length/3-at,1)}function ne(at,mt){let gt=at.length;for(;--gt>=0;){let ot=gt,Tt=gt-1;Tt<0&&(Tt=at.length-1);for(let Ut=0,Nt=u+_*2;Ut<Nt;Ut++){let qt=E*Ut,xt=E*(Ut+1),ie=mt+ot+qt,Y=mt+Tt+qt,X=mt+Tt+xt,z=mt+ot+xt;Ae(ie,Y,X,z)}}}function jt(at,mt,gt){l.push(at),l.push(mt),l.push(gt)}function Vt(at,mt,gt){xe(at),xe(mt),xe(gt);let ot=i.length/3,Tt=x.generateTopUV(n,i,ot-3,ot-2,ot-1);Fe(Tt[0]),Fe(Tt[1]),Fe(Tt[2])}function Ae(at,mt,gt,ot){xe(at),xe(mt),xe(ot),xe(mt),xe(gt),xe(ot);let Tt=i.length/3,Ut=x.generateSideWallUV(n,i,Tt-6,Tt-3,Tt-2,Tt-1);Fe(Ut[0]),Fe(Ut[1]),Fe(Ut[3]),Fe(Ut[1]),Fe(Ut[2]),Fe(Ut[3])}function xe(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function Fe(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hu(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Zs[i.type]().fromJSON(i)),new r(n,t.options)}},uu={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new yt(s,a),new yt(o,l),new yt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],p=t[i*3+1],f=t[i*3+2],m=t[s*3],_=t[s*3+1],g=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-d),new yt(h,1-f),new yt(m,1-g)]:[new yt(o,1-l),new yt(u,1-d),new yt(p,1-f),new yt(_,1-g)]}};function hu(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kt=class r extends Wt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,h=e/l,p=[],f=[],m=[],_=[];for(let g=0;g<u;g++){let x=g*h-a;for(let y=0;y<c;y++){let M=y*d-s;f.push(M,-x,0),m.push(0,0,1),_.push(y/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let y=x+c*g,M=x+c*(g+1),v=x+1+c*(g+1),w=x+1+c*g;p.push(y,M,w),p.push(M,v,w)}this.setIndex(p),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function $a(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Ma(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ma(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function we(r){let t={};for(let e=0;e<r.length;e++){let n=$a(r[e]);for(let i in n)t[i]=n[i]}return t}function Ma(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}var le=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qn(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function pr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Sn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ur=class extends Sn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hs:s=t,o=2*e-n;break;case Ws:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hs:a=t,l=2*n-e;break;case Ws:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),m=f*f,_=m*f,g=-h*_+2*h*m-h*f,x=(1+h)*_+(-1.5-2*h)*m+(-.5+h)*f+1,y=(-1-p)*_+(1.5+p)*m+.5*f,M=p*_-p*m;for(let v=0;v!==o;++v)s[v]=g*a[u+v]+x*a[c+v]+y*a[l+v]+M*a[d+v];return s}},Fr=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},Or=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Br=class extends Sn{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let f=(n-e)/(i-e),m=1-f;for(let _=0;_!==o;++_)s[_]=a[c+_]*m+a[l+_]*f;return s}let h=o*2,p=t-1;for(let f=0;f!==o;++f){let m=a[c+f],_=a[l+f],g=p*h+f*2,x=d[g],y=d[g+1],M=t*h+f*2,v=u[M],w=u[M+1],S=du(n,e,x,v,i);s[f]=Za(S,m,y,w,_)}return s}};function Za(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function fu(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function du(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=Za(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=fu(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ue=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qn(e,this.TimeBufferType),this.values=Qn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qn(t.times,Array),values:Qn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pr(t.settings)&&(n.settings={inTangents:Qn(t.settings.inTangents,Array),outTangents:Qn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Br(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vi:e=this.InterpolantFactoryMethodDiscrete;break;case br:e=this.InterpolantFactoryMethodLinear;break;case mr:e=this.InterpolantFactoryMethodSmooth;break;case Gs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return mr;case this.InterpolantFactoryMethodBezier:return Gs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pr(this.settings)&&(Sa(this.settings.inTangents,t),Sa(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pr(this.settings)&&(Ta(this.settings.inTangents,t),Ta(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gc(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mr,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let f=0;f!==n;++f){let m=e[d+f];if(m!==e[h+f]||m!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Sa(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Ta(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=br;var Tn=class extends Ue{constructor(t,e,n){super(t,e,n)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=vi;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};zr.prototype.ValueTypeName="color";var kr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="number";var Gr=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Se.slerpFlat(s,0,a,c-o,a,c,l);return s}},Di=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends Ue{constructor(t,e,n){super(t,e,n)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=vi;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};Vr.prototype.ValueTypeName="vector";var Hr=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ka=new Hr,Wr=class{constructor(t){this.manager=t!==void 0?t:Ka,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo="\\[\\]\\.:\\/",pu=new RegExp("["+mo+"]","g"),go="[^"+mo+"]",mu="[^"+mo.replace("\\.","")+"]",gu=/((?:WC+[\/:])*)/.source.replace("WC",go),xu=/(WCOD+)?/.source.replace("WCOD",mu),_u=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",go),yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",go),bu=new RegExp("^"+gu+xu+_u+yu+"$"),vu=["material","materials","bones","map"],Qs=class{constructor(t,e,n){let i=n||Zt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Zt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pu,"")}static parseTrackName(t){let e=bu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);vu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Qs;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sp=new Float32Array(1);var vo=class vo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};vo.prototype.isMatrix2=!0;var to=vo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ju=`#define PI 3.141592653589793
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
} // validated`,Qu=`vec3 transformedNormal = objectNormal;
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
#endif`,th=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ih=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rh="gl_FragColor = linearToOutputTexel( gl_FragColor );",sh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oh=`#ifdef USE_ENVMAP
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
#endif`,ah=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uh=`#ifdef USE_ENVMAP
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
#endif`,hh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ph=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mh=`#ifdef USE_GRADIENTMAP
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
}`,gh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bh=`#ifdef USE_ENVMAP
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
#endif`,vh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wh=`PhysicalMaterial material;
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
#endif`,Ah=`uniform sampler2D dfgLUT;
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
}`,Eh=`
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
#endif`,Rh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ch=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ph=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ih=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bh=`#if defined( USE_POINTS_UV )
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
#endif`,zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wh=`#ifdef USE_MORPHTARGETS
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
#endif`,Xh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jh=`#ifdef USE_NORMALMAP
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
#endif`,jh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,af=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pf=`float getShadowMask() {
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
}`,mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_f=`#ifdef USE_SKINNING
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
#endif`,yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pf=`uniform sampler2D t2D;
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform float backgroundBlurriness;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`#include <common>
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
}`,Ff=`#if DEPTH_PACKING == 3200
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
}`,Of=`#define DISTANCE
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
}`,Bf=`#define DISTANCE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`uniform float scale;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,qf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,$f=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,Kf=`#define NORMAL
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
}`,Jf=`#define PHONG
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
}`,jf=`#define PHONG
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
}`,Qf=`#define STANDARD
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
}`,td=`#define STANDARD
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
}`,ed=`#define TOON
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
}`,nd=`#define TOON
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
}`,id=`uniform float size;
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
}`,rd=`uniform vec3 diffuse;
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
}`,sd=`#include <common>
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
}`,od=`uniform vec3 color;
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
}`,ad=`uniform float rotation;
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
}`,ld=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Iu,alphamap_pars_fragment:Lu,alphatest_fragment:Du,alphatest_pars_fragment:Nu,aomap_fragment:Uu,aomap_pars_fragment:Fu,batching_pars_vertex:Ou,batching_vertex:Bu,begin_vertex:zu,beginnormal_vertex:ku,bsdfs:Gu,iridescence_fragment:Vu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Yu,color_fragment:$u,color_pars_fragment:Zu,color_pars_vertex:Ku,color_vertex:Ju,common:ju,defaultnormal_vertex:Qu,displacementmap_pars_vertex:th,displacementmap_vertex:eh,emissivemap_fragment:nh,emissivemap_pars_fragment:ih,colorspace_fragment:rh,colorspace_pars_fragment:sh,envmap_fragment:oh,envmap_common_pars_fragment:ah,envmap_pars_fragment:lh,envmap_pars_vertex:ch,envmap_physical_pars_fragment:bh,envmap_vertex:uh,fog_vertex:hh,fog_pars_vertex:fh,fog_fragment:dh,fog_pars_fragment:ph,gradientmap_pars_fragment:mh,lightmap_pars_fragment:gh,lights_lambert_fragment:xh,lights_lambert_pars_fragment:_h,lights_pars_begin:yh,lights_toon_fragment:vh,lights_toon_pars_fragment:Mh,lights_phong_fragment:Sh,lights_phong_pars_fragment:Th,lights_physical_fragment:wh,lights_physical_pars_fragment:Ah,lights_fragment_begin:Eh,lights_fragment_maps:Rh,lights_fragment_end:Ch,lightprobes_pars_fragment:Ph,logdepthbuf_fragment:Ih,logdepthbuf_pars_fragment:Lh,logdepthbuf_pars_vertex:Dh,logdepthbuf_vertex:Nh,map_fragment:Uh,map_pars_fragment:Fh,map_particle_fragment:Oh,map_particle_pars_fragment:Bh,metalnessmap_fragment:zh,metalnessmap_pars_fragment:kh,morphinstance_vertex:Gh,morphcolor_vertex:Vh,morphnormal_vertex:Hh,morphtarget_pars_vertex:Wh,morphtarget_vertex:Xh,normal_fragment_begin:qh,normal_fragment_maps:Yh,normal_pars_fragment:$h,normal_pars_vertex:Zh,normal_vertex:Kh,normalmap_pars_fragment:Jh,clearcoat_normal_fragment_begin:jh,clearcoat_normal_fragment_maps:Qh,clearcoat_pars_fragment:tf,iridescence_pars_fragment:ef,opaque_fragment:nf,packing:rf,premultiplied_alpha_fragment:sf,project_vertex:of,dithering_fragment:af,dithering_pars_fragment:lf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:uf,shadowmap_pars_fragment:hf,shadowmap_pars_vertex:ff,shadowmap_vertex:df,shadowmask_pars_fragment:pf,skinbase_vertex:mf,skinning_pars_vertex:gf,skinning_vertex:xf,skinnormal_vertex:_f,specularmap_fragment:yf,specularmap_pars_fragment:bf,tonemapping_fragment:vf,tonemapping_pars_fragment:Mf,transmission_fragment:Sf,transmission_pars_fragment:Tf,uv_pars_fragment:wf,uv_pars_vertex:Af,uv_vertex:Ef,worldpos_vertex:Rf,background_vert:Cf,background_frag:Pf,backgroundCube_vert:If,backgroundCube_frag:Lf,cube_vert:Df,cube_frag:Nf,depth_vert:Uf,depth_frag:Ff,distance_vert:Of,distance_frag:Bf,equirect_vert:zf,equirect_frag:kf,linedashed_vert:Gf,linedashed_frag:Vf,meshbasic_vert:Hf,meshbasic_frag:Wf,meshlambert_vert:Xf,meshlambert_frag:qf,meshmatcap_vert:Yf,meshmatcap_frag:$f,meshnormal_vert:Zf,meshnormal_frag:Kf,meshphong_vert:Jf,meshphong_frag:jf,meshphysical_vert:Qf,meshphysical_frag:td,meshtoon_vert:ed,meshtoon_frag:nd,points_vert:id,points_frag:rd,shadow_vert:sd,shadow_frag:od,sprite_vert:ad,sprite_frag:ld},dt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Ja={basic:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:we([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:we([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:we([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:we([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:we([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:we([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:we([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:we([dt.lights,dt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Ja.physical={uniforms:we([Ja.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var cd=new Dt;cd.set(-1,0,0,0,1,0,0,0,1);var F_={[io]:"LINEAR_TONE_MAPPING",[ro]:"REINHARD_TONE_MAPPING",[so]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[lo]:"AGX_TONE_MAPPING",[co]:"NEUTRAL_TONE_MAPPING",[ao]:"CUSTOM_TONE_MAPPING"};var O_=new Float32Array(16),B_=new Float32Array(9),z_=new Float32Array(4);var k_={[io]:"Linear",[ro]:"Reinhard",[so]:"Cineon",[oo]:"ACESFilmic",[lo]:"AgX",[co]:"Neutral",[ao]:"Custom"};var G_={[wa]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};var V_={[Na]:"ENVMAP_MODE_REFRACTION"};var H_={[no]:"ENVMAP_BLENDING_MULTIPLY",[Ia]:"ENVMAP_BLENDING_MIX",[La]:"ENVMAP_BLENDING_ADD"};var ud=new Dt;ud.set(-1,0,0,0,1,0,0,0,1);var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Ze(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<r.length;++u){let d=r[u],h=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==r[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,d=[];for(let h=0;h<r.length;++h){let p=r[h].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+u);u+=r[h].attributes.position.count}l.setIndex(d)}for(let u in s){let d=ja(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let m=0;m<a[u].length;++m)p.push(a[u][m][h]);let f=ja(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(f)}}}return l}function ja(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let a=new t(s),o=new be(a,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,p=u.count;h<p;h++)for(let f=0;f<e;f++){let m=u.getComponent(h,f);o.setComponent(h+d,f,m)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var hd="summer";function il(r){hd=r}var An=new Map,fd=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],dd=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function rl(r,t=!1){for(let e of fd)An.has(e)||An.set(e,await r(e));if(t)for(let e of dd)An.has(e)||An.set(e,await r(e))}function pd(r){let t=An.get(r);if(!t)throw Error("surface not loaded: "+r);return t}var Qa=new Map;function ht(r,t={}){let e=JSON.stringify([new Rt(r).getHex(),t]),n=Qa.get(e);return n||(n=new le({color:r,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?pd(t.map):null,side:t.side??Ni}),t.map&&An.has(t.map+"_nor")&&(n.normalMap=An.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Rt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Qa.set(e,n)),n}var Ot='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Jt(r,t,e,n={}){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new Te(i);s.colorSpace=Xt,n.repeat&&(s.wrapS=s.wrapT=ve);let a=new le({map:s,roughness:n.rough??.7});return n.glow&&(a.emissive=new Rt(16777215),a.emissiveMap=s,a.emissiveIntensity=n.glow),n.lamp&&(a.userData.lamp=!0),n.indoor&&(a.userData.indoor=!0),n.clean&&(a.userData.clean=!0),n.metal&&(a.metalness=n.metal),a}function ee(r,t,e,n){let i=se(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let a=i()*t,o=i()*e,l=6+i()*t*.18,c=4+i()*e*.12,u=r.createRadialGradient(a,o,0,a,o,Math.max(l,c)),d=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),r.fillStyle=u,r.beginPath(),r.ellipse(a,o,l,c,i()*3,0,7),r.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let a=i()*t,o=e*(.2+i()*.8),l=1+i()*3,c=r.createLinearGradient(0,0,0,o);c.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),r.fillStyle=c,r.fillRect(a,0,l,o)}r.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let a=i()*t,o=i()*e,l=i()*6.28;r.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,r.lineWidth=.6+i()*.8,r.beginPath(),r.moveTo(a,o);for(let c=0;c<6+i()*14;c++)l+=(i()-.5)*1.2,a+=Math.cos(l)*(3+i()*6),o+=Math.sin(l)*(3+i()*6),r.lineTo(a,o);r.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let a=i()*t,o=i()*e,l=1+i()*2.2;r.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,r.beginPath(),r.ellipse(a,o,l,l*(.7+i()*.3),i()*3,0,7),r.fill()}for(let s=0;s<(n.rust??0)*24;s++){let a=i()*t,o=i()*e,l=1+i()*4;if(r.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,r.beginPath(),r.ellipse(a,o,l,l*.7,i()*3,0,7),r.fill(),i()<.5){let c=r.createLinearGradient(0,o,0,o+12+i()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),r.fillStyle=c,r.fillRect(a-1,o,2,40)}}if(n.moss){let s=r.createLinearGradient(0,e*.7,0,e);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),r.fillStyle=s,r.fillRect(0,e*.7,t,e*.3);for(let a=0;a<40*n.moss;a++)r.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,r.beginPath(),r.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),r.fill()}}function sl(r="#77736d"){return Mo("wa"+r,()=>Jt(512,512,(t,e,n)=>{let i=An.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=r,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let s=se(5);for(let a=0;a<5;a++)t.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,t.fillRect(s()*e*.8,s()*n*.8,30+s()*140,20+s()*90);ee(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let a=0;a<7;a++){let o=s()*e,l=s()*n,c=20+s()*60,u=t.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(o-c,l-c,2*c,2*c)}{let a=t.createLinearGradient(e*.3,0,e*.7,0);a.addColorStop(0,"rgba(230,225,215,0)"),a.addColorStop(.5,"rgba(230,225,215,.12)"),a.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=a,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ol(r="#6d7678"){return Mo("ps"+r,()=>Jt(128,128,(t,e,n)=>{t.fillStyle=r,t.fillRect(0,0,e,n),al(t,e,n,600,.06,13),ee(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var tl=new Map;function Mo(r,t,e=!1){let n=tl.get(r);return n||(n=t(),e&&(n.userData.cleared=!0),tl.set(r,n)),n}function al(r,t,e,n,i,s){let a=se(s);for(let o=0;o<n;o++)r.fillStyle=a()<.5?`rgba(0,0,0,${i*a()})`:`rgba(255,255,255,${i*a()})`,r.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}function So(r,t=8,e={}){return Mo("sd"+r+t+e.roof,()=>Jt(128,128,(n,i,s)=>{n.fillStyle=r,n.fillRect(0,0,i,s);let a=i/t;for(let l=0;l<i;l+=a){let c=e.roof?n.createLinearGradient(0,l,0,l+a):n.createLinearGradient(l,0,l+a,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,e.roof?n.fillRect(0,l,i,a):n.fillRect(l,0,a,s)}let o=se(r.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+o()*.05})`,n.fillRect(o()*i,o()*s,2+o()*6,10+o()*40);al(n,i,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+o()*.05})`,n.fillRect(0,0,i,s);{let l=Math.floor(o()*4)*i/4;n.fillStyle=`rgba(${o()<.5?"40,30,25":"150,140,125"},${.12+o()*.1})`,n.fillRect(l,o()*s*.5,i/4,s*.5)}ee(n,i,s,{rust:1.2,streaks:.6,stains:.7,seed:r.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var el=new Map;function Ke(r="#bdbab3",t=!0){let e=r+t,n=el.get(e);if(!n){let i=se(7);n=Jt(256,256,(s,a,o)=>{s.fillStyle=r,s.fillRect(0,0,a,o);for(let l=0;l<5e3;l++){let c=i();s.fillStyle=c<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,s.fillRect(i()*a,i()*o,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,s.beginPath(),s.ellipse(i()*a,i()*o,20+i()*50,10+i()*30,i()*3,0,7),s.fill();t&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,a,2),s.fillRect(0,0,2,o)),ee(s,a,o,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:r.length*13+(t?1:0)});for(let l=0;l<60;l++)s.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,s.fillRect(i()*a,i()*o,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),el.set(e,n)}return n}var Z_=new N(0,1,0);function se(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var Fi=[],Zr=[],Kr=!0;function To(r){Kr=r}var $r=null;var oi=r=>$r?$r.ax-r:r,ai=r=>$r?$r.az-r:r;function hn(r,t,e,n,i){r=oi(r),e=oi(e),t=ai(t),n=ai(n),Kr&&Fi.push({x0:Math.min(r,e),z0:Math.min(t,n),x1:Math.max(r,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function ll(r,t,e,n,i,s){r=oi(r),t=oi(t),e=ai(e),n=ai(n),Kr&&Fi.push({x0:Math.min(r,t),z0:e,x1:Math.max(r,t),z1:n,y0:i,y1:s,axis:1})}function En(r,t,e,n,i,s){r=oi(r),e=oi(e),t=ai(t),n=ai(n),Kr&&Zr.push({x:(r+e)/2,z:(t+n)/2,w:Math.abs(e-r)/2,d:Math.abs(n-t)/2,y0:i,y1:s})}function Jr(r,t,e){if(!e.length)return;let n=Ze(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new Mt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&r.add(new $t(n,t))}var Oi=(r,t,e,n,i=1,s=1,a=1,o=0,l=0,c=0)=>{let u=new Ht().compose(new N(t,e,n),new Se().setFromEuler(new an(c,o,l)),new N(i,s,a)),d=r.clone().applyMatrix4(u);return d.userData={...r.userData},d},nl=new Map;function wo(r,t="leaf"){let e=r+t,n=nl.get(e);if(!n){let i=se(t==="needle"?5:9);n=Jt(128,128,(s,a,o)=>{s.clearRect(0,0,a,o);let l={r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let d=16+i()*96,h=16+i()*96;for(let p=0;p<40;p++){let f=i()*6.283,m=8+i()*16;s.strokeStyle=c(.6+i()*.7),s.lineWidth=1.2+i()*.8,s.beginPath(),s.moveTo(d,h),s.lineTo(d+Math.cos(f)*m,h+Math.sin(f)*m),s.stroke()}}else for(let u=0;u<70;u++){let d=12+i()*104,h=12+i()*104,p=i()*6.283,f=5+i()*7;s.fillStyle=c(.55+i()*.8),s.beginPath(),s.ellipse(d,h,f,f*.5,p,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Re,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Yr,nl.set(e,n)}return n}function cl(r,t,e,n,i,s,a,o){let l=new Kt(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*o*a*7),u=n+a*.45;for(let d=0;d<c;d++){let h=t()*6.283,p=Math.acos(1-t()*1.6),f=.5+.5*Math.sqrt(t()),m=Math.sin(p)*Math.cos(h)*f,_=Math.cos(p)*f,g=Math.sin(p)*Math.sin(h)*f,x=(.35+t()*.35)*Math.min(s,o,1.6),y=_<.3?0:_<.7?1:2,M=e+m*s*.5,v=n+_*a,w=i+g*o*.5;for(let S of[0,1.5708]){let A=Oi(l,M,v,w,x,x,x,t()*6.283+S,(t()-.5)*1.2,(t()-.5)*1.2),C=new N(M-e,(v-u)*1.5,w-i).normalize(),R=A.attributes.normal;for(let L=0;L<R.count;L++)R.setXYZ(L,C.x,C.y,C.z);r[Math.min(3,y+(t()<.25?1:0))].push(A)}}}function Eo(r){let t=new DataView(r),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(r,16,e*e)}}function ul(r,t,e){let n=(t+r.half)/r.spacing,i=(e+r.half)/r.spacing;if(n<0||i<0||n>r.n-1.001||i>r.n-1.001)return NaN;let s=Math.floor(n),a=Math.floor(i),o=n-s,l=i-a,c=r.n,u=r.h[a*c+s],d=r.h[a*c+s+1],h=r.h[(a+1)*c+s],p=r.h[(a+1)*c+s+1];return(u*(1-o)+d*o)*(1-l)+(h*(1-o)+p*o)*l}var Qr=class{constructor(t,e){this.near=t;this.far=e;Qe(this,"base",0);Qe(this,"override",null);Qe(this,"hole",null)}raw(t,e){let n=ul(this.near,t,e);return n!==n&&(n=ul(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,s=new Uint8Array(n*n);for(let a=0;a<n;a++)for(let o=0;o<n;o++)s[a*n+o]=t(-e.half+o*e.spacing,-e.half+a*e.spacing)?1:0;for(let a=0;a<2;a++){let o=e.h.slice();for(let l=i;l<n-i;l++)for(let c=i;c<n-i;c++){if(s[l*n+c])continue;let u=0,d=0;for(let h=-i;h<=i;h++)for(let p=-i;p<=i;p++){let f=(l+h)*n+c+p;if(s[f])continue;let m=3-Math.max(Math.abs(p),Math.abs(h));u+=o[f]*m,d+=m}d&&(e.h[l*n+c]=u/d)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function hl(r,t,e,n,i){let s=Math.round(2*t/e)+1,a=new Float32Array(s*s*3),o=new Float32Array(s*s*2);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let h=-t+d*e,p=-t+u*e,f=u*s+d,m=r.height(h,p);n>0&&Math.abs(h)<n&&Math.abs(p)<n&&(m-=i),a[f*3]=h,a[f*3+1]=m,a[f*3+2]=p,o[f*2]=d/(s-1),o[f*2+1]=1-u/(s-1)}let l=[];for(let u=0;u<s-1;u++)for(let d=0;d<s-1;d++){let h=u*s+d,p=h+1,f=h+s,m=f+1;if(r.hole){let _=-t+(d+.5)*e,g=-t+(u+.5)*e,x=e*.5;if(r.hole(_-x,g-x)||r.hole(_+x,g-x)||r.hole(_-x,g+x)||r.hole(_+x,g+x)||r.hole(_,g))continue}l.push(h,f,p,p,f,m)}let c=new Wt;return c.setAttribute("position",new be(a,3)),c.setAttribute("uv",new be(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function ze(r,t){let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function jr(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let a=ze(e,n),o=ze(e+1,n),l=ze(e,n+1),c=ze(e+1,n+1);return a+(o-a)*i+(l-a)*s+(a-o-l+c)*i*s}var md=r=>(r/=255,r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)),Ao=r=>(r=Math.max(0,Math.min(1,r)),255*(r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055));function Ro(r,t,e){let n=r.width,i=r.height,s=document.createElement("canvas");s.width=n,s.height=i;let a=s.getContext("2d");a.drawImage(r,0,0);let o=a.getImageData(0,0,n,i),l=o.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=md(u);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let h=(u*n+d)*4,p=c[l[h]],f=c[l[h+1]],m=c[l[h+2]],_=.2126*p+.7152*f+.0722*m;p=(_+(p-_)*.8)*.9+.012,f=(_+(f-_)*.8)*.9+.013,m=(_+(m-_)*.8)*.9+.013;let g=.2126*p+.7152*f+.0722*m;if(g>.1){let x=(.1+(g-.1)*.35)/g;p*=x,f*=x,m*=x}if(t<1e3&&!(f>p*1.1&&f>m*1.06&&f>.02)){let x=-t+(d+.5)*2*t/n,y=-t+(u+.5)*2*t/i,M=ze(Math.floor(x/3),Math.floor(y/3)),v=.95+.1*ze(d,u),w=(.2+.035*M)*v;p=w*1.02*.8+p*.2,f=w*.8+f*.2,m=w*.94*.8+m*.2}else if(t<1e3&&(()=>{let x=-t+(d+.5)*2*t/n,y=-t+(u+.5)*2*t/i;if(x<-10||x>120||y<-50||y>35)return!1;let M=e.height(x,y);return M>4.5&&M<12})()){let x=-t+(d+.5)*2*t/n,y=-t+(u+.5)*2*t/i,M=.85+.3*ze(d,u);if(jr(x*.35,y*.35)>.5)p=.034*M,f=.058*M,m=.022*M;else{let w=Math.floor(e.height(x,y)*2.5)%2?1:.86;p=.13*w*M,f=.118*w*M,m=.098*w*M}}else if(t<1e3){let x=-t+(d+.5)*2*t/n,y=-t+(u+.5)*2*t/i,M=jr(x*.22+11,y*.22+5)*.7+jr(x*.6,y*.6)*.3,v=.8+.4*ze(d,u);if(M>.6)p=(.045*.7+p*.3)*v,f=(.085*.7+f*.3)*v,m=(.03*.7+m*.3)*v;else if(M>.57){let w=.26*(.95+.1*ze(d,u));p=w*1.01,f=w,m=w*.96}else{let w=ze(Math.floor(x/3),Math.floor(y/3)),S=.95+.1*ze(d,u),A=(.2+.035*w)*S;p=A*1.02*.85+p*.15,f=A*.85+f*.15,m=A*.94*.85+m*.15}}l[h]=Ao(p),l[h+1]=Ao(f),l[h+2]=Ao(m),l[h+3]=255}return a.putImageData(o,0,0),s}function fl(r,t){let e=new Te(r);e.colorSpace=Xt,e.anisotropy=8,e.name=t;let n=new le({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new yt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function dl(r,t,e,n=1){let i=new ue,s=new $t(hl(r,3e3,25*n,630,4),fl(e,"photo_far"));s.receiveShadow=!0,i.add(s);let a=new $t(hl(r,640,2.5*n,0,0),fl(t,"photo_near"));return a.receiveShadow=!0,i.add(a),i}var fn=class r{constructor(t){Qe(this,"pts");Qe(this,"cum");Qe(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let d=1,h=e.length-1;for(;d<h;){let p=d+h>>1;e[p]<t?d=p+1:h=p}i=d}let s=n[i-1],a=n[i],o=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/o,c=(a[0]-s[0])/o,u=(a[1]-s[1])/o;return{x:s[0]+(a[0]-s[0])*l,z:s[1]+(a[1]-s[1])*l,dx:c,dz:u}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),s=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/s,dz:(i.z-n.z)/s}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=i;s++){let a=this.at(this.len*s/i);n.push([a.x,a.z])}for(let s=0;s<e;s++){let a=[n[0]];for(let o=1;o<n.length-1;o++)a.push([(n[o-1][0]+2*n[o][0]+n[o+1][0])/4,(n[o-1][1]+2*n[o][1]+n[o+1][1])/4]);a.push(n[n.length-1]),n=a}return new r(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=i;s++){let a=this.len*s/i,o=this.at(a),l=this.dir(a,Math.min(2,e*2)),c=typeof t=="number"?t:t(a);n.push([o.x+l.dz*c,o.z-l.dx*c])}return new r(n)}slice(t,e,n=1){let i=[],s=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let a=0;a<=s;a++){let o=this.at(t+(e-t)*a/s);i.push([o.x,o.z])}return new r(i)}reversed(){return new r([...this.pts].reverse())}project(t,e){let n=1e18,i=0,s=0;for(let a=1;a<this.pts.length;a++){let o=this.pts[a-1],l=this.pts[a],c=l[0]-o[0],u=l[1]-o[1],d=c*c+u*u||1e-9,h=((t-o[0])*c+(e-o[1])*u)/d;h=Math.max(0,Math.min(1,h));let p=o[0]+c*h,f=o[1]+u*h,m=(t-p)**2+(e-f)**2;if(m<n){n=m,i=this.cum[a-1]+Math.sqrt(d)*h;let _=Math.sqrt(d);s=((t-o[0])*u-(e-o[1])*c)/_*-1}}return{s:i,lat:-s,dist:Math.sqrt(n)}}};function Je(r,t,e,n={}){let i=n.step??2,s=n.tile??2,a=n.s0??0,o=n.s1??r.len,l=Math.max(1,Math.ceil((o-a)/i)),c=t.length,u=n.closed?[...t,t[0]]:t,d=u.length,h=[0];for(let g=1;g<d;g++)h.push(h[g-1]+Math.hypot(u[g][0]-u[g-1][0],u[g][1]-u[g-1][1]));let p=[],f=[],m=[];for(let g=0;g<=l;g++){let x=a+(o-a)*g/l,y=r.at(x),M=r.dir(x,Math.min(3,i)),v=e(x),w=n.lateral?n.lateral(x):0;for(let S=0;S<d;S++){let A=u[S][0]+w;p.push(y.x+M.dz*A,v+u[S][1],y.z-M.dx*A),f.push(x/s,h[S]/s)}}for(let g=0;g<l;g++)for(let x=0;x<d-1;x++){let y=g*d+x,M=y+1,v=y+d,w=v+1;m.push(y,M,v,M,w,v)}let _=new Wt;return _.setAttribute("position",new Mt(p,3)),_.setAttribute("uv",new Mt(f,2)),_.setIndex(m),_.computeVertexNormals(),_}function Bi(r,t,e=0,n=r.len,i){let s=[];for(let a=e;a<=n;a+=t){let o=a+(i?i():0),l=r.at(o),c=r.dir(o,1.5);s.push({s:o,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return s}var pl=Math.hypot(2385,-1970),he={x:2385/pl,z:-1970/pl},qe={x:he.z,z:-he.x},Co=(r,t)=>({x:r*he.x+t*qe.x,z:r*he.z+t*qe.z}),Me=(r,t)=>({u:r*he.x+t*he.z,v:r*qe.x+t*qe.z}),Fn=-1.2,Pe=Fn-1,oe=1.75,je=2.4,zt=je+1.1,pn=[-124,98],Ye=[-224,98],ml=-185,gl=1.62,Po=[-31,-17],dn={u:-99,v:28.6,eyeH:1.55,look:Math.PI,pitch:.05,fov:70},xl=(()=>{let r=Co(dn.u,dn.v),t=Math.cos(dn.look)*he.x+Math.sin(dn.look)*qe.x,e=Math.cos(dn.look)*he.z+Math.sin(dn.look)*qe.z;return{x:r.x,z:r.z,y:zt+dn.eyeH,yaw:Math.atan2(e,t),pitch:dn.pitch,fov:dn.fov}})();var ey={u0:-260,v0:-14,y0:Fn-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};var ny=Fn-1.5;var _l=r=>Math.round(r[0]*10)+","+Math.round(r[1]*10);function yl(r,t,e,n=1100){let i=r.rails.filter(c=>c!==t&&e(c)&&c.g.length>1),s=new Set([t.id]),a=[...t.g];for(let c of[1,0])for(let u=0;u<60;u++){let d=c?a[a.length-1]:a[0],h=c?a[a.length-2]:a[1];if(Math.hypot(d[0],d[1])>n)break;let p=_l(d),f=d[0]-h[0],m=d[1]-h[1],_=Math.hypot(f,m)||1,g=null,x=-2,y=!1;for(let v of i)if(!s.has(v.id))for(let w of[!1,!0]){let S=w?[...v.g].reverse():v.g;if(_l(S[0])!==p)continue;let A=S[1][0]-S[0][0],C=S[1][1]-S[0][1],R=Math.hypot(A,C)||1,L=(f*A+m*C)/(_*R);L>x&&(x=L,g=v,y=w)}if(!g||x<.9)break;s.add(g.id);let M=y?[...g.g].reverse():g.g;a=c?[...a,...M.slice(1)]:[...[...M].reverse().slice(0,-1),...a]}let o=Me(a[0][0],a[0][1]).u,l=Me(a[a.length-1][0],a[a.length-1][1]).u;return new fn(o<l?a:[...a].reverse())}function Io(r,t){let e=r.pts.map(n=>Me(n[0],n[1]));for(let n=1;n<e.length;n++){let i=e[n-1],s=e[n];if((i.u-t)*(s.u-t)<=0&&i.u!==s.u){let a=(t-i.u)/(s.u-i.u);return i.v+(s.v-i.v)*a}}return NaN}function bl(r){let e=r.rails.filter(p=>!p.tunnel&&p.svc===null&&(p.name??"").match(/総武|越中島|新金/)).map(p=>({r:p,v:Io(new fn(p.g),-60)})).filter(p=>p.v===p.v&&Math.abs(p.v)<70).sort((p,f)=>p.v-f.v),n=p=>(p.name??"").match(/緩行/)?"local":(p.name??"").match(/総武本線|快速/)?"rapid":"freight",i=e.filter(p=>n(p.r)==="local"),s=e.filter(p=>n(p.r)==="rapid"),a=e.filter(p=>n(p.r)==="freight");if(i.length<2||s.length<2)throw Error("tracks not found in osm.json");let o=p=>f=>f.name===p.name&&f.svc===null,c=[i[0],i[1],s[0],s[1]].map(p=>yl(r,p.r,o(p.r))).map(p=>p.smooth(2,8)),u=a.map(p=>yl(r,p.r,f=>n(f)==="freight",700).smooth(2,8)),d=(p,f,m)=>{let _=Co((f+m)/2,Io(p,(f+m)/2));return p.project(_.x,_.z).s},h=(p,f)=>Io(c[p],f);return{tracks:c,freight:u,mids:c.map((p,f)=>f<2?d(p,pn[0],pn[1]):d(p,Ye[0],Ye[1])),railY:()=>je,vAt:h}}var B=(r,t,e)=>{e.attributes.uv||e.setAttribute("uv",new Mt(new Float32Array(e.attributes.position.count*2),2));let n=r.get(t);n||(n=[],r.set(t,n)),n.push(e)},Lo=(r,t,e,n,i,s,a=0,o=0,l=0)=>{let c=new ae(r,t,e);return c.rotateZ(l),c.rotateX(o),c.rotateY(a),c.translate(n,i,s),c},Yt=(r,t,e,n=4)=>{let i=new N().subVectors(t,r),s=new fe(e,e,i.length(),n,1,!0);return s.applyQuaternion(new Se().setFromUnitVectors(new N(0,1,0),i.clone().normalize())),s.translate((r.x+t.x)/2,(r.y+t.y)/2,(r.z+t.z)/2),s},Do=(r,t)=>Math.atan2(r,t);function On(r,t,e,n=1500){for(let i=0;i<e.length;i+=n){let s=Ze(e.slice(i,i+n).map(a=>{let o=a.index?a.toNonIndexed():a;for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&o.deleteAttribute(l);return o.attributes.normal||o.computeVertexNormals(),o}),!1);if(s){let a=new $t(s,t);a.castShadow=!0,a.receiveShadow=!0,r.add(a)}}}function ts(r,t,e=800){for(let[n,i]of t)On(r,n,i,e);t.clear()}function pe(r,t){let e=0,n=r.len;for(let i=0;i<44;i++){let s=(e+n)/2,a=r.at(s);Me(a.x,a.z).u<t?e=s:n=s}return(e+n)/2}function kt(r,t,e){let n=r.at(pe(r,e)),i=t.at(pe(t,e)),s=r.dir(pe(r,e),4),a=t.dir(pe(t,e),4),o=s.dx+a.dx,l=s.dz+a.dz,c=Math.hypot(o,l);o/=c,l/=c;let u=l,d=-o,h=Math.abs((i.x-n.x)*u+(i.z-n.z)*d)/2;return{x:(n.x+i.x)/2,z:(n.z+i.z)/2,dx:o,dz:l,nx:u,nz:d,half:h}}var tt=(r,t,e,n)=>new N(r.x+r.dx*t+r.nx*e,n,r.z+r.dz*t+r.nz*e);function me(r,t,e,n,i,s=0){let a=new Ht().makeBasis(new N(t.nx,0,t.nz),new N(0,1,0),new N(t.dx,0,t.dz));s&&r.rotateY(s),r.applyMatrix4(a);let o=tt(t,e,n,i);return r.translate(o.x,o.y,o.z),r}var _t=(r,t,e,n,i,s,a,o=0)=>me(new ae(t,e,n),r,i,s,a,o);function vl(r,t,e,n,i,s,a=2,o=1.5){let l=typeof t=="number"?()=>t:t,c=typeof e=="number"?()=>e:e,u=typeof s=="number"?()=>s:s,d=Math.max(1,Math.ceil(Math.abs(i-n)/o)),h=[],p=[],f=[];for(let g=0;g<=d;g++){let x=n+(i-n)*g/d,y=r.at(x),M=r.dir(x,2),v=u(x);for(let w of[l(x),c(x)]){let S=y.x+M.dz*w,A=y.z-M.dx*w;h.push(S,v,A),p.push(S/a,-A/a)}}for(let g=0;g<d;g++){let x=g*2,y=x+1,M=x+2,v=x+3;f.push(x,M,y,y,M,v)}let m=new Wt;if(m.setAttribute("position",new Mt(h,3)),m.setAttribute("uv",new Mt(p,2)),m.setIndex(f),m.computeVertexNormals(),m.attributes.normal.getY(0)<0){for(let g=0;g<f.length;g+=3){let x=f[g+1];f[g+1]=f[g+2],f[g+2]=x}m.setIndex(f),m.computeVertexNormals()}return m}var gd=()=>({ballast:ht(13813430,{map:"ballast_light",rough:.95}),sleeper:Ke("#77726a",!1),rail:ht(6109736,{rough:.8,metal:.3}),head:ht(12894908,{rough:.22,metal:.9}),steel:ol("#7c8480"),galv:ht(13225160,{rough:.45,metal:.35}),wire:ht(2762274,{rough:.5,metal:.6}),copper:ht(5982776,{rough:.45,metal:.7}),insul:ht(7031354,{rough:.4}),conc:Ke("#a8a49c"),concDark:Ke("#85817a",!1),wall:Jt(256,256,(r,t,e)=>{r.fillStyle="#a29e95",r.fillRect(0,0,t,e);let n=se(23);for(let i=0;i<4e3;i++)r.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,r.fillRect(n()*t,n()*e,1.5,1.5);ee(r,t,e,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),r.fillStyle="rgba(50,48,44,.35)",r.fillRect(0,0,2,e),r.fillStyle="rgba(50,48,44,.2)",r.fillRect(0,e*.5,t,1.5)},{repeat:!0,rough:.9})});function Ml(r,t,e,n,i,s,a){let l=()=>s;if(B(r,t.ballast,Je(e,[[2,oe-s],[1.4,-.32],[-1.4,-.32],[-2,oe-s]],l,{s0:n,s1:i,step:3,tile:3})),a)for(let c of Bi(e,.62,n+.3,i))B(r,t.sleeper,Lo(2,.16,.24,c.x,s-.25,c.z,Do(c.dx,c.dz)+Math.PI/2));for(let c of[.5335,-.5335])B(r,t.rail,Je(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4})),B(r,t.head,Je(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,d])=>[u+c,d]),l,{s0:n,s1:i,step:4,tile:4}))}function xd(r,t,e,n,i,s,a,o,l){for(let c of Bi(n,a,i,s)){if(l(c.s))continue;let u=c.dz,d=-c.dx,h=e.map(x=>{let y=x.project(c.x,c.z);return y.dist<20?(x.at(y.s).x-c.x)*u+(x.at(y.s).z-c.z)*d:NaN}).filter(x=>x===x);if(!h.length)continue;let p=Math.min(...h)-2.6,f=Math.max(...h)+2.6,m=o-.4,_=7,g=(x,y)=>new N(c.x+u*x,m+y,c.z+d*x);for(let x of[p,f]){B(r,t.galv,Lo(.34,_,.24,c.x+u*x,m+_/2,c.z+d*x,Do(c.dx,c.dz)));for(let y=.6;y<_-.4;y+=.55)B(r,t.galv,Yt(g(x-.15,y),g(x+.15,y+.5),.018))}for(let x of[_-.15,_-.85])B(r,t.galv,Yt(g(p,x),g(f,x),.05,5));for(let x=p;x<f-.6;x+=.7)B(r,t.galv,Yt(g(x,_-.85),g(x+.7,_-.15),.02));for(let x of h)B(r,t.galv,Yt(g(x+.2,_-.85),g(x+.2,5.95),.03)),B(r,t.insul,Yt(g(x+.2,6.2),g(x+.2,5.85),.05,6)),B(r,t.galv,Yt(g(x+.2,5.85),g(x,5.25),.022))}_d(r,t,e,n,i,s,a,o)}function _d(r,t,e,n,i,s,a,o){for(let l of e){let c=l.project(n.at(i).x,n.at(i).z).s,u=l.project(n.at(s).x,n.at(s).z).s,d=2.5,h=null,p=null;for(let f=c;f<=u;f+=d){let m=l.at(f),_=(f-c)%a/a,g=4*_*(1-_)*.55,x=Math.sin((f-c)/a*Math.PI)*.2,y=l.dir(f),M=y.dz,v=-y.dx,w=new N(m.x+M*x*.3,o+6.35-g,m.z+v*x*.3),S=new N(m.x+M*x,o+5.1,m.z+v*x);h&&(B(r,t.wire,Yt(h,w,.014,3)),B(r,t.copper,Yt(p,S,.012,3))),Math.round(f/d)%2===0&&B(r,t.wire,Yt(w,S,.005,3)),h=w,p=S}}}var zi=[-720,520];function Tl(r){let t=new ue,e=new Map,n=gd(),[i,s,a,o]=r.tracks,l=r.freight.length?r.freight:[o],c=y=>{let M=-1e9;for(let v of[o,...l]){let w=pe(v,y),S=v.at(w),A=Sl(S.x,S.z);Math.abs(No(S.x,S.z)-y)<3&&(M=Math.max(M,A))}return M},u=zi[0],d=zi[1],h=pe(i,u),p=pe(i,d),f=y=>{let M=i.at(y),v=No(M.x,M.z),w=c(v),S=Sl(M.x,M.z);return w-S+3};B(e,n.concDark,vl(i,-3.4,f,h,p,oe-.02,4,4));let m=je+1.1,_=(y,M)=>{let v=[],w=[],S=[],A=Math.ceil((p-h)/4);for(let R=0;R<=A;R++){let L=h+(p-h)*R/A,D=i.at(L),G=i.dir(L,2),P=y(L),b=D.x+G.dz*P,T=D.z-G.dx*P;for(let[E,U]of[[Fn-.3,0],[m,1],[m,2],[m,3]]){let I=U>=2?-M*.25:0,F=G.dz*I,O=-G.dx*I;v.push(b+F,U===3?oe:E,T+O),w.push(L/3,(U===3?oe:E)/3)}}for(let R=0;R<A;R++)for(let L=0;L<3;L++){let D=R*4+L,G=D+1,P=D+4,b=P+1;M>0?S.push(D,P,G,G,P,b):S.push(D,G,P,G,b,P)}let C=new Wt;C.setAttribute("position",new Mt(v,3)),C.setAttribute("uv",new Mt(w,2)),C.setIndex(S),C.computeVertexNormals(),B(e,n.wall,C)};_(()=>-3.4,-1),_(f,1);for(let y of[i,s,a,o]){let M=pe(y,u),v=pe(y,d);for(let[w,S,A]of[[M,pe(y,-420),!1],[pe(y,-420),pe(y,300),!0],[pe(y,300),v,!1]])Ml(e,n,y,w,S,je,A)}for(let y of r.freight){let M=Math.max(0,pe(y,u)),v=Math.min(y.len,pe(y,d));v>M&&Ml(e,n,y,M,v,je,!1)}let g=y=>{let M=o.at(y),v=No(M.x,M.z);return v>Ye[0]-6&&v<Ye[1]+6},x=[i,s,a,o,...r.freight];return xd(e,n,x,o,pe(o,u),pe(o,d),50,je,g),ts(t,e),t}var No=(r,t)=>Me(r,t).u,Sl=(r,t)=>Me(r,t).v;var yd=()=>({asphalt:(()=>{let r=wl("#787772",11);return r.userData.weather=.08,r})(),worn:(()=>{let r=wl("#83827d",12);return r.userData.weather=.05,r})(),coping:Ke("#bdbab2",!1),white:ht(15658730,{rough:.7}),tactile:Jt(128,128,(r,t,e)=>{r.fillStyle="#d4ad2e",r.fillRect(0,0,t,e);for(let n=8;n<e;n+=16)for(let i=8;i<t;i+=16)r.fillStyle="rgba(255,238,160,.55)",r.beginPath(),r.arc(i,n,4.2,0,7),r.fill(),r.fillStyle="rgba(90,70,10,.3)",r.beginPath(),r.arc(i+1,n+1.6,3.4,0,3.2),r.fill();r.fillStyle="rgba(70,55,10,.35)",r.fillRect(0,0,t,1.5),r.fillRect(0,0,1.5,e),ee(r,t,e,{stains:.5,gum:.4,seed:8})},{repeat:!0,rough:.6}),edgeTile:Jt(128,128,(r,t,e)=>{r.fillStyle="#a9a8a2",r.fillRect(0,0,t,e),r.fillStyle="rgba(60,60,58,.25)",r.fillRect(0,0,t,1.5),r.fillRect(0,0,1.5,e),ee(r,t,e,{stains:.6,gum:.5,seed:9})},{repeat:!0,rough:.7}),queue:ht(2781904,{rough:.5}),platFace:Ke("#a39f97",!1),under:ht(2828840,{rough:.95}),pipe:ht(6120036,{rough:.6,metal:.4}),trough:Ke("#8f8c85",!1),column:Jt(64,256,(r,t,e)=>{r.fillStyle="#c4d1cd",r.fillRect(0,0,t,e),ee(r,t,e,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:Jt(128,128,(r,t,e)=>{r.fillStyle="#f2f0ea",r.fillRect(0,0,t,e),r.fillStyle="#d23a2c";for(let n=-4;n<8;n++)r.beginPath(),r.moveTo(n*32,0),r.lineTo(n*32+16,0),r.lineTo(n*32+16+e,e),r.lineTo(n*32+e,e),r.fill()},{repeat:!0,rough:.5}),orange:ht(14715428,{rough:.55}),steel:ht(4406067,{rough:.7,metal:.1}),girder:ht(5655616,{rough:.7,metal:.05}),steelL:ht(3814961,{rough:.7,metal:.1}),girderL:ht(4867133,{rough:.7,metal:.05}),deckUnderL:So("#2a2622",10,{roof:!0}),ladderL:ht(7106156,{rough:.6,metal:.3}),steelLight:ht(11120298,{rough:.5,metal:.3}),deckUnder:So("#3a322a",10,{roof:!0}),roofTop:ht(14277334,{rough:.5,metal:.3}),fascia:ht(14474454,{rough:.5,metal:.1}),skylight:(()=>{let r=ht(4241640,{rough:.3,emissive:6081268,glow:1.3});return r.side=Re,r.userData.clean=!0,r.userData.giEmit=.1,r.userData.giAlbedo=.2,r})(),lamp:(()=>{let r=ht(16776694,{emissive:16775404,glow:1.5,rough:.4});return r.userData.clean=!0,r})(),blueLamp:(()=>{let r=ht(10474751,{emissive:4037887,glow:1.3,rough:.4});return r.userData.clean=!0,r})(),housing:ht(14211798,{rough:.5,metal:.2}),mirror:ht(14673642,{rough:.06,metal:1}),black:ht(1447704,{rough:.6}),bench:ht(2778040,{rough:.45}),benchFrame:ht(10396579,{rough:.4,metal:.6}),room:(()=>{let r=Jt(256,256,(t,e,n)=>{t.fillStyle="#f1f0eb",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=64)t.fillStyle="rgba(0,0,0,.08)",t.fillRect(i,0,2,n);ee(t,e,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return r.userData.weather=.06,r})(),pdWhite:(()=>{let r=ht(15922161,{rough:.4,metal:.02});return r.userData.clean=!0,r.userData.weather=.04,r})(),pdCap:(()=>{let r=ht(16185076,{rough:.35,metal:.05});return r.userData.clean=!0,r})(),pdGlass:(()=>{let r=ht(11058368,{opacity:.28,rough:.05,metal:.4});return r.side=Re,r.userData.clean=!0,r})(),pdGrey:ht(12172476,{rough:.4,metal:.3}),pdBlue:ht(2381744,{rough:.4}),glass:(()=>{let r=ht(2831416,{rough:.08,metal:.6});return r.userData.clean=!0,r})(),alu:ht(13817300,{rough:.3,metal:.7}),concFloor:Ke("#c7c3ba",!1),tile:Jt(256,256,(r,t,e)=>{r.fillStyle="#d8d4ca",r.fillRect(0,0,t,e);for(let n=0;n<=8;n++)r.fillStyle="rgba(80,76,70,.25)",r.fillRect(n*32,0,1.5,e),r.fillRect(0,n*32,t,1.5);ee(r,t,e,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:ht(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let r=ht(10467516,{opacity:.35,rough:.1,metal:.3});return r.side=Re,r})(),stairStep:Ke("#9e9a92",!1),nosing:ht(13938746,{rough:.6}),escal:ht(3816768,{rough:.4,metal:.6}),vend:Jt(256,512,(r,t,e)=>{r.fillStyle="#eceef0",r.fillRect(0,0,t,e),r.fillStyle="#1f6fb8",r.fillRect(0,0,t,40),r.fillStyle="#20262a",r.fillRect(18,56,t-36,250);let n=se(4);for(let i=0;i<4;i++)for(let s=0;s<7;s++)r.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],r.fillRect(28+s*29,70+i*60,18,40),r.fillStyle="#d23",r.fillRect(30+s*29,114+i*60,14,4);r.fillStyle="rgba(255,255,255,.14)",r.fillRect(18,56,(t-36)*.45,250),r.fillStyle="#c9ccd0",r.fillRect(18,320,t-36,90),r.fillStyle="#2b2f33",r.fillRect(40,430,t-80,50)},{rough:.4,glow:.25})});function wl(r,t){return Jt(512,512,(e,n,i)=>{e.fillStyle=r,e.fillRect(0,0,n,i);let s=se(t);for(let a=0;a<26e3;a++){let o=s();e.fillStyle=o<.5?`rgba(0,0,0,${.03+s()*.06})`:`rgba(255,255,255,${.03+s()*.05})`,e.fillRect(s()*n,s()*i,1+s()*1.6,1+s()*1.6)}for(let a=0;a<40;a++){let o=s()*n,l=s()*i,c=30+s()*90,u=e.createRadialGradient(o,l,0,o,l,c),d=s()<.5;u.addColorStop(0,d?`rgba(40,40,42,${.04+s()*.05})`:`rgba(235,235,230,${.04+s()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(o-c,l-c,2*c,2*c)}ee(e,n,i,{stains:.5,cracks:.35,gum:.8,seed:t})},{repeat:!0,rough:.8})}function Gt(r,t,e,n,i,s=2,a=!0){let o=Math.max(1,Math.ceil((e-t)/n)),l=[],c=[],u=[];for(let m=0;m<=o;m++){let _=t+(e-t)*m/o,g=kt(r.A,r.B,_),[x,y]=i(g,_);l.push(x.x,x.y,x.z,y.x,y.y,y.z);let M=Math.hypot(y.x-x.x,y.z-x.z)+Math.abs(y.y-x.y);c.push(_/s,0,_/s,M/s)}for(let m=0;m<o;m++){let _=m*2,g=_+1,x=_+2,y=_+3;u.push(_,x,g,g,x,y)}let d=new Wt;if(d.setAttribute("position",new Mt(l,3)),d.setAttribute("uv",new Mt(c,2)),d.setIndex(u),d.computeVertexNormals(),Math.abs(l[4]-l[1])<.001){if(d.attributes.normal.getY(0)<0!=(a==="down")){for(let m=0;m<u.length;m+=3){let _=u[m+1];u[m+1]=u[m+2],u[m+2]=_}d.setIndex(u),d.computeVertexNormals()}return d}if(!a)return d;let p=d.clone(),f=[...u];for(let m=0;m<f.length;m+=3){let _=f[m+1];f[m+1]=f[m+2],f[m+2]=_}return p.setIndex(f),p.computeVertexNormals(),Ze([d.toNonIndexed(),p.toNonIndexed()],!1)}var Pt=r=>r.half-gl;function bd(r,t){let e=t>0,[n,i]=r.prev,[s,a]=r.next;return Jt(1024,320,(o,l,c)=>{o.fillStyle="#fbfbf8",o.fillRect(0,0,l,c),o.fillStyle="#fff",o.strokeStyle=r.color,o.lineWidth=9,o.beginPath(),o.roundRect(40,30,96,96,14),o.fill(),o.stroke(),o.fillStyle="#222",o.font=`700 30px ${Ot}`,o.textAlign="center",o.fillText(r.code,88,72),o.font=`700 40px ${Ot}`,o.fillText(r.num,88,113),o.fillStyle="#1b1b1b",o.font=`700 118px ${Ot}`,o.fillText("\u3057\u3093\u3053\u3044\u308F",l/2+30,128),o.font=`500 40px ${Ot}`,o.fillText("\u65B0\u5C0F\u5CA9",l/2+30,180),o.font=`500 30px ${Ot}`,o.fillText("Shin-Koiwa",l/2+30,214),o.fillStyle="#1f8a4c",o.fillRect(0,232,l,c-232),o.fillStyle="#fff",o.font=`600 34px ${Ot}`;let u=e?[n,i]:[s,a],d=e?[s,a]:[n,i];o.textAlign="left",o.fillText("\u25C0 "+u[0],34,276),o.font=`400 22px ${Ot}`,o.fillText(u[1],66,304),o.font=`600 34px ${Ot}`,o.textAlign="right",o.fillText(d[0]+" \u25B6",l-34,276),o.font=`400 22px ${Ot}`,o.fillText(d[1],l-66,304),ee(o,l,c,{stains:.15,seed:12})},{rough:.45})}function vd(r,t,e){let n=r.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)",i=r.name==="rapid"?"S\u014Dbu Line (Rapid)":"S\u014Dbu Line (Local)";return Jt(1024,352,(s,a,o)=>{s.fillStyle="#34383c",s.fillRect(0,0,a,o);for(let u of[8,a-120])s.fillStyle="#f6f6f3",s.fillRect(u,10,112,128),s.fillStyle="#1e1e1e",s.font=`700 104px ${Ot}`,s.textAlign="center",s.fillText(String(t),u+56,114);s.fillStyle=r.color,s.fillRect(132,16,14,116),s.fillStyle="#f4f4f0",s.textAlign="left",s.font=`700 46px ${Ot}`,s.fillText(n,160,62),s.font=`400 24px ${Ot}`,s.fillText(i,162,96),s.font=`600 34px ${Ot}`,s.textAlign="right",s.fillText(e,a-140,62),s.font=`400 20px ${Ot}`,s.fillStyle="#d8d8d4",s.fillText("for "+(r.name==="rapid"?t===3?"Kinshich\u014D, T\u014Dky\u014D":"Funabashi, Chiba":t===1?"Akihabara, Shinjuku":"Funabashi, Chiba"),a-140,96),s.fillStyle="#08090a",s.fillRect(10,150,a-20,192);let l=r.name==="rapid"?[["\u5FEB\u901F","15\u4E21","16:12"],["\u5FEB\u901F","11\u4E21","16:24"]]:[["\u5404\u505C","10\u4E21","16:09"],["\u5404\u505C","10\u4E21","16:13"]],c=(e.split("\u30FB")[t%2?1:0]??e).replace("\u65B9\u9762","");l.forEach((u,d)=>{let h=210+d*86;s.font=`700 52px ${Ot}`,s.textAlign="left",s.fillStyle="#ff8a28",s.fillText(u[0],30,h),s.fillText(u[1],170,h),s.fillStyle="#ffb33a",s.fillText(u[2],330,h),s.fillStyle="#ff6a3a",s.fillText(c,520,h)}),s.fillStyle="rgba(0,0,0,.4)";for(let u=150;u<342;u+=4)s.fillRect(10,u,a-20,1.3);for(let u=10;u<a-10;u+=4)s.fillStyle="rgba(0,0,0,.25)",s.fillRect(u,150,1.2,192)},{rough:.5,glow:.7})}function Md(r){return Jt(512,160,(t,e,n)=>{t.fillStyle="#f3c623",t.fillRect(0,0,e,n),t.fillStyle="#1b1b1b",t.font=`700 64px ${Ot}`,t.textAlign="left",t.fillText("\u2193",22,98),t.font=`700 54px ${Ot}`,t.fillText("\u51FA\u53E3",96,82),t.font=`500 22px ${Ot}`,t.fillText("Exit",100,116),t.fillRect(232,22,3,n-44),t.font=`700 34px ${Ot}`,t.fillText(r.name==="rapid"?"\u5404\u99C5\u505C\u8ECA":"\u5FEB\u901F",254,66),t.font=`600 26px ${Ot}`,t.fillText(r.name==="rapid"?"1\u30FB2\u756A\u7DDA \u306E\u308A\u304B\u3048":"3\u30FB4\u756A\u7DDA \u306E\u308A\u304B\u3048",254,104),t.font=`400 18px ${Ot}`,t.fillText("Transfer",256,136)},{rough:.45,glow:.15})}function Sd(r,t){return Jt(128,160,(e,n,i)=>{e.fillStyle="#f6f6f2",e.fillRect(0,0,n,i),e.fillStyle=r.color,e.fillRect(0,i-26,n,26),e.fillStyle="#1b1b1b",e.font=`700 104px ${Ot}`,e.textAlign="center",e.fillText(String(t),n/2,106),e.fillStyle="#fff",e.font=`700 18px ${Ot}`,e.fillText("\u756A\u7DDA",n/2,i-7)},{rough:.45,glow:.1})}var Td=()=>Jt(128,192,(r,t,e)=>{r.fillStyle="#f6f6f2",r.fillRect(0,0,t,e),r.fillStyle="#d32a24",r.fillRect(0,0,t,56),r.fillStyle="#fff",r.font=`700 26px ${Ot}`,r.textAlign="center",r.fillText("\u975E\u5E38\u505C\u6B62",t/2,38),r.fillStyle="#222",r.font=`600 22px ${Ot}`,r.fillText("\u30DC\u30BF\u30F3",t/2,90),r.fillText("\u25BC",t/2,128),r.fillStyle="#e8c42a",r.beginPath(),r.arc(t/2,166,16,0,7),r.fill()},{rough:.5}),wd=r=>Jt(256,192,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#e3e5e4"),i.addColorStop(1,"#c9cccc"),t.fillStyle=i,t.fillRect(0,0,e,n),t.fillStyle="#2457b0",t.fillRect(0,16,e*.82,14),t.fillStyle="#8fb0e0",t.fillRect(e*.82,16,e*.18,14),t.strokeStyle="rgba(60,64,66,.35)",t.lineWidth=1.5,t.strokeRect(e*.12,46,e*.5,78),t.strokeRect(2,2,e-4,n-4),t.fillStyle="rgba(60,64,66,.3)",t.fillRect(0,n*.62,e,1.2),t.fillStyle="#fafaf8",t.fillRect(e*.7,44,58,30),t.fillStyle="#1e1e1e",t.font=`700 20px ${Ot}`,t.textAlign="center",t.fillText(String(r),e*.7+16,66),t.font=`600 11px ${Ot}`,t.fillText("\u53F7\u8ECA",e*.7+42,64);for(let s=0;s<3;s++)t.fillStyle="#f4f4f2",t.fillRect(e*.7+s*20,80,17,22),t.fillStyle=s===1?"#d23a2c":"#c0563a",t.beginPath(),t.arc(e*.7+s*20+8.5,90,5.5,0,7),t.fill();ee(t,e,n,{stains:.25,streaks:.25,seed:20+r})},{rough:.35,metal:.08}),Ad=()=>ht(13028042,{rough:.35,metal:.3});function Ed(r,t,e,n){r.name==="local"&&(t={...t,steel:t.steelL,girder:t.girderL,deckUnder:t.deckUnderL,steelLight:t.ladderL});let{u0:i,u1:s}=r,[a,o]=Po,l=2.35,c=zt,u=(b,T,E,U,I)=>{for(let O=0;O<8;O++)B(e,t.asphalt,Gt(r,b,T,E,nt=>{let V=U(nt),Ct=I(nt);return[tt(nt,0,V+(Ct-V)*O/8,c),tt(nt,0,V+(Ct-V)*(O+1)/8,c)]},3))};u(i,a,2,b=>-Pt(b)+.25,b=>Pt(b)-.25),u(o,s,2,b=>-Pt(b)+.25,b=>Pt(b)-.25),u(a,o,1,b=>-Pt(b)+.25,()=>-l),u(a,o,1,()=>l,b=>Pt(b)-.25);for(let[b,T]of[[i+2,a-.3],[o+.3,s-2]])for(let E=0;E<4;E++)B(e,t.worn,Gt(r,b,T,2,U=>{let I=Math.max(.3,Math.min(1.7,Pt(U)-2.6));return[tt(U,0,-I+I*E/2,c+.002),tt(U,0,-I+I*(E+1)/2,c+.002)]},3));for(let b of[-1,1]){B(e,t.coping,Gt(r,i,s,2,T=>[tt(T,0,b*Pt(T),c),tt(T,0,b*(Pt(T)-.25),c)],1)),B(e,t.white,Gt(r,i,s,2,T=>[tt(T,0,b*(Pt(T)-.05),c+.003),tt(T,0,b*(Pt(T)-.15),c+.003)],1)),B(e,t.edgeTile,Gt(r,i,s,2,T=>[tt(T,0,b*(Pt(T)-.25),c+.003),tt(T,0,b*(Pt(T)-.8),c+.003)],.6)),B(e,t.tactile,Gt(r,i,s,2,T=>[tt(T,0,b*(Pt(T)-.8),c+.004),tt(T,0,b*(Pt(T)-1.2),c+.004)],.4));{let T=r.cars,E=(r.berth[0]+r.berth[1])/2;for(let U=0;U<T;U++)for(let I of[-7,-2.35,2.35,7]){let F=E+(U-(T-1)/2)*20.5+I;for(let O of[-1,1]){let nt=kt(r.A,r.B,F+O),V=b*(Pt(nt)-1.35),Ct=b*(Pt(nt)-2.2),St=new Kt(.07,Math.abs(Ct-V));St.rotateX(-Math.PI/2),St.rotateY(O*.35),B(e,t.queue,me(St,nt,0,(V+Ct)/2,c+.005))}}}B(e,t.platFace,Gt(r,i,s,2,T=>[tt(T,0,b*Pt(T),c),tt(T,0,b*Pt(T),c-.3)],1,!0)),B(e,t.under,Gt(r,i,s,2,T=>[tt(T,0,b*Pt(T),c-.3),tt(T,0,b*(Pt(T)-.6),c-.3)],1)),B(e,t.under,Gt(r,i,s,2,T=>[tt(T,0,b*(Pt(T)-.6),c-.3),tt(T,0,b*(Pt(T)-.6),oe)],1,!0));for(let[T,E,U]of[[.25,-.5,.05],[.38,-.62,.04],[.3,-.78,.06]])B(e,t.pipe,Gt(r,i+.5,s-.5,2,I=>[tt(I,0,b*(Pt(I)-T),c+E+U),tt(I,0,b*(Pt(I)-T),c+E-U)],1,!0));for(let T=i+1.8;T<s-1;T+=1.8){let E=kt(r.A,r.B,T);B(e,t.steel,_t(E,.5,.04,.05,0,b*(Pt(E)-.35),c-.45)),Math.round((T-i-1.8)/1.8)%2===0&&B(e,t.platFace,_t(E,.26,c-.3-oe,.26,0,b*(Pt(E)-.42),(c-.3+oe)/2))}B(e,t.trough,Gt(r,i+.5,s-.5,2,T=>[tt(T,0,b*(Pt(T)+.05),oe+.25),tt(T,0,b*(Pt(T)+.4),oe+.25)],1)),B(e,t.trough,Gt(r,i+.5,s-.5,2,T=>[tt(T,0,b*(Pt(T)+.4),oe+.25),tt(T,0,b*(Pt(T)+.4),oe)],1,!0))}for(let[b,T]of[[i,-1],[s,1]]){let E=kt(r.A,r.B,b),U=Pt(E)*2;B(e,t.platFace,_t(E,U,c-oe,.3,T*.15,0,(c+oe)/2));for(let I=-Pt(E)+.2;I<=Pt(E)-.2;I+=1.2)B(e,t.steelLight,_t(E,.05,1.1,.05,T*-.2,I,c+.55));for(let I of[.5,1.05])B(e,t.steelLight,_t(E,U-.4,.04,.04,T*-.2,0,c+I))}let d=(r.berth[0]+r.berth[1])/2,h=i+(r.name==="rapid"?10:6),p=s-4,f=b=>Math.max(1.1,Math.min(2.4,Pt(b)-.95),Pt(b)-1.95),m=3.45,_=r.name==="local"?.9:0,g=(b,T)=>{let E=Pt(b)+.45;return c+m+.62+_+.3*Math.min(1,Math.abs(T)/E)},x=1.35,y=.4,M=[],v=[];{let b=(r.berth[0]+r.berth[1])/2;for(let T=b+Math.floor((h-b)/12)*12-6;T<p;T+=12){let E=Math.max(h,T),U=Math.min(p,T+6),I=Math.max(h,T+6),F=Math.min(p,T+12);U-E>.5&&M.push([E,U]),F-I>.5&&v.push([I,F])}}for(let b of[-1,1]){let T=(I,F,O=0)=>tt(I,0,b*F,g(I,F)+O);B(e,t.deckUnder,Gt(r,h,p,3,I=>[T(I,x),T(I,Pt(I)+.45)],2)),B(e,t.roofTop,Gt(r,h,p,3,I=>[T(I,Pt(I)+.45,.12),T(I,x,.12)],3)),B(e,t.fascia,Gt(r,h,p,3,I=>[T(I,Pt(I)+.45,.18),T(I,Pt(I)+.45,-.3)],2,!0));for(let[I,F]of M)B(e,t.skylight,Gt(r,I,F,3,O=>[T(O,x,0),T(O,x,y)],2,!0));for(let I of[F=>Pt(F)-.62,F=>f(F)-.75]){B(e,t.housing,Gt(r,h+1,p-1,3,F=>[tt(F,0,b*(I(F)+.1),c+m-.1),tt(F,0,b*(I(F)-.1),c+m-.1)],1)),B(e,t.housing,Gt(r,h+1,p-1,3,F=>[tt(F,0,b*(I(F)+.1),c+m-.1),tt(F,0,b*(I(F)+.1),c+m-.02)],1,!0)),B(e,t.lamp,Gt(r,h+1,p-1,3,F=>[tt(F,0,b*(I(F)+.06),c+m-.11),tt(F,0,b*(I(F)-.06),c+m-.11)],1,"down"));for(let F=h+2;F<p-1;F+=3){let O=kt(r.A,r.B,F);B(e,t.steel,Yt(tt(O,0,b*I(O),c+m-.1),tt(O,0,b*I(O),g(O,I(O))),.012,4))}}B(e,t.blueLamp,Gt(r,h+3,p-3,3,I=>[tt(I,0,b*(x+.2),g(I,x+.2)-.4),tt(I,0,b*(x+.32),g(I,x+.32)-.4)],1,"down"));let E=I=>f(I)+.45;for(let I of[-.22,.22])B(e,t.steelLight,Gt(r,h+1,p-1,3,F=>[tt(F,0,b*(E(F)+I),c+m+.02),tt(F,0,b*(E(F)+I),c+m+.12)],1,!0));for(let I=h+1.2;I<p-1;I+=.5){let F=kt(r.A,r.B,I);B(e,t.steelLight,_t(F,.44,.02,.04,0,b*E(F),c+m+.03))}let U=I=>x+1.05;for(let I of[-.25,.25])B(e,t.steelLight,Gt(r,h+1,p-1,3,F=>[tt(F,0,b*(U(F)+I),g(F,U(F))-.62),tt(F,0,b*(U(F)+I),g(F,U(F))-.52)],1,!0));for(let I=h+1.2;I<p-1;I+=.45){let F=kt(r.A,r.B,I);B(e,t.steelLight,_t(F,.5,.025,.04,0,b*U(F),g(F,U(F))-.6))}for(let I of[.12,.3,.48,.66,.84,.97]){let F=O=>x+(Pt(O)+.45-x)*I;B(e,t.steel,Gt(r,h,p,3,O=>[tt(O,0,b*F(O),g(O,F(O))-.01),tt(O,0,b*F(O),g(O,F(O))-.17)],2,!0)),B(e,t.steel,Gt(r,h,p,3,O=>[tt(O,0,b*(F(O)-.05),g(O,F(O))-.17),tt(O,0,b*(F(O)+.05),g(O,F(O))-.17)],2,"down"))}}for(let[b,T]of M){B(e,t.skylight,Gt(r,b,T,3,E=>[tt(E,0,-x,g(E,x)+y),tt(E,0,x,g(E,x)+y)],2)),B(e,t.skylight,Gt(r,b,T,3,E=>[tt(E,0,-x,g(E,x)+y-.01),tt(E,0,x,g(E,x)+y-.01)],2,"down"));for(let E=b+.75;E<T;E+=1.5){let U=kt(r.A,r.B,E);B(e,t.steel,Yt(tt(U,0,-x,g(U,x)+y-.04),tt(U,0,x,g(U,x)+y-.04),.025,4))}for(let E of[-.7,.7])B(e,t.steel,Gt(r,b,T,3,U=>[tt(U,0,E-.03,g(U,x)+y-.03),tt(U,0,E+.03,g(U,x)+y-.03)],2,"down"));for(let E of[b,T]){let U=kt(r.A,r.B,E);B(e,t.skylight,_t(U,2*x,y,.03,0,0,g(U,x)+y/2))}}for(let[b,T]of v){B(e,t.deckUnder,Gt(r,b,T,3,E=>[tt(E,0,-x,g(E,x)),tt(E,0,x,g(E,x))],2,"down")),B(e,t.roofTop,Gt(r,b,T,3,E=>[tt(E,0,x,g(E,x)+.12),tt(E,0,-x,g(E,x)+.12)],3));for(let E of[-.6,0,.6])B(e,t.steel,Gt(r,b,T,3,U=>[tt(U,0,E,g(U,x)-.01),tt(U,0,E,g(U,x)-.15)],2,!0))}{let b=(E,U,I,F,O,nt,V,Ct)=>{O<I&&([I,F,O,nt]=[O,nt,I,F]);let St=Math.hypot(O-I,nt-F),pt=new ae(St,V,Ct);pt.translate(0,-V/2,0),pt.rotateZ(Math.atan2(nt-F,O-I)),B(e,E,me(pt,U,0,(I+O)/2,(F+nt)/2))},T=d;for(let E=T+Math.ceil((h+1-T)/6)*6;E<p-.5;E+=6){let U=kt(r.A,r.B,E),I=Pt(U)+.45,O=Math.abs(((E-T)%12+12)%12)<.5?.62:.46;for(let nt of[-1,1]){let V=g(U,0)-.01,Ct=g(U,I)-.01;if(b(t.girder,U,0,V,nt*I,Ct,O,.025),b(t.girder,U,0,V-O+.02,nt*I,Ct-O+.02,.03,.28),b(t.girder,U,0,V,nt*I,Ct,.03,.28),B(e,t.steel,Yt(tt(U,0,nt*x,g(U,x)-.02),tt(U,0,nt*x,g(U,x)+y),.04,4)),E+6<p){let St=kt(r.A,r.B,E+6);B(e,t.steel,Yt(tt(U,0,nt*(x+.2),g(U,x+.2)-.2),tt(St,0,nt*(I-.4),g(St,I-.4)-.2),.03,4)),B(e,t.steel,Yt(tt(St,0,nt*(x+.2),g(St,x+.2)-.2),tt(U,0,nt*(I-.4),g(U,I-.4)-.2),.03,4))}if(E+3<p-.5){let St=kt(r.A,r.B,E+3),pt=.4,j=ne=>g(St,ne)-.03;B(e,t.steel,Yt(tt(St,0,0,j(0)),tt(St,0,nt*I,j(I)),.025,4)),B(e,t.steel,Yt(tt(St,0,0,j(0)-pt),tt(St,0,nt*(I-.3),j(I-.3)-pt),.025,4));for(let ne=0;ne<8;ne++){let jt=(I-.3)*ne/8,Vt=(I-.3)*(ne+1)/8;B(e,t.steel,Yt(tt(St,0,nt*jt,j(jt)-(ne%2?0:pt)),tt(St,0,nt*Vt,j(Vt)-(ne%2?pt:0)),.018,4))}}}B(e,t.steel,Yt(tt(U,0,-x,g(U,x)+y),tt(U,0,x,g(U,x)+y),.04,4))}}let w=12,S=Math.ceil((h+2-d)/w),A=Math.floor((p-2-d)/w),C=Td(),R=0;for(let b=S;b<=A;b++){let T=d+b*w;if(T>a-1&&T<o+1)continue;let E=kt(r.A,r.B,T),U=f(E),I=Pt(E)+.45;for(let F of[-1,1]){let O=F*U;if(B(e,t.column,_t(E,.3,m,.3,0,O,c+m/2)),B(e,t.stripes,_t(E,.32,.62,.32,0,O,c+2.55)),B(e,t.orange,_t(E,.32,.38,.32,0,O,c+.55)),B(e,t.steelLight,_t(E,.5,.12,.5,0,O,c+.06)),En(...Bn(E,0,O,.3,.3),c-.5,c+3),R%2===0&&B(e,C,me(new Kt(.26,.39),E,.16,O,c+1.85,0)),R%3===1){let nt=new fe(.28,.28,.05,20);nt.rotateX(Math.PI/2),B(e,t.mirror,me(nt,E,-.2,O+F*.05,c+2.95)),B(e,t.steelLight,_t(E,.04,.04,.25,-.08,O,c+2.95))}R++}for(let F of[-1,1])B(e,t.steel,Yt(tt(E,0,F*U,c+m-.5),tt(E,0,F*(U-1.1),g(E,U-1.1)-.55),.05,4)),B(e,t.steel,Yt(tt(E,0,F*U,c+m-.5),tt(E,0,F*(U+1.1),g(E,U+1.1)-.55),.05,4));B(e,t.steel,Yt(tt(E,0,-U,c+m),tt(E,0,U,c+m),.08,4))}for(let b of[-1,1])B(e,t.girder,Gt(r,h,p,3,T=>[tt(T,0,b*f(T),g(T,f(T))),tt(T,0,b*f(T),c+m-.12)],2,!0)),B(e,t.girder,Gt(r,h,p,3,T=>[tt(T,0,b*(f(T)-.12),c+m-.12),tt(T,0,b*(f(T)+.12),c+m-.12)],2,"down"));for(let b of[-1,1])B(e,t.steel,Gt(r,h,p,3,T=>[tt(T,0,b*.12,g(T,0)+y-.05),tt(T,0,b*.12,g(T,0)-.35)],2,!0));B(e,t.steel,Gt(r,h,p,3,b=>[tt(b,0,-.12,g(b,0)-.35),tt(b,0,.12,g(b,0)-.35)],2,"down")),Pd(r,t,e),Id(r,t,e);let L=se(r.name.length*7);for(let b of[d-58,d+30,d+54,...r.name==="rapid"?[d-112,d-136]:[]]){if(b<h+4||b>p-4||b>a-6&&b<o+6)continue;let T=kt(r.A,r.B,b);for(let E of[-1,1]){for(let U=0;U<4;U++){let I=-1.35+U*.9;B(e,t.bench,_t(T,.42,.05,.46,I,E*.42,c+.43)),B(e,t.bench,_t(T,.06,.42,.46,I,E*.18,c+.66))}B(e,t.benchFrame,_t(T,.05,.42,3.6,0,E*.42,c+.21)),En(...Bn(T,0,E*.42,.9,3.6),c-.5,c+1)}}{let b=r.name==="rapid"?d-64:d+18,T=kt(r.A,r.B,b);B(e,t.room,_t(T,2.4,3.4,5.2,0,0,c+1.7)),B(e,t.black,_t(T,.9,2,.03,-0,0,c+1).translate(0,0,0)),B(e,t.steelLight,_t(T,2.6,.12,5.4,0,0,c+3.46)),En(...Bn(T,0,0,2.5,5.3),c-.5,c+3);let E=r.name==="rapid"?-1:1,U=me(new ae(.95,1.83,.75),T,E*4.2,-.6,c+.92,Math.PI/2);B(e,t.vend,U),B(e,t.vend,me(new ae(.95,1.83,.75),T,E*5.2,-.6,c+.92,Math.PI/2)),En(...Bn(T,E*4.7,-.6,.8,2),c-.5,c+2)}if(r.name==="local")for(let[b,T]of[[-150,8.4],[-126,10.8],[-104,7.2]]){let E=kt(r.A,r.B,b+T/2),U=Math.min(2.6,2*(Pt(E)-1.45)),I=2.55;if(!(U<1.2)){B(e,t.pdGlass,_t(E,U-.06,I-1.05,T-.06,0,0,c+.95+(I-1.05)/2)),B(e,t.pdGrey,_t(E,U-.08,.9,T-.08,0,0,c+.5));for(let F=-T/2;F<=T/2+.01;F+=T/Math.round(T/1.2))for(let O of[-1,1])B(e,t.alu,_t(E,.07,I,.07,F,O*U/2,c+I/2));for(let F of[-T/2,T/2])B(e,t.alu,_t(E,U,I,.07,F,0,c+I/2));for(let F of[-1,1])for(let O of[.05,.95,I-.05])B(e,t.alu,_t(E,.08,.08,T,0,F*U/2,c+O));B(e,t.white,_t(E,U+.2,.14,T+.2,0,0,c+I+.07)),B(e,t.bench,_t(E,.42,.05,T-1.2,0,0,c+.43)),En(...Bn(E,0,0,U+.1,T+.1),c-.5,c+3);for(let F of[0,1]){let O=kt(r.A,r.B,b-.7),nt=(F?.5:-.5)*Math.min(1,U/2);B(e,t.vend,me(new ae(.95,1.83,.75),O,-.1,nt,c+.92,-Math.PI/2))}En(...Bn(kt(r.A,r.B,b-.7),0,0,U,1),c-.5,c+2)}}{let b=o+7,T=kt(r.A,r.B,b);B(e,t.alu,_t(T,2.2,3.6,2.4,0,0,c+1.8)),B(e,t.glass,_t(T,1.9,2.6,2.42,0,0,c+1.6)),B(e,t.steelLight,_t(T,2.4,.25,2.6,0,0,c+3.7)),En(...Bn(T,0,0,2.3,2.5),c-.5,c+3)}let D=[o+16,a-22,r.name==="rapid"?d-48:d-56,...r.name==="rapid"?[d-118]:[]].filter(b=>b>h+3&&b<p-3),G=Md(r);for(let b of D){let T=kt(r.A,r.B,b);B(e,t.black,_t(T,1.42,.44,.08,0,0,c+2.62));for(let E of[1,-1])B(e,G,me(new Kt(1.36,.42),T,E*.045,0,c+2.62,E>0?0:Math.PI));for(let E of[-.55,.55])B(e,t.steelLight,Yt(tt(T,0,E,c+2.84),tt(T,0,E,g(T,E)-.02),.015,4))}for(let[b,T,E]of[[-1,r.tracks[0],r.dest[0]],[1,r.tracks[1],r.dest[1]]]){let U=vd(r,T,E);for(let O of D){let nt=kt(r.A,r.B,O),V=b*f(nt),Ct=c+2.7;B(e,t.black,_t(nt,3.55,1.26,.2,0,V,Ct)),B(e,U,me(new Kt(3.44,1.18),nt,.105,V,Ct,0)),B(e,U,me(new Kt(3.44,1.18),nt,-.105,V,Ct,Math.PI));for(let St of[-1.4,1.4])B(e,t.steelLight,Yt(tt(nt,0,V+St,Ct+.63),tt(nt,0,V+St,c+m-.12),.025,4))}let I=Sd(r,T);for(let O=d-100;O<p-4;O+=24){if(O<h+4||O>a-3&&O<o+3)continue;let nt=kt(r.A,r.B,O),V=b*(Pt(nt)-.95);B(e,t.black,_t(nt,.5,.62,.05,0,V,c+2.72));for(let Ct of[1,-1])B(e,I,me(new Kt(.46,.58),nt,Ct*.03,V,c+2.72,Ct>0?0:Math.PI));B(e,t.steelLight,Yt(tt(nt,0,V,c+3.03),tt(nt,0,V,g(nt,Math.abs(V))-.02),.015,4))}let F=bd(r,b<0?1:-1);for(let O of[d-48,d+42,...r.name==="rapid"?[d-110]:[]]){let nt=kt(r.A,r.B,O),V=b*(Pt(nt)-1.75);B(e,t.black,_t(nt,.08,.72,2,0,V,c+2.6)),B(e,F,me(new Kt(1.94,.62),nt,0,V+b*.045,c+2.6,b<0?Math.PI/2:-Math.PI/2));for(let Ct of[-.8,.8])B(e,t.steelLight,Yt(tt(nt,Ct,V,c+2.95),tt(nt,Ct,V,c+m),.02,4))}}let P=r.doors==="panel"?.75:.7;for(let b=i+.3;b<s-.3;b+=4){let T=b,E=Math.min(s-.3,b+4),U=kt(r.A,r.B,(T+E)/2),I=Pt(U)-P,F=Me(U.x,U.z),O=nt=>F.v+nt*(U.nx*Rd()+U.nz*Cd());if(E>a&&T<o){hn(O(-I),T,O(-l-.15),E,c),hn(O(l+.15),T,O(I),E,c),E>o&&hn(O(-l-.15),Math.max(T,o-.85),O(l+.15),E,c),T<a&&hn(O(-l-.15),T,O(l+.15),a,c);continue}hn(O(-I),T,O(I),E,c)}}var Rd=()=>qe.x,Cd=()=>qe.z;function Bn(r,t,e,n,i){let s=tt(r,t,e,0),a=Me(s.x,s.z);return[a.v-n/2,a.u-i/2,a.v+n/2,a.u+i/2]}function Pd(r,t,e){let n=(r.berth[0]+r.berth[1])/2,i=r.cars,s=[-7,-2.35,2.35,7],a=2.8,o=[];for(let h=0;h<i;h++)for(let p of s)o.push(n+(h-(i-1)/2)*20.5+p);let l=new Map,c=h=>{let p=Math.max(1,Math.min(i,Math.round((h-n)/20.5+(i-1)/2)+1)),f=l.get(p);return f||(f=wd(p),l.set(p,f)),f},u=Ad(),d=(h,p,f,m,_,g)=>{let x=kt(r.A,r.B,(h+p)/2),y=p-h,M=_-m,v=zt+(m+_)/2,w=y*.56,S=M*.5,A=zt+m+M*.6;B(e,u,_t(x,g,M,(y-w)/2,-(y+w)/4,f,v)),B(e,u,_t(x,g,M,(y-w)/2,(y+w)/4,f,v)),B(e,u,_t(x,g,A-S/2-zt-m,w,0,f,zt+m+(A-S/2-zt-m)/2)),B(e,u,_t(x,g,zt+_-(A+S/2),w,0,f,(A+S/2+zt+_)/2)),B(e,t.black,_t(x,g+.004,.025,w,0,f,A+S/2)),B(e,t.black,_t(x,g+.004,.025,w,0,f,A-S/2)),B(e,t.black,_t(x,g+.004,S,.025,-w/2,f,A)),B(e,t.black,_t(x,g+.004,S,.025,w/2,f,A)),B(e,t.pdGlass,_t(x,.012,S,w,0,f,A))};for(let h of[-1,1]){let p=m=>h*(Pt(m)-.42);for(let m of o){let _=kt(r.A,r.B,m),g=p(_);if(r.doors==="panel"){for(let x of[-.7,.7])d(m+x-.68,m+x+.68,g,.04,1.24,.04);B(e,t.black,_t(_,.05,1.2,.02,0,g,zt+.64))}else for(let x of[-.7,.7]){for(let y of[.2,.62,1.04,1.28])B(e,t.alu,_t(_,.04,.04,1.34,x,g,zt+y));for(let y of[-.66,.66])B(e,t.alu,_t(_,.045,1.1,.045,x+y,g,zt+.73))}}let f=[r.u0+1.5,...o.flatMap(m=>[m-a/2,m+a/2]),r.u1-1.5];for(let m=0;m+1<f.length;m+=2){let _=f[m],g=f[m+1];if(!(g-_<.3))if(r.doors==="panel"){let x=g-_>3.6?[[_,_+1.55],[g-1.55,g]]:[[_,g]];for(let[y,M]of x){let v=kt(r.A,r.B,(y+M)/2),w=p(v),S=c((y+M)/2);B(e,t.pdWhite,_t(v,.34,1.3,M-y,0,w,zt+.65));for(let A of[-1,1])B(e,S,me(new Kt(M-y,1.28),v,0,w+A*.172,zt+.65,A>0?Math.PI/2:-Math.PI/2));B(e,t.pdCap,_t(v,.37,.04,M-y+.02,0,w,zt+1.32));for(let A of[-(M-y)/2+.3,(M-y)/2-.3]){let C=w+h*.185;B(e,t.pdWhite,_t(v,.04,.42,.07,A,C,zt+.86)),B(e,t.pdWhite,_t(v,.04,.07,.26,A+Math.sign(A)*-.1,C,zt+1.04))}B(e,t.black,_t(v,.35,.05,M-y-.02,0,w,zt+.025))}if(g-_>3.6)for(let y=_+1.55;y<g-1.55-.05;y+=2.2){let M=Math.min(g-1.55,y+2.2),v=kt(r.A,r.B,(y+M)/2),w=p(v);d(y+.02,M-.02,w,.06,1.24,.07)}}else{let x=kt(r.A,r.B,_),y=kt(r.A,r.B,g);for(let[v,w]of[[x,0],[y,0]])B(e,t.alu,_t(v,.14,1.38,.14,w,p(v),zt+.69));let M=Math.max(1,Math.round((g-_)/2));for(let v=0;v<M;v++){let w=_+(g-_)*v/M,S=_+(g-_)*(v+1)/M,A=kt(r.A,r.B,(w+S)/2),C=p(A);for(let R of[.25,.7,1.15])B(e,t.alu,_t(A,.04,.04,S-w,0,C,zt+R));B(e,t.pdGrey,_t(A,.1,.06,S-w,0,C,zt+1.36)),v>0&&B(e,t.alu,_t(A,.06,1.34,.06,-(S-w)/2,C,zt+.67))}}}}}function Id(r,t,e){let[n,i]=Po,s=2.35,a=kt(r.A,r.B,(n+i)/2),o=i-n,l=zt-Pe,c=Math.round(l/.165),u=o-1.6,d=u/c;for(let y=0;y<c;y++){let M=o/2-.8-(y+.5)*d,v=zt-(y+1)*(l/c);B(e,t.stairStep,_t(a,s+.8,l/c,d,M,(-s+.8)/2,v+l/c/2)),B(e,t.nosing,_t(a,s+.8,.012,.05,M+d/2-.03,(-s+.8)/2,v+l/c+.006))}{let y=o/2-.8,M=y-u,v=tt(a,y,1.6,zt),w=tt(a,M,1.6,Pe),S=new ae(1.25,.4,Math.hypot(u,l));S.rotateX(Math.atan2(l,u));let A=me(S,a,(y+M)/2,1.6,(zt+Pe)/2);B(e,t.escal,A);for(let C of[.95,2.25]){let R=new ae(.03,.9,Math.hypot(u,l));R.rotateX(Math.atan2(l,u)),B(e,t.glassRail,me(R,a,(y+M)/2,C,(zt+Pe)/2+.6))}}for(let y of[-1,1])B(e,t.platFace,_t(a,.2,zt-Pe+1.2,o,0,y*(s+.1),(zt+Pe)/2-.6)),B(e,t.glassRail,_t(a,.03,1,o,0,y*(s+.05),zt+.55)),B(e,t.alu,_t(a,.06,.06,o,0,y*(s+.05),zt+1.08));B(e,t.glassRail,_t(a,s*2,1,.03,-o/2,0,zt+.55)),B(e,t.alu,_t(a,s*2,.06,.06,-o/2,0,zt+1.08));let h=kt(r.A,r.B,n-6);B(e,t.tile,_t(h,14,.1,26,0,0,Pe-.05)),B(e,t.ceiling,_t(h,14,.1,26,0,0,oe-1.3));for(let y of[-1,1])B(e,t.ceiling,_t(h,.2,oe-1.3-Pe,26,0,y*7,(oe-1.3+Pe)/2));B(e,t.ceiling,_t(h,14,oe-1.3-Pe,.2,-13,0,(oe-1.3+Pe)/2));for(let y=-10;y<=10;y+=4)for(let M of[-4,0,4]){let v=new fe(.3,.3,.04,16);B(e,t.lamp,me(v,h,y,M,oe-1.37))}let p=Me(a.x,a.z),f=p.v+(-s+.1)*Al(a),m=p.v+.7*Al(a),_=p.u+(o/2-.8)*El(a),g=p.u+(o/2-.8-u)*El(a);ll(Math.min(f,m),Math.max(f,m),_,g,zt,Pe);let x=Me(h.x,h.z);hn(x.v-6.5,x.u-12.5,x.v+6.5,g+.5,Pe)}var Al=r=>r.nx*qe.x+r.nz*qe.z,El=r=>r.dx*Rl().x+r.dz*Rl().z,Rl=()=>he;function Cl(r){let t=new ue,e=new Map,n=yd(),[i,s,a,o]=r.tracks,l=[{name:"local",A:i,B:s,u0:ml,u1:pn[1],berth:[pn[0],pn[1]],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:a,B:o,u0:Ye[0],u1:Ye[1],berth:[Ye[0],Ye[1]],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let c of l)Ed(c,n,e,t);return ts(t,e),t.traverse(c=>{c instanceof $t&&(c.castShadow=!0,c.receiveShadow=!0)}),t}var Uo=["flats","office","tile","panel","old","hotel","grid","band"],Pl={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Ld={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},At=512,ft=At/4;function Il(r,t){let e=document.createElement("canvas");e.width=e.height=At;let n=document.createElement("canvas");n.width=n.height=At;let i=e.getContext("2d"),s=n.getContext("2d"),a=se(t);s.fillStyle="#fff",s.fillRect(0,0,At,At);let o=(f,m,_,g)=>{let x=a(),y=i.createLinearGradient(0,m,0,m+g);y.addColorStop(0,`rgb(${120+x*30|0},${130+x*30|0},${140+x*28|0})`),y.addColorStop(1,`rgb(${92+x*26|0},${100+x*26|0},${108+x*24|0})`),i.fillStyle=y,i.fillRect(f,m,_,g),a()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+a()*.3})`,i.fillRect(f,m,_,g*(.15+a()*.5))),s.fillStyle="#000",s.fillRect(f,m,_,g)},l=(f,m,_,g,x)=>{i.fillStyle=x,i.fillRect(f,m,_,g),s.fillStyle="#fff",s.fillRect(f,m,_,g)},c=(f,m)=>{for(let _=0;_<f;_++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*m})`,i.fillRect(a()*At,a()*At,2,2)},u=a()<.5?"#b4b8bb":"#8a8e90";if(r==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,At,At),c(1200,.03);let f=t%2===0;for(let m=0;m<4;m++){let _=m*ft;i.fillStyle="#7d8288",i.fillRect(0,_+8,At,ft-44);for(let g=0;g<4;g++){let x=g*ft;o(x+12,_+14,ft-24,ft-62),l(x+ft/2-2,_+14,4,ft-62,u),l(x+12,_+12,ft-24,3,u),l(x,_+8,7,ft-40,"#d9d6ce")}if(f){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,_+ft-38,At,32);for(let g=0;g<8;g++)i.fillStyle="#c8ccd0",i.fillRect(g*ft/2,_+ft-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,_+ft-40,At,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,_+ft-38,At,32),i.fillStyle="rgba(0,0,0,.06)";for(let g=0;g<4;g++)i.fillRect(g*ft,_+ft-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,_+ft-38,At,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,_+ft-5,At,5);for(let g=0;g<4;g++)a()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(g*ft+ft-48,_+ft-60,34,22),i.fillStyle="#9a9892",i.fillRect(g*ft+ft-44,_+ft-56,14,14))}}else if(r==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,At,At),c(1e3,.03);for(let f=0;f<4;f++){let m=f*ft,_=m+ft*.3,g=ft*.5;for(let x=0;x<16;x++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(x*ft/4,m,1.5,_-m-4),i.fillRect(x*ft/4,_+g+4,1.5,m+ft-_-g-4);l(0,_-4,At,g+8,u);for(let x=0;x<8;x++)o(x*ft/2+3,_+2,ft/2-6,g-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,_-4,At,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,_+g+4,At,3)}}else if(r==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,At,At);for(let f=0;f<At;f+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f,At,1);for(let f=0;f<At;f+=4)for(let m=f/4%2*5;m<At;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,f,1,4);for(let f=0;f<3e3;f++){let m=a();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${a()*.06})`,i.fillRect(a()*At,(a()*At/4|0)*4,9,3)}for(let f=0;f<4;f++){let m=f*ft,_=m+ft*.26,g=ft*.5;for(let x=0;x<4;x++){let y=ft*.7,M=x*ft+(ft-y)/2;l(M-4,_-4,y+8,g+8,u),o(M,_,y/2-2,g*.78),o(M+y/2+2,_,y/2-2,g*.78),o(M,_+g*.82,y,g*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(M,_,y,5),i.fillStyle="#c8bca6",i.fillRect(M-8,_+g+4,y+16,6)}}}else if(r==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,At,At),c(1500,.035);for(let f=0;f<At;f+=ft/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(f,0,1.5,At);for(let f=0;f<At;f+=ft/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,f,At,1.5);for(let f=0;f<4;f++){let m=f*ft;for(let _=0;_<4;_++){let g=1+(a()<.6?1:0);for(let x=0;x<g;x++){let y=ft*(.14+a()*.06),M=_*ft+ft*(g===1?.43:.18+x*.46)+(a()-.5)*6,v=m+ft*.16,w=ft*.68;l(M-3,v-3,y+6,w+6,u),o(M,v,y,w),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(M,v,y,6)}}}}else if(r==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,At,At),c(2500,.05);for(let f=0;f<4;f++){let m=f*ft;for(let _=0;_<4;_++){if(a()<.08)continue;let g=ft*(.5+a()*.15),x=_*ft+(ft-g)/2,y=m+ft*.24,M=ft*.48;if(l(x-4,y-4,g+8,M+8,u),o(x,y,g/2-1.5,M),o(x+g/2+1.5,y,g/2-1.5,M),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(x,y,g,M*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(x-6,y+M+4,g+12,4),a()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(x+g+8,y+M*.55,30,20),i.fillStyle="#8a8985",i.fillRect(x+g+10,y+M*.55+4,12,12)),a()<.35){let v=i.createLinearGradient(0,y+M,0,y+M+44);v.addColorStop(0,"rgba(70,66,60,.16)"),v.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=v,i.fillRect(x+a()*g,y+M+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+ft-5,At,5)}}else if(r==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,At,At),c(900,.025);for(let f=0;f<4;f++){let m=f*ft;for(let _=0;_<4;_++){let g=ft*.42,x=_*ft+(ft-g)/2,y=m+ft*.3,M=ft*.42;l(x-3,y-3,g+6,M+6,"#c0c2c4"),o(x,y,g,M),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,y,g,5),i.fillRect(x,y,4,M)}}for(let f=0;f<=4;f+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f*ft-3,0,6,At)}else if(r==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,At,At),c(1200,.04);for(let f=0;f<4;f++)for(let m=0;m<4;m++){let _=m*ft,g=f*ft;o(_+16,g+14,ft-32,ft-40),l(_+ft/2-2,g+14,4,ft-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(_+16,g+14,ft-32,6),i.fillRect(_+16,g+14,5,ft-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(_+12,g+ft-26,ft-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,At,At),c(800,.025);for(let f=0;f<4;f++){let m=f*ft,_=m+ft*.22,g=ft*.6;for(let x=0;x<12;x++)o(x*At/12+2,_,At/12-4,g);for(let x=0;x<=12;x++)l(x*At/12-2,_,4,g,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,_,At,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+ft-14,At,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+ft-4,At,4)}}ee(i,At,At,{streaks:r==="old"?.25:r==="tile"?.12:.05,stains:r==="old"?.15:.03,cracks:0,seed:t+3});let d=i.getImageData(0,0,At,At),h=s.getImageData(0,0,At,At).data;for(let f=0;f<At*At;f++)d.data[f*4+3]=128+(h[f*4]>>1);i.putImageData(d,0,0);let p=new Te(e);return p.colorSpace=Xt,p.wrapS=p.wrapT=ve,p.anisotropy=8,p.name="win:"+r+t,p.premultiplyAlpha=!1,p}function Ll(r){let t=Ld[r];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}var Dl=21,Rn=(r,t)=>{let e=r*he.x+t*he.z;return[e*he.x+Dl*he.z-r,e*he.z-Dl*he.x-t]};function Nl(r){let t=0;for(let e=0;e<r.length-1;e++)t+=r[e][0]*r[e+1][1]-r[e+1][0]*r[e][1];return t/2}var st=(r,t,e=0)=>Math.abs(Math.sin(r*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Oo(r,t,e,n,i){let s=r.slice(0,-1),a=[],o=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<s.length;l++){let c=s[l],u=s[(l+1)%s.length],d=o(c),h=o(u);if(d>=0&&a.push(c),d>=0!=h>=0){let p=d/(d-h);a.push([c[0]+(u[0]-c[0])*p,c[1]+(u[1]-c[1])*p])}}return a.length<3?null:(a.push(a[0]),a)}function Dd(r,t){let e=r.g,n=1e9,i=-1e9;for(let u of e){let d=u[0]*t.tx+u[1]*t.tz;n=Math.min(n,d),i=Math.max(i,d)}if(i-n<8.5)return[r];let s=(()=>{let u=7,d=r.key??String(r.id);for(let h=0;h<d.length;h++)u=u*31+d.charCodeAt(h)|0;return u})(),a=[n],o=n,l=0;for(;;){let u=4.5+3*st(s*.013,l++,140);if(o+u>i-4)break;o+=u,a.push(o)}a.push(i);let c=[];for(let u=0;u<a.length-1;u++){let d=e;if(d=Oo(d,t.tx*a[u],t.tz*a[u],t.tx,t.tz),!d||(d=Oo(d,t.tx*a[u+1],t.tz*a[u+1],-t.tx,-t.tz),!d))continue;let h=st(s*.017,u,141),p=3.05,f=r.h??10,m=Math.max(6.6,Math.min(f+3.2,f+(h<.3?-p:h<.75?0:h<.92?p:-2*p)));c.push({...r,key:(r.key??"o"+r.id)+"#"+u,g:d,h:m})}return c}var Nd=["\u30AB\u30E9\u30AA\u30B1","\u5C45\u9152\u5C4B","\u6B6F\u79D1","\u4E0D\u52D5\u7523","\u713C\u8089","\u5B66\u7FD2\u587E","\u6574\u9AA8\u9662","\u30E9\u30FC\u30E1\u30F3"];function Ud(){let r=document.createElement("canvas");r.width=512,r.height=512;let t=r.getContext("2d"),e=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let s=0;s<8;s++){let a=s*64;t.fillStyle=e[s],t.fillRect(a+3,2,58,508),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,506);let o=s===0||s===5||s===3?s===3?"#b8312a":"#c02a22":"#f8f6ee";t.fillStyle=o,t.textAlign="center",t.font=`700 46px ${Ot}`;let l=[...Nd[s]],c=Math.min(62,470/l.length);l.forEach((u,d)=>t.fillText(u,a+32,52+d*c))}let n=new Te(r);n.colorSpace=Xt;let i=new le({map:n,roughness:.6,side:Re,emissive:new Rt(16777215),emissiveMap:n,emissiveIntensity:.22});return i.userData.weather=.1,i}var Fd=["\u30AB\u30E9\u30AA\u30B1 2F","\u5C45\u9152\u5C4B 3F","\u6B6F\u79D1\u30AF\u30EA\u30CB\u30C3\u30AF","\u82F1\u4F1A\u8A71","\u6574\u4F53\u30FB\u30DE\u30C3\u30B5\u30FC\u30B8","\u713C\u8089","\u4E0D\u52D5\u7523","\u30D1\u30FC\u30AD\u30F3\u30B0"];function Ul(r=1,t=.22){let e=document.createElement("canvas");e.width=512,e.height=512;let n=e.getContext("2d"),i=["#c02a22","#f4f2ea","#1f4f8a","#e8c330","#2f6a3c","#d8641f","#f4f2ea","#2a62b8"];for(let o=0;o<8;o++){let l=o*64;n.fillStyle=i[o],n.fillRect(2,l+3,508,58),n.strokeStyle="rgba(0,0,0,.35)",n.lineWidth=3,n.strokeRect(3,l+4,506,56),n.fillStyle=o===1||o===6||o===3?"#c02a22":"#f8f6ee",n.font=`700 44px ${Ot}`,n.textAlign="center",n.fillText(Fd[o],256,l+48)}let s=new Te(e);s.colorSpace=Xt;let a=new le({map:s,color:new Rt(r,r,r),roughness:.55,side:Re,emissive:new Rt(16777215),emissiveMap:s,emissiveIntensity:t});return a.userData.weather=.08,a}var Od=["\u30D5\u30A3\u30C3\u30C8\u30CD\u30B9","\u30C0\u30F3\u30B9\u6559\u5BA4","\u30AB\u30E9\u30AA\u30B1","\u82F1\u4F1A\u8A71"];function Bd(){let r=document.createElement("canvas");r.width=1024,r.height=512;let t=r.getContext("2d");t.fillStyle="#e8e6e0",t.fillRect(0,0,1024,512);for(let i=0;i<4;i++){let s=Od[i],a=s.length,o=i*128,l=Math.min(118,1024/(a+1)),c=(1024-l*a)/2;for(let u=0;u<a;u++){let d=c+u*l;t.fillStyle="#fbfaf6",t.fillRect(d+4,o+8,l-8,112),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=2,t.strokeRect(d+4,o+8,l-8,112),t.fillStyle=i===3?"#1f4f8a":"#c8261e",t.font=`900 ${Math.round(l*.78)}px ${Ot}`,t.textAlign="center",t.textBaseline="middle",t.fillText(s[u],d+l/2,o+66)}}let e=new Te(r);e.colorSpace=Xt,e.wrapS=ve;let n=new le({map:e,roughness:.55,side:Re,emissive:new Rt(16777215),emissiveMap:e,emissiveIntensity:.12});return n.userData.weather=.1,n}function zd(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=se(303),s=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],a=c=>(2-c)*128;{let c=a(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,h=s[Math.floor(i()*s.length)];n.fillStyle=h,n.fillRect(d+2,c+2,124,22),n.fillStyle=h==="#f2f0ea"||h==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let f=0;f<5+i()*4;f++)n.fillRect(d+10+f*12+i()*3,c+7,8,3),n.fillRect(d+12+f*12,c+9+i()*4,3,8);let p=n.createLinearGradient(0,c+30,0,c+128);p.addColorStop(0,"#8c867a"),p.addColorStop(1,"#5a564e"),n.fillStyle=p,n.fillRect(d+6,c+34,116,90);for(let f=0;f<14;f++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(d+10+i()*100,c+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),i()<.5){n.fillStyle=h;for(let f=0;f<8;f++)n.fillStyle=f%2?h:"#f2f0ea",n.fillRect(d+6+f*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=a(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,h=n.createLinearGradient(0,c+10,0,c+128);h.addColorStop(0,"#5a5e60"),h.addColorStop(.5,"#8a8274"),h.addColorStop(1,"#4a4844"),n.fillStyle=h,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(d+8+i()*20,c+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=a(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,h=i();if(h<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let p=c+20;p<c+128;p+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,p,116,1.5)}else if(h<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let p=0;p<6;p++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(d+35+p%3*8,c+48+Math.floor(p/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let o=new Te(e);o.colorSpace=Xt,o.wrapS=ve,o.anisotropy=8;let l=new le({map:o,roughness:.3,metalness:.05,emissive:new Rt(.2,.18,.15),emissiveMap:o});return l.name="lobby",l.userData.weather=0,l}function kd(r,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),s=se(t),a=512,o=512,l=o/4,c=()=>{let d=s();return d<.2?`rgb(${160+s()*25|0},${166+s()*25|0},${172+s()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(r==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,a,o);for(let d=0;d<4;d++)for(let h=0;h<8;h++){let p=h*a/8,f=d*l,m=s();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(p+2,f+3,a/8-4,l-6),s()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(p+2,f+3,a/8-4,(l-6)*(.3+s()*.5)))}for(let d=0;d<4;d++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,d*l+l-9,a,7);for(let d=0;d<=8;d++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(d*a/8-1,0,2,o)}else if(r==="wood"){let d=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,a,o),d)for(let h=0;h<a;h+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(h,0,2,o),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(h+3,0,1,o);else for(let h=0;h<2500;h++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.06})`,i.fillRect(s()*a,s()*o,3,3);for(let h=0;h<4;h++){let p=h*l;for(let f=0;f<4;f++){let m=f*a/4,_=s();if(_<.35){let g=a/4*.6,x=m+(a/4-g)/2,y=p+l*.3,M=l*.35;i.fillStyle="#b4b6b4",i.fillRect(x-3,y-3,g+6,M+6),i.fillStyle=s()<.5?"#c8ccc8":"#8e969c",i.fillRect(x,y,g,M),i.fillStyle="#a2a4a2",i.fillRect(x+g/2-1.5,y,3,M);for(let w=x+6;w<x+g;w+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(w,y,1.5,M);let v=i.createLinearGradient(0,y+M,0,y+M+50);v.addColorStop(0,"rgba(60,56,50,.22)"),v.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=v,i.fillRect(x+s()*g,y+M+4,3,50)}else if(_<.6){let g=a/4*.7,x=m+(a/4-g)/2,y=p+l*.12,M=l*.72;i.fillStyle="#a8aaa8",i.fillRect(x-3,y-3,g+6,M+6),i.fillStyle="#6e767c",i.fillRect(x,y,g,M),s()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(x,y,g*.5,M)),i.fillStyle="#9a9c9a",i.fillRect(x+g/2-1.5,y,3,M)}else _<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+a/8-8,p+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,p+l-4,a,4)}ee(i,a,o,{streaks:.35,stains:.22,cracks:d?0:.15,seed:t+3})}else{let d=r==="tile"?"#d8cfbe":r==="old"?"#d2ccbf":r==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=d,i.fillRect(0,0,a,o),r==="tile"||r==="old")for(let h=0;h<o;h+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,h,a,1);for(let h=0;h<1500;h++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.025})`,i.fillRect(s()*a,s()*o,2,2);for(let h=0;h<4;h++){let p=h*l;if(r==="flats"){i.fillStyle="#8c9196",i.fillRect(0,p+6,a,l-40);for(let f=0;f<4;f++){let m=f*a/4;i.fillStyle=c(),i.fillRect(m+14,p+12,a/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+a/8-2,p+12,4,l-56),s()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,p+12,(a/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,p+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,p+l-36,a,32);for(let f=0;f<8;f++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(f*a/8,p+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,p+l-38,a,4)}else i.fillStyle="#f0eee8",i.fillRect(0,p+l-36,a,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,p+l-36,a,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,p+l-4,a,4);for(let f=0;f<4;f++)s()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(f*a/4+a/4-46,p+l-58,34,22))}else if(r==="office"){let f=p+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,f-3,a,m+6);for(let _=0;_<16;_++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(_*a/16,p,1.5,f-p-3),i.fillRect(_*a/16,f+m+3,1.5,p+l-f-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p+(f-p)*.5,a,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,f-3,a,8);for(let _=0;_<8;_++)i.fillStyle=c(),i.fillRect(_*a/8+3,f+5,a/8-6,m-5),s()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(_*a/8+3,f,a/8-6,m*(.15+s()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,f,a,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,p+l-5,a,5)}else{for(let f=0;f<4;f++){if(r==="old"&&s()<.1)continue;let m=a/4*.58,_=f*a/4+(a/4-m)/2,g=p+l*.24,x=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(_-4,g-4,m+8,x+8),i.fillStyle=c(),i.fillRect(_,g,m,x),i.fillStyle="#b9bcba",i.fillRect(_+m/2-2,g,4,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(_,g,m,x*.16),i.fillRect(_,g,m*.06,x),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(_-5,g+x+4,m+10,4),s()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(_,g,m,x*(.2+s()*.5))),s()<.35)i.fillStyle="#c4c3bd",i.fillRect(_+m+8,g+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(_+m+10,g+x*.55+4,12,12);else if(s()<.25){i.fillStyle="#c9ccce",i.fillRect(_+m+8,g+x*.2,26,x*.7);for(let y=0;y<x*.7;y+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(_+m+8,g+x*.2+y,26,2)}if(r==="old"&&s()<.3){let y=i.createLinearGradient(0,g+x,0,g+x+40);y.addColorStop(0,"rgba(70,68,64,.12)"),y.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=y,i.fillRect(_+s()*m,g+x+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,p+l-5,a,5)}}ee(i,a,o,{streaks:r==="old"?.25:.08,stains:r==="old"?.15:.04,cracks:0,seed:t+3})}let u=new Te(n);return u.colorSpace=Xt,u.wrapS=u.wrapT=ve,u.anisotropy=8,u}var Gd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Fl=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Fo={"13122-bldg-2492":{kind:"office",tone:10263704,bands:!0,h:21},"13122-bldg-2122":{kind:"tile",tone:6576716,signWall:!0,sunlit:!0},"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Ol(r,t,e,n){let i={};for(let v of["glass","wood",...Uo])for(let w=0;w<3;w++)i[v+w]=[];let s=[],a=[],o=[],l=[],c=[],u=[],d=[],h=[],p=r.filter(v=>v.part),f=new Set,m=(v,w)=>{let S=!1;for(let A=0,C=w.length-1;A<w.length;C=A++){let R=w[A],L=w[C];R[1]>v[1]!=L[1]>v[1]&&v[0]<(L[0]-R[0])*(v[1]-R[1])/(L[1]-R[1])+R[0]&&(S=!S)}return S};for(let v of p){let w=0,S=0;for(let A of v.g)w+=A[0],S+=A[1];w/=v.g.length,S/=v.g.length;for(let A of r)!A.part&&Math.abs(A.g[0][0]-w)<300&&Math.abs(A.g[0][1]-S)<300&&m([w,S],A.g)&&f.add(A.id)}if(n.riverside){let v=[];for(let w of r){if(w.part||w.key==="13105-bldg-35587"){v.push(w);continue}let S=0,A=0;for(let R of w.g)S+=R[0],A+=R[1];S/=w.g.length,A/=w.g.length;let C=n.riverside(S,A);C&&(w.h??0)<20?v.push(...Dd(w,C)):v.push(w)}r=v}let _=new Rt,g=0;for(let v of r){if(!v.part&&f.has(v.id))continue;let w=v.g;if(w.length<4)continue;let S=0,A=0;for(let Y of w)S+=Y[0],A+=Y[1];S/=w.length,A/=w.length;let C=Math.hypot(S,A);if(C>n.radius||!n.keep(S,A)||e(S,A))continue;let R=Math.abs(Nl(w));if(R<8)continue;let L=w.map(Y=>t.height(Y[0],Y[1])).sort((Y,X)=>Y-X),D=L[Math.floor(L.length/4)],G=v.key?(()=>{let Y=7;for(let X=0;X<v.key.length;X++)Y=Y*31+v.key.charCodeAt(X)|0;return Y})():0,P=v.key?G*.0137:S,b=v.key?G*.0071:A,T=st(P,b),E=v.h??(v.lv?v.lv*3.35+1.2:0);v.key&&Fo[v.key]?.h&&(E=Fo[v.key].h),E||(E=(R<60?2+Math.floor(T*3):R<250?3+Math.floor(T*5):R<900?5+Math.floor(T*6):6+Math.floor(T*7))*3.3+1);let U=v.mh??(v.ml?v.ml*3.35:0);if(E-U<1)continue;let I=E<20&&R<420?n.riverside?.(S,A)??null:null,F=!!I&&!v.key?.startsWith("13105-bldg-35587"),O=st(P,b,142)<.42?"old":st(P,b,143)<.4?"tile":st(P,b,144)<.6||E>10.5?"flats":"wood";F&&O==="wood"&&(E=Math.min(10,Math.max(6,E)));let V=v.key==="13101-bldg-7903",Ct=Y=>{let X=0;for(let[z,k]of Y)if(X+=k,T<X)return z;return Y[Y.length-1][0]},St=v.key?Fo[v.key]:void 0,pt=St?.kind??(V?"office":F?O:E>55||E>35&&R>1500?"glass":E>24?Ct([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):R<200?Ct([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):Ct([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),j=w.slice(0,-1);Nl(w)<0&&(j=[...j].reverse());let ne=Math.floor(st(P,b,8)*3),jt=pt==="glass"?[1.6,3.9]:pt==="wood"?[2.6,3.1]:Pl[pt],Vt=jt[1]*(pt==="glass"?1:.96+.08*st(P,b,6)),Ae=jt[0]*(pt==="glass"?1:.92+.16*st(P,b,5)),xe=Math.floor(st(P,b,4)*4)/4,Fe=Gd[pt],at=Fe[Math.floor(st(P,b,2)*Fe.length)],mt={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};pt==="glass"&&v.key&&mt[v.key]!==void 0&&(at=mt[v.key]),St?.tone!==void 0&&(at=St.tone),F&&(at=Fl[Math.floor(st(P,b,145)*Fl.length)]),V&&(at=15131870),_.setHex(at).lerp(new Rt(11052188),.1*st(P,b,3)),pt!=="glass"&&!F&&St?.tone===void 0&&!V&&_.multiplyScalar(.86+.08*st(P,b,171)),pt==="wood"&&_.lerp(new Rt(9078139),.12+.2*st(P,b,3));let gt=new Rt(pt==="glass"?5593178:7828332).multiplyScalar(.8+.3*st(S,A,4)),ot=D+E,Tt=D+U-(U>0?0:.5),Ut=(Y,X,z)=>{let k=.01+.03*(Math.abs(Math.sin(S*12.7+A*4.3)*9631.7)%1),H=1-k/(Math.sqrt(R)/2),W=Y.map(ut=>[S+(ut[0]-S)*H,A+(ut[1]-A)*H]),q=new un;q.moveTo(W[0][0],-W[0][1]);for(let ut of W.slice(1))q.lineTo(ut[0],-ut[1]);let $=new Mn(q,{depth:z-X,bevelEnabled:!1});$.rotateX(-Math.PI/2),$.translate(0,X,0);let K=$.attributes.position,Z=$.attributes.normal,et=$.attributes.uv;for(let ut=0;ut<K.count;ut++){let wt=Z.getX(ut),It=Z.getZ(ut);if(Math.abs(Z.getY(ut))>.5){et.setXY(ut,0,0);continue}let ge=Math.abs(wt)>Math.abs(It)?K.getZ(ut)*Math.sign(wt):-K.getX(ut)*Math.sign(It);et.setXY(ut,ge/(Ae*4)+xe,(K.getY(ut)-D-.8)/(Vt*4))}let it=$.index?$.toNonIndexed():$,lt=it.attributes.position,J=it.attributes.normal,ct=it.attributes.uv,rt=[],bt=[],vt=[],Q=[];for(let ut=0;ut<lt.count;ut+=3){let wt=J.getY(ut);if(Math.abs(wt)>.5){if(wt>0)for(let It=0;It<3;It++)Q.push(lt.getX(ut+It),lt.getY(ut+It),lt.getZ(ut+It));continue}for(let It=0;It<3;It++)rt.push(lt.getX(ut+It),lt.getY(ut+It),lt.getZ(ut+It)),bt.push(J.getX(ut+It),J.getY(ut+It),J.getZ(ut+It)),vt.push(ct.getX(ut+It),ct.getY(ut+It))}let Et=new Wt;Et.setAttribute("position",new Mt(rt,3)),Et.setAttribute("normal",new Mt(bt,3)),Et.setAttribute("uv",new Mt(vt,2)),Et.setAttribute("color",new Mt(new Float32Array(rt.length).map((ut,wt)=>[_.r,_.g,_.b][wt%3]),3)),i[pt+ne].push(Et);let Lt=new Wt;Lt.setAttribute("position",new Mt(Q,3)),Lt.computeVertexNormals(),Lt.setAttribute("color",new Mt(new Float32Array(Q.length).map((ut,wt)=>[gt.r,gt.g,gt.b][wt%3]),3)),Lt.setAttribute("uv",new Mt(new Float32Array(Q.length/3*2),2)),d.push(Lt)},Nt=F&&pt!=="wood"&&E>9&&R>25&&st(P,b,146)<.5,qt=pt!=="glass"&&!F&&E>17&&R>150&&!v.part&&st(P,b,7)<.45;if(qt){let Y=Vt*(1+Math.floor(st(P,b,9)*2)),X=Math.sqrt(R/Math.PI),z=Math.max(.55,1-1.8/X);Ut(j,Tt,ot-Y),Ut(j.map(k=>[S+(k[0]-S)*z,A+(k[1]-A)*z]),ot-Y,ot)}else if(Nt){let Y=1e9;for(let k of j)Y=Math.min(Y,(k[0]-S)*I.nx+(k[1]-A)*I.nz);let X=1.4+st(P,b,147)*1.4,z=Oo([...j,j[0]],S+I.nx*(Y+X),A+I.nz*(Y+X),I.nx,I.nz);Ut(j,Tt,ot-Vt),z&&Ut(z.slice(0,-1),ot-Vt,ot)}else Ut(j,Tt,ot);if(pt==="wood"){let Y=0,X=0;for(let ut=0;ut<j.length;ut++){let wt=j[ut],It=j[(ut+1)%j.length],ge=Math.hypot(It[0]-wt[0],It[1]-wt[1]);ge>X&&(X=ge,Y=ut)}let z=j[Y],k=j[(Y+1)%j.length],H=(k[0]-z[0])/X,W=(k[1]-z[1])/X,q=-W,$=H,K=1e9,Z=-1e9,et=1e9,it=-1e9;for(let ut of j){let wt=(ut[0]-S)*H+(ut[1]-A)*W,It=(ut[0]-S)*q+(ut[1]-A)*$;K=Math.min(K,wt),Z=Math.max(Z,wt),et=Math.min(et,It),it=Math.max(it,It)}let lt=.35;K-=lt,Z+=lt,et-=lt,it+=lt;let J=(ut,wt)=>[S+H*ut[0]+q*ut[1],wt,A+W*ut[0]+$*ut[1]],ct=st(P,b,60)<.3,rt=Math.min(2.2,(it-et)*(ct?.18:.3)),bt=[],vt=(ut,wt,It)=>{bt.push(...ut,...wt,...It,...ut,...It,...wt)},Q=ot-.1;if(ct){let ut=J([K,et],Q),wt=J([Z,et],Q),It=J([Z,it],Q+rt),ge=J([K,it],Q+rt);vt(ut,wt,It),vt(ut,It,ge),vt(J([K,et],Q),J([K,it],Q),ge),vt(J([Z,et],Q),It,J([Z,it],Q)),vt(J([K,it],Q),J([Z,it],Q),It),vt(J([K,it],Q),It,ge)}else{let ut=(et+it)/2,wt=J([K,ut],Q+rt),It=J([Z,ut],Q+rt);vt(J([K,et],Q),J([Z,et],Q),It),vt(J([K,et],Q),It,wt),vt(J([Z,it],Q),J([K,it],Q),wt),vt(J([Z,it],Q),wt,It),vt(J([K,et],Q),wt,J([K,it],Q)),vt(J([Z,et],Q),J([Z,it],Q),It)}let Et=new Wt;Et.setAttribute("position",new Mt(bt,3)),Et.computeVertexNormals(),Et.setAttribute("uv",new Mt(new Float32Array(bt.length/3*2),2));let Lt=new Rt([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(st(P,b,61)*8)]).multiplyScalar(.85+.3*st(P,b,62));Et.setAttribute("color",new Mt(new Float32Array(bt.length).map((ut,wt)=>[Lt.r,Lt.g,Lt.b][wt%3]),3)),u.push(Et)}if(C<380&&pt!=="glass"&&!v.part&&E<40&&R>40){let Y=-1,X=0;for(let z=0;z<j.length;z++){let k=j[z],H=j[(z+1)%j.length],W=H[0]-k[0],q=H[1]-k[1],$=Math.hypot(W,q);if($<5)continue;let K=q/$,Z=-W/$,et=Rn(k[0],k[1]),it=et[0],lt=et[1],J=(K*it+Z*lt)/Math.hypot(it,lt);J>Y&&(Y=J,X=z)}if(Y>0){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]),W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=(et,it,lt,J,ct,rt,bt)=>{let vt=new ae(et,it,lt);vt.rotateY(Math.atan2(W,q)-Math.PI/2),vt.translate(J,ct,rt),vt.deleteAttribute("uv"),vt.setAttribute("uv",new Mt(new Float32Array(vt.attributes.position.count*2),2));let Q=new Rt(bt);vt.setAttribute("color",new Mt(new Float32Array(vt.attributes.position.count*3).map((Et,Lt)=>[Q.r,Q.g,Q.b][Lt%3]),3)),h.push(vt)};for(let et of[.15+st(P,b,15)*.2,.6+st(P,b,16)*.3]){let it=z[0]+W*H*et+$*.18,lt=z[1]+q*H*et+K*.18;Z(.12,E,.12,it,D+E/2,lt,st(P,b,17)<.5?9211014:7237740)}if(st(P,b,18)<.4&&E<26){let et=z[0]+W*(H-1.3)+$*1,it=z[1]+q*(H-1.3)+K*1,lt=st(P,b,19)<.5?7305844:9078912,J=Math.max(1,Math.floor(E/3.1));for(let ct=1;ct<=J;ct++){let rt=D+ct*3.1;Z(2.4,.12,1.6,et,rt,it,lt),Z(2.4,1,.06,et+$*.8,rt+.55,it+K*.8,lt)}for(let[ct,rt]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])Z(.1,E,.1,et+W*ct+$*rt,D+E/2,it+q*ct+K*rt,lt)}}}if(C<500&&!v.part&&U===0&&pt!=="wood"&&!F&&v.key!=="13105-bldg-35587"&&R>(pt==="old"?40:80)&&E>6)for(let Y=0;Y<j.length;Y++){let X=j[Y],z=j[(Y+1)%j.length],k=Math.hypot(z[0]-X[0],z[1]-X[1]);if(k<2.5)continue;let H=(z[0]-X[0])/k,W=(z[1]-X[1])/k,q=W,$=-H,K=pt==="glass"?5.5:3.6,Z=(X[0]+z[0])/2+q*.08,et=(X[1]+z[1])/2+$*.08,it=new Kt(k,K+.6);it.rotateY(Math.atan2(q,$)),it.translate(Z,D-.6+(K+.6)/2,et);let lt=pt==="glass"||pt==="office"||pt==="band"||pt==="grid"?st(P,b,80)<.75?1:0:st(P+Y,b,81)<.7?0:st(P+Y,b,82)<.5?2:1,J=it.attributes.uv;for(let ct=0;ct<J.count;ct++)J.setXY(ct,J.getX(ct)*k/12+st(P+Y,b,83),(lt+J.getY(ct))/3);c.push(it.toNonIndexed())}if(C<480&&E<45&&E>7&&pt!=="glass"&&!v.part&&st(P,b,12)<(C<260?.85:pt==="old"||pt==="tile"?.7:.45)){let Y=-1,X=0;for(let z=0;z<j.length;z++){let k=j[z],H=j[(z+1)%j.length],W=H[0]-k[0],q=H[1]-k[1],$=Math.hypot(W,q);if($<4)continue;let K=q/$,Z=-W/$,et=Rn(k[0],k[1]),it=et[0],lt=et[1],J=(K*it+Z*lt)/Math.hypot(it,lt);J>Y&&(Y=J,X=z)}if(Y>.2){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]),W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=Math.min(E-5,3+st(P,b,13)*5),et=D+3.2+Z/2,it=z[0]+W*.7+$*.55,lt=z[1]+q*.7+K*.55,J=new Kt(.9,Z);J.rotateY(Math.atan2(W,q)),J.translate(it,et,lt);let ct=Math.floor(st(P,b,14)*8),rt=J.attributes.uv;for(let bt=0;bt<rt.count;bt++)rt.setXY(bt,(ct+rt.getX(bt))/8,rt.getY(bt));s.push(J.toNonIndexed())}}if(C<420&&E>8&&E<60&&pt!=="glass"&&pt!=="wood"&&!v.part&&(C<260?st(P,b,90)<.8:st(P,b,90)<.35)){let Y=-1,X=0;for(let z=0;z<j.length;z++){let k=j[z],H=j[(z+1)%j.length],W=H[0]-k[0],q=H[1]-k[1],$=Math.hypot(W,q);if($<5)continue;let K=q/$,Z=-W/$,et=Rn(k[0],k[1]),it=et[0],lt=et[1],J=(K*it+Z*lt)/Math.hypot(it,lt);J>Y&&(Y=J,X=z)}if(Y>.3){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]),W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=C<260?Math.min(4,Math.max(1,Math.floor((E-4)/3.2))):1;for(let et=0;et<Z;et++){let it=Math.min(H*.8,3.5+st(P+et,b,91)*5),lt=et?.9:1.2,J=H*(.15+.7*st(P,b+et,92)),ct=Math.max(it/2+.2,Math.min(H-it/2-.2,J)),rt=new Kt(it,lt);rt.rotateY(Math.atan2($,K)),rt.translate(z[0]+W*ct+$*.26,ot-1.4-et*3.2,z[1]+q*ct+K*.26);let bt=Math.floor(st(P+et*7,b,93)*8),vt=rt.attributes.uv;for(let Q=0;Q<vt.count;Q++)vt.setXY(Q,vt.getX(Q),1-(bt+1)/8+vt.getY(Q)/8);a.push(rt.toNonIndexed())}}}if((C<230||St?.signWall||St?.bands)&&E>8&&pt!=="glass"&&!v.part)for(let Y=0;Y<j.length;Y++){let X=j[Y],z=j[(Y+1)%j.length],k=Math.hypot(z[0]-X[0],z[1]-X[1]);if(k<5)continue;let H=(z[0]-X[0])/k,W=(z[1]-X[1])/k,q=W,$=-H,K=Rn(X[0],X[1]);if((q*K[0]+$*K[1])/Math.hypot(K[0],K[1])<(St?.bands?.15:.5))continue;let Z=!!St?.signWall;if(St?.bands){let lt=Math.min(5,Math.floor((E-4)/3.4));for(let J=0;J<lt;J++){let ct=Math.min(k-1.5,26),rt=k/2,bt=new Kt(ct,1.5);bt.rotateY(Math.atan2(q,$)),bt.translate(X[0]+H*rt+q*.3,D+5.2+J*3.4,X[1]+W*rt+$*.3);let vt=bt.attributes.uv;for(let Q=0;Q<vt.count;Q++)vt.setXY(Q,vt.getX(Q)*ct/12,1-(J%4+1)/4+vt.getY(Q)/4);l.push(bt.toNonIndexed())}continue}let et=Math.min(Z?7:4,Math.floor((E-3.5)/3.2)),it=Math.max(1,Math.floor(k/(Z?4.4:5.5)));for(let lt=0;lt<et;lt++)for(let J=0;J<it;J++){if(st(P+Y*13+J,b+lt*7,140)>(Z?lt>1?.75:.4:lt<2?.5:.3))continue;let rt=3.4+st(P+J,b+lt,141)*1.8,bt=1+st(P+lt,b+J,142)*.4,vt=(J+.5)*k/it,Q=new Kt(Math.min(rt,k/it-.3),bt);Q.rotateY(Math.atan2(q,$)),Q.translate(X[0]+H*vt+q*.28,D+4.4+lt*3.2,X[1]+W*vt+$*.28);let Et=Math.floor(st(P+J*3,b+lt*5,143)*8),Lt=Q.attributes.uv;for(let ut=0;ut<Lt.count;ut++)Lt.setXY(ut,Lt.getX(ut),1-(Et+1)/8+Lt.getY(ut)/8);(St?.sunlit?o:a).push(Q.toNonIndexed())}if(Z){let lt=Math.min(k-1,12),J=new Kt(lt,1.3);J.rotateY(Math.atan2(q,$)),J.translate(X[0]+H*(lt/2+.5)+q*.3,D+4.4+et*3.2,X[1]+W*(lt/2+.5)+$*.3);let ct=J.attributes.uv;for(let rt=0;rt<ct.count;rt++)ct.setXY(rt,ct.getX(rt),1-1/8+ct.getY(rt)/8);(St?.sunlit?o:a).push(J.toNonIndexed())}for(let lt=1.2;lt<k-1;lt+=7){if(st(P+lt,b+Y,144)>.6)continue;let J=Math.min(E-4.5,3.5+st(P,b+lt,145)*5),ct=new Kt(.85,J);ct.rotateY(Math.atan2(H,W)),ct.translate(X[0]+H*lt+q*.6,D+3.6+J/2,X[1]+W*lt+$*.6);let rt=Math.floor(st(P+lt*3,b,146)*8),bt=ct.attributes.uv;for(let vt=0;vt<bt.count;vt++)bt.setXY(vt,(rt+bt.getX(vt))/8,bt.getY(vt));s.push(ct.toNonIndexed())}}if(C<450&&R>40&&!v.part){let Y=Math.min(10,2+Math.floor(R/90));for(let X=0;X<Y;X++){let z=j[Math.floor(st(S,A,10+X)*j.length)],k=.25+.5*st(S,A,20+X),H=S+(z[0]-S)*k,W=A+(z[1]-A)*k,q=X===0&&R>200,$=q?3+st(S,A,30)*4:.8+st(S,A,31+X)*1.2,K=q?2.4+st(S,A,32)*1.5:.7+st(S,A,33+X)*.6,Z=new ae($,K,q?$*.8:$*.6);Z.rotateY(st(S,A,34)*3),Z.translate(H,ot+K/2,W);let et=new Rt(q?10525844:12763320).multiplyScalar(.85+.2*st(S,A,35+X));Z.deleteAttribute("uv"),Z.setAttribute("uv",new Mt(new Float32Array(Z.attributes.position.count*2),2)),Z.setAttribute("color",new Mt(new Float32Array(Z.attributes.position.count*3).map((it,lt)=>[et.r,et.g,et.b][lt%3]),3)),h.push(Z)}}let xt=(Y,X,z,k,H,W,q,$)=>{let K=new ae(Y,X,z);K.rotateY(q),K.translate(k,H,W),K.deleteAttribute("uv"),K.setAttribute("uv",new Mt(new Float32Array(K.attributes.position.count*2),2));let Z=$ instanceof Rt?$:new Rt($);K.setAttribute("color",new Mt(new Float32Array(K.attributes.position.count*3).map((et,it)=>[Z.r,Z.g,Z.b][it%3]),3)),h.push(K)},ie=(Y,X,z,k,H,W)=>{let q=new fe(Y,Y,X,10);q.translate(z,k,H),q.deleteAttribute("uv"),q.setAttribute("uv",new Mt(new Float32Array(q.attributes.position.count*2),2));let $=new Rt(W);q.setAttribute("color",new Mt(new Float32Array(q.attributes.position.count*3).map((K,Z)=>[$.r,$.g,$.b][Z%3]),3)),h.push(q.toNonIndexed())};if((C<450||pt==="glass"&&C<900)&&!v.part){let Y=qt?j.map(k=>{let H=Math.sqrt(R/Math.PI),W=Math.max(.55,1-1.8/H);return[S+(k[0]-S)*W,A+(k[1]-A)*W]}):j,X=pt==="glass"?new Rt(6975604):_.clone().multiplyScalar(.9),z=pt==="glass"?2.2:.9+.4*st(P,b,40);for(let k=0;k<Y.length;k++){let H=Y[k],W=Y[(k+1)%Y.length],q=Math.hypot(W[0]-H[0],W[1]-H[1]);q<.5||xt(q+.2,z,.22,(H[0]+W[0])/2,ot+z/2,(H[1]+W[1])/2,Math.atan2(W[0]-H[0],W[1]-H[1])+Math.PI/2,X)}if(pt!=="glass"&&R>40&&R<500&&st(P,b,41)<.4){let k=S+(st(P,b,42)-.5)*2,H=A+(st(P,b,43)-.5)*2;ie(.85,1.5,k,ot+1.2+.75,H,12105390);for(let[W,q]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])xt(.1,1.2,.1,k+W,ot+.6,H+q,0,7105640)}if(E>24&&st(P,b,44)<.35){let k=S+(st(P,b,45)-.5)*3,H=A+(st(P,b,46)-.5)*3,W=3+st(P,b,47)*6;ie(.05,W,k,ot+W/2,H,9079430)}if(pt!=="glass"&&C<600&&E<40&&st(P,b,48)<.2){let k=st(P,b,49)*3;xt(5.5,2.4,.15,S,ot+2.6,A,k,[15263456,12073518,2775690][Math.floor(st(P,b,50)*3)]);for(let H of[-2.2,0,2.2])xt(.12,1.4,.12,S+Math.cos(k)*H,ot+.7,A-Math.sin(k)*H,k,5921366)}}if(St?.fins!==void 0)for(let Y=0;Y<j.length;Y++){let X=j[Y],z=j[(Y+1)%j.length],k=Math.hypot(z[0]-X[0],z[1]-X[1]);if(k<3)continue;let H=(z[0]-X[0])/k,W=(z[1]-X[1])/k,q=W,$=-H,K=Math.atan2(H,W)-Math.PI/2;for(let Z=.75;Z<k-.3;Z+=1.5)xt(.12,E,.55,X[0]+H*Z+q*.28,D+E/2,X[1]+W*Z+$*.28,K,St.fins)}if(v.key==="13101-bldg-9348"){let Y=Math.min(9,Math.sqrt(R)*.5),X=9,z=5921886;for(let[k,H]of[[-1,-1],[1,-1],[-1,1],[1,1]])xt(.18,X,.18,S+k*Y/2,ot+X/2,A+H*Y/2,0,z);for(let k=ot+1.5;k<=ot+X;k+=1.5){for(let W of[-1,1])xt(Y,.1,.1,S,k,A+W*Y/2,0,z),xt(.1,.1,Y,S+W*Y/2,k,A,0,z);let H=Math.hypot(Y,1.5);for(let W of[-1,1]){let q=new ae(.07,H,.07);q.rotateZ(Math.atan2(Y,1.5)*(W>0?1:-1)),q.translate(S,k-.75,A+W*Y/2),q.deleteAttribute("uv"),q.setAttribute("uv",new Mt(new Float32Array(q.attributes.position.count*2),2));let $=new Rt(z);q.setAttribute("color",new Mt(new Float32Array(q.attributes.position.count*3).map((K,Z)=>[$.r,$.g,$.b][Z%3]),3)),h.push(q)}}}if(v.key==="13101-bldg-9349"){let Y=[],X=[S,ot+6.5,A];for(let Q=0;Q<j.length;Q++){let Et=j[Q],Lt=j[(Q+1)%j.length];Y.push(Et[0],ot,Et[1],Lt[0],ot,Lt[1],X[0],X[1],X[2])}let z=new Wt;z.setAttribute("position",new Mt(Y,3)),z.computeVertexNormals(),z.setAttribute("uv",new Mt(new Float32Array(Y.length/3*2),2));let k=new Rt(9212054);z.setAttribute("color",new Mt(new Float32Array(Y.length).map((Q,Et)=>[k.r,k.g,k.b][Et%3]),3)),u.push(z);let H=0,W=1;for(let Q=0;Q<j.length;Q++){let Et=j[Q],Lt=j[(Q+1)%j.length],ut=Math.hypot(Lt[0]-Et[0],Lt[1]-Et[1]);if(ut<3)continue;let wt=(Lt[1]-Et[1])/ut;wt<W&&(W=wt,H=Q)}let q=j[H],$=j[(H+1)%j.length],K=Math.hypot($[0]-q[0],$[1]-q[1]),Z=($[0]-q[0])/K,et=($[1]-q[1])/K,it=et,lt=-Z,J=Math.atan2(Z,et)-Math.PI/2,ct=7314636,rt=K*.22,bt=q[0]+Z*rt+it*1.1,vt=q[1]+et*rt+lt*1.1;for(let Q=D+3;Q<ot-.5;Q+=3)xt(3.2,.12,2,bt,Q,vt,J,8225416),xt(3.2,1.1,.05,bt+it*1,Q+.6,vt+lt*1,J,ct),xt(.05,1.1,2,bt+Z*1.6,Q+.6,vt+et*1.6,J,ct),xt(.05,1.1,2,bt-Z*1.6,Q+.6,vt-et*1.6,J,ct);for(let[Q,Et]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])xt(.12,ot-D,.12,bt+Z*Q+it*Et,D+(ot-D)/2,vt+et*Q+lt*Et,J,ct)}if(C<320&&!v.part&&U===0&&E<70&&(pt==="office"||pt==="tile"||pt==="old"||pt==="flats"||pt==="grid"||pt==="hotel")||V){let Y=_.clone().multiplyScalar(.62),X=Y.clone().multiplyScalar(1.15),z=Y.clone().multiplyScalar(.92);for(let k=0;k<j.length;k++){let H=j[k],W=j[(k+1)%j.length],q=Math.hypot(W[0]-H[0],W[1]-H[1]);if(q<4)continue;let $=(W[0]-H[0])/q,K=(W[1]-H[1])/q,Z=K,et=-$,it=Math.atan2($,K)-Math.PI/2,lt=Rn(H[0],H[1]),J=lt[0],ct=lt[1];if((Z*J+et*ct)/Math.hypot(J,ct)<-.25)continue;let rt=(Q,Et)=>Math.abs(Z)>Math.abs(et)?Et*Math.sign(Z):-Q*Math.sign(et),bt=rt(H[0],H[1]),vt=rt(W[0],W[1]);if(pt!=="flats"||st(P,b,70)<.5){let Q=Math.min(bt,vt),Et=Math.max(bt,vt),Lt=-xe*4*Ae;for(let ut=Math.ceil((Q+.4-Lt)/Ae);ut*Ae+Lt<Et-.4;ut++){let wt=(ut*Ae+Lt-bt)/(vt-bt)*q;wt<.4||wt>q-.4||xt(.32,E-.4,.2,H[0]+$*wt+Z*.1,D+(E-.4)/2,H[1]+K*wt+et*.1,it,X)}}if(!V)for(let Q=D+.8+Vt;Q<ot-1.5;Q+=Vt)xt(q,.22,.16,(H[0]+W[0])/2+Z*.08,Q-.11,(H[1]+W[1])/2+et*.08,it,z);xt(q+.3,.45,.4,(H[0]+W[0])/2+Z*.18,ot-.25,(H[1]+W[1])/2+et*.18,it,X)}}if(C<320&&!v.part&&!F&&(pt==="old"||pt==="tile"||pt==="office"||pt==="grid")&&E<45){let Y=0;for(let X=0;X<j.length&&Y<36;X++){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]);if(H<4)continue;let W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=Math.atan2(W,q)-Math.PI/2,et=Rn(z[0],z[1]),it=et[0],lt=et[1];if(($*it+K*lt)/Math.hypot(it,lt)<-.1)continue;let J=Math.floor((E-.8)/Vt);for(let ct=1;ct<J&&Y<36;ct++)for(let rt=Ae*.5;rt<H-.6&&Y<36;rt+=Ae){if(st(P+rt*1.3,b+ct*2.1+X,176)>.16)continue;let bt=z[0]+W*rt+$*.22,vt=z[1]+q*rt+K*.22,Q=D+.8+ct*Vt-Vt*.08;xt(.78,.56,.3,bt,Q,vt,Z,13289664),xt(.7,.04,.45,bt+$*.02,Q-.3,vt+K*.02,Z,5921366),Y++}}}if((pt==="flats"||pt==="wood")&&C<360&&!v.part){let Y=-1,X=0;for(let z=0;z<j.length;z++){let k=j[z],H=j[(z+1)%j.length],W=H[0]-k[0],q=H[1]-k[1],$=Math.hypot(W,q);if($<(pt==="wood"?3:5))continue;let K=q/$,Z=-W/$,et=Rn(k[0],k[1]),it=et[0],lt=et[1],J=(K*it+Z*lt)/Math.hypot(it,lt);J>Y&&(Y=J,X=z)}if(Y>0){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]),W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=Math.atan2(W,q)-Math.PI/2,et=(z[0]+k[0])/2,it=(z[1]+k[1])/2,lt=Math.floor((ot-D)/Vt);for(let J=1;J<lt;J++){let ct=D+.8+J*Vt;if(pt==="wood"){if(st(P,b+J,52)<.3)continue;let rt=Math.min(H-.6,3.6);xt(rt,.08,.8,et+$*.4,ct,it+K*.4,Z,9079428),xt(rt,.05,.05,et+$*.8,ct+.95,it+K*.8,Z,10132632);for(let bt of[-rt/2,0,rt/2])xt(.04,.95,.04,et+W*bt+$*.8,ct+.48,it+q*bt+K*.8,Z,10132632);xt(rt*.9,.035,.035,et+$*.55,ct+1.75,it+K*.55,Z,13158592),st(P,b+J,53)<.6&&xt(.75,.55,.28,et+W*(rt/2-.5)+$*.3,ct+.32,it+q*(rt/2-.5)+K*.3,Z,13947594);continue}xt(H-.4,.16,1,et+$*.5,ct,it+K*.5,Z,14210768),xt(H-.4,1,.1,et+$*1,ct+.55,it+K*1,Z,_.clone().lerp(new Rt(15789800),.5));for(let rt=-H/2+1;rt<H/2-1;rt+=Ae){st(P+rt,b+J,51)<.45&&xt(.8,.55,.3,et+W*rt+$*.35,ct+.36,it+q*rt+K*.35,Z,13684422);let bt=st(P+rt,b+J,172);if(bt<.3&&C<300){let vt=.5+bt*1.2,Q=.4+st(P+rt,b+J,173)*.5;xt(vt,Q,.04,et+W*(rt+.6)+$*.75,ct+1.6-Q/2,it+q*(rt+.6)+K*.75,Z,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(st(P+rt,b+J,174)*6)])}else bt<.45&&xt(.6,.7,.5,et+W*(rt-.5)+$*.45,ct+.43,it+q*(rt-.5)+K*.45,Z,[6974576,9075298,4872810][Math.floor(st(P+rt,b+J,175)*3)])}}}}if(F&&C<420&&pt!=="wood"){let Y=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let X=0;X<j.length;X++){let z=j[X],k=j[(X+1)%j.length],H=Math.hypot(k[0]-z[0],k[1]-z[1]);if(H<3)continue;let W=(k[0]-z[0])/H,q=(k[1]-z[1])/H,$=q,K=-W,Z=Math.atan2(W,q)-Math.PI/2,et=-($*I.nx+K*I.nz),it=Rn(z[0],z[1]),lt=it[0],J=it[1],ct=($*lt+K*J)/Math.hypot(lt,J);if(et<.5&&ct<.4)continue;let rt=(z[0]+k[0])/2,bt=(z[1]+k[1])/2,vt=Math.floor((E-.8)/Vt),Q=(Et,Lt)=>st(P+X*3.1,b+Et*1.7,Lt);for(let Et=1;Et<=vt-(Nt&&et>.5?1:0);Et++){let Lt=D+.8+Et*Vt-Vt+.05;if(Et===1)continue;let ut=Q(Et,150);if(et>.5&&ut<.62){let wt=Math.min(H-.5,2.4+Q(Et,151)*3),It=(Q(Et,152)-.5)*(H-wt)*.8,ge=rt+W*It,mn=bt+q*It,Ie=.75+Q(Et,153)*.35;xt(wt,.14,Ie,ge+$*Ie/2,Lt,mn+K*Ie/2,Z,10131086);let Xo=Q(Et,154)<.45,qi=Xo?_.clone().lerp(new Rt(14210252),.4):new Rt(6185054);if(Xo)xt(wt,1,.06,ge+$*Ie,Lt+.55,mn+K*Ie,Z,qi);else{xt(wt,.05,.06,ge+$*Ie,Lt+1.05,mn+K*Ie,Z,qi);for(let Ee=-wt/2;Ee<=wt/2+.01;Ee+=.12)xt(.025,1,.025,ge+W*Ee+$*Ie,Lt+.55,mn+q*Ee+K*Ie,Z,qi);for(let Ee of[-1,1])xt(.05,1,Ie,ge+W*Ee*wt/2+$*Ie/2,Lt+.55,mn+q*Ee*wt/2+K*Ie/2,Z,qi)}if(Q(Et,155)<.75){let Ee=wt/2-.5;xt(.78,.58,.3,ge+W*Ee+$*.3,Lt+.36,mn+q*Ee+K*.3,Z,13618372)}if(Q(Et,156)<.6){let Ee=wt*.85,Yi=Ie*.55;xt(Ee,.035,.035,ge+$*Yi,Lt+1.85,mn+K*Yi,Z,12105904);let qo=2+Math.floor(Q(Et,157)*4);for(let Gn=0;Gn<qo;Gn++){let Yo=-Ee/2+.3+(Ee-.6)*(Gn+.5)/qo,fc=.35+Q(Et+Gn,158)*.35,$o=.45+Q(Et+Gn,159)*.5;xt(fc,$o,.03,ge+W*Yo+$*Yi,Lt+1.83-$o/2,mn+q*Yo+K*Yi,Z,Y[Math.floor(Q(Et+Gn,160)*Y.length)])}}}else if(ut<.85){let wt=(Q(Et,161)-.5)*(H-1.2);xt(.78,.56,.3,rt+W*wt+$*.2,Lt+.45,bt+q*wt+K*.2,Z,13289664),xt(.7,.04,.4,rt+W*wt+$*.22,Lt+.15,bt+q*wt+K*.22,Z,6974054)}}if(et>.5||ct>.6){let Et=(st(P+X,b,162)-.5)*(H-.6);if(xt(.1,E-.4,.1,rt+W*Et+$*.1,D+(E-.4)/2,bt+q*Et+K*.1,Z,9079428),xt(.06,E*.6,.06,rt+W*(Et+.25)+$*.08,D+E*.3,bt+q*(Et+.25)+K*.08,Z,10127978),st(P+X,b,163)<.35&&H>3.5){let Lt=new Kt(.55,1.4+st(P+X,b,164)*1.2);Lt.rotateZ(Math.PI/2),Lt.rotateY(Math.atan2($,K)),Lt.translate(rt+W*(-Et*.5)+$*.08,D+3.4+st(P+X,b,165)*1.5,bt+q*(-Et*.5)+K*.08);let ut=Math.floor(st(P+X,b,166)*8),wt=Lt.attributes.uv;for(let It=0;It<wt.count;It++)wt.setXY(It,(ut+wt.getX(It))/8,wt.getY(It));s.push(Lt.toNonIndexed())}}}if(Nt){let X=1e9,z=0;for(let ct=0;ct<j.length;ct++){let rt=j[ct],bt=j[(ct+1)%j.length];if(Math.hypot(bt[0]-rt[0],bt[1]-rt[1])<2)continue;let Q=((rt[0]+bt[0])/2-S)*I.nx+((rt[1]+bt[1])/2-A)*I.nz;Q<X&&(X=Q,z=ct)}let k=j[z],H=j[(z+1)%j.length],W=Math.hypot(H[0]-k[0],H[1]-k[1]),q=(H[0]-k[0])/W,$=(H[1]-k[1])/W,K=$,Z=-q,et=Math.atan2(q,$)-Math.PI/2,it=(k[0]+H[0])/2,lt=(k[1]+H[1])/2,J=ot-Vt;xt(W,.05,.05,it+K*.1,J+1.1,lt+Z*.1,et,6974570);for(let ct=-W/2;ct<=W/2;ct+=1.2)xt(.04,1.1,.04,it+q*ct+K*.1,J+.55,lt+$*ct+Z*.1,et,6974570);st(P,b,167)<.5&&xt(.9,.6,.35,it+q*W*.25+K*.6,J+.3,lt+$*W*.25+Z*.6,et,13158078)}if(st(P,b,168)<.45&&R>30){let z=(st(P,b,169)-.5)*2,k=(st(P,b,170)-.5)*2;xt(2.2,2.5,2.2*1.2,S+z,ot+1.25,A+k,Math.atan2(I.tx,I.tz),_.clone().multiplyScalar(.92))}}g++}let x=new ue,y=(v,w)=>{for(let S=0;S<v.length;S+=500){let A=Ze(v.slice(S,S+500).map(R=>R.index?R.toNonIndexed():R),!1);if(!A)continue;let C=new $t(A,w);C.castShadow=!0,C.receiveShadow=!0,x.add(C)}};["glass","wood",...Uo].forEach((v,w)=>{for(let S=0;S<3;S++){if(!i[v+S].length)continue;let A=v==="glass"||v==="wood"?kd(v,11+w*7+S*101):Il(v,11+w*7+S*101),C=new le({vertexColors:!0,map:A,roughness:v==="glass"?.06:.85,metalness:v==="glass"?.75:0});C.name="facade_"+v,C.userData.weather=v==="wood"?.45:v==="old"?.15:v==="tile"?.1:.06,v!=="glass"&&v!=="wood"&&Object.assign(C.userData,Ll(v)),y(i[v+S],C)}});{let v=new le({vertexColors:!0,roughness:.75,metalness:.15,side:Re});v.userData.weather=.8,y(u,v)}y(s,Ud()),y(a,Ul()),y(o,Ul(.42,.06)),y(l,Bd()),y(c,zd());{let v=new le({vertexColors:!0,roughness:.9});v.userData.weather=.3,y(d,v)}{let v=new le({vertexColors:!0,roughness:.7,metalness:.1});v.userData.weather=.15,y(h,v)}return console.log("town:",g,"buildings"),x}var Bo={kept:0,dropped:0,trees:[]};function Bl(r,t,e=()=>!0){let n=se(91),i=[];for(let f of r.roads){let m={primary:14,secondary:12,tertiary:9}[f.k];if(!m||f.bridge)continue;let _=new fn(f.g);if(!(_.len<20))for(let g of[1,-1]){let x=_.offset(g*(m/2+1.3),2);for(let y=6+n()*8;y<x.len;y+=11+n()*6){let M=x.at(y);Math.hypot(M.x,M.z)>700||i.push({x:M.x,z:M.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let f of r.landuse??[]){if(!["park","grass","recreation_ground"].includes(f.k))continue;let m=1e9,_=1e9,g=-1e9,x=-1e9;for(let[M,v]of f.g)m=Math.min(m,M),g=Math.max(g,M),_=Math.min(_,v),x=Math.max(x,v);if(Math.hypot((m+g)/2,(_+x)/2)>800)continue;let y=(M,v)=>{let w=!1,S=f.g;for(let A=0,C=S.length-1;A<S.length;C=A++){let[R,L]=S[A],[D,G]=S[C];L>v!=G>v&&M<(D-R)*(v-L)/(G-L)+R&&(w=!w)}return w};for(let M=m;M<g;M+=9)for(let v=_;v<x;v+=9){let w=M+n()*6,S=v+n()*6;!y(w,S)||n()<.35||i.push({x:w,z:S,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let s=i.length;for(let f=i.length-1;f>=0;f--)e(i[f].x,i[f].z,1)||i.splice(f,1);Bo.kept=i.length,Bo.dropped=s-i.length,Bo.trees=i.map(f=>[f.x,f.z]);let a=[[],[],[],[]],o=[[],[],[],[]],l=[],c=new fe(.09,.16,1,6);c.translate(0,.5,0);let u=new Kt(1,1);u.userData.keepUV=!0;for(let f of i){let m=t.height(f.x,f.z);l.push(Oi(c,f.x,m,f.z,1.6,f.h*.55,1.6));let _=f.tone==="autumn"?o:a;if(f.h>=5){let x=f.w,y=f.h*.62,M=m+f.h-y*.55,v=f.x,w=f.z,S=f.tone==="autumn"?.6:1,A=Math.round(x*x*y*5.5*S),C=new N(.45,.75,.48).normalize();for(let R=0;R<A;R++){let L=n()*6.283,D=1-n()*1.75,G=Math.sqrt(Math.max(0,1-D*D)),P=.86+.14*Math.sin(L*3+f.x)*Math.cos(D*4+f.z),b=Math.pow(n(),.35),T=(.55+.45*b)*P,E=Math.cos(L)*G*T,U=D*T,I=Math.sin(L)*G*T,F=v+E*x,O=M+U*y*.55,nt=w+I*x,V=new N(E,U*1.3+.15,I).normalize(),Ct=V.dot(C),St=b<.55?0:Ct<-.1?1:Ct<.45?2:3,pt=.55+n()*.45;for(let j of[0,1.5708]){let ne=Oi(u,F,O,nt,pt,pt,pt,n()*6.283+j,(n()-.5)*1.4,(n()-.5)*1.4),jt=ne.attributes.normal;for(let Vt=0;Vt<jt.count;Vt++)jt.setXYZ(Vt,V.x,V.y,V.z);_[St].push(ne)}}for(let R=0;R<6;R++){let L=n()*6.283,D=x*(.4+n()*.35),G=y*(.2+n()*.3),P=Math.hypot(D,G),b=new fe(.05,.11,P,5);b.translate(0,P/2,0),l.push(Oi(b,f.x,m+f.h*.42,f.z,1,1,1,-L,-Math.atan2(D,G)))}continue}let g=3+Math.floor(n()*3);for(let x=0;x<g;x++){let y=n()*6.283,M=f.w*(.2+n()*.4),v=f.x+Math.cos(y)*M,w=f.z+Math.sin(y)*M,S=m+f.h*(.3+n()*.4),A=f.w*(.4+n()*.3),C=f.h*(.4+n()*.3);cl(_,n,v,S-C*.3,w,A,C,A*(.7+n()*.5))}}let d=new ue,h=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return a.forEach((f,m)=>Jr(d,wo(h[m]),f)),o.forEach((f,m)=>Jr(d,wo(p[m]),f)),Jr(d,new le({color:3879208,roughness:.9}),l),d.traverse(f=>{f instanceof $t&&(f.castShadow=!0,f.receiveShadow=!0)}),d}var es={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function zl(r,t,e,n){let i=new ue,s=ht(15658214,{map:"asphalt_02",rough:.92}),a=ht(12434098,{rough:.8}),o=ht(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],h=[];for(let p of r.roads){let f=es[p.k];if(!f||p.bridge)continue;let m=p.g.filter(M=>Math.hypot(M[0],M[1])<900);if(m.length<2)continue;let _=new fn(m);if(_.len<4)continue;let g=M=>{let v=_.at(M);return e.height(v.x,v.z)+.06},x=-1,y=M=>{if(x>=0&&M-x>2){if(l.push(Je(_,[[f/2,0],[-f/2,0]],g,{s0:x,s1:M,step:3,tile:6})),f>=9)for(let v of[f/2-.4,-(f/2-.4)])c.push(Je(_,[[v+.08,.01],[v-.08,.01]],g,{s0:x,s1:M,step:3}));if(f>=8)for(let v=x+2;v+5<M;v+=10)c.push(Je(_,[[.07,.012],[-.07,.012]],g,{s0:v,s1:v+5,step:2.5}));if(f>=6)for(let v of[1,-1]){let w=v*f/2,S=v>0?[[w+.22,-.05],[w+.22,.15],[w,.15],[w,-.05]]:[[w,-.05],[w,.15],[w-.22,.15],[w-.22,-.05]];d.push(Je(_,S,g,{s0:x,s1:M,step:3}))}for(let v=x+7;v<M;v+=23+v*7.3%11){let w=_.at(v),S=(v*3.1%1-.5)*f*.5,A=new fe(.32,.32,.02,14);A.translate(w.x+w.dz*S,g(v)+.012,w.z-w.dx*S),h.push(A.toNonIndexed())}if(f>=6){for(let[v,w]of[[x,1],[M,-1]])if(!(M-x<30))for(let S=-f/2+.6;S<f/2-.5;S+=.9)c.push(Je(_,[[S+.225,.013],[S-.225,.013]],g,{s0:v+w*3.5-1.5,s1:v+w*3.5+1.5,step:1.5}))}}x=-1};for(let M=0;M<=_.len;M+=2){let v=_.at(M);n(v.x,v.z)?y(M):x<0&&(x=M)}y(_.len)}return On(i,s,l,300),On(i,a,c,300),On(i,o,u,300),On(i,ht(10262672,{rough:.8}),d,300),On(i,ht(3815734,{rough:.6,metal:.4}),h,300),i.traverse(p=>{p instanceof $t&&(p.receiveShadow=!0,p.castShadow=!1)}),i}var kl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Vl={jr:3.22,maru:3.18},ko={jr:1.475,maru:1.398},Hl=r=>r==="maru"?kl.maru:kl.jr,ki=r=>r==="maru"?"maru":"jr";function Wl(r){let t=0;for(let e=1;e<r.length;e++)t+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);return t}function Vd(r){let t=[r[0]];for(let e=1;e<r.length;e++){let[n,i]=r[e-1],[s,a]=r[e],o=Math.max(1,Math.ceil(Math.hypot(s-n,a-i)/.16));for(let l=1;l<=o;l++)t.push([n+(s-n)*l/o,i+(a-i)*l/o])}return t}var Xl={rapid:"#1f3f8f",local:"#f5c81a"},zo="#e6d7a6",ql=r=>r==="maru"?18:20,Hd=(r,t)=>r==="nex"?[-8.75]:r==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Gl(r,t,e){let n=Math.min(1,Math.abs(t)/ko[ki(r)]);if(r==="maru"){let o=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-o-c-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}if(r==="nex"){let o=Zl,l=1.35,c=e<l?o-(l-e)*1.6:o*(1-Math.pow(Math.min(1,(e-l)/2.32),1.6));return Math.max(0,c)*Math.pow(Math.max(0,1-Math.pow(n,2.4)),.62)}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,s=Math.max(0,(e-3.2)/.47),a=.28*(1-Math.sqrt(Math.max(0,1-s*s)));return .32-i-a-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function li(r,t,e,n,i,s,a,o,l="#0e1113"){n<t&&([t,n]=[n,t]),r.fillStyle=l,r.beginPath(),r.roundRect(t-4*a,e-4*a,n-t+8*a,i-e+8*a,s+3*a),r.fill(),r.save(),r.beginPath(),r.roundRect(t,e,n-t,i-e,s),r.clip();let c=r.createLinearGradient(0,e,0,i);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),r.fillStyle=c,r.fillRect(t,e,n-t,i-e),r.fillStyle="rgba(150,170,175,.32)",r.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),r.fillStyle="rgba(255,250,235,.6)",r.fillRect(t,e+2*a,n-t,3.5*a);for(let d=t+7*a;d<n-4*a;d+=13*a)r.fillStyle="rgba(20,22,24,.7)",r.fillRect(d,e+7*a,1.4*a,9*a),r.beginPath(),r.arc(d+.7*a,e+19*a,2.6*a,0,7),r.strokeStyle="rgba(30,30,30,.7)",r.lineWidth=1.1*a,r.stroke();r.fillStyle=o,r.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let u=r.createLinearGradient(t,e,n,i);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),r.fillStyle=u,r.fillRect(t,e,n-t,i-e),r.restore()}function Wd(r,t){let e=Hl(r),n=Wl(e),i=ql(r),s=r==="maru",a=Jt(4096,1024,(o,l,c)=>{let u=l/2048,d=se(r.length*13+(t?5:0)),h=v=>{let w=0;for(let S=1;S<e.length;S++){let[A,C]=e[S-1],[R,L]=e[S],D=Math.hypot(R-A,L-C);if(v<=L){w+=D*Math.max(0,Math.min(1,(v-C)/(L-C)));break}w+=D}return c-w/n*c},p=v=>(v/i+.5)*l,f=Vl[ki(r)],m=Hd(r,t),_=s?.64:.67,g=s?"rgba(150,40,50,.8)":r==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(r==="nex"){let v=o.createLinearGradient(0,h(3.2),0,h(1));v.addColorStop(0,"#eef1f3"),v.addColorStop(.45,"#f3f4f2"),v.addColorStop(1,"#d9dbd9"),o.fillStyle=v,o.fillRect(0,0,l,c),o.fillStyle="#9ea2a4",o.fillRect(0,0,l,h(f));for(let w=0;w<300;w++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*h(f),20+d()*200,2+d()*6)}else if(s){let v=o.createLinearGradient(0,h(3.15),0,h(1));v.addColorStop(0,"#d72d24"),v.addColorStop(.55,"#c9261e"),v.addColorStop(1,"#b0201a"),o.fillStyle=v,o.fillRect(0,0,l,c),o.fillStyle="#5a5754",o.fillRect(0,0,l,h(f));for(let w=0;w<300;w++)o.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,o.fillRect(d()*l,d()*h(f),20+d()*200,2+d()*6)}else{let v=o.createLinearGradient(0,h(3.2),0,h(1));v.addColorStop(0,"#d9dcde"),v.addColorStop(.3,"#c6cacd"),v.addColorStop(.48,"#d6d9db"),v.addColorStop(.62,"#bfc3c6"),v.addColorStop(1,"#a9adb0"),o.fillStyle=v,o.fillRect(0,0,l,c);for(let w=0;w<5e3;w++)o.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,o.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let w=-i/2+1.6;w<i/2;w+=2.4)o.fillStyle="rgba(60,62,64,.10)",o.fillRect(p(w),h(3.15),1.2*u,h(1.05)-h(3.15));o.fillStyle="#8e9295",o.fillRect(0,0,l,h(f));for(let w=0;w<300;w++)o.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,o.fillRect(d()*l,d()*h(f),20+d()*200,2+d()*6)}o.fillStyle="rgba(30,30,30,.4)",o.fillRect(0,h(f),l,2.5*u);let x=s?2.88:2.86,y=s?1.96:1.92;if(r==="nex"){o.fillStyle="#08090b",o.fillRect(0,h(2.92),l,h(1.88)-h(2.92)),o.fillStyle="rgba(255,255,255,.07)",o.fillRect(0,h(2.92),l,3*u);let v=i/2-(t?2.2:1.2);for(let w=-i/2+1.9;w<v;w+=1.02)Math.abs(w-m[0])<1.05||li(o,p(w),h(2.78),p(w+.86),h(2.02),6*u,u,"rgba(120,40,45,.75)","#0c0e10");o.fillStyle="#b5141e",o.fillRect(0,h(3.03),l,h(2.96)-h(3.03)),o.fillStyle="#8a8f93",o.fillRect(0,h(1.2),l,h(1.14)-h(1.2));for(let w of m){let S=p(w-.46),A=p(w+.46),C=h(2.98),R=h(1.02);o.fillStyle="#eceeed",o.fillRect(S,C,A-S,R-C),o.strokeStyle="rgba(15,15,15,.85)",o.lineWidth=2.6*u,o.beginPath(),o.roundRect(S,C,A-S,R-C,6*u),o.stroke(),li(o,p(w-.2),h(2.8),p(w+.2),h(1.75),6*u,u,"rgba(120,40,45,.7)","#0c0e10");let L=p(w+.8),D=h(2.8),G=p(w+1.45)-L,P=h(2.62)-h(2.8);o.fillStyle="#050607",o.fillRect(L,D,G,P),o.fillStyle="#ff9a2a",o.font=`700 ${P*.78}px ${Ot}`,o.textAlign="center",o.textBaseline="middle",o.fillText("\u7279\u6025",L+G/2,D+P*.54),o.textBaseline="alphabetic"}if(t){let w=i/2-1.45,S=p(w-.28),A=p(w+.28);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(S,h(3),A-S,h(1.1)-h(3)),o.fillStyle="#b5141e",o.beginPath(),o.moveTo(p(i/2-7.5),h(3.03)),o.bezierCurveTo(p(i/2-4.5),h(3.03),p(i/2-2),h(3.2),p(i/2),h(3.4)),o.lineTo(p(i/2),h(2.96)),o.bezierCurveTo(p(i/2-2.5),h(2.96),p(i/2-5),h(2.96),p(i/2-7.5),h(2.96)),o.fill()}}else{let v=[-i/2+(s?1.75:.7),i/2-(t?s?2.35:2.6:s?1.75:.7)],w=[v[0],...m.flatMap(S=>[S-_-.32,S+_+.32]),v[1]];for(let S=0;S<w.length;S+=2){let A=w[S]+.2,C=w[S+1]-.2;if(C-A<.45)continue;let R=Math.max(1,Math.round((C-A)/1.75));for(let L=0;L<R;L++){let D=A+(C-A)*L/R+(L?.07:0),G=A+(C-A)*(L+1)/R-(L<R-1?.07:0);li(o,p(D),h(x),p(G),h(y),(s?9:5)*u,u,g)}}for(let S of m){let A=p(S-_),C=p(S+_),R=h(s?3:3.08),L=h(1);if(o.fillStyle=s?"#c4241d":"#bcc0c3",o.fillRect(A,R,C-A,L-R),!s){let D=o.createLinearGradient(A,0,C,0);D.addColorStop(0,"rgba(255,255,255,.08)"),D.addColorStop(.5,"rgba(0,0,0,.06)"),D.addColorStop(1,"rgba(255,255,255,.08)"),o.fillStyle=D,o.fillRect(A,R,C-A,L-R)}o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.strokeRect(A,R,C-A,L-R),o.lineWidth=2*u,o.beginPath(),o.moveTo((A+C)/2,R),o.lineTo((A+C)/2,L),o.stroke();for(let D of[-1,1])li(o,p(S+D*_*.5-.15),h(s?2.92:2.88),p(S+D*_*.5+.15),h(s?1.6:1.7),5*u,u,g)}}if(r!=="nex")if(s){let v=h(3.115),w=h(3.025);o.fillStyle="#f4f2ec",o.fillRect(0,v,l,w-v),o.strokeStyle="#c9261e",o.lineWidth=1.5*u,o.beginPath();for(let S=0;S<=l;S+=2){let A=(v+w)/2+Math.sin(S/l*i/.5*Math.PI*2)*(w-v)*.26;S?o.lineTo(S,A):o.moveTo(S,A)}o.stroke();for(let S of[-i/2+.95,...t?[]:[i/2-.95]]){let A=p(S),C=h(2.42),R=(h(2.18)-h(2.66))/2;o.fillStyle="#e8e6e0",o.beginPath(),o.arc(A,C,R+7*u,0,7),o.fill(),o.fillStyle="#0f1214",o.beginPath(),o.arc(A,C,R+3*u,0,7),o.fill();let L=o.createLinearGradient(A-R,C-R,A+R,C+R);L.addColorStop(0,"#5c6a70"),L.addColorStop(.5,"#283236"),L.addColorStop(1,"#1a2023"),o.fillStyle=L,o.beginPath(),o.arc(A,C,R,0,7),o.fill()}if(t){let S=i/2-1.15;o.fillStyle="#0e1012",o.beginPath(),o.roundRect(p(S),h(3.28),l-p(S)+60*u,h(1.34)-h(3.28),[80*u,0,0,80*u]),o.fill();let A=o.createLinearGradient(0,h(3),0,h(2));A.addColorStop(0,"#55636b"),A.addColorStop(.5,"#232d33"),A.addColorStop(1,"#151b1f"),o.fillStyle=A,o.beginPath(),o.roundRect(p(S+.28),h(2.98),l-p(S+.28)+40*u,h(2.02)-h(2.98),[50*u,0,0,50*u]),o.fill();let C=i/2-1.5,R=p(C-.27),L=p(C+.27);o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=2.4*u,o.beginPath(),o.roundRect(R,h(3),L-R,h(1.05)-h(3),8*u),o.stroke(),li(o,p(C-.19),h(2.88),p(C+.19),h(2.1),8*u,u,g),o.fillStyle="#cfd1d2",o.fillRect(L+6*u,h(2.2),4*u,h(1.4)-h(2.2)),o.fillStyle="#f4f2ec",o.beginPath(),o.moveTo(p(i/2-3.15),h(3.11)),o.lineTo(p(i/2-2.8),h(3.11)),o.bezierCurveTo(p(i/2-2.6),h(2.4),p(i/2-2.1),h(1.6),p(i/2-1.95),h(.98)),o.lineTo(p(i/2-2.75),h(.98)),o.bezierCurveTo(p(i/2-2.85),h(1.6),p(i/2-3.05),h(2.4),p(i/2-3.15),h(3.11)),o.fill(),o.strokeStyle="#f4f2ec",o.lineWidth=5*u,o.beginPath(),o.moveTo(p(i/2-3.4),h(3.07)),o.bezierCurveTo(p(i/2-3.32),h(2.4),p(i/2-3.1),h(1.6),p(i/2-3),h(.98)),o.stroke()}}else{let v=Xl[r];if(r==="rapid"?(o.fillStyle=v,o.fillRect(0,h(1.88),l,h(1.7)-h(1.88)),o.fillStyle=zo,o.fillRect(0,h(1.7),l,h(1.62)-h(1.7)),o.fillStyle="rgba(255,255,255,.16)",o.fillRect(0,h(1.88),l,2*u),o.fillStyle=v,o.fillRect(0,h(3.1),l,h(3.02)-h(3.1)),o.fillStyle=zo,o.fillRect(0,h(3.02),l,h(2.99)-h(3.02))):(o.fillStyle=v,o.fillRect(0,h(1.86),l,h(1.64)-h(1.86)),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(0,h(1.86),l,2*u),o.fillStyle=v,o.fillRect(0,h(3.08),l,h(2.99)-h(3.08))),o.fillStyle="#141617",o.fillRect(p(m[1]+1.2),h(3.04),70*u,h(2.9)-h(3.04)),o.fillStyle="rgba(255,170,60,.85)",o.fillRect(p(m[1]+1.2)+8*u,h(3),50*u,4*u),t){let w=i/2-.75;o.fillStyle="#0e1012",o.fillRect(p(w),h(3.12),l,h(1.95)-h(3.12));let S=i/2-1.6,A=p(S-.3),C=p(S+.3);o.strokeStyle="rgba(20,20,20,.75)",o.lineWidth=2.4*u,o.strokeRect(A,h(3.05),C-A,h(1.05)-h(3.05)),li(o,p(S-.22),h(2.86),p(S+.22),h(2.1),5*u,u,g)}}o.fillStyle="rgba(25,25,25,.45)",o.fillRect(0,h(1.02),l,3*u);let M=o.createLinearGradient(0,h(1.45),0,h(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.32)"),o.fillStyle=M,o.fillRect(0,h(1.45),l,h(.98)-h(1.45)),ee(o,l,c,{streaks:r==="nex"?.12:.35,stains:r==="nex"?.08:.25,rust:r==="nex"?0:.05,seed:71+r.length})},{rough:s?.3:r==="nex"?.22:.2,metal:s?.08:r==="nex"?.05:.5,clean:!0});return a.map.userData.maxTex=4096,a.map.anisotropy=8,a}function Xd(r){return Jt(1024,1024,(t,e,n)=>{let i=e/512,s=ko[ki(r)],a=l=>(l/(2*s)+.5)*e,o=l=>n-(l-.95)/2.75*n;if(r==="nex"){let l=h=>h*e,c=t.createLinearGradient(0,o(3.6),0,o(1));c.addColorStop(0,"#eef1f3"),c.addColorStop(.5,"#f4f5f3"),c.addColorStop(1,"#dcdedc"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#9ea2a4",t.fillRect(0,0,e,o(3.22)),t.fillStyle="#b5141e",t.beginPath(),t.moveTo(0,o(3.03)),t.bezierCurveTo(l(.22),o(3.03),l(.3),o(3.5),l(.5),o(3.62)),t.bezierCurveTo(l(.7),o(3.5),l(.78),o(3.03),e,o(3.03)),t.lineTo(e,o(2.96)),t.bezierCurveTo(l(.76),o(2.96),l(.64),o(3.1),l(.5),o(3.12)),t.bezierCurveTo(l(.36),o(3.1),l(.24),o(2.96),0,o(2.96)),t.fill(),t.fillStyle="#0c0e10",t.beginPath(),t.moveTo(0,o(2.92)),t.bezierCurveTo(l(.25),o(2.92),l(.32),o(3.06),l(.5),o(3.07)),t.bezierCurveTo(l(.68),o(3.06),l(.75),o(2.92),e,o(2.92)),t.lineTo(e,o(1.88)),t.bezierCurveTo(l(.75),o(1.88),l(.66),o(2.12),l(.5),o(2.16)),t.bezierCurveTo(l(.34),o(2.12),l(.25),o(1.88),0,o(1.88)),t.fill();let u=t.createLinearGradient(0,o(3),0,o(2.25));u.addColorStop(0,"#62727c"),u.addColorStop(.4,"#2a3741"),u.addColorStop(1,"#151b20"),t.fillStyle=u,t.beginPath(),t.roundRect(l(.37),o(2.99),l(.26),o(2.28)-o(2.99),[40*i,40*i,24*i,24*i]),t.fill(),t.fillStyle="rgba(230,238,245,.16)",t.beginPath(),t.ellipse(l(.45),o(2.85),70*i,18*i,-.1,0,7),t.fill();for(let h of[-1,1])t.fillStyle="#1a1c1e",t.beginPath(),t.roundRect(l(.5+h*.17)-36*i,o(1.66)-9*i,72*i,18*i,8*i),t.fill(),t.fillStyle="#fffbe8",t.beginPath(),t.roundRect(l(.5+h*.15)-18*i,o(1.66)-5*i,36*i,10*i,4*i),t.fill(),t.fillStyle="#6a1512",t.beginPath(),t.roundRect(l(.5+h*.205)-9*i,o(1.66)-4*i,18*i,8*i,3*i),t.fill();t.fillStyle="rgba(0,0,0,.25)",t.fillRect(l(.47),o(1.42),l(.06),2*i),t.fillStyle="#8a8f93",t.fillRect(0,o(1.2),e,o(1.14)-o(1.2));let d=t.createLinearGradient(0,o(1.4),0,o(.95));d.addColorStop(0,"rgba(60,50,40,0)"),d.addColorStop(1,"rgba(50,42,35,.3)"),t.fillStyle=d,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}else if(r==="maru"){let l=t.createLinearGradient(0,o(3.5),0,o(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(a(-1.36),o(3.4),a(1.36)-a(-1.36),o(1.3)-o(3.4),[170*i,170*i,110*i,110*i]),t.fill();let c=t.createLinearGradient(0,o(3),0,o(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),t.fillStyle=c,t.beginPath(),t.roundRect(a(-1.14),o(3),a(1.14)-a(-1.14),o(2.02)-o(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(a(-.42),o(3),5*i,o(2.02)-o(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(a(-.4),o(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(a(-.75),o(3.24),a(.75)-a(-.75),o(3.05)-o(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Ot}`,t.textAlign="center",t.fillText("\u6C60\u888B",a(.25),o(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Ot}`,t.fillText("A",a(-.55),o(3.09));for(let d of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(a(d*.98)-34*i,o(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let h of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(a(d*.98)+h*12*i,o(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(a(d*.72),o(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(a(-.18),o(1.25),a(.18)-a(-.18),4*i);let u=t.createLinearGradient(0,o(1.3),0,o(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=u,t.fillRect(0,o(1.3),e,o(.95)-o(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,o(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(a(-1.42),o(3.42),a(1.42)-a(-1.42),o(1.95)-o(3.42),30*i),t.fill();let l=t.createLinearGradient(0,o(3.2),0,o(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(a(-1.3),o(3.12),a(1.3)-a(-1.3),o(2.05)-o(3.12)),t.fillStyle="#0a0b0c",t.fillRect(a(-.36),o(3.12),a(.36)-a(-.36),o(2.05)-o(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(a(-.3),o(3),a(.3)-a(-.3),o(2.3)-o(3)),t.fillStyle="#050607",t.fillRect(a(-.78),o(3.37),a(.78)-a(-.78),o(3.17)-o(3.37)),t.fillStyle=r==="rapid"?"#ff9a3a":"#ffd23a",t.font=`700 ${20*i}px ${Ot}`,t.textAlign="center",t.fillText(r==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",a(0),o(3.21)),t.fillStyle=Xl[r],t.fillRect(0,o(1.95),e,o(1.62)-o(1.95)),r==="rapid"&&(t.fillStyle=zo,t.fillRect(0,o(1.66),e,o(1.58)-o(1.66)));for(let u of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(a(u*1.02)-34*i,o(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(a(u*1.02)-26*i,o(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(a(u*1.02)+8*i,o(1.47)-6*i,16*i,12*i);let c=t.createLinearGradient(0,o(1.4),0,o(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=c,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}ee(t,e,n,{streaks:r==="nex"?.1:.3,stains:r==="nex"?.06:.2,seed:81})},{rough:r==="maru"?.3:r==="nex"?.22:.32,metal:r==="maru"?.08:r==="nex"?.05:.3,clean:!0})}function Yl(r,t){let e=Hl(r),n=Vd(e),i=Wl(e),s=ql(r),a=s-.5,o=a/2,l=r==="maru",c=Vl[ki(r)],u=ko[ki(r)],d=new ue,h=new Map,p=(S,A)=>{A.attributes.uv||A.setAttribute("uv",new Mt(new Float32Array(A.attributes.position.count*2),2));let C=h.get(S);C||(C=[],h.set(S,C)),C.push(A.index?A.toNonIndexed():A)},f=(S,A,C,R,L,D,G,P=0)=>{let b=new ae(L,D,G);P&&b.rotateX(P),b.translate(A,C,R),p(S,b)},m=(S,A,C,R,L,D,G,P)=>{let b=new un,T=L/2-P,E=G/2-P;b.moveTo(-T,-G/2),b.lineTo(T,-G/2),b.absarc(T,-E,P,-Math.PI/2,0,!1),b.lineTo(L/2,E),b.absarc(T,E,P,0,Math.PI/2,!1),b.lineTo(-T,G/2),b.absarc(-T,E,P,Math.PI/2,Math.PI,!1),b.lineTo(-L/2,-E),b.absarc(-T,-E,P,Math.PI,Math.PI*1.5,!1);let U=new Mn(b,{depth:D,bevelEnabled:!0,bevelSize:Math.min(.04,D*.3),bevelThickness:Math.min(.04,D*.3),bevelSegments:2,curveSegments:4});U.rotateX(-Math.PI/2),U.translate(A,C-D/2,R),p(S,U)},_=(S,A,C,R,L,D,G,P=12)=>{let b=new fe(L,L,D,P);G==="x"?b.rotateZ(Math.PI/2):G==="z"&&b.rotateX(Math.PI/2),b.translate(A,C,R),p(S,b)},g=(S,A,C,R,L)=>{let D=[],G=[],P=[];for(let O=0;O<A;O++)for(let nt=0;nt<S;nt++){let V=C(nt,O);D.push(V[0],V[1],V[2]),G.push(V[3],V[4])}for(let O=0;O+1<A;O++)for(let nt=0;nt+1<S;nt++){let V=O*S+nt,Ct=V+1,St=V+S,pt=St+1;P.push(V,Ct,pt,V,pt,St)}let b=new Wt;b.setAttribute("position",new Mt(D,3)),b.setAttribute("uv",new Mt(G,2)),b.setIndex(P),b.computeVertexNormals();let T=0,E=b.attributes.normal,U=b.attributes.position,I=new N,F=new N;for(let O=0;O<E.count;O++)I.fromBufferAttribute(U,O),F.fromBufferAttribute(E,O),T+=Math.sign(L(I,F));if(T<0){for(let O=0;O<P.length;O+=3){let nt=P[O+1];P[O+1]=P[O+2],P[O+2]=nt}b.setIndex(P),b.computeVertexNormals()}p(R,b)},x=Wd(r,t),y=ht(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),M=(S,A,C)=>C>0&&t?o+Gl(r,S,A):C*o;{let S=[0];for(let R=1;R<n.length;R++)S.push(S[R-1]+Math.hypot(n[R][0]-n[R-1][0],n[R][1]-n[R-1][1]));let A=n.findIndex(R=>R[1]>=c-.01),C=4;for(let R of[1,-1])for(let[L,D,G]of[[0,A,x],[A,n.length-1,y]])g(C+1,D-L+1,(P,b)=>{let T=n[L+b],E=P/C,U=E<=0?M(T[0],T[1],-1):E>=1?M(T[0],T[1],1):-o+a*E;return[R*T[0],T[1],U,Math.min(1,U/s+.5),S[L+b]/i]},G,(P,b)=>b.x*P.x+b.y*(P.y-2))}let v=ht(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),w=Xd(r);for(let S of[-1,1]){let A=t&&S>0;if(A&&r==="nex"){let R=[];for(let[G,P]of n){let b=[];for(let T=0;T<=36;T++){let E=-G*Math.cos(Math.PI*T/36);b.push([E,P,M(E,P,1)])}R.push(b)}let L=R.map(G=>{let P=[0];for(let b=1;b<G.length;b++)P.push(P[b-1]+Math.hypot(G[b][0]-G[b-1][0],G[b][2]-G[b-1][2]));return P.map(b=>b/P[P.length-1])});g(37,n.length,(G,P)=>{let b=R[P][G];return[b[0],b[1],b[2],L[P][G],(b[1]-.95)/2.75]},w,(G,P)=>P.z*.3+P.x*Math.sign(G.x)*.7+P.y*.2);let D=ht(5593436,{rough:.55,metal:.3});g(37,2,(G,P)=>{let b=-n[0][0]*.94*Math.cos(Math.PI*G/36);return[b,P?1:.42,o+Math.max(.05,Gl(r,b,1)-.08-(1-P)*.25),0,0]},D,(G,P)=>P.z+P.x*Math.sign(G.x))}else if(A){g(23,n.length,(L,D)=>{let[G,P]=n[D],b=G*(-1+2*L/22);return[b,P,M(b,P,1),b/(2*u)+.5,(P-.95)/2.75]},w,(L,D)=>D.z);let R=ht(2763822,{rough:.6,metal:.4});l?(g(23,2,(L,D)=>{let G=n[0][0]*.92*(-1+2*L/22);return[G,D?1:.42,M(G,1,1)-.06-(1-D)*.05,0,0]},R,(L,D)=>D.z),f(ht(3815478,{rough:.5,metal:.6}),0,.78,o+.55,.28,.2,.5)):(f(R,0,.6,o+.12,2.4,.5,.1,.3),f(ht(3815478,{rough:.5,metal:.6}),0,.82,o+.35,.3,.22,.55));for(let L of[-1,1])f(ht(1118481),L*.55,2.12,M(L*.55,2.12,1)+.02,.03,.5,.02)}else{let C=[...e.map(([b,T])=>[-b,T]),...[...e].reverse().map(([b,T])=>[b,T])];C.push(C[0]);let R=[],L=[],D=0,G=2.2;for(let b=0;b+1<C.length;b++){let T=C[b],E=C[b+1],U=[T,E,[D,G]],I=S>0?[0,1,2]:[0,2,1];for(let F of I){let O=U[F];R.push(O[0],O[1],S*o),L.push(0,0)}}for(let b=0;b<R.length;b+=9){let T=R[b+3]-R[b],E=R[b+4]-R[b+1],U=R[b+6]-R[b],I=R[b+7]-R[b+1];if((T*I-E*U)*S<0)for(let F=0;F<3;F++){let O=R[b+3+F];R[b+3+F]=R[b+6+F],R[b+6+F]=O}}let P=new Wt;P.setAttribute("position",new Mt(R,3)),P.setAttribute("uv",new Mt(L,2)),P.computeVertexNormals(),p(v,P),f(ht(1842462,{rough:.9}),0,2,S*(o+.12),1.05,2.05,.24);for(let b=0;b<4;b++)f(ht(2895150,{rough:.8}),0,2,S*(o+.03+b*.055),1.09,2.09,.015)}}{let S=e[e.length-1][1];if(l){let A=ht(8224897,{rough:.6,metal:.2}),C=ht(6975089,{rough:.6,metal:.3});for(let R of[-4.4,4.4]){m(A,0,S+.08,R,1.9,.16,3.3,.35);for(let L=-5;L<=5;L++)f(C,0,S+.165,R+L*.26,1.4,.01,.07)}}else{let A=ht(12172736,{rough:.45,metal:.55}),C=ht(4869713,{rough:.6,metal:.4});for(let R of[-4.6,4.6]){m(A,0,S+.14,R,1.9,.28,2.6,.2);for(let L of[-1,1])_(C,L*.45,S+.29,R,.32,.03,"y",16)}}for(let A of[-1,1])f(ht(7238261,{rough:.5,metal:.6}),A*(e[5][0]-.02),c,0,.05,.05,a);if(!l&&!t&&r!=="nex"){let A=ht(3948353,{rough:.5,metal:.6}),C=ht(14078664,{rough:.4}),R=1.2;for(let G of[-1,1])_(C,G*.5,S+.12,R,.08,.22,"y",8);f(A,0,S+.26,R,1.2,.06,.6);let L=(G,P,b,T,E,U,I)=>{let F=new N(G,P,b),O=new N(T,E,U),nt=F.distanceTo(O),V=new fe(I,I,nt,6);V.applyQuaternion(new Se().setFromUnitVectors(new N(0,1,0),O.clone().sub(F).normalize())),V.translate((G+T)/2,(P+E)/2,(b+U)/2),p(A,V)},D=4.95;L(0,S+.3,R-.3,0,S+.85,R+.9,.05),L(0,S+.85,R+.9,0,D-.05,R-.2,.035),f(A,0,D,R-.2,1.8,.05,.1),f(A,0,D-.06,R-.2,1.4,.04,.3)}}{let S=ht(1513498,{rough:.85}),A=ht(5001041,{rough:.6,metal:.4}),C=ht(2763564,{rough:.7,metal:.3});f(S,0,.94,0,2.5,.1,a-6.4);let R=se(r.length*3+(t?1:0));for(let L=-o+4.6;L<o-4.6;){let D=.8+R()*1.8,G=(R()<.5?-1:1)*(.55+R()*.35);f(R()<.5?A:C,G,.68,L+D/2,.7+R()*.4,.45+R()*.15,D),L+=D+.2+R()*.6}if(l&&f(ht(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,a-5.6),r==="nex")for(let L of[-1,1])f(ht(6119780,{rough:.6,metal:.3}),L*(e[0][0]-.06),.72,0,.04,.5,a-6.2)}{let S=ht(2960169,{rough:.6,metal:.5}),A=ht(3814448,{rough:.4,metal:.7}),C=ht(10131606,{rough:.25,metal:.9}),R=ht(4867908,{rough:.5,metal:.5}),L=l?.7175:.5335;for(let D of[-o+2.6,o-2.6]){for(let G of[-1,1]){f(S,G*(L+.3),.62,D,.14,.22,2.5);for(let P of[-1.05,1.05])f(S,G*(L+.3),.46,D+P,.2,.24,.36),_(R,G*(L+.3),.66,D+P,.09,.22,"y",8),_(A,G*(L+.02),.43,D+P,.43,.1,"x",18),_(C,G*L,.43,D+P,.43,.04,"x",18);l&&(f(S,G*1.25,.45,D,.5,.08,.35),f(ht(5920336,{rough:.5,metal:.6}),G*1.45,.22,D,.3,.05,.4))}for(let G of[-1.05,1.05])_(S,0,.43,D+G,.08,2*L,"x",8);f(S,0,.78,D,2,.16,.5)}}for(let[S,A]of h){let C=Ze(A.map(R=>{let L=R.clone();for(let D of Object.keys(L.attributes))D!=="position"&&D!=="normal"&&D!=="uv"&&L.deleteAttribute(D);return L}),!1);C&&d.add(new $t(C,S))}return d.traverse(S=>{S instanceof $t&&(S.castShadow=!0,S.receiveShadow=!0)}),{name:r+(t?"_cab":""),kind:r,cab:t,len:s,group:d}}function qd(r,t,e,n,i,s,a,o=22){let l=n*n/(2*i),c=n/i;return u=>{let d=u-s;if(d<-c){let m=t-l+(d+c)*n;return m<r?null:m}if(d<0){let m=d+c;return t-l+n*m-.5*i*m*m}if(d<a)return t;let h=d-a,p=o/i,f=h<p?t+.5*i*h*h:t+.5*i*p*p+o*(h-p);return f>e?null:f}}function $l(r){let e=l=>c=>r.railY(l.at(c).x,l.at(c).z),n=l=>l.reversed(),i=(l,c,u,d,h=0)=>(d>0?u:l.len-u)+c*20.5/2+h,s=[],a=r.tracks,o=(l,c,u,d,h,p,f=0)=>{let m=a[c],_=r.mids[c],g=u>0?m:n(m),x=i(m,d,_,u,f),y=l==="rapid"?25:16,M=l==="rapid"?25:22;s.push({kind:l,path:g,y:e(g),cars:d,len:20,gap:.5,head:qd(80,x,g.len-40,y,.9,h,p,M)})};o("rapid",2,-1,15,36,36),o("local",1,1,10,30,30),o("rapid",3,1,15,62,24),o("local",0,-1,10,55,30);for(let l of[...s]){let c=l.head,u=l.kind==="rapid"?11:l.cars,d=l.kind==="rapid"?(l.path===a[3]?1:-1)*4*20.5/2:0;s.push({...l,cars:u,head:h=>{let p=c(h-120);return p===null?null:p+d}})}for(let l of $d){let c=a[3],u=Yd,d=12,h=2*Zl,p=d*20.5+h,f=r.mids[3];s.push({kind:"nex",path:c,y:e(c),cars:d,len:20,gap:.5,split:6,splitGap:h,head:m=>{let _=f+u*(m-l);return _<80||_-p>c.len+50?null:_}})}return{runs:s,period:240}}var Yd=33.3,$d=[18,132],Zl=3.4;function Kl(r,t){let e=[];for(let n of r.runs){let i=(t%r.period+r.period)%r.period;for(let s of[i-r.period,i,i+r.period]){let a=n.head(s);if(a!==null)for(let o=0;o<n.cars;o++){let l=a-o*(n.len+n.gap)-(n.split&&o>=n.split?n.splitGap:0)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),h=n.y(l),p=n.y(c),f=new N((u.x+d.x)/2,(h+p)/2,(u.z+d.z)/2),m=new N(u.x-d.x,h-p,u.z-d.z).normalize(),_=new N().crossVectors(m,new N(0,1,0)).normalize(),g=new N().crossVectors(_,m),x=new Ht().makeBasis(_.multiplyScalar(-1),g,m).setPosition(f),y=o===0||o===n.cars-1||!!n.split&&(o===n.split-1||o===n.split);(o===n.cars-1||!!n.split&&o===n.split-1)&&x.multiply(new Ht().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:y,front:o===0,m:x})}}}return e}function Zd(r){return(t,e,n=0)=>{let i=Me(t,e);if(i.u<zi[0]-20||i.u>zi[1]+20)return!1;let s=r.vAt(0,i.u);return s!==s?!1:i.v>s-3.6-n&&i.v<s+50+n}}function Kd(r,t,e){let n=r.roads.filter(o=>es[o.k]&&!o.bridge).map(o=>({w:es[o.k],g:o.g})),i=(o,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let h=c[d-1][0],p=c[d-1][1],f=c[d][0]-h,m=c[d][1]-p,_=f*f+m*m||1,g=Math.max(0,Math.min(1,((o-h)*f+(l-p)*m)/_));u=Math.min(u,Math.hypot(o-h-f*g,l-p-m*g))}return u},s=(o,l,c)=>{let u=!1;for(let d=0,h=c.length-1;d<c.length;h=d++){let[p,f]=c[d],[m,_]=c[h];f>l!=_>l&&o<(m-p)*(l-f)/(_-f)+p&&(u=!u)}return u},a=e.filter(o=>Math.hypot(o.g[0][0],o.g[0][1])<900);return(o,l,c)=>{if(t(o,l,c+1))return!1;for(let u of n)if(i(o,l,u.g)<u.w/2+c)return!1;for(let u of a)if(Math.abs(u.g[0][0]-o)<150&&Math.abs(u.g[0][1]-l)<150&&s(o,l,u.g))return!1;return!0}}async function Jl(r,t=()=>{},e={}){il("summer");let[n,i,s,a,o,l]=await Promise.all([r.bin("dem_near.bin"),r.bin("dem_far.bin"),r.json("osm.json"),r.json("plateau.json"),r.image("photo_near.jpg"),r.image("photo_far.jpg")]);await rl(r.texture,e.normals),Fi.length=0,Zr.length=0,To(!0),await t("data");let c=new Qr(Eo(n),Eo(i)),u=bl(s),d=Zd(u);c.flatten(()=>!1),c.override=(g,x,y)=>d(g,x,6)?Fn:y;let h=new ue;h.add(dl(c,Ro(o,640,c),Ro(l,3e3,c),e.detail??1)),await t("ground"),h.add(Tl(u)),h.add(Cl(u)),await t("rail");let p=(g,x)=>d(g,x,0),f=a.buildings.map((g,x)=>({id:-1-x,key:g.id,g:g.g,h:g.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));To(!1),h.add(Ol(f,c,p,{radius:1400,keep:()=>!0})),h.add(Bl(s,c,Kd(s,d,f))),h.add(zl(s,u,c,(g,x)=>d(g,x,0))),await t("town");let m=$l(u),_=[];for(let g of["local","rapid","nex"])for(let x of[!1,!0])_.push(Yl(g,x));return{world:h,ground:c,lines:u,models:_,timetable:m,walkways:[...Fi],obstacles:[...Zr]}}function jl(){let r=xl,t=Math.cos(r.yaw),e=Math.sin(r.yaw);return{spawn:[r.x,r.z,Math.atan2(-t,-e),r.pitch],view:[he.x,he.z,r.y,r.fov],region:[-420,-380,420,380,-1e9]}}function Ql(r,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let s=r.findIndex(o=>o.kind===n.kind&&o.cab===n.cab),a=n.m.elements;e[i*13]=s;for(let o=0;o<3;o++)for(let l=0;l<4;l++)e[i*13+1+o*4+l]=a[l*4+o]}),e}var Jd=Number(globalThis.process?.env?.MAX_TEX??2048);function tc(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function ec(r){let t=r.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=tc(e,n);return i.getContext("2d").drawImage(t,0,0),ec(Object.assign(Object.create(r),{image:i}))}if(t.getContext){let i=1,s=Math.max(Jd,r.userData?.maxTex??0);for(;Math.max(e*i,n*i)>s;)i/=2;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=tc(a,o);let u=l.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,a,o)}let c=l.getContext("2d").getImageData(0,0,a,o).data;return{w:a,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(t.data){let i=t.data,s=e*n,a=i.length/s,o=new Uint8Array(s*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<s;u++)for(let d=0;d<4;d++){let h=d<a?i[u*a+d]*l:d===3?255:a===1?i[u*a]*l:0;o[u*4+d]=Math.max(0,Math.min(255,Math.round(h)))}let c=new Uint8Array(s*4);for(let u=0;u<n;u++)c.set(o.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:c}}return console.warn("unreadable texture",r.name),null}async function nc(r,t,e,n){let i=new Map,s=new Map,a=[],o=Object.keys(r);e.begin(o);let l=0,c=0;function u(y){if(!y)return-1;if(i.has(y))return i.get(y);let M=ec(y);if(!M)return i.set(y,-1),-1;let v=y.image,w=(y.wrapS===ve?1:0)|(y.wrapT===ve?2:0)|(y.colorSpace===Xt?4:0)|(v.getContext?y.flipY?8:0:8);return e.texture(M.w,M.h,w,y.name||y.userData.surface||"",M.data),i.set(y,l),l++}function d(y){if(s.has(y))return s.get(y);let M=y,v=M.color??new Rt(1,1,1),w=M.emissive?M.emissive.clone().multiplyScalar(M.emissiveIntensity??1):new Rt(0,0,0),S=new Int32Array([u(M.map),u(M.emissiveMap),u(M.alphaMap)]),A=new Float32Array([v.r,v.g,v.b,w.r,w.g,w.b,M.roughness??1,M.metalness??0,M.opacity??1,M.alphaTest??0]),C=(M.transparent?1:0)|(M.side===Re?2:0)|(M.side===qr?4:0)|(M.vertexColors?8:0)|(y instanceof Nn?16:0)|(M.depthWrite===!1?32:0)|(M.blending===eo?64:0);return e.material(A,S,C,JSON.stringify({type:y.type,name:y.name,...y.userData})),s.set(y,c),c++}let h=new Set;o.forEach((y,M)=>{let v=r[y];v.updateMatrixWorld(!0),v.traverseVisible(w=>{if(!(w instanceof $t)||w instanceof Ti)return;if(Array.isArray(w.material)){h.add("multi-material "+w.name);return}!(w.material instanceof le)&&!(w.material instanceof Nn)&&h.add(w.material.type+" "+(w.material.name||w.name));let S=w instanceof ni?w.count:1;for(let A=0;A<S;A++)a.push({era:M,mesh:w,instance:w instanceof ni?A:-1})})});for(let y of h)console.warn("material kept as plain colour:",y);let p=new Ht,f=new Ht,m=new Dt,_=new N,g=new Rt,x=0;if(globalThis.process?.env?.GEOSTATS){let y=new Map;for(let{mesh:M}of a){let v=M.geometry,w=v.attributes.position;if(!w)continue;let S=M.material,A=S.name||(S.vertexColors?"vc ":"")+(S.map?.name||S.map?.image?.width||"")+" #"+(S.color?.getHexString?.()??"")+(S.userData?.organic?" org":"")+(S.alphaTest?" cut":"");v.computeBoundingSphere();let C=v.boundingSphere.center.clone().applyMatrix4(M.matrixWorld),R=Math.hypot(C.x-10,C.z+8),L=R<150?0:R<300?1:R<600?2:3,D=y.get(A);D||(D=[0,0,0,0],y.set(A,D)),D[L]+=w.count}for(let[M,v]of[...y].sort((w,S)=>S[1].reduce((A,C)=>A+C)-w[1].reduce((A,C)=>A+C)).slice(0,30))console.log("geo",M.padEnd(28),v.map(w=>(w/1e3).toFixed(0)+"k").join(" "))}for(let{era:y,mesh:M,instance:v}of a){let w=M.geometry,S=w.attributes.position;if(!S)continue;w.attributes.normal||w.computeVertexNormals();let A=w.attributes.normal,C=w.attributes.uv,R=w.attributes.color,L=w.attributes.emissiveGain;p.copy(M.matrixWorld);let D=null;if(v>=0){let V=M;V.getMatrixAt(v,f),p.multiply(f),V.instanceColor&&(V.getColorAt(v,g),D=g)}m.getNormalMatrix(p);let G=S.count,P=w.index,b=P?P.count:G,T=d(M.material),E=new Float32Array(G*3),U=new Float32Array(G*3);for(let V=0;V<G;V++)_.fromBufferAttribute(S,V).applyMatrix4(p).toArray(E,V*3),_.fromBufferAttribute(A,V).applyNormalMatrix(m).toArray(U,V*3);let I=null,F=null,O=null;if(C){I=new Float32Array(G*2);for(let V=0;V<G;V++)I[V*2]=C.getX(V),I[V*2+1]=C.getY(V)}if(R||D){F=new Float32Array(G*3);for(let V=0;V<G;V++)F[V*3]=R?R.getX(V):1,F[V*3+1]=R?R.getY(V):1,F[V*3+2]=R?R.getZ(V):1,D&&(F[V*3]*=D.r,F[V*3+1]*=D.g,F[V*3+2]*=D.b)}if(L){O=new Float32Array(G);for(let V=0;V<G;V++)O[V]=L.getX(V)}let nt=new Uint32Array(b);for(let V=0;V<b;V++)nt[V]=P?P.getX(V):V;if(p.determinant()<0)for(let V=0;V<b;V+=3){let Ct=nt[V+1];nt[V+1]=nt[V+2],nt[V+2]=Ct}await e.mesh({era:y,material:T,pos:E,nrm:U,uv:I,col:F,gain:O,idx:nt}),n&&await n(++x,a.length)}for(let y of t.obstacles)e.obstacle(y);for(let y of t.walkways)e.walkway(y);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Gi={path:""};async function ic(r){let t=await fetch(Gi.path+"textures/"+r+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+r+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new $e(n);return i.name=r,i.colorSpace=r.endsWith("_nor")?Ui:Xt,i.anisotropy=8,i.wrapS=i.wrapT=ve,i.needsUpdate=!0,i}var rc={bin:async r=>{let t=await fetch(Gi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.arrayBuffer()},json:async r=>{let t=await fetch(Gi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.json()},image:async r=>{let t=await fetch(Gi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:ic};var Vo=null;function cc(){return Vo.wasmMemory?.buffer??Vo.HEAPU8.buffer}var ns=null,is=null;function Wi(){let r=cc();return(!ns||ns.buffer!==r)&&(ns=new Uint8Array(r)),ns}function sc(){let r=cc();return(!is||is.buffer!==r)&&(is=new Float32Array(r)),is}var ke=r=>document.getElementById(r),Ho=document.getElementById("stage");function oc(){let r=document,t=Ho;r.fullscreenElement||r.webkitFullscreenElement?(r.exitFullscreen||r.webkitExitFullscreen).call(r):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var Cn=new URLSearchParams(location.search),rs=["overcast","clear"],kn=rs.includes(Cn.get("sky")??"")?Cn.get("sky"):"clear",Xi=kn==="clear"?"clear":"day",ac=[Xi],jd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},uc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Qd=Xi,hc=ke("status"),tp=ke("bar");function zn(r,t){tp.style.width=Math.round(r)+"%",t&&(hc.textContent=t)}var Vi=()=>new Promise(r=>setTimeout(r,0));async function Go(r){let t=await fetch(r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return new Uint8Array(await t.arrayBuffer())}var Wo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Wi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=uc[e];if(!i)return;let s=this.put(this.skies[e]);this.M._tp_sky(n,s,this.skies[e].length,i[1]),this.M._free(s)})}texture(t,e,n,i,s){let a=this.put(s);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,a]),this.M._free(a)}material(t,e,n,i){let s=this.put(t),a=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[s,a,n,i]),this.M._free(s),this.M._free(a)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function ep(){zn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[r,...t]=await Promise.all([createShinkoiwa(),...ac.map(p=>Go(uc[p][0]))]);Vo=r,r._tp_threads(SHINKOIWA_THREADS),zn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Vi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u9AD8\u67B6\u3068\u99C5",town:"\u753A\u3068\u6728"},{world:i,models:s,timetable:a,walkways:o,obstacles:l}=await Jl(rc,async p=>{let f=e.indexOf(p);zn(5+(f+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[p]??p)),await Vi()}),c={[Xi]:i};for(let p of s)c["car:"+p.name]=p.group;ss={models:s,timetable:a},zn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Vi();let u={};ac.forEach((p,f)=>u[p]=t[f]);let d=new Wo(r,u),h=performance.now();await nc(c,{obstacles:l,walkways:o,layout:jl()},d,async(p,f)=>{performance.now()-h>60&&(zn(42+40*p/f),h=performance.now(),await Vi())});try{let[p,f,m]=await Promise.all([fetch(`data/clouds_${kn}.json`).then(A=>A.json()),fetch(`data/clouds_${kn}.webp`).then(A=>A.blob()).then(A=>createImageBitmap(A)),Go(`data/clouds_${kn}_clear.bin`)]),_=p.w,g=p.h,x=document.createElement("canvas");x.width=_,x.height=2*g;let y=x.getContext("2d",{willReadFrequently:!0});y.drawImage(f,0,0);let M=y.getImageData(0,0,_,2*g).data,v=new Uint8Array(_*g*4);for(let A=0;A<_*g;A++){let C=A*4;v[C]=M[C],v[C+1]=M[C+1],v[C+2]=M[C+2],v[C+3]=M[(_*g+A)*4]}let w=r._malloc(v.length),S=r._malloc(m.length);Wi().set(v,w),Wi().set(m,S),r.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Xi,w,_,g,p.e0,p.e1,p.scale,S,m.length]),r._free(w),r._free(S)}catch(p){console.warn("no clouds",p)}try{let p=await Go(`data/gi_${kn}.bin`),f=r._malloc(p.length);Wi().set(p,f),r._tp_gi(f,p.length),r._free(f)}catch(p){console.warn("no gi.bin",p)}zn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Vi(),r.ccall("tp_finish",null,["string"],[Qd]),zn(100,""),np(r)}var ss=null,Hi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function lc(){let r=new URLSearchParams(location.search),t=rs[(rs.indexOf(kn)+1)%rs.length];t==="clear"?r.delete("sky"):r.set("sky",t),location.search=r.toString()}function np(r){let t=ke("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),s=!1;navigator.gpu?.requestAdapter().then(T=>{s=!!T},()=>{});let a=ke("engine"),o=0;document.body.classList.add("ready");let l=ke("info"),c=[.25,.33,.4,.5,.6,.75,1],u=Number(Cn.get("scale")??0)||.5,d=0,h=!Cn.get("scale"),p=(()=>{try{return localStorage.getItem("shinkoiwa_quality")}catch{return null}})(),f=Cn.has("quality")?Cn.get("quality")!=="0":p!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),_=-1e9,g=.5,x=new Set;function y(T){f=T,u=T?m():g,d=performance.now();try{localStorage.setItem("shinkoiwa_quality",T?"1":"0")}catch{}ke("quality").textContent=T?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}y(f),ke("quality").addEventListener("click",T=>{T.stopPropagation(),y(!f)}),ke("season").textContent=kn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",ke("season").addEventListener("click",T=>{T.stopPropagation(),lc()});let M=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",T=>{M.has(T.code)&&!T.metaKey&&!T.ctrlKey&&!T.altKey&&x.add(T.code)}),window.addEventListener("keyup",T=>x.delete(T.code)),window.addEventListener("blur",()=>x.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(_=performance.now())}),window.addEventListener("pointermove",T=>{T.pointerType!=="mouse"&&(_=performance.now())});let v=Cn.get("perf")==="1";l.hidden=!v;let w=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",w),ke("help").addEventListener("click",w),window.addEventListener("mousemove",T=>{document.pointerLockElement===t&&r._tp_look(T.movementX,T.movementY)}),window.addEventListener("keydown",T=>{if(!(T.metaKey||T.ctrlKey||T.altKey)){if(T.code in Hi){T.preventDefault(),r._tp_key(Hi[T.code],1);return}T.repeat||(T.code==="KeyT"?L=0:T.code==="KeyR"?r._tp_restart():T.code==="KeyH"?document.body.classList.toggle("help"):T.code==="KeyF"?oc():T.code==="KeyP"?(v=!v,l.hidden=!v):T.code==="KeyG"?y(!f):T.code==="KeyY"?lc():T.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",T=>{T.code in Hi&&r._tp_key(Hi[T.code],0)}),window.addEventListener("blur",()=>{for(let T of Object.values(Hi))r._tp_key(T,0)}),ke("full").addEventListener("click",T=>{T.stopPropagation(),oc()});let S=new Map;t.addEventListener("pointerdown",T=>{T.pointerType!=="mouse"&&(S.set(T.pointerId,{x:T.clientX,y:T.clientY}),document.body.classList.remove("help"),S.size>=2&&r._tp_key(0,1))}),t.addEventListener("pointermove",T=>{let E=S.get(T.pointerId);E&&(r._tp_look((T.clientX-E.x)*1.6,(T.clientY-E.y)*1.6),E.x=T.clientX,E.y=T.clientY)});let A=T=>{S.delete(T.pointerId),S.size<2&&r._tp_key(0,0)};t.addEventListener("pointerup",A),t.addEventListener("pointercancel",A);let C=performance.now(),R=40,L=Number(Cn.get("tt")??0),D=0,G=0,P=null;function b(T){let E=Math.min(.072,(T-C)/1e3);C=T,x.size&&(_=T),f&&(u=T-_<400?g:m());let U=Math.max(1,Math.round(Ho.clientWidth*u)),I=Math.max(1,Math.round(Ho.clientHeight*u));(t.width!==U||t.height!==I)&&(t.width=U,t.height=I);let F=performance.now();if(L+=E,ss){let St=Ql(ss.models,Kl(ss.timetable,L));St.byteLength>G&&(D&&r._free(D),G=St.byteLength+1024,D=r._malloc(G)),sc().set(St,D>>2),r._tp_cars(D,St.length/13)}let O=r._tp_frame(E,U,I);(!P||P.width!==U||P.height!==I)&&(P=new ImageData(U,I)),P.data.set(Wi().subarray(O,O+U*I*4)),e.putImageData(P,0,0);let nt=performance.now()-F;if(R=R*.9+nt*.1,h&&!f&&T-d>1500){let St=c.indexOf(u);R>42&&St>0?(u=c[St-1],d=T):R<20&&St<c.length-1&&(u=c[St+1],d=T),g=u}let V=r._tp_info()>>2,Ct=sc();v&&(l.textContent=`${U}x${I}  ${R.toFixed(1)} ms  ${SHINKOIWA_THREADS} threads  ${Ct[V+1]} clusters  ${Ct[V+2]} tris  ${(Ct[V+3]/1e3).toFixed(0)}k px  x ${Ct[V+4].toFixed(2)} y ${Ct[V+10].toFixed(2)} z ${Ct[V+5].toFixed(2)}  scene ${Ct[V+9].toFixed(2)}M tris`),T-o>500&&(o=T,a.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${SHINKOIWA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${f?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${U}\xD7${I} ${R.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${s?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),ke("year").textContent=jd[Xi]??"",requestAnimationFrame(b)}requestAnimationFrame(b)}ep().catch(r=>{console.error(r),hc.textContent="\u30A8\u30E9\u30FC: "+(r?.message??r),document.body.classList.add("failed")});})();
