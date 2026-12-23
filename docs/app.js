(()=>{var ec=Object.defineProperty;var nc=(s,t,e)=>t in s?ec(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var $e=(s,t,e)=>nc(s,typeof t!="symbol"?t+"":t,e);var ya=1;var ba=3,Ei=0,kr=1,Ve=2;var va=1,Js=2;var Ma=100;var Sa=204,Ta=205;var Es=0,Rs=1,Cs=2,dr=3,Ps=4,Is=5,Ls=6,Ds=7,js=0,wa=1,Aa=2;var Qs=1,to=2,eo=3,no=4,io=5,ro=6,so=7,Ns="attached",Ea="detached",oo=300;var Ra=302;var ge=1e3,ci=1001,Us=1002,Fs=1003;var Gr=1006;var Ca=1008;var Pa=1009;var ao=1015;var Ia=1023;var La=1028;var pi=2300,pr=2301,cr=2302,Os=2303,Bs=2400,zs=2401,ks=2402;var Da=0;var Ri="",Ot="srgb",Gs="srgb-linear",Vs="linear",ur="srgb";var hr=7680;var Na=519;var Ua=35044;var ui=2e3,Hs=2001;function ic(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function rc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Ho={},mr=null;function Fa(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Fa(s);let t="THREE."+s.shift();if(mr)mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Fa(s);let t="THREE."+s.shift();if(mr)mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fr(...s){let t=s.join(" ");t in Ho||(Ho[t]=!0,Wt(...s))}var sc={[Es]:Es,[Cs]:Ls,[Ps]:Ps,[dr]:Is,[Rs]:Rs,[Ls]:Cs,[Ds]:Ds,[Is]:dr},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},he=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kd=Math.PI/180,oc=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(he[s&255]+he[s>>8&255]+he[s>>16&255]+he[s>>24&255]+"-"+he[t&255]+he[t>>8&255]+"-"+he[t>>16&15|64]+he[t>>24&255]+"-"+he[e&63|128]+he[e>>8&255]+"-"+he[e>>16&255]+he[e>>24&255]+he[n&255]+he[n>>8&255]+he[n>>16&255]+he[n>>24&255]).toLowerCase()}function Pt(s,t,e){return Math.max(t,Math.min(e,s))}function ac(s,t){return(s%t+t)%t}function ns(s,t,e){return(1-e)*s+e*t}function lo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lc(s,t){if(t.constructor===Float32Array)return s;let e=lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cc(s,t){if(t.constructor===Float32Array)return s;let e=lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var fo=class fo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pt(this.x,t.x,e.x),this.y=Pt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pt(this.x,t,e),this.y=Pt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fo.prototype.isVector2=!0;var ut=fo,xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],p=r[o+0],d=r[o+1],h=r[o+2],m=r[o+3];if(f!==m||c!==p||l!==d||u!==h){let y=c*p+l*d+u*h+f*m;y<0&&(p=-p,d=-d,h=-h,m=-m,y=-y);let _=1-a;if(y<.9995){let g=Math.acos(y),b=Math.sin(g);_=Math.sin(_*g)/b,a=Math.sin(a*g)/b,c=c*_+p*a,l=l*_+d*a,u=u*_+h*a,f=f*_+m*a}else{c=c*_+p*a,l=l*_+d*a,u=u*_+h*a,f=f*_+m*a;let g=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=g,l*=g,u*=g,f*=g}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],p=r[o+1],d=r[o+2],h=r[o+3];return t[e]=a*h+u*f+c*d-l*p,t[e+1]=c*h+u*p+l*f-a*d,t[e+2]=l*h+u*d+a*p-c*f,t[e+3]=u*h-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),p=c(n/2),d=c(i/2),h=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*d*h,this._y=l*d*f-p*u*h,this._z=l*u*h+p*d*f,this._w=l*u*f-p*d*h;break;case"YXZ":this._x=p*u*f+l*d*h,this._y=l*d*f-p*u*h,this._z=l*u*h-p*d*f,this._w=l*u*f+p*d*h;break;case"ZXY":this._x=p*u*f-l*d*h,this._y=l*d*f+p*u*h,this._z=l*u*h+p*d*f,this._w=l*u*f-p*d*h;break;case"ZYX":this._x=p*u*f-l*d*h,this._y=l*d*f+p*u*h,this._z=l*u*h-p*d*f,this._w=l*u*f+p*d*h;break;case"YZX":this._x=p*u*f+l*d*h,this._y=l*d*f+p*u*h,this._z=l*u*h-p*d*f,this._w=l*u*f-p*d*h;break;case"XZY":this._x=p*u*f-l*d*h,this._y=l*d*f-p*u*h,this._z=l*u*h+p*d*f,this._w=l*u*f+p*d*h;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},po=class po{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pt(this.x,t.x,e.x),this.y=Pt(this.y,t.y,e.y),this.z=Pt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pt(this.x,t,e),this.y=Pt(this.y,t,e),this.z=Pt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return is.copy(this).projectOnVector(t),this.sub(is)}reflect(t){return this.sub(is.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};po.prototype.isVector3=!0;var L=po,is=new L,Wo=new xe,mo=class mo{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],d=n[5],h=n[8],m=i[0],y=i[3],_=i[6],g=i[1],b=i[4],x=i[7],T=i[2],A=i[5],S=i[8];return r[0]=o*m+a*g+c*T,r[3]=o*y+a*b+c*A,r[6]=o*_+a*x+c*S,r[1]=l*m+u*g+f*T,r[4]=l*y+u*b+f*A,r[7]=l*_+u*x+f*S,r[2]=p*m+d*g+h*T,r[5]=p*y+d*b+h*A,r[8]=p*_+d*x+h*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,d=l*r-o*c,h=e*f+n*p+i*d;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=f*m,t[1]=(i*l-u*n)*m,t[2]=(a*n-i*o)*m,t[3]=p*m,t[4]=(u*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rs.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rs.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mo.prototype.isMatrix3=!0;var wt=mo,rs=new wt,Xo=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qo=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uc(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ur&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ur&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Vs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gs]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:Xo,fromXYZ:qo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:Xo,fromXYZ:qo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var De=uc();function tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Un,gr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Un===void 0&&(Un=Ws("canvas")),Un.width=t.width,Un.height=t.height;let i=Un.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Un}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=tn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hc=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hc++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ss(i[o].image)):r.push(ss(i[o]))}else r=ss(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ss(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var fc=0,os=new L,We=class s extends gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ci,i=ci,r=Gr,o=Ca,a=Ia,c=Pa,l=s.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=jn(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ge:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Us:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ge:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Us:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=oo;We.DEFAULT_ANISOTROPY=1;var go=class go{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],d=c[5],h=c[9],m=c[2],y=c[6],_=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-m)<.01&&Math.abs(h-y)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+m)<.1&&Math.abs(h+y)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,x=(d+1)/2,T=(_+1)/2,A=(u+p)/4,S=(f+m)/4,E=(h+y)/4;return b>x&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=S/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=S/r,i=E/r),this.set(n,i,r,e),this}let g=Math.sqrt((y-h)*(y-h)+(f-m)*(f-m)+(p-u)*(p-u));return Math.abs(g)<.001&&(g=1),this.x=(y-h)/g,this.y=(f-m)/g,this.z=(p-u)/g,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pt(this.x,t.x,e.x),this.y=Pt(this.y,t.y,e.y),this.z=Pt(this.z,t.z,e.z),this.w=Pt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pt(this.x,t,e),this.y=Pt(this.y,t,e),this.z=Pt(this.z,t,e),this.w=Pt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};go.prototype.isVector4=!0;var ke=go;var zr=class zr{constructor(t,e,n,i,r,o,a,c,l,u,f,p,d,h,m,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,f,p,d,h,m,y)}set(t,e,n,i,r,o,a,c,l,u,f,p,d,h,m,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=f,_[14]=p,_[3]=d,_[7]=h,_[11]=m,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fn.setFromMatrixColumn(t,0).length(),r=1/Fn.setFromMatrixColumn(t,1).length(),o=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,d=o*f,h=a*u,m=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+h*l,e[5]=p-m*l,e[9]=-a*c,e[2]=m-p*l,e[6]=h+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,d=c*f,h=l*u,m=l*f;e[0]=p+m*a,e[4]=h*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-h,e[6]=m+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,d=c*f,h=l*u,m=l*f;e[0]=p-m*a,e[4]=-o*f,e[8]=h+d*a,e[1]=d+h*a,e[5]=o*u,e[9]=m-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,d=o*f,h=a*u,m=a*f;e[0]=c*u,e[4]=h*l-d,e[8]=p*l+m,e[1]=c*f,e[5]=m*l+p,e[9]=d*l-h,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,h=a*c,m=a*l;e[0]=c*u,e[4]=m-p*f,e[8]=h*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+h,e[10]=p-m*f}else if(t.order==="XZY"){let p=o*c,d=o*l,h=a*c,m=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+m,e[5]=o*u,e[9]=d*f-h,e[2]=h*f-d,e[6]=a*u,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dc,t,pc)}lookAt(t,e,n){let i=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),hn.crossVectors(n,Ae),hn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),hn.crossVectors(n,Ae)),hn.normalize(),Vi.crossVectors(Ae,hn),i[0]=hn.x,i[4]=Vi.x,i[8]=Ae.x,i[1]=hn.y,i[5]=Vi.y,i[9]=Ae.y,i[2]=hn.z,i[6]=Vi.z,i[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],d=n[13],h=n[2],m=n[6],y=n[10],_=n[14],g=n[3],b=n[7],x=n[11],T=n[15],A=i[0],S=i[4],E=i[8],R=i[12],w=i[1],v=i[5],M=i[9],D=i[13],P=i[2],I=i[6],C=i[10],Z=i[14],pt=i[3],xt=i[7],dt=i[11],lt=i[15];return r[0]=o*A+a*w+c*P+l*pt,r[4]=o*S+a*v+c*I+l*xt,r[8]=o*E+a*M+c*C+l*dt,r[12]=o*R+a*D+c*Z+l*lt,r[1]=u*A+f*w+p*P+d*pt,r[5]=u*S+f*v+p*I+d*xt,r[9]=u*E+f*M+p*C+d*dt,r[13]=u*R+f*D+p*Z+d*lt,r[2]=h*A+m*w+y*P+_*pt,r[6]=h*S+m*v+y*I+_*xt,r[10]=h*E+m*M+y*C+_*dt,r[14]=h*R+m*D+y*Z+_*lt,r[3]=g*A+b*w+x*P+T*pt,r[7]=g*S+b*v+x*I+T*xt,r[11]=g*E+b*M+x*C+T*dt,r[15]=g*R+b*D+x*Z+T*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],d=t[14],h=t[3],m=t[7],y=t[11],_=t[15],g=c*d-l*p,b=a*d-l*f,x=a*p-c*f,T=o*d-l*u,A=o*p-c*u,S=o*f-a*u;return e*(m*g-y*b+_*x)-n*(h*g-y*T+_*A)+i*(h*b-m*T+_*S)-r*(h*x-m*A+y*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+i*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],d=t[11],h=t[12],m=t[13],y=t[14],_=t[15],g=e*a-n*o,b=e*c-i*o,x=e*l-r*o,T=n*c-i*a,A=n*l-r*a,S=i*l-r*c,E=u*m-f*h,R=u*y-p*h,w=u*_-d*h,v=f*y-p*m,M=f*_-d*m,D=p*_-d*y,P=g*D-b*M+x*v+T*w-A*R+S*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return t[0]=(a*D-c*M+l*v)*I,t[1]=(i*M-n*D-r*v)*I,t[2]=(m*S-y*A+_*T)*I,t[3]=(p*A-f*S-d*T)*I,t[4]=(c*w-o*D-l*R)*I,t[5]=(e*D-i*w+r*R)*I,t[6]=(y*x-h*S-_*b)*I,t[7]=(u*S-p*x+d*b)*I,t[8]=(o*M-a*w+l*E)*I,t[9]=(n*w-e*M-r*E)*I,t[10]=(h*A-m*x+_*g)*I,t[11]=(f*x-u*A-d*g)*I,t[12]=(a*R-o*v-c*E)*I,t[13]=(e*v-n*R+i*E)*I,t[14]=(m*b-h*T-y*g)*I,t[15]=(u*T-f*b+p*g)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,d=r*u,h=r*f,m=o*u,y=o*f,_=a*f,g=c*l,b=c*u,x=c*f,T=n.x,A=n.y,S=n.z;return i[0]=(1-(m+_))*T,i[1]=(d+x)*T,i[2]=(h-b)*T,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(p+_))*A,i[6]=(y+g)*A,i[7]=0,i[8]=(h+b)*S,i[9]=(y-g)*S,i[10]=(1-(p+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fn.set(i[0],i[1],i[2]).length(),a=Fn.set(i[4],i[5],i[6]).length(),c=Fn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Oe.copy(this);let l=1/o,u=1/a,f=1/c;return Oe.elements[0]*=l,Oe.elements[1]*=l,Oe.elements[2]*=l,Oe.elements[4]*=u,Oe.elements[5]*=u,Oe.elements[6]*=u,Oe.elements[8]*=f,Oe.elements[9]*=f,Oe.elements[10]*=f,e.setFromRotationMatrix(Oe),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=ui,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),h,m;if(c)h=r/(o-r),m=o*r/(o-r);else if(a===ui)h=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hs)h=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ui,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),h,m;if(c)h=1/(o-r),m=o/(o-r);else if(a===ui)h=-2/(o-r),m=-(o+r)/(o-r);else if(a===Hs)h=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zr.prototype.isMatrix4=!0;var Dt=zr,Fn=new L,Oe=new Dt,dc=new L(0,0,0),pc=new L(1,1,1),hn=new L,Vi=new L,Ae=new L,Yo=new Dt,$o=new xe,en=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $o.setFromEuler(this),this.setFromQuaternion($o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mc=0,Zo=new L,On=new xe,Ze=new Dt,Hi=new L,ni=new L,gc=new L,xc=new xe,Ko=new L(1,0,0),Jo=new L(0,1,0),jo=new L(0,0,1),Qo={type:"added"},_c={type:"removed"},Bn={type:"childadded",child:null},as={type:"childremoved",child:null},nn=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new en,n=new xe,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new wt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(Ko,t)}rotateY(t){return this.rotateOnAxis(Jo,t)}rotateZ(t){return this.rotateOnAxis(jo,t)}translateOnAxis(t,e){return Zo.copy(t).applyQuaternion(this.quaternion),this.position.add(Zo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ko,t)}translateY(t){return this.translateOnAxis(Jo,t)}translateZ(t){return this.translateOnAxis(jo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ze.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hi.copy(t):Hi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ze.lookAt(ni,Hi,this.up):Ze.lookAt(Hi,ni,this.up),this.quaternion.setFromRotationMatrix(Ze),i&&(Ze.extractRotation(i.matrixWorld),On.setFromRotationMatrix(Ze),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qo),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_c),as.child=t,this.dispatchEvent(as),as.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ze.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ze.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ze),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qo),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,t,gc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,xc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),h=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),h.length>0&&(n.nodes=h)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Oa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function ls(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ot){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=ac(t,1),e=Pt(e,0,1),n=Pt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ls(o,r,t+1/3),this.g=ls(o,r,t),this.b=ls(o,r,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ot){let n=Oa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ot){return De.workingToColorSpace(fe.copy(this),t),Math.round(Pt(fe.r*255,0,255))*65536+Math.round(Pt(fe.g*255,0,255))*256+Math.round(Pt(fe.b*255,0,255))}getHexString(t=Ot){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(fe.copy(this),e);let n=fe.r,i=fe.g,r=fe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(fe.copy(this),e),t.r=fe.r,t.g=fe.g,t.b=fe.b,t}getStyle(t=Ot){De.workingToColorSpace(fe.copy(this),t);let e=fe.r,n=fe.g,i=fe.b;return t!==Ot?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Wi);let n=ns(fn.h,Wi.h,e),i=ns(fn.s,Wi.s,e),r=ns(fn.l,Wi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fe=new vt;vt.NAMES=Oa;var Be=new L,Ke=new L,cs=new L,Je=new L,zn=new L,kn=new L,ta=new L,us=new L,hs=new L,fs=new L,ds=new ke,ps=new ke,ms=new ke,mn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Be.subVectors(i,e),Ke.subVectors(n,e),cs.subVectors(t,e);let o=Be.dot(Be),a=Be.dot(Ke),c=Be.dot(cs),l=Ke.dot(Ke),u=Ke.dot(cs),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*u)*p,h=(o*u-a*c)*p;return r.set(1-d-h,h,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Je)===null?!1:Je.x>=0&&Je.y>=0&&Je.x+Je.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Je)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Je.x),c.addScaledVector(o,Je.y),c.addScaledVector(a,Je.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ds.setScalar(0),ps.setScalar(0),ms.setScalar(0),ds.fromBufferAttribute(t,e),ps.fromBufferAttribute(t,n),ms.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ds,r.x),o.addScaledVector(ps,r.y),o.addScaledVector(ms,r.z),o}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),Ke.subVectors(t,e),Be.cross(Ke).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),Be.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;zn.subVectors(i,n),kn.subVectors(r,n),us.subVectors(t,n);let c=zn.dot(us),l=kn.dot(us);if(c<=0&&l<=0)return e.copy(n);hs.subVectors(t,i);let u=zn.dot(hs),f=kn.dot(hs);if(u>=0&&f<=u)return e.copy(i);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(zn,o);fs.subVectors(t,r);let d=zn.dot(fs),h=kn.dot(fs);if(h>=0&&d<=h)return e.copy(r);let m=d*l-c*h;if(m<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(kn,a);let y=u*h-d*f;if(y<=0&&f-u>=0&&d-h>=0)return ta.subVectors(r,i),a=(f-u)/(f-u+(d-h)),e.copy(i).addScaledVector(ta,a);let _=1/(y+m+p);return o=m*_,a=p*_,e.copy(n).addScaledVector(zn,o).addScaledVector(kn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ge=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ze):ze.fromBufferAttribute(r,o),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xi.copy(n.boundingBox)),Xi.applyMatrix4(t.matrixWorld),this.union(Xi)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ii),qi.subVectors(this.max,ii),Gn.subVectors(t.a,ii),Vn.subVectors(t.b,ii),Hn.subVectors(t.c,ii),dn.subVectors(Vn,Gn),pn.subVectors(Hn,Vn),Tn.subVectors(Gn,Hn);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Tn.z,Tn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Tn.z,0,-Tn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Tn.y,Tn.x,0];return!gs(e,Gn,Vn,Hn,qi)||(e=[1,0,0,0,1,0,0,0,1],!gs(e,Gn,Vn,Hn,qi))?!1:(Yi.crossVectors(dn,pn),e=[Yi.x,Yi.y,Yi.z],gs(e,Gn,Vn,Hn,qi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},je=[new L,new L,new L,new L,new L,new L,new L,new L],ze=new L,Xi=new Ge,Gn=new L,Vn=new L,Hn=new L,dn=new L,pn=new L,Tn=new L,ii=new L,qi=new L,Yi=new L,wn=new L;function gs(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wn.fromArray(s,r);let a=i.x*Math.abs(wn.x)+i.y*Math.abs(wn.y)+i.z*Math.abs(wn.z),c=t.dot(wn),l=e.dot(wn),u=n.dot(wn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Zt=new L,$i=new ut,yc=0,de=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=ao,this.version=0,this._normalizationScale=t!==void 0?lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.applyMatrix3(t),this.setXY(e,$i.x,$i.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix3(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cc(t,this.array)}};var yr=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ft=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},bc=new Ge,ri=new L,xs=new L,rn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ri.subVectors(t,this.center);let e=ri.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ri,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ri.copy(t.center).add(xs)),this.expandByPoint(ri.copy(t.center).sub(xs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vc=0,Le=new Dt,_s=new nn,Wn=new L,Ee=new Ge,si=new Ge,se=new L,Nt=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ic(t)?br:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return _s.lookAt(t),_s.updateMatrix(),this.applyMatrix4(_s.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ee.setFromBufferAttribute(r),this.morphTargetsRelative?(se.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(se),se.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(se)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];si.setFromBufferAttribute(a),this.morphTargetsRelative?(se.addVectors(Ee.min,si.min),Ee.expandByPoint(se),se.addVectors(Ee.max,si.max),Ee.expandByPoint(se)):(Ee.expandByPoint(si.min),Ee.expandByPoint(si.max))}Ee.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)se.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(se));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)se.fromBufferAttribute(a,l),c&&(Wn.fromBufferAttribute(t,l),se.add(Wn)),i=Math.max(i,n.distanceToSquared(se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;let u=new L,f=new L,p=new L,d=new ut,h=new ut,m=new ut,y=new L,_=new L;function g(R,w,v){l[R]=l[w]=l[v]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,v),f.sub(u),p.sub(u),h.sub(d),m.sub(d);let M=1/(h.x*m.y-m.x*h.y);isFinite(M)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(p,-h.y).multiplyScalar(M),_.copy(p).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(M),a[R].add(y),a[w].add(y),a[v].add(y),c[R].add(_),c[w].add(_),c[v].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let v=b[R],M=v.start,D=v.count;for(let P=M,I=M+D;P<I;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new L,T=new L,A=new L,S=new L;function E(R){A.fromBufferAttribute(i,R),S.copy(A);let w=a[R];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),T.crossVectors(S,w);let M=T.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,M)}for(let R=0,w=n.count;R<w;++R)l[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,f=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let h=t.getX(p+0),m=t.getX(p+1),y=t.getX(p+2);i.fromBufferAttribute(e,h),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,y),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,h),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),a.add(u),c.add(u),l.add(u),n.setXYZ(h,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)se.fromBufferAttribute(t,e),se.normalize(),t.setXYZ(e,se.x,se.y,se.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),d=0,h=0;for(let m=0,y=c.length;m<y;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*u;for(let _=0;_<u;_++)p[h++]=l[d++]}return new de(p,u,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ys=new L,Mc=new L,Sc=new wt,vr=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ys.subVectors(n,e).cross(Mc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ys),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sc.getNormalMatrix(t),i=this.coplanarPoint(ys).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tc=0,mi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=va,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=Ta,this.blendEquation=Ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qe=new L,bs=new L,Zi=new L,Ki=new L,gi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qe.copy(this.origin).addScaledVector(this.direction,e),Qe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){bs.copy(t).add(e).multiplyScalar(.5),Zi.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(bs);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zi),a=Ki.dot(this.direction),c=-Ki.dot(Zi),l=Ki.lengthSq(),u=Math.abs(1-o*o),f,p,d,h;if(u>0)if(f=o*c-a,p=o*a-c,h=r*u,f>=0)if(p>=-h)if(p<=h){let m=1/u;f*=m,p*=m,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-h?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=h?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(bs).addScaledVector(Zi,p),d}intersectSphere(t,e){if(t.radius<0)return null;Qe.subVectors(t.center,this.origin);let n=Qe.dot(this.direction),i=Qe.dot(Qe)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qe)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,d=t.z-o.z,h=e.x-o.x,m=e.y-o.y,y=e.z-o.z,_=n.x-o.x,g=n.y-o.y,b=n.z-o.z,x=Math.abs(c),T=Math.abs(l),A=Math.abs(u),S,E,R,w,v,M,D,P,I,C,Z,pt;if(x>=T&&x>=A?(R=c,M=f,I=h,pt=_,c>=0?(S=l,E=u,w=p,v=d,D=m,P=y,C=g,Z=b):(S=u,E=l,w=d,v=p,D=y,P=m,C=b,Z=g)):T>=A?(R=l,M=p,I=m,pt=g,l>=0?(S=u,E=c,w=d,v=f,D=y,P=h,C=b,Z=_):(S=c,E=u,w=f,v=d,D=h,P=y,C=_,Z=b)):(R=u,M=d,I=y,pt=b,u>=0?(S=c,E=l,w=f,v=p,D=h,P=m,C=_,Z=g):(S=l,E=c,w=p,v=f,D=m,P=h,C=g,Z=_)),R===0)return null;let xt=S/R,dt=E/R,lt=1/R,At=w-xt*M,F=v-dt*M,G=D-xt*I,zt=P-dt*I,be=C-xt*pt,Ht=Z-dt*pt,$t=be*zt-Ht*G,Yt=At*Ht-F*be,le=G*F-zt*At;if(i){if($t<0||Yt<0||le<0)return null}else if(($t<0||Yt<0||le<0)&&($t>0||Yt>0||le>0))return null;let Fe=$t+Yt+le;if(Fe===0)return null;let ue=lt*($t*M+Yt*I+le*pt);return(Fe>0?ue<0:ue>0)?null:this.at(ue/Fe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=js,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ea=new Dt,An=new gi,Ji=new rn,na=new L,ji=new L,Qi=new L,tr=new L,vs=new L,er=new L,ia=new L,nr=new L,Bt=class extends nn{constructor(t=new Nt,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(vs.fromBufferAttribute(f,t),o?er.addScaledVector(vs,u):er.addScaledVector(vs.sub(e),u))}e.add(er)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),An.copy(t.ray).recast(t.near),!(Ji.containsPoint(An.origin)===!1&&(An.intersectSphere(Ji,na)===null||An.origin.distanceToSquared(na)>(t.far-t.near)**2))&&(ea.copy(r).invert(),An.copy(t.ray).applyMatrix4(ea),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,An)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,m=p.length;h<m;h++){let y=p[h],_=o[y.materialIndex],g=Math.max(y.start,d.start),b=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let x=g,T=b;x<T;x+=3){let A=a.getX(x),S=a.getX(x+1),E=a.getX(x+2);i=ir(this,_,t,n,l,u,f,A,S,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let h=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let y=h,_=m;y<_;y+=3){let g=a.getX(y),b=a.getX(y+1),x=a.getX(y+2);i=ir(this,o,t,n,l,u,f,g,b,x),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let h=0,m=p.length;h<m;h++){let y=p[h],_=o[y.materialIndex],g=Math.max(y.start,d.start),b=Math.min(c.count,Math.min(y.start+y.count,d.start+d.count));for(let x=g,T=b;x<T;x+=3){let A=x,S=x+1,E=x+2;i=ir(this,_,t,n,l,u,f,A,S,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let h=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let y=h,_=m;y<_;y+=3){let g=y,b=y+1,x=y+2;i=ir(this,o,t,n,l,u,f,g,b,x),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function wc(s,t,e,n,i,r,o,a){let c;if(t.side===kr?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ei,a),c===null)return null;nr.copy(a),nr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(nr);return l<e.near||l>e.far?null:{distance:l,point:nr.clone(),object:s}}function ir(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ji),s.getVertexPosition(c,Qi),s.getVertexPosition(l,tr);let u=wc(s,t,e,n,ji,Qi,tr,ia);if(u){let f=new L;mn.getBarycoord(ia,ji,Qi,tr,f),i&&(u.uv=mn.getInterpolatedAttribute(i,a,c,l,f,new ut)),r&&(u.uv1=mn.getInterpolatedAttribute(r,a,c,l,f,new ut)),o&&(u.normal=mn.getInterpolatedAttribute(o,a,c,l,f,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};mn.getNormal(ji,Qi,tr,p.normal),u.face=p,u.barycoord=f}return u}var oi=new ke,ra=new ke,sa=new ke,Ac=new ke,oa=new Dt,rr=new L,Ms=new rn,aa=new Dt,Ss=new gi,xi=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ns,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rr),this.boundingSphere.expandByPoint(rr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(i),t.ray.intersectsSphere(Ms)!==!1&&(aa.copy(i).invert(),Ss.copy(t.ray).applyMatrix4(aa),!(this.boundingBox!==null&&Ss.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ns?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ea?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ra.fromBufferAttribute(i.attributes.skinIndex,t),sa.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(oi.copy(e),e.set(0,0,0,0)):(oi.set(e.x,e.y,e.z,1),e.set(0,0,0)),oi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=sa.getComponent(r);if(o!==0){let a=ra.getComponent(r);oa.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ac.copy(oi).applyMatrix4(oa),o)}}return e.isVector4&&(e.w=oi.w),e.applyMatrix4(this.bindMatrixInverse)}};var Mr=class extends We{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Fs,u=Fs,f,p){super(null,o,a,c,l,u,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xn=new Dt,la=new Dt,sr=[],ca=new Ge,Ec=new Dt,ai=new Bt,li=new rn,Zn=class extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ec)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),ca.copy(t.boundingBox).applyMatrix4(Xn),this.boundingBox.union(ca)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),li.copy(t.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(li)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ai.geometry=this.geometry,ai.material=this.material,ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),li.copy(this.boundingSphere),li.applyMatrix4(n),t.ray.intersectsSphere(li)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xn),la.multiplyMatrices(n,Xn),ai.matrixWorld=la,ai.raycast(t,sr);for(let o=0,a=sr.length;o<a;o++){let c=sr[o];c.instanceId=r,c.object=this,e.push(c)}sr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,La,ao));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Re=class extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var te=class s extends Nt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,d=0;h("z","y","x",-1,-1,n,e,t,o,r,0),h("z","y","x",1,-1,n,e,-t,o,r,1),h("x","z","y",1,1,t,n,e,i,o,2),h("x","z","y",1,-1,t,n,-e,i,o,3),h("x","y","z",1,-1,t,e,n,i,r,4),h("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function h(m,y,_,g,b,x,T,A,S,E,R){let w=x/S,v=T/E,M=x/2,D=T/2,P=A/2,I=S+1,C=E+1,Z=0,pt=0,xt=new L;for(let dt=0;dt<C;dt++){let lt=dt*v-D;for(let At=0;At<I;At++){let F=At*w-M;xt[m]=F*g,xt[y]=lt*b,xt[_]=P,l.push(xt.x,xt.y,xt.z),xt[m]=0,xt[y]=0,xt[_]=A>0?1:-1,u.push(xt.x,xt.y,xt.z),f.push(At/S),f.push(1-dt/E),Z+=1}}for(let dt=0;dt<E;dt++)for(let lt=0;lt<S;lt++){let At=p+lt+I*dt,F=p+lt+I*(dt+1),G=p+(lt+1)+I*(dt+1),zt=p+(lt+1)+I*dt;c.push(At,F,zt),c.push(F,G,zt),pt+=6}a.addGroup(d,pt,R),d+=pt,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ee=class s extends Nt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],p=[],d=[],h=0,m=[],y=n/2,_=0;g(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(d,2));function g(){let x=new L,T=new L,A=0,S=(e-t)/n;for(let E=0;E<=r;E++){let R=[],w=E/r,v=w*(e-t)+t;for(let M=0;M<=i;M++){let D=M/i,P=D*c+a,I=Math.sin(P),C=Math.cos(P);T.x=v*I,T.y=-w*n+y,T.z=v*C,f.push(T.x,T.y,T.z),x.set(I,S,C).normalize(),p.push(x.x,x.y,x.z),d.push(D,1-w),R.push(h++)}m.push(R)}for(let E=0;E<i;E++)for(let R=0;R<r;R++){let w=m[R][E],v=m[R+1][E],M=m[R+1][E+1],D=m[R][E+1];(t>0||R!==0)&&(u.push(w,v,D),A+=3),(e>0||R!==r-1)&&(u.push(v,M,D),A+=3)}l.addGroup(_,A,0),_+=A}function b(x){let T=h,A=new ut,S=new L,E=0,R=x===!0?t:e,w=x===!0?1:-1;for(let M=1;M<=i;M++)f.push(0,y*w,0),p.push(0,w,0),d.push(.5,.5),h++;let v=h;for(let M=0;M<=i;M++){let P=M/i*c+a,I=Math.cos(P),C=Math.sin(P);S.x=R*C,S.y=y*w,S.z=R*I,f.push(S.x,S.y,S.z),p.push(0,w,0),A.x=I*.5+.5,A.y=C*.5*w+.5,d.push(A.x,A.y),h++}for(let M=0;M<i;M++){let D=T+M,P=v+M;x===!0?u.push(P,P+1,D):u.push(P+1,P,D),E+=3}l.addGroup(_,E,x===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ce=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],p=n[i+1]-u,d=(o-u)/p;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ut:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new Dt;for(let d=0;d<=t;d++){let h=d/t;i[d]=this.getTangentAt(h,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(Pt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,h))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Pt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let h=1;h<=t;h++)r[h].applyMatrix4(c.makeRotationAxis(i[h],d*h)),o[h].crossVectors(i[h],r[h])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kn=class extends Ce{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*f+this.aX,l=p*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sr=class extends Kn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function co(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,d*=u,i(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ua=new L,ha=new L,Ts=new co,ws=new co,As=new co,Tr=class extends Ce{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(ha.subVectors(i[0],i[1]).add(i[0]),l=ha);let f=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ua.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,h=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d);m<1e-4&&(m=1),h<1e-4&&(h=m),y<1e-4&&(y=m),Ts.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,h,m,y),ws.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,h,m,y),As.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,h,m,y)}else this.curveType==="catmullrom"&&(Ts.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),ws.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),As.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(Ts.calc(c),ws.calc(c),As.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fa(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Rc(s,t){let e=1-s;return e*e*t}function Cc(s,t){return 2*(1-s)*s*t}function Pc(s,t){return s*s*t}function fi(s,t,e,n){return Rc(s,t)+Cc(s,e)+Pc(s,n)}function Ic(s,t){let e=1-s;return e*e*e*t}function Lc(s,t){let e=1-s;return 3*e*e*s*t}function Dc(s,t){return 3*(1-s)*s*s*t}function Nc(s,t){return s*s*s*t}function di(s,t,e,n,i){return Ic(s,t)+Lc(s,e)+Dc(s,n)+Nc(s,i)}var _i=class extends Ce{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(di(t,i.x,r.x,o.x,a.x),di(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends Ce{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(di(t,i.x,r.x,o.x,a.x),di(t,i.y,r.y,o.y,a.y),di(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yi=class extends Ce{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends Ce{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bi=class extends Ce{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fi(t,i.x,r.x,o.x),fi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Ce{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fi(t,i.x,r.x,o.x),fi(t,i.y,r.y,o.y),fi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vi=class extends Ce{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(fa(a,c.x,l.x,u.x,f.x),fa(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},Xs=Object.freeze({__proto__:null,ArcCurve:Sr,CatmullRomCurve3:Tr,CubicBezierCurve:_i,CubicBezierCurve3:wr,EllipseCurve:Kn,LineCurve:yi,LineCurve3:Ar,QuadraticBezierCurve:bi,QuadraticBezierCurve3:Er,SplineCurve:vi}),Rr=class extends Ce{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Xs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Mi=class extends Rr{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yi(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new bi(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new _i(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Kn(t,e,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sn=class extends Mi{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Mi().fromJSON(i))}return this}};function Uc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ba(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=kc(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let u=a,f=c;for(let p=e;p<i;p+=e){let d=s[p],h=s[p+1];d<a&&(a=d),h<c&&(c=h),d>u&&(u=d),h>f&&(f=h)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Si(r,o,e,a,c,l,0),o}function Ba(s,t,e,n,i){let r;if(i===Jc(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=da(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=da(o/n|0,s[o],s[o+1],r);return r&&Jn(r,r.next)&&(wi(r),r=r.next),r}function Cn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Jn(e,e.next)||Vt(e.prev,e,e.next)===0)){if(wi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Si(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Xc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Oc(s,n,i,r):Fc(s)){t.push(c.i,s.i,l.i),wi(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Bc(Cn(s),t),Si(s,t,e,n,i,r,2)):o===2&&zc(s,t,e,n,i,r):Si(Cn(s),t,e,n,i,r,1);break}}}function Fc(s){let t=s.prev,e=s,n=s.next;if(Vt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,r,o),f=Math.min(a,c,l),p=Math.max(i,r,o),d=Math.max(a,c,l),h=n.next;for(;h!==t;){if(h.x>=u&&h.x<=p&&h.y>=f&&h.y<=d&&hi(i,a,r,c,o,l,h.x,h.y)&&Vt(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Oc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Vt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,p=o.y,d=Math.min(a,c,l),h=Math.min(u,f,p),m=Math.max(a,c,l),y=Math.max(u,f,p),_=qs(d,h,t,e,n),g=qs(m,y,t,e,n),b=s.prevZ,x=s.nextZ;for(;b&&b.z>=_&&x&&x.z<=g;){if(b.x>=d&&b.x<=m&&b.y>=h&&b.y<=y&&b!==i&&b!==o&&hi(a,u,c,f,l,p,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=m&&x.y>=h&&x.y<=y&&x!==i&&x!==o&&hi(a,u,c,f,l,p,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=_;){if(b.x>=d&&b.x<=m&&b.y>=h&&b.y<=y&&b!==i&&b!==o&&hi(a,u,c,f,l,p,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=g;){if(x.x>=d&&x.x<=m&&x.y>=h&&x.y<=y&&x!==i&&x!==o&&hi(a,u,c,f,l,p,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Jn(n,i)&&ka(n,e,e.next,i)&&Ti(n,i)&&Ti(i,n)&&(t.push(n.i,e.i,i.i),wi(e),wi(e.next),e=s=i),e=e.next}while(e!==s);return Cn(e)}function zc(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$c(o,a)){let c=Ga(o,a);o=Cn(o,o.next),c=Cn(c,c.next),Si(o,t,e,n,i,r,0),Si(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function kc(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ba(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Yc(l))}i.sort(Gc);for(let r=0;r<i.length;r++)e=Vc(i[r],e);return e}function Gc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Vc(s,t){let e=Hc(s,t);if(!e)return t;let n=Ga(e,s);return Cn(n,n.next),Cn(e,e.next)}function Hc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Jn(s,e))return e;do{if(Jn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&za(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Ti(e,s)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Wc(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Wc(s,t){return Vt(s.prev,s,t.prev)<0&&Vt(t.next,s,s.next)<0}function Xc(s,t,e,n){let i=s;do i.z===0&&(i.z=qs(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qc(i)}function qc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function qs(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Yc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function za(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function hi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&za(s,t,e,n,i,r,o,a)}function $c(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zc(s,t)&&(Ti(s,t)&&Ti(t,s)&&Kc(s,t)&&(Vt(s.prev,s,t.prev)||Vt(s,t.prev,t))||Jn(s,t)&&Vt(s.prev,s,s.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Jn(s,t){return s.x===t.x&&s.y===t.y}function ka(s,t,e,n){let i=ar(Vt(s,t,e)),r=ar(Vt(s,t,n)),o=ar(Vt(e,n,s)),a=ar(Vt(e,n,t));return!!(i!==r&&o!==a||i===0&&or(s,e,t)||r===0&&or(s,n,t)||o===0&&or(e,s,n)||a===0&&or(e,t,n))}function or(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ar(s){return s>0?1:s<0?-1:0}function Zc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ka(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ti(s,t){return Vt(s.prev,s,s.next)<0?Vt(s,t,s.next)>=0&&Vt(s,s.prev,t)>=0:Vt(s,t,s.prev)<0||Vt(s,s.next,t)<0}function Kc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ga(s,t){let e=Ys(s.i,s.x,s.y),n=Ys(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function da(s,t,e,n){let i=Ys(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ys(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jc(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var $s=class{static triangulate(t,e,n=2){return Uc(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];pa(t),ma(n,t);let o=t.length;e.forEach(pa);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ma(n,e[c]);let a=$s.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pa(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ma(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var xn=class s extends Nt{constructor(t=new sn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:jc,b,x=!1,T,A,S,E;if(_){b=_.getSpacedPoints(u),x=!0,p=!1;let H=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(u,H),A=new L,S=new L,E=new L}p||(y=0,d=0,h=0,m=0);let R=a.extractPoints(l),w=R.shape,v=R.holes;if(!En.isClockWise(w)){w=w.reverse();for(let H=0,at=v.length;H<at;H++){let ot=v[H];En.isClockWise(ot)&&(v[H]=ot.reverse())}}function D(H){let ot=10000000000000001e-36,_t=H[0];for(let mt=1;mt<=H.length;mt++){let Q=mt%H.length,Et=H[Q],B=Et.x-_t.x,z=Et.y-_t.y,U=B*B+z*z,N=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(_t.x),Math.abs(_t.y)),k=ot*N*N;if(U<=k){H.splice(Q,1),mt--;continue}_t=Et}}D(w),v.forEach(D);let P=v.length,I=w;for(let H=0;H<P;H++){let at=v[H];w=w.concat(at)}function C(H,at,ot){return at||Gt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(at,ot)}let Z=w.length;function pt(H,at,ot){let _t,mt,Q,Et=H.x-at.x,B=H.y-at.y,z=ot.x-H.x,U=ot.y-H.y,N=Et*Et+B*B,k=Et*U-B*z;if(Math.abs(k)>Number.EPSILON){let O=Math.sqrt(N),V=Math.sqrt(z*z+U*U),W=at.x-B/O,X=at.y+Et/O,q=ot.x-U/V,K=ot.y+z/V,J=((q-W)*U-(K-X)*z)/(Et*U-B*z);_t=W+Et*J-H.x,mt=X+B*J-H.y;let ct=_t*_t+mt*mt;if(ct<=2)return new ut(_t,mt);Q=Math.sqrt(ct/2)}else{let O=!1;Et>Number.EPSILON?z>Number.EPSILON&&(O=!0):Et<-Number.EPSILON?z<-Number.EPSILON&&(O=!0):Math.sign(B)===Math.sign(U)&&(O=!0),O?(_t=-B,mt=Et,Q=Math.sqrt(N)):(_t=Et,mt=B,Q=Math.sqrt(N/2))}return new ut(_t/Q,mt/Q)}let xt=[];for(let H=0,at=I.length,ot=at-1,_t=H+1;H<at;H++,ot++,_t++)ot===at&&(ot=0),_t===at&&(_t=0),xt[H]=pt(I[H],I[ot],I[_t]);let dt=[],lt,At=xt.concat();for(let H=0,at=P;H<at;H++){let ot=v[H];lt=[];for(let _t=0,mt=ot.length,Q=mt-1,Et=_t+1;_t<mt;_t++,Q++,Et++)Q===mt&&(Q=0),Et===mt&&(Et=0),lt[_t]=pt(ot[_t],ot[Q],ot[Et]);dt.push(lt),At=At.concat(lt)}let F;if(y===0)F=En.triangulateShape(I,v);else{let H=[],at=[];for(let ot=0;ot<y;ot++){let _t=ot/y,mt=d*Math.cos(_t*Math.PI/2),Q=h*Math.sin(_t*Math.PI/2)+m;for(let Et=0,B=I.length;Et<B;Et++){let z=C(I[Et],xt[Et],Q);Yt(z.x,z.y,-mt),_t===0&&H.push(z)}for(let Et=0,B=P;Et<B;Et++){let z=v[Et];lt=dt[Et];let U=[];for(let N=0,k=z.length;N<k;N++){let O=C(z[N],lt[N],Q);Yt(O.x,O.y,-mt),_t===0&&U.push(O)}_t===0&&at.push(U)}}F=En.triangulateShape(H,at)}let G=F.length,zt=h+m;for(let H=0;H<Z;H++){let at=p?C(w[H],At[H],zt):w[H];x?(S.copy(T.normals[0]).multiplyScalar(at.x),A.copy(T.binormals[0]).multiplyScalar(at.y),E.copy(b[0]).add(S).add(A),Yt(E.x,E.y,E.z)):Yt(at.x,at.y,0)}for(let H=1;H<=u;H++)for(let at=0;at<Z;at++){let ot=p?C(w[at],At[at],zt):w[at];x?(S.copy(T.normals[H]).multiplyScalar(ot.x),A.copy(T.binormals[H]).multiplyScalar(ot.y),E.copy(b[H]).add(S).add(A),Yt(E.x,E.y,E.z)):Yt(ot.x,ot.y,f/u*H)}for(let H=y-1;H>=0;H--){let at=H/y,ot=d*Math.cos(at*Math.PI/2),_t=h*Math.sin(at*Math.PI/2)+m;for(let mt=0,Q=I.length;mt<Q;mt++){let Et=C(I[mt],xt[mt],_t);Yt(Et.x,Et.y,f+ot)}for(let mt=0,Q=v.length;mt<Q;mt++){let Et=v[mt];lt=dt[mt];for(let B=0,z=Et.length;B<z;B++){let U=C(Et[B],lt[B],_t);x?Yt(U.x,U.y+b[u-1].y,b[u-1].x+ot):Yt(U.x,U.y,f+ot)}}}be(),Ht();function be(){let H=i.length/3;if(p){let at=0,ot=Z*at;for(let _t=0;_t<G;_t++){let mt=F[_t];le(mt[2]+ot,mt[1]+ot,mt[0]+ot)}at=u+y*2,ot=Z*at;for(let _t=0;_t<G;_t++){let mt=F[_t];le(mt[0]+ot,mt[1]+ot,mt[2]+ot)}}else{for(let at=0;at<G;at++){let ot=F[at];le(ot[2],ot[1],ot[0])}for(let at=0;at<G;at++){let ot=F[at];le(ot[0]+Z*u,ot[1]+Z*u,ot[2]+Z*u)}}n.addGroup(H,i.length/3-H,0)}function Ht(){let H=i.length/3,at=0;$t(I,at),at+=I.length;for(let ot=0,_t=v.length;ot<_t;ot++){let mt=v[ot];$t(mt,at),at+=mt.length}n.addGroup(H,i.length/3-H,1)}function $t(H,at){let ot=H.length;for(;--ot>=0;){let _t=ot,mt=ot-1;mt<0&&(mt=H.length-1);for(let Q=0,Et=u+y*2;Q<Et;Q++){let B=Z*Q,z=Z*(Q+1),U=at+_t+B,N=at+mt+B,k=at+mt+z,O=at+_t+z;Fe(U,N,k,O)}}}function Yt(H,at,ot){c.push(H),c.push(at),c.push(ot)}function le(H,at,ot){ue(H),ue(at),ue(ot);let _t=i.length/3,mt=g.generateTopUV(n,i,_t-3,_t-2,_t-1);Te(mt[0]),Te(mt[1]),Te(mt[2])}function Fe(H,at,ot,_t){ue(H),ue(at),ue(_t),ue(at),ue(ot),ue(_t);let mt=i.length/3,Q=g.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);Te(Q[0]),Te(Q[1]),Te(Q[3]),Te(Q[1]),Te(Q[2]),Te(Q[3])}function ue(H){i.push(c[H*3+0]),i.push(c[H*3+1]),i.push(c[H*3+2])}function Te(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xs[i.type]().fromJSON(i)),new s(n,t.options)}},jc={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new ut(r,o),new ut(a,c),new ut(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[i*3],d=t[i*3+1],h=t[i*3+2],m=t[r*3],y=t[r*3+1],_=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-f),new ut(p,1-h),new ut(m,1-_)]:[new ut(a,1-c),new ut(u,1-f),new ut(d,1-h),new ut(y,1-_)]}};function Qc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jt=class s extends Nt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=t/a,p=e/c,d=[],h=[],m=[],y=[];for(let _=0;_<u;_++){let g=_*p-o;for(let b=0;b<l;b++){let x=b*f-r;h.push(x,-g,0),m.push(0,0,1),y.push(b/a),y.push(1-_/c)}}for(let _=0;_<c;_++)for(let g=0;g<a;g++){let b=g+l*_,x=g+l*(_+1),T=g+1+l*(_+1),A=g+1+l*_;d.push(b,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(m,3)),this.setAttribute("uv",new ft(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Va(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ga(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ga(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function _e(s){let t={};for(let e=0;e<s.length;e++){let n=Va(s[e]);for(let i in n)t[i]=n[i]}return t}function ga(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var ne=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function lr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var _n=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cr=class extends _n{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zs:r=t,a=2*e-n;break;case ks:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zs:o=t,c=2*n-e;break;case ks:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,h=(n-e)/(i-e),m=h*h,y=m*h,_=-p*y+2*p*m-p*h,g=(1+p)*y+(-1.5-2*p)*m+(-.5+p)*h+1,b=(-1-d)*y+(1.5+d)*m+.5*h,x=d*y-d*m;for(let T=0;T!==a;++T)r[T]=_*o[u+T]+g*o[l+T]+b*o[c+T]+x*o[f+T];return r}},Pr=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*u;return r}},Ir=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Lr=class extends _n{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let h=(n-e)/(i-e),m=1-h;for(let y=0;y!==a;++y)r[y]=o[l+y]*m+o[c+y]*h;return r}let p=a*2,d=t-1;for(let h=0;h!==a;++h){let m=o[l+h],y=o[c+h],_=d*p+h*2,g=f[_],b=f[_+1],x=t*p+h*2,T=u[x],A=u[x+1],S=eu(n,e,g,T,i);r[h]=Ha(S,m,b,A,y)}return r}};function Ha(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function tu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function eu(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Ha(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=tu(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Pe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qn(e,this.TimeBufferType),this.values=qn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qn(t.times,Array),values:qn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),lr(t.settings)&&(n.settings={inTangents:qn(t.settings.inTangents,Array),outTangents:qn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pi:e=this.InterpolantFactoryMethodDiscrete;break;case pr:e=this.InterpolantFactoryMethodLinear;break;case cr:e=this.InterpolantFactoryMethodSmooth;break;case Os:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pi;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return Os}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;lr(this.settings)&&(xa(this.settings.inTangents,t),xa(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;lr(this.settings)&&(_a(this.settings.inTangents,t),_a(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&rc(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===cr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,p=f-n,d=f+n;for(let h=0;h!==n;++h){let m=e[f+h];if(m!==e[p+h]||m!==e[d+h]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,lr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function _a(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pe.prototype.ValueTypeName="";Pe.prototype.TimeBufferType=Float32Array;Pe.prototype.ValueBufferType=Float32Array;Pe.prototype.DefaultInterpolation=pr;var yn=class extends Pe{constructor(t,e,n){super(t,e,n)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=pi;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Dr.prototype.ValueTypeName="color";var Nr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Nr.prototype.ValueTypeName="number";var Ur=class extends _n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)xe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ai=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ur(this.times,this.values,this.getValueSize(),t)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var bn=class extends Pe{constructor(t,e,n){super(t,e,n)}};bn.prototype.ValueTypeName="string";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=pi;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}};Fr.prototype.ValueTypeName="vector";var Or=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],h=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wa=new Or,Br=class{constructor(t){this.manager=t!==void 0?t:Wa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo="\\[\\]\\.:\\/",nu=new RegExp("["+uo+"]","g"),ho="[^"+uo+"]",iu="[^"+uo.replace("\\.","")+"]",ru=/((?:WC+[\/:])*)/.source.replace("WC",ho),su=/(WCOD+)?/.source.replace("WCOD",iu),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ho),au=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ho),lu=new RegExp("^"+ru+su+ou+au+"$"),cu=["material","materials","bones","map"],Zs=class{constructor(t,e,n){let i=n||kt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(t){let e=lu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Zs;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gd=new Float32Array(1);var xo=class xo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};xo.prototype.isMatrix2=!0;var Ks=xo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pu=`#ifdef USE_IRIDESCENCE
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
#endif`,Iu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ku=`#define PI 3.141592653589793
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
} // validated`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ih=`#ifdef USE_GRADIENTMAP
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
}`,rh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ah=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dh=`PhysicalMaterial material;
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
#endif`,ph=`uniform sampler2D dfgLUT;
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
}`,mh=`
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
#endif`,gh=`#if defined( RE_IndirectDiffuse )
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_h=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Th=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ah=`#if defined( USE_POINTS_UV )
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
#endif`,Eh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ch=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ph=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ih=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lh=`#ifdef USE_MORPHTARGETS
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
#endif`,Dh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zh=`#ifdef USE_NORMALMAP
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
#endif`,kh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$h=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ef=`float getShadowMask() {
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
}`,nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform float backgroundBlurriness;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define NORMAL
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
}`,zf=`#define PHONG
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
}`,kf=`#define PHONG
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
}`,Gf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,Hf=`#define TOON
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
}`,Wf=`#define TOON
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
}`,Xf=`uniform float size;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,$f=`uniform vec3 color;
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
}`,Zf=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:xu,alphahash_pars_fragment:_u,alphamap_fragment:yu,alphamap_pars_fragment:bu,alphatest_fragment:vu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:Tu,batching_pars_vertex:wu,batching_vertex:Au,begin_vertex:Eu,beginnormal_vertex:Ru,bsdfs:Cu,iridescence_fragment:Pu,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Uu,color_fragment:Fu,color_pars_fragment:Ou,color_pars_vertex:Bu,color_vertex:zu,common:ku,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Vu,displacementmap_vertex:Hu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:Yu,envmap_fragment:$u,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Ku,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:lh,envmap_vertex:ju,fog_vertex:Qu,fog_pars_vertex:th,fog_fragment:eh,fog_pars_fragment:nh,gradientmap_pars_fragment:ih,lightmap_pars_fragment:rh,lights_lambert_fragment:sh,lights_lambert_pars_fragment:oh,lights_pars_begin:ah,lights_toon_fragment:ch,lights_toon_pars_fragment:uh,lights_phong_fragment:hh,lights_phong_pars_fragment:fh,lights_physical_fragment:dh,lights_physical_pars_fragment:ph,lights_fragment_begin:mh,lights_fragment_maps:gh,lights_fragment_end:xh,lightprobes_pars_fragment:_h,logdepthbuf_fragment:yh,logdepthbuf_pars_fragment:bh,logdepthbuf_pars_vertex:vh,logdepthbuf_vertex:Mh,map_fragment:Sh,map_pars_fragment:Th,map_particle_fragment:wh,map_particle_pars_fragment:Ah,metalnessmap_fragment:Eh,metalnessmap_pars_fragment:Rh,morphinstance_vertex:Ch,morphcolor_vertex:Ph,morphnormal_vertex:Ih,morphtarget_pars_vertex:Lh,morphtarget_vertex:Dh,normal_fragment_begin:Nh,normal_fragment_maps:Uh,normal_pars_fragment:Fh,normal_pars_vertex:Oh,normal_vertex:Bh,normalmap_pars_fragment:zh,clearcoat_normal_fragment_begin:kh,clearcoat_normal_fragment_maps:Gh,clearcoat_pars_fragment:Vh,iridescence_pars_fragment:Hh,opaque_fragment:Wh,packing:Xh,premultiplied_alpha_fragment:qh,project_vertex:Yh,dithering_fragment:$h,dithering_pars_fragment:Zh,roughnessmap_fragment:Kh,roughnessmap_pars_fragment:Jh,shadowmap_pars_fragment:jh,shadowmap_pars_vertex:Qh,shadowmap_vertex:tf,shadowmask_pars_fragment:ef,skinbase_vertex:nf,skinning_pars_vertex:rf,skinning_vertex:sf,skinnormal_vertex:of,specularmap_fragment:af,specularmap_pars_fragment:lf,tonemapping_fragment:cf,tonemapping_pars_fragment:uf,transmission_fragment:hf,transmission_pars_fragment:ff,uv_pars_fragment:df,uv_pars_vertex:pf,uv_vertex:mf,worldpos_vertex:gf,background_vert:xf,background_frag:_f,backgroundCube_vert:yf,backgroundCube_frag:bf,cube_vert:vf,cube_frag:Mf,depth_vert:Sf,depth_frag:Tf,distance_vert:wf,distance_frag:Af,equirect_vert:Ef,equirect_frag:Rf,linedashed_vert:Cf,linedashed_frag:Pf,meshbasic_vert:If,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:Nf,meshmatcap_vert:Uf,meshmatcap_frag:Ff,meshnormal_vert:Of,meshnormal_frag:Bf,meshphong_vert:zf,meshphong_frag:kf,meshphysical_vert:Gf,meshphysical_frag:Vf,meshtoon_vert:Hf,meshtoon_frag:Wf,points_vert:Xf,points_frag:qf,shadow_vert:Yf,shadow_frag:$f,sprite_vert:Zf,sprite_frag:Kf},st={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Xa={basic:{uniforms:_e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:_e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:_e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:_e([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:_e([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new vt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:_e([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:_e([st.points,st.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:_e([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:_e([st.common,st.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:_e([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:_e([st.sprite,st.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:_e([st.common,st.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:_e([st.lights,st.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Xa.physical={uniforms:_e([Xa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Jf=new wt;Jf.set(-1,0,0,0,1,0,0,0,1);var __={[Qs]:"LINEAR_TONE_MAPPING",[to]:"REINHARD_TONE_MAPPING",[eo]:"CINEON_TONE_MAPPING",[no]:"ACES_FILMIC_TONE_MAPPING",[ro]:"AGX_TONE_MAPPING",[so]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};var y_=new Float32Array(16),b_=new Float32Array(9),v_=new Float32Array(4);var M_={[Qs]:"Linear",[to]:"Reinhard",[eo]:"Cineon",[no]:"ACESFilmic",[ro]:"AgX",[so]:"Neutral",[io]:"Custom"};var S_={[ya]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};var T_={[Ra]:"ENVMAP_MODE_REFRACTION"};var w_={[js]:"ENVMAP_BLENDING_MULTIPLY",[wa]:"ENVMAP_BLENDING_MIX",[Aa]:"ENVMAP_BLENDING_ADD"};var jf=new wt;jf.set(-1,0,0,0,1,0,0,0,1);var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Xe(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Nt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<s.length;++u){let f=s[u],p=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[h].length!==s[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(e){let u=0,f=[];for(let p=0;p<s.length;++p){let d=s[p].index;for(let h=0;h<d.count;++h)f.push(d.getX(h)+u);u+=s[p].attributes.position.count}c.setIndex(f)}for(let u in r){let f=qa(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let m=0;m<o[u].length;++m)d.push(o[u][m][p]);let h=qa(d);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(h)}}}return c}function qa(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new de(o,e,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let p=0,d=u.count;p<d;p++)for(let h=0;h<e;h++){let m=u.getComponent(p,h);a.setComponent(p+f,h,m)}}else o.set(u.array,c);c+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var Qf="summer";function Ja(s){Qf=s}var vn=new Map,td=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],ed=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function ja(s,t=!1){for(let e of td)vn.has(e)||vn.set(e,await s(e));if(t)for(let e of ed)vn.has(e)||vn.set(e,await s(e))}function nd(s){let t=vn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var Ya=new Map;function ht(s,t={}){let e=JSON.stringify([new vt(s).getHex(),t]),n=Ya.get(e);return n||(n=new ne({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?nd(t.map):null,side:t.side??Ei}),t.map&&vn.has(t.map+"_nor")&&(n.normalMap=vn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new vt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Ya.set(e,n)),n}var jt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Xt(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Re(i);r.colorSpace=Ot,n.repeat&&(r.wrapS=r.wrapT=ge);let o=new ne({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new vt(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function ie(s,t,e,n){let i=qt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,c=6+i()*t*.18,l=4+i()*e*.12,u=s.createRadialGradient(o,a,0,o,a,Math.max(c,l)),f=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${f})`),u.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(o,a,c,l,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),c=1+i()*3,l=s.createLinearGradient(0,0,0,a);l.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),l.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=l,s.fillRect(o,0,c,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,c=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let l=0;l<6+i()*14;l++)c+=(i()-.5)*1.2,o+=Math.cos(c)*(3+i()*6),a+=Math.sin(c)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,c=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,c,c*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,c=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,c,c*.7,i()*3,0,7),s.fill(),i()<.5){let l=s.createLinearGradient(0,a,0,a+12+i()*30);l.addColorStop(0,"rgba(120,60,30,.25)"),l.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=l,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Hr(s="#77736d"){return _o("wa"+s,()=>Xt(512,512,(t,e,n)=>{let i=vn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=qt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);ie(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,c=r()*n,l=20+r()*60,u=t.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(a-l,c-l,2*l,2*l)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function Qa(s="#6d7678"){return _o("ps"+s,()=>Xt(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),tl(t,e,n,600,.06,13),ie(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var $a=new Map;function _o(s,t,e=!1){let n=$a.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),$a.set(s,n)),n}function tl(s,t,e,n,i,r){let o=qt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function el(s,t=8,e={}){return _o("sd"+s+t+e.roof,()=>Xt(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let c=0;c<i;c+=o){let l=e.roof?n.createLinearGradient(0,c,0,c+o):n.createLinearGradient(c,0,c+o,0);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(.5,"rgba(0,0,0,.14)"),l.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=l,e.roof?n.fillRect(0,c,i,o):n.fillRect(c,0,o,r)}let a=qt(s.length*7+t);for(let c=0;c<10;c++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);tl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let c=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(c,a()*r*.5,i/4,r*.5)}ie(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var Za=new Map;function on(s="#bdbab3",t=!0){let e=s+t,n=Za.get(e);if(!n){let i=qt(7);n=Xt(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let c=0;c<5e3;c++){let l=i();r.fillStyle=l<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let c=0;c<8;c++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),ie(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let c=0;c<60;c++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),Za.set(e,n)}return n}var I_=new L(0,1,0);function qt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Ci=[],Wr=[],Xr=!0;function yo(s){Xr=s}var Vr=null;var Qn=s=>Vr?Vr.ax-s:s,ti=s=>Vr?Vr.az-s:s;function an(s,t,e,n,i){s=Qn(s),e=Qn(e),t=ti(t),n=ti(n),Xr&&Ci.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function nl(s,t,e,n,i,r){s=Qn(s),t=Qn(t),e=ti(e),n=ti(n),Xr&&Ci.push({x0:Math.min(s,t),z0:e,x1:Math.max(s,t),z1:n,y0:i,y1:r,axis:1})}function ei(s,t,e,n,i,r){s=Qn(s),e=Qn(e),t=ti(t),n=ti(n),Xr&&Wr.push({x:(s+e)/2,z:(t+n)/2,w:Math.abs(e-s)/2,d:Math.abs(n-t)/2,y0:i,y1:r})}function qr(s,t,e){if(!e.length)return;let n=Xe(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new ft(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Bt(n,t))}var Pi=(s,t,e,n,i=1,r=1,o=1,a=0,c=0,l=0)=>{let u=new Dt().compose(new L(t,e,n),new xe().setFromEuler(new en(l,a,c)),new L(i,r,o)),f=s.clone().applyMatrix4(u);return f.userData={...s.userData},f},Ka=new Map;function bo(s,t="leaf"){let e=s+t,n=Ka.get(e);if(!n){let i=qt(t==="needle"?5:9);n=Xt(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let c={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},l=u=>`rgb(${Math.min(255,c.r*255*u)|0},${Math.min(255,c.g*255*u)|0},${Math.min(255,c.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let f=16+i()*96,p=16+i()*96;for(let d=0;d<40;d++){let h=i()*6.283,m=8+i()*16;r.strokeStyle=l(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(f,p),r.lineTo(f+Math.cos(h)*m,p+Math.sin(h)*m),r.stroke()}}else for(let u=0;u<70;u++){let f=12+i()*104,p=12+i()*104,d=i()*6.283,h=5+i()*7;r.fillStyle=l(.55+i()*.8),r.beginPath(),r.ellipse(f,p,h,h*.5,d,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ve,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Gr,Ka.set(e,n)}return n}function il(s,t,e,n,i,r,o,a){let c=new Jt(1,1);c.userData.keepUV=!0;let l=Math.round(8+r*a*o*7),u=n+o*.45;for(let f=0;f<l;f++){let p=t()*6.283,d=Math.acos(1-t()*1.6),h=.5+.5*Math.sqrt(t()),m=Math.sin(d)*Math.cos(p)*h,y=Math.cos(d)*h,_=Math.sin(d)*Math.sin(p)*h,g=(.35+t()*.35)*Math.min(r,a,1.6),b=y<.3?0:y<.7?1:2,x=e+m*r*.5,T=n+y*o,A=i+_*a*.5;for(let S of[0,1.5708]){let E=Pi(c,x,T,A,g,g,g,t()*6.283+S,(t()-.5)*1.2,(t()-.5)*1.2),R=new L(x-e,(T-u)*1.5,A-i).normalize(),w=E.attributes.normal;for(let v=0;v<w.count;v++)w.setXYZ(v,R.x,R.y,R.z);s[Math.min(3,b+(t()<.25?1:0))].push(E)}}}function Mo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function rl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,c=i-o,l=s.n,u=s.h[o*l+r],f=s.h[o*l+r+1],p=s.h[(o+1)*l+r],d=s.h[(o+1)*l+r+1];return(u*(1-a)+f*a)*(1-c)+(p*(1-a)+d*a)*c}var $r=class{constructor(t,e){this.near=t;this.far=e;$e(this,"base",0);$e(this,"override",null);$e(this,"hole",null)}raw(t,e){let n=rl(this.near,t,e);return n!==n&&(n=rl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)r[o*n+a]=t(-e.half+a*e.spacing,-e.half+o*e.spacing)?1:0;for(let o=0;o<2;o++){let a=e.h.slice();for(let c=i;c<n-i;c++)for(let l=i;l<n-i;l++){if(r[c*n+l])continue;let u=0,f=0;for(let p=-i;p<=i;p++)for(let d=-i;d<=i;d++){let h=(c+p)*n+l+d;if(r[h])continue;let m=3-Math.max(Math.abs(d),Math.abs(p));u+=a[h]*m,f+=m}f&&(e.h[c*n+l]=u/f)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function sl(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let u=0;u<r;u++)for(let f=0;f<r;f++){let p=-t+f*e,d=-t+u*e,h=u*r+f,m=s.height(p,d);n>0&&Math.abs(p)<n&&Math.abs(d)<n&&(m-=i),o[h*3]=p,o[h*3+1]=m,o[h*3+2]=d,a[h*2]=f/(r-1),a[h*2+1]=1-u/(r-1)}let c=[];for(let u=0;u<r-1;u++)for(let f=0;f<r-1;f++){let p=u*r+f,d=p+1,h=p+r,m=h+1;if(s.hole){let y=-t+(f+.5)*e,_=-t+(u+.5)*e,g=e*.5;if(s.hole(y-g,_-g)||s.hole(y+g,_-g)||s.hole(y-g,_+g)||s.hole(y+g,_+g)||s.hole(y,_))continue}c.push(p,h,d,d,h,m)}let l=new Nt;return l.setAttribute("position",new de(o,3)),l.setAttribute("uv",new de(a,2)),l.setIndex(c),l.computeVertexNormals(),l}function Ne(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Yr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Ne(e,n),a=Ne(e+1,n),c=Ne(e,n+1),l=Ne(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+l)*i*r}var id=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),vo=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function So(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),c=a.data,l=new Float32Array(256);for(let u=0;u<256;u++)l[u]=id(u);for(let u=0;u<i;u++)for(let f=0;f<n;f++){let p=(u*n+f)*4,d=l[c[p]],h=l[c[p+1]],m=l[c[p+2]],y=.2126*d+.7152*h+.0722*m;d=(y+(d-y)*.8)*.9+.012,h=(y+(h-y)*.8)*.9+.013,m=(y+(m-y)*.8)*.9+.013;let _=.2126*d+.7152*h+.0722*m;if(_>.1){let g=(.1+(_-.1)*.35)/_;d*=g,h*=g,m*=g}if(t<1e3&&!(h>d*1.1&&h>m*1.06&&h>.02)){let g=-t+(f+.5)*2*t/n,b=-t+(u+.5)*2*t/i,x=Ne(Math.floor(g/3),Math.floor(b/3)),T=.95+.1*Ne(f,u),A=(.2+.035*x)*T;d=A*1.02*.8+d*.2,h=A*.8+h*.2,m=A*.94*.8+m*.2}else if(t<1e3&&(()=>{let g=-t+(f+.5)*2*t/n,b=-t+(u+.5)*2*t/i;if(g<-10||g>120||b<-50||b>35)return!1;let x=e.height(g,b);return x>4.5&&x<12})()){let g=-t+(f+.5)*2*t/n,b=-t+(u+.5)*2*t/i,x=.85+.3*Ne(f,u);if(Yr(g*.35,b*.35)>.5)d=.034*x,h=.058*x,m=.022*x;else{let A=Math.floor(e.height(g,b)*2.5)%2?1:.86;d=.13*A*x,h=.118*A*x,m=.098*A*x}}else if(t<1e3){let g=-t+(f+.5)*2*t/n,b=-t+(u+.5)*2*t/i,x=Yr(g*.22+11,b*.22+5)*.7+Yr(g*.6,b*.6)*.3,T=.8+.4*Ne(f,u);if(x>.6)d=(.045*.7+d*.3)*T,h=(.085*.7+h*.3)*T,m=(.03*.7+m*.3)*T;else if(x>.57){let A=.26*(.95+.1*Ne(f,u));d=A*1.01,h=A,m=A*.96}else{let A=Ne(Math.floor(g/3),Math.floor(b/3)),S=.95+.1*Ne(f,u),E=(.2+.035*A)*S;d=E*1.02*.85+d*.15,h=E*.85+h*.15,m=E*.94*.85+m*.15}}c[p]=vo(d),c[p+1]=vo(h),c[p+2]=vo(m),c[p+3]=255}return o.putImageData(a,0,0),r}function ol(s,t){let e=new Re(s);e.colorSpace=Ot,e.anisotropy=8,e.name=t;let n=new ne({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new ut(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function al(s,t,e,n=1){let i=new Kt,r=new Bt(sl(s,3e3,25*n,630,4),ol(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new Bt(sl(s,640,2.5*n,0,0),ol(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var ln=class s{constructor(t){$e(this,"pts");$e(this,"cum");$e(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let f=1,p=e.length-1;for(;f<p;){let d=f+p>>1;e[d]<t?f=d+1:p=d}i=f}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,c=(t-e[i-1])/a,l=(o[0]-r[0])/a,u=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*c,z:r[1]+(o[1]-r[1])*c,dx:l,dz:u}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),c=this.dir(o,Math.min(2,e*2)),l=typeof t=="number"?t:t(o);n.push([a.x+c.dz*l,a.z-c.dx*l])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],c=this.pts[o],l=c[0]-a[0],u=c[1]-a[1],f=l*l+u*u||1e-9,p=((t-a[0])*l+(e-a[1])*u)/f;p=Math.max(0,Math.min(1,p));let d=a[0]+l*p,h=a[1]+u*p,m=(t-d)**2+(e-h)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(f)*p;let y=Math.sqrt(f);r=((t-a[0])*u-(e-a[1])*l)/y*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function qe(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,c=Math.max(1,Math.ceil((a-o)/i)),l=t.length,u=n.closed?[...t,t[0]]:t,f=u.length,p=[0];for(let _=1;_<f;_++)p.push(p[_-1]+Math.hypot(u[_][0]-u[_-1][0],u[_][1]-u[_-1][1]));let d=[],h=[],m=[];for(let _=0;_<=c;_++){let g=o+(a-o)*_/c,b=s.at(g),x=s.dir(g,Math.min(3,i)),T=e(g),A=n.lateral?n.lateral(g):0;for(let S=0;S<f;S++){let E=u[S][0]+A;d.push(b.x+x.dz*E,T+u[S][1],b.z-x.dx*E),h.push(g/r,p[S]/r)}}for(let _=0;_<c;_++)for(let g=0;g<f-1;g++){let b=_*f+g,x=b+1,T=b+f,A=T+1;m.push(b,x,T,x,A,T)}let y=new Nt;return y.setAttribute("position",new ft(d,3)),y.setAttribute("uv",new ft(h,2)),y.setIndex(m),y.computeVertexNormals(),y}function Ii(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),c=s.at(a),l=s.dir(a,1.5);r.push({s:a,x:c.x,z:c.z,dx:l.dx,dz:l.dz})}return r}var ll=Math.hypot(2385,-1970),Ie={x:2385/ll,z:-1970/ll},He={x:Ie.z,z:-Ie.x},To=(s,t)=>({x:s*Ie.x+t*He.x,z:s*Ie.z+t*He.z}),pe=(s,t)=>({u:s*Ie.x+t*Ie.z,v:s*He.x+t*He.z}),Pn=-1.2,Se=Pn-1,me=1.75,Ye=2.4,Ut=Ye+1.1,Mn=[-124,98],un=[-224,98],cl=1.62,wo=[-31,-17],cn={u:-95,v:28.6,eyeH:1.55,look:Math.PI,pitch:-.02,fov:58},ul=(()=>{let s=To(cn.u,cn.v),t=Math.cos(cn.look)*Ie.x+Math.sin(cn.look)*He.x,e=Math.cos(cn.look)*Ie.z+Math.sin(cn.look)*He.z;return{x:s.x,z:s.z,y:Ut+cn.eyeH,yaw:Math.atan2(e,t),pitch:cn.pitch,fov:cn.fov}})();var O_={u0:-260,v0:-14,y0:Pn-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};var B_=Pn-1.5;var hl=s=>Math.round(s[0]*10)+","+Math.round(s[1]*10);function fl(s,t,e,n=1100){let i=s.rails.filter(l=>l!==t&&e(l)&&l.g.length>1),r=new Set([t.id]),o=[...t.g];for(let l of[1,0])for(let u=0;u<60;u++){let f=l?o[o.length-1]:o[0],p=l?o[o.length-2]:o[1];if(Math.hypot(f[0],f[1])>n)break;let d=hl(f),h=f[0]-p[0],m=f[1]-p[1],y=Math.hypot(h,m)||1,_=null,g=-2,b=!1;for(let T of i)if(!r.has(T.id))for(let A of[!1,!0]){let S=A?[...T.g].reverse():T.g;if(hl(S[0])!==d)continue;let E=S[1][0]-S[0][0],R=S[1][1]-S[0][1],w=Math.hypot(E,R)||1,v=(h*E+m*R)/(y*w);v>g&&(g=v,_=T,b=A)}if(!_||g<.9)break;r.add(_.id);let x=b?[..._.g].reverse():_.g;o=l?[...o,...x.slice(1)]:[...[...x].reverse().slice(0,-1),...o]}let a=pe(o[0][0],o[0][1]).u,c=pe(o[o.length-1][0],o[o.length-1][1]).u;return new ln(a<c?o:[...o].reverse())}function Ao(s,t){let e=s.pts.map(n=>pe(n[0],n[1]));for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n];if((i.u-t)*(r.u-t)<=0&&i.u!==r.u){let o=(t-i.u)/(r.u-i.u);return i.v+(r.v-i.v)*o}}return NaN}function dl(s){let e=s.rails.filter(d=>!d.tunnel&&d.svc===null&&(d.name??"").match(/総武|越中島|新金/)).map(d=>({r:d,v:Ao(new ln(d.g),-60)})).filter(d=>d.v===d.v&&Math.abs(d.v)<70).sort((d,h)=>d.v-h.v),n=d=>(d.name??"").match(/緩行/)?"local":(d.name??"").match(/総武本線|快速/)?"rapid":"freight",i=e.filter(d=>n(d.r)==="local"),r=e.filter(d=>n(d.r)==="rapid"),o=e.filter(d=>n(d.r)==="freight");if(i.length<2||r.length<2)throw Error("tracks not found in osm.json");let a=d=>h=>h.name===d.name&&h.svc===null,l=[i[0],i[1],r[0],r[1]].map(d=>fl(s,d.r,a(d.r))).map(d=>d.smooth(2,8)),u=o.map(d=>fl(s,d.r,h=>n(h)==="freight",700).smooth(2,8)),f=(d,h,m)=>{let y=To((h+m)/2,Ao(d,(h+m)/2));return d.project(y.x,y.z).s},p=(d,h)=>Ao(l[d],h);return{tracks:l,freight:u,mids:l.map((d,h)=>h<2?f(d,Mn[0],Mn[1]):f(d,un[0],un[1])),railY:()=>Ye,vAt:p}}var Y=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new ft(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Eo=(s,t,e,n,i,r,o=0,a=0,c=0)=>{let l=new te(s,t,e);return l.rotateZ(c),l.rotateX(a),l.rotateY(o),l.translate(n,i,r),l},re=(s,t,e,n=4)=>{let i=new L().subVectors(t,s),r=new ee(e,e,i.length(),n,1,!0);return r.applyQuaternion(new xe().setFromUnitVectors(new L(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Ro=(s,t)=>Math.atan2(s,t);function In(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=Xe(e.slice(i,i+n).map(o=>{let a=o.index?o.toNonIndexed():o;for(let c of Object.keys(a.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&a.deleteAttribute(c);return a.attributes.normal||a.computeVertexNormals(),a}),!1);if(r){let o=new Bt(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Zr(s,t,e=800){for(let[n,i]of t)In(s,n,i,e);t.clear()}function oe(s,t){let e=0,n=s.len;for(let i=0;i<44;i++){let r=(e+n)/2,o=s.at(r);pe(o.x,o.z).u<t?e=r:n=r}return(e+n)/2}function ae(s,t,e){let n=s.at(oe(s,e)),i=t.at(oe(t,e)),r=s.dir(oe(s,e),4),o=t.dir(oe(t,e),4),a=r.dx+o.dx,c=r.dz+o.dz,l=Math.hypot(a,c);a/=l,c/=l;let u=c,f=-a,p=Math.abs((i.x-n.x)*u+(i.z-n.z)*f)/2;return{x:(n.x+i.x)/2,z:(n.z+i.z)/2,dx:a,dz:c,nx:u,nz:f,half:p}}var bt=(s,t,e,n)=>new L(s.x+s.dx*t+s.nx*e,n,s.z+s.dz*t+s.nz*e);function ye(s,t,e,n,i,r=0){let o=new Dt().makeBasis(new L(t.nx,0,t.nz),new L(0,1,0),new L(t.dx,0,t.dz));r&&s.rotateY(r),s.applyMatrix4(o);let a=bt(t,e,n,i);return s.translate(a.x,a.y,a.z),s}var Rt=(s,t,e,n,i,r,o,a=0)=>ye(new te(t,e,n),s,i,r,o,a);function pl(s,t,e,n,i,r,o=2,a=1.5){let c=typeof t=="number"?()=>t:t,l=typeof e=="number"?()=>e:e,u=typeof r=="number"?()=>r:r,f=Math.max(1,Math.ceil(Math.abs(i-n)/a)),p=[],d=[],h=[];for(let _=0;_<=f;_++){let g=n+(i-n)*_/f,b=s.at(g),x=s.dir(g,2),T=u(g);for(let A of[c(g),l(g)]){let S=b.x+x.dz*A,E=b.z-x.dx*A;p.push(S,T,E),d.push(S/o,-E/o)}}for(let _=0;_<f;_++){let g=_*2,b=g+1,x=g+2,T=g+3;h.push(g,x,b,b,x,T)}let m=new Nt;if(m.setAttribute("position",new ft(p,3)),m.setAttribute("uv",new ft(d,2)),m.setIndex(h),m.computeVertexNormals(),m.attributes.normal.getY(0)<0){for(let _=0;_<h.length;_+=3){let g=h[_+1];h[_+1]=h[_+2],h[_+2]=g}m.setIndex(h),m.computeVertexNormals()}return m}var rd=()=>({ballast:ht(13813430,{map:"ballast_light",rough:.95}),sleeper:on("#77726a",!1),rail:ht(6109736,{rough:.8,metal:.3}),head:ht(12894908,{rough:.22,metal:.9}),steel:Qa("#7c8480"),galv:ht(13225160,{rough:.45,metal:.35}),wire:ht(2762274,{rough:.5,metal:.6}),copper:ht(5982776,{rough:.45,metal:.7}),insul:ht(7031354,{rough:.4}),conc:on("#a8a49c"),concDark:on("#85817a",!1),wall:Xt(256,256,(s,t,e)=>{s.fillStyle="#a29e95",s.fillRect(0,0,t,e);let n=qt(23);for(let i=0;i<4e3;i++)s.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,s.fillRect(n()*t,n()*e,1.5,1.5);ie(s,t,e,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),s.fillStyle="rgba(50,48,44,.35)",s.fillRect(0,0,2,e),s.fillStyle="rgba(50,48,44,.2)",s.fillRect(0,e*.5,t,1.5)},{repeat:!0,rough:.9})});function ml(s,t,e,n,i,r,o){let c=()=>r;if(Y(s,t.ballast,qe(e,[[2,me-r],[1.4,-.32],[-1.4,-.32],[-2,me-r]],c,{s0:n,s1:i,step:3,tile:3})),o)for(let l of Ii(e,.62,n+.3,i))Y(s,t.sleeper,Eo(2,.16,.24,l.x,r-.25,l.z,Ro(l.dx,l.dz)+Math.PI/2));for(let l of[.5335,-.5335])Y(s,t.rail,qe(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,f])=>[u+l,f]),c,{s0:n,s1:i,step:4,tile:4})),Y(s,t.head,qe(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,f])=>[u+l,f]),c,{s0:n,s1:i,step:4,tile:4}))}function sd(s,t,e,n,i,r,o,a,c){for(let l of Ii(n,o,i,r)){if(c(l.s))continue;let u=l.dz,f=-l.dx,p=e.map(g=>{let b=g.project(l.x,l.z);return b.dist<20?(g.at(b.s).x-l.x)*u+(g.at(b.s).z-l.z)*f:NaN}).filter(g=>g===g);if(!p.length)continue;let d=Math.min(...p)-2.6,h=Math.max(...p)+2.6,m=a-.4,y=7,_=(g,b)=>new L(l.x+u*g,m+b,l.z+f*g);for(let g of[d,h]){Y(s,t.galv,Eo(.34,y,.24,l.x+u*g,m+y/2,l.z+f*g,Ro(l.dx,l.dz)));for(let b=.6;b<y-.4;b+=.55)Y(s,t.galv,re(_(g-.15,b),_(g+.15,b+.5),.018))}for(let g of[y-.15,y-.85])Y(s,t.galv,re(_(d,g),_(h,g),.05,5));for(let g=d;g<h-.6;g+=.7)Y(s,t.galv,re(_(g,y-.85),_(g+.7,y-.15),.02));for(let g of p)Y(s,t.galv,re(_(g+.2,y-.85),_(g+.2,5.95),.03)),Y(s,t.insul,re(_(g+.2,6.2),_(g+.2,5.85),.05,6)),Y(s,t.galv,re(_(g+.2,5.85),_(g,5.25),.022))}od(s,t,e,n,i,r,o,a)}function od(s,t,e,n,i,r,o,a){for(let c of e){let l=c.project(n.at(i).x,n.at(i).z).s,u=c.project(n.at(r).x,n.at(r).z).s,f=2.5,p=null,d=null;for(let h=l;h<=u;h+=f){let m=c.at(h),y=(h-l)%o/o,_=4*y*(1-y)*.55,g=Math.sin((h-l)/o*Math.PI)*.2,b=c.dir(h),x=b.dz,T=-b.dx,A=new L(m.x+x*g*.3,a+6.35-_,m.z+T*g*.3),S=new L(m.x+x*g,a+5.1,m.z+T*g);p&&(Y(s,t.wire,re(p,A,.014,3)),Y(s,t.copper,re(d,S,.012,3))),Math.round(h/f)%2===0&&Y(s,t.wire,re(A,S,.005,3)),p=A,d=S}}}var Li=[-720,520];function xl(s){let t=new Kt,e=new Map,n=rd(),[i,r,o,a]=s.tracks,c=s.freight.length?s.freight:[a],l=b=>{let x=-1e9;for(let T of[a,...c]){let A=oe(T,b),S=T.at(A),E=gl(S.x,S.z);Math.abs(Co(S.x,S.z)-b)<3&&(x=Math.max(x,E))}return x},u=Li[0],f=Li[1],p=oe(i,u),d=oe(i,f),h=b=>{let x=i.at(b),T=Co(x.x,x.z),A=l(T),S=gl(x.x,x.z);return A-S+3};Y(e,n.concDark,pl(i,-3.4,h,p,d,me-.02,4,4));let m=Ye+1.1,y=(b,x)=>{let T=[],A=[],S=[],E=Math.ceil((d-p)/4);for(let w=0;w<=E;w++){let v=p+(d-p)*w/E,M=i.at(v),D=i.dir(v,2),P=b(v),I=M.x+D.dz*P,C=M.z-D.dx*P;for(let[Z,pt]of[[Pn-.3,0],[m,1],[m,2],[m,3]]){let xt=pt>=2?-x*.25:0,dt=D.dz*xt,lt=-D.dx*xt;T.push(I+dt,pt===3?me:Z,C+lt),A.push(v/3,(pt===3?me:Z)/3)}}for(let w=0;w<E;w++)for(let v=0;v<3;v++){let M=w*4+v,D=M+1,P=M+4,I=P+1;x>0?S.push(M,P,D,D,P,I):S.push(M,D,P,D,I,P)}let R=new Nt;R.setAttribute("position",new ft(T,3)),R.setAttribute("uv",new ft(A,2)),R.setIndex(S),R.computeVertexNormals(),Y(e,n.wall,R)};y(()=>-3.4,-1),y(h,1);for(let b of[i,r,o,a]){let x=oe(b,u),T=oe(b,f);for(let[A,S,E]of[[x,oe(b,-420),!1],[oe(b,-420),oe(b,300),!0],[oe(b,300),T,!1]])ml(e,n,b,A,S,Ye,E)}for(let b of s.freight){let x=Math.max(0,oe(b,u)),T=Math.min(b.len,oe(b,f));T>x&&ml(e,n,b,x,T,Ye,!1)}let _=b=>{let x=a.at(b),T=Co(x.x,x.z);return T>un[0]-6&&T<un[1]+6},g=[i,r,o,a,...s.freight];return sd(e,n,g,a,oe(a,u),oe(a,f),50,Ye,_),Zr(t,e),t}var Co=(s,t)=>pe(s,t).u,gl=(s,t)=>pe(s,t).v;var ad=()=>({asphalt:(()=>{let s=Hr("#6a6966");return s.userData.weather=.2,s})(),coping:on("#bdbab2",!1),white:ht(15658730,{rough:.7}),tactile:Xt(64,64,(s,t,e)=>{s.fillStyle="#d9b021",s.fillRect(0,0,t,e),s.fillStyle="rgba(255,236,150,.55)";for(let n=4;n<e;n+=8)s.fillRect(0,n,t,2.5);s.fillStyle="rgba(90,70,10,.25)";for(let n=7;n<e;n+=8)s.fillRect(0,n,t,1.2)},{repeat:!0,rough:.6}),platFace:on("#a39f97",!1),under:ht(2828840,{rough:.95}),column:Xt(64,256,(s,t,e)=>{s.fillStyle="#c4d1cd",s.fillRect(0,0,t,e),ie(s,t,e,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:Xt(128,128,(s,t,e)=>{s.fillStyle="#f2f0ea",s.fillRect(0,0,t,e),s.fillStyle="#d23a2c";for(let n=-4;n<8;n++)s.beginPath(),s.moveTo(n*32,0),s.lineTo(n*32+16,0),s.lineTo(n*32+16+e,e),s.lineTo(n*32+e,e),s.fill()},{repeat:!0,rough:.5}),orange:ht(14715428,{rough:.55}),steel:ht(4936020,{rough:.55,metal:.35}),steelLight:ht(11120298,{rough:.5,metal:.3}),deckUnder:el("#3e4245",10,{roof:!0}),roofTop:ht(14277334,{rough:.5,metal:.3}),fascia:ht(15790316,{rough:.45,metal:.1}),skylight:(()=>{let s=ht(4892392,{rough:.3,emissive:2788576,glow:.9});return s.side=Ve,s.userData.clean=!0,s})(),lamp:(()=>{let s=ht(16776694,{emissive:16775404,glow:2.2,rough:.4,lamp:!0});return s.userData.clean=!0,s})(),blueLamp:(()=>{let s=ht(10474751,{emissive:4037887,glow:2,rough:.4,lamp:!0});return s.userData.clean=!0,s})(),housing:ht(14211798,{rough:.5,metal:.2}),mirror:ht(14673642,{rough:.06,metal:1}),black:ht(1447704,{rough:.6}),bench:ht(2778040,{rough:.45}),benchFrame:ht(10396579,{rough:.4,metal:.6}),room:(()=>{let s=Xt(256,256,(t,e,n)=>{t.fillStyle="#f1f0eb",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=64)t.fillStyle="rgba(0,0,0,.08)",t.fillRect(i,0,2,n);ie(t,e,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return s.userData.weather=.06,s})(),pdWhite:(()=>{let s=ht(15659247,{rough:.35,metal:.05});return s.userData.clean=!0,s.userData.weather=.04,s})(),pdGrey:ht(12172476,{rough:.4,metal:.3}),pdBlue:ht(2381744,{rough:.4}),glass:(()=>{let s=ht(2831416,{rough:.08,metal:.6});return s.userData.clean=!0,s})(),alu:ht(13817300,{rough:.3,metal:.7}),concFloor:on("#c7c3ba",!1),tile:Xt(256,256,(s,t,e)=>{s.fillStyle="#d8d4ca",s.fillRect(0,0,t,e);for(let n=0;n<=8;n++)s.fillStyle="rgba(80,76,70,.25)",s.fillRect(n*32,0,1.5,e),s.fillRect(0,n*32,t,1.5);ie(s,t,e,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:ht(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let s=ht(10467516,{opacity:.35,rough:.1,metal:.3});return s.side=Ve,s})(),stairStep:on("#9e9a92",!1),nosing:ht(13938746,{rough:.6}),escal:ht(3816768,{rough:.4,metal:.6}),vend:Xt(256,512,(s,t,e)=>{s.fillStyle="#eceef0",s.fillRect(0,0,t,e),s.fillStyle="#1f6fb8",s.fillRect(0,0,t,40),s.fillStyle="#20262a",s.fillRect(18,56,t-36,250);let n=qt(4);for(let i=0;i<4;i++)for(let r=0;r<7;r++)s.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],s.fillRect(28+r*29,70+i*60,18,40),s.fillStyle="#d23",s.fillRect(30+r*29,114+i*60,14,4);s.fillStyle="rgba(255,255,255,.14)",s.fillRect(18,56,(t-36)*.45,250),s.fillStyle="#c9ccd0",s.fillRect(18,320,t-36,90),s.fillStyle="#2b2f33",s.fillRect(40,430,t-80,50)},{rough:.4,glow:.25})});function Qt(s,t,e,n,i,r=2,o=!0){let a=Math.max(1,Math.ceil((e-t)/n)),c=[],l=[],u=[];for(let m=0;m<=a;m++){let y=t+(e-t)*m/a,_=ae(s.A,s.B,y),[g,b]=i(_,y);c.push(g.x,g.y,g.z,b.x,b.y,b.z);let x=Math.hypot(b.x-g.x,b.z-g.z)+Math.abs(b.y-g.y);l.push(y/r,0,y/r,x/r)}for(let m=0;m<a;m++){let y=m*2,_=y+1,g=y+2,b=y+3;u.push(y,g,_,_,g,b)}let f=new Nt;if(f.setAttribute("position",new ft(c,3)),f.setAttribute("uv",new ft(l,2)),f.setIndex(u),f.computeVertexNormals(),Math.abs(c[4]-c[1])<.001){if(f.attributes.normal.getY(0)<0){for(let m=0;m<u.length;m+=3){let y=u[m+1];u[m+1]=u[m+2],u[m+2]=y}f.setIndex(u),f.computeVertexNormals()}return f}if(!o)return f;let d=f.clone(),h=[...u];for(let m=0;m<h.length;m+=3){let y=h[m+1];h[m+1]=h[m+2],h[m+2]=y}return d.setIndex(h),d.computeVertexNormals(),Xe([f.toNonIndexed(),d.toNonIndexed()],!1)}var Lt=s=>s.half-cl;function ld(s,t){let e=t>0,[n,i]=s.prev,[r,o]=s.next;return Xt(1024,320,(a,c,l)=>{a.fillStyle="#fbfbf8",a.fillRect(0,0,c,l),a.fillStyle="#fff",a.strokeStyle=s.color,a.lineWidth=9,a.beginPath(),a.roundRect(40,30,96,96,14),a.fill(),a.stroke(),a.fillStyle="#222",a.font=`700 30px ${jt}`,a.textAlign="center",a.fillText(s.code,88,72),a.font=`700 40px ${jt}`,a.fillText(s.num,88,113),a.fillStyle="#1b1b1b",a.font=`700 118px ${jt}`,a.fillText("\u3057\u3093\u3053\u3044\u308F",c/2+30,128),a.font=`500 40px ${jt}`,a.fillText("\u65B0\u5C0F\u5CA9",c/2+30,180),a.font=`500 30px ${jt}`,a.fillText("Shin-Koiwa",c/2+30,214),a.fillStyle="#1f8a4c",a.fillRect(0,232,c,l-232),a.fillStyle="#fff",a.font=`600 34px ${jt}`;let u=e?[n,i]:[r,o],f=e?[r,o]:[n,i];a.textAlign="left",a.fillText("\u25C0 "+u[0],34,276),a.font=`400 22px ${jt}`,a.fillText(u[1],66,304),a.font=`600 34px ${jt}`,a.textAlign="right",a.fillText(f[0]+" \u25B6",c-34,276),a.font=`400 22px ${jt}`,a.fillText(f[1],c-66,304),ie(a,c,l,{stains:.15,seed:12})},{rough:.45})}function cd(s,t,e){let n=s.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)";return Xt(1024,288,(i,r,o)=>{i.fillStyle="#2b2e31",i.fillRect(0,0,r,o),i.fillStyle="#f4f4f2",i.fillRect(10,10,96,128),i.fillStyle="#222",i.font=`700 92px ${jt}`,i.textAlign="center",i.fillText(String(t),58,108),i.fillStyle=s.color,i.fillRect(118,18,16,112),i.fillStyle="#f2f2ee",i.textAlign="left",i.font=`700 44px ${jt}`,i.fillText(n,150,64),i.font=`500 34px ${jt}`,i.fillText(e,150,116),i.fillStyle="#0c0d0d",i.fillRect(10,150,r-20,128),i.fillStyle="#ff8c2a",i.font=`700 44px ${jt}`,i.fillText(s.name==="rapid"?"\u5FEB\u901F":"\u5404\u505C",30,200),i.fillText(s.name==="rapid"?"15\u4E21":"10\u4E21",170,200),i.fillStyle="#7cd96a",i.fillText(e.split("\u30FB")[0].replace("\u65B9\u9762",""),330,200),i.fillStyle="#ff8c2a",i.fillText(s.name==="rapid"?"\u5FEB\u901F":"\u5404\u505C",30,258),i.fillText(s.name==="rapid"?"11\u4E21":"10\u4E21",170,258),i.fillStyle="#7cd96a",i.fillText((e.split("\u30FB")[1]??e).replace("\u65B9\u9762",""),330,258),i.fillStyle="rgba(0,0,0,.35)";for(let a=150;a<278;a+=4)i.fillRect(10,a,r-20,1.2)},{rough:.5,glow:.8})}var ud=()=>Xt(128,192,(s,t,e)=>{s.fillStyle="#f6f6f2",s.fillRect(0,0,t,e),s.fillStyle="#d32a24",s.fillRect(0,0,t,56),s.fillStyle="#fff",s.font=`700 26px ${jt}`,s.textAlign="center",s.fillText("\u975E\u5E38\u505C\u6B62",t/2,38),s.fillStyle="#222",s.font=`600 22px ${jt}`,s.fillText("\u30DC\u30BF\u30F3",t/2,90),s.fillText("\u25BC",t/2,128),s.fillStyle="#e8c42a",s.beginPath(),s.arc(t/2,166,16,0,7),s.fill()},{rough:.5}),hd=()=>Xt(256,128,(s,t,e)=>{s.fillStyle="#f1f2f1",s.fillRect(0,0,t,e),s.fillStyle="#2457b0",s.fillRect(0,12,t,12),s.fillStyle="rgba(0,0,0,.08)",s.fillRect(0,e-6,t,6),s.fillStyle="#cfd2d2",s.fillRect(t*.72,48,40,26),s.fillStyle="#e9a23a",s.fillRect(t*.72+4,52,12,8)},{rough:.35}),fd=()=>Xt(256,128,(s,t,e)=>{s.fillStyle="#eceeed",s.fillRect(0,0,t,e),s.fillStyle="#2457b0",s.fillRect(0,10,t,9);let n=s.createLinearGradient(0,34,0,108);n.addColorStop(0,"#55636a"),n.addColorStop(1,"#20282c"),s.fillStyle="#b8bcbc",s.fillRect(t*.22-4,30,t*.56+8,84),s.fillStyle=n,s.fillRect(t*.22,34,t*.56,76),s.fillStyle="rgba(255,255,255,.18)",s.fillRect(t*.22,34,t*.2,76)},{rough:.3});function dd(s,t,e,n){let{u0:i,u1:r}=s,[o,a]=wo,c=2.35,l=Ut,u=w=>[bt(w,0,-Lt(w)+.25,l),bt(w,0,Lt(w)-.25,l)];Y(e,t.asphalt,Qt(s,i,o,2,u,3)),Y(e,t.asphalt,Qt(s,a,r,2,u,3)),Y(e,t.asphalt,Qt(s,o,a,1,w=>[bt(w,0,-Lt(w)+.25,l),bt(w,0,-c,l)],3)),Y(e,t.asphalt,Qt(s,o,a,1,w=>[bt(w,0,c,l),bt(w,0,Lt(w)-.25,l)],3));for(let w of[-1,1])Y(e,t.coping,Qt(s,i,r,2,v=>[bt(v,0,w*Lt(v),l),bt(v,0,w*(Lt(v)-.25),l)],1)),Y(e,t.white,Qt(s,i,r,2,v=>[bt(v,0,w*(Lt(v)-.05),l+.003),bt(v,0,w*(Lt(v)-.15),l+.003)],1)),Y(e,t.tactile,Qt(s,i,r,2,v=>[bt(v,0,w*(Lt(v)-.95),l+.004),bt(v,0,w*(Lt(v)-1.25),l+.004)],.3)),Y(e,t.platFace,Qt(s,i,r,2,v=>[bt(v,0,w*Lt(v),l),bt(v,0,w*Lt(v),l-.3)],1,!0)),Y(e,t.under,Qt(s,i,r,2,v=>[bt(v,0,w*Lt(v),l-.3),bt(v,0,w*(Lt(v)-.6),l-.3)],1)),Y(e,t.under,Qt(s,i,r,2,v=>[bt(v,0,w*(Lt(v)-.6),l-.3),bt(v,0,w*(Lt(v)-.6),me)],1,!0));for(let[w,v]of[[i,-1],[r,1]]){let M=ae(s.A,s.B,w),D=Lt(M)*2;Y(e,t.platFace,Rt(M,D,l-me,.3,v*.15,0,(l+me)/2));for(let P=-Lt(M)+.2;P<=Lt(M)-.2;P+=1.2)Y(e,t.steelLight,Rt(M,.05,1.1,.05,v*-.2,P,l+.55));for(let P of[.5,1.05])Y(e,t.steelLight,Rt(M,D-.4,.04,.04,v*-.2,0,l+P))}let f=(i+r)/2,p=i+(s.name==="rapid"?10:6),d=r-4,h=w=>Math.min(2.6,Lt(w)-1.7),m=4.05,y=(w,v)=>{let M=Lt(w)+.45;return l+m+.35+.45*(1-Math.min(1,Math.abs(v)/M))},_=1.3,g=.55;for(let w of[-1,1]){let v=(M,D,P=0)=>bt(M,0,w*D,y(M,D)+P);Y(e,t.deckUnder,Qt(s,p,d,3,M=>[v(M,_),v(M,Lt(M)+.45)],2)),Y(e,t.roofTop,Qt(s,p,d,3,M=>[v(M,Lt(M)+.45,.12),v(M,_,.12)],3)),Y(e,t.fascia,Qt(s,p,d,3,M=>[v(M,Lt(M)+.45,.18),v(M,Lt(M)+.45,-.25)],2,!0)),Y(e,t.skylight,Qt(s,p,d,3,M=>[v(M,_,0),v(M,_,g)],2,!0)),Y(e,t.housing,Qt(s,p+1,d-1,3,M=>[bt(M,0,w*(Lt(M)-.55),l+m-.12),bt(M,0,w*(Lt(M)-.75),l+m-.12)],1)),Y(e,t.lamp,Qt(s,p+1,d-1,3,M=>[bt(M,0,w*(Lt(M)-.58),l+m-.13),bt(M,0,w*(Lt(M)-.72),l+m-.13)],1)),Y(e,t.blueLamp,Qt(s,p+3,d-3,3,M=>[bt(M,0,w*(_+.25),l+m+.62),bt(M,0,w*(_+.4),l+m+.6)],1))}Y(e,t.skylight,Qt(s,p,d,3,w=>[bt(w,0,-_,y(w,_)+g),bt(w,0,_,y(w,_)+g)],2));let b=12,x=Math.ceil((p+2-f)/b),T=Math.floor((d-2-f)/b),A=ud(),S=0;for(let w=x;w<=T;w++){let v=f+w*b;if(v>o-1&&v<a+1)continue;let M=ae(s.A,s.B,v),D=h(M),P=Lt(M)+.45;for(let I of[-1,1]){let C=I*D;if(Y(e,t.column,Rt(M,.3,m,.3,0,C,l+m/2)),Y(e,t.stripes,Rt(M,.32,.62,.32,0,C,l+2.55)),Y(e,t.orange,Rt(M,.32,.38,.32,0,C,l+.55)),Y(e,t.steelLight,Rt(M,.5,.12,.5,0,C,l+.06)),ei(...Di(M,0,C,.3,.3),l-.5,l+3),S%2===0&&Y(e,A,ye(new Jt(.26,.39),M,.16,C,l+1.85,0)),S%3===1){let Z=new ee(.28,.28,.05,20);Z.rotateX(Math.PI/2),Y(e,t.mirror,ye(Z,M,-.2,C+I*.05,l+2.95)),Y(e,t.steelLight,Rt(M,.04,.04,.25,-.08,C,l+2.95))}S++}for(let I of[-1,1]){let C=bt(M,0,I*_,y(M,_)-.1),Z=bt(M,0,I*P,y(M,P)-.1);Y(e,t.steel,re(C,Z,.11,4)),Y(e,t.steel,re(bt(M,0,I*D,l+m),bt(M,0,I*_,y(M,_)-.15),.06,4)),Y(e,t.steel,re(bt(M,0,I*D,l+m),bt(M,0,I*(P-.2),y(M,P-.2)-.15),.06,4)),Y(e,t.steel,re(bt(M,0,I*_,y(M,_)-.1),bt(M,0,I*_,y(M,_)+g),.05,4))}Y(e,t.steel,re(bt(M,0,-D,l+m),bt(M,0,D,l+m),.09,4)),Y(e,t.steel,re(bt(M,0,-_,y(M,_)+g),bt(M,0,_,y(M,_)+g),.05,4))}for(let w of[-1,1]){Y(e,t.steel,Qt(s,p,d,3,v=>[bt(v,0,w*h(v),l+m+.1),bt(v,0,w*h(v),l+m-.28)],2,!0));for(let v of[.35,.65,.92]){let M=D=>_+(Lt(D)+.45-_)*v;Y(e,t.steel,Qt(s,p,d,3,D=>[bt(D,0,w*M(D),y(D,M(D))-.02),bt(D,0,w*M(D),y(D,M(D))-.2)],2,!0))}}gd(s,t,e),xd(s,t,e);let E=qt(s.name.length*7);for(let w of[f-58,f+30,f+54,...s.name==="rapid"?[f-112,f-136]:[]]){if(w<p+4||w>d-4||w>o-6&&w<a+6)continue;let v=ae(s.A,s.B,w);for(let M of[-1,1]){for(let D=0;D<4;D++){let P=-1.35+D*.9;Y(e,t.bench,Rt(v,.42,.05,.46,P,M*.42,l+.43)),Y(e,t.bench,Rt(v,.06,.42,.46,P,M*.18,l+.66))}Y(e,t.benchFrame,Rt(v,.05,.42,3.6,0,M*.42,l+.21)),ei(...Di(v,0,M*.42,.9,3.6),l-.5,l+1)}}{let w=s.name==="rapid"?f-82:f+18,v=ae(s.A,s.B,w);Y(e,t.room,Rt(v,2.4,3.4,5.2,0,0,l+1.7)),Y(e,t.black,Rt(v,.9,2,.03,-0,0,l+1).translate(0,0,0)),Y(e,t.steelLight,Rt(v,2.6,.12,5.4,0,0,l+3.46)),ei(...Di(v,0,0,2.5,5.3),l-.5,l+3);let M=ye(new te(.95,1.83,.75),v,4.2,-.6,l+.92,Math.PI/2);Y(e,t.vend,M),Y(e,t.vend,ye(new te(.95,1.83,.75),v,5.2,-.6,l+.92,Math.PI/2)),ei(...Di(v,4.7,-.6,.8,2),l-.5,l+2)}{let w=a+7,v=ae(s.A,s.B,w);Y(e,t.alu,Rt(v,2.2,3.6,2.4,0,0,l+1.8)),Y(e,t.glass,Rt(v,1.9,2.6,2.42,0,0,l+1.6)),Y(e,t.steelLight,Rt(v,2.4,.25,2.6,0,0,l+3.7)),ei(...Di(v,0,0,2.3,2.5),l-.5,l+3)}for(let[w,v,M]of[[-1,s.tracks[0],s.dest[0]],[1,s.tracks[1],s.dest[1]]]){for(let P of[a+16,o-22]){let I=ae(s.A,s.B,P),C=w*h(I),Z=cd(s,v,M);Y(e,t.black,Rt(I,2.5,.72,.12,0,C,l+2.95)),Y(e,Z,ye(new Jt(2.4,.66),I,.065,C,l+2.95,0)),Y(e,Z,ye(new Jt(2.4,.66),I,-.065,C,l+2.95,Math.PI));for(let pt of[-1,1])Y(e,t.steelLight,re(bt(I,0,C+pt,l+3.28),bt(I,0,C+pt,l+m),.02,4))}let D=ld(s,w<0?1:-1);for(let P of[f-48,f+42,...s.name==="rapid"?[f-110]:[]]){let I=ae(s.A,s.B,P),C=w*(Lt(I)-1.75);Y(e,t.black,Rt(I,.08,.72,2,0,C,l+2.6)),Y(e,D,ye(new Jt(1.94,.62),I,0,C+w*.045,l+2.6,w<0?Math.PI/2:-Math.PI/2));for(let Z of[-.8,.8])Y(e,t.steelLight,re(bt(I,Z,C,l+2.95),bt(I,Z,C,l+m),.02,4))}}let R=s.doors==="panel"?.75:.7;for(let w=i+.3;w<r-.3;w+=4){let v=w,M=Math.min(r-.3,w+4),D=ae(s.A,s.B,(v+M)/2),P=Lt(D)-R,I=pe(D.x,D.z),C=Z=>I.v+Z*(D.nx*pd()+D.nz*md());if(M>o&&v<a){an(C(-P),v,C(-c-.15),M,l),an(C(c+.15),v,C(P),M,l),M>a&&an(C(-c-.15),Math.max(v,a-.85),C(c+.15),M,l),v<o&&an(C(-c-.15),v,C(c+.15),o,l);continue}an(C(-P),v,C(P),M,l)}}var pd=()=>He.x,md=()=>He.z;function Di(s,t,e,n,i){let r=bt(s,t,e,0),o=pe(r.x,r.z);return[o.v-n/2,o.u-i/2,o.v+n/2,o.u+i/2]}function gd(s,t,e){let n=(s.u0+s.u1)/2,i=s.cars,r=[-7,-2.35,2.35,7],o=2.8,a=[];for(let u=0;u<i;u++)for(let f of r)a.push(n+(u-(i-1)/2)*20.5+f);let c=hd(),l=fd();for(let u of[-1,1]){let f=d=>u*(Lt(d)-.42);for(let d of a){let h=ae(s.A,s.B,d),m=f(h);if(s.doors==="panel")for(let y of[-.7,.7])Y(e,t.pdWhite,Rt(h,.05,1.22,1.38,y,m,Ut+.63)),Y(e,l,ye(new Jt(1.36,1.2),h,y,m-u*.03,Ut+.63,u>0?-Math.PI/2:Math.PI/2)),Y(e,l,ye(new Jt(1.36,1.2),h,y,m+u*.03,Ut+.63,u>0?Math.PI/2:-Math.PI/2));else for(let y of[-.7,.7]){for(let _ of[.2,.62,1.04,1.28])Y(e,t.alu,Rt(h,.04,.04,1.34,y,m,Ut+_));for(let _ of[-.66,.66])Y(e,t.alu,Rt(h,.045,1.1,.045,y+_,m,Ut+.73))}}let p=[s.u0+1.5,...a.flatMap(d=>[d-o/2,d+o/2]),s.u1-1.5];for(let d=0;d+1<p.length;d+=2){let h=p[d],m=p[d+1];if(!(m-h<.3))if(s.doors==="panel"){let y=m-h>3.6?[[h,h+1.55],[m-1.55,m]]:[[h,m]];for(let[_,g]of y){let b=ae(s.A,s.B,(_+g)/2),x=f(b);Y(e,t.pdWhite,Rt(b,.34,1.3,g-_,0,x,Ut+.65));for(let T of[-1,1])Y(e,c,ye(new Jt(g-_,1.28),b,0,x+T*.172,Ut+.65,T>0?Math.PI/2:-Math.PI/2));Y(e,t.pdGrey,Rt(b,.36,.03,g-_+.02,0,x,Ut+1.315))}if(m-h>3.6)for(let _=h+1.55;_<m-1.55-.05;_+=2.2){let g=Math.min(m-1.55,_+2.2),b=ae(s.A,s.B,(_+g)/2),x=f(b);Y(e,t.pdWhite,Rt(b,.07,1.2,g-_-.04,0,x,Ut+.6)),Y(e,t.pdBlue,Rt(b,.075,.06,g-_-.04,0,x,Ut+1.12))}}else{let y=ae(s.A,s.B,h),_=ae(s.A,s.B,m);for(let[b,x]of[[y,0],[_,0]])Y(e,t.alu,Rt(b,.14,1.38,.14,x,f(b),Ut+.69));let g=Math.max(1,Math.round((m-h)/2));for(let b=0;b<g;b++){let x=h+(m-h)*b/g,T=h+(m-h)*(b+1)/g,A=ae(s.A,s.B,(x+T)/2),S=f(A);for(let E of[.25,.7,1.15])Y(e,t.alu,Rt(A,.04,.04,T-x,0,S,Ut+E));Y(e,t.pdGrey,Rt(A,.1,.06,T-x,0,S,Ut+1.36)),b>0&&Y(e,t.alu,Rt(A,.06,1.34,.06,-(T-x)/2,S,Ut+.67))}}}}}function xd(s,t,e){let[n,i]=wo,r=2.35,o=ae(s.A,s.B,(n+i)/2),a=i-n,c=Ut-Se,l=Math.round(c/.165),u=a-1.6,f=u/l;for(let b=0;b<l;b++){let x=a/2-.8-(b+.5)*f,T=Ut-(b+1)*(c/l);Y(e,t.stairStep,Rt(o,r+.8,c/l,f,x,(-r+.8)/2,T+c/l/2)),Y(e,t.nosing,Rt(o,r+.8,.012,.05,x+f/2-.03,(-r+.8)/2,T+c/l+.006))}{let b=a/2-.8,x=b-u,T=bt(o,b,1.6,Ut),A=bt(o,x,1.6,Se),S=new te(1.25,.4,Math.hypot(u,c));S.rotateX(Math.atan2(c,u));let E=ye(S,o,(b+x)/2,1.6,(Ut+Se)/2);Y(e,t.escal,E);for(let R of[.95,2.25]){let w=new te(.03,.9,Math.hypot(u,c));w.rotateX(Math.atan2(c,u)),Y(e,t.glassRail,ye(w,o,(b+x)/2,R,(Ut+Se)/2+.6))}}for(let b of[-1,1])Y(e,t.platFace,Rt(o,.2,Ut-Se+1.2,a,0,b*(r+.1),(Ut+Se)/2-.6)),Y(e,t.glassRail,Rt(o,.03,1,a,0,b*(r+.05),Ut+.55)),Y(e,t.alu,Rt(o,.06,.06,a,0,b*(r+.05),Ut+1.08));Y(e,t.glassRail,Rt(o,r*2,1,.03,-a/2,0,Ut+.55)),Y(e,t.alu,Rt(o,r*2,.06,.06,-a/2,0,Ut+1.08));let p=ae(s.A,s.B,n-6);Y(e,t.tile,Rt(p,14,.1,26,0,0,Se-.05)),Y(e,t.ceiling,Rt(p,14,.1,26,0,0,me-1.3));for(let b of[-1,1])Y(e,t.ceiling,Rt(p,.2,me-1.3-Se,26,0,b*7,(me-1.3+Se)/2));Y(e,t.ceiling,Rt(p,14,me-1.3-Se,.2,-13,0,(me-1.3+Se)/2));for(let b=-10;b<=10;b+=4)for(let x of[-4,0,4]){let T=new ee(.3,.3,.04,16);Y(e,t.lamp,ye(T,p,b,x,me-1.37))}let d=pe(o.x,o.z),h=d.v+(-r+.1)*_l(o),m=d.v+.7*_l(o),y=d.u+(a/2-.8)*yl(o),_=d.u+(a/2-.8-u)*yl(o);nl(Math.min(h,m),Math.max(h,m),y,_,Ut,Se);let g=pe(p.x,p.z);an(g.v-6.5,g.u-12.5,g.v+6.5,_+.5,Se)}var _l=s=>s.nx*He.x+s.nz*He.z,yl=s=>s.dx*bl().x+s.dz*bl().z,bl=()=>Ie;function vl(s){let t=new Kt,e=new Map,n=ad(),[i,r,o,a]=s.tracks,c=[{name:"local",A:i,B:r,u0:Mn[0],u1:Mn[1],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:o,B:a,u0:un[0],u1:un[1],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let l of c)dd(l,n,e,t);return Zr(t,e),t.traverse(l=>{l instanceof Bt&&(l.castShadow=!0,l.receiveShadow=!0)}),t}var Po=["flats","office","tile","panel","old","hotel","grid","band"],Ml={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},_d={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},gt=512,nt=gt/4;function Sl(s,t){let e=document.createElement("canvas");e.width=e.height=gt;let n=document.createElement("canvas");n.width=n.height=gt;let i=e.getContext("2d"),r=n.getContext("2d"),o=qt(t);r.fillStyle="#fff",r.fillRect(0,0,gt,gt);let a=(h,m,y,_)=>{let g=o(),b=i.createLinearGradient(0,m,0,m+_);b.addColorStop(0,`rgb(${120+g*30|0},${130+g*30|0},${140+g*28|0})`),b.addColorStop(1,`rgb(${92+g*26|0},${100+g*26|0},${108+g*24|0})`),i.fillStyle=b,i.fillRect(h,m,y,_),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(h,m,y,_*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(h,m,y,_)},c=(h,m,y,_,g)=>{i.fillStyle=g,i.fillRect(h,m,y,_),r.fillStyle="#fff",r.fillRect(h,m,y,_)},l=(h,m)=>{for(let y=0;y<h;y++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*m})`,i.fillRect(o()*gt,o()*gt,2,2)},u=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,gt,gt),l(1200,.03);let h=t%2===0;for(let m=0;m<4;m++){let y=m*nt;i.fillStyle="#7d8288",i.fillRect(0,y+8,gt,nt-44);for(let _=0;_<4;_++){let g=_*nt;a(g+12,y+14,nt-24,nt-62),c(g+nt/2-2,y+14,4,nt-62,u),c(g+12,y+12,nt-24,3,u),c(g,y+8,7,nt-40,"#d9d6ce")}if(h){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,y+nt-38,gt,32);for(let _=0;_<8;_++)i.fillStyle="#c8ccd0",i.fillRect(_*nt/2,y+nt-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,y+nt-40,gt,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,y+nt-38,gt,32),i.fillStyle="rgba(0,0,0,.06)";for(let _=0;_<4;_++)i.fillRect(_*nt,y+nt-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,y+nt-38,gt,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,y+nt-5,gt,5);for(let _=0;_<4;_++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(_*nt+nt-48,y+nt-60,34,22),i.fillStyle="#9a9892",i.fillRect(_*nt+nt-44,y+nt-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,gt,gt),l(1e3,.03);for(let h=0;h<4;h++){let m=h*nt,y=m+nt*.3,_=nt*.5;for(let g=0;g<16;g++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(g*nt/4,m,1.5,y-m-4),i.fillRect(g*nt/4,y+_+4,1.5,m+nt-y-_-4);c(0,y-4,gt,_+8,u);for(let g=0;g<8;g++)a(g*nt/2+3,y+2,nt/2-6,_-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,y-4,gt,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,y+_+4,gt,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,gt,gt);for(let h=0;h<gt;h+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,h,gt,1);for(let h=0;h<gt;h+=4)for(let m=h/4%2*5;m<gt;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,h,1,4);for(let h=0;h<3e3;h++){let m=o();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*gt,(o()*gt/4|0)*4,9,3)}for(let h=0;h<4;h++){let m=h*nt,y=m+nt*.26,_=nt*.5;for(let g=0;g<4;g++){let b=nt*.7,x=g*nt+(nt-b)/2;c(x-4,y-4,b+8,_+8,u),a(x,y,b/2-2,_*.78),a(x+b/2+2,y,b/2-2,_*.78),a(x,y+_*.82,b,_*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(x,y,b,5),i.fillStyle="#c8bca6",i.fillRect(x-8,y+_+4,b+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,gt,gt),l(1500,.035);for(let h=0;h<gt;h+=nt/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(h,0,1.5,gt);for(let h=0;h<gt;h+=nt/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,h,gt,1.5);for(let h=0;h<4;h++){let m=h*nt;for(let y=0;y<4;y++){let _=1+(o()<.6?1:0);for(let g=0;g<_;g++){let b=nt*(.14+o()*.06),x=y*nt+nt*(_===1?.43:.18+g*.46)+(o()-.5)*6,T=m+nt*.16,A=nt*.68;c(x-3,T-3,b+6,A+6,u),a(x,T,b,A),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,T,b,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,gt,gt),l(2500,.05);for(let h=0;h<4;h++){let m=h*nt;for(let y=0;y<4;y++){if(o()<.08)continue;let _=nt*(.5+o()*.15),g=y*nt+(nt-_)/2,b=m+nt*.24,x=nt*.48;if(c(g-4,b-4,_+8,x+8,u),a(g,b,_/2-1.5,x),a(g+_/2+1.5,b,_/2-1.5,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(g,b,_,x*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(g-6,b+x+4,_+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(g+_+8,b+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(g+_+10,b+x*.55+4,12,12)),o()<.35){let T=i.createLinearGradient(0,b+x,0,b+x+44);T.addColorStop(0,"rgba(70,66,60,.16)"),T.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=T,i.fillRect(g+o()*_,b+x+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+nt-5,gt,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,gt,gt),l(900,.025);for(let h=0;h<4;h++){let m=h*nt;for(let y=0;y<4;y++){let _=nt*.42,g=y*nt+(nt-_)/2,b=m+nt*.3,x=nt*.42;c(g-3,b-3,_+6,x+6,"#c0c2c4"),a(g,b,_,x),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(g,b,_,5),i.fillRect(g,b,4,x)}}for(let h=0;h<=4;h+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(h*nt-3,0,6,gt)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,gt,gt),l(1200,.04);for(let h=0;h<4;h++)for(let m=0;m<4;m++){let y=m*nt,_=h*nt;a(y+16,_+14,nt-32,nt-40),c(y+nt/2-2,_+14,4,nt-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(y+16,_+14,nt-32,6),i.fillRect(y+16,_+14,5,nt-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(y+12,_+nt-26,nt-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,gt,gt),l(800,.025);for(let h=0;h<4;h++){let m=h*nt,y=m+nt*.22,_=nt*.6;for(let g=0;g<12;g++)a(g*gt/12+2,y,gt/12-4,_);for(let g=0;g<=12;g++)c(g*gt/12-2,y,4,_,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,y,gt,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+nt-14,gt,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+nt-4,gt,4)}}ie(i,gt,gt,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let f=i.getImageData(0,0,gt,gt),p=r.getImageData(0,0,gt,gt).data;for(let h=0;h<gt*gt;h++)f.data[h*4+3]=128+(p[h*4]>>1);i.putImageData(f,0,0);let d=new Re(e);return d.colorSpace=Ot,d.wrapS=d.wrapT=ge,d.anisotropy=8,d.name="win:"+s+t,d.premultiplyAlpha=!1,d}function Tl(s){let t=_d[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function wl(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var tt=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Io(s,t,e,n,i){let r=s.slice(0,-1),o=[],a=c=>(c[0]-t)*n+(c[1]-e)*i;for(let c=0;c<r.length;c++){let l=r[c],u=r[(c+1)%r.length],f=a(l),p=a(u);if(f>=0&&o.push(l),f>=0!=p>=0){let d=f/(f-p);o.push([l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d])}}return o.length<3?null:(o.push(o[0]),o)}function yd(s,t){let e=s.g,n=1e9,i=-1e9;for(let u of e){let f=u[0]*t.tx+u[1]*t.tz;n=Math.min(n,f),i=Math.max(i,f)}if(i-n<8.5)return[s];let r=(()=>{let u=7,f=s.key??String(s.id);for(let p=0;p<f.length;p++)u=u*31+f.charCodeAt(p)|0;return u})(),o=[n],a=n,c=0;for(;;){let u=4.5+3*tt(r*.013,c++,140);if(a+u>i-4)break;a+=u,o.push(a)}o.push(i);let l=[];for(let u=0;u<o.length-1;u++){let f=e;if(f=Io(f,t.tx*o[u],t.tz*o[u],t.tx,t.tz),!f||(f=Io(f,t.tx*o[u+1],t.tz*o[u+1],-t.tx,-t.tz),!f))continue;let p=tt(r*.017,u,141),d=3.05,h=s.h??10,m=Math.max(6.6,Math.min(h+3.2,h+(p<.3?-d:p<.75?0:p<.92?d:-2*d)));l.push({...s,key:(s.key??"o"+s.id)+"#"+u,g:f,h:m})}return l}function bd(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=qt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let c=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=c;for(let l=18;l<236;l+=30){let u=3+Math.floor(e()*4);for(let f=0;f<u;f++)e()<.5?t.fillRect(a+14+e()*24,l+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,l+e()*6,3,10+e()*14)}}let i=new Re(s);i.colorSpace=Ot;let r=new ne({map:i,roughness:.6,side:Ve});return r.userData.weather=.15,r}function vd(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=qt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=l=>(2-l)*128;{let l=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,l,512,128);for(let u=0;u<4;u++){let f=u*128,p=r[Math.floor(i()*r.length)];n.fillStyle=p,n.fillRect(f+2,l+2,124,22),n.fillStyle=p==="#f2f0ea"||p==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let h=0;h<5+i()*4;h++)n.fillRect(f+10+h*12+i()*3,l+7,8,3),n.fillRect(f+12+h*12,l+9+i()*4,3,8);let d=n.createLinearGradient(0,l+30,0,l+128);d.addColorStop(0,"#8c867a"),d.addColorStop(1,"#5a564e"),n.fillStyle=d,n.fillRect(f+6,l+34,116,90);for(let h=0;h<14;h++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(f+10+i()*100,l+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(f+6,l+34,116,5),i()<.5){n.fillStyle=p;for(let h=0;h<8;h++)n.fillStyle=h%2?p:"#f2f0ea",n.fillRect(f+6+h*14.5,l+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(f+62,l+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(f+8,l+36,40,86)}}{let l=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,l,512,128);for(let u=0;u<8;u++){let f=u*64,p=n.createLinearGradient(0,l+10,0,l+128);p.addColorStop(0,"#5a5e60"),p.addColorStop(.5,"#8a8274"),p.addColorStop(1,"#4a4844"),n.fillStyle=p,n.fillRect(f+3,l+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(f+3,l+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(f+8+i()*20,l+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(f+3,l+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,l,512,10)}{let l=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,l,512,128);for(let u=0;u<4;u++){let f=u*128,p=i();if(p<.5){n.fillStyle="#a8aaac",n.fillRect(f+6,l+20,116,108);for(let d=l+20;d<l+128;d+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(f+6,d,116,1.5)}else if(p<.8)n.fillStyle="#3a3c3e",n.fillRect(f+40,l+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(f+44,l+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(f+30,l+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(f+33,l+44,28,40);for(let d=0;d<6;d++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(f+35+d%3*8,l+48+Math.floor(d/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f,l+12,128,4)}}let a=new Re(e);a.colorSpace=Ot,a.wrapS=ge,a.anisotropy=8;let c=new ne({map:a,roughness:.3,metalness:.05,emissive:new vt(.2,.18,.15),emissiveMap:a});return c.name="lobby",c.userData.weather=0,c}function Md(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=qt(t),o=512,a=512,c=a/4,l=()=>{let f=r();return f<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+f*30|0},${116+f*30|0},${124+f*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let f=0;f<4;f++)for(let p=0;p<8;p++){let d=p*o/8,h=f*c,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(d+2,h+3,o/8-4,c-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(d+2,h+3,o/8-4,(c-6)*(.3+r()*.5)))}for(let f=0;f<4;f++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,f*c+c-9,o,7);for(let f=0;f<=8;f++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(f*o/8-1,0,2,a)}else if(s==="wood"){let f=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),f)for(let p=0;p<o;p+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(p+3,0,1,a);else for(let p=0;p<2500;p++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let p=0;p<4;p++){let d=p*c;for(let h=0;h<4;h++){let m=h*o/4,y=r();if(y<.35){let _=o/4*.6,g=m+(o/4-_)/2,b=d+c*.3,x=c*.35;i.fillStyle="#b4b6b4",i.fillRect(g-3,b-3,_+6,x+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(g,b,_,x),i.fillStyle="#a2a4a2",i.fillRect(g+_/2-1.5,b,3,x);for(let A=g+6;A<g+_;A+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(A,b,1.5,x);let T=i.createLinearGradient(0,b+x,0,b+x+50);T.addColorStop(0,"rgba(60,56,50,.22)"),T.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=T,i.fillRect(g+r()*_,b+x+4,3,50)}else if(y<.6){let _=o/4*.7,g=m+(o/4-_)/2,b=d+c*.12,x=c*.72;i.fillStyle="#a8aaa8",i.fillRect(g-3,b-3,_+6,x+6),i.fillStyle="#6e767c",i.fillRect(g,b,_,x),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(g,b,_*.5,x)),i.fillStyle="#9a9c9a",i.fillRect(g+_/2-1.5,b,3,x)}else y<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,d+c*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,d+c-4,o,4)}ie(i,o,a,{streaks:.35,stains:.22,cracks:f?0:.15,seed:t+3})}else{let f=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=f,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let p=0;p<a;p+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,p,o,1);for(let p=0;p<1500;p++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let p=0;p<4;p++){let d=p*c;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,d+6,o,c-40);for(let h=0;h<4;h++){let m=h*o/4;i.fillStyle=l(),i.fillRect(m+14,d+12,o/4-28,c-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,d+12,4,c-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,d+12,(o/4-28)*.5,c-56)),i.fillStyle="#d9d6ce",i.fillRect(m,d+6,6,c-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,d+c-36,o,32);for(let h=0;h<8;h++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(h*o/8,d+c-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,d+c-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,d+c-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,d+c-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,d+c-4,o,4);for(let h=0;h<4;h++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(h*o/4+o/4-46,d+c-58,34,22))}else if(s==="office"){let h=d+c*.28,m=c*.5;i.fillStyle="#b8bdc2",i.fillRect(0,h-3,o,m+6);for(let y=0;y<16;y++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(y*o/16,d,1.5,h-d-3),i.fillRect(y*o/16,h+m+3,1.5,d+c-h-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,d+(h-d)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,h-3,o,8);for(let y=0;y<8;y++)i.fillStyle=l(),i.fillRect(y*o/8+3,h+5,o/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(y*o/8+3,h,o/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,h,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,d+c-5,o,5)}else{for(let h=0;h<4;h++){if(s==="old"&&r()<.1)continue;let m=o/4*.58,y=h*o/4+(o/4-m)/2,_=d+c*.24,g=c*.48;if(i.fillStyle="#a9aca9",i.fillRect(y-4,_-4,m+8,g+8),i.fillStyle=l(),i.fillRect(y,_,m,g),i.fillStyle="#b9bcba",i.fillRect(y+m/2-2,_,4,g),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(y,_,m,g*.16),i.fillRect(y,_,m*.06,g),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(y-5,_+g+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(y,_,m,g*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(y+m+8,_+g*.55,30,20),i.fillStyle="#8a8985",i.fillRect(y+m+10,_+g*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(y+m+8,_+g*.2,26,g*.7);for(let b=0;b<g*.7;b+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(y+m+8,_+g*.2+b,26,2)}if(s==="old"&&r()<.3){let b=i.createLinearGradient(0,_+g,0,_+g+40);b.addColorStop(0,"rgba(70,68,64,.12)"),b.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=b,i.fillRect(y+r()*m,_+g+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,d+c-5,o,5)}}ie(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let u=new Re(n);return u.colorSpace=Ot,u.wrapS=u.wrapT=ge,u.anisotropy=8,u}var Sd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Al=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Td={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function El(s,t,e,n){let i={};for(let g of["glass","wood",...Po])for(let b=0;b<3;b++)i[g+b]=[];let r=[],o=[],a=[],c=[],l=[],u=s.filter(g=>g.part),f=new Set,p=(g,b)=>{let x=!1;for(let T=0,A=b.length-1;T<b.length;A=T++){let S=b[T],E=b[A];S[1]>g[1]!=E[1]>g[1]&&g[0]<(E[0]-S[0])*(g[1]-S[1])/(E[1]-S[1])+S[0]&&(x=!x)}return x};for(let g of u){let b=0,x=0;for(let T of g.g)b+=T[0],x+=T[1];b/=g.g.length,x/=g.g.length;for(let T of s)!T.part&&Math.abs(T.g[0][0]-b)<300&&Math.abs(T.g[0][1]-x)<300&&p([b,x],T.g)&&f.add(T.id)}if(n.riverside){let g=[];for(let b of s){if(b.part||b.key==="13105-bldg-35587"){g.push(b);continue}let x=0,T=0;for(let S of b.g)x+=S[0],T+=S[1];x/=b.g.length,T/=b.g.length;let A=n.riverside(x,T);A&&(b.h??0)<20?g.push(...yd(b,A)):g.push(b)}s=g}let d=new vt,h=0;for(let g of s){if(!g.part&&f.has(g.id))continue;let b=g.g;if(b.length<4)continue;let x=0,T=0;for(let B of b)x+=B[0],T+=B[1];x/=b.length,T/=b.length;let A=Math.hypot(x,T);if(A>n.radius||!n.keep(x,T)||e(x,T))continue;let S=Math.abs(wl(b));if(S<8)continue;let E=b.map(B=>t.height(B[0],B[1])).sort((B,z)=>B-z),R=E[Math.floor(E.length/4)],w=g.key?(()=>{let B=7;for(let z=0;z<g.key.length;z++)B=B*31+g.key.charCodeAt(z)|0;return B})():0,v=g.key?w*.0137:x,M=g.key?w*.0071:T,D=tt(v,M),P=g.h??(g.lv?g.lv*3.35+1.2:0);P||(P=(S<60?2+Math.floor(D*3):S<250?3+Math.floor(D*5):S<900?5+Math.floor(D*6):6+Math.floor(D*7))*3.3+1);let I=g.mh??(g.ml?g.ml*3.35:0);if(P-I<1)continue;let C=P<20&&S<420?n.riverside?.(x,T)??null:null,Z=!!C&&!g.key?.startsWith("13105-bldg-35587"),pt=tt(v,M,142)<.42?"old":tt(v,M,143)<.4?"tile":tt(v,M,144)<.6||P>10.5?"flats":"wood";Z&&pt==="wood"&&(P=Math.min(10,Math.max(6,P)));let dt=g.key==="13101-bldg-7903",lt=B=>{let z=0;for(let[U,N]of B)if(z+=N,D<z)return U;return B[B.length-1][0]},At=g.key?Td[g.key]:void 0,F=At?.kind??(dt?"office":Z?pt:P>55||P>35&&S>1500?"glass":P>24?lt([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):S<200?lt([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):lt([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),G=b.slice(0,-1);wl(b)<0&&(G=[...G].reverse());let zt=Math.floor(tt(v,M,8)*3),be=F==="glass"?[1.6,3.9]:F==="wood"?[2.6,3.1]:Ml[F],Ht=be[1]*(F==="glass"?1:.96+.08*tt(v,M,6)),$t=be[0]*(F==="glass"?1:.92+.16*tt(v,M,5)),Yt=Math.floor(tt(v,M,4)*4)/4,le=Sd[F],Fe=le[Math.floor(tt(v,M,2)*le.length)],ue={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};F==="glass"&&g.key&&ue[g.key]!==void 0&&(Fe=ue[g.key]),At?.tone!==void 0&&(Fe=At.tone),Z&&(Fe=Al[Math.floor(tt(v,M,145)*Al.length)]),dt&&(Fe=15131870),d.setHex(Fe).lerp(new vt(11052188),.1*tt(v,M,3)),F!=="glass"&&!Z&&At?.tone===void 0&&!dt&&d.multiplyScalar(.86+.08*tt(v,M,171)),F==="wood"&&d.lerp(new vt(9078139),.12+.2*tt(v,M,3));let Te=new vt(F==="glass"?5593178:7828332).multiplyScalar(.8+.3*tt(x,T,4)),H=R+P,at=R+I-(I>0?0:.5),ot=(B,z,U)=>{let N=.01+.03*(Math.abs(Math.sin(x*12.7+T*4.3)*9631.7)%1),k=1-N/(Math.sqrt(S)/2),O=B.map(j=>[x+(j[0]-x)*k,T+(j[1]-T)*k]),V=new sn;V.moveTo(O[0][0],-O[0][1]);for(let j of O.slice(1))V.lineTo(j[0],-j[1]);let W=new xn(V,{depth:U-z,bevelEnabled:!1});W.rotateX(-Math.PI/2),W.translate(0,z,0);let X=W.attributes.position,q=W.attributes.normal,K=W.attributes.uv;for(let j=0;j<X.count;j++){let Ct=q.getX(j),Mt=q.getZ(j);if(Math.abs(q.getY(j))>.5){K.setXY(j,0,0);continue}let ce=Math.abs(Ct)>Math.abs(Mt)?X.getZ(j)*Math.sign(Ct):-X.getX(j)*Math.sign(Mt);K.setXY(j,ce/($t*4)+Yt,(X.getY(j)-R-.8)/(Ht*4))}let J=W.index?W.toNonIndexed():W,ct=J.attributes.position,et=J.attributes.normal,it=J.attributes.uv,rt=[],Tt=[],yt=[],$=[];for(let j=0;j<ct.count;j+=3){let Ct=et.getY(j);if(Math.abs(Ct)>.5){if(Ct>0)for(let Mt=0;Mt<3;Mt++)$.push(ct.getX(j+Mt),ct.getY(j+Mt),ct.getZ(j+Mt));continue}for(let Mt=0;Mt<3;Mt++)rt.push(ct.getX(j+Mt),ct.getY(j+Mt),ct.getZ(j+Mt)),Tt.push(et.getX(j+Mt),et.getY(j+Mt),et.getZ(j+Mt)),yt.push(it.getX(j+Mt),it.getY(j+Mt))}let St=new Nt;St.setAttribute("position",new ft(rt,3)),St.setAttribute("normal",new ft(Tt,3)),St.setAttribute("uv",new ft(yt,2)),St.setAttribute("color",new ft(new Float32Array(rt.length).map((j,Ct)=>[d.r,d.g,d.b][Ct%3]),3)),i[F+zt].push(St);let Ft=new Nt;Ft.setAttribute("position",new ft($,3)),Ft.computeVertexNormals(),Ft.setAttribute("color",new ft(new Float32Array($.length).map((j,Ct)=>[Te.r,Te.g,Te.b][Ct%3]),3)),Ft.setAttribute("uv",new ft(new Float32Array($.length/3*2),2)),c.push(Ft)},_t=Z&&F!=="wood"&&P>9&&S>25&&tt(v,M,146)<.5,mt=F!=="glass"&&!Z&&P>17&&S>150&&!g.part&&tt(v,M,7)<.45;if(mt){let B=Ht*(1+Math.floor(tt(v,M,9)*2)),z=Math.sqrt(S/Math.PI),U=Math.max(.55,1-1.8/z);ot(G,at,H-B),ot(G.map(N=>[x+(N[0]-x)*U,T+(N[1]-T)*U]),H-B,H)}else if(_t){let B=1e9;for(let N of G)B=Math.min(B,(N[0]-x)*C.nx+(N[1]-T)*C.nz);let z=1.4+tt(v,M,147)*1.4,U=Io([...G,G[0]],x+C.nx*(B+z),T+C.nz*(B+z),C.nx,C.nz);ot(G,at,H-Ht),U&&ot(U.slice(0,-1),H-Ht,H)}else ot(G,at,H);if(F==="wood"){let B=0,z=0;for(let j=0;j<G.length;j++){let Ct=G[j],Mt=G[(j+1)%G.length],ce=Math.hypot(Mt[0]-Ct[0],Mt[1]-Ct[1]);ce>z&&(z=ce,B=j)}let U=G[B],N=G[(B+1)%G.length],k=(N[0]-U[0])/z,O=(N[1]-U[1])/z,V=-O,W=k,X=1e9,q=-1e9,K=1e9,J=-1e9;for(let j of G){let Ct=(j[0]-x)*k+(j[1]-T)*O,Mt=(j[0]-x)*V+(j[1]-T)*W;X=Math.min(X,Ct),q=Math.max(q,Ct),K=Math.min(K,Mt),J=Math.max(J,Mt)}let ct=.35;X-=ct,q+=ct,K-=ct,J+=ct;let et=(j,Ct)=>[x+k*j[0]+V*j[1],Ct,T+O*j[0]+W*j[1]],it=tt(v,M,60)<.3,rt=Math.min(2.2,(J-K)*(it?.18:.3)),Tt=[],yt=(j,Ct,Mt)=>{Tt.push(...j,...Ct,...Mt,...j,...Mt,...Ct)},$=H-.1;if(it){let j=et([X,K],$),Ct=et([q,K],$),Mt=et([q,J],$+rt),ce=et([X,J],$+rt);yt(j,Ct,Mt),yt(j,Mt,ce),yt(et([X,K],$),et([X,J],$),ce),yt(et([q,K],$),Mt,et([q,J],$)),yt(et([X,J],$),et([q,J],$),Mt),yt(et([X,J],$),Mt,ce)}else{let j=(K+J)/2,Ct=et([X,j],$+rt),Mt=et([q,j],$+rt);yt(et([X,K],$),et([q,K],$),Mt),yt(et([X,K],$),Mt,Ct),yt(et([q,J],$),et([X,J],$),Ct),yt(et([q,J],$),Ct,Mt),yt(et([X,K],$),Ct,et([X,J],$)),yt(et([q,K],$),et([q,J],$),Mt)}let St=new Nt;St.setAttribute("position",new ft(Tt,3)),St.computeVertexNormals(),St.setAttribute("uv",new ft(new Float32Array(Tt.length/3*2),2));let Ft=new vt([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(tt(v,M,61)*8)]).multiplyScalar(.85+.3*tt(v,M,62));St.setAttribute("color",new ft(new Float32Array(Tt.length).map((j,Ct)=>[Ft.r,Ft.g,Ft.b][Ct%3]),3)),a.push(St)}if(A<380&&F!=="glass"&&!g.part&&P<40&&S>40){let B=-1,z=0;for(let U=0;U<G.length;U++){let N=G[U],k=G[(U+1)%G.length],O=k[0]-N[0],V=k[1]-N[1],W=Math.hypot(O,V);if(W<5)continue;let X=V/W,q=-O/W,K=10-N[0],J=-8-N[1],ct=(X*K+q*J)/Math.hypot(K,J);ct>B&&(B=ct,z=U)}if(B>0){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]),O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=(K,J,ct,et,it,rt,Tt)=>{let yt=new te(K,J,ct);yt.rotateY(Math.atan2(O,V)-Math.PI/2),yt.translate(et,it,rt),yt.deleteAttribute("uv"),yt.setAttribute("uv",new ft(new Float32Array(yt.attributes.position.count*2),2));let $=new vt(Tt);yt.setAttribute("color",new ft(new Float32Array(yt.attributes.position.count*3).map((St,Ft)=>[$.r,$.g,$.b][Ft%3]),3)),l.push(yt)};for(let K of[.15+tt(v,M,15)*.2,.6+tt(v,M,16)*.3]){let J=U[0]+O*k*K+W*.18,ct=U[1]+V*k*K+X*.18;q(.12,P,.12,J,R+P/2,ct,tt(v,M,17)<.5?9211014:7237740)}if(tt(v,M,18)<.4&&P<26){let K=U[0]+O*(k-1.3)+W*1,J=U[1]+V*(k-1.3)+X*1,ct=tt(v,M,19)<.5?7305844:9078912,et=Math.max(1,Math.floor(P/3.1));for(let it=1;it<=et;it++){let rt=R+it*3.1;q(2.4,.12,1.6,K,rt,J,ct),q(2.4,1,.06,K+W*.8,rt+.55,J+X*.8,ct)}for(let[it,rt]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])q(.1,P,.1,K+O*it+W*rt,R+P/2,J+V*it+X*rt,ct)}}}if(A<500&&!g.part&&I===0&&F!=="wood"&&!Z&&g.key!=="13105-bldg-35587"&&S>(F==="old"?40:80)&&P>6)for(let B=0;B<G.length;B++){let z=G[B],U=G[(B+1)%G.length],N=Math.hypot(U[0]-z[0],U[1]-z[1]);if(N<2.5)continue;let k=(U[0]-z[0])/N,O=(U[1]-z[1])/N,V=O,W=-k,X=F==="glass"?5.5:3.6,q=(z[0]+U[0])/2+V*.08,K=(z[1]+U[1])/2+W*.08,J=new Jt(N,X+.6);J.rotateY(Math.atan2(V,W)),J.translate(q,R-.6+(X+.6)/2,K);let ct=F==="glass"||F==="office"||F==="band"||F==="grid"?tt(v,M,80)<.75?1:0:tt(v+B,M,81)<.7?0:tt(v+B,M,82)<.5?2:1,et=J.attributes.uv;for(let it=0;it<et.count;it++)et.setXY(it,et.getX(it)*N/12+tt(v+B,M,83),(ct+et.getY(it))/3);o.push(J.toNonIndexed())}if(A<480&&P<45&&F!=="glass"&&!g.part&&tt(v,M,12)<(F==="old"||F==="tile"?.7:.45)){let B=-1,z=0;for(let U=0;U<G.length;U++){let N=G[U],k=G[(U+1)%G.length],O=k[0]-N[0],V=k[1]-N[1],W=Math.hypot(O,V);if(W<4)continue;let X=V/W,q=-O/W,K=10-N[0],J=-8-N[1],ct=(X*K+q*J)/Math.hypot(K,J);ct>B&&(B=ct,z=U)}if(B>.2){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]),O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=Math.min(P-5,3+tt(v,M,13)*5),K=R+3.2+q/2,J=U[0]+O*.7+W*.55,ct=U[1]+V*.7+X*.55,et=new Jt(.9,q);et.rotateY(Math.atan2(O,V)),et.translate(J,K,ct);let it=Math.floor(tt(v,M,14)*8),rt=et.attributes.uv;for(let Tt=0;Tt<rt.count;Tt++)rt.setXY(Tt,(it+rt.getX(Tt))/8,rt.getY(Tt));r.push(et.toNonIndexed())}}if(A<420&&P>10&&P<50&&F!=="glass"&&F!=="wood"&&!g.part&&(tt(v,M,90)<.35||g.key==="13105-bldg-35587")){let B=-1,z=0;for(let U=0;U<G.length;U++){let N=G[U],k=G[(U+1)%G.length],O=k[0]-N[0],V=k[1]-N[1],W=Math.hypot(O,V);if(W<6)continue;let X=V/W,q=-O/W,K=10-N[0],J=-8-N[1],ct=(X*K+q*J)/Math.hypot(K,J);ct>B&&(B=ct,z=U)}if(B>.3){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]),O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=Math.min(k*.5,3+tt(v,M,91)*4),K=1.1,J=k*(.3+.4*tt(v,M,92)),ct=new Jt(K,q);ct.rotateZ(Math.PI/2),ct.rotateY(Math.atan2(W,X)),ct.translate(U[0]+O*J+W*.12,H-1.6,U[1]+V*J+X*.12);let et=g.key==="13105-bldg-35587"?0:Math.floor(tt(v,M,93)*8),it=ct.attributes.uv;for(let rt=0;rt<it.count;rt++)it.setXY(rt,(et+it.getX(rt))/8,it.getY(rt));r.push(ct.toNonIndexed())}}if(A<450&&S>40&&!g.part){let B=Math.min(10,2+Math.floor(S/90));for(let z=0;z<B;z++){let U=G[Math.floor(tt(x,T,10+z)*G.length)],N=.25+.5*tt(x,T,20+z),k=x+(U[0]-x)*N,O=T+(U[1]-T)*N,V=z===0&&S>200,W=V?3+tt(x,T,30)*4:.8+tt(x,T,31+z)*1.2,X=V?2.4+tt(x,T,32)*1.5:.7+tt(x,T,33+z)*.6,q=new te(W,X,V?W*.8:W*.6);q.rotateY(tt(x,T,34)*3),q.translate(k,H+X/2,O);let K=new vt(V?10525844:12763320).multiplyScalar(.85+.2*tt(x,T,35+z));q.deleteAttribute("uv"),q.setAttribute("uv",new ft(new Float32Array(q.attributes.position.count*2),2)),q.setAttribute("color",new ft(new Float32Array(q.attributes.position.count*3).map((J,ct)=>[K.r,K.g,K.b][ct%3]),3)),l.push(q)}}let Q=(B,z,U,N,k,O,V,W)=>{let X=new te(B,z,U);X.rotateY(V),X.translate(N,k,O),X.deleteAttribute("uv"),X.setAttribute("uv",new ft(new Float32Array(X.attributes.position.count*2),2));let q=W instanceof vt?W:new vt(W);X.setAttribute("color",new ft(new Float32Array(X.attributes.position.count*3).map((K,J)=>[q.r,q.g,q.b][J%3]),3)),l.push(X)},Et=(B,z,U,N,k,O)=>{let V=new ee(B,B,z,10);V.translate(U,N,k),V.deleteAttribute("uv"),V.setAttribute("uv",new ft(new Float32Array(V.attributes.position.count*2),2));let W=new vt(O);V.setAttribute("color",new ft(new Float32Array(V.attributes.position.count*3).map((X,q)=>[W.r,W.g,W.b][q%3]),3)),l.push(V.toNonIndexed())};if((A<450||F==="glass"&&A<900)&&!g.part){let B=mt?G.map(N=>{let k=Math.sqrt(S/Math.PI),O=Math.max(.55,1-1.8/k);return[x+(N[0]-x)*O,T+(N[1]-T)*O]}):G,z=F==="glass"?new vt(6975604):d.clone().multiplyScalar(.9),U=F==="glass"?2.2:.9+.4*tt(v,M,40);for(let N=0;N<B.length;N++){let k=B[N],O=B[(N+1)%B.length],V=Math.hypot(O[0]-k[0],O[1]-k[1]);V<.5||Q(V+.2,U,.22,(k[0]+O[0])/2,H+U/2,(k[1]+O[1])/2,Math.atan2(O[0]-k[0],O[1]-k[1])+Math.PI/2,z)}if(F!=="glass"&&S>40&&S<500&&tt(v,M,41)<.4){let N=x+(tt(v,M,42)-.5)*2,k=T+(tt(v,M,43)-.5)*2;Et(.85,1.5,N,H+1.2+.75,k,12105390);for(let[O,V]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Q(.1,1.2,.1,N+O,H+.6,k+V,0,7105640)}if(P>24&&tt(v,M,44)<.35){let N=x+(tt(v,M,45)-.5)*3,k=T+(tt(v,M,46)-.5)*3,O=3+tt(v,M,47)*6;Et(.05,O,N,H+O/2,k,9079430)}if(F!=="glass"&&A<600&&P<40&&tt(v,M,48)<.2){let N=tt(v,M,49)*3;Q(5.5,2.4,.15,x,H+2.6,T,N,[15263456,12073518,2775690][Math.floor(tt(v,M,50)*3)]);for(let k of[-2.2,0,2.2])Q(.12,1.4,.12,x+Math.cos(N)*k,H+.7,T-Math.sin(N)*k,N,5921366)}}if(At?.fins!==void 0)for(let B=0;B<G.length;B++){let z=G[B],U=G[(B+1)%G.length],N=Math.hypot(U[0]-z[0],U[1]-z[1]);if(N<3)continue;let k=(U[0]-z[0])/N,O=(U[1]-z[1])/N,V=O,W=-k,X=Math.atan2(k,O)-Math.PI/2;for(let q=.75;q<N-.3;q+=1.5)Q(.12,P,.55,z[0]+k*q+V*.28,R+P/2,z[1]+O*q+W*.28,X,At.fins)}if(g.key==="13101-bldg-9348"){let B=Math.min(9,Math.sqrt(S)*.5),z=9,U=5921886;for(let[N,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])Q(.18,z,.18,x+N*B/2,H+z/2,T+k*B/2,0,U);for(let N=H+1.5;N<=H+z;N+=1.5){for(let O of[-1,1])Q(B,.1,.1,x,N,T+O*B/2,0,U),Q(.1,.1,B,x+O*B/2,N,T,0,U);let k=Math.hypot(B,1.5);for(let O of[-1,1]){let V=new te(.07,k,.07);V.rotateZ(Math.atan2(B,1.5)*(O>0?1:-1)),V.translate(x,N-.75,T+O*B/2),V.deleteAttribute("uv"),V.setAttribute("uv",new ft(new Float32Array(V.attributes.position.count*2),2));let W=new vt(U);V.setAttribute("color",new ft(new Float32Array(V.attributes.position.count*3).map((X,q)=>[W.r,W.g,W.b][q%3]),3)),l.push(V)}}}if(g.key==="13101-bldg-9349"){let B=[],z=[x,H+6.5,T];for(let $=0;$<G.length;$++){let St=G[$],Ft=G[($+1)%G.length];B.push(St[0],H,St[1],Ft[0],H,Ft[1],z[0],z[1],z[2])}let U=new Nt;U.setAttribute("position",new ft(B,3)),U.computeVertexNormals(),U.setAttribute("uv",new ft(new Float32Array(B.length/3*2),2));let N=new vt(9212054);U.setAttribute("color",new ft(new Float32Array(B.length).map(($,St)=>[N.r,N.g,N.b][St%3]),3)),a.push(U);let k=0,O=1;for(let $=0;$<G.length;$++){let St=G[$],Ft=G[($+1)%G.length],j=Math.hypot(Ft[0]-St[0],Ft[1]-St[1]);if(j<3)continue;let Ct=(Ft[1]-St[1])/j;Ct<O&&(O=Ct,k=$)}let V=G[k],W=G[(k+1)%G.length],X=Math.hypot(W[0]-V[0],W[1]-V[1]),q=(W[0]-V[0])/X,K=(W[1]-V[1])/X,J=K,ct=-q,et=Math.atan2(q,K)-Math.PI/2,it=7314636,rt=X*.22,Tt=V[0]+q*rt+J*1.1,yt=V[1]+K*rt+ct*1.1;for(let $=R+3;$<H-.5;$+=3)Q(3.2,.12,2,Tt,$,yt,et,8225416),Q(3.2,1.1,.05,Tt+J*1,$+.6,yt+ct*1,et,it),Q(.05,1.1,2,Tt+q*1.6,$+.6,yt+K*1.6,et,it),Q(.05,1.1,2,Tt-q*1.6,$+.6,yt-K*1.6,et,it);for(let[$,St]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Q(.12,H-R,.12,Tt+q*$+J*St,R+(H-R)/2,yt+K*$+ct*St,et,it)}if(A<320&&!g.part&&I===0&&P<70&&(F==="office"||F==="tile"||F==="old"||F==="flats"||F==="grid"||F==="hotel")||dt){let B=d.clone().lerp(new vt(15921386),.25),z=d.clone().multiplyScalar(.92);for(let U=0;U<G.length;U++){let N=G[U],k=G[(U+1)%G.length],O=Math.hypot(k[0]-N[0],k[1]-N[1]);if(O<4)continue;let V=(k[0]-N[0])/O,W=(k[1]-N[1])/O,X=W,q=-V,K=Math.atan2(V,W)-Math.PI/2,J=10-N[0],ct=-8-N[1];if((X*J+q*ct)/Math.hypot(J,ct)<-.25)continue;let et=(Tt,yt)=>Math.abs(X)>Math.abs(q)?yt*Math.sign(X):-Tt*Math.sign(q),it=et(N[0],N[1]),rt=et(k[0],k[1]);if(F!=="flats"||tt(v,M,70)<.5){let Tt=Math.min(it,rt),yt=Math.max(it,rt),$=-Yt*4*$t;for(let St=Math.ceil((Tt+.4-$)/$t);St*$t+$<yt-.4;St++){let Ft=(St*$t+$-it)/(rt-it)*O;Ft<.4||Ft>O-.4||Q(.32,P-.4,.2,N[0]+V*Ft+X*.1,R+(P-.4)/2,N[1]+W*Ft+q*.1,K,B)}}if(!dt)for(let Tt=R+.8+Ht;Tt<H-1.5;Tt+=Ht)Q(O,.22,.16,(N[0]+k[0])/2+X*.08,Tt-.11,(N[1]+k[1])/2+q*.08,K,z);Q(O+.3,.45,.4,(N[0]+k[0])/2+X*.18,H-.25,(N[1]+k[1])/2+q*.18,K,B)}}if(A<320&&!g.part&&!Z&&(F==="old"||F==="tile"||F==="office"||F==="grid")&&P<45){let B=0;for(let z=0;z<G.length&&B<36;z++){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]);if(k<4)continue;let O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=Math.atan2(O,V)-Math.PI/2,K=10-U[0],J=-8-U[1];if((W*K+X*J)/Math.hypot(K,J)<-.1)continue;let ct=Math.floor((P-.8)/Ht);for(let et=1;et<ct&&B<36;et++)for(let it=$t*.5;it<k-.6&&B<36;it+=$t){if(tt(v+it*1.3,M+et*2.1+z,176)>.16)continue;let rt=U[0]+O*it+W*.22,Tt=U[1]+V*it+X*.22,yt=R+.8+et*Ht-Ht*.08;Q(.78,.56,.3,rt,yt,Tt,q,13289664),Q(.7,.04,.45,rt+W*.02,yt-.3,Tt+X*.02,q,5921366),B++}}}if((F==="flats"||F==="wood")&&A<360&&!g.part){let B=-1,z=0;for(let U=0;U<G.length;U++){let N=G[U],k=G[(U+1)%G.length],O=k[0]-N[0],V=k[1]-N[1],W=Math.hypot(O,V);if(W<(F==="wood"?3:5))continue;let X=V/W,q=-O/W,K=10-N[0],J=-8-N[1],ct=(X*K+q*J)/Math.hypot(K,J);ct>B&&(B=ct,z=U)}if(B>0){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]),O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=Math.atan2(O,V)-Math.PI/2,K=(U[0]+N[0])/2,J=(U[1]+N[1])/2,ct=Math.floor((H-R)/Ht);for(let et=1;et<ct;et++){let it=R+.8+et*Ht;if(F==="wood"){if(tt(v,M+et,52)<.3)continue;let rt=Math.min(k-.6,3.6);Q(rt,.08,.8,K+W*.4,it,J+X*.4,q,9079428),Q(rt,.05,.05,K+W*.8,it+.95,J+X*.8,q,10132632);for(let Tt of[-rt/2,0,rt/2])Q(.04,.95,.04,K+O*Tt+W*.8,it+.48,J+V*Tt+X*.8,q,10132632);Q(rt*.9,.035,.035,K+W*.55,it+1.75,J+X*.55,q,13158592),tt(v,M+et,53)<.6&&Q(.75,.55,.28,K+O*(rt/2-.5)+W*.3,it+.32,J+V*(rt/2-.5)+X*.3,q,13947594);continue}Q(k-.4,.16,1,K+W*.5,it,J+X*.5,q,14210768),Q(k-.4,1,.1,K+W*1,it+.55,J+X*1,q,d.clone().lerp(new vt(15789800),.5));for(let rt=-k/2+1;rt<k/2-1;rt+=$t){tt(v+rt,M+et,51)<.45&&Q(.8,.55,.3,K+O*rt+W*.35,it+.36,J+V*rt+X*.35,q,13684422);let Tt=tt(v+rt,M+et,172);if(Tt<.3&&A<300){let yt=.5+Tt*1.2,$=.4+tt(v+rt,M+et,173)*.5;Q(yt,$,.04,K+O*(rt+.6)+W*.75,it+1.6-$/2,J+V*(rt+.6)+X*.75,q,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(tt(v+rt,M+et,174)*6)])}else Tt<.45&&Q(.6,.7,.5,K+O*(rt-.5)+W*.45,it+.43,J+V*(rt-.5)+X*.45,q,[6974576,9075298,4872810][Math.floor(tt(v+rt,M+et,175)*3)])}}}}if(Z&&A<420&&F!=="wood"){let B=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let z=0;z<G.length;z++){let U=G[z],N=G[(z+1)%G.length],k=Math.hypot(N[0]-U[0],N[1]-U[1]);if(k<3)continue;let O=(N[0]-U[0])/k,V=(N[1]-U[1])/k,W=V,X=-O,q=Math.atan2(O,V)-Math.PI/2,K=-(W*C.nx+X*C.nz),J=10-U[0],ct=-8-U[1],et=(W*J+X*ct)/Math.hypot(J,ct);if(K<.5&&et<.4)continue;let it=(U[0]+N[0])/2,rt=(U[1]+N[1])/2,Tt=Math.floor((P-.8)/Ht),yt=($,St)=>tt(v+z*3.1,M+$*1.7,St);for(let $=1;$<=Tt-(_t&&K>.5?1:0);$++){let St=R+.8+$*Ht-Ht+.05;if($===1)continue;let Ft=yt($,150);if(K>.5&&Ft<.62){let j=Math.min(k-.5,2.4+yt($,151)*3),Ct=(yt($,152)-.5)*(k-j)*.8,Mt=it+O*Ct,ce=rt+V*Ct,we=.75+yt($,153)*.35;Q(j,.14,we,Mt+W*we/2,St,ce+X*we/2,q,10131086);let zo=yt($,154)<.45,ki=zo?d.clone().lerp(new vt(14210252),.4):new vt(6185054);if(zo)Q(j,1,.06,Mt+W*we,St+.55,ce+X*we,q,ki);else{Q(j,.05,.06,Mt+W*we,St+1.05,ce+X*we,q,ki);for(let ve=-j/2;ve<=j/2+.01;ve+=.12)Q(.025,1,.025,Mt+O*ve+W*we,St+.55,ce+V*ve+X*we,q,ki);for(let ve of[-1,1])Q(.05,1,we,Mt+O*ve*j/2+W*we/2,St+.55,ce+V*ve*j/2+X*we/2,q,ki)}if(yt($,155)<.75){let ve=j/2-.5;Q(.78,.58,.3,Mt+O*ve+W*.3,St+.36,ce+V*ve+X*.3,q,13618372)}if(yt($,156)<.6){let ve=j*.85,Gi=we*.55;Q(ve,.035,.035,Mt+W*Gi,St+1.85,ce+X*Gi,q,12105904);let ko=2+Math.floor(yt($,157)*4);for(let Nn=0;Nn<ko;Nn++){let Go=-ve/2+.3+(ve-.6)*(Nn+.5)/ko,tc=.35+yt($+Nn,158)*.35,Vo=.45+yt($+Nn,159)*.5;Q(tc,Vo,.03,Mt+O*Go+W*Gi,St+1.83-Vo/2,ce+V*Go+X*Gi,q,B[Math.floor(yt($+Nn,160)*B.length)])}}}else if(Ft<.85){let j=(yt($,161)-.5)*(k-1.2);Q(.78,.56,.3,it+O*j+W*.2,St+.45,rt+V*j+X*.2,q,13289664),Q(.7,.04,.4,it+O*j+W*.22,St+.15,rt+V*j+X*.22,q,6974054)}}if(K>.5||et>.6){let $=(tt(v+z,M,162)-.5)*(k-.6);if(Q(.1,P-.4,.1,it+O*$+W*.1,R+(P-.4)/2,rt+V*$+X*.1,q,9079428),Q(.06,P*.6,.06,it+O*($+.25)+W*.08,R+P*.3,rt+V*($+.25)+X*.08,q,10127978),tt(v+z,M,163)<.35&&k>3.5){let St=new Jt(.55,1.4+tt(v+z,M,164)*1.2);St.rotateZ(Math.PI/2),St.rotateY(Math.atan2(W,X)),St.translate(it+O*(-$*.5)+W*.08,R+3.4+tt(v+z,M,165)*1.5,rt+V*(-$*.5)+X*.08);let Ft=Math.floor(tt(v+z,M,166)*8),j=St.attributes.uv;for(let Ct=0;Ct<j.count;Ct++)j.setXY(Ct,(Ft+j.getX(Ct))/8,j.getY(Ct));r.push(St.toNonIndexed())}}}if(_t){let z=1e9,U=0;for(let it=0;it<G.length;it++){let rt=G[it],Tt=G[(it+1)%G.length];if(Math.hypot(Tt[0]-rt[0],Tt[1]-rt[1])<2)continue;let $=((rt[0]+Tt[0])/2-x)*C.nx+((rt[1]+Tt[1])/2-T)*C.nz;$<z&&(z=$,U=it)}let N=G[U],k=G[(U+1)%G.length],O=Math.hypot(k[0]-N[0],k[1]-N[1]),V=(k[0]-N[0])/O,W=(k[1]-N[1])/O,X=W,q=-V,K=Math.atan2(V,W)-Math.PI/2,J=(N[0]+k[0])/2,ct=(N[1]+k[1])/2,et=H-Ht;Q(O,.05,.05,J+X*.1,et+1.1,ct+q*.1,K,6974570);for(let it=-O/2;it<=O/2;it+=1.2)Q(.04,1.1,.04,J+V*it+X*.1,et+.55,ct+W*it+q*.1,K,6974570);tt(v,M,167)<.5&&Q(.9,.6,.35,J+V*O*.25+X*.6,et+.3,ct+W*O*.25+q*.6,K,13158078)}if(tt(v,M,168)<.45&&S>30){let U=(tt(v,M,169)-.5)*2,N=(tt(v,M,170)-.5)*2;Q(2.2,2.5,2.2*1.2,x+U,H+1.25,T+N,Math.atan2(C.tx,C.tz),d.clone().multiplyScalar(.92))}}h++}let m=new Kt,y=(g,b)=>{for(let x=0;x<g.length;x+=500){let T=Xe(g.slice(x,x+500).map(S=>S.index?S.toNonIndexed():S),!1);if(!T)continue;let A=new Bt(T,b);A.castShadow=!0,A.receiveShadow=!0,m.add(A)}};["glass","wood",...Po].forEach((g,b)=>{for(let x=0;x<3;x++){if(!i[g+x].length)continue;let T=g==="glass"||g==="wood"?Md(g,11+b*7+x*101):Sl(g,11+b*7+x*101),A=new ne({vertexColors:!0,map:T,roughness:g==="glass"?.06:.85,metalness:g==="glass"?.75:0});A.name="facade_"+g,A.userData.weather=g==="wood"?.45:g==="old"?.15:g==="tile"?.1:.06,g!=="glass"&&g!=="wood"&&Object.assign(A.userData,Tl(g)),y(i[g+x],A)}});{let g=new ne({vertexColors:!0,roughness:.75,metalness:.15,side:Ve});g.userData.weather=.8,y(a,g)}y(r,bd()),y(o,vd());{let g=new ne({vertexColors:!0,roughness:.9});g.userData.weather=.3,y(c,g)}{let g=new ne({vertexColors:!0,roughness:.7,metalness:.1});g.userData.weather=.15,y(l,g)}return console.log("town:",h,"buildings"),m}var Lo={kept:0,dropped:0,trees:[]};function Rl(s,t,e=()=>!0){let n=qt(91),i=[];for(let h of s.roads){let m={primary:14,secondary:12,tertiary:9}[h.k];if(!m||h.bridge)continue;let y=new ln(h.g);if(!(y.len<20))for(let _ of[1,-1]){let g=y.offset(_*(m/2+1.3),2);for(let b=6+n()*8;b<g.len;b+=11+n()*6){let x=g.at(b);Math.hypot(x.x,x.z)>700||i.push({x:x.x,z:x.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let h of s.landuse??[]){if(!["park","grass","recreation_ground"].includes(h.k))continue;let m=1e9,y=1e9,_=-1e9,g=-1e9;for(let[x,T]of h.g)m=Math.min(m,x),_=Math.max(_,x),y=Math.min(y,T),g=Math.max(g,T);if(Math.hypot((m+_)/2,(y+g)/2)>800)continue;let b=(x,T)=>{let A=!1,S=h.g;for(let E=0,R=S.length-1;E<S.length;R=E++){let[w,v]=S[E],[M,D]=S[R];v>T!=D>T&&x<(M-w)*(T-v)/(D-v)+w&&(A=!A)}return A};for(let x=m;x<_;x+=9)for(let T=y;T<g;T+=9){let A=x+n()*6,S=T+n()*6;!b(A,S)||n()<.35||i.push({x:A,z:S,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let r=i.length;for(let h=i.length-1;h>=0;h--)e(i[h].x,i[h].z,1)||i.splice(h,1);Lo.kept=i.length,Lo.dropped=r-i.length,Lo.trees=i.map(h=>[h.x,h.z]);let o=[[],[],[],[]],a=[[],[],[],[]],c=[],l=new ee(.09,.16,1,6);l.translate(0,.5,0);let u=new Jt(1,1);u.userData.keepUV=!0;for(let h of i){let m=t.height(h.x,h.z);c.push(Pi(l,h.x,m,h.z,1.6,h.h*.55,1.6));let y=h.tone==="autumn"?a:o;if(h.h>=5){let g=h.w,b=h.h*.62,x=m+h.h-b*.55,T=h.x,A=h.z,S=h.tone==="autumn"?.6:1,E=Math.round(g*g*b*5.5*S),R=new L(.45,.75,.48).normalize();for(let w=0;w<E;w++){let v=n()*6.283,M=1-n()*1.75,D=Math.sqrt(Math.max(0,1-M*M)),P=.86+.14*Math.sin(v*3+h.x)*Math.cos(M*4+h.z),I=Math.pow(n(),.35),C=(.55+.45*I)*P,Z=Math.cos(v)*D*C,pt=M*C,xt=Math.sin(v)*D*C,dt=T+Z*g,lt=x+pt*b*.55,At=A+xt*g,F=new L(Z,pt*1.3+.15,xt).normalize(),G=F.dot(R),zt=I<.55?0:G<-.1?1:G<.45?2:3,be=.55+n()*.45;for(let Ht of[0,1.5708]){let $t=Pi(u,dt,lt,At,be,be,be,n()*6.283+Ht,(n()-.5)*1.4,(n()-.5)*1.4),Yt=$t.attributes.normal;for(let le=0;le<Yt.count;le++)Yt.setXYZ(le,F.x,F.y,F.z);y[zt].push($t)}}for(let w=0;w<6;w++){let v=n()*6.283,M=g*(.4+n()*.35),D=b*(.2+n()*.3),P=Math.hypot(M,D),I=new ee(.05,.11,P,5);I.translate(0,P/2,0),c.push(Pi(I,h.x,m+h.h*.42,h.z,1,1,1,-v,-Math.atan2(M,D)))}continue}let _=3+Math.floor(n()*3);for(let g=0;g<_;g++){let b=n()*6.283,x=h.w*(.2+n()*.4),T=h.x+Math.cos(b)*x,A=h.z+Math.sin(b)*x,S=m+h.h*(.3+n()*.4),E=h.w*(.4+n()*.3),R=h.h*(.4+n()*.3);il(y,n,T,S-R*.3,A,E,R,E*(.7+n()*.5))}}let f=new Kt,p=[2372380,3821354,5203510,6781002],d=[4863526,7228464,9070136,8024134];return o.forEach((h,m)=>qr(f,bo(p[m]),h)),a.forEach((h,m)=>qr(f,bo(d[m]),h)),qr(f,new ne({color:3879208,roughness:.9}),c),f.traverse(h=>{h instanceof Bt&&(h.castShadow=!0,h.receiveShadow=!0)}),f}var Kr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Cl(s,t,e,n){let i=new Kt,r=ht(15658214,{map:"asphalt_02",rough:.92}),o=ht(12434098,{rough:.8}),a=ht(14211282,{rough:.5,metal:.3}),c=[],l=[],u=[],f=[],p=[];for(let d of s.roads){let h=Kr[d.k];if(!h||d.bridge)continue;let m=d.g.filter(x=>Math.hypot(x[0],x[1])<900);if(m.length<2)continue;let y=new ln(m);if(y.len<4)continue;let _=x=>{let T=y.at(x);return e.height(T.x,T.z)+.06},g=-1,b=x=>{if(g>=0&&x-g>2){if(c.push(qe(y,[[h/2,0],[-h/2,0]],_,{s0:g,s1:x,step:3,tile:6})),h>=9)for(let T of[h/2-.4,-(h/2-.4)])l.push(qe(y,[[T+.08,.01],[T-.08,.01]],_,{s0:g,s1:x,step:3}));if(h>=8)for(let T=g+2;T+5<x;T+=10)l.push(qe(y,[[.07,.012],[-.07,.012]],_,{s0:T,s1:T+5,step:2.5}));if(h>=6)for(let T of[1,-1]){let A=T*h/2,S=T>0?[[A+.22,-.05],[A+.22,.15],[A,.15],[A,-.05]]:[[A,-.05],[A,.15],[A-.22,.15],[A-.22,-.05]];f.push(qe(y,S,_,{s0:g,s1:x,step:3}))}for(let T=g+7;T<x;T+=23+T*7.3%11){let A=y.at(T),S=(T*3.1%1-.5)*h*.5,E=new ee(.32,.32,.02,14);E.translate(A.x+A.dz*S,_(T)+.012,A.z-A.dx*S),p.push(E.toNonIndexed())}if(h>=6){for(let[T,A]of[[g,1],[x,-1]])if(!(x-g<30))for(let S=-h/2+.6;S<h/2-.5;S+=.9)l.push(qe(y,[[S+.225,.013],[S-.225,.013]],_,{s0:T+A*3.5-1.5,s1:T+A*3.5+1.5,step:1.5}))}}g=-1};for(let x=0;x<=y.len;x+=2){let T=y.at(x);n(T.x,T.z)?b(x):g<0&&(g=x)}b(y.len)}return In(i,r,c,300),In(i,o,l,300),In(i,a,u,300),In(i,ht(10262672,{rough:.8}),f,300),In(i,ht(3815734,{rough:.6,metal:.4}),p,300),i.traverse(d=>{d instanceof Bt&&(d.receiveShadow=!0,d.castShadow=!1)}),i}var Pl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Il={jr:3.22,maru:3.18},No={jr:1.475,maru:1.398},Ll=s=>s==="maru"?Pl.maru:Pl.jr,Ni=s=>s==="maru"?"maru":"jr";function Dl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function wd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let c=1;c<=a;c++)t.push([n+(r-n)*c/a,i+(o-i)*c/a])}return t}var Nl={rapid:"#1f3f8f",local:"#f5c81a"},Do="#e6d7a6",Ul=s=>s==="maru"?18:20,Ad=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Ed(s,t,e){let n=Math.min(1,Math.abs(t)/No[Ni(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),c=Math.max(0,(e-2.9)/.64),l=.42*(1-Math.sqrt(Math.max(0,1-c*c)));return .62-a-l-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function Jr(s,t,e,n,i,r,o,a,c="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=c,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let l=s.createLinearGradient(0,e,0,i);l.addColorStop(0,"#3c464a"),l.addColorStop(.5,"#283034"),l.addColorStop(1,"#1a2124"),s.fillStyle=l,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let f=t+7*o;f<n-4*o;f+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(f,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(f+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let u=s.createLinearGradient(t,e,n,i);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.restore()}function Rd(s,t){let e=Ll(s),n=Dl(e),i=Ul(s),r=s==="maru",o=Xt(4096,1024,(a,c,l)=>{let u=c/2048,f=qt(s.length*13+(t?5:0)),p=S=>{let E=0;for(let R=1;R<e.length;R++){let[w,v]=e[R-1],[M,D]=e[R],P=Math.hypot(M-w,D-v);if(S<=D){E+=P*Math.max(0,Math.min(1,(S-v)/(D-v)));break}E+=P}return l-E/n*l},d=S=>(S/i+.5)*c,h=Il[Ni(s)],m=Ad(s,t),y=r?.64:.67,_=r?"rgba(150,40,50,.8)":s==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(r){let S=a.createLinearGradient(0,p(3.15),0,p(1));S.addColorStop(0,"#d72d24"),S.addColorStop(.55,"#c9261e"),S.addColorStop(1,"#b0201a"),a.fillStyle=S,a.fillRect(0,0,c,l),a.fillStyle="#5a5754",a.fillRect(0,0,c,p(h));for(let E=0;E<300;E++)a.fillStyle=`rgba(60,60,58,${.03+f()*.05})`,a.fillRect(f()*c,f()*p(h),20+f()*200,2+f()*6)}else{let S=a.createLinearGradient(0,p(3.2),0,p(1));S.addColorStop(0,"#d9dcde"),S.addColorStop(.3,"#c6cacd"),S.addColorStop(.48,"#d6d9db"),S.addColorStop(.62,"#bfc3c6"),S.addColorStop(1,"#a9adb0"),a.fillStyle=S,a.fillRect(0,0,c,l);for(let E=0;E<5e3;E++)a.fillStyle=`rgba(${f()<.5?"255,255,255":"70,72,74"},${.025+f()*.045})`,a.fillRect(f()*c,f()*l,40+f()*300,u*.8);for(let E=-i/2+1.6;E<i/2;E+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(d(E),p(3.15),1.2*u,p(1.05)-p(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,c,p(h));for(let E=0;E<300;E++)a.fillStyle=`rgba(50,50,48,${.03+f()*.05})`,a.fillRect(f()*c,f()*p(h),20+f()*200,2+f()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,p(h),c,2.5*u);let g=r?2.88:2.86,b=r?1.96:1.92,x=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],T=[x[0],...m.flatMap(S=>[S-y-.32,S+y+.32]),x[1]];for(let S=0;S<T.length;S+=2){let E=T[S]+.2,R=T[S+1]-.2;if(R-E<.45)continue;let w=Math.max(1,Math.round((R-E)/1.75));for(let v=0;v<w;v++){let M=E+(R-E)*v/w+(v?.07:0),D=E+(R-E)*(v+1)/w-(v<w-1?.07:0);Jr(a,d(M),p(g),d(D),p(b),(r?9:5)*u,u,_)}}for(let S of m){let E=d(S-y),R=d(S+y),w=p(r?3:3.08),v=p(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(E,w,R-E,v-w),!r){let M=a.createLinearGradient(E,0,R,0);M.addColorStop(0,"rgba(255,255,255,.08)"),M.addColorStop(.5,"rgba(0,0,0,.06)"),M.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=M,a.fillRect(E,w,R-E,v-w)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.strokeRect(E,w,R-E,v-w),a.lineWidth=2*u,a.beginPath(),a.moveTo((E+R)/2,w),a.lineTo((E+R)/2,v),a.stroke();for(let M of[-1,1])Jr(a,d(S+M*y*.5-.15),p(r?2.92:2.88),d(S+M*y*.5+.15),p(r?1.6:1.7),5*u,u,_)}if(r){let S=p(3.115),E=p(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,S,c,E-S),a.strokeStyle="#c9261e",a.lineWidth=1.5*u,a.beginPath();for(let R=0;R<=c;R+=2){let w=(S+E)/2+Math.sin(R/c*i/.5*Math.PI*2)*(E-S)*.26;R?a.lineTo(R,w):a.moveTo(R,w)}a.stroke();for(let R of[-i/2+.95,...t?[]:[i/2-.95]]){let w=d(R),v=p(2.42),M=(p(2.18)-p(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(w,v,M+7*u,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(w,v,M+3*u,0,7),a.fill();let D=a.createLinearGradient(w-M,v-M,w+M,v+M);D.addColorStop(0,"#5c6a70"),D.addColorStop(.5,"#283236"),D.addColorStop(1,"#1a2023"),a.fillStyle=D,a.beginPath(),a.arc(w,v,M,0,7),a.fill()}if(t){let R=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(d(R),p(3.28),c-d(R)+60*u,p(1.34)-p(3.28),[80*u,0,0,80*u]),a.fill();let w=a.createLinearGradient(0,p(3),0,p(2));w.addColorStop(0,"#55636b"),w.addColorStop(.5,"#232d33"),w.addColorStop(1,"#151b1f"),a.fillStyle=w,a.beginPath(),a.roundRect(d(R+.28),p(2.98),c-d(R+.28)+40*u,p(2.02)-p(2.98),[50*u,0,0,50*u]),a.fill();let v=i/2-1.5,M=d(v-.27),D=d(v+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.beginPath(),a.roundRect(M,p(3),D-M,p(1.05)-p(3),8*u),a.stroke(),Jr(a,d(v-.19),p(2.88),d(v+.19),p(2.1),8*u,u,_),a.fillStyle="#cfd1d2",a.fillRect(D+6*u,p(2.2),4*u,p(1.4)-p(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(d(i/2-3.15),p(3.11)),a.lineTo(d(i/2-2.8),p(3.11)),a.bezierCurveTo(d(i/2-2.6),p(2.4),d(i/2-2.1),p(1.6),d(i/2-1.95),p(.98)),a.lineTo(d(i/2-2.75),p(.98)),a.bezierCurveTo(d(i/2-2.85),p(1.6),d(i/2-3.05),p(2.4),d(i/2-3.15),p(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*u,a.beginPath(),a.moveTo(d(i/2-3.4),p(3.07)),a.bezierCurveTo(d(i/2-3.32),p(2.4),d(i/2-3.1),p(1.6),d(i/2-3),p(.98)),a.stroke()}}else{let S=Nl[s];if(s==="rapid"?(a.fillStyle=S,a.fillRect(0,p(1.88),c,p(1.7)-p(1.88)),a.fillStyle=Do,a.fillRect(0,p(1.7),c,p(1.62)-p(1.7)),a.fillStyle="rgba(255,255,255,.16)",a.fillRect(0,p(1.88),c,2*u),a.fillStyle=S,a.fillRect(0,p(3.1),c,p(3.02)-p(3.1)),a.fillStyle=Do,a.fillRect(0,p(3.02),c,p(2.99)-p(3.02))):(a.fillStyle=S,a.fillRect(0,p(1.86),c,p(1.64)-p(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,p(1.86),c,2*u),a.fillStyle=S,a.fillRect(0,p(3.08),c,p(2.99)-p(3.08))),a.fillStyle="#141617",a.fillRect(d(m[1]+1.2),p(3.04),70*u,p(2.9)-p(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(d(m[1]+1.2)+8*u,p(3),50*u,4*u),t){let E=i/2-.75;a.fillStyle="#0e1012",a.fillRect(d(E),p(3.12),c,p(1.95)-p(3.12));let R=i/2-1.6,w=d(R-.3),v=d(R+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*u,a.strokeRect(w,p(3.05),v-w,p(1.05)-p(3.05)),Jr(a,d(R-.22),p(2.86),d(R+.22),p(2.1),5*u,u,_)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,p(1.02),c,3*u);let A=a.createLinearGradient(0,p(1.45),0,p(.98));A.addColorStop(0,"rgba(70,58,48,0)"),A.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=A,a.fillRect(0,p(1.45),c,p(.98)-p(1.45)),ie(a,c,l,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Cd(s){return Xt(1024,1024,(t,e,n)=>{let i=e/512,r=No[Ni(s)],o=c=>(c/(2*r)+.5)*e,a=c=>n-(c-.95)/2.75*n;if(s==="maru"){let c=t.createLinearGradient(0,a(3.5),0,a(1));c.addColorStop(0,"#d42c23"),c.addColorStop(1,"#b3211b"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let l=t.createLinearGradient(0,a(3),0,a(2));l.addColorStop(0,"#62717a"),l.addColorStop(.35,"#2c3840"),l.addColorStop(1,"#141a1e"),t.fillStyle=l,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${jt}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${jt}`,t.fillText("A",o(-.55),a(3.09));for(let f of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(f*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let p of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(f*.98)+p*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(f*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let u=t.createLinearGradient(0,a(1.3),0,a(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=u,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let c=t.createLinearGradient(0,a(3.2),0,a(2.1));c.addColorStop(0,"#5a6870"),c.addColorStop(.45,"#25303a"),c.addColorStop(1,"#141a1d"),t.fillStyle=c,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="rapid"?"#ff9a3a":"#ffd23a",t.font=`700 ${20*i}px ${jt}`,t.textAlign="center",t.fillText(s==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=Nl[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95)),s==="rapid"&&(t.fillStyle=Do,t.fillRect(0,a(1.66),e,a(1.58)-a(1.66)));for(let u of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(u*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(u*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(u*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let l=t.createLinearGradient(0,a(1.4),0,a(.95));l.addColorStop(0,"rgba(60,50,40,0)"),l.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=l,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}ie(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Fl(s,t){let e=Ll(s),n=wd(e),i=Dl(e),r=Ul(s),o=r-.5,a=o/2,c=s==="maru",l=Il[Ni(s)],u=No[Ni(s)],f=new Kt,p=new Map,d=(S,E)=>{E.attributes.uv||E.setAttribute("uv",new ft(new Float32Array(E.attributes.position.count*2),2));let R=p.get(S);R||(R=[],p.set(S,R)),R.push(E.index?E.toNonIndexed():E)},h=(S,E,R,w,v,M,D,P=0)=>{let I=new te(v,M,D);P&&I.rotateX(P),I.translate(E,R,w),d(S,I)},m=(S,E,R,w,v,M,D,P)=>{let I=new sn,C=v/2-P,Z=D/2-P;I.moveTo(-C,-D/2),I.lineTo(C,-D/2),I.absarc(C,-Z,P,-Math.PI/2,0,!1),I.lineTo(v/2,Z),I.absarc(C,Z,P,0,Math.PI/2,!1),I.lineTo(-C,D/2),I.absarc(-C,Z,P,Math.PI/2,Math.PI,!1),I.lineTo(-v/2,-Z),I.absarc(-C,-Z,P,Math.PI,Math.PI*1.5,!1);let pt=new xn(I,{depth:M,bevelEnabled:!0,bevelSize:Math.min(.04,M*.3),bevelThickness:Math.min(.04,M*.3),bevelSegments:2,curveSegments:4});pt.rotateX(-Math.PI/2),pt.translate(E,R-M/2,w),d(S,pt)},y=(S,E,R,w,v,M,D,P=12)=>{let I=new ee(v,v,M,P);D==="x"?I.rotateZ(Math.PI/2):D==="z"&&I.rotateX(Math.PI/2),I.translate(E,R,w),d(S,I)},_=(S,E,R,w,v)=>{let M=[],D=[],P=[];for(let lt=0;lt<E;lt++)for(let At=0;At<S;At++){let F=R(At,lt);M.push(F[0],F[1],F[2]),D.push(F[3],F[4])}for(let lt=0;lt+1<E;lt++)for(let At=0;At+1<S;At++){let F=lt*S+At,G=F+1,zt=F+S,be=zt+1;P.push(F,G,be,F,be,zt)}let I=new Nt;I.setAttribute("position",new ft(M,3)),I.setAttribute("uv",new ft(D,2)),I.setIndex(P),I.computeVertexNormals();let C=0,Z=I.attributes.normal,pt=I.attributes.position,xt=new L,dt=new L;for(let lt=0;lt<Z.count;lt++)xt.fromBufferAttribute(pt,lt),dt.fromBufferAttribute(Z,lt),C+=Math.sign(v(xt,dt));if(C<0){for(let lt=0;lt<P.length;lt+=3){let At=P[lt+1];P[lt+1]=P[lt+2],P[lt+2]=At}I.setIndex(P),I.computeVertexNormals()}d(w,I)},g=Rd(s,t),b=ht(c?5920596:9080465,{rough:.6,metal:c?.15:.35}),x=(S,E,R)=>R>0&&t?a+Ed(s,S,E):R*a;{let S=[0];for(let w=1;w<n.length;w++)S.push(S[w-1]+Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]));let E=n.findIndex(w=>w[1]>=l-.01),R=4;for(let w of[1,-1])for(let[v,M,D]of[[0,E,g],[E,n.length-1,b]])_(R+1,M-v+1,(P,I)=>{let C=n[v+I],Z=P/R,pt=Z<=0?x(C[0],C[1],-1):Z>=1?x(C[0],C[1],1):-a+o*Z;return[w*C[0],C[1],pt,pt/r+.5,S[v+I]/i]},D,(P,I)=>I.x*P.x+I.y*(P.y-2))}let T=ht(c?12067613:11843771,{rough:.45,metal:c?.1:.5}),A=Cd(s);for(let S of[-1,1])if(t&&S>0){_(23,n.length,(v,M)=>{let[D,P]=n[M],I=D*(-1+2*v/22);return[I,P,x(I,P,1),I/(2*u)+.5,(P-.95)/2.75]},A,(v,M)=>M.z);let w=ht(2763822,{rough:.6,metal:.4});c?(_(23,2,(v,M)=>{let D=n[0][0]*.92*(-1+2*v/22);return[D,M?1:.42,x(D,1,1)-.06-(1-M)*.05,0,0]},w,(v,M)=>M.z),h(ht(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(h(w,0,.6,a+.12,2.4,.5,.1,.3),h(ht(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let v of[-1,1])h(ht(1118481),v*.55,2.12,x(v*.55,2.12,1)+.02,.03,.5,.02)}else{let R=[...e.map(([I,C])=>[-I,C]),...[...e].reverse().map(([I,C])=>[I,C])];R.push(R[0]);let w=[],v=[],M=0,D=2.2;for(let I=0;I+1<R.length;I++){let C=R[I],Z=R[I+1],pt=[C,Z,[M,D]],xt=S>0?[0,1,2]:[0,2,1];for(let dt of xt){let lt=pt[dt];w.push(lt[0],lt[1],S*a),v.push(0,0)}}for(let I=0;I<w.length;I+=9){let C=w[I+3]-w[I],Z=w[I+4]-w[I+1],pt=w[I+6]-w[I],xt=w[I+7]-w[I+1];if((C*xt-Z*pt)*S<0)for(let dt=0;dt<3;dt++){let lt=w[I+3+dt];w[I+3+dt]=w[I+6+dt],w[I+6+dt]=lt}}let P=new Nt;P.setAttribute("position",new ft(w,3)),P.setAttribute("uv",new ft(v,2)),P.computeVertexNormals(),d(T,P),h(ht(1842462,{rough:.9}),0,2,S*(a+.12),1.05,2.05,.24);for(let I=0;I<4;I++)h(ht(2895150,{rough:.8}),0,2,S*(a+.03+I*.055),1.09,2.09,.015)}{let S=e[e.length-1][1];if(c){let E=ht(8224897,{rough:.6,metal:.2}),R=ht(6975089,{rough:.6,metal:.3});for(let w of[-4.4,4.4]){m(E,0,S+.08,w,1.9,.16,3.3,.35);for(let v=-5;v<=5;v++)h(R,0,S+.165,w+v*.26,1.4,.01,.07)}}else{let E=ht(12172736,{rough:.45,metal:.55}),R=ht(4869713,{rough:.6,metal:.4});for(let w of[-4.6,4.6]){m(E,0,S+.14,w,1.9,.28,2.6,.2);for(let v of[-1,1])y(R,v*.45,S+.29,w,.32,.03,"y",16)}}for(let E of[-1,1])h(ht(7238261,{rough:.5,metal:.6}),E*(e[5][0]-.02),l,0,.05,.05,o);if(!c&&!t){let E=ht(3948353,{rough:.5,metal:.6}),R=ht(14078664,{rough:.4}),w=1.2;for(let D of[-1,1])y(R,D*.5,S+.12,w,.08,.22,"y",8);h(E,0,S+.26,w,1.2,.06,.6);let v=(D,P,I,C,Z,pt,xt)=>{let dt=new L(D,P,I),lt=new L(C,Z,pt),At=dt.distanceTo(lt),F=new ee(xt,xt,At,6);F.applyQuaternion(new xe().setFromUnitVectors(new L(0,1,0),lt.clone().sub(dt).normalize())),F.translate((D+C)/2,(P+Z)/2,(I+pt)/2),d(E,F)},M=4.95;v(0,S+.3,w-.3,0,S+.85,w+.9,.05),v(0,S+.85,w+.9,0,M-.05,w-.2,.035),h(E,0,M,w-.2,1.8,.05,.1),h(E,0,M-.06,w-.2,1.4,.04,.3)}}{let S=ht(1513498,{rough:.85}),E=ht(5001041,{rough:.6,metal:.4}),R=ht(2763564,{rough:.7,metal:.3});h(S,0,.94,0,2.5,.1,o-6.4);let w=qt(s.length*3+(t?1:0));for(let v=-a+4.6;v<a-4.6;){let M=.8+w()*1.8,D=(w()<.5?-1:1)*(.55+w()*.35);h(w()<.5?E:R,D,.68,v+M/2,.7+w()*.4,.45+w()*.15,M),v+=M+.2+w()*.6}c&&h(ht(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let S=ht(2960169,{rough:.6,metal:.5}),E=ht(3814448,{rough:.4,metal:.7}),R=ht(10131606,{rough:.25,metal:.9}),w=ht(4867908,{rough:.5,metal:.5}),v=c?.7175:.5335;for(let M of[-a+2.6,a-2.6]){for(let D of[-1,1]){h(S,D*(v+.3),.62,M,.14,.22,2.5);for(let P of[-1.05,1.05])h(S,D*(v+.3),.46,M+P,.2,.24,.36),y(w,D*(v+.3),.66,M+P,.09,.22,"y",8),y(E,D*(v+.02),.43,M+P,.43,.1,"x",18),y(R,D*v,.43,M+P,.43,.04,"x",18);c&&(h(S,D*1.25,.45,M,.5,.08,.35),h(ht(5920336,{rough:.5,metal:.6}),D*1.45,.22,M,.3,.05,.4))}for(let D of[-1.05,1.05])y(S,0,.43,M+D,.08,2*v,"x",8);h(S,0,.78,M,2,.16,.5)}}for(let[S,E]of p){let R=Xe(E.map(w=>{let v=w.clone();for(let M of Object.keys(v.attributes))M!=="position"&&M!=="normal"&&M!=="uv"&&v.deleteAttribute(M);return v}),!1);R&&f.add(new Bt(R,S))}return f.traverse(S=>{S instanceof Bt&&(S.castShadow=!0,S.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:f}}function Pd(s,t,e,n,i,r,o){let a=n*n/(2*i),c=n/i;return l=>{let u=l-r;if(u<-c){let m=t-a+(u+c)*n;return m<s?null:m}if(u<0){let m=u+c;return t-a+n*m-.5*i*m*m}if(u<o)return t;let f=u-o,p=22,d=p/i,h=f<d?t+.5*i*f*f:t+.5*i*d*d+p*(f-d);return h>e?null:h}}function Ol(s){let e=c=>l=>s.railY(c.at(l).x,c.at(l).z),n=c=>c.reversed(),i=(c,l,u,f,p=0)=>(f>0?u:c.len-u)+l*20.5/2+p,r=[],o=s.tracks,a=(c,l,u,f,p,d,h=0)=>{let m=o[l],y=s.mids[l],_=u>0?m:n(m),g=i(m,f,y,u,h);r.push({kind:c,path:_,y:e(_),cars:f,len:20,gap:.5,head:Pd(80,g,_.len-40,(u>0,16),.9,p,d)})};a("rapid",3,1,15,-18,40),a("local",1,1,10,-20,32),a("rapid",2,-1,15,40,32),a("local",0,-1,10,62,30);for(let c of[...r]){let l=c.head,u=c.kind==="rapid"?11:c.cars,f=c.kind==="rapid"?(c.path===o[3]?1:-1)*4*20.5/2:0;r.push({...c,cars:u,head:p=>{let d=l(p-120);return d===null?null:d+f}})}return{runs:r,period:240}}function Bl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let c=o-a*(n.len+n.gap)-1.6,l=c-n.len+3.2;if(l<-50||c>n.path.len+50||n.visible&&!n.visible((c+l)/2))continue;let u=n.path.at(c),f=n.path.at(l),p=n.y(c),d=n.y(l),h=new L((u.x+f.x)/2,(p+d)/2,(u.z+f.z)/2),m=new L(u.x-f.x,p-d,u.z-f.z).normalize(),y=new L().crossVectors(m,new L(0,1,0)).normalize(),_=new L().crossVectors(y,m),g=new Dt().makeBasis(y.multiplyScalar(-1),_,m).setPosition(h),b=a===0||a===n.cars-1;a===n.cars-1&&g.multiply(new Dt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:b,front:a===0,m:g})}}}return e}function Id(s){return(t,e,n=0)=>{let i=pe(t,e);if(i.u<Li[0]-20||i.u>Li[1]+20)return!1;let r=s.vAt(0,i.u);return r!==r?!1:i.v>r-3.6-n&&i.v<r+50+n}}function Ld(s,t,e){let n=s.roads.filter(a=>Kr[a.k]&&!a.bridge).map(a=>({w:Kr[a.k],g:a.g})),i=(a,c,l)=>{let u=1e9;for(let f=1;f<l.length;f++){let p=l[f-1][0],d=l[f-1][1],h=l[f][0]-p,m=l[f][1]-d,y=h*h+m*m||1,_=Math.max(0,Math.min(1,((a-p)*h+(c-d)*m)/y));u=Math.min(u,Math.hypot(a-p-h*_,c-d-m*_))}return u},r=(a,c,l)=>{let u=!1;for(let f=0,p=l.length-1;f<l.length;p=f++){let[d,h]=l[f],[m,y]=l[p];h>c!=y>c&&a<(m-d)*(c-h)/(y-h)+d&&(u=!u)}return u},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,c,l)=>{if(t(a,c,l+1))return!1;for(let u of n)if(i(a,c,u.g)<u.w/2+l)return!1;for(let u of o)if(Math.abs(u.g[0][0]-a)<150&&Math.abs(u.g[0][1]-c)<150&&r(a,c,u.g))return!1;return!0}}async function zl(s,t=()=>{},e={}){Ja("summer");let[n,i,r,o,a,c]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await ja(s.texture,e.normals),Ci.length=0,Wr.length=0,yo(!0),await t("data");let l=new $r(Mo(n),Mo(i)),u=dl(r),f=Id(u);l.flatten(()=>!1),l.override=(_,g,b)=>f(_,g,6)?Pn:b;let p=new Kt;p.add(al(l,So(a,640,l),So(c,3e3,l),e.detail??1)),await t("ground"),p.add(xl(u)),p.add(vl(u)),await t("rail");let d=(_,g)=>f(_,g,0),h=o.buildings.map((_,g)=>({id:-1-g,key:_.id,g:_.g,h:_.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));yo(!1),p.add(El(h,l,d,{radius:1400,keep:()=>!0})),p.add(Rl(r,l,Ld(r,f,h))),p.add(Cl(r,u,l,(_,g)=>f(_,g,0))),await t("town");let m=Ol(u),y=[];for(let _ of["local","rapid"])for(let g of[!1,!0])y.push(Fl(_,g));return{world:p,ground:l,lines:u,models:y,timetable:m,walkways:[...Ci],obstacles:[...Wr]}}function kl(){let s=ul,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[Ie.x,Ie.z,s.y,s.fov],region:[-420,-380,420,380,-1e9]}}function Gl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let c=0;c<4;c++)e[i*13+1+a*4+c]=o[c*4+a]}),e}var Dd=Number(globalThis.process?.env?.MAX_TEX??2048);function Vl(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Hl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Vl(e,n);return i.getContext("2d").drawImage(t,0,0),Hl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(Dd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),c=t;if(i<1){c=Vl(o,a);let u=c.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,o,a)}let l=c.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(l.buffer,l.byteOffset,l.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),c=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<r;u++)for(let f=0;f<4;f++){let p=f<o?i[u*o+f]*c:f===3?255:o===1?i[u*o]*c:0;a[u*4+f]=Math.max(0,Math.min(255,Math.round(p)))}let l=new Uint8Array(r*4);for(let u=0;u<n;u++)l.set(a.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:l}}return console.warn("unreadable texture",s.name),null}async function Wl(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let c=0,l=0;function u(b){if(!b)return-1;if(i.has(b))return i.get(b);let x=Hl(b);if(!x)return i.set(b,-1),-1;let T=b.image,A=(b.wrapS===ge?1:0)|(b.wrapT===ge?2:0)|(b.colorSpace===Ot?4:0)|(T.getContext?b.flipY?8:0:8);return e.texture(x.w,x.h,A,b.name||b.userData.surface||"",x.data),i.set(b,c),c++}function f(b){if(r.has(b))return r.get(b);let x=b,T=x.color??new vt(1,1,1),A=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new vt(0,0,0),S=new Int32Array([u(x.map),u(x.emissiveMap),u(x.alphaMap)]),E=new Float32Array([T.r,T.g,T.b,A.r,A.g,A.b,x.roughness??1,x.metalness??0,x.opacity??1,x.alphaTest??0]),R=(x.transparent?1:0)|(x.side===Ve?2:0)|(x.side===kr?4:0)|(x.vertexColors?8:0)|(b instanceof Rn?16:0)|(x.depthWrite===!1?32:0)|(x.blending===Js?64:0);return e.material(E,S,R,JSON.stringify({type:b.type,name:b.name,...b.userData})),r.set(b,l),l++}let p=new Set;a.forEach((b,x)=>{let T=s[b];T.updateMatrixWorld(!0),T.traverseVisible(A=>{if(!(A instanceof Bt)||A instanceof xi)return;if(Array.isArray(A.material)){p.add("multi-material "+A.name);return}!(A.material instanceof ne)&&!(A.material instanceof Rn)&&p.add(A.material.type+" "+(A.material.name||A.name));let S=A instanceof Zn?A.count:1;for(let E=0;E<S;E++)o.push({era:x,mesh:A,instance:A instanceof Zn?E:-1})})});for(let b of p)console.warn("material kept as plain colour:",b);let d=new Dt,h=new Dt,m=new wt,y=new L,_=new vt,g=0;if(globalThis.process?.env?.GEOSTATS){let b=new Map;for(let{mesh:x}of o){let T=x.geometry,A=T.attributes.position;if(!A)continue;let S=x.material,E=S.name||(S.vertexColors?"vc ":"")+(S.map?.name||S.map?.image?.width||"")+" #"+(S.color?.getHexString?.()??"")+(S.userData?.organic?" org":"")+(S.alphaTest?" cut":"");T.computeBoundingSphere();let R=T.boundingSphere.center.clone().applyMatrix4(x.matrixWorld),w=Math.hypot(R.x-10,R.z+8),v=w<150?0:w<300?1:w<600?2:3,M=b.get(E);M||(M=[0,0,0,0],b.set(E,M)),M[v]+=A.count}for(let[x,T]of[...b].sort((A,S)=>S[1].reduce((E,R)=>E+R)-A[1].reduce((E,R)=>E+R)).slice(0,30))console.log("geo",x.padEnd(28),T.map(A=>(A/1e3).toFixed(0)+"k").join(" "))}for(let{era:b,mesh:x,instance:T}of o){let A=x.geometry,S=A.attributes.position;if(!S)continue;A.attributes.normal||A.computeVertexNormals();let E=A.attributes.normal,R=A.attributes.uv,w=A.attributes.color,v=A.attributes.emissiveGain;d.copy(x.matrixWorld);let M=null;if(T>=0){let F=x;F.getMatrixAt(T,h),d.multiply(h),F.instanceColor&&(F.getColorAt(T,_),M=_)}m.getNormalMatrix(d);let D=S.count,P=A.index,I=P?P.count:D,C=f(x.material),Z=new Float32Array(D*3),pt=new Float32Array(D*3);for(let F=0;F<D;F++)y.fromBufferAttribute(S,F).applyMatrix4(d).toArray(Z,F*3),y.fromBufferAttribute(E,F).applyNormalMatrix(m).toArray(pt,F*3);let xt=null,dt=null,lt=null;if(R){xt=new Float32Array(D*2);for(let F=0;F<D;F++)xt[F*2]=R.getX(F),xt[F*2+1]=R.getY(F)}if(w||M){dt=new Float32Array(D*3);for(let F=0;F<D;F++)dt[F*3]=w?w.getX(F):1,dt[F*3+1]=w?w.getY(F):1,dt[F*3+2]=w?w.getZ(F):1,M&&(dt[F*3]*=M.r,dt[F*3+1]*=M.g,dt[F*3+2]*=M.b)}if(v){lt=new Float32Array(D);for(let F=0;F<D;F++)lt[F]=v.getX(F)}let At=new Uint32Array(I);for(let F=0;F<I;F++)At[F]=P?P.getX(F):F;if(d.determinant()<0)for(let F=0;F<I;F+=3){let G=At[F+1];At[F+1]=At[F+2],At[F+2]=G}await e.mesh({era:b,material:C,pos:Z,nrm:pt,uv:xt,col:dt,gain:lt,idx:At}),n&&await n(++g,o.length)}for(let b of t.obstacles)e.obstacle(b);for(let b of t.walkways)e.walkway(b);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Ui={path:""};async function Xl(s){let t=await fetch(Ui.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new We(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Ri:Ot,i.anisotropy=8,i.wrapS=i.wrapT=ge,i.needsUpdate=!0,i}var ql={bin:async s=>{let t=await fetch(Ui.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Ui.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Ui.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:Xl};var Fo=null;function Jl(){return Fo.wasmMemory?.buffer??Fo.HEAPU8.buffer}var jr=null,Qr=null;function Bi(){let s=Jl();return(!jr||jr.buffer!==s)&&(jr=new Uint8Array(s)),jr}function Yl(){let s=Jl();return(!Qr||Qr.buffer!==s)&&(Qr=new Float32Array(s)),Qr}var Ue=s=>document.getElementById(s),Oo=document.getElementById("stage");function $l(){let s=document,t=Oo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var Sn=new URLSearchParams(location.search),ts=["overcast","clear"],Dn=ts.includes(Sn.get("sky")??"")?Sn.get("sky"):"clear",zi=Dn==="clear"?"clear":"day",Zl=[zi],Nd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},jl={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Ud=zi,Ql=Ue("status"),Fd=Ue("bar");function Ln(s,t){Fd.style.width=Math.round(s)+"%",t&&(Ql.textContent=t)}var Fi=()=>new Promise(s=>setTimeout(s,0));async function Uo(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Bo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Bi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=jl[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Od(){Ln(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createShinkoiwa(),...Zl.map(d=>Uo(jl[d][0]))]);Fo=s,s._tp_threads(SHINKOIWA_THREADS),Ln(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Fi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u9AD8\u67B6\u3068\u99C5",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:c}=await zl(ql,async d=>{let h=e.indexOf(d);Ln(5+(h+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[d]??d)),await Fi()}),l={[zi]:i};for(let d of r)l["car:"+d.name]=d.group;es={models:r,timetable:o},Ln(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Fi();let u={};Zl.forEach((d,h)=>u[d]=t[h]);let f=new Bo(s,u),p=performance.now();await Wl(l,{obstacles:c,walkways:a,layout:kl()},f,async(d,h)=>{performance.now()-p>60&&(Ln(42+40*d/h),p=performance.now(),await Fi())});try{let[d,h,m]=await Promise.all([fetch(`data/clouds_${Dn}.json`).then(E=>E.json()),fetch(`data/clouds_${Dn}.webp`).then(E=>E.blob()).then(E=>createImageBitmap(E)),Uo(`data/clouds_${Dn}_clear.bin`)]),y=d.w,_=d.h,g=document.createElement("canvas");g.width=y,g.height=2*_;let b=g.getContext("2d",{willReadFrequently:!0});b.drawImage(h,0,0);let x=b.getImageData(0,0,y,2*_).data,T=new Uint8Array(y*_*4);for(let E=0;E<y*_;E++){let R=E*4;T[R]=x[R],T[R+1]=x[R+1],T[R+2]=x[R+2],T[R+3]=x[(y*_+E)*4]}let A=s._malloc(T.length),S=s._malloc(m.length);Bi().set(T,A),Bi().set(m,S),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[zi,A,y,_,d.e0,d.e1,d.scale,S,m.length]),s._free(A),s._free(S)}catch(d){console.warn("no clouds",d)}try{let d=await Uo(`data/gi_${Dn}.bin`),h=s._malloc(d.length);Bi().set(d,h),s._tp_gi(h,d.length),s._free(h)}catch(d){console.warn("no gi.bin",d)}Ln(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Fi(),s.ccall("tp_finish",null,["string"],[Ud]),Ln(100,""),Bd(s)}var es=null,Oi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function Kl(){let s=new URLSearchParams(location.search),t=ts[(ts.indexOf(Dn)+1)%ts.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function Bd(s){let t=Ue("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(C=>{r=!!C},()=>{});let o=Ue("engine"),a=0;document.body.classList.add("ready");let c=Ue("info"),l=[.25,.33,.4,.5,.6,.75,1],u=Number(Sn.get("scale")??0)||.5,f=0,p=!Sn.get("scale"),d=(()=>{try{return localStorage.getItem("shinkoiwa_quality")}catch{return null}})(),h=Sn.has("quality")?Sn.get("quality")!=="0":d!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),y=-1e9,_=.5,g=new Set;function b(C){h=C,u=C?m():_,f=performance.now();try{localStorage.setItem("shinkoiwa_quality",C?"1":"0")}catch{}Ue("quality").textContent=C?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}b(h),Ue("quality").addEventListener("click",C=>{C.stopPropagation(),b(!h)}),Ue("season").textContent=Dn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Ue("season").addEventListener("click",C=>{C.stopPropagation(),Kl()});let x=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",C=>{x.has(C.code)&&!C.metaKey&&!C.ctrlKey&&!C.altKey&&g.add(C.code)}),window.addEventListener("keyup",C=>g.delete(C.code)),window.addEventListener("blur",()=>g.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(y=performance.now())}),window.addEventListener("pointermove",C=>{C.pointerType!=="mouse"&&(y=performance.now())});let T=Sn.get("perf")==="1";c.hidden=!T;let A=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",A),Ue("help").addEventListener("click",A),window.addEventListener("mousemove",C=>{document.pointerLockElement===t&&s._tp_look(C.movementX,C.movementY)}),window.addEventListener("keydown",C=>{if(!(C.metaKey||C.ctrlKey||C.altKey)){if(C.code in Oi){C.preventDefault(),s._tp_key(Oi[C.code],1);return}C.repeat||(C.code==="KeyT"?v=0:C.code==="KeyR"?s._tp_restart():C.code==="KeyH"?document.body.classList.toggle("help"):C.code==="KeyF"?$l():C.code==="KeyP"?(T=!T,c.hidden=!T):C.code==="KeyG"?b(!h):C.code==="KeyY"?Kl():C.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",C=>{C.code in Oi&&s._tp_key(Oi[C.code],0)}),window.addEventListener("blur",()=>{for(let C of Object.values(Oi))s._tp_key(C,0)}),Ue("full").addEventListener("click",C=>{C.stopPropagation(),$l()});let S=new Map;t.addEventListener("pointerdown",C=>{C.pointerType!=="mouse"&&(S.set(C.pointerId,{x:C.clientX,y:C.clientY}),document.body.classList.remove("help"),S.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",C=>{let Z=S.get(C.pointerId);Z&&(s._tp_look((C.clientX-Z.x)*1.6,(C.clientY-Z.y)*1.6),Z.x=C.clientX,Z.y=C.clientY)});let E=C=>{S.delete(C.pointerId),S.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",E),t.addEventListener("pointercancel",E);let R=performance.now(),w=40,v=Number(Sn.get("tt")??-30),M=0,D=0,P=null;function I(C){let Z=Math.min(.072,(C-R)/1e3);R=C,g.size&&(y=C),h&&(u=C-y<400?_:m());let pt=Math.max(1,Math.round(Oo.clientWidth*u)),xt=Math.max(1,Math.round(Oo.clientHeight*u));(t.width!==pt||t.height!==xt)&&(t.width=pt,t.height=xt);let dt=performance.now();if(v+=Z,es){let zt=Gl(es.models,Bl(es.timetable,v));zt.byteLength>D&&(M&&s._free(M),D=zt.byteLength+1024,M=s._malloc(D)),Yl().set(zt,M>>2),s._tp_cars(M,zt.length/13)}let lt=s._tp_frame(Z,pt,xt);(!P||P.width!==pt||P.height!==xt)&&(P=new ImageData(pt,xt)),P.data.set(Bi().subarray(lt,lt+pt*xt*4)),e.putImageData(P,0,0);let At=performance.now()-dt;if(w=w*.9+At*.1,p&&!h&&C-f>1500){let zt=l.indexOf(u);w>42&&zt>0?(u=l[zt-1],f=C):w<20&&zt<l.length-1&&(u=l[zt+1],f=C),_=u}let F=s._tp_info()>>2,G=Yl();T&&(c.textContent=`${pt}x${xt}  ${w.toFixed(1)} ms  ${SHINKOIWA_THREADS} threads  ${G[F+1]} clusters  ${G[F+2]} tris  ${(G[F+3]/1e3).toFixed(0)}k px  x ${G[F+4].toFixed(2)} y ${G[F+10].toFixed(2)} z ${G[F+5].toFixed(2)}  scene ${G[F+9].toFixed(2)}M tris`),C-a>500&&(a=C,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${SHINKOIWA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${h?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${pt}\xD7${xt} ${w.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Ue("year").textContent=Nd[zi]??"",requestAnimationFrame(I)}requestAnimationFrame(I)}Od().catch(s=>{console.error(s),Ql.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
