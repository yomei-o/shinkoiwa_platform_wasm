(()=>{var Yd=Object.defineProperty;var Zd=(i,e,t)=>e in i?Yd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ii=(i,e,t)=>Zd(i,typeof e!="symbol"?e+"":e,t);var vh=0,_c=1,yh=2;var Bs=1,Pa=2,Wr=3,ri=0,dn=1,en=2,an=0,Xr=1,Mc=2,Sc=3,Tc=4,Ia=5;var Vn=100,bh=101,_h=102,Mh=103,Sh=104,ar=200,Th=201,wh=202,Ah=203,wc=204,Ac=205,zs=206,Eh=207,Gs=208,Rh=209,Ch=210,Ph=211,Ih=212,Lh=213,Dh=214,Yo=0,Zo=1,Ko=2,Lr=3,Jo=4,jo=5,Qo=6,$o=7,Ec=0,Nh=1,Uh=2,si=0,ks=1,Vs=2,Hs=3,Ws=4,Xs=5,lr=6,qs=7;var Rc=300,cr=301,qr=302,Yr=303,La=304,Wt=1e3,Gn=1001,ea=1002,Gt=1003,Fh=1004;var Ys=1005;var Ot=1006,Da=1007;var Qn=1008;var bn=1009,Cc=1010,Pc=1011,Zr=1012,Na=1013,$n=1014,Cn=1015,Bt=1016,Ua=1017,Fa=1018,wi=1020,Ic=35902,Lc=35899,Dc=1021,Nc=1022,ln=1023,Mi=1026,ei=1027,Uc=1028,Oa=1029,Xi=1030,Ba=1031;var za=1033,Zs=33776,Ks=33777,Js=33778,js=33779,Ga=35840,ka=35841,Va=35842,Ha=35843,Wa=36196,Xa=37492,qa=37496,Ya=37488,Za=37489,Qs=37490,Ka=37491,Ja=37808,ja=37809,Qa=37810,$a=37811,el=37812,tl=37813,nl=37814,il=37815,rl=37816,sl=37817,ol=37818,al=37819,ll=37820,cl=37821,ul=36492,hl=36494,fl=36495,dl=36283,pl=36284,$s=36285,ml=36286;var fs=2300,ta=2301,Wo=2302,uc=2303,hc=2400,fc=2401,dc=2402;var Oh=3200;var eo=0,Bh=1,Bn="",Lt="srgb",ir="srgb-linear",ds="linear",wt="srgb";var Xo=7680;var zh=519,Gh=512,kh=513,Vh=514,Fc=515,Hh=516,Wh=517,Oc=518,Bc=519,Xh=35044;var zc="300 es",kn=2e3,Dr=2001;function Kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=Nr("canvas");return i.style.display="block",i}var Vu={},Ur=null;function Gc(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Yh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Yh(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Yh(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){let e=i.join(" ");e in Vu||(Vu[e]=!0,nt(...i))}function Zh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kh={[Yo]:Yo,[Ko]:Qo,[Jo]:Jo,[Lr]:jo,[Zo]:Zo,[Qo]:Ko,[$o]:$o,[jo]:Lr},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,na=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function Gl(i,e,t){return(1-t)*i+t*e}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(i,e){if(e.constructor===Float32Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $d(i,e){if(e.constructor===Float32Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yc=class Yc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;var Ae=Yc,yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],p=n[r+3],h=s[o+0],f=s[o+1],d=s[o+2],y=s[o+3];if(p!==y||l!==h||c!==f||u!==d){let g=l*h+c*f+u*d+p*y;g<0&&(h=-h,f=-f,d=-d,y=-y,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,a=Math.sin(a*v)/_,l=l*m+h*a,c=c*m+f*a,u=u*m+d*a,p=p*m+y*a}else{l=l*m+h*a,c=c*m+f*a,u=u*m+d*a,p=p*m+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=v,c*=v,u*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],p=s[o],h=s[o+1],f=s[o+2],d=s[o+3];return e[t]=a*d+u*p+l*f-c*h,e[t+1]=l*d+u*h+c*p-a*f,e[t+2]=c*d+u*f+a*h-l*p,e[t+3]=u*d-a*p-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),p=a(s/2),h=l(n/2),f=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=h*u*p+c*f*d,this._y=c*f*p-h*u*d,this._z=c*u*d+h*f*p,this._w=c*u*p-h*f*d;break;case"YXZ":this._x=h*u*p+c*f*d,this._y=c*f*p-h*u*d,this._z=c*u*d-h*f*p,this._w=c*u*p+h*f*d;break;case"ZXY":this._x=h*u*p-c*f*d,this._y=c*f*p+h*u*d,this._z=c*u*d+h*f*p,this._w=c*u*p-h*f*d;break;case"ZYX":this._x=h*u*p-c*f*d,this._y=c*f*p+h*u*d,this._z=c*u*d-h*f*p,this._w=c*u*p+h*f*d;break;case"YZX":this._x=h*u*p+c*f*d,this._y=c*f*p+h*u*d,this._z=c*u*d-h*f*p,this._w=c*u*p-h*f*d;break;case"XZY":this._x=h*u*p-c*f*d,this._y=c*f*p-h*u*d,this._z=c*u*d+h*f*p,this._w=c*u*p+h*f*d;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=n+a+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),p=2*(s*n-o*t);return this.x=t+l*c+o*p-a*u,this.y=n+l*u+a*c-s*p,this.z=r+l*p+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var W=Zc,kl=new W,Hu=new yn,Kc=class Kc{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],f=n[5],d=n[8],y=r[0],g=r[3],m=r[6],v=r[1],_=r[4],b=r[7],T=r[2],M=r[5],x=r[8];return s[0]=o*y+a*v+l*T,s[3]=o*g+a*_+l*M,s[6]=o*m+a*b+l*x,s[1]=c*y+u*v+p*T,s[4]=c*g+u*_+p*M,s[7]=c*m+u*b+p*x,s[2]=h*y+f*v+d*T,s[5]=h*g+f*_+d*M,s[8]=h*m+f*b+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=u*o-a*c,h=a*l-u*s,f=c*s-o*l,d=t*p+n*h+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return e[0]=p*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;var lt=Kc,Vl=new lt,Wu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?ds:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:ds,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var pt=ep();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Nr("canvas")),xr.width=e.width,xr.height=e.height;let r=xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_i(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hl(r[o].image)):s.push(Hl(r[o]))}else s=Hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var np=0,Wl=new W,Kt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,r=Gn,s=Ot,o=Qn,a=ln,l=bn,c=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Kr(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wt:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wt:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Rc;Kt.DEFAULT_ANISOTROPY=1;var Jc=class Jc{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],d=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,T=(m+1)/2,M=(u+h)/4,x=(p+y)/4,S=(d+g)/4;return _>b&&_>T?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=M/n,s=x/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=M/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=x/s,r=S/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-d)*(g-d)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(p-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jc.prototype.isVector4=!0;var Et=Jc,ra=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Kt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Or=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ca=class Ca{constructor(e,t,n,r,s,o,a,l,c,u,p,h,f,d,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,p,h,f,d,y,g)}set(e,t,n,r,s,o,a,l,c,u,p,h,f,d,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=h,m[3]=f,m[7]=d,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*p,d=a*u,y=a*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+d*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=d+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*p,d=c*u,y=c*p;t[0]=h+y*a,t[4]=d*a-f,t[8]=o*c,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=f*a-d,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*p,d=c*u,y=c*p;t[0]=h-y*a,t[4]=-o*p,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*p,d=a*u,y=a*p;t[0]=l*u,t[4]=d*c-f,t[8]=h*c+y,t[1]=l*p,t[5]=y*c+h,t[9]=f*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,d=a*l,y=a*c;t[0]=l*u,t[4]=y-h*p,t[8]=d*p+f,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*p+d,t[10]=h-y*p}else if(e.order==="XZY"){let h=o*l,f=o*c,d=a*l,y=a*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+y,t[5]=o*u,t[9]=f*p-d,t[2]=d*p-f,t[6]=a*u,t[10]=y*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,rp)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Li.crossVectors(n,Dn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Li.crossVectors(n,Dn)),Li.normalize(),Mo.crossVectors(Dn,Li),r[0]=Li.x,r[4]=Mo.x,r[8]=Dn.x,r[1]=Li.y,r[5]=Mo.y,r[9]=Dn.y,r[2]=Li.z,r[6]=Mo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],f=n[13],d=n[2],y=n[6],g=n[10],m=n[14],v=n[3],_=n[7],b=n[11],T=n[15],M=r[0],x=r[4],S=r[8],D=r[12],P=r[1],L=r[5],F=r[9],N=r[13],E=r[2],A=r[6],R=r[10],U=r[14],k=r[3],B=r[7],V=r[11],H=r[15];return s[0]=o*M+a*P+l*E+c*k,s[4]=o*x+a*L+l*A+c*B,s[8]=o*S+a*F+l*R+c*V,s[12]=o*D+a*N+l*U+c*H,s[1]=u*M+p*P+h*E+f*k,s[5]=u*x+p*L+h*A+f*B,s[9]=u*S+p*F+h*R+f*V,s[13]=u*D+p*N+h*U+f*H,s[2]=d*M+y*P+g*E+m*k,s[6]=d*x+y*L+g*A+m*B,s[10]=d*S+y*F+g*R+m*V,s[14]=d*D+y*N+g*U+m*H,s[3]=v*M+_*P+b*E+T*k,s[7]=v*x+_*L+b*A+T*B,s[11]=v*S+_*F+b*R+T*V,s[15]=v*D+_*N+b*U+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],f=e[14],d=e[3],y=e[7],g=e[11],m=e[15],v=l*f-c*h,_=a*f-c*p,b=a*h-l*p,T=o*f-c*u,M=o*h-l*u,x=o*p-a*u;return t*(y*v-g*_+m*b)-n*(d*v-g*T+m*M)+r*(d*_-y*T+m*x)-s*(d*b-y*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],f=e[11],d=e[12],y=e[13],g=e[14],m=e[15],v=t*a-n*o,_=t*l-r*o,b=t*c-s*o,T=n*l-r*a,M=n*c-s*a,x=r*c-s*l,S=u*y-p*d,D=u*g-h*d,P=u*m-f*d,L=p*g-h*y,F=p*m-f*y,N=h*m-f*g,E=v*N-_*F+b*L+T*P-M*D+x*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=(a*N-l*F+c*L)*A,e[1]=(r*F-n*N-s*L)*A,e[2]=(y*x-g*M+m*T)*A,e[3]=(h*M-p*x-f*T)*A,e[4]=(l*P-o*N-c*D)*A,e[5]=(t*N-r*P+s*D)*A,e[6]=(g*b-d*x-m*_)*A,e[7]=(u*x-h*b+f*_)*A,e[8]=(o*F-a*P+c*S)*A,e[9]=(n*P-t*F-s*S)*A,e[10]=(d*M-y*b+m*v)*A,e[11]=(p*b-u*M-f*v)*A,e[12]=(a*D-o*L-l*S)*A,e[13]=(t*L-n*D+r*S)*A,e[14]=(y*_-d*T-g*v)*A,e[15]=(u*T-p*_+h*v)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,p=a+a,h=s*c,f=s*u,d=s*p,y=o*u,g=o*p,m=a*p,v=l*c,_=l*u,b=l*p,T=n.x,M=n.y,x=n.z;return r[0]=(1-(y+m))*T,r[1]=(f+b)*T,r[2]=(d-_)*T,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(h+m))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(d+_)*x,r[9]=(g-v)*x,r[10]=(1-(h+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(r[0],r[1],r[2]).length(),a=vr.set(r[4],r[5],r[6]).length(),l=vr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qn.copy(this);let c=1/o,u=1/a,p=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=p,qn.elements[9]*=p,qn.elements[10]*=p,t.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=kn,l=!1){let c=this.elements,u=2*s/(t-e),p=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,y;if(l)d=s/(o-s),y=o*s/(o-s);else if(a===kn)d=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Dr)d=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=kn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),d,y;if(l)d=1/(o-s),y=o/(o-s);else if(a===kn)d=-2/(o-s),y=-(o+s)/(o-s);else if(a===Dr)d=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ca.prototype.isMatrix4=!0;var ht=Ca,vr=new W,qn=new ht,ip=new W(0,0,0),rp=new W(1,1,1),Li=new W,Mo=new W,Dn=new W,qu=new ht,Yu=new yn,Kn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,Zu=new W,yr=new yn,mi=new ht,So=new W,rs=new W,op=new W,ap=new yn,Ku=new W(1,0,0),Ju=new W(0,1,0),ju=new W(0,0,1),Qu={type:"added"},lp={type:"removed"},br={type:"childadded",child:null},Xl={type:"childremoved",child:null},An=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Kn,n=new yn,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new lt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(rs,So,this.up):mi.lookAt(So,rs,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(mi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),br.child=e,this.dispatchEvent(br),br.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new W(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,d=.005;c.inputState.pinching&&h>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},To={h:0,s:0,l:0};function ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=jd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ql(o,s,e+1/3),this.g=ql(o,s,e),this.b=ql(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return pt.workingToColorSpace(xn.copy(this),e),Math.round(mt(xn.r*255,0,255))*65536+Math.round(mt(xn.g*255,0,255))*256+Math.round(mt(xn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,s=xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Lt){pt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(To);let n=Gl(Di.h,To.h,t),r=Gl(Di.s,To.s,t),s=Gl(Di.l,To.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ke;ke.NAMES=jh;var gs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new W,gi=new W,Yl=new W,xi=new W,_r=new W,Mr=new W,$u=new W,Zl=new W,Kl=new W,Jl=new W,jl=new Et,Ql=new Et,$l=new Et,Oi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Yn.subVectors(r,t),gi.subVectors(n,t),Yl.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(gi),l=Yn.dot(Yl),c=gi.dot(gi),u=gi.dot(Yl),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,f=(c*l-a*u)*h,d=(o*u-a*l)*h;return s.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return jl.setScalar(0),Ql.setScalar(0),$l.setScalar(0),jl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(jl,s.x),o.addScaledVector(Ql,s.y),o.addScaledVector($l,s.z),o}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),gi.subVectors(e,t),Yn.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Yn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;_r.subVectors(r,n),Mr.subVectors(s,n),Zl.subVectors(e,n);let l=_r.dot(Zl),c=Mr.dot(Zl);if(l<=0&&c<=0)return t.copy(n);Kl.subVectors(e,r);let u=_r.dot(Kl),p=Mr.dot(Kl);if(u>=0&&p<=u)return t.copy(r);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(_r,o);Jl.subVectors(e,s);let f=_r.dot(Jl),d=Mr.dot(Jl);if(d>=0&&f<=d)return t.copy(s);let y=f*c-l*d;if(y<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Mr,a);let g=u*d-f*p;if(g<=0&&p-u>=0&&f-d>=0)return $u.subVectors(s,r),a=(p-u)/(p-u+(f-d)),t.copy(r).addScaledVector($u,a);let m=1/(g+y+h);return o=y*m,a=h*m,t.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Ao.subVectors(this.max,ss),Sr.subVectors(e.a,ss),Tr.subVectors(e.b,ss),wr.subVectors(e.c,ss),Ni.subVectors(Tr,Sr),Ui.subVectors(wr,Tr),Qi.subVectors(Sr,wr);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0];return!ec(t,Sr,Tr,wr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,Sr,Tr,wr,Ao))?!1:(Eo.crossVectors(Ni,Ui),t=[Eo.x,Eo.y,Eo.z],ec(t,Sr,Tr,wr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,wo=new Bi,Sr=new W,Tr=new W,wr=new W,Ni=new W,Ui=new W,Qi=new W,ss=new W,Ao=new W,Eo=new W,$i=new W;function ec(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){$i.fromArray(i,s);let a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bi=up();function up(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function hp(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=mt(i,-65504,65504),bi.floatView[0]=i;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function fp(i){let e=i>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(i&1023)]+bi.exponentTable[e],bi.floatView[0]}var rr=class{static toHalfFloat(e){return hp(e)}static fromHalfFloat(e){return fp(e)}},Qt=new W,Ro=new Ae,dp=0,vn=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$d(e,this.array)}};var vs=class extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}},pp=new Bi,os=new W,tc=new W,zr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(tc)),this.expandByPoint(os.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mp=0,zn=new ht,nc=new An,Ar=new W,Nn=new Bi,as=new Bi,on=new W,bt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?ys:vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];as.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,as.min),Nn.expandByPoint(on),on.addVectors(Nn.max,as.max),Nn.expandByPoint(on)):(Nn.expandByPoint(as.min),Nn.expandByPoint(as.max))}Nn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(e,c),on.add(Ar)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new W,l[D]=new W;let u=new W,p=new W,h=new W,f=new Ae,d=new Ae,y=new Ae,g=new W,m=new W;function v(D,P,L){c[D]=c[P]=c[L]=1,u.fromBufferAttribute(n,D),p.fromBufferAttribute(n,P),h.fromBufferAttribute(n,L),f.fromBufferAttribute(s,D),d.fromBufferAttribute(s,P),y.fromBufferAttribute(s,L),p.sub(u),h.sub(u),d.sub(f),y.sub(f);let F=1/(d.x*y.y-y.x*d.y);isFinite(F)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(h,-d.y).multiplyScalar(F),m.copy(h).multiplyScalar(d.x).addScaledVector(p,-y.x).multiplyScalar(F),a[D].add(g),a[P].add(g),a[L].add(g),l[D].add(m),l[P].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,P=_.length;D<P;++D){let L=_[D],F=L.start,N=L.count;for(let E=F,A=F+N;E<A;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new W,T=new W,M=new W,x=new W;function S(D){M.fromBufferAttribute(r,D),x.copy(M);let P=a[D];b.copy(P),b.sub(M.multiplyScalar(M.dot(P))).normalize(),T.crossVectors(x,P);let F=T.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,F)}for(let D=0,P=n.count;D<P;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,p=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,p=a.normalized,h=new c.constructor(l.length*u),f=0,d=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let m=0;m<u;m++)h[d++]=c[f++]}return new vn(h,u,p)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],p=s[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=new W,gp=new W,xp=new lt,Un=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ic.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ic),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),r=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,Si=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Xr,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Ac,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new W,rc=new W,Co=new W,Po=new W,sa=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rc.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(rc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=Po.dot(this.direction),l=-Po.dot(Co),c=Po.lengthSq(),u=Math.abs(1-o*o),p,h,f,d;if(u>0)if(p=o*l-a,h=o*a-l,d=s*u,p>=0)if(h>=-d)if(h<=d){let y=1/u;p*=y,h*=y,f=p*(p+o*h+2*a)+h*(o*p+h+2*l)+c}else h=s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;else h=-s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;else h<=-d?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c):h<=d?(p=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(rc).addScaledVector(Co,h),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),r=yi.dot(yi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,f=e.z-o.z,d=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,_=n.z-o.z,b=Math.abs(l),T=Math.abs(c),M=Math.abs(u),x,S,D,P,L,F,N,E,A,R,U,k;if(b>=T&&b>=M?(D=l,F=p,A=d,k=m,l>=0?(x=c,S=u,P=h,L=f,N=y,E=g,R=v,U=_):(x=u,S=c,P=f,L=h,N=g,E=y,R=_,U=v)):T>=M?(D=c,F=h,A=y,k=v,c>=0?(x=u,S=l,P=f,L=p,N=g,E=d,R=_,U=m):(x=l,S=u,P=p,L=f,N=d,E=g,R=m,U=_)):(D=u,F=f,A=g,k=_,u>=0?(x=l,S=c,P=p,L=h,N=d,E=y,R=m,U=v):(x=c,S=l,P=h,L=p,N=y,E=d,R=v,U=m)),D===0)return null;let B=x/D,V=S/D,H=1/D,he=P-B*F,_e=L-V*F,re=N-B*A,le=E-V*A,ee=R-B*k,ze=U-V*k,Se=ee*le-ze*re,Ie=he*ze-_e*ee,it=re*_e-le*he;if(r){if(Se<0||Ie<0||it<0)return null}else if((Se<0||Ie<0||it<0)&&(Se>0||Ie>0||it>0))return null;let Qe=Se+Ie+it;if(Qe===0)return null;let at=H*(Se*F+Ie*A+it*k);return(Qe>0?at<0:at>0)?null:this.at(at/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oa=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eh=new ht,er=new sa,Io=new zr,th=new W,Lo=new W,Do=new W,No=new W,sc=new W,Uo=new W,nh=new W,Fo=new W,ft=class extends An{constructor(e=new bt,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],p=s[l];u!==0&&(sc.fromBufferAttribute(p,e),o?Uo.addScaledVector(sc,u):Uo.addScaledVector(sc.sub(t),u))}t.add(Uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),er.copy(e.ray).recast(e.near),!(Io.containsPoint(er.origin)===!1&&(er.intersectSphere(Io,th)===null||er.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(s).invert(),er.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,y=h.length;d<y;d++){let g=h[d],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,T=_;b<T;b+=3){let M=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);r=Oo(this,m,e,n,c,u,p,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=d,m=y;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);r=Oo(this,o,e,n,c,u,p,v,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,y=h.length;d<y;d++){let g=h[d],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,T=_;b<T;b+=3){let M=b,x=b+1,S=b+2;r=Oo(this,m,e,n,c,u,p,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=d,m=y;g<m;g+=3){let v=g,_=g+1,b=g+2;r=Oo(this,o,e,n,c,u,p,v,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function yp(i,e,t,n,r,s,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ri,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:i}}function Oo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Lo),i.getVertexPosition(l,Do),i.getVertexPosition(c,No);let u=yp(i,e,t,n,Lo,Do,No,nh);if(u){let p=new W;Oi.getBarycoord(nh,Lo,Do,No,p),r&&(u.uv=Oi.getInterpolatedAttribute(r,a,l,c,p,new Ae)),s&&(u.uv1=Oi.getInterpolatedAttribute(s,a,l,c,p,new Ae)),o&&(u.normal=Oi.getInterpolatedAttribute(o,a,l,c,p,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new W,materialIndex:0};Oi.getNormal(Lo,Do,No,h.normal),u.face=h,u.barycoord=p}return u}var Jn=class extends Kt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Gt,u=Gt,p,h){super(null,o,a,l,c,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=new zr,bp=new Ae(.5,.5),Bo=new W,zi=class{constructor(e=new Un,t=new Un,n=new Un,r=new Un,s=new Un,o=new Un){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],p=s[5],h=s[6],f=s[7],d=s[8],y=s[9],g=s[10],m=s[11],v=s[12],_=s[13],b=s[14],T=s[15];if(r[0].setComponents(c-o,f-u,m-d,T-v).normalize(),r[1].setComponents(c+o,f+u,m+d,T+v).normalize(),r[2].setComponents(c+a,f+p,m+y,T+_).normalize(),r[3].setComponents(c-a,f-p,m-y,T-_).normalize(),n)r[4].setComponents(l,h,g,b).normalize(),r[5].setComponents(c-l,f-h,m-g,T-b).normalize();else if(r[4].setComponents(c-l,f-h,m-g,T-b).normalize(),t===kn)r[5].setComponents(c+l,f+h,m+g,T+b).normalize();else if(t===Dr)r[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=bp.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bo.x=r.normal.x>0?e.max.x:e.min.x,Bo.y=r.normal.y>0?e.max.y:e.min.y,Bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=new ht,aa=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ih.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new zi),n[r].setFromProjectionMatrix(ih,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var bs=class extends Kt{constructor(e=[],t=cr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rn=class extends Kt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Kt{constructor(e,t,n=$n,r,s,o,a=Gt,l=Gt,c,u=Mi,p=1){if(u!==Mi&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_s=class extends jn{constructor(e,t=$n,n=cr,r,s,o=Gt,a=Gt,l,c=Mi){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ms=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class i extends bt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],p=[],h=0,f=0;d("z","y","x",-1,-1,n,t,e,o,s,0),d("z","y","x",1,-1,n,t,-e,o,s,1),d("x","z","y",1,1,e,n,t,r,o,2),d("x","z","y",1,-1,e,n,-t,r,o,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2));function d(y,g,m,v,_,b,T,M,x,S,D){let P=b/x,L=T/S,F=b/2,N=T/2,E=M/2,A=x+1,R=S+1,U=0,k=0,B=new W;for(let V=0;V<R;V++){let H=V*L-N;for(let he=0;he<A;he++){let _e=he*P-F;B[y]=_e*v,B[g]=H*_,B[m]=E,c.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[m]=M>0?1:-1,u.push(B.x,B.y,B.z),p.push(he/x),p.push(1-V/S),U+=1}}for(let V=0;V<S;V++)for(let H=0;H<x;H++){let he=h+H+A*V,_e=h+H+A*(V+1),re=h+(H+1)+A*(V+1),le=h+(H+1)+A*V;l.push(he,_e,le),l.push(_e,re,le),k+=6}a.addGroup(f,k,D),f+=k,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tn=class i extends bt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],f=[],d=0,y=[],g=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function v(){let b=new W,T=new W,M=0,x=(t-e)/n;for(let S=0;S<=s;S++){let D=[],P=S/s,L=P*(t-e)+e;for(let F=0;F<=r;F++){let N=F/r,E=N*l+a,A=Math.sin(E),R=Math.cos(E);T.x=L*A,T.y=-P*n+g,T.z=L*R,p.push(T.x,T.y,T.z),b.set(A,x,R).normalize(),h.push(b.x,b.y,b.z),f.push(N,1-P),D.push(d++)}y.push(D)}for(let S=0;S<r;S++)for(let D=0;D<s;D++){let P=y[D][S],L=y[D+1][S],F=y[D+1][S+1],N=y[D][S+1];(e>0||D!==0)&&(u.push(P,L,N),M+=3),(t>0||D!==s-1)&&(u.push(L,F,N),M+=3)}c.addGroup(m,M,0),m+=M}function _(b){let T=d,M=new Ae,x=new W,S=0,D=b===!0?e:t,P=b===!0?1:-1;for(let F=1;F<=r;F++)p.push(0,g*P,0),h.push(0,P,0),f.push(.5,.5),d++;let L=d;for(let F=0;F<=r;F++){let E=F/r*l+a,A=Math.cos(E),R=Math.sin(E);x.x=D*R,x.y=g*P,x.z=D*A,p.push(x.x,x.y,x.z),h.push(0,P,0),M.x=A*.5+.5,M.y=R*.5*P+.5,f.push(M.x,M.y),d++}for(let F=0;F<r;F++){let N=T+F,E=L+F;b===!0?u.push(E,E+1,N):u.push(E+1,E,N),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ae:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new ht;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(mt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(mt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],f*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends Gr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,p){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+p)+(l-a)/p;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var rh=new W,sh=new W,oc=new Vc,ac=new Vc,lc=new Vc,ca=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(sh.subVectors(r[0],r[1]).add(r[0]),c=sh);let p=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(rh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=rh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),d<1e-4&&(d=y),g<1e-4&&(g=y),oc.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,d,y,g),ac.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,d,y,g),lc.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,d,y,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),ac.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),lc.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(oc.calc(l),ac.calc(l),lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function _p(i,e){let t=1-i;return t*t*e}function Mp(i,e){return 2*(1-i)*i*e}function Sp(i,e){return i*i*e}function us(i,e,t,n){return _p(i,e)+Mp(i,t)+Sp(i,n)}function Tp(i,e){let t=1-i;return t*t*t*e}function wp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function hs(i,e,t,n,r){return Tp(i,e)+wp(i,t)+Ap(i,n)+Ep(i,r)}var Ss=class extends Fn{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hs(e,r.x,s.x,o.x,a.x),hs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Fn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hs(e,r.x,s.x,o.x,a.x),hs(e,r.y,s.y,o.y,a.y),hs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ts=class extends Fn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Fn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Fn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(us(e,r.x,s.x,o.x),us(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Fn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(us(e,r.x,s.x,o.x),us(e,r.y,s.y,o.y),us(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return n.set(oh(a,l.x,c.x,u.x,p.x),oh(a,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:ca,CubicBezierCurve:Ss,CubicBezierCurve3:ua,EllipseCurve:Gr,LineCurve:Ts,LineCurve3:ha,QuadraticBezierCurve:ws,QuadraticBezierCurve3:fa,SplineCurve:As}),da=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new pc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Es=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ts(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ws(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ss(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r),new Ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new As(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Gr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends Es{constructor(e){super(e),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Es().fromJSON(r))}return this}};function Rp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Qh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Dp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,p=l;for(let h=t;h<r;h+=t){let f=i[h],d=i[h+1];f<a&&(a=f),d<l&&(l=d),f>u&&(u=f),d>p&&(p=d)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return Rs(s,o,t,a,l,c,0),o}function Qh(i,e,t,n,r){let s;if(r===Wp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=ah(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=ah(o/n|0,i[o],i[o+1],s);return s&&kr(s,s.next)&&(Ps(s),s=s.next),s}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Ps(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Bp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Pp(i,n,r,s):Cp(i)){e.push(l.i,i.i,c.i),Ps(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ip(sr(i),e),Rs(i,e,t,n,r,s,2)):o===2&&Lp(i,e,t,n,r,s):Rs(sr(i),e,t,n,r,s,1);break}}}function Cp(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),p=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=h&&d.y>=p&&d.y<=f&&ls(r,a,s,l,o,c,d.x,d.y)&&Ht(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Pp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ht(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,p=s.y,h=o.y,f=Math.min(a,l,c),d=Math.min(u,p,h),y=Math.max(a,l,c),g=Math.max(u,p,h),m=mc(f,d,e,t,n),v=mc(y,g,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=m&&b&&b.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=d&&_.y<=g&&_!==r&&_!==o&&ls(a,u,l,p,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=y&&b.y>=d&&b.y<=g&&b!==r&&b!==o&&ls(a,u,l,p,c,h,b.x,b.y)&&Ht(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=y&&_.y>=d&&_.y<=g&&_!==r&&_!==o&&ls(a,u,l,p,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=d&&b.y<=g&&b!==r&&b!==o&&ls(a,u,l,p,c,h,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ip(i,e){let t=i;do{let n=t.prev,r=t.next.next;!kr(n,r)&&ef(n,t,t.next,r)&&Cs(n,r)&&Cs(r,n)&&(e.push(n.i,t.i,r.i),Ps(t),Ps(t.next),t=i=r),t=t.next}while(t!==i);return sr(t)}function Lp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kp(o,a)){let l=tf(o,a);o=sr(o,o.next),l=sr(l,l.next),Rs(o,e,t,n,r,s,0),Rs(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Qh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Gp(c))}r.sort(Np);for(let s=0;s<r.length;s++)t=Up(r[s],t);return t}function Np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Up(i,e){let t=Fp(i,e);if(!t)return e;let n=tf(t,i);return sr(n,n.next),sr(t,t.next)}function Fp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(kr(i,t))return t;do{if(kr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$h(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let p=Math.abs(r-t.y)/(n-t.x);Cs(t,i)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&Op(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function Op(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Bp(i,e,t,n){let r=i;do r.z===0&&(r.z=mc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,zp(r)}function zp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $h(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ls(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&$h(i,e,t,n,r,s,o,a)}function kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vp(i,e)&&(Cs(i,e)&&Cs(e,i)&&Hp(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||kr(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kr(i,e){return i.x===e.x&&i.y===e.y}function ef(i,e,t,n){let r=Go(Ht(i,e,t)),s=Go(Ht(i,e,n)),o=Go(Ht(t,n,i)),a=Go(Ht(t,n,e));return!!(r!==s&&o!==a||r===0&&zo(i,t,e)||s===0&&zo(i,n,e)||o===0&&zo(t,i,n)||a===0&&zo(t,e,n))}function zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Go(i){return i>0?1:i<0?-1:0}function Vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cs(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Hp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tf(i,e){let t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ah(i,e,t,n){let r=gc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var xc=class{static triangulate(e,t,n=2){return Rp(e,t,n)}},nr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];lh(e),ch(n,e);let o=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ch(n,t[l]);let a=xc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gi=class i extends bt{constructor(e=new Ti([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Xp,_,b=!1,T,M,x,S;if(m){_=m.getSpacedPoints(u),b=!0,h=!1;let ye=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ye),M=new W,x=new W,S=new W}h||(g=0,f=0,d=0,y=0);let D=a.extractPoints(c),P=D.shape,L=D.holes;if(!nr.isClockWise(P)){P=P.reverse();for(let ye=0,Ee=L.length;ye<Ee;ye++){let be=L[ye];nr.isClockWise(be)&&(L[ye]=be.reverse())}}function N(ye){let be=10000000000000001e-36,Ue=ye[0];for(let Re=1;Re<=ye.length;Re++){let tt=Re%ye.length,Xe=ye[tt],Ce=Xe.x-Ue.x,ut=Xe.y-Ue.y,ge=Ce*Ce+ut*ut,O=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Ue.x),Math.abs(Ue.y)),ue=be*O*O;if(ge<=ue){ye.splice(tt,1),Re--;continue}Ue=Xe}}N(P),L.forEach(N);let E=L.length,A=P;for(let ye=0;ye<E;ye++){let Ee=L[ye];P=P.concat(Ee)}function R(ye,Ee,be){return Ee||st("ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(Ee,be)}let U=P.length;function k(ye,Ee,be){let Ue,Re,tt,Xe=ye.x-Ee.x,Ce=ye.y-Ee.y,ut=be.x-ye.x,ge=be.y-ye.y,O=Xe*Xe+Ce*Ce,ue=Xe*ge-Ce*ut;if(Math.abs(ue)>Number.EPSILON){let J=Math.sqrt(O),fe=Math.sqrt(ut*ut+ge*ge),Z=Ee.x-Ce/J,me=Ee.y+Xe/J,ne=be.x-ge/fe,oe=be.y+ut/fe,C=((ne-Z)*ge-(oe-me)*ut)/(Xe*ge-Ce*ut);Ue=Z+Xe*C-ye.x,Re=me+Ce*C-ye.y;let w=Ue*Ue+Re*Re;if(w<=2)return new Ae(Ue,Re);tt=Math.sqrt(w/2)}else{let J=!1;Xe>Number.EPSILON?ut>Number.EPSILON&&(J=!0):Xe<-Number.EPSILON?ut<-Number.EPSILON&&(J=!0):Math.sign(Ce)===Math.sign(ge)&&(J=!0),J?(Ue=-Ce,Re=Xe,tt=Math.sqrt(O)):(Ue=Xe,Re=Ce,tt=Math.sqrt(O/2))}return new Ae(Ue/tt,Re/tt)}let B=[];for(let ye=0,Ee=A.length,be=Ee-1,Ue=ye+1;ye<Ee;ye++,be++,Ue++)be===Ee&&(be=0),Ue===Ee&&(Ue=0),B[ye]=k(A[ye],A[be],A[Ue]);let V=[],H,he=B.concat();for(let ye=0,Ee=E;ye<Ee;ye++){let be=L[ye];H=[];for(let Ue=0,Re=be.length,tt=Re-1,Xe=Ue+1;Ue<Re;Ue++,tt++,Xe++)tt===Re&&(tt=0),Xe===Re&&(Xe=0),H[Ue]=k(be[Ue],be[tt],be[Xe]);V.push(H),he=he.concat(H)}let _e;if(g===0)_e=nr.triangulateShape(A,L);else{let ye=[],Ee=[];for(let be=0;be<g;be++){let Ue=be/g,Re=f*Math.cos(Ue*Math.PI/2),tt=d*Math.sin(Ue*Math.PI/2)+y;for(let Xe=0,Ce=A.length;Xe<Ce;Xe++){let ut=R(A[Xe],B[Xe],tt);Ie(ut.x,ut.y,-Re),Ue===0&&ye.push(ut)}for(let Xe=0,Ce=E;Xe<Ce;Xe++){let ut=L[Xe];H=V[Xe];let ge=[];for(let O=0,ue=ut.length;O<ue;O++){let J=R(ut[O],H[O],tt);Ie(J.x,J.y,-Re),Ue===0&&ge.push(J)}Ue===0&&Ee.push(ge)}}_e=nr.triangulateShape(ye,Ee)}let re=_e.length,le=d+y;for(let ye=0;ye<U;ye++){let Ee=h?R(P[ye],he[ye],le):P[ye];b?(x.copy(T.normals[0]).multiplyScalar(Ee.x),M.copy(T.binormals[0]).multiplyScalar(Ee.y),S.copy(_[0]).add(x).add(M),Ie(S.x,S.y,S.z)):Ie(Ee.x,Ee.y,0)}for(let ye=1;ye<=u;ye++)for(let Ee=0;Ee<U;Ee++){let be=h?R(P[Ee],he[Ee],le):P[Ee];b?(x.copy(T.normals[ye]).multiplyScalar(be.x),M.copy(T.binormals[ye]).multiplyScalar(be.y),S.copy(_[ye]).add(x).add(M),Ie(S.x,S.y,S.z)):Ie(be.x,be.y,p/u*ye)}for(let ye=g-1;ye>=0;ye--){let Ee=ye/g,be=f*Math.cos(Ee*Math.PI/2),Ue=d*Math.sin(Ee*Math.PI/2)+y;for(let Re=0,tt=A.length;Re<tt;Re++){let Xe=R(A[Re],B[Re],Ue);Ie(Xe.x,Xe.y,p+be)}for(let Re=0,tt=L.length;Re<tt;Re++){let Xe=L[Re];H=V[Re];for(let Ce=0,ut=Xe.length;Ce<ut;Ce++){let ge=R(Xe[Ce],H[Ce],Ue);b?Ie(ge.x,ge.y+_[u-1].y,_[u-1].x+be):Ie(ge.x,ge.y,p+be)}}}ee(),ze();function ee(){let ye=r.length/3;if(h){let Ee=0,be=U*Ee;for(let Ue=0;Ue<re;Ue++){let Re=_e[Ue];it(Re[2]+be,Re[1]+be,Re[0]+be)}Ee=u+g*2,be=U*Ee;for(let Ue=0;Ue<re;Ue++){let Re=_e[Ue];it(Re[0]+be,Re[1]+be,Re[2]+be)}}else{for(let Ee=0;Ee<re;Ee++){let be=_e[Ee];it(be[2],be[1],be[0])}for(let Ee=0;Ee<re;Ee++){let be=_e[Ee];it(be[0]+U*u,be[1]+U*u,be[2]+U*u)}}n.addGroup(ye,r.length/3-ye,0)}function ze(){let ye=r.length/3,Ee=0;Se(A,Ee),Ee+=A.length;for(let be=0,Ue=L.length;be<Ue;be++){let Re=L[be];Se(Re,Ee),Ee+=Re.length}n.addGroup(ye,r.length/3-ye,1)}function Se(ye,Ee){let be=ye.length;for(;--be>=0;){let Ue=be,Re=be-1;Re<0&&(Re=ye.length-1);for(let tt=0,Xe=u+g*2;tt<Xe;tt++){let Ce=U*tt,ut=U*(tt+1),ge=Ee+Ue+Ce,O=Ee+Re+Ce,ue=Ee+Re+ut,J=Ee+Ue+ut;Qe(ge,O,ue,J)}}}function Ie(ye,Ee,be){l.push(ye),l.push(Ee),l.push(be)}function it(ye,Ee,be){at(ye),at(Ee),at(be);let Ue=r.length/3,Re=v.generateTopUV(n,r,Ue-3,Ue-2,Ue-1);ot(Re[0]),ot(Re[1]),ot(Re[2])}function Qe(ye,Ee,be,Ue){at(ye),at(Ee),at(Ue),at(Ee),at(be),at(Ue);let Re=r.length/3,tt=v.generateSideWallUV(n,r,Re-6,Re-3,Re-2,Re-1);ot(tt[0]),ot(tt[1]),ot(tt[3]),ot(tt[1]),ot(tt[2]),ot(tt[3])}function at(ye){r.push(l[ye*3+0]),r.push(l[ye*3+1]),r.push(l[ye*3+2])}function ot(ye){s.push(ye.x),s.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pc[r.type]().fromJSON(r)),new i(n,e.options)}},Xp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Ae(s,o),new Ae(a,l),new Ae(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],p=e[n*3+2],h=e[r*3],f=e[r*3+1],d=e[r*3+2],y=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ae(o,1-l),new Ae(c,1-p),new Ae(h,1-d),new Ae(y,1-m)]:[new Ae(a,1-l),new Ae(u,1-p),new Ae(f,1-d),new Ae(g,1-m)]}};function qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Nt=class i extends bt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,p=e/a,h=t/l,f=[],d=[],y=[],g=[];for(let m=0;m<u;m++){let v=m*h-o;for(let _=0;_<c;_++){let b=_*p-s;d.push(b,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,b=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;f.push(_,b,M),f.push(b,T,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends bt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new W,h=new W,f=[],d=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,b=o+_*a,T=e*Math.cos(b),M=Math.sqrt(e*e-T*T),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,P=r+D*s;p.x=-M*Math.cos(P),p.y=T,p.z=M*Math.sin(P),d.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),g.push(D+x,1-_),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=u[m][v+1],b=u[m][v],T=u[m+1][v],M=u[m+1][v+1];(m!==0||o>0)&&f.push(_,b,M),(m!==n-1||l<Math.PI)&&f.push(b,T,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(uh(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(uh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let r in n)e[r]=n[r]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var cn={clone:ur,merge:_n},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vr=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ls=class extends Si{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var pa=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:s=e,a=2*t-n;break;case dc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,l=2*n-t;break;case dc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),y=d*d,g=y*d,m=-h*g+2*h*y-h*d,v=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*d+1,_=(-1-f)*g+(1.5+f)*y+.5*d,b=f*g-f*y;for(let T=0;T!==a;++T)s[T]=m*o[u+T]+v*o[c+T]+_*o[l+T]+b*o[p+T];return s}},xa=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*p+o[l+h]*u;return s}},va=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class extends ki{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(n-t)/(r-t),y=1-d;for(let g=0;g!==a;++g)s[g]=o[c+g]*y+o[l+g]*d;return s}let h=a*2,f=e-1;for(let d=0;d!==a;++d){let y=o[c+d],g=o[l+d],m=f*h+d*2,v=p[m],_=p[m+1],b=e*h+d*2,T=u[b],M=u[b+1],x=jp(n,t,v,T,r);s[d]=nf(x,y,_,M,g)}return s}};function nf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Jp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function jp(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=nf(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=Jp(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ko(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ko(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ko(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Jd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let p=a*n,h=p-n,f=p+n;for(let d=0;d!==n;++d){let y=t[p+d];if(y!==t[h+d]||y!==t[f+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[p+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ko(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ta;var Vi=class extends On{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=fs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="color";var _a=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};_a.prototype.ValueTypeName="number";var Ma=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)yn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ds=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends On{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=fs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Sa.prototype.ValueTypeName="vector";var qo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],d=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new Ta,Hr=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,wa=class extends Hr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=Rr.get(o);p===void 0&&(p=[],Rr.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=Nr("img");function l(){u(),t&&t(this);let p=Rr.get(this)||[];for(let h=0;h<p.length;h++){let f=p[h];f.onLoad&&f.onLoad(this)}Rr.delete(this),s.manager.itemEnd(e)}function c(p){u(),r&&r(p),qo.remove(`image:${e}`);let h=Rr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onError&&d.onError(p)}Rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qo.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ns=class extends Hr{constructor(e){super(e)}load(e,t,n,r){let s=new Kt,o=new wa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Aa=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var cc=new ht,ph=new W,mh=new W,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vo=new W,Ho=new yn,ni=new W,Us=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Ho,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vo,Ho,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new W,gh=new Ae,xh=new Ae,wn=class extends Us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,gh,xh),t.subVectors(xh,gh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var or=class extends Us{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends Ea{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,Wi=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let s=new wn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let o=new wn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new wn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new wn(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new wn(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ra=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Os=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qp(){this._document.hidden===!1&&this.reset()}var Wc="\\[\\]\\.:\\/",$p=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",em="[^"+Wc.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",Xc),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),sm=new RegExp("^"+tm+nm+im+rm+"$"),om=["material","materials","bones","map"],yc=class{constructor(e,t,n){let r=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);om.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=yc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);var jc=class jc{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};jc.prototype.isMatrix2=!0;var bc=jc;function qc(i,e,t,n){let r=am(n);switch(t){case Dc:return i*e;case Uc:return i*e/r.components*r.byteLength;case Oa:return i*e/r.components*r.byteLength;case Xi:return i*e*2/r.components*r.byteLength;case Ba:return i*e*2/r.components*r.byteLength;case Nc:return i*e*3/r.components*r.byteLength;case ln:return i*e*4/r.components*r.byteLength;case za:return i*e*4/r.components*r.byteLength;case Zs:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Js:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Qs:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $s:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(i){switch(i){case bn:case Cc:return{byteLength:1,components:1};case Zr:case Pc:case Bt:return{byteLength:2,components:1};case Ua:case Fa:return{byteLength:2,components:4};case $n:case Na:case Cn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Af(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,u);else{p.sort((f,d)=>f.start-d.start);let h=0;for(let f=1;f<p.length;f++){let d=p[h],y=p[f];y.start<=d.start+d.count+1?d.count=Math.max(d.count,y.start+y.count-d.start):(++h,p[h]=y)}p.length=h+1;for(let f=0,d=p.length;f<d;f++){let y=p[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`uniform sampler2D dfgLUT;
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:bm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:Tm,aomap_pars_fragment:wm,batching_pars_vertex:Am,batching_vertex:Em,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Im,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Gm,common:km,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:c0,envmap_vertex:$m,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:s0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:h0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:v0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:T0,map_pars_fragment:w0,map_particle_fragment:A0,map_particle_pars_fragment:E0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:I0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:N0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:eg,shadowmap_vertex:tg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:rg,skinning_vertex:sg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:ug,transmission_fragment:hg,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:bg,cube_vert:_g,cube_frag:Mg,depth_vert:Sg,depth_frag:Tg,distance_vert:wg,distance_frag:Ag,equirect_vert:Eg,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ng,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Gg,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Hg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Kg,sprite_frag:Jg},Fe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ai={basic:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:_n([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:_n([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:_n([Fe.points,Fe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:_n([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:_n([Fe.common,Fe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:_n([Fe.sprite,Fe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:_n([Fe.common,Fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:_n([Fe.lights,Fe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ai.physical={uniforms:_n([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var gl={r:0,b:0,g:0},jg=new ht,Ef=new lt;Ef.set(-1,0,0,0,1,0,0,0,1);function Qg(i,e,t,n,r,s){let o=new ke(0),a=r===!0?0:1,l,c,u=null,p=0,h=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let b=v.backgroundBlurriness>0;_=e.get(_,b)}return _}function d(v){let _=!1,b=f(v);b===null?g(o,a):b&&b.isColor&&(g(b,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,_){let b=f(_);b&&b.isCubeTexture?(c===void 0&&(c=new ft(new kt(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:ur(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=pt.getTransfer(b.colorSpace)!==wt,(u!==b||p!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,p=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new Nt(2,2),new Ct({name:"BackgroundMaterial",uniforms:ur(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB(gl,Hc(i)),t.buffers.color.setClear(gl.r,gl.g,gl.b,_,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:d,addToRenderList:y,dispose:m}}function $g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(L,F,N,E,A){let R=!1,U=p(L,E,N,F);s!==U&&(s=U,c(s.object)),R=f(L,E,N,A),R&&d(L,E,N,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,b(L,F,N,E),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function p(L,F,N,E){let A=E.wireframe===!0,R=n[F.id];R===void 0&&(R={},n[F.id]=R);let U=L.isInstancedMesh===!0?L.id:0,k=R[U];k===void 0&&(k={},R[U]=k);let B=k[N.id];B===void 0&&(B={},k[N.id]=B);let V=B[A];return V===void 0&&(V=h(l()),B[A]=V),V}function h(L){let F=[],N=[],E=[];for(let A=0;A<t;A++)F[A]=0,N[A]=0,E[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:E,object:L,attributes:{},index:null}}function f(L,F,N,E){let A=s.attributes,R=F.attributes,U=0,k=N.getAttributes();for(let B in k)if(k[B].location>=0){let H=A[B],he=R[B];if(he===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),H===void 0||H.attribute!==he||he&&H.data!==he.data)return!0;U++}return s.attributesNum!==U||s.index!==E}function d(L,F,N,E){let A={},R=F.attributes,U=0,k=N.getAttributes();for(let B in k)if(k[B].location>=0){let H=R[B];H===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let he={};he.attribute=H,H&&H.data&&(he.data=H.data),A[B]=he,U++}s.attributes=A,s.attributesNum=U,s.index=E}function y(){let L=s.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function g(L){m(L,0)}function m(L,F){let N=s.newAttributes,E=s.enabledAttributes,A=s.attributeDivisors;N[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),A[L]!==F&&(i.vertexAttribDivisor(L,F),A[L]=F)}function v(){let L=s.newAttributes,F=s.enabledAttributes;for(let N=0,E=F.length;N<E;N++)F[N]!==L[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function _(L,F,N,E,A,R,U){U===!0?i.vertexAttribIPointer(L,F,N,A,R):i.vertexAttribPointer(L,F,N,E,A,R)}function b(L,F,N,E){y();let A=E.attributes,R=N.getAttributes(),U=F.defaultAttributeValues;for(let k in R){let B=R[k];if(B.location>=0){let V=A[k];if(V===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let H=V.normalized,he=V.itemSize,_e=e.get(V);if(_e===void 0)continue;let re=_e.buffer,le=_e.type,ee=_e.bytesPerElement,ze=le===i.INT||le===i.UNSIGNED_INT||V.gpuType===Na;if(V.isInterleavedBufferAttribute){let Se=V.data,Ie=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,it=V.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Qe=0;Qe<B.locationSize;Qe++)m(B.location+Qe,Se.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Qe=0;Qe<B.locationSize;Qe++)g(B.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Qe=0;Qe<B.locationSize;Qe++)_(B.location+Qe,he/B.locationSize,le,H,Ie*ee,(it+he/B.locationSize*Qe)*ee,ze)}else{if(V.isInstancedBufferAttribute){for(let Se=0;Se<B.locationSize;Se++)m(B.location+Se,V.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Se=0;Se<B.locationSize;Se++)g(B.location+Se);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Se=0;Se<B.locationSize;Se++)_(B.location+Se,he/B.locationSize,le,H,he*ee,he/B.locationSize*Se*ee,ze)}}else if(U!==void 0){let H=U[k];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}v()}function T(){D();for(let L in n){let F=n[L];for(let N in F){let E=F[N];for(let A in E){let R=E[A];for(let U in R)u(R[U].object),delete R[U];delete E[A]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let N in F){let E=F[N];for(let A in E){let R=E[A];for(let U in R)u(R[U].object),delete R[U];delete E[A]}}delete n[L.id]}function x(L){for(let F in n){let N=n[F];for(let E in N){let A=N[E];if(A[L.id]===void 0)continue;let R=A[L.id];for(let U in R)u(R[U].object),delete R[U];delete A[L.id]}}}function S(L){for(let F in n){let N=n[F],E=L.isInstancedMesh===!0?L.id:0,A=N[E];if(A!==void 0){for(let R in A){let U=A[R];for(let k in U)u(U[k].object),delete U[k];delete A[R]}delete N[E],Object.keys(N).length===0&&delete n[F]}}}function D(){P(),o=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function ex(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function tx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bn&&x!==Cn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,maxSamples:T,samples:M}}function nx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Un,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||n!==0||r;return r=h,n=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){let d=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!r||d===null||d.length===0||s&&!g)s?u(null):c();else{let v=s?0:n,_=v*4,b=m.clippingState||null;l.value=b,b=u(d,h,_,f);for(let T=0;T!==_;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,h,f,d){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,d!==!0||g===null){let m=f+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=f;_!==y;++_,b+=4)o.copy(p[_]).applyMatrix4(v,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var hr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kt(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:an});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ot),new Wi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},sf=256,ix=3,rx=20,Rf=256,Cf=16,sx=3,ox=new W,ax=new ke,vl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wi(1,10,null),this._boxMesh=new ft(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=ox}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ax));let g=new Wi(n,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=d,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,Jh(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===qr?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=of(e,!1,!1),n=Math.log2(e)-ix;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=of(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lx(),this._integrationMaterial=cx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-sx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ux());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function of(i,e,t){return new hr(i,{minFilter:Qn,generateMipmaps:e,type:Bt,colorSpace:ir,depthBuffer:t})}function io(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:dn,blending:an,depthTest:!1,depthWrite:!1})}function lx(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function cx(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function ux(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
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
	`)}function af(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lf(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Yr||f===La)if(e.has(h)){let d=e.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let y=new hr(d.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===Yr||f===La,y=f===cr||f===qr;if(d||y){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new vl(i)),g=d?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return d&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new vl(i)),g=d?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===Yr?h.mapping=cr:f===La&&(h.mapping=qr),h}function l(h){let f=0,d=6;for(let y=0;y<d;y++)h[y]!==void 0&&f++;return f===d}function c(h){let f=h.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&cs("WebGLRenderer: "+n+" extension not supported."),r}}}function dx(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(d=>delete r[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id],o.unregister(d);let y=s.get(d);y&&(e.remove(y),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(d){let y=d.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function p(d){let y=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,_=g.count>=65535?ys:vs,b=new _(Math.ceil(v/3)*6,1),T=b.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,D=0;S<v;S+=3){let P=x[S+0],L=x[S+1],F=x[S+2];T[D++]=P,T[D++]=L,T[D++]=L,T[D++]=F,T[D++]=F,T[D++]=P}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){let D=x+0,P=x+1,L=x+2;T[S++]=D,T[S++]=P,T[S++]=P,T[S++]=L,T[S++]=L,T[S++]=D}}b.version=m;let M=s.get(d);M&&e.remove(M),s.set(d,b)}function h(d){let y=s.get(d);if(y){let g=d.index;g!==null&&y.version<g.version&&p(d)}else p(d);return s.get(d)}function f(){for(let d in r){let y=r[d].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function px(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){i.drawElements(n,h,s,p*o),t.update(h,n,1)}function c(p,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,p*o,f),t.update(h,n,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,p,0,f);let y=0;for(let g=0;g<f;g++)y+=h[g];t.update(y,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function gx(i,e,t){let n=new WeakMap,r=new Et;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==p){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),y===!0&&(_=3);let b=a.attributes.position.count*_,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*T*4*p),x=new ps(M,b,T,p);x.type=Cn,x.needsUpdate=!0;let S=_*4;for(let P=0;P<p;P++){let L=g[P],F=m[P],N=v[P],E=b*T*4*P;for(let A=0;A<L.count;A++){let R=A*S;f===!0&&(r.fromBufferAttribute(L,A),M[E+R+0]=r.x,M[E+R+1]=r.y,M[E+R+2]=r.z,M[E+R+3]=0),d===!0&&(r.fromBufferAttribute(F,A),M[E+R+4]=r.x,M[E+R+5]=r.y,M[E+R+6]=r.z,M[E+R+7]=0),y===!0&&(r.fromBufferAttribute(N,A),M[E+R+8]=r.x,M[E+R+9]=r.y,M[E+R+10]=r.z,M[E+R+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:x,size:new Ae(b,T)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function xx(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,p=c.geometry,h=e.get(c,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var vx={[ks]:"LINEAR_TONE_MAPPING",[Vs]:"REINHARD_TONE_MAPPING",[Hs]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[lr]:"AGX_TONE_MAPPING",[qs]:"NEUTRAL_TONE_MAPPING",[Xs]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,r,s){let o=new Xt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new bt;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let p=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,p),f=new or(-1,1,1,-1,0,1),d=null,y=null,g=!1,m,v=null,_=[],b=!1;this.setSize=function(T,M){o.setSize(T,M),a!==null&&a.setSize(T,M),l!==null&&l.setSize(T,M);for(let x=0;x<_.length;x++){let S=_[x];S.setSize&&S.setSize(T,M)}},this.setEffects=function(T){_=T,b=_.length>0&&_[0].isRenderPass===!0;let M=o.width,x=o.height;_.length>0&&a===null&&(a=new Xt(M,x,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(M,x,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&_.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new jn(M,x),s===!0&&(c.format=ei,c.type=wi)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<_.length;D++){let P=_[D];P.setSize&&P.setSize(M,x),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,M){if(g||T.toneMapping===si&&_.length===0)return!1;if(v=M,M!==null){let x=M.width,S=M.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return b===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=si,!0},this.hasRenderPass=function(){return b},this.end=function(T,M){T.toneMapping=m,g=!0;let x=o,S=a;for(let D=0;D<_.length;D++){let P=_[D];P.enabled!==!1&&(P.render(T,S,x,M),P.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(d!==T.outputColorSpace||y!==T.toneMapping){d=T.outputColorSpace,y=T.toneMapping,p.defines={},pt.getTransfer(d)===wt&&(p.defines.SRGB_TRANSFER="");let D=vx[y];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(h,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Pf=new Kt,If=new jn(1,1),Lf=new _s(1),Df=new ps,Nf=new Or,Uf=new bs,cf=[],uf=[],hf=new Float32Array(16),ff=new Float32Array(9),df=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=cf[r];if(s===void 0&&(s=new Float32Array(r),cf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),rn(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),rn(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),rn(t,n)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function _l(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function Ux(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=_l(If):s=Pf,t.setTexture2D(e||s,r)}function Fx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nf,r)}function Ox(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=_l(Lf):s=Uf,t.setTextureCube(e||s,r)}function Bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Df,r)}function zx(i){switch(i){case 5126:return bx;case 35664:return _x;case 35665:return Mx;case 35666:return Sx;case 35674:return Tx;case 35675:return wx;case 35676:return Ax;case 5124:case 35670:return Ex;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Gx(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Wx(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xx(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function Jx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function Qx(i,e){i.uniform2uiv(this.addr,e)}function $x(i,e){i.uniform3uiv(this.addr,e)}function ev(i,e){i.uniform4uiv(this.addr,e)}function tv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=_l(If):o=Pf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function nv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Nf,s[o])}function iv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_l(Lf):o=Uf;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function rv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Df,s[o])}function sv(i){switch(i){case 5126:return Gx;case 35664:return kx;case 35665:return Vx;case 35666:return Hx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return $x;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return rv}}var eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zx(t.type)}},tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){let n=i.name,r=n.length;for(Qc.lastIndex=0;;){let s=Qc.exec(n),o=Qc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){pf(t,c===void 0?new eu(a,i,e):new tu(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new nu(a),pf(t,p)),t=p}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ov(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var av=37297,lv=0;function cv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gf=new lt;function uv(i){pt._getMatrix(gf,pt.workingColorSpace,i);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ds:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+cv(i.getShaderSource(e),a)}else return s}function hv(i,e){let t=uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[ks]:"Linear",[Vs]:"Reinhard",[Hs]:"Cineon",[Ws]:"ACESFilmic",[lr]:"AgX",[qs]:"Neutral",[Xs]:"Custom"};function dv(i,e){let t=fv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new W;function pv(){pt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(vv,yv)}function yv(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return iu(t)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(bv,_v)}function _v(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Mv={[Bs]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[qr]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Nh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function Rv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wv(t),p=Ev(t),h=mv(t),f=gv(s),d=r.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),g.length>0&&(g+=`
`)):(y=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?dt.tonemapping_pars_fragment:"",t.toneMapping!==si?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=iu(o),o=vf(o,t),o=yf(o,t),a=iu(a),a=vf(a,t),a=yf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+o,_=m+g+a,b=mf(r,r.VERTEX_SHADER,v),T=mf(r,r.FRAGMENT_SHADER,_);r.attachShader(d,b),r.attachShader(d,T),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function M(P){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(d)||"",F=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(T)||"",E=L.trim(),A=F.trim(),R=N.trim(),U=!0,k=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,b,T);else{let B=xf(r,b,"vertex"),V=xf(r,T,"fragment");st("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+B+`
`+V)}else E!==""?nt("WebGLProgram: Program Info Log:",E):(A===""||R==="")&&(k=!1);k&&(P.diagnostics={runnable:U,programLog:E,vertexShader:{log:A,prefix:y},fragmentShader:{log:R,prefix:g}})}r.deleteShader(b),r.deleteShader(T),x=new Jr(r,d),S=xv(r,d)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,av)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lv++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=T,this}var Cv=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new su(e),t.set(e,n)),n}},su=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Pv(i){return i===Xi||i===Qs||i===$s}function Iv(i,e,t,n,r,s){let o=new ms,a=new ru,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,S,D,P,L,F){let N=P.fog,E=L.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||A,R),k=h[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,H=V!==void 0?V.length:0,he=0;E.morphAttributes.position!==void 0&&(he=1),E.morphAttributes.normal!==void 0&&(he=2),E.morphAttributes.color!==void 0&&(he=3);let _e,re,le,ee;if(k){let Ne=ai[k];_e=Ne.vertexShader,re=Ne.fragmentShader}else{_e=x.vertexShader,re=x.fragmentShader;let Ne=a.getVertexShaderStage(x),Tt=a.getFragmentShaderStage(x);a.update(x,Ne,Tt),le=Ne.id,ee=Tt.id}let ze=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ie=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,Qe=!!x.map,at=!!x.matcap,ot=!!U,ye=ot&&U.isPMREMTexture===!0,Ee=!!x.aoMap,be=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,tt=!!x.displacementMap,Xe=!!x.emissiveMap,Ce=!!x.metalnessMap,ut=!!x.roughnessMap,ge=x.anisotropy>0,O=x.clearcoat>0,ue=x.diffuseRoughness>0,J=x.dispersion>0,fe=x.retroreflectivity>0,Z=x.iridescence>0,me=x.sheen>0,ne=x.transmission>0,oe=ge&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,w=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,$=ue&&!!x.diffuseRoughnessMap,X=Z&&!!x.iridescenceMap,se=Z&&!!x.iridescenceThicknessMap,te=me&&!!x.sheenColorMap,j=me&&!!x.sheenRoughnessMap,K=!!x.specularMap,Q=!!x.specularColorMap,z=!!x.specularIntensityMap,ie=ne&&!!x.transmissionMap,q=ne&&!!x.thicknessMap,xe=!!x.gradientMap,ve=!!x.alphaMap,Me=x.alphaTest>0,He=!!x.alphaHash,et=!!x.extensions,we=si;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(we=i.toneMapping);let Je=ye?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,$e={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:re,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&L.instanceColor!==null,instancingMorph:Ie&&L.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qe,matcap:at,envMap:ot,envMapMode:ot&&U.mapping,envMapPMREM:ye,envMapMaxLod:ye?Je.length-1:null,envMapSize:ye?Je[0].width:null,aoMap:Ee,lightMap:be,bumpMap:Ue,normalMap:Re,displacementMap:tt,emissiveMap:Xe,normalMapObjectSpace:Re&&x.normalMapType===Bh,normalMapTangentSpace:Re&&x.normalMapType===eo,packedNormalMap:Re&&x.normalMapType===eo&&Pv(x.normalMap.format),metalnessMap:Ce,roughnessMap:ut,anisotropy:ge,anisotropyMap:oe,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:ue,diffuseRoughnessMap:$,dispersion:J,retroreflection:fe,iridescence:Z,iridescenceMap:X,iridescenceThicknessMap:se,sheen:me,sheenColorMap:te,sheenRoughnessMap:j,specularMap:K,specularColorMap:Q,specularIntensityMap:z,transmission:ne,transmissionMap:ie,thicknessMap:q,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Me,alphaHash:He,combine:x.combine,mapUv:Qe&&f(x.map.channel),aoMapUv:Ee&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:Ue&&f(x.bumpMap.channel),normalMapUv:Re&&f(x.normalMap.channel),displacementMapUv:tt&&f(x.displacementMap.channel),emissiveMapUv:Xe&&f(x.emissiveMap.channel),metalnessMapUv:Ce&&f(x.metalnessMap.channel),roughnessMapUv:ut&&f(x.roughnessMap.channel),anisotropyMapUv:oe&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:Q&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ve&&f(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Re||ge),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(Qe||ve),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Qe&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],D;if(S){let P=ai[S];D=cn.clone(P.uniforms)}else D=x.uniforms;return D}function _(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new Rv(i,S,x,r),c.push(D),u.set(S,D)),D}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:M}}function Lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,y,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=d,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,f,d,y,g,m,v){v.reversedDepth===!0&&(g=-g);let _=a(h,f,d,y,g,m);d.transmission>0?n.push(_):d.transparent===!0?r.push(_):t.push(_)}function c(h,f,d,y,g,m){let v=a(h,f,d,y,g,m);d.transmission>0?n.unshift(v):d.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Dv),n.length>1&&n.sort(f||Mf),r.length>1&&r.sort(f||Mf)}function p(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:p,sort:u}}function Nv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Sf,i.set(n,[o])):r>=s.length?(o=new Sf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new ke};break;case"SpotLight":t={position:new W,direction:new W,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ov=0;function Bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){let e=new Uv,t=Fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new ht,o=new ht;function a(c){let u=0,p=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,d=0,y=0,g=0,m=0,v=0,_=0,b=0,T=0,M=0,x=0,S=0,D=0,P=0;c.sort(Bv);for(let F=0,N=c.length;F<N;F++){let E=c[F],A=E.color,R=E.intensity,U=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Xi?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=A.r*R,p+=A.g*R,h+=A.b*R;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],R);P++}else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=H,n.sunShadowMap[d]=k;let he=V.getViewportCount();for(let _e=0;_e<he;_e++)n.sunShadowMatrix[y+_e]=V.getMatrix(_e),n.sunShadowCascade[y+_e]=V._cascadeData[_e];y+=he,d++}n.sun[f]=B,f++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=E.shadow.matrix,T++}n.directional[g]=B,g++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(A).multiplyScalar(R),B.distance=U,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;let V=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,V.updateMatrices(E),E.castShadow&&D++),n.spotLightMatrix[v]=V.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=k,x++}v++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(A).multiplyScalar(R),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=B,_++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let V=E.shadow,H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(R),B.groundColor.copy(E.groundColor).multiplyScalar(R),n.hemi[b]=B,b++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==_||L.hemiLength!==b||L.numSunShadows!==d||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==S||L.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=_,L.hemiLength=b,L.numSunShadows=d,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=S,L.numLightProbes=P,n.version=Ov++)}function l(c,u){let p=0,h=0,f=0,d=0,y=0,g=0,m=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let b=c[v];if(b.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),p++}else if(b.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),h++}else if(b.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Tf(i){let e=new zv(i),t=[],n=[],r=[];function s(p){u.camera=p,t.length=0,n.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Tf(i),e.set(r,[a])):s>=o.length?(a=new Tf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Wv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],wf=new ht,to=new W,$c=new W;function Xv(i,e,t){let n=new zi,r=new Ae,s=new Ae,o=new Et,a=new pa,l=new ma,c={},u=t.maxTextureSize,p={[ri]:dn,[dn]:ri,[en]:en},h=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:kv,fragmentShader:Vv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new bt;d.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let m=this.type;this.render=function(M,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Pa&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(an),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(A=>A.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,A=M.length;E<A;E++){let R=M[E],U=R.shadow;if(U===void 0){nt("WebGLShadowMap:",R,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let k=U.getFrameExtents();r.multiply(k),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,U.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Wr){if(R.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Xt(r.x,r.y,{format:Xi,type:Bt,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),U.map.texture.name=R.name+".shadowMap",U.map.depthTexture=new jn(r.x,r.y,Cn),U.map.depthTexture.name=R.name+".shadowMapDepth",U.map.depthTexture.format=Mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt}else R.isPointLight?(U.map=new hr(r.x),U.map.depthTexture=new _s(r.x,$n)):(U.map=new Xt(r.x,r.y),U.map.depthTexture=new jn(r.x,r.y,$n)),U.map.depthTexture.name=R.name+".shadowMap",U.map.depthTexture.format=Mi,this.type===Bs?(U.map.depthTexture.compareFunction=B?Oc:Fc,U.map.depthTexture.minFilter=Ot,U.map.depthTexture.magFilter=Ot):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();R.isPointLight!==!0&&U.updateMatrices(R,S);let H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let he=0;he<V;he++){let _e=U.getCamera(he);if(R.isPointLight){let re=U.camera,le=U.matrix,ee=R.distance||re.far;ee!==re.far&&(re.far=ee,re.updateProjectionMatrix()),to.setFromMatrixPosition(R.matrixWorld),re.position.copy(to),$c.copy(re.position),$c.add(Hv[he]),re.up.copy(Wv[he]),re.lookAt($c),re.updateMatrixWorld(),le.makeTranslation(-to.x,-to.y,-to.z),wf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),U._frustum.setFromProjectionMatrix(wf,re.coordinateSystem,re.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,he),i.clear();else{he===0&&(i.setRenderTarget(U.map),i.clear());let re=U.getViewport(he);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),F.viewport(o)}n=U.getFrustum(he),b(x,S,_e,R,H,this.type)}U.isPointLightShadow!==!0&&this.type===Wr&&v(U,S),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,L)};function v(M,x){let S=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xt(r.x,r.y,{format:Xi,type:Bt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function _(M,x,S,D){let P=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)P=L;else if(P=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=P.uuid,N=x.uuid,E=c[F];E===void 0&&(E={},c[F]=E);let A=E[N];A===void 0&&(A=P.clone(),E[N]=A,x.addEventListener("dispose",T)),P=A}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Wr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=S}return P}function b(M,x,S,D,P,L){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let E=e.update(M),A=M.material;if(Array.isArray(A)){let R=E.groups;for(let U=0,k=R.length;U<k;U++){let B=R[U],V=A[B.materialIndex];if(V&&V.visible){let H=_(M,V,D,L);M.onBeforeShadow(i,M,x,S,E,H,B),i.renderBufferDirect(S,null,E,H,M,B),M.onAfterShadow(i,M,x,S,E,H,B)}}}else if(A.visible){let R=_(M,A,D,L);M.onBeforeShadow(i,M,x,S,E,R,null),i.renderBufferDirect(S,null,E,R,M,null),M.onAfterShadow(i,M,x,S,E,R,null)}}let N=M.children;for(let E=0,A=N.length;E<A;E++)b(N[E],x,S,D,P,L)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let D=c[S],P=M.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function qv(i,e){function t(){let z=!1,ie=new Et,q=null,xe=new Et(0,0,0,0);return{setMask:function(ve){q!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),q=ve)},setLocked:function(ve){z=ve},setClear:function(ve,Me,He,et,we){we===!0&&(ve*=et,Me*=et,He*=et),ie.set(ve,Me,He,et),xe.equals(ie)===!1&&(i.clearColor(ve,Me,He,et),xe.copy(ie))},reset:function(){z=!1,q=null,xe.set(-1,0,0,0)}}}function n(){let z=!1,ie=!1,q=null,xe=null,ve=null;return{setReversed:function(Me){if(ie!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ie=Me;let et=ve;ve=null,this.setClear(et)}},getReversed:function(){return ie},setTest:function(Me){Me?Se(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Me){q!==Me&&!z&&(i.depthMask(Me),q=Me)},setFunc:function(Me){if(ie&&(Me=Kh[Me]),xe!==Me){switch(Me){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Me}},setLocked:function(Me){z=Me},setClear:function(Me){ve!==Me&&(ve=Me,ie&&(Me=1-Me),i.clearDepth(Me))},reset:function(){z=!1,q=null,xe=null,ve=null,ie=!1}}}function r(){let z=!1,ie=null,q=null,xe=null,ve=null,Me=null,He=null,et=null,we=null;return{setTest:function(Je){z||(Je?Se(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Je){ie!==Je&&!z&&(i.stencilMask(Je),ie=Je)},setFunc:function(Je,$e,Ne){(q!==Je||xe!==$e||ve!==Ne)&&(i.stencilFunc(Je,$e,Ne),q=Je,xe=$e,ve=Ne)},setOp:function(Je,$e,Ne){(Me!==Je||He!==$e||et!==Ne)&&(i.stencilOp(Je,$e,Ne),Me=Je,He=$e,et=Ne)},setLocked:function(Je){z=Je},setClear:function(Je){we!==Je&&(i.clearStencil(Je),we=Je)},reset:function(){z=!1,ie=null,q=null,xe=null,ve=null,Me=null,He=null,et=null,we=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},p={},h={},f=new WeakMap,d=[],y=null,g=!1,m=null,v=null,_=null,b=null,T=null,M=null,x=null,S=new ke(0,0,0),D=0,P=!1,L=null,F=null,N=null,E=null,A=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=k>=2);let V=null,H={},he=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),re=new Et().fromArray(he),le=new Et().fromArray(_e);function ee(z,ie,q,xe){let ve=new Uint8Array(4),Me=i.createTexture();i.bindTexture(z,Me),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<q;He++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ie+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Me}let ze={};ze[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(Lr),Ue(!1),Re(_c),Se(i.CULL_FACE),Ee(an);function Se(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Ie(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function it(z,ie){return h[z]!==ie?(i.bindFramebuffer(z,ie),h[z]=ie,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Qe(z,ie){let q=d,xe=!1;if(z){q=f.get(ie),q===void 0&&(q=[],f.set(ie,q));let ve=z.textures;if(q.length!==ve.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,He=ve.length;Me<He;Me++)q[Me]=i.COLOR_ATTACHMENT0+Me;q.length=ve.length,xe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,xe=!0);xe&&i.drawBuffers(q)}function at(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let ot={[Vn]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[_h]:i.FUNC_REVERSE_SUBTRACT};ot[Mh]=i.MIN,ot[Sh]=i.MAX;let ye={[ar]:i.ZERO,[Th]:i.ONE,[wh]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Gs]:i.DST_COLOR,[zs]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Ih]:i.ONE_MINUS_CONSTANT_COLOR,[Lh]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(z,ie,q,xe,ve,Me,He,et,we,Je){if(z===an){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),z!==Ia){if(z!==m||Je!==P){if((v!==Vn||T!==Vn)&&(i.blendEquation(i.FUNC_ADD),v=Vn,T=Vn),Je)switch(z){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}_=null,b=null,M=null,x=null,S.set(0,0,0),D=0,m=z,P=Je}return}ve=ve||ie,Me=Me||q,He=He||xe,(ie!==v||ve!==T)&&(i.blendEquationSeparate(ot[ie],ot[ve]),v=ie,T=ve),(q!==_||xe!==b||Me!==M||He!==x)&&(i.blendFuncSeparate(ye[q],ye[xe],ye[Me],ye[He]),_=q,b=xe,M=Me,x=He),(et.equals(S)===!1||we!==D)&&(i.blendColor(et.r,et.g,et.b,we),S.copy(et),D=we),m=z,P=!1}function be(z,ie){z.side===en?Ie(i.CULL_FACE):Se(i.CULL_FACE);let q=z.side===dn;ie&&(q=!q),Ue(q),z.blending===Xr&&z.transparent===!1?Ee(an):Ee(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let xe=z.stencilWrite;a.setTest(xe),xe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){L!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),L=z)}function Re(z){z!==vh?(Se(i.CULL_FACE),z!==F&&(z===_c?i.cullFace(i.BACK):z===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),F=z}function tt(z){z!==N&&(U&&i.lineWidth(z),N=z)}function Xe(z,ie,q){z?(Se(i.POLYGON_OFFSET_FILL),(E!==ie||A!==q)&&(E=ie,A=q,o.getReversed()&&(ie=-ie,q=-q),i.polygonOffset(ie,q))):Ie(i.POLYGON_OFFSET_FILL)}function Ce(z){z?Se(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function ut(z){z===void 0&&(z=i.TEXTURE0+R-1),V!==z&&(i.activeTexture(z),V=z)}function ge(z,ie,q){q===void 0&&(V===null?q=i.TEXTURE0+R-1:q=V);let xe=H[q];xe===void 0&&(xe={type:void 0,texture:void 0},H[q]=xe),(xe.type!==z||xe.texture!==ie)&&(V!==q&&(i.activeTexture(q),V=q),i.bindTexture(z,ie||ze[z]),xe.type=z,xe.texture=ie)}function O(){let z=H[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function fe(){try{i.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Z(){try{i.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function oe(){try{i.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function w(){try{i.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function G(){try{i.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function $(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function X(z,ie){p[z]!==ie&&(i.pixelStorei(z,ie),p[z]=ie)}function se(z){re.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function te(z){le.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),le.copy(z))}function j(z,ie){let q=c.get(ie);q===void 0&&(q=new WeakMap,c.set(ie,q));let xe=q.get(z);xe===void 0&&(xe=i.getUniformBlockIndex(ie,z.name),i.uniformBlockBinding(ie,xe,xe),q.set(z,xe))}function K(z,ie,q){let ve=c.get(ie).get(z);l[ve]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,q),l[ve]=q)}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},V=null,H={},h={},l={},f=new WeakMap,d=[],y=null,g=!1,m=null,v=null,_=null,b=null,T=null,M=null,x=null,S=new ke(0,0,0),D=0,P=!1,L=null,F=null,N=null,E=null,A=null,re.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:Ie,bindFramebuffer:it,drawBuffers:Qe,useProgram:at,setBlending:Ee,setMaterial:be,setFlipSided:Ue,setCullFace:Re,setLineWidth:tt,setPolygonOffset:Xe,setScissorTest:Ce,activeTexture:ut,bindTexture:ge,unbindTexture:O,compressedTexImage2D:ue,compressedTexImage3D:J,texImage2D:w,texImage3D:G,pixelStorei:X,getParameter:$,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:oe,texStorage3D:C,texSubImage2D:fe,texSubImage3D:Z,compressedTexSubImage2D:me,compressedTexSubImage3D:ne,scissor:se,viewport:te,reset:Q}}function Yv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,p=new Set,h,f=new WeakMap,d=new Set,y=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):Nr("canvas")}function v(C,w,G){let $=1,X=oe(C);if((X.width>G||X.height>G)&&($=G/Math.max(X.width,X.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor($*X.width),te=Math.floor($*X.height);h===void 0&&(h=m(se,te));let j=w?m(se,te):h;return j.width=se,j.height=te,j.getContext("2d").drawImage(C,0,0,se,te),nt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+se+"x"+te+")."),j}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),C;return C}function _(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,G,$,X,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te;$&&(te=e.get("EXT_texture_norm16"),te||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&te&&(j=te.R16_EXT),G===i.SHORT&&te&&(j=te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),w===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&te&&(j=te.RG16_EXT),G===i.SHORT&&te&&(j=te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&te&&(j=te.RGB16_EXT),G===i.SHORT&&te&&(j=te.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let K=se?ds:pt.getTransfer(X);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=K===wt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&te&&(j=te.RGBA16_EXT),G===i.SHORT&&te&&(j=te.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,w){let G;return C?w===null||w===$n||w===wi?G=i.DEPTH24_STENCIL8:w===Cn?G=i.DEPTH32F_STENCIL8:w===Zr&&(G=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$n||w===wi?G=i.DEPTH_COMPONENT24:w===Cn?G=i.DEPTH_COMPONENT32F:w===Zr&&(G=i.DEPTH_COMPONENT16),G}function S(C,w){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==Ot?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function D(C){let w=new WeakRef(C);n.get(C).__ref=w,d.add(w),y.register(C,w,w)}function P(C){let w=n.get(C).__ref;w!==void 0&&(d.delete(w),y.unregister(w))}function L(C){N(C.target)}function F(C){E(C.target)}function N(C){C.removeEventListener("dispose",L),P(C),R(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&p.delete(C)}function E(C){C.removeEventListener("dispose",F),P(C),k(C)}function A(){for(let C of d){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?E(w):N(w))}d.clear(),p.clear()}function R(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,$=f.get(G);if($){let X=$[w.__cacheKey];X.usedTimes--,X.usedTimes===0&&U(C),Object.keys($).length===0&&f.delete(G)}n.remove(C)}function U(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,$=f.get(G);delete $[w.__cacheKey],o.memory.textures--}function k(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&N(G),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let se=0;se<w.__webglFramebuffer[X].length;se++)i.deleteFramebuffer(w.__webglFramebuffer[X][se]);else i.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)i.deleteFramebuffer(w.__webglFramebuffer[X]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=C.textures;for(let X=0,se=$.length;X<se;X++){let te=n.get($[X]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove($[X])}n.remove(C)}let B=0;function V(){B=0}function H(){return B}function he(C){B=C}function _e(){let C=B;return C>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,C}function re(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function le(C,w){let G=n.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let $=C.image;if($===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function ee(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function ze(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function Se(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Ue(G,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Ie={[Wt]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},it={[Gt]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Qe={[Gh]:i.NEVER,[Bc]:i.ALWAYS,[kh]:i.LESS,[Fc]:i.LEQUAL,[Vh]:i.EQUAL,[Oc]:i.GEQUAL,[Hh]:i.GREATER,[Wh]:i.NOTEQUAL};function at(C,w){if(w.type===Cn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ot||w.magFilter===Da||w.magFilter===Ys||w.magFilter===Qn||w.minFilter===Ot||w.minFilter===Da||w.minFilter===Ys||w.minFilter===Qn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ie[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ie[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ie[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,it[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==Ys&&w.minFilter!==Qn||w.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ot(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),D(w));let $=w.source,X=f.get($);X===void 0&&(X={},f.set($,X));let se=re(w);if(se!==C.__cacheKey){X[se]===void 0&&(X[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),X[se].usedTimes++;let te=X[C.__cacheKey];te!==void 0&&(X[C.__cacheKey].usedTimes--,te.usedTimes===0&&U(w)),C.__cacheKey=se,C.__webglTexture=X[se].texture}return G}function ye(C,w,G){return Math.floor(Math.floor(C/G)/w)}function Ee(C,w,G,$){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,$,w.data);else{se.sort((z,ie)=>z.start-ie.start);let te=0;for(let z=1;z<se.length;z++){let ie=se[te],q=se[z],xe=ie.start+ie.count,ve=ye(q.start,w.width,4),Me=ye(ie.start,w.width,4);q.start<=xe+1&&ve===Me&&ye(q.start+q.count-1,w.width,4)===ve?ie.count=Math.max(ie.count,q.start+q.count-ie.start):(++te,se[te]=q)}se.length=te+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),Q=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let z=0,ie=se.length;z<ie;z++){let q=se[z],xe=Math.floor(q.start/4),ve=Math.ceil(q.count/4),Me=xe%w.width,He=Math.floor(xe/w.width),et=ve,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Me,He,et,we,G,$,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function be(C,w,G){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let X=ot(C,w),se=w.source;t.bindTexture($,C.__webglTexture,i.TEXTURE0+G);let te=n.get(se);if(se.version!==te.__version||X===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let we=pt.getPrimaries(pt.workingColorSpace),Je=w.colorSpace===Bn?null:pt.getPrimaries(w.colorSpace),$e=w.colorSpace===Bn||we===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,r.maxTextureSize);K=ne(w,K);let Q=s.convert(w.format,w.colorSpace),z=s.convert(w.type),ie=M(w.internalFormat,Q,z,w.normalized,w.colorSpace,w.isVideoTexture);at($,w);let q,xe=w.mipmaps,ve=w.isVideoTexture!==!0,Me=te.__version===void 0||X===!0,He=se.dataReady,et=S(w,K);if(w.isDepthTexture)ie=x(w.format===ei,w.type),Me&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ie,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,Q,z,null));else if(w.isDataTexture)if(xe.length>0){ve&&Me&&t.texStorage2D(i.TEXTURE_2D,et,ie,xe[0].width,xe[0].height);for(let we=0,Je=xe.length;we<Je;we++)q=xe[we],ve?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,q.width,q.height,Q,z,q.data):t.texImage2D(i.TEXTURE_2D,we,ie,q.width,q.height,0,Q,z,q.data);w.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(i.TEXTURE_2D,et,ie,K.width,K.height),He&&Ee(w,K,Q,z)):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,Q,z,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,xe[0].width,xe[0].height,K.depth);for(let we=0,Je=xe.length;we<Je;we++)if(q=xe[we],w.format!==ln)if(Q!==null)if(ve){if(He)if(w.layerUpdates.size>0){let $e=qc(q.width,q.height,w.format,w.type);for(let Ne of w.layerUpdates){let Tt=q.data.subarray(Ne*$e/q.data.BYTES_PER_ELEMENT,(Ne+1)*$e/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Ne,q.width,q.height,1,Q,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,q.width,q.height,K.depth,Q,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,ie,q.width,q.height,K.depth,0,q.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,q.width,q.height,K.depth,Q,z,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,ie,q.width,q.height,K.depth,0,Q,z,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(i.TEXTURE_2D,et,ie,xe[0].width,xe[0].height);for(let we=0,Je=xe.length;we<Je;we++)q=xe[we],w.format!==ln?Q!==null?ve?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,q.width,q.height,Q,q.data):t.compressedTexImage2D(i.TEXTURE_2D,we,ie,q.width,q.height,0,q.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,q.width,q.height,Q,z,q.data):t.texImage2D(i.TEXTURE_2D,we,ie,q.width,q.height,0,Q,z,q.data)}else if(w.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,K.width,K.height,K.depth),He)if(w.layerUpdates.size>0){let we=qc(K.width,K.height,w.format,w.type);for(let Je of w.layerUpdates){let $e=K.data.subarray(Je*we/K.data.BYTES_PER_ELEMENT,(Je+1)*we/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,Q,z,$e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Q,z,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,K.width,K.height,K.depth,0,Q,z,K.data);else if(w.isData3DTexture)ve?(Me&&t.texStorage3D(i.TEXTURE_3D,et,ie,K.width,K.height,K.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Q,z,K.data)):t.texImage3D(i.TEXTURE_3D,0,ie,K.width,K.height,K.depth,0,Q,z,K.data);else if(w.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(i.TEXTURE_2D,et,ie,K.width,K.height);else{let we=K.width,Je=K.height;for(let $e=0;$e<et;$e++)t.texImage2D(i.TEXTURE_2D,$e,ie,we,Je,0,Q,z,null),we>>=1,Je>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),K.parentNode!==we){we.appendChild(K),p.add(w),we.onpaint=Je=>{let $e=Je.changedElements;for(let Ne of p)$e.includes(Ne.image)&&(Ne.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let $e=i.RGBA,Ne=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Ne,Tt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ve&&Me){let we=oe(xe[0]);t.texStorage2D(i.TEXTURE_2D,et,ie,we.width,we.height)}for(let we=0,Je=xe.length;we<Je;we++)q=xe[we],ve?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Q,z,q):t.texImage2D(i.TEXTURE_2D,we,ie,Q,z,q);w.generateMipmaps=!1}else if(ve){if(Me){let we=oe(K);t.texStorage2D(i.TEXTURE_2D,et,ie,we.width,we.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,z,K)}else t.texImage2D(i.TEXTURE_2D,0,ie,Q,z,K);_(w)&&w.mipmapsAutoUpdate===!0&&b($),te.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ue(C,w,G){if(w.image.length!==6)return;let $=ot(C,w),X=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let se=n.get(X);if(X.version!==se.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let te=pt.getPrimaries(pt.workingColorSpace),j=w.colorSpace===Bn?null:pt.getPrimaries(w.colorSpace),K=w.colorSpace===Bn||te===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Q=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let Ne=0;Ne<6;Ne++)!Q&&!z?ie[Ne]=v(w.image[Ne],!0,r.maxCubemapSize):ie[Ne]=z?w.image[Ne].image:w.image[Ne],ie[Ne]=ne(w,ie[Ne]);let q=ie[0],xe=s.convert(w.format,w.colorSpace),ve=s.convert(w.type),Me=M(w.internalFormat,xe,ve,w.normalized,w.colorSpace),He=w.isVideoTexture!==!0,et=se.__version===void 0||$===!0,we=X.dataReady,Je=S(w,q);at(i.TEXTURE_CUBE_MAP,w);let $e;if(w.isDepthTexture){if(Me=x(w.format===ei,w.type),et)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,q.width,q.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,q.width,q.height,0,xe,ve,null)}else if(Q){He&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,q.width,q.height);for(let Ne=0;Ne<6;Ne++){$e=ie[Ne].mipmaps;for(let Tt=0;Tt<$e.length;Tt++){let Ut=$e[Tt];w.format!==ln?xe!==null?He?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,Ut.width,Ut.height,xe,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,Me,Ut.width,Ut.height,0,Ut.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,Ut.width,Ut.height,xe,ve,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,Me,Ut.width,Ut.height,0,xe,ve,Ut.data)}}}else{if($e=w.mipmaps,He&&et){$e.length>0&&Je++;let Ne=oe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(z){He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ie[Ne].width,ie[Ne].height,xe,ve,ie[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,ie[Ne].width,ie[Ne].height,0,xe,ve,ie[Ne].data);for(let Tt=0;Tt<$e.length;Tt++){let Wn=$e[Tt].image[Ne].image;He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,Wn.width,Wn.height,xe,ve,Wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,Me,Wn.width,Wn.height,0,xe,ve,Wn.data)}}else{He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,xe,ve,ie[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,xe,ve,ie[Ne]);for(let Tt=0;Tt<$e.length;Tt++){let Ut=$e[Tt];He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,xe,ve,Ut.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,Me,xe,ve,Ut.image[Ne])}}}_(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=X.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Re(C,w,G,$,X,se){let te=s.convert(G.format,G.colorSpace),j=s.convert(G.type),K=M(G.internalFormat,te,j,G.normalized,G.colorSpace),Q=n.get(w),z=n.get(G);if(z.__renderTarget=w,!Q.__hasExternalTextures){let ie=Math.max(1,w.width>>se),q=Math.max(1,w.height>>se);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,se,K,ie,q,w.depth,0,te,j,null):t.texImage2D(X,se,K,ie,q,0,te,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,z.__webglTexture,0,fe(w)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,X,z.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let $=w.depthTexture,X=$&&$.isDepthTexture?$.type:null,se=x(w.stencilBuffer,X),te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(w),se,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(w),se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,C)}else{let $=w.textures;for(let X=0;X<$.length;X++){let se=$[X],te=s.convert(se.format,se.colorSpace),j=s.convert(se.type),K=M(se.internalFormat,te,j,se.normalized,se.colorSpace);Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(w),K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(C,w,G){let $=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(w.depthTexture);X.__renderTarget=w;let se=$?w.depthTexture.image[0]:w.depthTexture.image;(!X.__webglTexture||se.width!==w.width||se.height!==w.height)&&(se.width=w.width,se.height=w.height,w.depthTexture.needsUpdate=!0),$?Se(w.depthTexture,0):le(w.depthTexture,0);let te=X.__webglTexture,j=fe(w),K=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Q=w.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Mi)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,te,0);else if(w.depthTexture.format===ei)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let X=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",X)};$.addEventListener("dispose",X),w.__depthDisposeCallback=X}w.__boundDepthTexture=$}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let $=0;$<6;$++)Xe(w.__webglFramebuffer[$],C,$);else C.texture.mipmaps.length>0?Xe(w.__webglFramebuffer[0],C,0):Xe(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),tt(w.__webglDepthbuffer[$],C,!1);else{let X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),tt(w.__webglDepthbuffer,C,!1);else{let X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,w,G){let $=n.get(C);w!==void 0&&Re($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ce(C)}function ge(C){let w=C.texture,G=n.get(C),$=n.get(w);C.addEventListener("dispose",F),D(C);let X=C.textures,se=C.isWebGLCubeRenderTarget===!0,te=X.length>1;if(te||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),se){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[j][K]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(te)for(let j=0,K=X.length;j<K;j++){let Q=n.get(X[j]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Z(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<X.length;j++){let K=X[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let Q=s.convert(K.format,K.colorSpace),z=s.convert(K.type),ie=M(K.internalFormat,Q,z,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),at(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Re(G.__webglFramebuffer[j][K],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Re(G.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(te){for(let j=0,K=X.length;j<K;j++){let Q=X[j],z=n.get(Q),ie=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,z.__webglTexture),at(ie,Q),Re(G.__webglFramebuffer,C,Q,i.COLOR_ATTACHMENT0+j,ie,0),_(Q)&&b(ie)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,$.__webglTexture),at(j,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Re(G.__webglFramebuffer[K],C,w,i.COLOR_ATTACHMENT0,j,K);else Re(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,j,0);_(w)?b(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ce(C)}function O(C){let w=C.textures;for(let G=0,$=w.length;G<$;G++){let X=w[G];if(_(X)&&X.mipmapsAutoUpdate===!0){let se=T(C),te=n.get(X).__webglTexture;t.bindTexture(se,te),b(se),t.unbindTexture()}}}let ue=[];function J(C){if(C.samples>0){if(Z(C)===!1){let w=C.textures,G=C.width,$=C.height,X=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(C),j=w.length>1;if(j)for(let Q=0;Q<w.length;Q++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Q=0;Q<w.length;Q++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[Q]);let z=n.get(w[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,X,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Q),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Q=0;Q<w.length;Q++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,te.__webglColorRenderbuffer[Q]);let z=n.get(w[Q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function fe(C){return Math.min(r.maxSamples,C.samples)}function Z(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function ne(C,w){let G=C.colorSpace,$=C.format,X=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ir&&G!==Bn&&(pt.getTransfer(G)===wt?($!==ln||X!==bn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",G)),w}function oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=V,this.getTextureUnits=H,this.setTextureUnits=he,this.setTexture2D=le,this.setTexture2DArray=ee,this.setTexture3D=ze,this.setTextureCube=Se,this.rebindTextures=ut,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Z,this.dispose=A}function Zv(i,e){function t(n,r=Bn){let s,o=pt.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Bt)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===ln)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===Zs||n===Ks||n===Js||n===js)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===ka||n===Va||n===Ha)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Qs||n===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===Xa)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return s.COMPRESSED_R11_EAC;if(n===Za)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return s.COMPRESSED_RG11_EAC;if(n===Ka)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===ja||n===Qa||n===$a||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ja)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===hl||n===fl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ul)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===$s||n===ml)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===dl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$s)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ms(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Kv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends ii{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,d=null,y=typeof XRWebGLBinding<"u",g=new ou,m={},v=t.getContextAttributes(),_=null,b=null,T=[],M=[],x=new Ae,S=null,D=null,P=new wn;P.viewport=new Et;let L=new wn;L.viewport=new Et;let F=[P,L],N=new Ra,E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let le=T[re];return le===void 0&&(le=new Br,T[re]=le),le.getTargetRaySpace()},this.getControllerGrip=function(re){let le=T[re];return le===void 0&&(le=new Br,T[re]=le),le.getGripSpace()},this.getHand=function(re){let le=T[re];return le===void 0&&(le=new Br,T[re]=le),le.getHandSpace()};function R(re){let le=M.indexOf(re.inputSource);if(le===-1)return;let ee=T[le];ee!==void 0&&(ee.update(re.inputSource,re.frame,c||o),ee.dispatchEvent({type:re.type,data:re.inputSource}))}function U(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let re=0;re<T.length;re++){let le=M[re];le!==null&&(M[re]=null,T[re].disconnect(le))}E=null,A=null,g.reset();for(let re in m)delete m[re];if(e.setRenderTarget(_),f=null,h=null,p=null,r=null,b=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let re=D.camera;re.fov=D.fov,re.zoom=D.zoom,re.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ze=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?ei:Mi,ze=v.stencil?wi:$n);let Ie={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Xt(h.textureWidth,h.textureHeight,{format:ln,type:bn,depthTexture:new jn(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xt(f.framebufferWidth,f.framebufferHeight,{format:ln,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(re){for(let le=0;le<re.removed.length;le++){let ee=re.removed[le],ze=M.indexOf(ee);ze>=0&&(M[ze]=null,T[ze].disconnect(ee))}for(let le=0;le<re.added.length;le++){let ee=re.added[le],ze=M.indexOf(ee);if(ze===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=M.length){M.push(ee),ze=Ie;break}else if(M[Ie]===null){M[Ie]=ee,ze=Ie;break}if(ze===-1)break}let Se=T[ze];Se&&Se.connect(ee)}}function B(re,le){le===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(le.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let le=re.near,ee=re.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),N.near=L.near=P.near=le,N.far=L.far=P.far=ee,(E!==N.near||A!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),E=N.near,A=N.far),N.layers.mask=re.layers.mask|6,P.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ze=re.parent,Se=N.cameras;B(N,ze);for(let Ie=0;Ie<Se.length;Ie++)B(Se[Ie],ze);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&re.isPerspectiveCamera&&(D={camera:re,fov:re.fov,zoom:re.zoom}),V(re,N,ze)};function V(re,le,ee){ee===null?re.matrix.copy(le.matrixWorld):(re.matrix.copy(ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(le.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=na*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(re){return m[re]};let H=null;function he(re,le){if(u=le.getViewerPose(c||o),d=le,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ze=!1;ee.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let Qe=0;Qe<ee.length;Qe++){let at=ee[Qe],ot=null;if(f!==null)ot=f.getViewport(at);else{let Ee=p.getViewSubImage(h,at);ot=Ee.viewport,Qe===0&&(e.setRenderTargetTextures(b,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(b))}let ye=F[Qe];ye===void 0&&(ye=new wn,ye.layers.enable(Qe),ye.viewport=new Et,F[Qe]=ye),ye.matrix.fromArray(at.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(at.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ot.x,ot.y,ot.width,ot.height),Qe===0&&(N.matrix.copy(ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(ye)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Qe=p.getDepthInformation(ee[0]);Qe&&Qe.isValid&&Qe.texture&&g.init(Qe,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let Qe=0;Qe<ee.length;Qe++){let at=ee[Qe].camera;if(at){let ot=m[at];ot||(ot=new Ms,m[at]=ot);let ye=p.getCameraImage(at);ot.sourceTexture=ye}}}}for(let ee=0;ee<T.length;ee++){let ze=M[ee],Se=T[ee];ze!==null&&Se!==void 0&&Se.update(ze,le,c||o)}H&&H(re,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}let _e=new Af;_e.setAnimationLoop(he),this.setAnimationLoop=function(re){H=re},this.dispose=function(){}}},jv=new ht,Ff=new lt;Ff.set(-1,0,0,0,1,0,0,0,1);function Qv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,_,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),p(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),d(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,b=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ff),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $v(i,e,t,n){let r={},s={};function o(v,_){let b=_.program;n.uniformBlockBinding(v,b,r[v.id])}function a(v,_){let b=r[v.id];b===void 0&&(d(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(v,T);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let _=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=r[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)u(S[D],M,D,T);else u(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,b,T){if(h(v,_,b,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let P=x[D],L=y(P,!0);p(P,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function p(v,_,b){typeof v=="number"||typeof v=="boolean"?_[b]=v:v.isMatrix3?(_[b]=v.elements[0],_[b+1]=v.elements[1],_[b+2]=v.elements[2],_[b+3]=0,_[b+4]=v.elements[3],_[b+5]=v.elements[4],_[b+6]=v.elements[5],_[b+7]=0,_[b+8]=v.elements[6],_[b+9]=v.elements[7],_[b+10]=v.elements[8],_[b+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-b),b):v.toArray(_,b)}function h(v,_,b,T){let M=v.value,x=_+"_"+b;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let S=T[x],D=!1;for(let P=0;P<M.length;P++)f(M[P],S,P)===!0&&(D=!0);return D}return f(M,T,x)}function f(v,_,b){if(_[b]===void 0)return typeof v=="number"||typeof v=="boolean"?_[b]=v:ArrayBuffer.isView(v)?_[b]=v.slice():_[b]=v.clone(),!0;{let T=_[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return _[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function d(v){let _=v.uniforms,b=0,T=16;for(let x=0,S=_.length;x<S;x++){let D=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,L=D.length;P<L;P++){let F=D[P],N=Array.isArray(F.value)?F.value:[F.value],E=Array.isArray(_[x])||Array.isArray(F.value),A=b;for(let U=0,k=N.length;U<k;U++){let B=N[U],V=y(B,E),H=b%T,he=H%V.boundary,_e=H+he;b+=he,_e!==0&&T-_e<V.storage&&(b+=T-_e),U===0&&(A=b),b+=V.storage}let R=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new R((b-A)/Float32Array.BYTES_PER_ELEMENT),F.__offset=A}}let M=b%T;return M>0&&(b+=T-M),v.__size=b,v.__cache={},this}function y(v,_){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let _=v.target;_.removeEventListener("dispose",g),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:m}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function ty(){return oi===null&&(oi=new Jn(ey,16,16,Xi,Bt),oi.name="DFG_LUT",oi.minFilter=Ot,oi.magFilter=Ot,oi.wrapS=Gn,oi.wrapT=Gn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var yl=class{constructor(e={}){let{canvas:t=qh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let y=f,g=new Set([za,Ba,Oa]),m=new Set([bn,$n,Zr,wi,Ua,Fa]),v=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,M=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,F=null,N=null,E=null,A=null;this._outputColorSpace=Lt;let R=0,U=0,k=null,B=-1,V=null,H=new Et,he=new Et,_e=null,re=new ke(0),le=0,ee=t.width,ze=t.height,Se=1,Ie=null,it=null,Qe=new Et(0,0,ee,ze),at=new Et(0,0,ee,ze),ot=!1,ye=new zi,Ee=new aa,be=!1,Ue=!1,Re=new ht,tt=new W,Xe=new Et,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function ge(){return k===null?Se:1}let O=n;function ue(I,Y){return t.getContext(I,Y)}let J,fe,Z,me,ne,oe,C,w,G,$,X,se,te,j,K,Q,z,ie,q,xe,ve,Me,He;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),O===null){let Y="webgl2";if(O=ue(Y,I),O===null)throw ue(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(I){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),st("WebGLRenderer: "+I.message),I}function et(){J=new fx(O),J.init(),ve=new Zv(O,J),fe=new tx(O,J,e,ve),Z=new qv(O,J),fe.reversedDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),N=O.createFramebuffer(),E=O.createFramebuffer(),A=O.createFramebuffer(),me=new mx(O),ne=new Lv,oe=new Yv(O,J,Z,ne,fe,ve,me),C=new hx(P),w=new xm(O),Me=new $g(O,w),G=new dx(O,w,me,Me),$=new xx(O,G,w,Me,me),ie=new gx(O,fe,oe),K=new nx(ne),X=new Iv(P,C,J,fe,Me,K),se=new Qv(P,ne),te=new Nv,j=new Gv(J),z=new Qg(P,C,Z,$,d,l),Q=new Xv(P,$,fe),He=new $v(O,me,fe,Z),q=new ex(O,J,me),xe=new px(O,J,me),me.programs=X.programs,P.capabilities=fe,P.extensions=J,P.properties=ne,P.renderLists=te,P.shadowMap=Q,P.state=Z,P.info=me}y!==bn&&(D=new yx(y,t.width,t.height,a,r,s));let we=new au(P,O);this.xr=we,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(I){I!==void 0&&(Se=I,this.setSize(ee,ze,!1))},this.getSize=function(I){return I.set(ee,ze)},this.setSize=function(I,Y,pe=!0){if(we.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=I,ze=Y,t.width=Math.floor(I*Se),t.height=Math.floor(Y*Se),pe===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(ee*Se,ze*Se).floor()},this.setDrawingBufferSize=function(I,Y,pe){ee=I,ze=Y,Se=pe,t.width=Math.floor(I*pe),t.height=Math.floor(Y*pe),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(y===bn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(H)},this.getViewport=function(I){return I.copy(Qe)},this.setViewport=function(I,Y,pe,ae){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,Y,pe,ae),Z.viewport(H.copy(Qe).multiplyScalar(ge()).round())},this.getScissor=function(I){return I.copy(at)},this.setScissor=function(I,Y,pe,ae){I.isVector4?at.set(I.x,I.y,I.z,I.w):at.set(I,Y,pe,ae),Z.scissor(he.copy(at).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(I){Z.setScissorTest(ot=I)},this.setOpaqueSort=function(I){Ie=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,pe=!0){let ae=0;if(I){let ce=!1;if(k!==null){let De=k.texture.format;ce=g.has(De)}if(ce){let De=k.texture.type,qe=m.has(De),Le=z.getClearColor(),Ge=z.getClearAlpha(),Ke=Le.r,ct=Le.g,gt=Le.b;qe?(v[0]=Ke,v[1]=ct,v[2]=gt,v[3]=Ge,O.clearBufferuiv(O.COLOR,0,v)):(_[0]=Ke,_[1]=ct,_[2]=gt,_[3]=Ge,O.clearBufferiv(O.COLOR,0,_))}else ae|=O.COLOR_BUFFER_BIT}Y&&(ae|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),z.dispose(),te.dispose(),j.dispose(),oe.dispose(),ne.dispose(),C.dispose(),$.dispose(),G.dispose(),Me.dispose(),He.dispose(),X.dispose(),we.dispose(),we.removeEventListener("sessionstart",Lu),we.removeEventListener("sessionend",Du),Ki.stop()};function Je(I){I.preventDefault(),Gc("WebGLRenderer: Context Lost."),L=!0}function $e(){Gc("WebGLRenderer: Context Restored."),L=!1;let I=me.autoReset,Y=Q.enabled,pe=Q.autoUpdate,ae=Q.needsUpdate,ce=Q.type;et(),me.autoReset=I,Q.enabled=Y,Q.autoUpdate=pe,Q.needsUpdate=ae,Q.type=ce}function Ne(I){st("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let Y=I.target;Y.removeEventListener("dispose",Tt),Ut(Y)}function Ut(I){Wn(I),ne.remove(I)}function Wn(I){let Y=ne.get(I).programs;Y!==void 0&&(Y.forEach(function(pe){X.releaseProgram(pe)}),I.isShaderMaterial&&X.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,pe,ae,ce,De){Y===null&&(Y=Ce);let qe=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Le=Wd(I,Y,pe,ae,ce);Z.setMaterial(ae,qe);let Ge=pe.index,Ke=1;if(ae.wireframe===!0){if(Ge=G.getWireframeAttribute(pe),Ge===void 0)return;Ke=2}let ct=pe.drawRange,gt=pe.attributes.position,Ye=ct.start*Ke,xt=(ct.start+ct.count)*Ke;De!==null&&(Ye=Math.max(Ye,De.start*Ke),xt=Math.min(xt,(De.start+De.count)*Ke)),Ge!==null?(Ye=Math.max(Ye,0),xt=Math.min(xt,Ge.count)):gt!=null&&(Ye=Math.max(Ye,0),xt=Math.min(xt,gt.count));let jt=xt-Ye;if(jt<0||jt===1/0)return;Me.setup(ce,ae,Le,pe,Ge);let It,Rt=q;if(Ge!==null&&(It=w.get(Ge),Rt=xe,Rt.setIndex(It)),ce.isMesh)ae.wireframe===!0?(Z.setLineWidth(ae.wireframeLinewidth*ge()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(ce.isLine){let pn=ae.linewidth;pn===void 0&&(pn=1),Z.setLineWidth(pn*ge()),ce.isLineSegments?Rt.setMode(O.LINES):ce.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else ce.isPoints?Rt.setMode(O.POINTS):ce.isSprite&&Rt.setMode(O.TRIANGLES);if(ce.isBatchedMesh)if(J.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let pn=ce._multiDrawStarts,Ze=ce._multiDrawCounts,Tn=ce._multiDrawCount,At=Ge?w.get(Ge).bytesPerElement:1,Ji=ne.get(ae).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)Ji.setValue(O,"_gl_DrawID",mn),Rt.render(pn[mn]/At,Ze[mn])}else if(ce.isInstancedMesh)Rt.renderInstances(Ye,jt,ce.count);else if(pe.isInstancedBufferGeometry){let pn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ze=Math.min(pe.instanceCount,pn);Rt.renderInstances(Ye,jt,Ze)}else Rt.render(Ye,jt)};function yo(I,Y,pe,ae){F!==null&&I.isNodeMaterial&&F.setObject(ae,I),be===!0&&K.setState(I,pe,!1),I.transparent===!0&&I.side===en&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,is(I,Y,ae),I.side=ri,I.needsUpdate=!0,is(I,Y,ae),I.side=en):is(I,Y,ae)}this.compile=function(I,Y,pe=null){pe===null&&(pe=I),F!==null&&F.renderStart(I,Y,pe),M=j.get(pe),M.init(Y),S.push(M),pe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),I!==pe&&I.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ue=this.localClippingEnabled,be=K.init(this.clippingPlanes,Ue),be===!0&&K.setGlobalState(this.clippingPlanes,Y),F!==null&&Q.render(M.state.shadowsArray,pe,Y);let ae=new Set;return I.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let De=ce.material;if(De)if(Array.isArray(De))for(let qe=0;qe<De.length;qe++){let Le=De[qe];yo(Le,pe,Y,ce),ae.add(Le)}else yo(De,pe,Y,ce),ae.add(De)}),M=S.pop(),F!==null&&F.renderEnd(),ae},this.compileAsync=function(I,Y,pe=null){let ae=this.compile(I,Y,pe);return new Promise(ce=>{function De(){if(ae.forEach(function(qe){let Ge=ne.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&ae.delete(qe)}),ae.size===0){ce(I);return}setTimeout(De,10)}J.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let gr=null;function Vd(I){gr&&gr(I)}function Lu(){Ki.stop()}function Du(){Ki.start()}let Ki=new Af;Ki.setAnimationLoop(Vd),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(I){gr=I,we.setAnimationLoop(I),I===null?Ki.stop():Ki.start()},we.addEventListener("sessionstart",Lu),we.addEventListener("sessionend",Du),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(I,Y);let pe=we.enabled===!0&&we.isPresenting===!0,ae=D!==null&&(k===null||pe)&&D.begin(P,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Y),Y=we.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,Y,k),M=j.get(I,S.length),M.init(Y),M.state.textureUnits=oe.getTextureUnits(),S.push(M),Re.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Ee.setFromArrayCamera(Y):ye.setFromProjectionMatrix(Re,kn,Y.reversedDepth),Ue=this.localClippingEnabled,be=K.init(this.clippingPlanes,Ue),T=te.get(I,x.length),T.init(),x.push(T),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let qe=P.xr.getDepthSensingMesh();qe!==null&&Bl(qe,Y,-1/0,P.sortObjects)}Bl(I,Y,0,P.sortObjects),T.finish(),F!==null&&F.updateLights(M.state.lightsArray),P.sortObjects===!0&&T.sort(Ie,it),ut=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ut&&z.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),be===!0&&K.beginShadows();let ce=M.state.shadowsArray;if(Q.render(ce,I,Y),be===!0&&K.endShadows(),(ae&&D.hasRenderPass())===!1){let qe=T.opaque,Le=T.transmissive;if(M.setupLights(),Y.isArrayCamera){let Ge=Y.cameras;if(Le.length>0)for(let Ke=0,ct=Ge.length;Ke<ct;Ke++){let gt=Ge[Ke];Uu(qe,Le,I,gt)}ut&&z.render(I);for(let Ke=0,ct=Ge.length;Ke<ct;Ke++){let gt=Ge[Ke];Nu(T,I,gt,gt.viewport)}}else Le.length>0&&Uu(qe,Le,I,Y),ut&&z.render(I),Nu(T,I,Y)}k!==null&&U===0&&(oe.updateMultisampleRenderTarget(k),oe.updateRenderTargetMipmap(k)),ae&&D.end(P),I.isScene===!0&&I.onAfterRender(P,I,Y),Me.resetDefaultState(),B=-1,V=null,S.pop(),S.length>0?(M=S[S.length-1],oe.setTextureUnits(M.state.textureUnits),be===!0&&K.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function Bl(I,Y,pe,ae){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)pe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let qe=Y.isArrayCamera?Ee:ye;if(!I.frustumCulled||I.intersectsFrustum(qe)){ae&&Xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Re);let Le=$.update(I),Ge=I.material;Ge.visible&&T.push(I,Le,Ge,pe,Xe.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let qe=Y.isArrayCamera?Ee:ye;if(!I.frustumCulled||I.intersectsFrustum(qe)){let Le=$.update(I),Ge=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xe.copy(I.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Xe.copy(Le.boundingSphere.center)),Xe.applyMatrix4(I.matrixWorld).applyMatrix4(Re)),Array.isArray(Ge)){let Ke=Le.groups;for(let ct=0,gt=Ke.length;ct<gt;ct++){let Ye=Ke[ct],xt=Ge[Ye.materialIndex];xt&&xt.visible&&T.push(I,Le,xt,pe,Xe.z,Ye,Y)}}else Ge.visible&&T.push(I,Le,Ge,pe,Xe.z,null,Y)}}}let De=I.children;for(let qe=0,Le=De.length;qe<Le;qe++)Bl(De[qe],Y,pe,ae)}function Nu(I,Y,pe,ae){let{opaque:ce,transmissive:De,transparent:qe}=I;M.setupLightsView(pe),be===!0&&K.setGlobalState(P.clippingPlanes,pe),ae&&Z.viewport(H.copy(ae)),ce.length>0&&bo(ce,Y,pe),De.length>0&&bo(De,Y,pe),qe.length>0&&bo(qe,Y,pe),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Uu(I,Y,pe,ae){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let Ye=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new Xt(1,1,{generateMipmaps:!0,type:Ye?Bt:bn,minFilter:Qn,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let De=M.state.transmissionRenderTarget[ae.id],qe=ae.viewport||H;De.setSize(qe.z*P.transmissionResolutionScale,qe.w*P.transmissionResolutionScale);let Le=P.getRenderTarget(),Ge=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();P.setRenderTarget(De),P.getClearColor(re),le=P.getClearAlpha(),le<1&&P.setClearColor(16777215,.5),P.clear(),ut&&z.render(pe);let ct=P.toneMapping;P.toneMapping=si;let gt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),be===!0&&K.setGlobalState(P.clippingPlanes,ae),bo(I,pe,ae),oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let xt=0,jt=Y.length;xt<jt;xt++){let It=Y[xt],{object:Rt,geometry:pn,material:Ze,group:Tn}=It;if(Ze.side===en&&Rt.layers.test(ae.layers)){let At=Ze.side;Ze.side=dn,Ze.needsUpdate=!0,Fu(Rt,pe,ae,pn,Ze,Tn),Ze.side=At,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De))}P.setRenderTarget(Le,Ge,Ke),P.setClearColor(re,le),gt!==void 0&&(ae.viewport=gt),P.toneMapping=ct}function bo(I,Y,pe){let ae=Y.isScene===!0?Y.overrideMaterial:null;for(let ce=0,De=I.length;ce<De;ce++){let qe=I[ce],{object:Le,geometry:Ge,group:Ke}=qe,ct=qe.material;ct.allowOverride===!0&&ae!==null&&(ct=ae),Le.layers.test(pe.layers)&&Fu(Le,Y,pe,Ge,ct,Ke)}}function Fu(I,Y,pe,ae,ce,De){F!==null&&ce.isNodeMaterial&&F.setObject(I,ce),I.onBeforeRender(P,Y,pe,ae,ce,De),I.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ce.onBeforeRender(P,Y,pe,ae,I,De),ce.transparent===!0&&ce.side===en&&ce.forceSinglePass===!1?(ce.side=dn,ce.needsUpdate=!0,P.renderBufferDirect(pe,Y,ae,ce,I,De),ce.side=ri,ce.needsUpdate=!0,P.renderBufferDirect(pe,Y,ae,ce,I,De),ce.side=en):P.renderBufferDirect(pe,Y,ae,ce,I,De),I.onAfterRender(P,Y,pe,ae,ce,De)}function Ou(I){let Y=0;for(let pe of I)pe.texture!==null&&Y++;return Y}function is(I,Y,pe){Y.isScene!==!0&&(Y=Ce);let ae=ne.get(I),ce=M.state.lights,De=M.state.shadowsArray,qe=ce.state.version,Le=X.getParameters(I,ce.state,De,Y,pe,M.state.lightProbeGridArray),Ge=X.getProgramCacheKey(Le),Ke=ae.programs;ae.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,ae.fog=Y.fog;let ct=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ae.envMap=C.get(I.envMap||ae.environment,ct),ae.envMapRotation=ae.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",Tt),Ke=new Map,ae.programs=Ke,ae.programVariants=new Map);let gt=Ke.get(Ge);if(gt!==void 0){if(ae.currentProgram===gt&&ae.lightsStateVersion===qe)return zu(I,Le),gt}else Le.uniforms=X.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,pe,Le),I.onBeforeCompile(Le,P),gt=X.acquireProgram(Le,Ge),Ke.set(Ge,gt),ae.uniforms=Le.uniforms;let Ye=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=K.uniform),zu(I,Le),ae.needsLights=qd(I),ae.lightsStateVersion=qe,ae.needsLights&&(Ye.ambientLightColor.value=ce.state.ambient,Ye.lightProbe.value=ce.state.probe,Ye.sunLights.value=ce.state.sun,Ye.sunLightShadows.value=ce.state.sunShadow,Ye.directionalLights.value=ce.state.directional,Ye.directionalLightShadows.value=ce.state.directionalShadow,Ye.spotLights.value=ce.state.spot,Ye.spotLightShadows.value=ce.state.spotShadow,Ye.rectAreaLights.value=ce.state.rectArea,Ye.ltc_1.value=ce.state.rectAreaLTC1,Ye.ltc_2.value=ce.state.rectAreaLTC2,Ye.pointLights.value=ce.state.point,Ye.pointLightShadows.value=ce.state.pointShadow,Ye.hemisphereLights.value=ce.state.hemi,Ye.sunShadowMatrix.value=ce.state.sunShadowMatrix,Ye.sunShadowCascade.value=ce.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ce.state.spotLightMatrix,Ye.spotLightMap.value=ce.state.spotLightMap,Ye.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=Ou(M.state.lightProbeGridArray),ae.currentProgram=gt,ae.uniformsList=null,gt}function Hd(I,Y,pe,ae,ce){let De=ne.get(I),qe=De.currentProgram.id+","+ae+","+ce,Le=De.programVariants.get(qe);return Le===void 0?(Le=is(I,Y,pe),De.programVariants.set(qe,Le)):(De.currentProgram=Le,De.uniformsList=null,De.outputColorSpace=ae,De.toneMapping=ce),Le}function Bu(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=Jr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function zu(I,Y){let pe=ne.get(I);pe.outputColorSpace=Y.outputColorSpace,pe.batching=Y.batching,pe.batchingColor=Y.batchingColor,pe.instancing=Y.instancing,pe.instancingColor=Y.instancingColor,pe.instancingMorph=Y.instancingMorph,pe.skinning=Y.skinning,pe.morphTargets=Y.morphTargets,pe.morphNormals=Y.morphNormals,pe.morphColors=Y.morphColors,pe.morphTargetsCount=Y.morphTargetsCount,pe.numClippingPlanes=Y.numClippingPlanes,pe.numIntersection=Y.numClipIntersection,pe.vertexAlphas=Y.vertexAlphas,pe.vertexTangents=Y.vertexTangents,pe.toneMapping=Y.toneMapping}function Wd(I,Y,pe,ae,ce){Y.isScene!==!0&&(Y=Ce),oe.resetTextureUnits();let De=Y.fog,qe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Y.environment:null,Le=k===null?P.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:pt.workingColorSpace,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ke=C.get(ae.envMap||qe,Ge),ct=ae.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,gt=!!pe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!pe.morphAttributes.position,xt=!!pe.morphAttributes.normal,jt=!!pe.morphAttributes.color,It=si;ae.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=P.toneMapping);let Rt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,pn=Rt!==void 0?Rt.length:0,Ze=ne.get(ae),Tn=M.state.lights;if(be===!0&&(Ue===!0||I!==V)){let Vt=I===V&&ae.id===B;K.setState(ae,I,Vt)}let At=!1,Ji=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Tn.state.version||ce.isBatchedMesh&&Ze.batching===!1||!ce.isBatchedMesh&&Ze.batching===!0||ce.isBatchedMesh&&Ze.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ze.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ze.instancing===!1||!ce.isInstancedMesh&&Ze.instancing===!0||ce.isSkinnedMesh&&Ze.skinning===!1||!ce.isSkinnedMesh&&Ze.skinning===!0||ce.isInstancedMesh&&Ze.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ze.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ze.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ze.instancingMorph===!1&&ce.morphTexture!==null||Ze.envMap!==Ke||ae.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==K.numPlanes||Ze.numIntersection!==K.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==gt||Ze.morphTargets!==Ye||Ze.morphNormals!==xt||Ze.morphColors!==jt||Ze.morphTargetsCount!==pn||Ze.numLightProbeGrids!==Ou(M.state.lightProbeGridArray)?At=!0:(Ze.outputColorSpace!==Le||Ze.toneMapping!==It)&&(Ji=!0):(At=!0,Ze.__version=ae.version);let mn=Ze.currentProgram;(At===!0||Ji===!0)&&(mn=Ji===!0?Hd(ae,Y,ce,Le,It):is(ae,Y,ce),F&&ae.isNodeMaterial&&F.onUpdateProgram(ae,mn,Ze));let _o=!1,Pi=!1,ji=!1,St=mn.getUniforms(),fn=Ze.uniforms;if(Z.useProgram(mn.program)&&(_o=!0,Pi=!0,ji=!0),ae.id!==B&&(B=ae.id,Pi=!0),_o||V!==I){Z.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),St.setValue(O,"projectionMatrix",I.projectionMatrix),St.setValue(O,"viewMatrix",I.matrixWorldInverse);let sn=St.map.cameraPosition;sn!==void 0&&sn.setValue(O,tt.setFromMatrixPosition(I.matrixWorld)),fe.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&St.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),V!==I&&(V=I,Pi=!0,ji=!0)}if(Ze.needsLights&&(Tn.state.sunShadowMap.length>0&&St.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,oe),Tn.state.directionalShadowMap.length>0&&St.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,oe),Tn.state.spotShadowMap.length>0&&St.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,oe),Tn.state.pointShadowMap.length>0&&St.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,oe)),ce.isSkinnedMesh){St.setOptional(O,ce,"bindMatrix"),St.setOptional(O,ce,"bindMatrixInverse");let Vt=ce.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(O,"boneTexture",Vt.boneTexture,oe))}ce.isBatchedMesh&&(St.setOptional(O,ce,"batchingTexture"),St.setValue(O,"batchingTexture",ce._matricesTexture,oe),St.setOptional(O,ce,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",ce._indirectTexture,oe),St.setOptional(O,ce,"batchingColorTexture"),ce._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",ce._colorsTexture,oe));let Xn=pe.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&ie.update(ce,pe,mn),(Pi||Ze.receiveShadow!==ce.receiveShadow)&&(Ze.receiveShadow=ce.receiveShadow,St.setValue(O,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=ty()),Pi){if(St.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ze.needsLights&&Xd(fn,ji),De&&ae.fog===!0&&se.refreshFogUniforms(fn,De),se.refreshMaterialUniforms(fn,ae,Se,ze,M.state.transmissionRenderTarget[I.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Vt=b,sn=0;for(let pi of M.state.lightProbeGridArray)pi.texture!==null&&(Vt.textures[sn]=pi.texture,Vt.min[sn]=pi.boundingBox.min,Vt.max[sn]=pi.boundingBox.max,Vt.resolution[sn]=pi.resolution,sn++);for(let pi in Vt)Vt[pi].length=sn;fn.probesSH.value=Vt.textures,fn.probesMin.value=Vt.min,fn.probesMax.value=Vt.max,fn.probesResolution.value=Vt.resolution}Jr.upload(O,Bu(Ze),fn,oe)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Jr.upload(O,Bu(Ze),fn,oe),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&St.setValue(O,"center",ce.center),St.setValue(O,"modelViewMatrix",ce.modelViewMatrix),St.setValue(O,"normalMatrix",ce.normalMatrix),St.setValue(O,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let Vt=ae.uniformsGroups;for(let sn=0,pi=Vt.length;sn<pi;sn++){let ku=Vt[sn];He.update(ku,mn),He.bind(ku,mn)}}return mn}function Xd(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function qd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,Y,pe){let ae=ne.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ne.get(I.texture).__webglTexture=Y,ne.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:pe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let pe=ne.get(I);pe.__webglFramebuffer=Y,pe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,pe=0){k=I,R=Y,U=pe;let ae=null,ce=!1,De=!1;if(I){let Le=ne.get(I);if(Le.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(O.FRAMEBUFFER,Le.__webglFramebuffer),H.copy(I.viewport),he.copy(I.scissor),_e=I.scissorTest,Z.viewport(H),Z.scissor(he),Z.setScissorTest(_e),B=-1;return}else if(Le.__webglFramebuffer===void 0)oe.setupRenderTarget(I);else if(Le.__hasExternalTextures)oe.rebindTextures(I,ne.get(I.texture).__webglTexture,ne.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ct=I.depthTexture;if(Le.__boundDepthTexture!==ct){if(ct!==null&&ne.has(ct)&&(I.width!==ct.image.width||I.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(I)}}let Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(De=!0);let Ke=ne.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?ae=Ke[Y][pe]:ae=Ke[Y],ce=!0):I.samples>0&&oe.useMultisampledRTT(I)===!1?ae=ne.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?ae=Ke[pe]:ae=Ke,H.copy(I.viewport),he.copy(I.scissor),_e=I.scissorTest}else H.copy(Qe).multiplyScalar(Se).floor(),he.copy(at).multiplyScalar(Se).floor(),_e=ot;if(pe!==0&&(ae=N),Z.bindFramebuffer(O.FRAMEBUFFER,ae)&&Z.drawBuffers(I,ae),Z.viewport(H),Z.scissor(he),Z.setScissorTest(_e),ce){let Le=ne.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Le.__webglTexture,pe)}else if(De){let Le=Y;for(let Ge=0;Ge<I.textures.length;Ge++){let Ke=ne.get(I.textures[Ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,pe,Le)}}else if(I!==null&&pe!==0){let Le=ne.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,pe)}B=-1};function Gu(I){let Y=ne.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=fe.textureFormatReadable(I.format),Y.__typeReadable=fe.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,pe,ae,ce,De,qe,Le=0){if(!(I&&I.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ne.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Z.bindFramebuffer(O.FRAMEBUFFER,Ge);try{let Ke=I.textures[Le],ct=Ke.format,gt=Ke.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Ye=Gu(Ke);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ae&&pe>=0&&pe<=I.height-ce&&O.readPixels(Y,pe,ae,ce,ve.convert(ct),ve.convert(gt),De)}finally{let Ke=k!==null?ne.get(k).__webglFramebuffer:null;Z.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,Y,pe,ae,ce,De,qe,Le=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ne.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(Y>=0&&Y<=I.width-ae&&pe>=0&&pe<=I.height-ce){Z.bindFramebuffer(O.FRAMEBUFFER,Ge);let Ke=I.textures[Le],ct=Ke.format,gt=Ke.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Ye=Gu(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,De.byteLength,O.STREAM_READ),O.readPixels(Y,pe,ae,ce,ve.convert(ct),ve.convert(gt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let jt=k!==null?ne.get(k).__webglFramebuffer:null;Z.bindFramebuffer(O.FRAMEBUFFER,jt);let It=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zh(O,It,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,De),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(xt),O.deleteSync(It),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,pe=0){let ae=Math.pow(2,-pe),ce=Math.floor(I.image.width*ae),De=Math.floor(I.image.height*ae),qe=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;oe.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,pe,0,0,qe,Le,ce,De),Z.unbindTexture()},this.copyTextureToTexture=function(I,Y,pe=null,ae=null,ce=0,De=0){let qe,Le,Ge,Ke,ct,gt,Ye,xt,jt,It=I.isCompressedTexture?I.mipmaps[De]:I.image;if(pe!==null)qe=pe.max.x-pe.min.x,Le=pe.max.y-pe.min.y,Ge=pe.isBox3?pe.max.z-pe.min.z:1,Ke=pe.min.x,ct=pe.min.y,gt=pe.isBox3?pe.min.z:0;else{let St=Math.pow(2,-ce);qe=Math.floor(It.width*St),Le=Math.floor(It.height*St),I.isDataArrayTexture?Ge=It.depth:I.isData3DTexture?Ge=Math.floor(It.depth*St):Ge=1,Ke=0,ct=0,gt=0}ae!==null?(Ye=ae.x,xt=ae.y,jt=ae.z):(Ye=0,xt=0,jt=0);let Rt=ve.convert(Y.format),pn=ve.convert(Y.type),Ze;Y.isData3DTexture?(oe.setTexture3D(Y,0),Ze=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(oe.setTexture2DArray(Y,0),Ze=O.TEXTURE_2D_ARRAY):(oe.setTexture2D(Y,0),Ze=O.TEXTURE_2D),Z.activeTexture(O.TEXTURE0),Z.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),Z.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Z.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Tn=Z.getParameter(O.UNPACK_ROW_LENGTH),At=Z.getParameter(O.UNPACK_IMAGE_HEIGHT),Ji=Z.getParameter(O.UNPACK_SKIP_PIXELS),mn=Z.getParameter(O.UNPACK_SKIP_ROWS),_o=Z.getParameter(O.UNPACK_SKIP_IMAGES);Z.pixelStorei(O.UNPACK_ROW_LENGTH,It.width),Z.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It.height),Z.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),Z.pixelStorei(O.UNPACK_SKIP_ROWS,ct),Z.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let Pi=I.isDataArrayTexture||I.isData3DTexture,ji=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let St=ne.get(I),fn=ne.get(Y),Xn=ne.get(St.__renderTarget),Vt=ne.get(fn.__renderTarget);Z.bindFramebuffer(O.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let sn=0;sn<Ge;sn++)Pi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(I).__webglTexture,ce,gt+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(Y).__webglTexture,De,jt+sn)),O.blitFramebuffer(Ke,ct,Ke+qe,ct+Le,Ye,xt,Ye+qe,xt+Le,O.DEPTH_BUFFER_BIT,O.NEAREST);Z.bindFramebuffer(O.READ_FRAMEBUFFER,null),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ce!==0||I.isRenderTargetTexture||ne.has(I)){let St=ne.get(I),fn=ne.get(Y);Z.bindFramebuffer(O.READ_FRAMEBUFFER,E),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,A);for(let Xn=0;Xn<Ge;Xn++)Pi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,ce,gt+Xn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,ce),ji?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,De,jt+Xn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,De),ce!==0?O.blitFramebuffer(Ke,ct,Ke+qe,ct+Le,Ye,xt,Ye+qe,xt+Le,O.COLOR_BUFFER_BIT,O.NEAREST):ji?O.copyTexSubImage3D(Ze,De,Ye,xt,jt+Xn,Ke,ct,qe,Le):O.copyTexSubImage2D(Ze,De,Ye,xt,Ke,ct,qe,Le);Z.bindFramebuffer(O.READ_FRAMEBUFFER,null),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ji?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ze,De,Ye,xt,jt,qe,Le,Ge,Rt,pn,It.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Ze,De,Ye,xt,jt,qe,Le,Ge,Rt,It.data):O.texSubImage3D(Ze,De,Ye,xt,jt,qe,Le,Ge,Rt,pn,It):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,De,Ye,xt,qe,Le,Rt,pn,It.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,De,Ye,xt,It.width,It.height,Rt,It.data):O.texSubImage2D(O.TEXTURE_2D,De,Ye,xt,qe,Le,Rt,pn,It);Z.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),Z.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At),Z.pixelStorei(O.UNPACK_SKIP_PIXELS,Ji),Z.pixelStorei(O.UNPACK_SKIP_ROWS,mn),Z.pixelStorei(O.UNPACK_SKIP_IMAGES,_o),De===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&O.generateMipmap(Ze),Z.unbindTexture()},this.initRenderTarget=function(I){ne.get(I).__webglFramebuffer===void 0&&oe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?oe.setTextureCube(I,0):I.isData3DTexture?oe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?oe.setTexture2DArray(I,0):oe.setTexture2D(I,0),Z.unbindTexture()},this.resetState=function(){R=0,U=0,k=null,Z.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ny=new or(-1,1,1,-1,0,1),lu=class extends bt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},iy=new lu,li=class{constructor(e){this._mesh=new ft(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ny)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $r=class extends En{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cn.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new li(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ro=class extends En{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Ml=class extends En{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(Qr),this.copyPass.material.blending=an,this.timer=new Os}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(o instanceof ro?n=!0:o instanceof Ml&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tl=class extends En{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var so={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ht},cameraProjectionMatrixInverse:{value:new ht},cameraWorldMatrix:{value:new ht},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new W(-1,-1,-1)},sceneBoxMax:{value:new W(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},oo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},wl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Of(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ry(e),n=t.length,r=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new W(Math.cos(l),Math.sin(l),0).normalize();r[o*4]=(c.x*.5+.5)*255,r[o*4+1]=(c.y*.5+.5)*255,r[o*4+2]=127,r[o*4+3]=255}let s=new Jn(r,e,e);return s.wrapS=Wt,s.wrapT=Wt,s.needsUpdate=!0,s}function ry(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=o++;s++,r--}return n}var ao={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:cu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraProjectionMatrixInverse:{value:new ht},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function cu(i,e,t){let n=sy(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let o=n[s];r+=`vec3(${o.x}, ${o.y}, ${o.z})${s<i-1?",":")"}`}return r}function sy(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,o=Math.pow(r/(i-1),t);n.push(new W(Math.cos(s),Math.sin(s),o))}return n}var Al=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,p=(l+c)*u,h=l-p,f=c-p,d=e-h,y=t-f,g,m;d>y?(g=1,m=0):(g=0,m=1);let v=d-g+u,_=y-m+u,b=d-1+2*u,T=y-1+2*u,M=l&255,x=c&255,S=this.perm[M+this.perm[x]]%12,D=this.perm[M+g+this.perm[x+m]]%12,P=this.perm[M+1+this.perm[x+1]]%12,L=.5-d*d-y*y;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[S],d,y));let F=.5-v*v-_*_;F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[D],v,_));let N=.5-b*b-T*T;return N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[P],b,T)),70*(n+r+s)}noise3d(e,t,n){let r,s,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),p=Math.floor(t+c),h=Math.floor(n+c),f=1/6,d=(u+p+h)*f,y=u-d,g=p-d,m=h-d,v=e-y,_=t-g,b=n-m,T,M,x,S,D,P;v>=_?_>=b?(T=1,M=0,x=0,S=1,D=1,P=0):v>=b?(T=1,M=0,x=0,S=1,D=0,P=1):(T=0,M=0,x=1,S=1,D=0,P=1):_<b?(T=0,M=0,x=1,S=0,D=1,P=1):v<b?(T=0,M=1,x=0,S=0,D=1,P=1):(T=0,M=1,x=0,S=1,D=1,P=0);let L=v-T+f,F=_-M+f,N=b-x+f,E=v-S+2*f,A=_-D+2*f,R=b-P+2*f,U=v-1+3*f,k=_-1+3*f,B=b-1+3*f,V=u&255,H=p&255,he=h&255,_e=this.perm[V+this.perm[H+this.perm[he]]]%12,re=this.perm[V+T+this.perm[H+M+this.perm[he+x]]]%12,le=this.perm[V+S+this.perm[H+D+this.perm[he+P]]]%12,ee=this.perm[V+1+this.perm[H+1+this.perm[he+1]]]%12,ze=.6-v*v-_*_-b*b;ze<0?r=0:(ze*=ze,r=ze*ze*this._dot3(this.grad3[_e],v,_,b));let Se=.6-L*L-F*F-N*N;Se<0?s=0:(Se*=Se,s=Se*Se*this._dot3(this.grad3[re],L,F,N));let Ie=.6-E*E-A*A-R*R;Ie<0?o=0:(Ie*=Ie,o=Ie*Ie*this._dot3(this.grad3[le],E,A,R));let it=.6-U*U-k*k-B*B;return it<0?a=0:(it*=it,a=it*it*this._dot3(this.grad3[ee],U,k,B)),32*(r+s+o+a)}noise4d(e,t,n,r){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,p,h,f,d,y=(e+t+n+r)*l,g=Math.floor(e+y),m=Math.floor(t+y),v=Math.floor(n+y),_=Math.floor(r+y),b=(g+m+v+_)*c,T=g-b,M=m-b,x=v-b,S=_-b,D=e-T,P=t-M,L=n-x,F=r-S,N=D>P?32:0,E=D>L?16:0,A=P>L?8:0,R=D>F?4:0,U=P>F?2:0,k=L>F?1:0,B=N+E+A+R+U+k,V=o[B][0]>=3?1:0,H=o[B][1]>=3?1:0,he=o[B][2]>=3?1:0,_e=o[B][3]>=3?1:0,re=o[B][0]>=2?1:0,le=o[B][1]>=2?1:0,ee=o[B][2]>=2?1:0,ze=o[B][3]>=2?1:0,Se=o[B][0]>=1?1:0,Ie=o[B][1]>=1?1:0,it=o[B][2]>=1?1:0,Qe=o[B][3]>=1?1:0,at=D-V+c,ot=P-H+c,ye=L-he+c,Ee=F-_e+c,be=D-re+2*c,Ue=P-le+2*c,Re=L-ee+2*c,tt=F-ze+2*c,Xe=D-Se+3*c,Ce=P-Ie+3*c,ut=L-it+3*c,ge=F-Qe+3*c,O=D-1+4*c,ue=P-1+4*c,J=L-1+4*c,fe=F-1+4*c,Z=g&255,me=m&255,ne=v&255,oe=_&255,C=a[Z+a[me+a[ne+a[oe]]]]%32,w=a[Z+V+a[me+H+a[ne+he+a[oe+_e]]]]%32,G=a[Z+re+a[me+le+a[ne+ee+a[oe+ze]]]]%32,$=a[Z+Se+a[me+Ie+a[ne+it+a[oe+Qe]]]]%32,X=a[Z+1+a[me+1+a[ne+1+a[oe+1]]]]%32,se=.6-D*D-P*P-L*L-F*F;se<0?u=0:(se*=se,u=se*se*this._dot4(s[C],D,P,L,F));let te=.6-at*at-ot*ot-ye*ye-Ee*Ee;te<0?p=0:(te*=te,p=te*te*this._dot4(s[w],at,ot,ye,Ee));let j=.6-be*be-Ue*Ue-Re*Re-tt*tt;j<0?h=0:(j*=j,h=j*j*this._dot4(s[G],be,Ue,Re,tt));let K=.6-Xe*Xe-Ce*Ce-ut*ut-ge*ge;K<0?f=0:(K*=K,f=K*K*this._dot4(s[$],Xe,Ce,ut,ge));let Q=.6-O*O-ue*ue-J*J-fe*fe;return Q<0?d=0:(Q*=Q,d=Q*Q*this._dot4(s[X],O,ue,J,fe)),27*(u+p+h+f+d)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var lo=class i extends En{constructor(e,t,n=512,r=512,s,o,a){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Of(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xt(this.width,this.height,{type:Bt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ct({defines:Object.assign({},so.defines),uniforms:cn.clone(so.uniforms),vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,blending:an,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ls,this.normalMaterial.blending=an,this.pdMaterial=new Ct({defines:Object.assign({},ao.defines),uniforms:cn.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ct({defines:Object.assign({},oo.defines),uniforms:cn.clone(oo.uniforms),vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,blending:an}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ct({uniforms:cn.clone(Qr.uniforms),vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Gs,blendDst:ar,blendEquation:Vn,blendSrcAlpha:zs,blendDstAlpha:ar,blendEquationAlpha:Vn}),this.blendMaterial=new Ct({uniforms:cn.clone(wl.uniforms),vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ia,blendSrc:Gs,blendDst:ar,blendEquation:Vn,blendSrcAlpha:zs,blendDstAlpha:ar,blendEquationAlpha:Vn}),this._fsQuad=new li(null),this._originalClearColor=new ke,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let r=new jn;r.format=ei,r.type=wi,this.normalRenderTarget=new Xt(this.width,this.height,{minFilter:Gt,magFilter:Gt,type:Bt,depthTexture:r})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=cu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Al,n=e*e*4,r=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;r[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,r[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,r[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,r[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new Jn(r,e,e,ln,bn);return s.wrapS=Wt,s.wrapT=Wt,s.needsUpdate=!0,s}};lo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var co={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var El=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=cn.clone(co.uniforms),this.material=new Vr({name:co.name,uniforms:this.uniforms,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader}),this._fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ks?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},ho={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Rl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Cl=class extends En{constructor(){super(),this._edgesRT=new Xt(1,1,{depthBuffer:!1,type:Bt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Xt(1,1,{depthBuffer:!1,type:Bt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Kt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Ot,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Kt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Gt,this._searchTexture.minFilter=Gt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=cn.clone(uo.uniforms),this._materialEdges=new Ct({defines:Object.assign({},uo.defines),uniforms:this._uniformsEdges,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader}),this._uniformsWeights=cn.clone(ho.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Ct({defines:Object.assign({},ho.defines),uniforms:this._uniformsWeights,vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader}),this._uniformsBlend=cn.clone(Rl.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Ct({uniforms:this._uniformsBlend,vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader}),this._fsQuad=new li(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var fo=class i extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,r=t.color!==void 0?new ke(t.color):new ke(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Un,p=new W,h=new W,f=new W,d=new ht,y=new W(0,0,-1),g=new Et,m=new W,v=new W,_=new Et,b=new ht,T=new Xt(s,o,{samples:c,type:Bt}),M=new Ct({name:l.name!==void 0?l.name:"unspecified",uniforms:cn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=r,M.uniforms.textureMatrix.value=b,this.material=M,this.onBeforeRender=function(x,S,D){let P=this.getReflectionCamera(D);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),d.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(d),m.subVectors(h,f),m.dot(p)>0===!0&&this.forceUpdate===!1)return;m.reflect(p).negate(),m.add(h),d.extractRotation(D.matrixWorld),y.set(0,0,-1),y.applyMatrix4(d),y.add(f),v.subVectors(h,y),v.reflect(p).negate(),v.add(h),P.position.copy(m),P.up.set(0,1,0),P.up.applyMatrix4(d),P.up.reflect(p),P.lookAt(v),P.far=D.far,P.updateMatrixWorld(),P.projectionMatrix.copy(D.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(P.projectionMatrix),b.multiply(P.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(p,h),u.applyMatrix4(P.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=P.projectionMatrix;P.isOrthographicCamera?(_.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],_.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],_.z=-D.far,_.w=1):(_.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],_.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],_.z=-1,_.w=(1+F.elements[10])/F.elements[14]),g.multiplyScalar(2/g.dot(_)),F.elements[2]=g.x,F.elements[6]=g.y,P.isOrthographicCamera?(F.elements[10]=g.z-a,F.elements[14]=g.w-1):(F.elements[10]=g.z+1-a,F.elements[14]=g.w),n.visible=!1;let N=x.getRenderTarget(),E=x.xr.enabled,A=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,P),x.xr.enabled=E,x.shadowMap.autoUpdate=A,x.setRenderTarget(N);let R=D.viewport;R!==void 0&&x.state.viewport(R),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};fo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ci(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let p=i[u],h=0,f=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(p.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(p.morphAttributes[d]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,p=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+u);u+=i[h].attributes.position.count}l.setIndex(p)}for(let u in s){let p=Bf(s[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in o){let p=o[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<p;++h){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][h]);let d=Bf(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Bf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new vn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let p=l/t;for(let h=0,f=u.count;h<f;h++)for(let d=0;d<t;d++){let y=u.getComponent(h,d);a.setComponent(h+p,d,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var oy="summer";function Hf(i){oy=i}var qi=new Map,ay=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],ly=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Wf(i,e=!1){for(let t of ay)qi.has(t)||qi.set(t,await i(t));if(e)for(let t of ly)qi.has(t)||qi.set(t,await i(t))}function cy(i){let e=qi.get(i);if(!e)throw Error("surface not loaded: "+i);return e}var zf=new Map;function Oe(i,e={}){let t=JSON.stringify([new ke(i).getHex(),e]),n=zf.get(t);return n||(n=new $t({color:i,roughness:e.rough??.8,metalness:e.metal??0,map:e.map?cy(e.map):null,side:e.side??ri}),e.map&&qi.has(e.map+"_nor")&&(n.normalMap=qi.get(e.map+"_nor")),e.emissive!==void 0&&(n.emissive=new ke(e.emissive),n.emissiveIntensity=e.glow??1),e.opacity!==void 0&&e.opacity<1&&(n.transparent=!0,n.opacity=e.opacity,n.depthWrite=!1),e.lamp&&(n.userData.lamp=!0),e.indoor&&(n.userData.indoor=!0),e.organic&&(n.userData.organic=!0),e.finish&&(n.userData.finish=e.finish),zf.set(t,n)),n}var vt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function zt(i,e,t,n={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Rn(r);s.colorSpace=Lt,n.repeat&&(s.wrapS=s.wrapT=Wt);let o=new $t({map:s,roughness:n.rough??.7});return n.glow&&(o.emissive=new ke(16777215),o.emissiveMap=s,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function qt(i,e,t,n){let r=Yt(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let o=r()*e,a=r()*t,l=6+r()*e*.18,c=4+r()*t*.12,u=i.createRadialGradient(o,a,0,o,a,Math.max(l,c)),p=.04+r()*.08;u.addColorStop(0,`rgba(40,34,28,${p})`),u.addColorStop(1,"rgba(40,34,28,0)"),i.fillStyle=u,i.beginPath(),i.ellipse(o,a,l,c,r()*3,0,7),i.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let o=r()*e,a=t*(.2+r()*.8),l=1+r()*3,c=i.createLinearGradient(0,0,0,a);c.addColorStop(0,`rgba(30,28,24,${.1+r()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),i.fillStyle=c,i.fillRect(o,0,l,a)}i.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let o=r()*e,a=r()*t,l=r()*6.28;i.strokeStyle=`rgba(25,22,20,${.25+r()*.25})`,i.lineWidth=.6+r()*.8,i.beginPath(),i.moveTo(o,a);for(let c=0;c<6+r()*14;c++)l+=(r()-.5)*1.2,o+=Math.cos(l)*(3+r()*6),a+=Math.sin(l)*(3+r()*6),i.lineTo(o,a);i.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let o=r()*e,a=r()*t,l=1+r()*2.2;i.fillStyle=r()<.7?`rgba(40,38,36,${.35+r()*.3})`:`rgba(210,205,195,${.3+r()*.3})`,i.beginPath(),i.ellipse(o,a,l,l*(.7+r()*.3),r()*3,0,7),i.fill()}for(let s=0;s<(n.rust??0)*24;s++){let o=r()*e,a=r()*t,l=1+r()*4;if(i.fillStyle=`rgba(${120+r()*40|0},${60+r()*20|0},${30+r()*15|0},${.25+r()*.35})`,i.beginPath(),i.ellipse(o,a,l,l*.7,r()*3,0,7),i.fill(),r()<.5){let c=i.createLinearGradient(0,a,0,a+12+r()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),i.fillStyle=c,i.fillRect(o-1,a,2,40)}}if(n.moss){let s=i.createLinearGradient(0,t*.7,0,t);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),i.fillStyle=s,i.fillRect(0,t*.7,e,t*.3);for(let o=0;o<40*n.moss;o++)i.fillStyle=`rgba(${50+r()*30|0},${80+r()*30|0},${35+r()*15|0},${.2+r()*.3})`,i.beginPath(),i.ellipse(r()*e,t*(.8+r()*.2),2+r()*6,1+r()*3,0,0,7),i.fill()}}function Xf(i="#77736d"){return uu("wa"+i,()=>zt(512,512,(e,t,n)=>{let r=qi.get("asphalt_02")?.image;r?e.drawImage(r,0,0,t,n):(e.fillStyle="#555",e.fillRect(0,0,t,n)),e.globalCompositeOperation="multiply",e.fillStyle=i,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over";let s=Yt(5);for(let o=0;o<5;o++)e.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,e.fillRect(s()*t*.8,s()*n*.8,30+s()*140,20+s()*90);qt(e,t,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=s()*t,l=s()*n,c=20+s()*60,u=e.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),e.fillStyle=u,e.fillRect(a-c,l-c,2*c,2*c)}{let o=e.createLinearGradient(t*.3,0,t*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),e.fillStyle=o,e.fillRect(0,0,t,n)}},{repeat:!0,rough:.85}),!0)}function qf(i="#6d7678"){return uu("ps"+i,()=>zt(128,128,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),Yf(e,t,n,600,.06,13),qt(e,t,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Gf=new Map;function uu(i,e,t=!1){let n=Gf.get(i);return n||(n=e(),t&&(n.userData.cleared=!0),Gf.set(i,n)),n}function Yf(i,e,t,n,r,s){let o=Yt(s);for(let a=0;a<n;a++)i.fillStyle=o()<.5?`rgba(0,0,0,${r*o()})`:`rgba(255,255,255,${r*o()})`,i.fillRect(o()*e,o()*t,1+o()*2,1+o()*2)}function hu(i,e=8,t={}){return uu("sd"+i+e+t.roof,()=>zt(128,128,(n,r,s)=>{n.fillStyle=i,n.fillRect(0,0,r,s);let o=r/e;for(let l=0;l<r;l+=o){let c=t.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,t.roof?n.fillRect(0,l,r,o):n.fillRect(l,0,o,s)}let a=Yt(i.length*7+e);for(let l=0;l<10;l++)n.fillStyle=`rgba(${t.roof?110:90},${t.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*r,a()*s,2+a()*6,10+a()*40);Yf(n,r,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,r,s);{let l=Math.floor(a()*4)*r/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*s*.5,r/4,s*.5)}qt(n,r,s,{rust:1.2,streaks:.6,stains:.7,seed:i.length*5+e})},{repeat:!0,rough:.74,metal:.2}))}var kf=new Map;function ui(i="#bdbab3",e=!0){let t=i+e,n=kf.get(t);if(!n){let r=Yt(7);n=zt(256,256,(s,o,a)=>{s.fillStyle=i,s.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let c=r();s.fillStyle=c<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,255,${.03+r()*.05})`,s.fillRect(r()*o,r()*a,1+r()*2,1+r()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+r()*.04})`,s.beginPath(),s.ellipse(r()*o,r()*a,20+r()*50,10+r()*30,r()*3,0,7),s.fill();e&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,o,2),s.fillRect(0,0,2,a)),qt(s,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:i.length*13+(e?1:0)});for(let l=0;l<60;l++)s.fillStyle=r()<.5?`rgba(225,220,210,${.25+r()*.3})`:`rgba(40,36,32,${.25+r()*.3})`,s.fillRect(r()*o,r()*a,1+r()*4,1+r()*3)},{repeat:!0,rough:.85}),kf.set(t,n)}return n}var ZM=new W(0,1,0);function Yt(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var po=[],Il=[],Ll=!0;function fu(i){Ll=i}var Pl=null;var es=i=>Pl?Pl.ax-i:i,ts=i=>Pl?Pl.az-i:i;function Ai(i,e,t,n,r){i=es(i),t=es(t),e=ts(e),n=ts(n),Ll&&po.push({x0:Math.min(i,t),z0:Math.min(e,n),x1:Math.max(i,t),z1:Math.max(e,n),y0:r,y1:r,axis:-1})}function Zf(i,e,t,n,r,s){i=es(i),e=es(e),t=ts(t),n=ts(n),Ll&&po.push({x0:Math.min(i,e),z0:t,x1:Math.max(i,e),z1:n,y0:r,y1:s,axis:1})}function Yi(i,e,t,n,r,s){i=es(i),t=es(t),e=ts(e),n=ts(n),Ll&&Il.push({x:(i+t)/2,z:(e+n)/2,w:Math.abs(t-i)/2,d:Math.abs(n-e)/2,y0:r,y1:s})}function Dl(i,e,t){if(!t.length)return;let n=ci(t.map(r=>(r.userData.keepUV||(r.deleteAttribute("uv"),r.setAttribute("uv",new Ve(new Float32Array(r.attributes.position.count*2),2))),r.index?r.toNonIndexed():r)),!1);n&&i.add(new ft(n,e))}var mo=(i,e,t,n,r=1,s=1,o=1,a=0,l=0,c=0)=>{let u=new ht().compose(new W(e,t,n),new yn().setFromEuler(new Kn(c,a,l)),new W(r,s,o)),p=i.clone().applyMatrix4(u);return p.userData={...i.userData},p},Vf=new Map;function du(i,e="leaf"){let t=i+e,n=Vf.get(t);if(!n){let r=Yt(e==="needle"?5:9);n=zt(128,128,(s,o,a)=>{s.clearRect(0,0,o,a);let l={r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(e==="needle")for(let u=0;u<9;u++){let p=16+r()*96,h=16+r()*96;for(let f=0;f<40;f++){let d=r()*6.283,y=8+r()*16;s.strokeStyle=c(.6+r()*.7),s.lineWidth=1.2+r()*.8,s.beginPath(),s.moveTo(p,h),s.lineTo(p+Math.cos(d)*y,h+Math.sin(d)*y),s.stroke()}}else for(let u=0;u<70;u++){let p=12+r()*104,h=12+r()*104,f=r()*6.283,d=5+r()*7;s.fillStyle=c(.55+r()*.8),s.beginPath(),s.ellipse(p,h,d,d*.5,f,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=en,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Ot,Vf.set(t,n)}return n}function Kf(i,e,t,n,r,s,o,a){let l=new Nt(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*a*o*7),u=n+o*.45;for(let p=0;p<c;p++){let h=e()*6.283,f=Math.acos(1-e()*1.6),d=.5+.5*Math.sqrt(e()),y=Math.sin(f)*Math.cos(h)*d,g=Math.cos(f)*d,m=Math.sin(f)*Math.sin(h)*d,v=(.35+e()*.35)*Math.min(s,a,1.6),_=g<.3?0:g<.7?1:2,b=t+y*s*.5,T=n+g*o,M=r+m*a*.5;for(let x of[0,1.5708]){let S=mo(l,b,T,M,v,v,v,e()*6.283+x,(e()-.5)*1.2,(e()-.5)*1.2),D=new W(b-t,(T-u)*1.5,M-r).normalize(),P=S.attributes.normal;for(let L=0;L<P.count;L++)P.setXYZ(L,D.x,D.y,D.z);i[Math.min(3,_+(e()<.25?1:0))].push(S)}}}function mu(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getFloat32(8,!0),r=e.getFloat32(12,!0);return{n:t,spacing:n,half:r,h:new Float32Array(i,16,t*t)}}function Jf(i,e,t){let n=(e+i.half)/i.spacing,r=(t+i.half)/i.spacing;if(n<0||r<0||n>i.n-1.001||r>i.n-1.001)return NaN;let s=Math.floor(n),o=Math.floor(r),a=n-s,l=r-o,c=i.n,u=i.h[o*c+s],p=i.h[o*c+s+1],h=i.h[(o+1)*c+s],f=i.h[(o+1)*c+s+1];return(u*(1-a)+p*a)*(1-l)+(h*(1-a)+f*a)*l}var Ul=class{constructor(e,t){this.near=e;this.far=t;Ii(this,"base",0);Ii(this,"override",null);Ii(this,"hole",null)}raw(e,t){let n=Jf(this.near,e,t);return n!==n&&(n=Jf(this.far,e,t)),n!==n&&(n=5),n}flatten(e){let t=this.near,n=t.n,r=2,s=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)s[o*n+a]=e(-t.half+a*t.spacing,-t.half+o*t.spacing)?1:0;for(let o=0;o<2;o++){let a=t.h.slice();for(let l=r;l<n-r;l++)for(let c=r;c<n-r;c++){if(s[l*n+c])continue;let u=0,p=0;for(let h=-r;h<=r;h++)for(let f=-r;f<=r;f++){let d=(l+h)*n+c+f;if(s[d])continue;let y=3-Math.max(Math.abs(f),Math.abs(h));u+=a[d]*y,p+=y}p&&(t.h[l*n+c]=u/p)}}}height(e,t){let n=this.raw(e,t);return this.override?this.override(e,t,n):n}};function jf(i,e,t,n,r){let s=Math.round(2*e/t)+1,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let u=0;u<s;u++)for(let p=0;p<s;p++){let h=-e+p*t,f=-e+u*t,d=u*s+p,y=i.height(h,f);n>0&&Math.abs(h)<n&&Math.abs(f)<n&&(y-=r),o[d*3]=h,o[d*3+1]=y,o[d*3+2]=f,a[d*2]=p/(s-1),a[d*2+1]=1-u/(s-1)}let l=[];for(let u=0;u<s-1;u++)for(let p=0;p<s-1;p++){let h=u*s+p,f=h+1,d=h+s,y=d+1;if(i.hole){let g=-e+(p+.5)*t,m=-e+(u+.5)*t,v=t*.5;if(i.hole(g-v,m-v)||i.hole(g+v,m-v)||i.hole(g-v,m+v)||i.hole(g+v,m+v)||i.hole(g,m))continue}l.push(h,d,f,f,d,y)}let c=new bt;return c.setAttribute("position",new vn(o,3)),c.setAttribute("uv",new vn(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function Hn(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Nl(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;r=r*r*(3-2*r),s=s*s*(3-2*s);let o=Hn(t,n),a=Hn(t+1,n),l=Hn(t,n+1),c=Hn(t+1,n+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}var uy=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)),pu=i=>(i=Math.max(0,Math.min(1,i)),255*(i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055));function gu(i,e,t){let n=i.width,r=i.height,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d");o.drawImage(i,0,0);let a=o.getImageData(0,0,n,r),l=a.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=uy(u);for(let u=0;u<r;u++)for(let p=0;p<n;p++){let h=(u*n+p)*4,f=c[l[h]],d=c[l[h+1]],y=c[l[h+2]],g=.2126*f+.7152*d+.0722*y;f=(g+(f-g)*.8)*.9+.012,d=(g+(d-g)*.8)*.9+.013,y=(g+(y-g)*.8)*.9+.013;let m=.2126*f+.7152*d+.0722*y;if(m>.1){let v=(.1+(m-.1)*.35)/m;f*=v,d*=v,y*=v}if(e<1e3&&!(d>f*1.1&&d>y*1.06&&d>.02)){let v=-e+(p+.5)*2*e/n,_=-e+(u+.5)*2*e/r,b=Hn(Math.floor(v/3),Math.floor(_/3)),T=.95+.1*Hn(p,u),M=(.2+.035*b)*T;f=M*1.02*.8+f*.2,d=M*.8+d*.2,y=M*.94*.8+y*.2}else if(e<1e3&&(()=>{let v=-e+(p+.5)*2*e/n,_=-e+(u+.5)*2*e/r;if(v<-10||v>120||_<-50||_>35)return!1;let b=t.height(v,_);return b>4.5&&b<12})()){let v=-e+(p+.5)*2*e/n,_=-e+(u+.5)*2*e/r,b=.85+.3*Hn(p,u);if(Nl(v*.35,_*.35)>.5)f=.034*b,d=.058*b,y=.022*b;else{let M=Math.floor(t.height(v,_)*2.5)%2?1:.86;f=.13*M*b,d=.118*M*b,y=.098*M*b}}else if(e<1e3){let v=-e+(p+.5)*2*e/n,_=-e+(u+.5)*2*e/r,b=Nl(v*.22+11,_*.22+5)*.7+Nl(v*.6,_*.6)*.3,T=.8+.4*Hn(p,u);if(b>.6)f=(.045*.7+f*.3)*T,d=(.085*.7+d*.3)*T,y=(.03*.7+y*.3)*T;else if(b>.57){let M=.26*(.95+.1*Hn(p,u));f=M*1.01,d=M,y=M*.96}else{let M=Hn(Math.floor(v/3),Math.floor(_/3)),x=.95+.1*Hn(p,u),S=(.2+.035*M)*x;f=S*1.02*.85+f*.15,d=S*.85+d*.15,y=S*.94*.85+y*.15}}l[h]=pu(f),l[h+1]=pu(d),l[h+2]=pu(y),l[h+3]=255}return o.putImageData(a,0,0),s}function Qf(i,e){let t=new Rn(i);t.colorSpace=Lt,t.anisotropy=8,t.name=e;let n=new $t({map:t,roughness:.95,metalness:0});return n.userData.canopy=e==="photo_far",n.onBeforeCompile=r=>{r.uniforms.canSun={value:new Ae(-.709,.497)},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanW=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function $f(i,e,t,n=1){let r=new Dt,s=new ft(jf(i,3e3,25*n,630,4),Qf(t,"photo_far"));s.receiveShadow=!0,r.add(s);let o=new ft(jf(i,640,2.5*n,0,0),Qf(e,"photo_near"));return o.receiveShadow=!0,r.add(o),r}var Ei=class i{constructor(e){Ii(this,"pts");Ii(this,"cum");Ii(this,"len");let t=[];for(let n of e)(!t.length||Math.hypot(n[0]-t[t.length-1][0],n[1]-t[t.length-1][1])>.05)&&t.push([n[0],n[1]]);this.pts=t,this.cum=[0];for(let n=1;n<t.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));this.len=this.cum[this.cum.length-1]}at(e){let t=this.cum,n=this.pts,r=1;if(e<=0)r=1;else if(e>=this.len)r=n.length-1;else{let p=1,h=t.length-1;for(;p<h;){let f=p+h>>1;t[f]<e?p=f+1:h=f}r=p}let s=n[r-1],o=n[r],a=t[r]-t[r-1]||1e-6,l=(e-t[r-1])/a,c=(o[0]-s[0])/a,u=(o[1]-s[1])/a;return{x:s[0]+(o[0]-s[0])*l,z:s[1]+(o[1]-s[1])*l,dx:c,dz:u}}dir(e,t=3){let n=this.at(e-t),r=this.at(e+t),s=Math.hypot(r.x-n.x,r.z-n.z)||1;return{dx:(r.x-n.x)/s,dz:(r.z-n.z)/s}}smooth(e=2,t=3){let n=[],r=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=r;s++){let o=this.at(this.len*s/r);n.push([o.x,o.z])}for(let s=0;s<t;s++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new i(n)}offset(e,t=1){let n=[],r=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=r;s++){let o=this.len*s/r,a=this.at(o),l=this.dir(o,Math.min(2,t*2)),c=typeof e=="number"?e:e(o);n.push([a.x+l.dz*c,a.z-l.dx*c])}return new i(n)}slice(e,t,n=1){let r=[],s=Math.max(1,Math.ceil(Math.abs(t-e)/n));for(let o=0;o<=s;o++){let a=this.at(e+(t-e)*o/s);r.push([a.x,a.z])}return new i(r)}reversed(){return new i([...this.pts].reverse())}project(e,t){let n=1e18,r=0,s=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],c=l[0]-a[0],u=l[1]-a[1],p=c*c+u*u||1e-9,h=((e-a[0])*c+(t-a[1])*u)/p;h=Math.max(0,Math.min(1,h));let f=a[0]+c*h,d=a[1]+u*h,y=(e-f)**2+(t-d)**2;if(y<n){n=y,r=this.cum[o-1]+Math.sqrt(p)*h;let g=Math.sqrt(p);s=((e-a[0])*u-(t-a[1])*c)/g*-1}}return{s:r,lat:-s,dist:Math.sqrt(n)}}};function hi(i,e,t,n={}){let r=n.step??2,s=n.tile??2,o=n.s0??0,a=n.s1??i.len,l=Math.max(1,Math.ceil((a-o)/r)),c=e.length,u=n.closed?[...e,e[0]]:e,p=u.length,h=[0];for(let m=1;m<p;m++)h.push(h[m-1]+Math.hypot(u[m][0]-u[m-1][0],u[m][1]-u[m-1][1]));let f=[],d=[],y=[];for(let m=0;m<=l;m++){let v=o+(a-o)*m/l,_=i.at(v),b=i.dir(v,Math.min(3,r)),T=t(v),M=n.lateral?n.lateral(v):0;for(let x=0;x<p;x++){let S=u[x][0]+M;f.push(_.x+b.dz*S,T+u[x][1],_.z-b.dx*S),d.push(v/s,h[x]/s)}}for(let m=0;m<l;m++)for(let v=0;v<p-1;v++){let _=m*p+v,b=_+1,T=_+p,M=T+1;y.push(_,b,T,b,M,T)}let g=new bt;return g.setAttribute("position",new Ve(f,3)),g.setAttribute("uv",new Ve(d,2)),g.setIndex(y),g.computeVertexNormals(),g}function go(i,e,t=0,n=i.len,r){let s=[];for(let o=t;o<=n;o+=e){let a=o+(r?r():0),l=i.at(a),c=i.dir(a,1.5);s.push({s:a,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return s}var ed=Math.hypot(2385,-1970),Jt={x:2385/ed,z:-1970/ed},Pn={x:Jt.z,z:-Jt.x},xu=(i,e)=>({x:i*Jt.x+e*Pn.x,z:i*Jt.z+e*Pn.z}),Sn=(i,e)=>({u:i*Jt.x+e*Jt.z,v:i*Pn.x+e*Pn.z}),fr=-1.2,In=fr-1,Zt=1.75,fi=2.4,yt=fi+1.1,Ci=[-124,98],ti=[-224,98],td=-185,nd=1.62,vu=[-31,-17],Ri={u:-99,v:28.6,eyeH:1.55,look:Math.PI,pitch:.05,fov:70},di=(()=>{let i=xu(Ri.u,Ri.v),e=Math.cos(Ri.look)*Jt.x+Math.sin(Ri.look)*Pn.x,t=Math.cos(Ri.look)*Jt.z+Math.sin(Ri.look)*Pn.z;return{x:i.x,z:i.z,y:yt+Ri.eyeH,yaw:Math.atan2(t,e),pitch:Ri.pitch,fov:Ri.fov}})(),id=(i,e=di.fov)=>i<1?e*1.6:2*Math.atan(Math.tan(e*Math.PI/360)*Math.min(1.2,Math.max(.6,1.333/i)))*180/Math.PI,eS={u0:-260,v0:-14,y0:fr-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6};function yu(i,e){return new W(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e))}var bu=fr-1.5;var rd=i=>Math.round(i[0]*10)+","+Math.round(i[1]*10);function sd(i,e,t,n=1100){let r=i.rails.filter(c=>c!==e&&t(c)&&c.g.length>1),s=new Set([e.id]),o=[...e.g];for(let c of[1,0])for(let u=0;u<60;u++){let p=c?o[o.length-1]:o[0],h=c?o[o.length-2]:o[1];if(Math.hypot(p[0],p[1])>n)break;let f=rd(p),d=p[0]-h[0],y=p[1]-h[1],g=Math.hypot(d,y)||1,m=null,v=-2,_=!1;for(let T of r)if(!s.has(T.id))for(let M of[!1,!0]){let x=M?[...T.g].reverse():T.g;if(rd(x[0])!==f)continue;let S=x[1][0]-x[0][0],D=x[1][1]-x[0][1],P=Math.hypot(S,D)||1,L=(d*S+y*D)/(g*P);L>v&&(v=L,m=T,_=M)}if(!m||v<.9)break;s.add(m.id);let b=_?[...m.g].reverse():m.g;o=c?[...o,...b.slice(1)]:[...[...b].reverse().slice(0,-1),...o]}let a=Sn(o[0][0],o[0][1]).u,l=Sn(o[o.length-1][0],o[o.length-1][1]).u;return new Ei(a<l?o:[...o].reverse())}function _u(i,e){let t=i.pts.map(n=>Sn(n[0],n[1]));for(let n=1;n<t.length;n++){let r=t[n-1],s=t[n];if((r.u-e)*(s.u-e)<=0&&r.u!==s.u){let o=(e-r.u)/(s.u-r.u);return r.v+(s.v-r.v)*o}}return NaN}function od(i){let t=i.rails.filter(f=>!f.tunnel&&f.svc===null&&(f.name??"").match(/総武|越中島|新金/)).map(f=>({r:f,v:_u(new Ei(f.g),-60)})).filter(f=>f.v===f.v&&Math.abs(f.v)<70).sort((f,d)=>f.v-d.v),n=f=>(f.name??"").match(/緩行/)?"local":(f.name??"").match(/総武本線|快速/)?"rapid":"freight",r=t.filter(f=>n(f.r)==="local"),s=t.filter(f=>n(f.r)==="rapid"),o=t.filter(f=>n(f.r)==="freight");if(r.length<2||s.length<2)throw Error("tracks not found in osm.json");let a=f=>d=>d.name===f.name&&d.svc===null,c=[r[0],r[1],s[0],s[1]].map(f=>sd(i,f.r,a(f.r))).map(f=>f.smooth(2,8)),u=o.map(f=>sd(i,f.r,d=>n(d)==="freight",700).smooth(2,8)),p=(f,d,y)=>{let g=xu((d+y)/2,_u(f,(d+y)/2));return f.project(g.x,g.z).s},h=(f,d)=>_u(c[f],d);return{tracks:c,freight:u,mids:c.map((f,d)=>d<2?p(f,Ci[0],Ci[1]):p(f,ti[0],ti[1])),railY:()=>fi,vAt:h}}var de=(i,e,t)=>{t.attributes.uv||t.setAttribute("uv",new Ve(new Float32Array(t.attributes.position.count*2),2));let n=i.get(e);n||(n=[],i.set(e,n)),n.push(t)},Mu=(i,e,t,n,r,s,o=0,a=0,l=0)=>{let c=new kt(i,e,t);return c.rotateZ(l),c.rotateX(a),c.rotateY(o),c.translate(n,r,s),c},Pt=(i,e,t,n=4)=>{let r=new W().subVectors(e,i),s=new tn(t,t,r.length(),n,1,!0);return s.applyQuaternion(new yn().setFromUnitVectors(new W(0,1,0),r.clone().normalize())),s.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2),s},Su=(i,e)=>Math.atan2(i,e);function dr(i,e,t,n=1500){for(let r=0;r<t.length;r+=n){let s=ci(t.slice(r,r+n).map(o=>{let a=o.index?o.toNonIndexed():o;for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&a.deleteAttribute(l);return a.attributes.normal||a.computeVertexNormals(),a}),!1);if(s){let o=new ft(s,e);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}}}function Fl(i,e,t=800){for(let[n,r]of e)dr(i,n,r,t);e.clear()}function un(i,e){let t=0,n=i.len;for(let r=0;r<44;r++){let s=(t+n)/2,o=i.at(s);Sn(o.x,o.z).u<e?t=s:n=s}return(t+n)/2}function _t(i,e,t){let n=i.at(un(i,t)),r=e.at(un(e,t)),s=i.dir(un(i,t),4),o=e.dir(un(e,t),4),a=s.dx+o.dx,l=s.dz+o.dz,c=Math.hypot(a,l);a/=c,l/=c;let u=l,p=-a,h=Math.abs((r.x-n.x)*u+(r.z-n.z)*p)/2;return{x:(n.x+r.x)/2,z:(n.z+r.z)/2,dx:a,dz:l,nx:u,nz:p,half:h}}var Te=(i,e,t,n)=>new W(i.x+i.dx*e+i.nx*t,n,i.z+i.dz*e+i.nz*t);function hn(i,e,t,n,r,s=0){let o=new ht().makeBasis(new W(e.nx,0,e.nz),new W(0,1,0),new W(e.dx,0,e.dz));s&&i.rotateY(s),i.applyMatrix4(o);let a=Te(e,t,n,r);return i.translate(a.x,a.y,a.z),i}var We=(i,e,t,n,r,s,o,a=0)=>hn(new kt(e,t,n),i,r,s,o,a);function ad(i,e,t,n,r,s,o=2,a=1.5){let l=typeof e=="number"?()=>e:e,c=typeof t=="number"?()=>t:t,u=typeof s=="number"?()=>s:s,p=Math.max(1,Math.ceil(Math.abs(r-n)/a)),h=[],f=[],d=[];for(let m=0;m<=p;m++){let v=n+(r-n)*m/p,_=i.at(v),b=i.dir(v,2),T=u(v);for(let M of[l(v),c(v)]){let x=_.x+b.dz*M,S=_.z-b.dx*M;h.push(x,T,S),f.push(x/o,-S/o)}}for(let m=0;m<p;m++){let v=m*2,_=v+1,b=v+2,T=v+3;d.push(v,b,_,_,b,T)}let y=new bt;if(y.setAttribute("position",new Ve(h,3)),y.setAttribute("uv",new Ve(f,2)),y.setIndex(d),y.computeVertexNormals(),y.attributes.normal.getY(0)<0){for(let m=0;m<d.length;m+=3){let v=d[m+1];d[m+1]=d[m+2],d[m+2]=v}y.setIndex(d),y.computeVertexNormals()}return y}var hy=()=>({ballast:Oe(13813430,{map:"ballast_light",rough:.95}),sleeper:ui("#77726a",!1),rail:Oe(6109736,{rough:.8,metal:.3}),head:Oe(12894908,{rough:.22,metal:.9}),steel:qf("#7c8480"),galv:Oe(13225160,{rough:.45,metal:.35}),wire:Oe(2762274,{rough:.5,metal:.6}),copper:Oe(5982776,{rough:.45,metal:.7}),insul:Oe(7031354,{rough:.4}),conc:ui("#a8a49c"),concDark:ui("#85817a",!1),wall:zt(256,256,(i,e,t)=>{i.fillStyle="#a29e95",i.fillRect(0,0,e,t);let n=Yt(23);for(let r=0;r<4e3;r++)i.fillStyle=`rgba(${n()<.5?"255,255,255":"40,38,34"},${n()*.07})`,i.fillRect(n()*e,n()*t,1.5,1.5);qt(i,e,t,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29}),i.fillStyle="rgba(50,48,44,.35)",i.fillRect(0,0,2,t),i.fillStyle="rgba(50,48,44,.2)",i.fillRect(0,t*.5,e,1.5)},{repeat:!0,rough:.9})});function ld(i,e,t,n,r,s,o){let l=()=>s;if(de(i,e.ballast,hi(t,[[2,Zt-s],[1.4,-.32],[-1.4,-.32],[-2,Zt-s]],l,{s0:n,s1:r,step:3,tile:3})),o)for(let c of go(t,.62,n+.3,r))de(i,e.sleeper,Mu(2,.16,.24,c.x,s-.25,c.z,Su(c.dx,c.dz)+Math.PI/2));for(let c of[.5335,-.5335])de(i,e.rail,hi(t,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,p])=>[u+c,p]),l,{s0:n,s1:r,step:4,tile:4})),de(i,e.head,hi(t,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,p])=>[u+c,p]),l,{s0:n,s1:r,step:4,tile:4}))}function fy(i,e,t,n,r,s,o,a,l){for(let c of go(n,o,r,s)){if(l(c.s))continue;let u=c.dz,p=-c.dx,h=t.map(v=>{let _=v.project(c.x,c.z);return _.dist<20?(v.at(_.s).x-c.x)*u+(v.at(_.s).z-c.z)*p:NaN}).filter(v=>v===v);if(!h.length)continue;let f=Math.min(...h)-2.6,d=Math.max(...h)+2.6,y=a-.4,g=7,m=(v,_)=>new W(c.x+u*v,y+_,c.z+p*v);for(let v of[f,d]){de(i,e.galv,Mu(.34,g,.24,c.x+u*v,y+g/2,c.z+p*v,Su(c.dx,c.dz)));for(let _=.6;_<g-.4;_+=.55)de(i,e.galv,Pt(m(v-.15,_),m(v+.15,_+.5),.018))}for(let v of[g-.15,g-.85])de(i,e.galv,Pt(m(f,v),m(d,v),.05,5));for(let v=f;v<d-.6;v+=.7)de(i,e.galv,Pt(m(v,g-.85),m(v+.7,g-.15),.02));for(let v of h)de(i,e.galv,Pt(m(v+.2,g-.85),m(v+.2,5.95),.03)),de(i,e.insul,Pt(m(v+.2,6.2),m(v+.2,5.85),.05,6)),de(i,e.galv,Pt(m(v+.2,5.85),m(v,5.25),.022))}dy(i,e,t,n,r,s,o,a)}function dy(i,e,t,n,r,s,o,a){for(let l of t){let c=l.project(n.at(r).x,n.at(r).z).s,u=l.project(n.at(s).x,n.at(s).z).s,p=2.5,h=null,f=null;for(let d=c;d<=u;d+=p){let y=l.at(d),g=(d-c)%o/o,m=4*g*(1-g)*.55,v=Math.sin((d-c)/o*Math.PI)*.2,_=l.dir(d),b=_.dz,T=-_.dx,M=new W(y.x+b*v*.3,a+6.35-m,y.z+T*v*.3),x=new W(y.x+b*v,a+5.1,y.z+T*v);h&&(de(i,e.wire,Pt(h,M,.014,3)),de(i,e.copper,Pt(f,x,.012,3))),Math.round(d/p)%2===0&&de(i,e.wire,Pt(M,x,.005,3)),h=M,f=x}}}var xo=[-720,520];function ud(i){let e=new Dt,t=new Map,n=hy(),[r,s,o,a]=i.tracks,l=i.freight.length?i.freight:[a],c=_=>{let b=-1e9;for(let T of[a,...l]){let M=un(T,_),x=T.at(M),S=cd(x.x,x.z);Math.abs(Tu(x.x,x.z)-_)<3&&(b=Math.max(b,S))}return b},u=xo[0],p=xo[1],h=un(r,u),f=un(r,p),d=_=>{let b=r.at(_),T=Tu(b.x,b.z),M=c(T),x=cd(b.x,b.z);return M-x+3};de(t,n.concDark,ad(r,-3.4,d,h,f,Zt-.02,4,4));let y=fi+1.1,g=(_,b)=>{let T=[],M=[],x=[],S=Math.ceil((f-h)/4);for(let P=0;P<=S;P++){let L=h+(f-h)*P/S,F=r.at(L),N=r.dir(L,2),E=_(L),A=F.x+N.dz*E,R=F.z-N.dx*E;for(let[U,k]of[[fr-.3,0],[y,1],[y,2],[y,3]]){let B=k>=2?-b*.25:0,V=N.dz*B,H=-N.dx*B;T.push(A+V,k===3?Zt:U,R+H),M.push(L/3,(k===3?Zt:U)/3)}}for(let P=0;P<S;P++)for(let L=0;L<3;L++){let F=P*4+L,N=F+1,E=F+4,A=E+1;b>0?x.push(F,E,N,N,E,A):x.push(F,N,E,N,A,E)}let D=new bt;D.setAttribute("position",new Ve(T,3)),D.setAttribute("uv",new Ve(M,2)),D.setIndex(x),D.computeVertexNormals(),de(t,n.wall,D)};g(()=>-3.4,-1),g(d,1);for(let _ of[r,s,o,a]){let b=un(_,u),T=un(_,p);for(let[M,x,S]of[[b,un(_,-420),!1],[un(_,-420),un(_,300),!0],[un(_,300),T,!1]])ld(t,n,_,M,x,fi,S)}for(let _ of i.freight){let b=Math.max(0,un(_,u)),T=Math.min(_.len,un(_,p));T>b&&ld(t,n,_,b,T,fi,!1)}let m=_=>{let b=a.at(_),T=Tu(b.x,b.z);return T>ti[0]-6&&T<ti[1]+6},v=[r,s,o,a,...i.freight];return fy(t,n,v,a,un(a,u),un(a,p),50,fi,m),Fl(e,t),e}var Tu=(i,e)=>Sn(i,e).u,cd=(i,e)=>Sn(i,e).v;var py=()=>({asphalt:(()=>{let i=hd("#787772",11);return i.userData.weather=.08,i})(),worn:(()=>{let i=hd("#83827d",12);return i.userData.weather=.05,i})(),coping:ui("#bdbab2",!1),white:Oe(15658730,{rough:.7}),tactile:zt(128,128,(i,e,t)=>{i.fillStyle="#d4ad2e",i.fillRect(0,0,e,t);for(let n=8;n<t;n+=16)for(let r=8;r<e;r+=16)i.fillStyle="rgba(255,238,160,.55)",i.beginPath(),i.arc(r,n,4.2,0,7),i.fill(),i.fillStyle="rgba(90,70,10,.3)",i.beginPath(),i.arc(r+1,n+1.6,3.4,0,3.2),i.fill();i.fillStyle="rgba(70,55,10,.35)",i.fillRect(0,0,e,1.5),i.fillRect(0,0,1.5,t),qt(i,e,t,{stains:.5,gum:.4,seed:8})},{repeat:!0,rough:.6}),edgeTile:zt(128,128,(i,e,t)=>{i.fillStyle="#a9a8a2",i.fillRect(0,0,e,t),i.fillStyle="rgba(60,60,58,.25)",i.fillRect(0,0,e,1.5),i.fillRect(0,0,1.5,t),qt(i,e,t,{stains:.6,gum:.5,seed:9})},{repeat:!0,rough:.7}),queue:Oe(2781904,{rough:.5}),platFace:ui("#a39f97",!1),under:Oe(2828840,{rough:.95}),pipe:Oe(6120036,{rough:.6,metal:.4}),trough:ui("#8f8c85",!1),column:zt(64,256,(i,e,t)=>{i.fillStyle="#c4d1cd",i.fillRect(0,0,e,t),qt(i,e,t,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:!0,rough:.55,metal:.15}),stripes:zt(128,128,(i,e,t)=>{i.fillStyle="#f2f0ea",i.fillRect(0,0,e,t),i.fillStyle="#d23a2c";for(let n=-4;n<8;n++)i.beginPath(),i.moveTo(n*32,0),i.lineTo(n*32+16,0),i.lineTo(n*32+16+t,t),i.lineTo(n*32+t,t),i.fill()},{repeat:!0,rough:.5}),orange:Oe(14715428,{rough:.55}),steel:Oe(4406067,{rough:.7,metal:.1}),girder:Oe(5655616,{rough:.7,metal:.05}),steelL:Oe(3814961,{rough:.7,metal:.1}),girderL:Oe(4867133,{rough:.7,metal:.05}),deckUnderL:hu("#2a2622",10,{roof:!0}),ladderL:Oe(7106156,{rough:.6,metal:.3}),steelLight:Oe(11120298,{rough:.5,metal:.3}),deckUnder:hu("#3a322a",10,{roof:!0}),roofTop:Oe(14277334,{rough:.5,metal:.3}),fascia:Oe(15790316,{rough:.45,metal:.1}),skylight:(()=>{let i=Oe(4241640,{rough:.3,emissive:6081268,glow:1.3});return i.side=en,i.userData.clean=!0,i.userData.giEmit=.1,i.userData.giAlbedo=.2,i})(),lamp:(()=>{let i=Oe(16776694,{emissive:16775404,glow:1.5,rough:.4});return i.userData.clean=!0,i})(),blueLamp:(()=>{let i=Oe(10474751,{emissive:4037887,glow:1.3,rough:.4});return i.userData.clean=!0,i})(),housing:Oe(14211798,{rough:.5,metal:.2}),mirror:Oe(14673642,{rough:.06,metal:1}),black:Oe(1447704,{rough:.6}),bench:Oe(2778040,{rough:.45}),benchFrame:Oe(10396579,{rough:.4,metal:.6}),room:(()=>{let i=zt(256,256,(e,t,n)=>{e.fillStyle="#f1f0eb",e.fillRect(0,0,t,n);for(let r=0;r<t;r+=64)e.fillStyle="rgba(0,0,0,.08)",e.fillRect(r,0,2,n);qt(e,t,n,{stains:.4,streaks:.3,seed:66})},{repeat:!0,rough:.6});return i.userData.weather=.06,i})(),pdWhite:(()=>{let i=Oe(15922161,{rough:.4,metal:.02});return i.userData.clean=!0,i.userData.weather=.04,i})(),pdCap:(()=>{let i=Oe(16185076,{rough:.35,metal:.05});return i.userData.clean=!0,i})(),pdGlass:(()=>{let i=Oe(11058368,{opacity:.28,rough:.05,metal:.4});return i.side=en,i.userData.clean=!0,i})(),pdGrey:Oe(12172476,{rough:.4,metal:.3}),pdBlue:Oe(2381744,{rough:.4}),glass:(()=>{let i=Oe(2831416,{rough:.08,metal:.6});return i.userData.clean=!0,i})(),alu:Oe(13817300,{rough:.3,metal:.7}),concFloor:ui("#c7c3ba",!1),tile:zt(256,256,(i,e,t)=>{i.fillStyle="#d8d4ca",i.fillRect(0,0,e,t);for(let n=0;n<=8;n++)i.fillStyle="rgba(80,76,70,.25)",i.fillRect(n*32,0,1.5,t),i.fillRect(0,n*32,e,1.5);qt(i,e,t,{stains:.4,gum:.3,seed:3})},{repeat:!0,rough:.5,indoor:!0}),ceiling:Oe(15921644,{rough:.8,indoor:!0}),glassRail:(()=>{let i=Oe(10467516,{opacity:.35,rough:.1,metal:.3});return i.side=en,i})(),stairStep:ui("#9e9a92",!1),nosing:Oe(13938746,{rough:.6}),escal:Oe(3816768,{rough:.4,metal:.6}),vend:zt(256,512,(i,e,t)=>{i.fillStyle="#eceef0",i.fillRect(0,0,e,t),i.fillStyle="#1f6fb8",i.fillRect(0,0,e,40),i.fillStyle="#20262a",i.fillRect(18,56,e-36,250);let n=Yt(4);for(let r=0;r<4;r++)for(let s=0;s<7;s++)i.fillStyle=["#e64a3b","#f2c230","#3b9b4a","#f4f4f2","#3a73c9","#9a5a2c"][Math.floor(n()*6)],i.fillRect(28+s*29,70+r*60,18,40),i.fillStyle="#d23",i.fillRect(30+s*29,114+r*60,14,4);i.fillStyle="rgba(255,255,255,.14)",i.fillRect(18,56,(e-36)*.45,250),i.fillStyle="#c9ccd0",i.fillRect(18,320,e-36,90),i.fillStyle="#2b2f33",i.fillRect(40,430,e-80,50)},{rough:.4,glow:.25})});function hd(i,e){return zt(512,512,(t,n,r)=>{t.fillStyle=i,t.fillRect(0,0,n,r);let s=Yt(e);for(let o=0;o<26e3;o++){let a=s();t.fillStyle=a<.5?`rgba(0,0,0,${.03+s()*.06})`:`rgba(255,255,255,${.03+s()*.05})`,t.fillRect(s()*n,s()*r,1+s()*1.6,1+s()*1.6)}for(let o=0;o<40;o++){let a=s()*n,l=s()*r,c=30+s()*90,u=t.createRadialGradient(a,l,0,a,l,c),p=s()<.5;u.addColorStop(0,p?`rgba(40,40,42,${.04+s()*.05})`:`rgba(235,235,230,${.04+s()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(a-c,l-c,2*c,2*c)}qt(t,n,r,{stains:.5,cracks:.35,gum:.8,seed:e})},{repeat:!0,rough:.8})}function Mt(i,e,t,n,r,s=2,o=!0){let a=Math.max(1,Math.ceil((t-e)/n)),l=[],c=[],u=[];for(let y=0;y<=a;y++){let g=e+(t-e)*y/a,m=_t(i.A,i.B,g),[v,_]=r(m,g);l.push(v.x,v.y,v.z,_.x,_.y,_.z);let b=Math.hypot(_.x-v.x,_.z-v.z)+Math.abs(_.y-v.y);c.push(g/s,0,g/s,b/s)}for(let y=0;y<a;y++){let g=y*2,m=g+1,v=g+2,_=g+3;u.push(g,v,m,m,v,_)}let p=new bt;if(p.setAttribute("position",new Ve(l,3)),p.setAttribute("uv",new Ve(c,2)),p.setIndex(u),p.computeVertexNormals(),Math.abs(l[4]-l[1])<.001){if(p.attributes.normal.getY(0)<0!=(o==="down")){for(let y=0;y<u.length;y+=3){let g=u[y+1];u[y+1]=u[y+2],u[y+2]=g}p.setIndex(u),p.computeVertexNormals()}return p}if(!o)return p;let f=p.clone(),d=[...u];for(let y=0;y<d.length;y+=3){let g=d[y+1];d[y+1]=d[y+2],d[y+2]=g}return f.setIndex(d),f.computeVertexNormals(),ci([p.toNonIndexed(),f.toNonIndexed()],!1)}var rt=i=>i.half-nd;function my(i,e){let t=e>0,[n,r]=i.prev,[s,o]=i.next;return zt(1024,320,(a,l,c)=>{a.fillStyle="#fbfbf8",a.fillRect(0,0,l,c),a.fillStyle="#fff",a.strokeStyle=i.color,a.lineWidth=9,a.beginPath(),a.roundRect(40,30,96,96,14),a.fill(),a.stroke(),a.fillStyle="#222",a.font=`700 30px ${vt}`,a.textAlign="center",a.fillText(i.code,88,72),a.font=`700 40px ${vt}`,a.fillText(i.num,88,113),a.fillStyle="#1b1b1b",a.font=`700 118px ${vt}`,a.fillText("\u3057\u3093\u3053\u3044\u308F",l/2+30,128),a.font=`500 40px ${vt}`,a.fillText("\u65B0\u5C0F\u5CA9",l/2+30,180),a.font=`500 30px ${vt}`,a.fillText("Shin-Koiwa",l/2+30,214),a.fillStyle="#1f8a4c",a.fillRect(0,232,l,c-232),a.fillStyle="#fff",a.font=`600 34px ${vt}`;let u=t?[n,r]:[s,o],p=t?[s,o]:[n,r];a.textAlign="left",a.fillText("\u25C0 "+u[0],34,276),a.font=`400 22px ${vt}`,a.fillText(u[1],66,304),a.font=`600 34px ${vt}`,a.textAlign="right",a.fillText(p[0]+" \u25B6",l-34,276),a.font=`400 22px ${vt}`,a.fillText(p[1],l-66,304),qt(a,l,c,{stains:.15,seed:12})},{rough:.45})}function gy(i,e,t){let n=i.name==="rapid"?"\u7DCF\u6B66\u7DDA(\u5FEB\u901F)":"\u7DCF\u6B66\u7DDA(\u5404\u99C5\u505C\u8ECA)",r=i.name==="rapid"?"S\u014Dbu Line (Rapid)":"S\u014Dbu Line (Local)";return zt(1024,352,(s,o,a)=>{s.fillStyle="#34383c",s.fillRect(0,0,o,a);for(let u of[8,o-120])s.fillStyle="#f6f6f3",s.fillRect(u,10,112,128),s.fillStyle="#1e1e1e",s.font=`700 104px ${vt}`,s.textAlign="center",s.fillText(String(e),u+56,114);s.fillStyle=i.color,s.fillRect(132,16,14,116),s.fillStyle="#f4f4f0",s.textAlign="left",s.font=`700 46px ${vt}`,s.fillText(n,160,62),s.font=`400 24px ${vt}`,s.fillText(r,162,96),s.font=`600 34px ${vt}`,s.textAlign="right",s.fillText(t,o-140,62),s.font=`400 20px ${vt}`,s.fillStyle="#d8d8d4",s.fillText("for "+(i.name==="rapid"?e===3?"Kinshich\u014D, T\u014Dky\u014D":"Funabashi, Chiba":e===1?"Akihabara, Shinjuku":"Funabashi, Chiba"),o-140,96),s.fillStyle="#08090a",s.fillRect(10,150,o-20,192);let l=i.name==="rapid"?[["\u5FEB\u901F","15\u4E21","16:12"],["\u5FEB\u901F","11\u4E21","16:24"]]:[["\u5404\u505C","10\u4E21","16:09"],["\u5404\u505C","10\u4E21","16:13"]],c=(t.split("\u30FB")[e%2?1:0]??t).replace("\u65B9\u9762","");l.forEach((u,p)=>{let h=210+p*86;s.font=`700 52px ${vt}`,s.textAlign="left",s.fillStyle="#ff8a28",s.fillText(u[0],30,h),s.fillText(u[1],170,h),s.fillStyle="#ffb33a",s.fillText(u[2],330,h),s.fillStyle="#ff6a3a",s.fillText(c,520,h)}),s.fillStyle="rgba(0,0,0,.4)";for(let u=150;u<342;u+=4)s.fillRect(10,u,o-20,1.3);for(let u=10;u<o-10;u+=4)s.fillStyle="rgba(0,0,0,.25)",s.fillRect(u,150,1.2,192)},{rough:.5,glow:.7})}function xy(i){return zt(512,160,(e,t,n)=>{e.fillStyle="#f3c623",e.fillRect(0,0,t,n),e.fillStyle="#1b1b1b",e.font=`700 64px ${vt}`,e.textAlign="left",e.fillText("\u2193",22,98),e.font=`700 54px ${vt}`,e.fillText("\u51FA\u53E3",96,82),e.font=`500 22px ${vt}`,e.fillText("Exit",100,116),e.fillRect(232,22,3,n-44),e.font=`700 34px ${vt}`,e.fillText(i.name==="rapid"?"\u5404\u99C5\u505C\u8ECA":"\u5FEB\u901F",254,66),e.font=`600 26px ${vt}`,e.fillText(i.name==="rapid"?"1\u30FB2\u756A\u7DDA \u306E\u308A\u304B\u3048":"3\u30FB4\u756A\u7DDA \u306E\u308A\u304B\u3048",254,104),e.font=`400 18px ${vt}`,e.fillText("Transfer",256,136)},{rough:.45,glow:.15})}function vy(i,e){return zt(128,160,(t,n,r)=>{t.fillStyle="#f6f6f2",t.fillRect(0,0,n,r),t.fillStyle=i.color,t.fillRect(0,r-26,n,26),t.fillStyle="#1b1b1b",t.font=`700 104px ${vt}`,t.textAlign="center",t.fillText(String(e),n/2,106),t.fillStyle="#fff",t.font=`700 18px ${vt}`,t.fillText("\u756A\u7DDA",n/2,r-7)},{rough:.45,glow:.1})}var yy=()=>zt(128,192,(i,e,t)=>{i.fillStyle="#f6f6f2",i.fillRect(0,0,e,t),i.fillStyle="#d32a24",i.fillRect(0,0,e,56),i.fillStyle="#fff",i.font=`700 26px ${vt}`,i.textAlign="center",i.fillText("\u975E\u5E38\u505C\u6B62",e/2,38),i.fillStyle="#222",i.font=`600 22px ${vt}`,i.fillText("\u30DC\u30BF\u30F3",e/2,90),i.fillText("\u25BC",e/2,128),i.fillStyle="#e8c42a",i.beginPath(),i.arc(e/2,166,16,0,7),i.fill()},{rough:.5}),by=i=>zt(256,192,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#e3e5e4"),r.addColorStop(1,"#c9cccc"),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle="#2457b0",e.fillRect(0,16,t*.82,14),e.fillStyle="#8fb0e0",e.fillRect(t*.82,16,t*.18,14),e.strokeStyle="rgba(60,64,66,.35)",e.lineWidth=1.5,e.strokeRect(t*.12,46,t*.5,78),e.strokeRect(2,2,t-4,n-4),e.fillStyle="rgba(60,64,66,.3)",e.fillRect(0,n*.62,t,1.2),e.fillStyle="#fafaf8",e.fillRect(t*.7,44,58,30),e.fillStyle="#1e1e1e",e.font=`700 20px ${vt}`,e.textAlign="center",e.fillText(String(i),t*.7+16,66),e.font=`600 11px ${vt}`,e.fillText("\u53F7\u8ECA",t*.7+42,64);for(let s=0;s<3;s++)e.fillStyle="#f4f4f2",e.fillRect(t*.7+s*20,80,17,22),e.fillStyle=s===1?"#d23a2c":"#c0563a",e.beginPath(),e.arc(t*.7+s*20+8.5,90,5.5,0,7),e.fill();qt(e,t,n,{stains:.25,streaks:.25,seed:20+i})},{rough:.35,metal:.08}),_y=()=>Oe(13028042,{rough:.35,metal:.3});function My(i,e,t,n){i.name==="local"&&(e={...e,steel:e.steelL,girder:e.girderL,deckUnder:e.deckUnderL,steelLight:e.ladderL});let{u0:r,u1:s}=i,[o,a]=vu,l=2.35,c=yt,u=(A,R,U,k,B)=>{for(let H=0;H<8;H++)de(t,e.asphalt,Mt(i,A,R,U,he=>{let _e=k(he),re=B(he);return[Te(he,0,_e+(re-_e)*H/8,c),Te(he,0,_e+(re-_e)*(H+1)/8,c)]},3))};u(r,o,2,A=>-rt(A)+.25,A=>rt(A)-.25),u(a,s,2,A=>-rt(A)+.25,A=>rt(A)-.25),u(o,a,1,A=>-rt(A)+.25,()=>-l),u(o,a,1,()=>l,A=>rt(A)-.25);for(let[A,R]of[[r+2,o-.3],[a+.3,s-2]])for(let U=0;U<4;U++)de(t,e.worn,Mt(i,A,R,2,k=>{let B=Math.max(.3,Math.min(1.7,rt(k)-2.6));return[Te(k,0,-B+B*U/2,c+.002),Te(k,0,-B+B*(U+1)/2,c+.002)]},3));for(let A of[-1,1]){de(t,e.coping,Mt(i,r,s,2,R=>[Te(R,0,A*rt(R),c),Te(R,0,A*(rt(R)-.25),c)],1)),de(t,e.white,Mt(i,r,s,2,R=>[Te(R,0,A*(rt(R)-.05),c+.003),Te(R,0,A*(rt(R)-.15),c+.003)],1)),de(t,e.edgeTile,Mt(i,r,s,2,R=>[Te(R,0,A*(rt(R)-.25),c+.003),Te(R,0,A*(rt(R)-.8),c+.003)],.6)),de(t,e.tactile,Mt(i,r,s,2,R=>[Te(R,0,A*(rt(R)-.8),c+.004),Te(R,0,A*(rt(R)-1.2),c+.004)],.4));{let R=i.cars,U=(i.berth[0]+i.berth[1])/2;for(let k=0;k<R;k++)for(let B of[-7,-2.35,2.35,7]){let V=U+(k-(R-1)/2)*20.5+B;for(let H of[-1,1]){let he=_t(i.A,i.B,V+H),_e=A*(rt(he)-1.35),re=A*(rt(he)-2.2),le=new Nt(.07,Math.abs(re-_e));le.rotateX(-Math.PI/2),le.rotateY(H*.35),de(t,e.queue,hn(le,he,0,(_e+re)/2,c+.005))}}}de(t,e.platFace,Mt(i,r,s,2,R=>[Te(R,0,A*rt(R),c),Te(R,0,A*rt(R),c-.3)],1,!0)),de(t,e.under,Mt(i,r,s,2,R=>[Te(R,0,A*rt(R),c-.3),Te(R,0,A*(rt(R)-.6),c-.3)],1)),de(t,e.under,Mt(i,r,s,2,R=>[Te(R,0,A*(rt(R)-.6),c-.3),Te(R,0,A*(rt(R)-.6),Zt)],1,!0));for(let[R,U,k]of[[.25,-.5,.05],[.38,-.62,.04],[.3,-.78,.06]])de(t,e.pipe,Mt(i,r+.5,s-.5,2,B=>[Te(B,0,A*(rt(B)-R),c+U+k),Te(B,0,A*(rt(B)-R),c+U-k)],1,!0));for(let R=r+1.8;R<s-1;R+=1.8){let U=_t(i.A,i.B,R);de(t,e.steel,We(U,.5,.04,.05,0,A*(rt(U)-.35),c-.45)),Math.round((R-r-1.8)/1.8)%2===0&&de(t,e.platFace,We(U,.26,c-.3-Zt,.26,0,A*(rt(U)-.42),(c-.3+Zt)/2))}de(t,e.trough,Mt(i,r+.5,s-.5,2,R=>[Te(R,0,A*(rt(R)+.05),Zt+.25),Te(R,0,A*(rt(R)+.4),Zt+.25)],1)),de(t,e.trough,Mt(i,r+.5,s-.5,2,R=>[Te(R,0,A*(rt(R)+.4),Zt+.25),Te(R,0,A*(rt(R)+.4),Zt)],1,!0))}for(let[A,R]of[[r,-1],[s,1]]){let U=_t(i.A,i.B,A),k=rt(U)*2;de(t,e.platFace,We(U,k,c-Zt,.3,R*.15,0,(c+Zt)/2));for(let B=-rt(U)+.2;B<=rt(U)-.2;B+=1.2)de(t,e.steelLight,We(U,.05,1.1,.05,R*-.2,B,c+.55));for(let B of[.5,1.05])de(t,e.steelLight,We(U,k-.4,.04,.04,R*-.2,0,c+B))}let p=(i.berth[0]+i.berth[1])/2,h=r+(i.name==="rapid"?10:6),f=s-4,d=A=>Math.max(1.1,Math.min(2.4,rt(A)-.95),rt(A)-1.95),y=3.45,g=i.name==="local"?.9:0,m=(A,R)=>{let U=rt(A)+.45;return c+y+.62+g+.3*Math.min(1,Math.abs(R)/U)},v=1.35,_=.4,b=[],T=[];{let A=(i.berth[0]+i.berth[1])/2;for(let R=A+Math.floor((h-A)/12)*12-6;R<f;R+=12){let U=Math.max(h,R),k=Math.min(f,R+6),B=Math.max(h,R+6),V=Math.min(f,R+12);k-U>.5&&b.push([U,k]),V-B>.5&&T.push([B,V])}}for(let A of[-1,1]){let R=(B,V,H=0)=>Te(B,0,A*V,m(B,V)+H);de(t,e.deckUnder,Mt(i,h,f,3,B=>[R(B,v),R(B,rt(B)+.45)],2)),de(t,e.roofTop,Mt(i,h,f,3,B=>[R(B,rt(B)+.45,.12),R(B,v,.12)],3)),de(t,e.fascia,Mt(i,h,f,3,B=>[R(B,rt(B)+.45,.18),R(B,rt(B)+.45,-.3)],2,!0));for(let[B,V]of b)de(t,e.skylight,Mt(i,B,V,3,H=>[R(H,v,0),R(H,v,_)],2,!0));for(let B of[V=>rt(V)-.62,V=>d(V)-.75]){de(t,e.housing,Mt(i,h+1,f-1,3,V=>[Te(V,0,A*(B(V)+.1),c+y-.1),Te(V,0,A*(B(V)-.1),c+y-.1)],1)),de(t,e.housing,Mt(i,h+1,f-1,3,V=>[Te(V,0,A*(B(V)+.1),c+y-.1),Te(V,0,A*(B(V)+.1),c+y-.02)],1,!0)),de(t,e.lamp,Mt(i,h+1,f-1,3,V=>[Te(V,0,A*(B(V)+.06),c+y-.11),Te(V,0,A*(B(V)-.06),c+y-.11)],1,"down"));for(let V=h+2;V<f-1;V+=3){let H=_t(i.A,i.B,V);de(t,e.steel,Pt(Te(H,0,A*B(H),c+y-.1),Te(H,0,A*B(H),m(H,B(H))),.012,4))}}de(t,e.blueLamp,Mt(i,h+3,f-3,3,B=>[Te(B,0,A*(v+.2),m(B,v+.2)-.4),Te(B,0,A*(v+.32),m(B,v+.32)-.4)],1,"down"));let U=B=>d(B)+.45;for(let B of[-.22,.22])de(t,e.steelLight,Mt(i,h+1,f-1,3,V=>[Te(V,0,A*(U(V)+B),c+y+.02),Te(V,0,A*(U(V)+B),c+y+.12)],1,!0));for(let B=h+1.2;B<f-1;B+=.5){let V=_t(i.A,i.B,B);de(t,e.steelLight,We(V,.44,.02,.04,0,A*U(V),c+y+.03))}let k=B=>v+1.05;for(let B of[-.25,.25])de(t,e.steelLight,Mt(i,h+1,f-1,3,V=>[Te(V,0,A*(k(V)+B),m(V,k(V))-.62),Te(V,0,A*(k(V)+B),m(V,k(V))-.52)],1,!0));for(let B=h+1.2;B<f-1;B+=.45){let V=_t(i.A,i.B,B);de(t,e.steelLight,We(V,.5,.025,.04,0,A*k(V),m(V,k(V))-.6))}for(let B of[.12,.3,.48,.66,.84,.97]){let V=H=>v+(rt(H)+.45-v)*B;de(t,e.steel,Mt(i,h,f,3,H=>[Te(H,0,A*V(H),m(H,V(H))-.01),Te(H,0,A*V(H),m(H,V(H))-.17)],2,!0)),de(t,e.steel,Mt(i,h,f,3,H=>[Te(H,0,A*(V(H)-.05),m(H,V(H))-.17),Te(H,0,A*(V(H)+.05),m(H,V(H))-.17)],2,"down"))}}for(let[A,R]of b){de(t,e.skylight,Mt(i,A,R,3,U=>[Te(U,0,-v,m(U,v)+_),Te(U,0,v,m(U,v)+_)],2)),de(t,e.skylight,Mt(i,A,R,3,U=>[Te(U,0,-v,m(U,v)+_-.01),Te(U,0,v,m(U,v)+_-.01)],2,"down"));for(let U=A+.75;U<R;U+=1.5){let k=_t(i.A,i.B,U);de(t,e.steel,Pt(Te(k,0,-v,m(k,v)+_-.04),Te(k,0,v,m(k,v)+_-.04),.025,4))}for(let U of[-.7,.7])de(t,e.steel,Mt(i,A,R,3,k=>[Te(k,0,U-.03,m(k,v)+_-.03),Te(k,0,U+.03,m(k,v)+_-.03)],2,"down"));for(let U of[A,R]){let k=_t(i.A,i.B,U);de(t,e.skylight,We(k,2*v,_,.03,0,0,m(k,v)+_/2))}}for(let[A,R]of T){de(t,e.deckUnder,Mt(i,A,R,3,U=>[Te(U,0,-v,m(U,v)),Te(U,0,v,m(U,v))],2,"down")),de(t,e.roofTop,Mt(i,A,R,3,U=>[Te(U,0,v,m(U,v)+.12),Te(U,0,-v,m(U,v)+.12)],3));for(let U of[-.6,0,.6])de(t,e.steel,Mt(i,A,R,3,k=>[Te(k,0,U,m(k,v)-.01),Te(k,0,U,m(k,v)-.15)],2,!0))}{let A=(U,k,B,V,H,he,_e,re)=>{H<B&&([B,V,H,he]=[H,he,B,V]);let le=Math.hypot(H-B,he-V),ee=new kt(le,_e,re);ee.translate(0,-_e/2,0),ee.rotateZ(Math.atan2(he-V,H-B)),de(t,U,hn(ee,k,0,(B+H)/2,(V+he)/2))},R=p;for(let U=R+Math.ceil((h+1-R)/6)*6;U<f-.5;U+=6){let k=_t(i.A,i.B,U),B=rt(k)+.45,H=Math.abs(((U-R)%12+12)%12)<.5?.62:.46;for(let he of[-1,1]){let _e=m(k,0)-.01,re=m(k,B)-.01;if(A(e.girder,k,0,_e,he*B,re,H,.025),A(e.girder,k,0,_e-H+.02,he*B,re-H+.02,.03,.28),A(e.girder,k,0,_e,he*B,re,.03,.28),de(t,e.steel,Pt(Te(k,0,he*v,m(k,v)-.02),Te(k,0,he*v,m(k,v)+_),.04,4)),U+6<f){let le=_t(i.A,i.B,U+6);de(t,e.steel,Pt(Te(k,0,he*(v+.2),m(k,v+.2)-.2),Te(le,0,he*(B-.4),m(le,B-.4)-.2),.03,4)),de(t,e.steel,Pt(Te(le,0,he*(v+.2),m(le,v+.2)-.2),Te(k,0,he*(B-.4),m(k,B-.4)-.2),.03,4))}if(U+3<f-.5){let le=_t(i.A,i.B,U+3),ee=.4,ze=Se=>m(le,Se)-.03;de(t,e.steel,Pt(Te(le,0,0,ze(0)),Te(le,0,he*B,ze(B)),.025,4)),de(t,e.steel,Pt(Te(le,0,0,ze(0)-ee),Te(le,0,he*(B-.3),ze(B-.3)-ee),.025,4));for(let Se=0;Se<8;Se++){let Ie=(B-.3)*Se/8,it=(B-.3)*(Se+1)/8;de(t,e.steel,Pt(Te(le,0,he*Ie,ze(Ie)-(Se%2?0:ee)),Te(le,0,he*it,ze(it)-(Se%2?ee:0)),.018,4))}}}de(t,e.steel,Pt(Te(k,0,-v,m(k,v)+_),Te(k,0,v,m(k,v)+_),.04,4))}}let M=12,x=Math.ceil((h+2-p)/M),S=Math.floor((f-2-p)/M),D=yy(),P=0;for(let A=x;A<=S;A++){let R=p+A*M;if(R>o-1&&R<a+1)continue;let U=_t(i.A,i.B,R),k=d(U),B=rt(U)+.45;for(let V of[-1,1]){let H=V*k;if(de(t,e.column,We(U,.3,y,.3,0,H,c+y/2)),de(t,e.stripes,We(U,.32,.62,.32,0,H,c+2.55)),de(t,e.orange,We(U,.32,.38,.32,0,H,c+.55)),de(t,e.steelLight,We(U,.5,.12,.5,0,H,c+.06)),Yi(...pr(U,0,H,.3,.3),c-.5,c+3),P%2===0&&de(t,D,hn(new Nt(.26,.39),U,.16,H,c+1.85,0)),P%3===1){let he=new tn(.28,.28,.05,20);he.rotateX(Math.PI/2),de(t,e.mirror,hn(he,U,-.2,H+V*.05,c+2.95)),de(t,e.steelLight,We(U,.04,.04,.25,-.08,H,c+2.95))}P++}for(let V of[-1,1])de(t,e.steel,Pt(Te(U,0,V*k,c+y-.5),Te(U,0,V*(k-1.1),m(U,k-1.1)-.55),.05,4)),de(t,e.steel,Pt(Te(U,0,V*k,c+y-.5),Te(U,0,V*(k+1.1),m(U,k+1.1)-.55),.05,4));de(t,e.steel,Pt(Te(U,0,-k,c+y),Te(U,0,k,c+y),.08,4))}for(let A of[-1,1])de(t,e.girder,Mt(i,h,f,3,R=>[Te(R,0,A*d(R),m(R,d(R))),Te(R,0,A*d(R),c+y-.12)],2,!0)),de(t,e.girder,Mt(i,h,f,3,R=>[Te(R,0,A*(d(R)-.12),c+y-.12),Te(R,0,A*(d(R)+.12),c+y-.12)],2,"down"));for(let A of[-1,1])de(t,e.steel,Mt(i,h,f,3,R=>[Te(R,0,A*.12,m(R,0)+_-.05),Te(R,0,A*.12,m(R,0)-.35)],2,!0));de(t,e.steel,Mt(i,h,f,3,A=>[Te(A,0,-.12,m(A,0)-.35),Te(A,0,.12,m(A,0)-.35)],2,"down")),wy(i,e,t),Ay(i,e,t);let L=Yt(i.name.length*7);for(let A of[p-58,p+30,p+54,...i.name==="rapid"?[p-112,p-136]:[]]){if(A<h+4||A>f-4||A>o-6&&A<a+6)continue;let R=_t(i.A,i.B,A);for(let U of[-1,1]){for(let k=0;k<4;k++){let B=-1.35+k*.9;de(t,e.bench,We(R,.42,.05,.46,B,U*.42,c+.43)),de(t,e.bench,We(R,.06,.42,.46,B,U*.18,c+.66))}de(t,e.benchFrame,We(R,.05,.42,3.6,0,U*.42,c+.21)),Yi(...pr(R,0,U*.42,.9,3.6),c-.5,c+1)}}{let A=i.name==="rapid"?p-64:p+18,R=_t(i.A,i.B,A);de(t,e.room,We(R,2.4,3.4,5.2,0,0,c+1.7)),de(t,e.black,We(R,.9,2,.03,-0,0,c+1).translate(0,0,0)),de(t,e.steelLight,We(R,2.6,.12,5.4,0,0,c+3.46)),Yi(...pr(R,0,0,2.5,5.3),c-.5,c+3);let U=i.name==="rapid"?-1:1,k=hn(new kt(.95,1.83,.75),R,U*4.2,-.6,c+.92,Math.PI/2);de(t,e.vend,k),de(t,e.vend,hn(new kt(.95,1.83,.75),R,U*5.2,-.6,c+.92,Math.PI/2)),Yi(...pr(R,U*4.7,-.6,.8,2),c-.5,c+2)}if(i.name==="local")for(let[A,R]of[[-150,8.4],[-126,10.8],[-104,7.2]]){let U=_t(i.A,i.B,A+R/2),k=Math.min(2.6,2*(rt(U)-1.45)),B=2.55;if(!(k<1.2)){de(t,e.pdGlass,We(U,k-.06,B-1.05,R-.06,0,0,c+.95+(B-1.05)/2)),de(t,e.pdGrey,We(U,k-.08,.9,R-.08,0,0,c+.5));for(let V=-R/2;V<=R/2+.01;V+=R/Math.round(R/1.2))for(let H of[-1,1])de(t,e.alu,We(U,.07,B,.07,V,H*k/2,c+B/2));for(let V of[-R/2,R/2])de(t,e.alu,We(U,k,B,.07,V,0,c+B/2));for(let V of[-1,1])for(let H of[.05,.95,B-.05])de(t,e.alu,We(U,.08,.08,R,0,V*k/2,c+H));de(t,e.white,We(U,k+.2,.14,R+.2,0,0,c+B+.07)),de(t,e.bench,We(U,.42,.05,R-1.2,0,0,c+.43)),Yi(...pr(U,0,0,k+.1,R+.1),c-.5,c+3);for(let V of[0,1]){let H=_t(i.A,i.B,A-.7),he=(V?.5:-.5)*Math.min(1,k/2);de(t,e.vend,hn(new kt(.95,1.83,.75),H,-.1,he,c+.92,-Math.PI/2))}Yi(...pr(_t(i.A,i.B,A-.7),0,0,k,1),c-.5,c+2)}}{let A=a+7,R=_t(i.A,i.B,A);de(t,e.alu,We(R,2.2,3.6,2.4,0,0,c+1.8)),de(t,e.glass,We(R,1.9,2.6,2.42,0,0,c+1.6)),de(t,e.steelLight,We(R,2.4,.25,2.6,0,0,c+3.7)),Yi(...pr(R,0,0,2.3,2.5),c-.5,c+3)}let F=[a+16,o-22,i.name==="rapid"?p-48:p-56,...i.name==="rapid"?[p-118]:[]].filter(A=>A>h+3&&A<f-3),N=xy(i);for(let A of F){let R=_t(i.A,i.B,A);de(t,e.black,We(R,1.42,.44,.08,0,0,c+2.62));for(let U of[1,-1])de(t,N,hn(new Nt(1.36,.42),R,U*.045,0,c+2.62,U>0?0:Math.PI));for(let U of[-.55,.55])de(t,e.steelLight,Pt(Te(R,0,U,c+2.84),Te(R,0,U,m(R,U)-.02),.015,4))}for(let[A,R,U]of[[-1,i.tracks[0],i.dest[0]],[1,i.tracks[1],i.dest[1]]]){let k=gy(i,R,U);for(let H of F){let he=_t(i.A,i.B,H),_e=A*d(he),re=c+2.7;de(t,e.black,We(he,3.55,1.26,.2,0,_e,re)),de(t,k,hn(new Nt(3.44,1.18),he,.105,_e,re,0)),de(t,k,hn(new Nt(3.44,1.18),he,-.105,_e,re,Math.PI));for(let le of[-1.4,1.4])de(t,e.steelLight,Pt(Te(he,0,_e+le,re+.63),Te(he,0,_e+le,c+y-.12),.025,4))}let B=vy(i,R);for(let H=p-100;H<f-4;H+=24){if(H<h+4||H>o-3&&H<a+3)continue;let he=_t(i.A,i.B,H),_e=A*(rt(he)-.95);de(t,e.black,We(he,.5,.62,.05,0,_e,c+2.72));for(let re of[1,-1])de(t,B,hn(new Nt(.46,.58),he,re*.03,_e,c+2.72,re>0?0:Math.PI));de(t,e.steelLight,Pt(Te(he,0,_e,c+3.03),Te(he,0,_e,m(he,Math.abs(_e))-.02),.015,4))}let V=my(i,A<0?1:-1);for(let H of[p-48,p+42,...i.name==="rapid"?[p-110]:[]]){let he=_t(i.A,i.B,H),_e=A*(rt(he)-1.75);de(t,e.black,We(he,.08,.72,2,0,_e,c+2.6)),de(t,V,hn(new Nt(1.94,.62),he,0,_e+A*.045,c+2.6,A<0?Math.PI/2:-Math.PI/2));for(let re of[-.8,.8])de(t,e.steelLight,Pt(Te(he,re,_e,c+2.95),Te(he,re,_e,c+y),.02,4))}}let E=i.doors==="panel"?.75:.7;for(let A=r+.3;A<s-.3;A+=4){let R=A,U=Math.min(s-.3,A+4),k=_t(i.A,i.B,(R+U)/2),B=rt(k)-E,V=Sn(k.x,k.z),H=he=>V.v+he*(k.nx*Sy()+k.nz*Ty());if(U>o&&R<a){Ai(H(-B),R,H(-l-.15),U,c),Ai(H(l+.15),R,H(B),U,c),U>a&&Ai(H(-l-.15),Math.max(R,a-.85),H(l+.15),U,c),R<o&&Ai(H(-l-.15),R,H(l+.15),o,c);continue}Ai(H(-B),R,H(B),U,c)}}var Sy=()=>Pn.x,Ty=()=>Pn.z;function pr(i,e,t,n,r){let s=Te(i,e,t,0),o=Sn(s.x,s.z);return[o.v-n/2,o.u-r/2,o.v+n/2,o.u+r/2]}function wy(i,e,t){let n=(i.berth[0]+i.berth[1])/2,r=i.cars,s=[-7,-2.35,2.35,7],o=2.8,a=[];for(let h=0;h<r;h++)for(let f of s)a.push(n+(h-(r-1)/2)*20.5+f);let l=new Map,c=h=>{let f=Math.max(1,Math.min(r,Math.round((h-n)/20.5+(r-1)/2)+1)),d=l.get(f);return d||(d=by(f),l.set(f,d)),d},u=_y(),p=(h,f,d,y,g,m)=>{let v=_t(i.A,i.B,(h+f)/2),_=f-h,b=g-y,T=yt+(y+g)/2,M=_*.56,x=b*.5,S=yt+y+b*.6;de(t,u,We(v,m,b,(_-M)/2,-(_+M)/4,d,T)),de(t,u,We(v,m,b,(_-M)/2,(_+M)/4,d,T)),de(t,u,We(v,m,S-x/2-yt-y,M,0,d,yt+y+(S-x/2-yt-y)/2)),de(t,u,We(v,m,yt+g-(S+x/2),M,0,d,(S+x/2+yt+g)/2)),de(t,e.black,We(v,m+.004,.025,M,0,d,S+x/2)),de(t,e.black,We(v,m+.004,.025,M,0,d,S-x/2)),de(t,e.black,We(v,m+.004,x,.025,-M/2,d,S)),de(t,e.black,We(v,m+.004,x,.025,M/2,d,S)),de(t,e.pdGlass,We(v,.012,x,M,0,d,S))};for(let h of[-1,1]){let f=y=>h*(rt(y)-.42);for(let y of a){let g=_t(i.A,i.B,y),m=f(g);if(i.doors==="panel"){for(let v of[-.7,.7])p(y+v-.68,y+v+.68,m,.04,1.24,.04);de(t,e.black,We(g,.05,1.2,.02,0,m,yt+.64))}else for(let v of[-.7,.7]){for(let _ of[.2,.62,1.04,1.28])de(t,e.alu,We(g,.04,.04,1.34,v,m,yt+_));for(let _ of[-.66,.66])de(t,e.alu,We(g,.045,1.1,.045,v+_,m,yt+.73))}}let d=[i.u0+1.5,...a.flatMap(y=>[y-o/2,y+o/2]),i.u1-1.5];for(let y=0;y+1<d.length;y+=2){let g=d[y],m=d[y+1];if(!(m-g<.3))if(i.doors==="panel"){let v=m-g>3.6?[[g,g+1.55],[m-1.55,m]]:[[g,m]];for(let[_,b]of v){let T=_t(i.A,i.B,(_+b)/2),M=f(T),x=c((_+b)/2);de(t,e.pdWhite,We(T,.34,1.3,b-_,0,M,yt+.65));for(let S of[-1,1])de(t,x,hn(new Nt(b-_,1.28),T,0,M+S*.172,yt+.65,S>0?Math.PI/2:-Math.PI/2));de(t,e.pdCap,We(T,.37,.04,b-_+.02,0,M,yt+1.32));for(let S of[-(b-_)/2+.3,(b-_)/2-.3]){let D=M+h*.185;de(t,e.pdWhite,We(T,.04,.42,.07,S,D,yt+.86)),de(t,e.pdWhite,We(T,.04,.07,.26,S+Math.sign(S)*-.1,D,yt+1.04))}de(t,e.black,We(T,.35,.05,b-_-.02,0,M,yt+.025))}if(m-g>3.6)for(let _=g+1.55;_<m-1.55-.05;_+=2.2){let b=Math.min(m-1.55,_+2.2),T=_t(i.A,i.B,(_+b)/2),M=f(T);p(_+.02,b-.02,M,.06,1.24,.07)}}else{let v=_t(i.A,i.B,g),_=_t(i.A,i.B,m);for(let[T,M]of[[v,0],[_,0]])de(t,e.alu,We(T,.14,1.38,.14,M,f(T),yt+.69));let b=Math.max(1,Math.round((m-g)/2));for(let T=0;T<b;T++){let M=g+(m-g)*T/b,x=g+(m-g)*(T+1)/b,S=_t(i.A,i.B,(M+x)/2),D=f(S);for(let P of[.25,.7,1.15])de(t,e.alu,We(S,.04,.04,x-M,0,D,yt+P));de(t,e.pdGrey,We(S,.1,.06,x-M,0,D,yt+1.36)),T>0&&de(t,e.alu,We(S,.06,1.34,.06,-(x-M)/2,D,yt+.67))}}}}}function Ay(i,e,t){let[n,r]=vu,s=2.35,o=_t(i.A,i.B,(n+r)/2),a=r-n,l=yt-In,c=Math.round(l/.165),u=a-1.6,p=u/c;for(let _=0;_<c;_++){let b=a/2-.8-(_+.5)*p,T=yt-(_+1)*(l/c);de(t,e.stairStep,We(o,s+.8,l/c,p,b,(-s+.8)/2,T+l/c/2)),de(t,e.nosing,We(o,s+.8,.012,.05,b+p/2-.03,(-s+.8)/2,T+l/c+.006))}{let _=a/2-.8,b=_-u,T=Te(o,_,1.6,yt),M=Te(o,b,1.6,In),x=new kt(1.25,.4,Math.hypot(u,l));x.rotateX(Math.atan2(l,u));let S=hn(x,o,(_+b)/2,1.6,(yt+In)/2);de(t,e.escal,S);for(let D of[.95,2.25]){let P=new kt(.03,.9,Math.hypot(u,l));P.rotateX(Math.atan2(l,u)),de(t,e.glassRail,hn(P,o,(_+b)/2,D,(yt+In)/2+.6))}}for(let _ of[-1,1])de(t,e.platFace,We(o,.2,yt-In+1.2,a,0,_*(s+.1),(yt+In)/2-.6)),de(t,e.glassRail,We(o,.03,1,a,0,_*(s+.05),yt+.55)),de(t,e.alu,We(o,.06,.06,a,0,_*(s+.05),yt+1.08));de(t,e.glassRail,We(o,s*2,1,.03,-a/2,0,yt+.55)),de(t,e.alu,We(o,s*2,.06,.06,-a/2,0,yt+1.08));let h=_t(i.A,i.B,n-6);de(t,e.tile,We(h,14,.1,26,0,0,In-.05)),de(t,e.ceiling,We(h,14,.1,26,0,0,Zt-1.3));for(let _ of[-1,1])de(t,e.ceiling,We(h,.2,Zt-1.3-In,26,0,_*7,(Zt-1.3+In)/2));de(t,e.ceiling,We(h,14,Zt-1.3-In,.2,-13,0,(Zt-1.3+In)/2));for(let _=-10;_<=10;_+=4)for(let b of[-4,0,4]){let T=new tn(.3,.3,.04,16);de(t,e.lamp,hn(T,h,_,b,Zt-1.37))}let f=Sn(o.x,o.z),d=f.v+(-s+.1)*fd(o),y=f.v+.7*fd(o),g=f.u+(a/2-.8)*dd(o),m=f.u+(a/2-.8-u)*dd(o);Zf(Math.min(d,y),Math.max(d,y),g,m,yt,In);let v=Sn(h.x,h.z);Ai(v.v-6.5,v.u-12.5,v.v+6.5,m+.5,In)}var fd=i=>i.nx*Pn.x+i.nz*Pn.z,dd=i=>i.dx*pd().x+i.dz*pd().z,pd=()=>Jt;function md(i){let e=new Dt,t=new Map,n=py(),[r,s,o,a]=i.tracks,l=[{name:"local",A:r,B:s,u0:td,u1:Ci[1],berth:[Ci[0],Ci[1]],doors:"smart",cars:10,color:"#f2c51c",code:"JB",num:"25",prev:["\u3072\u3089\u3044","Hirai"],next:["\u3053\u3044\u308F","Koiwa"],tracks:[1,2],dest:["\u79CB\u8449\u539F\u30FB\u65B0\u5BBF\u65B9\u9762","\u5C0F\u5CA9\u30FB\u8239\u6A4B\u30FB\u5343\u8449\u65B9\u9762"]},{name:"rapid",A:o,B:a,u0:ti[0],u1:ti[1],berth:[ti[0],ti[1]],doors:"panel",cars:15,color:"#1f4fa8",code:"JO",num:"23",prev:["\u304D\u3093\u3057\u3061\u3087\u3046","Kinshich\u014D"],next:["\u3044\u3061\u304B\u308F","Ichikawa"],tracks:[3,4],dest:["\u9326\u7CF8\u753A\u30FB\u6771\u4EAC\u30FB\u6A2A\u6D5C\u65B9\u9762","\u8239\u6A4B\u30FB\u6D25\u7530\u6CBC\u30FB\u5343\u8449\u65B9\u9762"]}];for(let c of l)My(c,n,t,e);return Fl(e,t),e.traverse(c=>{c instanceof ft&&(c.castShadow=!0,c.receiveShadow=!0)}),e}var wu=["flats","office","tile","panel","old","hotel","grid","band"],gd={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Ey={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},je=512,Be=je/4;function xd(i,e){let t=document.createElement("canvas");t.width=t.height=je;let n=document.createElement("canvas");n.width=n.height=je;let r=t.getContext("2d"),s=n.getContext("2d"),o=Yt(e);s.fillStyle="#fff",s.fillRect(0,0,je,je);let a=(d,y,g,m)=>{let v=o(),_=r.createLinearGradient(0,y,0,y+m);_.addColorStop(0,`rgb(${120+v*30|0},${130+v*30|0},${140+v*28|0})`),_.addColorStop(1,`rgb(${92+v*26|0},${100+v*26|0},${108+v*24|0})`),r.fillStyle=_,r.fillRect(d,y,g,m),o()<.4&&(r.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,r.fillRect(d,y,g,m*(.15+o()*.5))),s.fillStyle="#000",s.fillRect(d,y,g,m)},l=(d,y,g,m,v)=>{r.fillStyle=v,r.fillRect(d,y,g,m),s.fillStyle="#fff",s.fillRect(d,y,g,m)},c=(d,y)=>{for(let g=0;g<d;g++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*y})`,r.fillRect(o()*je,o()*je,2,2)},u=o()<.5?"#b4b8bb":"#8a8e90";if(i==="flats"){r.fillStyle="#ebe8e1",r.fillRect(0,0,je,je),c(1200,.03);let d=e%2===0;for(let y=0;y<4;y++){let g=y*Be;r.fillStyle="#7d8288",r.fillRect(0,g+8,je,Be-44);for(let m=0;m<4;m++){let v=m*Be;a(v+12,g+14,Be-24,Be-62),l(v+Be/2-2,g+14,4,Be-62,u),l(v+12,g+12,Be-24,3,u),l(v,g+8,7,Be-40,"#d9d6ce")}if(d){r.fillStyle="rgba(168,184,196,.85)",r.fillRect(0,g+Be-38,je,32);for(let m=0;m<8;m++)r.fillStyle="#c8ccd0",r.fillRect(m*Be/2,g+Be-38,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,g+Be-40,je,4)}else{r.fillStyle="#f2f0ea",r.fillRect(0,g+Be-38,je,32),r.fillStyle="rgba(0,0,0,.06)";for(let m=0;m<4;m++)r.fillRect(m*Be,g+Be-38,1.5,32)}r.fillStyle="rgba(0,0,0,.2)",r.fillRect(0,g+Be-38,je,3),r.fillStyle="rgba(0,0,0,.28)",r.fillRect(0,g+Be-5,je,5);for(let m=0;m<4;m++)o()<.5&&(r.fillStyle="#d2d0c8",r.fillRect(m*Be+Be-48,g+Be-60,34,22),r.fillStyle="#9a9892",r.fillRect(m*Be+Be-44,g+Be-56,14,14))}}else if(i==="office"){r.fillStyle="#e2e0da",r.fillRect(0,0,je,je),c(1e3,.03);for(let d=0;d<4;d++){let y=d*Be,g=y+Be*.3,m=Be*.5;for(let v=0;v<16;v++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(v*Be/4,y,1.5,g-y-4),r.fillRect(v*Be/4,g+m+4,1.5,y+Be-g-m-4);l(0,g-4,je,m+8,u);for(let v=0;v<8;v++)a(v*Be/2+3,g+2,Be/2-6,m-4);r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,g-4,je,4),r.fillStyle="rgba(255,255,255,.3)",r.fillRect(0,g+m+4,je,3)}}else if(i==="tile"){r.fillStyle="#d6ccba",r.fillRect(0,0,je,je);for(let d=0;d<je;d+=4)r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,d,je,1);for(let d=0;d<je;d+=4)for(let y=d/4%2*5;y<je;y+=10)r.fillStyle="rgba(0,0,0,.035)",r.fillRect(y,d,1,4);for(let d=0;d<3e3;d++){let y=o();r.fillStyle=`rgba(${y<.5?"90,70,50":"255,250,240"},${o()*.06})`,r.fillRect(o()*je,(o()*je/4|0)*4,9,3)}for(let d=0;d<4;d++){let y=d*Be,g=y+Be*.26,m=Be*.5;for(let v=0;v<4;v++){let _=Be*.7,b=v*Be+(Be-_)/2;l(b-4,g-4,_+8,m+8,u),a(b,g,_/2-2,m*.78),a(b+_/2+2,g,_/2-2,m*.78),a(b,g+m*.82,_,m*.18),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(b,g,_,5),r.fillStyle="#c8bca6",r.fillRect(b-8,g+m+4,_+16,6)}}}else if(i==="panel"){r.fillStyle="#e4e2e6",r.fillRect(0,0,je,je),c(1500,.035);for(let d=0;d<je;d+=Be/2)r.fillStyle="rgba(0,0,0,.09)",r.fillRect(d,0,1.5,je);for(let d=0;d<je;d+=Be/2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(0,d,je,1.5);for(let d=0;d<4;d++){let y=d*Be;for(let g=0;g<4;g++){let m=1+(o()<.6?1:0);for(let v=0;v<m;v++){let _=Be*(.14+o()*.06),b=g*Be+Be*(m===1?.43:.18+v*.46)+(o()-.5)*6,T=y+Be*.16,M=Be*.68;l(b-3,T-3,_+6,M+6,u),a(b,T,_,M),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(b,T,_,6)}}}}else if(i==="old"){r.fillStyle="#d8d2c6",r.fillRect(0,0,je,je),c(2500,.05);for(let d=0;d<4;d++){let y=d*Be;for(let g=0;g<4;g++){if(o()<.08)continue;let m=Be*(.5+o()*.15),v=g*Be+(Be-m)/2,_=y+Be*.24,b=Be*.48;if(l(v-4,_-4,m+8,b+8,u),a(v,_,m/2-1.5,b),a(v+m/2+1.5,_,m/2-1.5,b),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(v,_,m,b*.14),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(v-6,_+b+4,m+12,4),o()<.35&&(r.fillStyle="#c4c3bd",r.fillRect(v+m+8,_+b*.55,30,20),r.fillStyle="#8a8985",r.fillRect(v+m+10,_+b*.55+4,12,12)),o()<.35){let T=r.createLinearGradient(0,_+b,0,_+b+44);T.addColorStop(0,"rgba(70,66,60,.16)"),T.addColorStop(1,"rgba(70,66,60,0)"),r.fillStyle=T,r.fillRect(v+o()*m,_+b+8,2.5,44)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,y+Be-5,je,5)}}else if(i==="hotel"){r.fillStyle="#f0efea",r.fillRect(0,0,je,je),c(900,.025);for(let d=0;d<4;d++){let y=d*Be;for(let g=0;g<4;g++){let m=Be*.42,v=g*Be+(Be-m)/2,_=y+Be*.3,b=Be*.42;l(v-3,_-3,m+6,b+6,"#c0c2c4"),a(v,_,m,b),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(v,_,m,5),r.fillRect(v,_,4,b)}}for(let d=0;d<=4;d+=2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(d*Be-3,0,6,je)}else if(i==="grid"){r.fillStyle="#d4d6d8",r.fillRect(0,0,je,je),c(1200,.04);for(let d=0;d<4;d++)for(let y=0;y<4;y++){let g=y*Be,m=d*Be;a(g+16,m+14,Be-32,Be-40),l(g+Be/2-2,m+14,4,Be-40,"#6a6e72"),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(g+16,m+14,Be-32,6),r.fillRect(g+16,m+14,5,Be-40),r.fillStyle="rgba(255,255,255,.15)",r.fillRect(g+12,m+Be-26,Be-24,4)}}else{r.fillStyle="#eeeeec",r.fillRect(0,0,je,je),c(800,.025);for(let d=0;d<4;d++){let y=d*Be,g=y+Be*.22,m=Be*.6;for(let v=0;v<12;v++)a(v*je/12+2,g,je/12-4,m);for(let v=0;v<=12;v++)l(v*je/12-2,g,4,m,"#9ea4a8");r.fillStyle="rgba(0,0,0,.3)",r.fillRect(0,g,je,8),r.fillStyle="#f6f6f4",r.fillRect(0,y+Be-14,je,10),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,y+Be-4,je,4)}}qt(r,je,je,{streaks:i==="old"?.25:i==="tile"?.12:.05,stains:i==="old"?.15:.03,cracks:0,seed:e+3});let p=r.getImageData(0,0,je,je),h=s.getImageData(0,0,je,je).data;for(let d=0;d<je*je;d++)p.data[d*4+3]=128+(h[d*4]>>1);r.putImageData(p,0,0);let f=new Rn(t);return f.colorSpace=Lt,f.wrapS=f.wrapT=Wt,f.anisotropy=8,f.name="win:"+i+e,f.premultiplyAlpha=!1,f}function vd(i){let e=Ey[i];return{winBays:4,winStoreys:4,winLit:e.lit,winBlind:e.blind,winDepth:e.depth}}var yd=21,Zi=(i,e)=>{let t=i*Jt.x+e*Jt.z;return[t*Jt.x+yd*Jt.z-i,t*Jt.z-yd*Jt.x-e]};function bd(i){let e=0;for(let t=0;t<i.length-1;t++)e+=i[t][0]*i[t+1][1]-i[t+1][0]*i[t][1];return e/2}var Pe=(i,e,t=0)=>Math.abs(Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453)%1;function Au(i,e,t,n,r){let s=i.slice(0,-1),o=[],a=l=>(l[0]-e)*n+(l[1]-t)*r;for(let l=0;l<s.length;l++){let c=s[l],u=s[(l+1)%s.length],p=a(c),h=a(u);if(p>=0&&o.push(c),p>=0!=h>=0){let f=p/(p-h);o.push([c[0]+(u[0]-c[0])*f,c[1]+(u[1]-c[1])*f])}}return o.length<3?null:(o.push(o[0]),o)}function Ry(i,e){let t=i.g,n=1e9,r=-1e9;for(let u of t){let p=u[0]*e.tx+u[1]*e.tz;n=Math.min(n,p),r=Math.max(r,p)}if(r-n<8.5)return[i];let s=(()=>{let u=7,p=i.key??String(i.id);for(let h=0;h<p.length;h++)u=u*31+p.charCodeAt(h)|0;return u})(),o=[n],a=n,l=0;for(;;){let u=4.5+3*Pe(s*.013,l++,140);if(a+u>r-4)break;a+=u,o.push(a)}o.push(r);let c=[];for(let u=0;u<o.length-1;u++){let p=t;if(p=Au(p,e.tx*o[u],e.tz*o[u],e.tx,e.tz),!p||(p=Au(p,e.tx*o[u+1],e.tz*o[u+1],-e.tx,-e.tz),!p))continue;let h=Pe(s*.017,u,141),f=3.05,d=i.h??10,y=Math.max(6.6,Math.min(d+3.2,d+(h<.3?-f:h<.75?0:h<.92?f:-2*f)));c.push({...i,key:(i.key??"o"+i.id)+"#"+u,g:p,h:y})}return c}var Cy=["\u30AB\u30E9\u30AA\u30B1","\u5C45\u9152\u5C4B","\u6B6F\u79D1","\u4E0D\u52D5\u7523","\u713C\u8089","\u5B66\u7FD2\u587E","\u6574\u9AA8\u9662","\u30E9\u30FC\u30E1\u30F3"];function Py(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d"),t=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let s=0;s<8;s++){let o=s*64;e.fillStyle=t[s],e.fillRect(o+3,2,58,508),e.strokeStyle="rgba(0,0,0,.4)",e.lineWidth=3,e.strokeRect(o+4,3,56,506);let a=s===0||s===5||s===3?s===3?"#b8312a":"#c02a22":"#f8f6ee";e.fillStyle=a,e.textAlign="center",e.font=`700 46px ${vt}`;let l=[...Cy[s]],c=Math.min(62,470/l.length);l.forEach((u,p)=>e.fillText(u,o+32,52+p*c))}let n=new Rn(i);n.colorSpace=Lt;let r=new $t({map:n,roughness:.6,side:en,emissive:new ke(16777215),emissiveMap:n,emissiveIntensity:.22});return r.userData.weather=.1,r}var Iy=["\u30AB\u30E9\u30AA\u30B1 2F","\u5C45\u9152\u5C4B 3F","\u6B6F\u79D1\u30AF\u30EA\u30CB\u30C3\u30AF","\u82F1\u4F1A\u8A71","\u6574\u4F53\u30FB\u30DE\u30C3\u30B5\u30FC\u30B8","\u713C\u8089","\u4E0D\u52D5\u7523","\u30D1\u30FC\u30AD\u30F3\u30B0"];function _d(i=1,e=.22){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),r=["#c02a22","#f4f2ea","#1f4f8a","#e8c330","#2f6a3c","#d8641f","#f4f2ea","#2a62b8"];for(let a=0;a<8;a++){let l=a*64;n.fillStyle=r[a],n.fillRect(2,l+3,508,58),n.strokeStyle="rgba(0,0,0,.35)",n.lineWidth=3,n.strokeRect(3,l+4,506,56),n.fillStyle=a===1||a===6||a===3?"#c02a22":"#f8f6ee",n.font=`700 44px ${vt}`,n.textAlign="center",n.fillText(Iy[a],256,l+48)}let s=new Rn(t);s.colorSpace=Lt;let o=new $t({map:s,color:new ke(i,i,i),roughness:.55,side:en,emissive:new ke(16777215),emissiveMap:s,emissiveIntensity:e});return o.userData.weather=.08,o}function Ly(){let t=document.createElement("canvas");t.width=512,t.height=384;let n=t.getContext("2d"),r=Yt(303),s=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=c=>(2-c)*128;{let c=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let p=u*128,h=s[Math.floor(r()*s.length)];n.fillStyle=h,n.fillRect(p+2,c+2,124,22),n.fillStyle=h==="#f2f0ea"||h==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let d=0;d<5+r()*4;d++)n.fillRect(p+10+d*12+r()*3,c+7,8,3),n.fillRect(p+12+d*12,c+9+r()*4,3,8);let f=n.createLinearGradient(0,c+30,0,c+128);f.addColorStop(0,"#8c867a"),f.addColorStop(1,"#5a564e"),n.fillStyle=f,n.fillRect(p+6,c+34,116,90);for(let d=0;d<14;d++)n.fillStyle=`hsl(${r()*360|0},${30+r()*40|0}%,${45+r()*30|0}%)`,n.fillRect(p+10+r()*100,c+60+r()*50,6+r()*10,8+r()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(p+6,c+34,116,5),r()<.5){n.fillStyle=h;for(let d=0;d<8;d++)n.fillStyle=d%2?h:"#f2f0ea",n.fillRect(p+6+d*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(p+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(p+8,c+36,40,86)}}{let c=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let p=u*64,h=n.createLinearGradient(0,c+10,0,c+128);h.addColorStop(0,"#5a5e60"),h.addColorStop(.5,"#8a8274"),h.addColorStop(1,"#4a4844"),n.fillStyle=h,n.fillRect(p+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(p+3,c+10,58,6),r()<.5&&(n.fillStyle=`rgba(${180+r()*60|0},${170+r()*50|0},${150+r()*40|0},.5)`,n.fillRect(p+8+r()*20,c+70+r()*20,20+r()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(p+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let p=u*128,h=r();if(h<.5){n.fillStyle="#a8aaac",n.fillRect(p+6,c+20,116,108);for(let f=c+20;f<c+128;f+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(p+6,f,116,1.5)}else if(h<.8)n.fillStyle="#3a3c3e",n.fillRect(p+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(p+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(p+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(p+33,c+44,28,40);for(let f=0;f<6;f++)n.fillStyle=`hsl(${r()*360|0},60%,55%)`,n.fillRect(p+35+f%3*8,c+48+Math.floor(f/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(p,c+12,128,4)}}let a=new Rn(t);a.colorSpace=Lt,a.wrapS=Wt,a.anisotropy=8;let l=new $t({map:a,roughness:.3,metalness:.05,emissive:new ke(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function Dy(i,e){let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d"),s=Yt(e),o=512,a=512,l=a/4,c=()=>{let p=s();return p<.2?`rgb(${160+s()*25|0},${166+s()*25|0},${172+s()*25|0})`:`rgb(${108+p*30|0},${116+p*30|0},${124+p*30|0})`};if(i==="glass"){r.fillStyle="#38434b",r.fillRect(0,0,o,a);for(let p=0;p<4;p++)for(let h=0;h<8;h++){let f=h*o/8,d=p*l,y=s();r.fillStyle=`rgb(${52+y*8|0},${63+y*8|0},${72+y*9|0})`,r.fillRect(f+2,d+3,o/8-4,l-6),s()<.015&&(r.fillStyle="rgba(120,124,120,.25)",r.fillRect(f+2,d+3,o/8-4,(l-6)*(.3+s()*.5)))}for(let p=0;p<4;p++)r.fillStyle="rgb(112,122,128)",r.fillRect(0,p*l+l-9,o,7);for(let p=0;p<=8;p++)r.fillStyle="rgba(150,158,164,.5)",r.fillRect(p*o/8-1,0,2,a)}else if(i==="wood"){let p=e%3===0;if(r.fillStyle="#ddd6c8",r.fillRect(0,0,o,a),p)for(let h=0;h<o;h+=6)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(h,0,2,a),r.fillStyle="rgba(255,255,255,.08)",r.fillRect(h+3,0,1,a);else for(let h=0;h<2500;h++)r.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.06})`,r.fillRect(s()*o,s()*a,3,3);for(let h=0;h<4;h++){let f=h*l;for(let d=0;d<4;d++){let y=d*o/4,g=s();if(g<.35){let m=o/4*.6,v=y+(o/4-m)/2,_=f+l*.3,b=l*.35;r.fillStyle="#b4b6b4",r.fillRect(v-3,_-3,m+6,b+6),r.fillStyle=s()<.5?"#c8ccc8":"#8e969c",r.fillRect(v,_,m,b),r.fillStyle="#a2a4a2",r.fillRect(v+m/2-1.5,_,3,b);for(let M=v+6;M<v+m;M+=8)r.fillStyle="rgba(90,90,88,.5)",r.fillRect(M,_,1.5,b);let T=r.createLinearGradient(0,_+b,0,_+b+50);T.addColorStop(0,"rgba(60,56,50,.22)"),T.addColorStop(1,"rgba(60,56,50,0)"),r.fillStyle=T,r.fillRect(v+s()*m,_+b+4,3,50)}else if(g<.6){let m=o/4*.7,v=y+(o/4-m)/2,_=f+l*.12,b=l*.72;r.fillStyle="#a8aaa8",r.fillRect(v-3,_-3,m+6,b+6),r.fillStyle="#6e767c",r.fillRect(v,_,m,b),s()<.6&&(r.fillStyle="rgba(225,220,205,.85)",r.fillRect(v,_,m*.5,b)),r.fillStyle="#9a9c9a",r.fillRect(v+m/2-1.5,_,3,b)}else g<.7&&(r.fillStyle="#8a8c8a",r.fillRect(y+o/8-8,f+l*.3,16,16))}r.fillStyle="rgba(50,46,40,.18)",r.fillRect(0,f+l-4,o,4)}qt(r,o,a,{streaks:.35,stains:.22,cracks:p?0:.15,seed:e+3})}else{let p=i==="tile"?"#d8cfbe":i==="old"?"#d2ccbf":i==="flats"?"#e6e3dc":"#dcd9d2";if(r.fillStyle=p,r.fillRect(0,0,o,a),i==="tile"||i==="old")for(let h=0;h<a;h+=6)r.fillStyle="rgba(0,0,0,.05)",r.fillRect(0,h,o,1);for(let h=0;h<1500;h++)r.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.025})`,r.fillRect(s()*o,s()*a,2,2);for(let h=0;h<4;h++){let f=h*l;if(i==="flats"){r.fillStyle="#8c9196",r.fillRect(0,f+6,o,l-40);for(let d=0;d<4;d++){let y=d*o/4;r.fillStyle=c(),r.fillRect(y+14,f+12,o/4-28,l-56),r.fillStyle="rgba(230,230,225,.8)",r.fillRect(y+o/8-2,f+12,4,l-56),s()<.35&&(r.fillStyle="rgba(235,230,215,.85)",r.fillRect(y+14,f+12,(o/4-28)*.5,l-56)),r.fillStyle="#d9d6ce",r.fillRect(y,f+6,6,l-40)}if(e%2===0){r.fillStyle="rgba(176,192,204,.8)",r.fillRect(0,f+l-36,o,32);for(let d=0;d<8;d++)r.fillStyle="rgba(200,206,210,.9)",r.fillRect(d*o/8,f+l-36,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,f+l-38,o,4)}else r.fillStyle="#f0eee8",r.fillRect(0,f+l-36,o,32);r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,f+l-36,o,3),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,f+l-4,o,4);for(let d=0;d<4;d++)s()<.5&&(r.fillStyle="#cfcdc6",r.fillRect(d*o/4+o/4-46,f+l-58,34,22))}else if(i==="office"){let d=f+l*.28,y=l*.5;r.fillStyle="#b8bdc2",r.fillRect(0,d-3,o,y+6);for(let g=0;g<16;g++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(g*o/16,f,1.5,d-f-3),r.fillRect(g*o/16,d+y+3,1.5,f+l-d-y-3);r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,f+(d-f)*.5,o,1.5),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(0,d-3,o,8);for(let g=0;g<8;g++)r.fillStyle=c(),r.fillRect(g*o/8+3,d+5,o/8-6,y-5),s()<.3&&(r.fillStyle="rgba(235,232,222,.75)",r.fillRect(g*o/8+3,d,o/8-6,y*(.15+s()*.5)));r.fillStyle="rgba(255,255,255,.12)",r.fillRect(0,d,o,4),r.fillStyle="rgba(60,55,50,.15)",r.fillRect(0,f+l-5,o,5)}else{for(let d=0;d<4;d++){if(i==="old"&&s()<.1)continue;let y=o/4*.58,g=d*o/4+(o/4-y)/2,m=f+l*.24,v=l*.48;if(r.fillStyle="#a9aca9",r.fillRect(g-4,m-4,y+8,v+8),r.fillStyle=c(),r.fillRect(g,m,y,v),r.fillStyle="#b9bcba",r.fillRect(g+y/2-2,m,4,v),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(g,m,y,v*.16),r.fillRect(g,m,y*.06,v),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(g-5,m+v+4,y+10,4),s()<.3&&(r.fillStyle="rgba(235,230,215,.8)",r.fillRect(g,m,y,v*(.2+s()*.5))),s()<.35)r.fillStyle="#c4c3bd",r.fillRect(g+y+8,m+v*.55,30,20),r.fillStyle="#8a8985",r.fillRect(g+y+10,m+v*.55+4,12,12);else if(s()<.25){r.fillStyle="#c9ccce",r.fillRect(g+y+8,m+v*.2,26,v*.7);for(let _=0;_<v*.7;_+=5)r.fillStyle="rgba(60,62,64,.35)",r.fillRect(g+y+8,m+v*.2+_,26,2)}if(i==="old"&&s()<.3){let _=r.createLinearGradient(0,m+v,0,m+v+40);_.addColorStop(0,"rgba(70,68,64,.12)"),_.addColorStop(1,"rgba(70,68,64,0)"),r.fillStyle=_,r.fillRect(g+s()*y,m+v+8,2,40)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,f+l-5,o,5)}}qt(r,o,a,{streaks:i==="old"?.25:.08,stains:i==="old"?.15:.04,cracks:0,seed:e+3})}let u=new Rn(n);return u.colorSpace=Lt,u.wrapS=u.wrapT=Wt,u.anisotropy=8,u}var Ny={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Md=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Uy={"13122-bldg-2122":{kind:"tile",tone:6576716,signWall:!0},"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Sd(i,e,t,n){let r={};for(let b of["glass","wood",...wu])for(let T=0;T<3;T++)r[b+T]=[];let s=[],o=[],a=[],l=[],c=[],u=[],p=[],h=i.filter(b=>b.part),f=new Set,d=(b,T)=>{let M=!1;for(let x=0,S=T.length-1;x<T.length;S=x++){let D=T[x],P=T[S];D[1]>b[1]!=P[1]>b[1]&&b[0]<(P[0]-D[0])*(b[1]-D[1])/(P[1]-D[1])+D[0]&&(M=!M)}return M};for(let b of h){let T=0,M=0;for(let x of b.g)T+=x[0],M+=x[1];T/=b.g.length,M/=b.g.length;for(let x of i)!x.part&&Math.abs(x.g[0][0]-T)<300&&Math.abs(x.g[0][1]-M)<300&&d([T,M],x.g)&&f.add(x.id)}if(n.riverside){let b=[];for(let T of i){if(T.part||T.key==="13105-bldg-35587"){b.push(T);continue}let M=0,x=0;for(let D of T.g)M+=D[0],x+=D[1];M/=T.g.length,x/=T.g.length;let S=n.riverside(M,x);S&&(T.h??0)<20?b.push(...Ry(T,S)):b.push(T)}i=b}let y=new ke,g=0;for(let b of i){if(!b.part&&f.has(b.id))continue;let T=b.g;if(T.length<4)continue;let M=0,x=0;for(let ge of T)M+=ge[0],x+=ge[1];M/=T.length,x/=T.length;let S=Math.hypot(M,x);if(S>n.radius||!n.keep(M,x)||t(M,x))continue;let D=Math.abs(bd(T));if(D<8)continue;let P=T.map(ge=>e.height(ge[0],ge[1])).sort((ge,O)=>ge-O),L=P[Math.floor(P.length/4)],F=b.key?(()=>{let ge=7;for(let O=0;O<b.key.length;O++)ge=ge*31+b.key.charCodeAt(O)|0;return ge})():0,N=b.key?F*.0137:M,E=b.key?F*.0071:x,A=Pe(N,E),R=b.h??(b.lv?b.lv*3.35+1.2:0);R||(R=(D<60?2+Math.floor(A*3):D<250?3+Math.floor(A*5):D<900?5+Math.floor(A*6):6+Math.floor(A*7))*3.3+1);let U=b.mh??(b.ml?b.ml*3.35:0);if(R-U<1)continue;let k=R<20&&D<420?n.riverside?.(M,x)??null:null,B=!!k&&!b.key?.startsWith("13105-bldg-35587"),V=Pe(N,E,142)<.42?"old":Pe(N,E,143)<.4?"tile":Pe(N,E,144)<.6||R>10.5?"flats":"wood";B&&V==="wood"&&(R=Math.min(10,Math.max(6,R)));let he=b.key==="13101-bldg-7903",_e=ge=>{let O=0;for(let[ue,J]of ge)if(O+=J,A<O)return ue;return ge[ge.length-1][0]},re=b.key?Uy[b.key]:void 0,le=re?.kind??(he?"office":B?V:R>55||R>35&&D>1500?"glass":R>24?_e([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):D<200?_e([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):_e([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),ee=T.slice(0,-1);bd(T)<0&&(ee=[...ee].reverse());let ze=Math.floor(Pe(N,E,8)*3),Se=le==="glass"?[1.6,3.9]:le==="wood"?[2.6,3.1]:gd[le],Ie=Se[1]*(le==="glass"?1:.96+.08*Pe(N,E,6)),it=Se[0]*(le==="glass"?1:.92+.16*Pe(N,E,5)),Qe=Math.floor(Pe(N,E,4)*4)/4,at=Ny[le],ot=at[Math.floor(Pe(N,E,2)*at.length)],ye={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};le==="glass"&&b.key&&ye[b.key]!==void 0&&(ot=ye[b.key]),re?.tone!==void 0&&(ot=re.tone),B&&(ot=Md[Math.floor(Pe(N,E,145)*Md.length)]),he&&(ot=15131870),y.setHex(ot).lerp(new ke(11052188),.1*Pe(N,E,3)),le!=="glass"&&!B&&re?.tone===void 0&&!he&&y.multiplyScalar(.86+.08*Pe(N,E,171)),le==="wood"&&y.lerp(new ke(9078139),.12+.2*Pe(N,E,3));let Ee=new ke(le==="glass"?5593178:7828332).multiplyScalar(.8+.3*Pe(M,x,4)),be=L+R,Ue=L+U-(U>0?0:.5),Re=(ge,O,ue)=>{let J=.01+.03*(Math.abs(Math.sin(M*12.7+x*4.3)*9631.7)%1),fe=1-J/(Math.sqrt(D)/2),Z=ge.map(q=>[M+(q[0]-M)*fe,x+(q[1]-x)*fe]),me=new Ti;me.moveTo(Z[0][0],-Z[0][1]);for(let q of Z.slice(1))me.lineTo(q[0],-q[1]);let ne=new Gi(me,{depth:ue-O,bevelEnabled:!1});ne.rotateX(-Math.PI/2),ne.translate(0,O,0);let oe=ne.attributes.position,C=ne.attributes.normal,w=ne.attributes.uv;for(let q=0;q<oe.count;q++){let xe=C.getX(q),ve=C.getZ(q);if(Math.abs(C.getY(q))>.5){w.setXY(q,0,0);continue}let Me=Math.abs(xe)>Math.abs(ve)?oe.getZ(q)*Math.sign(xe):-oe.getX(q)*Math.sign(ve);w.setXY(q,Me/(it*4)+Qe,(oe.getY(q)-L-.8)/(Ie*4))}let G=ne.index?ne.toNonIndexed():ne,$=G.attributes.position,X=G.attributes.normal,se=G.attributes.uv,te=[],j=[],K=[],Q=[];for(let q=0;q<$.count;q+=3){let xe=X.getY(q);if(Math.abs(xe)>.5){if(xe>0)for(let ve=0;ve<3;ve++)Q.push($.getX(q+ve),$.getY(q+ve),$.getZ(q+ve));continue}for(let ve=0;ve<3;ve++)te.push($.getX(q+ve),$.getY(q+ve),$.getZ(q+ve)),j.push(X.getX(q+ve),X.getY(q+ve),X.getZ(q+ve)),K.push(se.getX(q+ve),se.getY(q+ve))}let z=new bt;z.setAttribute("position",new Ve(te,3)),z.setAttribute("normal",new Ve(j,3)),z.setAttribute("uv",new Ve(K,2)),z.setAttribute("color",new Ve(new Float32Array(te.length).map((q,xe)=>[y.r,y.g,y.b][xe%3]),3)),r[le+ze].push(z);let ie=new bt;ie.setAttribute("position",new Ve(Q,3)),ie.computeVertexNormals(),ie.setAttribute("color",new Ve(new Float32Array(Q.length).map((q,xe)=>[Ee.r,Ee.g,Ee.b][xe%3]),3)),ie.setAttribute("uv",new Ve(new Float32Array(Q.length/3*2),2)),u.push(ie)},tt=B&&le!=="wood"&&R>9&&D>25&&Pe(N,E,146)<.5,Xe=le!=="glass"&&!B&&R>17&&D>150&&!b.part&&Pe(N,E,7)<.45;if(Xe){let ge=Ie*(1+Math.floor(Pe(N,E,9)*2)),O=Math.sqrt(D/Math.PI),ue=Math.max(.55,1-1.8/O);Re(ee,Ue,be-ge),Re(ee.map(J=>[M+(J[0]-M)*ue,x+(J[1]-x)*ue]),be-ge,be)}else if(tt){let ge=1e9;for(let J of ee)ge=Math.min(ge,(J[0]-M)*k.nx+(J[1]-x)*k.nz);let O=1.4+Pe(N,E,147)*1.4,ue=Au([...ee,ee[0]],M+k.nx*(ge+O),x+k.nz*(ge+O),k.nx,k.nz);Re(ee,Ue,be-Ie),ue&&Re(ue.slice(0,-1),be-Ie,be)}else Re(ee,Ue,be);if(le==="wood"){let ge=0,O=0;for(let q=0;q<ee.length;q++){let xe=ee[q],ve=ee[(q+1)%ee.length],Me=Math.hypot(ve[0]-xe[0],ve[1]-xe[1]);Me>O&&(O=Me,ge=q)}let ue=ee[ge],J=ee[(ge+1)%ee.length],fe=(J[0]-ue[0])/O,Z=(J[1]-ue[1])/O,me=-Z,ne=fe,oe=1e9,C=-1e9,w=1e9,G=-1e9;for(let q of ee){let xe=(q[0]-M)*fe+(q[1]-x)*Z,ve=(q[0]-M)*me+(q[1]-x)*ne;oe=Math.min(oe,xe),C=Math.max(C,xe),w=Math.min(w,ve),G=Math.max(G,ve)}let $=.35;oe-=$,C+=$,w-=$,G+=$;let X=(q,xe)=>[M+fe*q[0]+me*q[1],xe,x+Z*q[0]+ne*q[1]],se=Pe(N,E,60)<.3,te=Math.min(2.2,(G-w)*(se?.18:.3)),j=[],K=(q,xe,ve)=>{j.push(...q,...xe,...ve,...q,...ve,...xe)},Q=be-.1;if(se){let q=X([oe,w],Q),xe=X([C,w],Q),ve=X([C,G],Q+te),Me=X([oe,G],Q+te);K(q,xe,ve),K(q,ve,Me),K(X([oe,w],Q),X([oe,G],Q),Me),K(X([C,w],Q),ve,X([C,G],Q)),K(X([oe,G],Q),X([C,G],Q),ve),K(X([oe,G],Q),ve,Me)}else{let q=(w+G)/2,xe=X([oe,q],Q+te),ve=X([C,q],Q+te);K(X([oe,w],Q),X([C,w],Q),ve),K(X([oe,w],Q),ve,xe),K(X([C,G],Q),X([oe,G],Q),xe),K(X([C,G],Q),xe,ve),K(X([oe,w],Q),xe,X([oe,G],Q)),K(X([C,w],Q),X([C,G],Q),ve)}let z=new bt;z.setAttribute("position",new Ve(j,3)),z.computeVertexNormals(),z.setAttribute("uv",new Ve(new Float32Array(j.length/3*2),2));let ie=new ke([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(Pe(N,E,61)*8)]).multiplyScalar(.85+.3*Pe(N,E,62));z.setAttribute("color",new Ve(new Float32Array(j.length).map((q,xe)=>[ie.r,ie.g,ie.b][xe%3]),3)),c.push(z)}if(S<380&&le!=="glass"&&!b.part&&R<40&&D>40){let ge=-1,O=0;for(let ue=0;ue<ee.length;ue++){let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=fe[0]-J[0],me=fe[1]-J[1],ne=Math.hypot(Z,me);if(ne<5)continue;let oe=me/ne,C=-Z/ne,w=Zi(J[0],J[1]),G=w[0],$=w[1],X=(oe*G+C*$)/Math.hypot(G,$);X>ge&&(ge=X,O=ue)}if(ge>0){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]),Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=(w,G,$,X,se,te,j)=>{let K=new kt(w,G,$);K.rotateY(Math.atan2(Z,me)-Math.PI/2),K.translate(X,se,te),K.deleteAttribute("uv"),K.setAttribute("uv",new Ve(new Float32Array(K.attributes.position.count*2),2));let Q=new ke(j);K.setAttribute("color",new Ve(new Float32Array(K.attributes.position.count*3).map((z,ie)=>[Q.r,Q.g,Q.b][ie%3]),3)),p.push(K)};for(let w of[.15+Pe(N,E,15)*.2,.6+Pe(N,E,16)*.3]){let G=ue[0]+Z*fe*w+ne*.18,$=ue[1]+me*fe*w+oe*.18;C(.12,R,.12,G,L+R/2,$,Pe(N,E,17)<.5?9211014:7237740)}if(Pe(N,E,18)<.4&&R<26){let w=ue[0]+Z*(fe-1.3)+ne*1,G=ue[1]+me*(fe-1.3)+oe*1,$=Pe(N,E,19)<.5?7305844:9078912,X=Math.max(1,Math.floor(R/3.1));for(let se=1;se<=X;se++){let te=L+se*3.1;C(2.4,.12,1.6,w,te,G,$),C(2.4,1,.06,w+ne*.8,te+.55,G+oe*.8,$)}for(let[se,te]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])C(.1,R,.1,w+Z*se+ne*te,L+R/2,G+me*se+oe*te,$)}}}if(S<500&&!b.part&&U===0&&le!=="wood"&&!B&&b.key!=="13105-bldg-35587"&&D>(le==="old"?40:80)&&R>6)for(let ge=0;ge<ee.length;ge++){let O=ee[ge],ue=ee[(ge+1)%ee.length],J=Math.hypot(ue[0]-O[0],ue[1]-O[1]);if(J<2.5)continue;let fe=(ue[0]-O[0])/J,Z=(ue[1]-O[1])/J,me=Z,ne=-fe,oe=le==="glass"?5.5:3.6,C=(O[0]+ue[0])/2+me*.08,w=(O[1]+ue[1])/2+ne*.08,G=new Nt(J,oe+.6);G.rotateY(Math.atan2(me,ne)),G.translate(C,L-.6+(oe+.6)/2,w);let $=le==="glass"||le==="office"||le==="band"||le==="grid"?Pe(N,E,80)<.75?1:0:Pe(N+ge,E,81)<.7?0:Pe(N+ge,E,82)<.5?2:1,X=G.attributes.uv;for(let se=0;se<X.count;se++)X.setXY(se,X.getX(se)*J/12+Pe(N+ge,E,83),($+X.getY(se))/3);l.push(G.toNonIndexed())}if(S<480&&R<45&&R>7&&le!=="glass"&&!b.part&&Pe(N,E,12)<(S<260?.85:le==="old"||le==="tile"?.7:.45)){let ge=-1,O=0;for(let ue=0;ue<ee.length;ue++){let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=fe[0]-J[0],me=fe[1]-J[1],ne=Math.hypot(Z,me);if(ne<4)continue;let oe=me/ne,C=-Z/ne,w=Zi(J[0],J[1]),G=w[0],$=w[1],X=(oe*G+C*$)/Math.hypot(G,$);X>ge&&(ge=X,O=ue)}if(ge>.2){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]),Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=Math.min(R-5,3+Pe(N,E,13)*5),w=L+3.2+C/2,G=ue[0]+Z*.7+ne*.55,$=ue[1]+me*.7+oe*.55,X=new Nt(.9,C);X.rotateY(Math.atan2(Z,me)),X.translate(G,w,$);let se=Math.floor(Pe(N,E,14)*8),te=X.attributes.uv;for(let j=0;j<te.count;j++)te.setXY(j,(se+te.getX(j))/8,te.getY(j));s.push(X.toNonIndexed())}}if(S<420&&R>8&&R<60&&le!=="glass"&&le!=="wood"&&!b.part&&(S<260?Pe(N,E,90)<.8:Pe(N,E,90)<.35)){let ge=-1,O=0;for(let ue=0;ue<ee.length;ue++){let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=fe[0]-J[0],me=fe[1]-J[1],ne=Math.hypot(Z,me);if(ne<5)continue;let oe=me/ne,C=-Z/ne,w=Zi(J[0],J[1]),G=w[0],$=w[1],X=(oe*G+C*$)/Math.hypot(G,$);X>ge&&(ge=X,O=ue)}if(ge>.3){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]),Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=S<260?Math.min(4,Math.max(1,Math.floor((R-4)/3.2))):1;for(let w=0;w<C;w++){let G=Math.min(fe*.8,3.5+Pe(N+w,E,91)*5),$=w?.9:1.2,X=fe*(.15+.7*Pe(N,E+w,92)),se=Math.max(G/2+.2,Math.min(fe-G/2-.2,X)),te=new Nt(G,$);te.rotateY(Math.atan2(ne,oe)),te.translate(ue[0]+Z*se+ne*.12,be-1.4-w*3.2,ue[1]+me*se+oe*.12);let j=Math.floor(Pe(N+w*7,E,93)*8),K=te.attributes.uv;for(let Q=0;Q<K.count;Q++)K.setXY(Q,K.getX(Q),1-(j+1)/8+K.getY(Q)/8);o.push(te.toNonIndexed())}}}if(S<230&&R>8&&le!=="glass"&&!b.part)for(let ge=0;ge<ee.length;ge++){let O=ee[ge],ue=ee[(ge+1)%ee.length],J=Math.hypot(ue[0]-O[0],ue[1]-O[1]);if(J<5)continue;let fe=(ue[0]-O[0])/J,Z=(ue[1]-O[1])/J,me=Z,ne=-fe,oe=Zi(O[0],O[1]);if((me*oe[0]+ne*oe[1])/Math.hypot(oe[0],oe[1])<.5)continue;let C=!!re?.signWall,w=Math.min(C?7:4,Math.floor((R-3.5)/3.2)),G=Math.max(1,Math.floor(J/(C?4.4:5.5)));for(let $=0;$<w;$++)for(let X=0;X<G;X++){if(Pe(N+ge*13+X,E+$*7,140)>(C?$>1?.75:.4:$<2?.5:.3))continue;let te=3.4+Pe(N+X,E+$,141)*1.8,j=1+Pe(N+$,E+X,142)*.4,K=(X+.5)*J/G,Q=new Nt(Math.min(te,J/G-.3),j);Q.rotateY(Math.atan2(me,ne)),Q.translate(O[0]+fe*K+me*.14,L+4.4+$*3.2,O[1]+Z*K+ne*.14);let z=Math.floor(Pe(N+X*3,E+$*5,143)*8),ie=Q.attributes.uv;for(let q=0;q<ie.count;q++)ie.setXY(q,ie.getX(q),1-(z+1)/8+ie.getY(q)/8);(C?a:o).push(Q.toNonIndexed())}if(C){let $=Math.min(J-1,12),X=new Nt($,1.3);X.rotateY(Math.atan2(me,ne)),X.translate(O[0]+fe*($/2+.5)+me*.16,L+4.4+w*3.2,O[1]+Z*($/2+.5)+ne*.16);let se=X.attributes.uv;for(let te=0;te<se.count;te++)se.setXY(te,se.getX(te),1-1/8+se.getY(te)/8);a.push(X.toNonIndexed())}for(let $=1.2;$<J-1;$+=7){if(Pe(N+$,E+ge,144)>.6)continue;let X=Math.min(R-4.5,3.5+Pe(N,E+$,145)*5),se=new Nt(.85,X);se.rotateY(Math.atan2(fe,Z)),se.translate(O[0]+fe*$+me*.6,L+3.6+X/2,O[1]+Z*$+ne*.6);let te=Math.floor(Pe(N+$*3,E,146)*8),j=se.attributes.uv;for(let K=0;K<j.count;K++)j.setXY(K,(te+j.getX(K))/8,j.getY(K));s.push(se.toNonIndexed())}}if(S<450&&D>40&&!b.part){let ge=Math.min(10,2+Math.floor(D/90));for(let O=0;O<ge;O++){let ue=ee[Math.floor(Pe(M,x,10+O)*ee.length)],J=.25+.5*Pe(M,x,20+O),fe=M+(ue[0]-M)*J,Z=x+(ue[1]-x)*J,me=O===0&&D>200,ne=me?3+Pe(M,x,30)*4:.8+Pe(M,x,31+O)*1.2,oe=me?2.4+Pe(M,x,32)*1.5:.7+Pe(M,x,33+O)*.6,C=new kt(ne,oe,me?ne*.8:ne*.6);C.rotateY(Pe(M,x,34)*3),C.translate(fe,be+oe/2,Z);let w=new ke(me?10525844:12763320).multiplyScalar(.85+.2*Pe(M,x,35+O));C.deleteAttribute("uv"),C.setAttribute("uv",new Ve(new Float32Array(C.attributes.position.count*2),2)),C.setAttribute("color",new Ve(new Float32Array(C.attributes.position.count*3).map((G,$)=>[w.r,w.g,w.b][$%3]),3)),p.push(C)}}let Ce=(ge,O,ue,J,fe,Z,me,ne)=>{let oe=new kt(ge,O,ue);oe.rotateY(me),oe.translate(J,fe,Z),oe.deleteAttribute("uv"),oe.setAttribute("uv",new Ve(new Float32Array(oe.attributes.position.count*2),2));let C=ne instanceof ke?ne:new ke(ne);oe.setAttribute("color",new Ve(new Float32Array(oe.attributes.position.count*3).map((w,G)=>[C.r,C.g,C.b][G%3]),3)),p.push(oe)},ut=(ge,O,ue,J,fe,Z)=>{let me=new tn(ge,ge,O,10);me.translate(ue,J,fe),me.deleteAttribute("uv"),me.setAttribute("uv",new Ve(new Float32Array(me.attributes.position.count*2),2));let ne=new ke(Z);me.setAttribute("color",new Ve(new Float32Array(me.attributes.position.count*3).map((oe,C)=>[ne.r,ne.g,ne.b][C%3]),3)),p.push(me.toNonIndexed())};if((S<450||le==="glass"&&S<900)&&!b.part){let ge=Xe?ee.map(J=>{let fe=Math.sqrt(D/Math.PI),Z=Math.max(.55,1-1.8/fe);return[M+(J[0]-M)*Z,x+(J[1]-x)*Z]}):ee,O=le==="glass"?new ke(6975604):y.clone().multiplyScalar(.9),ue=le==="glass"?2.2:.9+.4*Pe(N,E,40);for(let J=0;J<ge.length;J++){let fe=ge[J],Z=ge[(J+1)%ge.length],me=Math.hypot(Z[0]-fe[0],Z[1]-fe[1]);me<.5||Ce(me+.2,ue,.22,(fe[0]+Z[0])/2,be+ue/2,(fe[1]+Z[1])/2,Math.atan2(Z[0]-fe[0],Z[1]-fe[1])+Math.PI/2,O)}if(le!=="glass"&&D>40&&D<500&&Pe(N,E,41)<.4){let J=M+(Pe(N,E,42)-.5)*2,fe=x+(Pe(N,E,43)-.5)*2;ut(.85,1.5,J,be+1.2+.75,fe,12105390);for(let[Z,me]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Ce(.1,1.2,.1,J+Z,be+.6,fe+me,0,7105640)}if(R>24&&Pe(N,E,44)<.35){let J=M+(Pe(N,E,45)-.5)*3,fe=x+(Pe(N,E,46)-.5)*3,Z=3+Pe(N,E,47)*6;ut(.05,Z,J,be+Z/2,fe,9079430)}if(le!=="glass"&&S<600&&R<40&&Pe(N,E,48)<.2){let J=Pe(N,E,49)*3;Ce(5.5,2.4,.15,M,be+2.6,x,J,[15263456,12073518,2775690][Math.floor(Pe(N,E,50)*3)]);for(let fe of[-2.2,0,2.2])Ce(.12,1.4,.12,M+Math.cos(J)*fe,be+.7,x-Math.sin(J)*fe,J,5921366)}}if(re?.fins!==void 0)for(let ge=0;ge<ee.length;ge++){let O=ee[ge],ue=ee[(ge+1)%ee.length],J=Math.hypot(ue[0]-O[0],ue[1]-O[1]);if(J<3)continue;let fe=(ue[0]-O[0])/J,Z=(ue[1]-O[1])/J,me=Z,ne=-fe,oe=Math.atan2(fe,Z)-Math.PI/2;for(let C=.75;C<J-.3;C+=1.5)Ce(.12,R,.55,O[0]+fe*C+me*.28,L+R/2,O[1]+Z*C+ne*.28,oe,re.fins)}if(b.key==="13101-bldg-9348"){let ge=Math.min(9,Math.sqrt(D)*.5),O=9,ue=5921886;for(let[J,fe]of[[-1,-1],[1,-1],[-1,1],[1,1]])Ce(.18,O,.18,M+J*ge/2,be+O/2,x+fe*ge/2,0,ue);for(let J=be+1.5;J<=be+O;J+=1.5){for(let Z of[-1,1])Ce(ge,.1,.1,M,J,x+Z*ge/2,0,ue),Ce(.1,.1,ge,M+Z*ge/2,J,x,0,ue);let fe=Math.hypot(ge,1.5);for(let Z of[-1,1]){let me=new kt(.07,fe,.07);me.rotateZ(Math.atan2(ge,1.5)*(Z>0?1:-1)),me.translate(M,J-.75,x+Z*ge/2),me.deleteAttribute("uv"),me.setAttribute("uv",new Ve(new Float32Array(me.attributes.position.count*2),2));let ne=new ke(ue);me.setAttribute("color",new Ve(new Float32Array(me.attributes.position.count*3).map((oe,C)=>[ne.r,ne.g,ne.b][C%3]),3)),p.push(me)}}}if(b.key==="13101-bldg-9349"){let ge=[],O=[M,be+6.5,x];for(let Q=0;Q<ee.length;Q++){let z=ee[Q],ie=ee[(Q+1)%ee.length];ge.push(z[0],be,z[1],ie[0],be,ie[1],O[0],O[1],O[2])}let ue=new bt;ue.setAttribute("position",new Ve(ge,3)),ue.computeVertexNormals(),ue.setAttribute("uv",new Ve(new Float32Array(ge.length/3*2),2));let J=new ke(9212054);ue.setAttribute("color",new Ve(new Float32Array(ge.length).map((Q,z)=>[J.r,J.g,J.b][z%3]),3)),c.push(ue);let fe=0,Z=1;for(let Q=0;Q<ee.length;Q++){let z=ee[Q],ie=ee[(Q+1)%ee.length],q=Math.hypot(ie[0]-z[0],ie[1]-z[1]);if(q<3)continue;let xe=(ie[1]-z[1])/q;xe<Z&&(Z=xe,fe=Q)}let me=ee[fe],ne=ee[(fe+1)%ee.length],oe=Math.hypot(ne[0]-me[0],ne[1]-me[1]),C=(ne[0]-me[0])/oe,w=(ne[1]-me[1])/oe,G=w,$=-C,X=Math.atan2(C,w)-Math.PI/2,se=7314636,te=oe*.22,j=me[0]+C*te+G*1.1,K=me[1]+w*te+$*1.1;for(let Q=L+3;Q<be-.5;Q+=3)Ce(3.2,.12,2,j,Q,K,X,8225416),Ce(3.2,1.1,.05,j+G*1,Q+.6,K+$*1,X,se),Ce(.05,1.1,2,j+C*1.6,Q+.6,K+w*1.6,X,se),Ce(.05,1.1,2,j-C*1.6,Q+.6,K-w*1.6,X,se);for(let[Q,z]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Ce(.12,be-L,.12,j+C*Q+G*z,L+(be-L)/2,K+w*Q+$*z,X,se)}if(S<320&&!b.part&&U===0&&R<70&&(le==="office"||le==="tile"||le==="old"||le==="flats"||le==="grid"||le==="hotel")||he){let ge=y.clone().lerp(new ke(15921386),.25),O=y.clone().multiplyScalar(.92);for(let ue=0;ue<ee.length;ue++){let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=Math.hypot(fe[0]-J[0],fe[1]-J[1]);if(Z<4)continue;let me=(fe[0]-J[0])/Z,ne=(fe[1]-J[1])/Z,oe=ne,C=-me,w=Math.atan2(me,ne)-Math.PI/2,G=Zi(J[0],J[1]),$=G[0],X=G[1];if((oe*$+C*X)/Math.hypot($,X)<-.25)continue;let se=(K,Q)=>Math.abs(oe)>Math.abs(C)?Q*Math.sign(oe):-K*Math.sign(C),te=se(J[0],J[1]),j=se(fe[0],fe[1]);if(le!=="flats"||Pe(N,E,70)<.5){let K=Math.min(te,j),Q=Math.max(te,j),z=-Qe*4*it;for(let ie=Math.ceil((K+.4-z)/it);ie*it+z<Q-.4;ie++){let q=(ie*it+z-te)/(j-te)*Z;q<.4||q>Z-.4||Ce(.32,R-.4,.2,J[0]+me*q+oe*.1,L+(R-.4)/2,J[1]+ne*q+C*.1,w,ge)}}if(!he)for(let K=L+.8+Ie;K<be-1.5;K+=Ie)Ce(Z,.22,.16,(J[0]+fe[0])/2+oe*.08,K-.11,(J[1]+fe[1])/2+C*.08,w,O);Ce(Z+.3,.45,.4,(J[0]+fe[0])/2+oe*.18,be-.25,(J[1]+fe[1])/2+C*.18,w,ge)}}if(S<320&&!b.part&&!B&&(le==="old"||le==="tile"||le==="office"||le==="grid")&&R<45){let ge=0;for(let O=0;O<ee.length&&ge<36;O++){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]);if(fe<4)continue;let Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=Math.atan2(Z,me)-Math.PI/2,w=Zi(ue[0],ue[1]),G=w[0],$=w[1];if((ne*G+oe*$)/Math.hypot(G,$)<-.1)continue;let X=Math.floor((R-.8)/Ie);for(let se=1;se<X&&ge<36;se++)for(let te=it*.5;te<fe-.6&&ge<36;te+=it){if(Pe(N+te*1.3,E+se*2.1+O,176)>.16)continue;let j=ue[0]+Z*te+ne*.22,K=ue[1]+me*te+oe*.22,Q=L+.8+se*Ie-Ie*.08;Ce(.78,.56,.3,j,Q,K,C,13289664),Ce(.7,.04,.45,j+ne*.02,Q-.3,K+oe*.02,C,5921366),ge++}}}if((le==="flats"||le==="wood")&&S<360&&!b.part){let ge=-1,O=0;for(let ue=0;ue<ee.length;ue++){let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=fe[0]-J[0],me=fe[1]-J[1],ne=Math.hypot(Z,me);if(ne<(le==="wood"?3:5))continue;let oe=me/ne,C=-Z/ne,w=Zi(J[0],J[1]),G=w[0],$=w[1],X=(oe*G+C*$)/Math.hypot(G,$);X>ge&&(ge=X,O=ue)}if(ge>0){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]),Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=Math.atan2(Z,me)-Math.PI/2,w=(ue[0]+J[0])/2,G=(ue[1]+J[1])/2,$=Math.floor((be-L)/Ie);for(let X=1;X<$;X++){let se=L+.8+X*Ie;if(le==="wood"){if(Pe(N,E+X,52)<.3)continue;let te=Math.min(fe-.6,3.6);Ce(te,.08,.8,w+ne*.4,se,G+oe*.4,C,9079428),Ce(te,.05,.05,w+ne*.8,se+.95,G+oe*.8,C,10132632);for(let j of[-te/2,0,te/2])Ce(.04,.95,.04,w+Z*j+ne*.8,se+.48,G+me*j+oe*.8,C,10132632);Ce(te*.9,.035,.035,w+ne*.55,se+1.75,G+oe*.55,C,13158592),Pe(N,E+X,53)<.6&&Ce(.75,.55,.28,w+Z*(te/2-.5)+ne*.3,se+.32,G+me*(te/2-.5)+oe*.3,C,13947594);continue}Ce(fe-.4,.16,1,w+ne*.5,se,G+oe*.5,C,14210768),Ce(fe-.4,1,.1,w+ne*1,se+.55,G+oe*1,C,y.clone().lerp(new ke(15789800),.5));for(let te=-fe/2+1;te<fe/2-1;te+=it){Pe(N+te,E+X,51)<.45&&Ce(.8,.55,.3,w+Z*te+ne*.35,se+.36,G+me*te+oe*.35,C,13684422);let j=Pe(N+te,E+X,172);if(j<.3&&S<300){let K=.5+j*1.2,Q=.4+Pe(N+te,E+X,173)*.5;Ce(K,Q,.04,w+Z*(te+.6)+ne*.75,se+1.6-Q/2,G+me*(te+.6)+oe*.75,C,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(Pe(N+te,E+X,174)*6)])}else j<.45&&Ce(.6,.7,.5,w+Z*(te-.5)+ne*.45,se+.43,G+me*(te-.5)+oe*.45,C,[6974576,9075298,4872810][Math.floor(Pe(N+te,E+X,175)*3)])}}}}if(B&&S<420&&le!=="wood"){let ge=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let O=0;O<ee.length;O++){let ue=ee[O],J=ee[(O+1)%ee.length],fe=Math.hypot(J[0]-ue[0],J[1]-ue[1]);if(fe<3)continue;let Z=(J[0]-ue[0])/fe,me=(J[1]-ue[1])/fe,ne=me,oe=-Z,C=Math.atan2(Z,me)-Math.PI/2,w=-(ne*k.nx+oe*k.nz),G=Zi(ue[0],ue[1]),$=G[0],X=G[1],se=(ne*$+oe*X)/Math.hypot($,X);if(w<.5&&se<.4)continue;let te=(ue[0]+J[0])/2,j=(ue[1]+J[1])/2,K=Math.floor((R-.8)/Ie),Q=(z,ie)=>Pe(N+O*3.1,E+z*1.7,ie);for(let z=1;z<=K-(tt&&w>.5?1:0);z++){let ie=L+.8+z*Ie-Ie+.05;if(z===1)continue;let q=Q(z,150);if(w>.5&&q<.62){let xe=Math.min(fe-.5,2.4+Q(z,151)*3),ve=(Q(z,152)-.5)*(fe-xe)*.8,Me=te+Z*ve,He=j+me*ve,et=.75+Q(z,153)*.35;Ce(xe,.14,et,Me+ne*et/2,ie,He+oe*et/2,C,10131086);let we=Q(z,154)<.45,Je=we?y.clone().lerp(new ke(14210252),.4):new ke(6185054);if(we)Ce(xe,1,.06,Me+ne*et,ie+.55,He+oe*et,C,Je);else{Ce(xe,.05,.06,Me+ne*et,ie+1.05,He+oe*et,C,Je);for(let $e=-xe/2;$e<=xe/2+.01;$e+=.12)Ce(.025,1,.025,Me+Z*$e+ne*et,ie+.55,He+me*$e+oe*et,C,Je);for(let $e of[-1,1])Ce(.05,1,et,Me+Z*$e*xe/2+ne*et/2,ie+.55,He+me*$e*xe/2+oe*et/2,C,Je)}if(Q(z,155)<.75){let $e=xe/2-.5;Ce(.78,.58,.3,Me+Z*$e+ne*.3,ie+.36,He+me*$e+oe*.3,C,13618372)}if(Q(z,156)<.6){let $e=xe*.85,Ne=et*.55;Ce($e,.035,.035,Me+ne*Ne,ie+1.85,He+oe*Ne,C,12105904);let Tt=2+Math.floor(Q(z,157)*4);for(let Ut=0;Ut<Tt;Ut++){let Wn=-$e/2+.3+($e-.6)*(Ut+.5)/Tt,yo=.35+Q(z+Ut,158)*.35,gr=.45+Q(z+Ut,159)*.5;Ce(yo,gr,.03,Me+Z*Wn+ne*Ne,ie+1.83-gr/2,He+me*Wn+oe*Ne,C,ge[Math.floor(Q(z+Ut,160)*ge.length)])}}}else if(q<.85){let xe=(Q(z,161)-.5)*(fe-1.2);Ce(.78,.56,.3,te+Z*xe+ne*.2,ie+.45,j+me*xe+oe*.2,C,13289664),Ce(.7,.04,.4,te+Z*xe+ne*.22,ie+.15,j+me*xe+oe*.22,C,6974054)}}if(w>.5||se>.6){let z=(Pe(N+O,E,162)-.5)*(fe-.6);if(Ce(.1,R-.4,.1,te+Z*z+ne*.1,L+(R-.4)/2,j+me*z+oe*.1,C,9079428),Ce(.06,R*.6,.06,te+Z*(z+.25)+ne*.08,L+R*.3,j+me*(z+.25)+oe*.08,C,10127978),Pe(N+O,E,163)<.35&&fe>3.5){let ie=new Nt(.55,1.4+Pe(N+O,E,164)*1.2);ie.rotateZ(Math.PI/2),ie.rotateY(Math.atan2(ne,oe)),ie.translate(te+Z*(-z*.5)+ne*.08,L+3.4+Pe(N+O,E,165)*1.5,j+me*(-z*.5)+oe*.08);let q=Math.floor(Pe(N+O,E,166)*8),xe=ie.attributes.uv;for(let ve=0;ve<xe.count;ve++)xe.setXY(ve,(q+xe.getX(ve))/8,xe.getY(ve));s.push(ie.toNonIndexed())}}}if(tt){let O=1e9,ue=0;for(let se=0;se<ee.length;se++){let te=ee[se],j=ee[(se+1)%ee.length];if(Math.hypot(j[0]-te[0],j[1]-te[1])<2)continue;let Q=((te[0]+j[0])/2-M)*k.nx+((te[1]+j[1])/2-x)*k.nz;Q<O&&(O=Q,ue=se)}let J=ee[ue],fe=ee[(ue+1)%ee.length],Z=Math.hypot(fe[0]-J[0],fe[1]-J[1]),me=(fe[0]-J[0])/Z,ne=(fe[1]-J[1])/Z,oe=ne,C=-me,w=Math.atan2(me,ne)-Math.PI/2,G=(J[0]+fe[0])/2,$=(J[1]+fe[1])/2,X=be-Ie;Ce(Z,.05,.05,G+oe*.1,X+1.1,$+C*.1,w,6974570);for(let se=-Z/2;se<=Z/2;se+=1.2)Ce(.04,1.1,.04,G+me*se+oe*.1,X+.55,$+ne*se+C*.1,w,6974570);Pe(N,E,167)<.5&&Ce(.9,.6,.35,G+me*Z*.25+oe*.6,X+.3,$+ne*Z*.25+C*.6,w,13158078)}if(Pe(N,E,168)<.45&&D>30){let ue=(Pe(N,E,169)-.5)*2,J=(Pe(N,E,170)-.5)*2;Ce(2.2,2.5,2.2*1.2,M+ue,be+1.25,x+J,Math.atan2(k.tx,k.tz),y.clone().multiplyScalar(.92))}}g++}let m=new Dt,v=(b,T)=>{for(let M=0;M<b.length;M+=500){let x=ci(b.slice(M,M+500).map(D=>D.index?D.toNonIndexed():D),!1);if(!x)continue;let S=new ft(x,T);S.castShadow=!0,S.receiveShadow=!0,m.add(S)}};["glass","wood",...wu].forEach((b,T)=>{for(let M=0;M<3;M++){if(!r[b+M].length)continue;let x=b==="glass"||b==="wood"?Dy(b,11+T*7+M*101):xd(b,11+T*7+M*101),S=new $t({vertexColors:!0,map:x,roughness:b==="glass"?.06:.85,metalness:b==="glass"?.75:0});S.name="facade_"+b,S.userData.weather=b==="wood"?.45:b==="old"?.15:b==="tile"?.1:.06,b!=="glass"&&b!=="wood"&&Object.assign(S.userData,vd(b)),v(r[b+M],S)}});{let b=new $t({vertexColors:!0,roughness:.75,metalness:.15,side:en});b.userData.weather=.8,v(c,b)}v(s,Py()),v(o,_d()),v(a,_d(.42,.06)),v(l,Ly());{let b=new $t({vertexColors:!0,roughness:.9});b.userData.weather=.3,v(u,b)}{let b=new $t({vertexColors:!0,roughness:.7,metalness:.1});b.userData.weather=.15,v(p,b)}return console.log("town:",g,"buildings"),m}var Eu={kept:0,dropped:0,trees:[]};function Td(i,e,t=()=>!0){let n=Yt(91),r=[];for(let d of i.roads){let y={primary:14,secondary:12,tertiary:9}[d.k];if(!y||d.bridge)continue;let g=new Ei(d.g);if(!(g.len<20))for(let m of[1,-1]){let v=g.offset(m*(y/2+1.3),2);for(let _=6+n()*8;_<v.len;_+=11+n()*6){let b=v.at(_);Math.hypot(b.x,b.z)>700||r.push({x:b.x,z:b.z,h:6.5+n()*3.5,w:2.2+n()*1.2,tone:n()<.15?"autumn":"green"})}}}for(let d of i.landuse??[]){if(!["park","grass","recreation_ground"].includes(d.k))continue;let y=1e9,g=1e9,m=-1e9,v=-1e9;for(let[b,T]of d.g)y=Math.min(y,b),m=Math.max(m,b),g=Math.min(g,T),v=Math.max(v,T);if(Math.hypot((y+m)/2,(g+v)/2)>800)continue;let _=(b,T)=>{let M=!1,x=d.g;for(let S=0,D=x.length-1;S<x.length;D=S++){let[P,L]=x[S],[F,N]=x[D];L>T!=N>T&&b<(F-P)*(T-L)/(N-L)+P&&(M=!M)}return M};for(let b=y;b<m;b+=9)for(let T=g;T<v;T+=9){let M=b+n()*6,x=T+n()*6;!_(M,x)||n()<.35||r.push({x:M,z:x,h:5+n()*5,w:2+n()*1.6,tone:n()<.2?"autumn":"green"})}}let s=r.length;for(let d=r.length-1;d>=0;d--)t(r[d].x,r[d].z,1)||r.splice(d,1);Eu.kept=r.length,Eu.dropped=s-r.length,Eu.trees=r.map(d=>[d.x,d.z]);let o=[[],[],[],[]],a=[[],[],[],[]],l=[],c=new tn(.09,.16,1,6);c.translate(0,.5,0);let u=new Nt(1,1);u.userData.keepUV=!0;for(let d of r){let y=e.height(d.x,d.z);l.push(mo(c,d.x,y,d.z,1.6,d.h*.55,1.6));let g=d.tone==="autumn"?a:o;if(d.h>=5){let v=d.w,_=d.h*.62,b=y+d.h-_*.55,T=d.x,M=d.z,x=d.tone==="autumn"?.6:1,S=Math.round(v*v*_*5.5*x),D=new W(.45,.75,.48).normalize();for(let P=0;P<S;P++){let L=n()*6.283,F=1-n()*1.75,N=Math.sqrt(Math.max(0,1-F*F)),E=.86+.14*Math.sin(L*3+d.x)*Math.cos(F*4+d.z),A=Math.pow(n(),.35),R=(.55+.45*A)*E,U=Math.cos(L)*N*R,k=F*R,B=Math.sin(L)*N*R,V=T+U*v,H=b+k*_*.55,he=M+B*v,_e=new W(U,k*1.3+.15,B).normalize(),re=_e.dot(D),le=A<.55?0:re<-.1?1:re<.45?2:3,ee=.55+n()*.45;for(let ze of[0,1.5708]){let Se=mo(u,V,H,he,ee,ee,ee,n()*6.283+ze,(n()-.5)*1.4,(n()-.5)*1.4),Ie=Se.attributes.normal;for(let it=0;it<Ie.count;it++)Ie.setXYZ(it,_e.x,_e.y,_e.z);g[le].push(Se)}}for(let P=0;P<6;P++){let L=n()*6.283,F=v*(.4+n()*.35),N=_*(.2+n()*.3),E=Math.hypot(F,N),A=new tn(.05,.11,E,5);A.translate(0,E/2,0),l.push(mo(A,d.x,y+d.h*.42,d.z,1,1,1,-L,-Math.atan2(F,N)))}continue}let m=3+Math.floor(n()*3);for(let v=0;v<m;v++){let _=n()*6.283,b=d.w*(.2+n()*.4),T=d.x+Math.cos(_)*b,M=d.z+Math.sin(_)*b,x=y+d.h*(.3+n()*.4),S=d.w*(.4+n()*.3),D=d.h*(.4+n()*.3);Kf(g,n,T,x-D*.3,M,S,D,S*(.7+n()*.5))}}let p=new Dt,h=[2372380,3821354,5203510,6781002],f=[4863526,7228464,9070136,8024134];return o.forEach((d,y)=>Dl(p,du(h[y]),d)),a.forEach((d,y)=>Dl(p,du(f[y]),d)),Dl(p,new $t({color:3879208,roughness:.9}),l),p.traverse(d=>{d instanceof ft&&(d.castShadow=!0,d.receiveShadow=!0)}),p}var Ol={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function wd(i,e,t,n){let r=new Dt,s=Oe(15658214,{map:"asphalt_02",rough:.92}),o=Oe(12434098,{rough:.8}),a=Oe(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],p=[],h=[];for(let f of i.roads){let d=Ol[f.k];if(!d||f.bridge)continue;let y=f.g.filter(b=>Math.hypot(b[0],b[1])<900);if(y.length<2)continue;let g=new Ei(y);if(g.len<4)continue;let m=b=>{let T=g.at(b);return t.height(T.x,T.z)+.06},v=-1,_=b=>{if(v>=0&&b-v>2){if(l.push(hi(g,[[d/2,0],[-d/2,0]],m,{s0:v,s1:b,step:3,tile:6})),d>=9)for(let T of[d/2-.4,-(d/2-.4)])c.push(hi(g,[[T+.08,.01],[T-.08,.01]],m,{s0:v,s1:b,step:3}));if(d>=8)for(let T=v+2;T+5<b;T+=10)c.push(hi(g,[[.07,.012],[-.07,.012]],m,{s0:T,s1:T+5,step:2.5}));if(d>=6)for(let T of[1,-1]){let M=T*d/2,x=T>0?[[M+.22,-.05],[M+.22,.15],[M,.15],[M,-.05]]:[[M,-.05],[M,.15],[M-.22,.15],[M-.22,-.05]];p.push(hi(g,x,m,{s0:v,s1:b,step:3}))}for(let T=v+7;T<b;T+=23+T*7.3%11){let M=g.at(T),x=(T*3.1%1-.5)*d*.5,S=new tn(.32,.32,.02,14);S.translate(M.x+M.dz*x,m(T)+.012,M.z-M.dx*x),h.push(S.toNonIndexed())}if(d>=6){for(let[T,M]of[[v,1],[b,-1]])if(!(b-v<30))for(let x=-d/2+.6;x<d/2-.5;x+=.9)c.push(hi(g,[[x+.225,.013],[x-.225,.013]],m,{s0:T+M*3.5-1.5,s1:T+M*3.5+1.5,step:1.5}))}}v=-1};for(let b=0;b<=g.len;b+=2){let T=g.at(b);n(T.x,T.z)?_(b):v<0&&(v=b)}_(g.len)}return dr(r,s,l,300),dr(r,o,c,300),dr(r,a,u,300),dr(r,Oe(10262672,{rough:.8}),p,300),dr(r,Oe(3815734,{rough:.6,metal:.4}),h,300),r.traverse(f=>{f instanceof ft&&(f.receiveShadow=!0,f.castShadow=!1)}),r}var Ad={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Rd={jr:3.22,maru:3.18},Cu={jr:1.475,maru:1.398},Cd=i=>i==="maru"?Ad.maru:Ad.jr,vo=i=>i==="maru"?"maru":"jr";function Pd(i){let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e}function Fy(i){let e=[i[0]];for(let t=1;t<i.length;t++){let[n,r]=i[t-1],[s,o]=i[t],a=Math.max(1,Math.ceil(Math.hypot(s-n,o-r)/.16));for(let l=1;l<=a;l++)e.push([n+(s-n)*l/a,r+(o-r)*l/a])}return e}var Id={rapid:"#1f3f8f",local:"#f5c81a"},Ru="#e6d7a6",Ld=i=>i==="maru"?18:20,Oy=(i,e)=>i==="nex"?[-8.75]:i==="maru"?e?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Ed(i,e,t){let n=Math.min(1,Math.abs(e)/Cu[vo(i)]);if(i==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(t-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-c-Math.max(0,t-1.4)*.07-Math.max(0,1.15-t)*.35}if(i==="nex"){let a=Ud,l=1.35,c=t<l?a-(l-t)*1.6:a*(1-Math.pow(Math.min(1,(t-l)/2.32),1.6));return Math.max(0,c)*Math.pow(Math.max(0,1-Math.pow(n,2.4)),.62)}let r=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,s=Math.max(0,(t-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-s*s)));return .32-r-o-Math.max(0,t-2)*.12-Math.max(0,1.2-t)*.2}function ns(i,e,t,n,r,s,o,a,l="#0e1113"){n<e&&([e,n]=[n,e]),i.fillStyle=l,i.beginPath(),i.roundRect(e-4*o,t-4*o,n-e+8*o,r-t+8*o,s+3*o),i.fill(),i.save(),i.beginPath(),i.roundRect(e,t,n-e,r-t,s),i.clip();let c=i.createLinearGradient(0,t,0,r);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),i.fillStyle=c,i.fillRect(e,t,n-e,r-t),i.fillStyle="rgba(150,170,175,.32)",i.fillRect(e,t+(r-t)*.2,n-e,(r-t)*.42),i.fillStyle="rgba(255,250,235,.6)",i.fillRect(e,t+2*o,n-e,3.5*o);for(let p=e+7*o;p<n-4*o;p+=13*o)i.fillStyle="rgba(20,22,24,.7)",i.fillRect(p,t+7*o,1.4*o,9*o),i.beginPath(),i.arc(p+.7*o,t+19*o,2.6*o,0,7),i.strokeStyle="rgba(30,30,30,.7)",i.lineWidth=1.1*o,i.stroke();i.fillStyle=a,i.fillRect(e,r-(r-t)*.2,n-e,(r-t)*.2);let u=i.createLinearGradient(e,t,n,r);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),i.fillStyle=u,i.fillRect(e,t,n-e,r-t),i.restore()}function By(i,e){let t=Cd(i),n=Pd(t),r=Ld(i),s=i==="maru",o=zt(4096,1024,(a,l,c)=>{let u=l/2048,p=Yt(i.length*13+(e?5:0)),h=T=>{let M=0;for(let x=1;x<t.length;x++){let[S,D]=t[x-1],[P,L]=t[x],F=Math.hypot(P-S,L-D);if(T<=L){M+=F*Math.max(0,Math.min(1,(T-D)/(L-D)));break}M+=F}return c-M/n*c},f=T=>(T/r+.5)*l,d=Rd[vo(i)],y=Oy(i,e),g=s?.64:.67,m=s?"rgba(150,40,50,.8)":i==="rapid"?"rgba(50,80,140,.75)":"rgba(60,90,140,.75)";if(i==="nex"){let T=a.createLinearGradient(0,h(3.2),0,h(1));T.addColorStop(0,"#eef1f3"),T.addColorStop(.45,"#f3f4f2"),T.addColorStop(1,"#d9dbd9"),a.fillStyle=T,a.fillRect(0,0,l,c),a.fillStyle="#9ea2a4",a.fillRect(0,0,l,h(d));for(let M=0;M<300;M++)a.fillStyle=`rgba(60,60,58,${.03+p()*.05})`,a.fillRect(p()*l,p()*h(d),20+p()*200,2+p()*6)}else if(s){let T=a.createLinearGradient(0,h(3.15),0,h(1));T.addColorStop(0,"#d72d24"),T.addColorStop(.55,"#c9261e"),T.addColorStop(1,"#b0201a"),a.fillStyle=T,a.fillRect(0,0,l,c),a.fillStyle="#5a5754",a.fillRect(0,0,l,h(d));for(let M=0;M<300;M++)a.fillStyle=`rgba(60,60,58,${.03+p()*.05})`,a.fillRect(p()*l,p()*h(d),20+p()*200,2+p()*6)}else{let T=a.createLinearGradient(0,h(3.2),0,h(1));T.addColorStop(0,"#d9dcde"),T.addColorStop(.3,"#c6cacd"),T.addColorStop(.48,"#d6d9db"),T.addColorStop(.62,"#bfc3c6"),T.addColorStop(1,"#a9adb0"),a.fillStyle=T,a.fillRect(0,0,l,c);for(let M=0;M<5e3;M++)a.fillStyle=`rgba(${p()<.5?"255,255,255":"70,72,74"},${.025+p()*.045})`,a.fillRect(p()*l,p()*c,40+p()*300,u*.8);for(let M=-r/2+1.6;M<r/2;M+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(f(M),h(3.15),1.2*u,h(1.05)-h(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,h(d));for(let M=0;M<300;M++)a.fillStyle=`rgba(50,50,48,${.03+p()*.05})`,a.fillRect(p()*l,p()*h(d),20+p()*200,2+p()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,h(d),l,2.5*u);let v=s?2.88:2.86,_=s?1.96:1.92;if(i==="nex"){a.fillStyle="#08090b",a.fillRect(0,h(2.92),l,h(1.88)-h(2.92)),a.fillStyle="rgba(255,255,255,.07)",a.fillRect(0,h(2.92),l,3*u);let T=r/2-(e?2.2:1.2);for(let M=-r/2+1.9;M<T;M+=1.02)Math.abs(M-y[0])<1.05||ns(a,f(M),h(2.78),f(M+.86),h(2.02),6*u,u,"rgba(120,40,45,.75)","#0c0e10");a.fillStyle="#b5141e",a.fillRect(0,h(3.03),l,h(2.96)-h(3.03)),a.fillStyle="#8a8f93",a.fillRect(0,h(1.2),l,h(1.14)-h(1.2));for(let M of y){let x=f(M-.46),S=f(M+.46),D=h(2.98),P=h(1.02);a.fillStyle="#eceeed",a.fillRect(x,D,S-x,P-D),a.strokeStyle="rgba(15,15,15,.85)",a.lineWidth=2.6*u,a.beginPath(),a.roundRect(x,D,S-x,P-D,6*u),a.stroke(),ns(a,f(M-.2),h(2.8),f(M+.2),h(1.75),6*u,u,"rgba(120,40,45,.7)","#0c0e10");let L=f(M+.8),F=h(2.8),N=f(M+1.45)-L,E=h(2.62)-h(2.8);a.fillStyle="#050607",a.fillRect(L,F,N,E),a.fillStyle="#ff9a2a",a.font=`700 ${E*.78}px ${vt}`,a.textAlign="center",a.textBaseline="middle",a.fillText("\u7279\u6025",L+N/2,F+E*.54),a.textBaseline="alphabetic"}if(e){let M=r/2-1.45,x=f(M-.28),S=f(M+.28);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*u,a.strokeRect(x,h(3),S-x,h(1.1)-h(3)),a.fillStyle="#b5141e",a.beginPath(),a.moveTo(f(r/2-7.5),h(3.03)),a.bezierCurveTo(f(r/2-4.5),h(3.03),f(r/2-2),h(3.2),f(r/2),h(3.4)),a.lineTo(f(r/2),h(2.96)),a.bezierCurveTo(f(r/2-2.5),h(2.96),f(r/2-5),h(2.96),f(r/2-7.5),h(2.96)),a.fill()}}else{let T=[-r/2+(s?1.75:.7),r/2-(e?s?2.35:2.6:s?1.75:.7)],M=[T[0],...y.flatMap(x=>[x-g-.32,x+g+.32]),T[1]];for(let x=0;x<M.length;x+=2){let S=M[x]+.2,D=M[x+1]-.2;if(D-S<.45)continue;let P=Math.max(1,Math.round((D-S)/1.75));for(let L=0;L<P;L++){let F=S+(D-S)*L/P+(L?.07:0),N=S+(D-S)*(L+1)/P-(L<P-1?.07:0);ns(a,f(F),h(v),f(N),h(_),(s?9:5)*u,u,m)}}for(let x of y){let S=f(x-g),D=f(x+g),P=h(s?3:3.08),L=h(1);if(a.fillStyle=s?"#c4241d":"#bcc0c3",a.fillRect(S,P,D-S,L-P),!s){let F=a.createLinearGradient(S,0,D,0);F.addColorStop(0,"rgba(255,255,255,.08)"),F.addColorStop(.5,"rgba(0,0,0,.06)"),F.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=F,a.fillRect(S,P,D-S,L-P)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.strokeRect(S,P,D-S,L-P),a.lineWidth=2*u,a.beginPath(),a.moveTo((S+D)/2,P),a.lineTo((S+D)/2,L),a.stroke();for(let F of[-1,1])ns(a,f(x+F*g*.5-.15),h(s?2.92:2.88),f(x+F*g*.5+.15),h(s?1.6:1.7),5*u,u,m)}}if(i!=="nex")if(s){let T=h(3.115),M=h(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,T,l,M-T),a.strokeStyle="#c9261e",a.lineWidth=1.5*u,a.beginPath();for(let x=0;x<=l;x+=2){let S=(T+M)/2+Math.sin(x/l*r/.5*Math.PI*2)*(M-T)*.26;x?a.lineTo(x,S):a.moveTo(x,S)}a.stroke();for(let x of[-r/2+.95,...e?[]:[r/2-.95]]){let S=f(x),D=h(2.42),P=(h(2.18)-h(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(S,D,P+7*u,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(S,D,P+3*u,0,7),a.fill();let L=a.createLinearGradient(S-P,D-P,S+P,D+P);L.addColorStop(0,"#5c6a70"),L.addColorStop(.5,"#283236"),L.addColorStop(1,"#1a2023"),a.fillStyle=L,a.beginPath(),a.arc(S,D,P,0,7),a.fill()}if(e){let x=r/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(f(x),h(3.28),l-f(x)+60*u,h(1.34)-h(3.28),[80*u,0,0,80*u]),a.fill();let S=a.createLinearGradient(0,h(3),0,h(2));S.addColorStop(0,"#55636b"),S.addColorStop(.5,"#232d33"),S.addColorStop(1,"#151b1f"),a.fillStyle=S,a.beginPath(),a.roundRect(f(x+.28),h(2.98),l-f(x+.28)+40*u,h(2.02)-h(2.98),[50*u,0,0,50*u]),a.fill();let D=r/2-1.5,P=f(D-.27),L=f(D+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.beginPath(),a.roundRect(P,h(3),L-P,h(1.05)-h(3),8*u),a.stroke(),ns(a,f(D-.19),h(2.88),f(D+.19),h(2.1),8*u,u,m),a.fillStyle="#cfd1d2",a.fillRect(L+6*u,h(2.2),4*u,h(1.4)-h(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(f(r/2-3.15),h(3.11)),a.lineTo(f(r/2-2.8),h(3.11)),a.bezierCurveTo(f(r/2-2.6),h(2.4),f(r/2-2.1),h(1.6),f(r/2-1.95),h(.98)),a.lineTo(f(r/2-2.75),h(.98)),a.bezierCurveTo(f(r/2-2.85),h(1.6),f(r/2-3.05),h(2.4),f(r/2-3.15),h(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*u,a.beginPath(),a.moveTo(f(r/2-3.4),h(3.07)),a.bezierCurveTo(f(r/2-3.32),h(2.4),f(r/2-3.1),h(1.6),f(r/2-3),h(.98)),a.stroke()}}else{let T=Id[i];if(i==="rapid"?(a.fillStyle=T,a.fillRect(0,h(1.88),l,h(1.7)-h(1.88)),a.fillStyle=Ru,a.fillRect(0,h(1.7),l,h(1.62)-h(1.7)),a.fillStyle="rgba(255,255,255,.16)",a.fillRect(0,h(1.88),l,2*u),a.fillStyle=T,a.fillRect(0,h(3.1),l,h(3.02)-h(3.1)),a.fillStyle=Ru,a.fillRect(0,h(3.02),l,h(2.99)-h(3.02))):(a.fillStyle=T,a.fillRect(0,h(1.86),l,h(1.64)-h(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,h(1.86),l,2*u),a.fillStyle=T,a.fillRect(0,h(3.08),l,h(2.99)-h(3.08))),a.fillStyle="#141617",a.fillRect(f(y[1]+1.2),h(3.04),70*u,h(2.9)-h(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(f(y[1]+1.2)+8*u,h(3),50*u,4*u),e){let M=r/2-.75;a.fillStyle="#0e1012",a.fillRect(f(M),h(3.12),l,h(1.95)-h(3.12));let x=r/2-1.6,S=f(x-.3),D=f(x+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*u,a.strokeRect(S,h(3.05),D-S,h(1.05)-h(3.05)),ns(a,f(x-.22),h(2.86),f(x+.22),h(2.1),5*u,u,m)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,h(1.02),l,3*u);let b=a.createLinearGradient(0,h(1.45),0,h(.98));b.addColorStop(0,"rgba(70,58,48,0)"),b.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=b,a.fillRect(0,h(1.45),l,h(.98)-h(1.45)),qt(a,l,c,{streaks:i==="nex"?.12:.35,stains:i==="nex"?.08:.25,rust:i==="nex"?0:.05,seed:71+i.length})},{rough:s?.3:i==="nex"?.22:.2,metal:s?.08:i==="nex"?.05:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function zy(i){return zt(1024,1024,(e,t,n)=>{let r=t/512,s=Cu[vo(i)],o=l=>(l/(2*s)+.5)*t,a=l=>n-(l-.95)/2.75*n;if(i==="nex"){let l=h=>h*t,c=e.createLinearGradient(0,a(3.6),0,a(1));c.addColorStop(0,"#eef1f3"),c.addColorStop(.5,"#f4f5f3"),c.addColorStop(1,"#dcdedc"),e.fillStyle=c,e.fillRect(0,0,t,n),e.fillStyle="#9ea2a4",e.fillRect(0,0,t,a(3.22)),e.fillStyle="#b5141e",e.beginPath(),e.moveTo(0,a(3.03)),e.bezierCurveTo(l(.22),a(3.03),l(.3),a(3.5),l(.5),a(3.62)),e.bezierCurveTo(l(.7),a(3.5),l(.78),a(3.03),t,a(3.03)),e.lineTo(t,a(2.96)),e.bezierCurveTo(l(.76),a(2.96),l(.64),a(3.1),l(.5),a(3.12)),e.bezierCurveTo(l(.36),a(3.1),l(.24),a(2.96),0,a(2.96)),e.fill(),e.fillStyle="#0c0e10",e.beginPath(),e.moveTo(0,a(2.92)),e.bezierCurveTo(l(.25),a(2.92),l(.32),a(3.06),l(.5),a(3.07)),e.bezierCurveTo(l(.68),a(3.06),l(.75),a(2.92),t,a(2.92)),e.lineTo(t,a(1.88)),e.bezierCurveTo(l(.75),a(1.88),l(.66),a(2.12),l(.5),a(2.16)),e.bezierCurveTo(l(.34),a(2.12),l(.25),a(1.88),0,a(1.88)),e.fill();let u=e.createLinearGradient(0,a(3),0,a(2.25));u.addColorStop(0,"#62727c"),u.addColorStop(.4,"#2a3741"),u.addColorStop(1,"#151b20"),e.fillStyle=u,e.beginPath(),e.roundRect(l(.37),a(2.99),l(.26),a(2.28)-a(2.99),[40*r,40*r,24*r,24*r]),e.fill(),e.fillStyle="rgba(230,238,245,.16)",e.beginPath(),e.ellipse(l(.45),a(2.85),70*r,18*r,-.1,0,7),e.fill();for(let h of[-1,1])e.fillStyle="#1a1c1e",e.beginPath(),e.roundRect(l(.5+h*.17)-36*r,a(1.66)-9*r,72*r,18*r,8*r),e.fill(),e.fillStyle="#fffbe8",e.beginPath(),e.roundRect(l(.5+h*.15)-18*r,a(1.66)-5*r,36*r,10*r,4*r),e.fill(),e.fillStyle="#6a1512",e.beginPath(),e.roundRect(l(.5+h*.205)-9*r,a(1.66)-4*r,18*r,8*r,3*r),e.fill();e.fillStyle="rgba(0,0,0,.25)",e.fillRect(l(.47),a(1.42),l(.06),2*r),e.fillStyle="#8a8f93",e.fillRect(0,a(1.2),t,a(1.14)-a(1.2));let p=e.createLinearGradient(0,a(1.4),0,a(.95));p.addColorStop(0,"rgba(60,50,40,0)"),p.addColorStop(1,"rgba(50,42,35,.3)"),e.fillStyle=p,e.fillRect(0,a(1.4),t,a(.95)-a(1.4))}else if(i==="maru"){let l=e.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),e.fillStyle=l,e.fillRect(0,0,t,n),e.fillStyle="#5a5754",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#0e1012",e.beginPath(),e.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*r,170*r,110*r,110*r]),e.fill();let c=e.createLinearGradient(0,a(3),0,a(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),e.fillStyle=c,e.beginPath(),e.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*r,110*r,40*r,40*r]),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(o(-.42),a(3),5*r,a(2.02)-a(3)),e.fillStyle="rgba(230,238,245,.18)",e.beginPath(),e.ellipse(o(-.4),a(2.8),110*r,34*r,-.15,0,7),e.fill(),e.fillStyle="#050607",e.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),e.fillStyle="#ffb43a",e.font=`700 ${20*r}px ${vt}`,e.textAlign="center",e.fillText("\u6C60\u888B",o(.25),a(3.09)),e.fillStyle="#ff8a2a",e.font=`700 ${14*r}px ${vt}`,e.fillText("A",o(-.55),a(3.09));for(let p of[-1,1]){e.fillStyle="#24272a",e.beginPath(),e.roundRect(o(p*.98)-34*r,a(1.58)-13*r,68*r,26*r,12*r),e.fill();for(let h of[-1,1])e.fillStyle="#fffbe8",e.beginPath(),e.arc(o(p*.98)+h*12*r,a(1.58),7.5*r,0,7),e.fill();e.fillStyle="#5a1210",e.beginPath(),e.arc(o(p*.72),a(1.58),6*r,0,7),e.fill()}e.fillStyle="#e9e7e2",e.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*r);let u=e.createLinearGradient(0,a(1.3),0,a(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),e.fillStyle=u,e.fillRect(0,a(1.3),t,a(.95)-a(1.3))}else{e.fillStyle="#cfd2d4",e.fillRect(0,0,t,n),e.fillStyle="#8e9295",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#101315",e.beginPath(),e.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*r),e.fill();let l=e.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),e.fillStyle=l,e.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),e.fillStyle="#0a0b0c",e.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),e.fillStyle="rgba(60,72,80,.8)",e.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),e.fillStyle="#050607",e.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),e.fillStyle=i==="rapid"?"#ff9a3a":"#ffd23a",e.font=`700 ${20*r}px ${vt}`,e.textAlign="center",e.fillText(i==="rapid"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),e.fillStyle=Id[i],e.fillRect(0,a(1.95),t,a(1.62)-a(1.95)),i==="rapid"&&(e.fillStyle=Ru,e.fillRect(0,a(1.66),t,a(1.58)-a(1.66)));for(let u of[-1,1])e.fillStyle="#1d1f21",e.beginPath(),e.roundRect(o(u*1.02)-34*r,a(1.47)-13*r,68*r,26*r,6*r),e.fill(),e.fillStyle="#fff6dc",e.fillRect(o(u*1.02)-26*r,a(1.47)-7*r,28*r,14*r),e.fillStyle="#6a1512",e.fillRect(o(u*1.02)+8*r,a(1.47)-6*r,16*r,12*r);let c=e.createLinearGradient(0,a(1.4),0,a(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),e.fillStyle=c,e.fillRect(0,a(1.4),t,a(.95)-a(1.4))}qt(e,t,n,{streaks:i==="nex"?.1:.3,stains:i==="nex"?.06:.2,seed:81})},{rough:i==="maru"?.3:i==="nex"?.22:.32,metal:i==="maru"?.08:i==="nex"?.05:.3,clean:!0})}function Dd(i,e){let t=Cd(i),n=Fy(t),r=Pd(t),s=Ld(i),o=s-.5,a=o/2,l=i==="maru",c=Rd[vo(i)],u=Cu[vo(i)],p=new Dt,h=new Map,f=(x,S)=>{S.attributes.uv||S.setAttribute("uv",new Ve(new Float32Array(S.attributes.position.count*2),2));let D=h.get(x);D||(D=[],h.set(x,D)),D.push(S.index?S.toNonIndexed():S)},d=(x,S,D,P,L,F,N,E=0)=>{let A=new kt(L,F,N);E&&A.rotateX(E),A.translate(S,D,P),f(x,A)},y=(x,S,D,P,L,F,N,E)=>{let A=new Ti,R=L/2-E,U=N/2-E;A.moveTo(-R,-N/2),A.lineTo(R,-N/2),A.absarc(R,-U,E,-Math.PI/2,0,!1),A.lineTo(L/2,U),A.absarc(R,U,E,0,Math.PI/2,!1),A.lineTo(-R,N/2),A.absarc(-R,U,E,Math.PI/2,Math.PI,!1),A.lineTo(-L/2,-U),A.absarc(-R,-U,E,Math.PI,Math.PI*1.5,!1);let k=new Gi(A,{depth:F,bevelEnabled:!0,bevelSize:Math.min(.04,F*.3),bevelThickness:Math.min(.04,F*.3),bevelSegments:2,curveSegments:4});k.rotateX(-Math.PI/2),k.translate(S,D-F/2,P),f(x,k)},g=(x,S,D,P,L,F,N,E=12)=>{let A=new tn(L,L,F,E);N==="x"?A.rotateZ(Math.PI/2):N==="z"&&A.rotateX(Math.PI/2),A.translate(S,D,P),f(x,A)},m=(x,S,D,P,L)=>{let F=[],N=[],E=[];for(let H=0;H<S;H++)for(let he=0;he<x;he++){let _e=D(he,H);F.push(_e[0],_e[1],_e[2]),N.push(_e[3],_e[4])}for(let H=0;H+1<S;H++)for(let he=0;he+1<x;he++){let _e=H*x+he,re=_e+1,le=_e+x,ee=le+1;E.push(_e,re,ee,_e,ee,le)}let A=new bt;A.setAttribute("position",new Ve(F,3)),A.setAttribute("uv",new Ve(N,2)),A.setIndex(E),A.computeVertexNormals();let R=0,U=A.attributes.normal,k=A.attributes.position,B=new W,V=new W;for(let H=0;H<U.count;H++)B.fromBufferAttribute(k,H),V.fromBufferAttribute(U,H),R+=Math.sign(L(B,V));if(R<0){for(let H=0;H<E.length;H+=3){let he=E[H+1];E[H+1]=E[H+2],E[H+2]=he}A.setIndex(E),A.computeVertexNormals()}f(P,A)},v=By(i,e),_=Oe(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),b=(x,S,D)=>D>0&&e?a+Ed(i,x,S):D*a;{let x=[0];for(let P=1;P<n.length;P++)x.push(x[P-1]+Math.hypot(n[P][0]-n[P-1][0],n[P][1]-n[P-1][1]));let S=n.findIndex(P=>P[1]>=c-.01),D=4;for(let P of[1,-1])for(let[L,F,N]of[[0,S,v],[S,n.length-1,_]])m(D+1,F-L+1,(E,A)=>{let R=n[L+A],U=E/D,k=U<=0?b(R[0],R[1],-1):U>=1?b(R[0],R[1],1):-a+o*U;return[P*R[0],R[1],k,Math.min(1,k/s+.5),x[L+A]/r]},N,(E,A)=>A.x*E.x+A.y*(E.y-2))}let T=Oe(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),M=zy(i);for(let x of[-1,1]){let S=e&&x>0;if(S&&i==="nex"){let P=[];for(let[N,E]of n){let A=[];for(let R=0;R<=36;R++){let U=-N*Math.cos(Math.PI*R/36);A.push([U,E,b(U,E,1)])}P.push(A)}let L=P.map(N=>{let E=[0];for(let A=1;A<N.length;A++)E.push(E[A-1]+Math.hypot(N[A][0]-N[A-1][0],N[A][2]-N[A-1][2]));return E.map(A=>A/E[E.length-1])});m(37,n.length,(N,E)=>{let A=P[E][N];return[A[0],A[1],A[2],L[E][N],(A[1]-.95)/2.75]},M,(N,E)=>E.z*.3+E.x*Math.sign(N.x)*.7+E.y*.2);let F=Oe(5593436,{rough:.55,metal:.3});m(37,2,(N,E)=>{let A=-n[0][0]*.94*Math.cos(Math.PI*N/36);return[A,E?1:.42,a+Math.max(.05,Ed(i,A,1)-.08-(1-E)*.25),0,0]},F,(N,E)=>E.z+E.x*Math.sign(N.x))}else if(S){m(23,n.length,(L,F)=>{let[N,E]=n[F],A=N*(-1+2*L/22);return[A,E,b(A,E,1),A/(2*u)+.5,(E-.95)/2.75]},M,(L,F)=>F.z);let P=Oe(2763822,{rough:.6,metal:.4});l?(m(23,2,(L,F)=>{let N=n[0][0]*.92*(-1+2*L/22);return[N,F?1:.42,b(N,1,1)-.06-(1-F)*.05,0,0]},P,(L,F)=>F.z),d(Oe(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(d(P,0,.6,a+.12,2.4,.5,.1,.3),d(Oe(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let L of[-1,1])d(Oe(1118481),L*.55,2.12,b(L*.55,2.12,1)+.02,.03,.5,.02)}else{let D=[...t.map(([A,R])=>[-A,R]),...[...t].reverse().map(([A,R])=>[A,R])];D.push(D[0]);let P=[],L=[],F=0,N=2.2;for(let A=0;A+1<D.length;A++){let R=D[A],U=D[A+1],k=[R,U,[F,N]],B=x>0?[0,1,2]:[0,2,1];for(let V of B){let H=k[V];P.push(H[0],H[1],x*a),L.push(0,0)}}for(let A=0;A<P.length;A+=9){let R=P[A+3]-P[A],U=P[A+4]-P[A+1],k=P[A+6]-P[A],B=P[A+7]-P[A+1];if((R*B-U*k)*x<0)for(let V=0;V<3;V++){let H=P[A+3+V];P[A+3+V]=P[A+6+V],P[A+6+V]=H}}let E=new bt;E.setAttribute("position",new Ve(P,3)),E.setAttribute("uv",new Ve(L,2)),E.computeVertexNormals(),f(T,E),d(Oe(1842462,{rough:.9}),0,2,x*(a+.12),1.05,2.05,.24);for(let A=0;A<4;A++)d(Oe(2895150,{rough:.8}),0,2,x*(a+.03+A*.055),1.09,2.09,.015)}}{let x=t[t.length-1][1];if(l){let S=Oe(8224897,{rough:.6,metal:.2}),D=Oe(6975089,{rough:.6,metal:.3});for(let P of[-4.4,4.4]){y(S,0,x+.08,P,1.9,.16,3.3,.35);for(let L=-5;L<=5;L++)d(D,0,x+.165,P+L*.26,1.4,.01,.07)}}else{let S=Oe(12172736,{rough:.45,metal:.55}),D=Oe(4869713,{rough:.6,metal:.4});for(let P of[-4.6,4.6]){y(S,0,x+.14,P,1.9,.28,2.6,.2);for(let L of[-1,1])g(D,L*.45,x+.29,P,.32,.03,"y",16)}}for(let S of[-1,1])d(Oe(7238261,{rough:.5,metal:.6}),S*(t[5][0]-.02),c,0,.05,.05,o);if(!l&&!e&&i!=="nex"){let S=Oe(3948353,{rough:.5,metal:.6}),D=Oe(14078664,{rough:.4}),P=1.2;for(let N of[-1,1])g(D,N*.5,x+.12,P,.08,.22,"y",8);d(S,0,x+.26,P,1.2,.06,.6);let L=(N,E,A,R,U,k,B)=>{let V=new W(N,E,A),H=new W(R,U,k),he=V.distanceTo(H),_e=new tn(B,B,he,6);_e.applyQuaternion(new yn().setFromUnitVectors(new W(0,1,0),H.clone().sub(V).normalize())),_e.translate((N+R)/2,(E+U)/2,(A+k)/2),f(S,_e)},F=4.95;L(0,x+.3,P-.3,0,x+.85,P+.9,.05),L(0,x+.85,P+.9,0,F-.05,P-.2,.035),d(S,0,F,P-.2,1.8,.05,.1),d(S,0,F-.06,P-.2,1.4,.04,.3)}}{let x=Oe(1513498,{rough:.85}),S=Oe(5001041,{rough:.6,metal:.4}),D=Oe(2763564,{rough:.7,metal:.3});d(x,0,.94,0,2.5,.1,o-6.4);let P=Yt(i.length*3+(e?1:0));for(let L=-a+4.6;L<a-4.6;){let F=.8+P()*1.8,N=(P()<.5?-1:1)*(.55+P()*.35);d(P()<.5?S:D,N,.68,L+F/2,.7+P()*.4,.45+P()*.15,F),L+=F+.2+P()*.6}if(l&&d(Oe(3948096,{rough:.6,metal:.3}),0,.9,0,t[0][0]*2-.04,.16,o-5.6),i==="nex")for(let L of[-1,1])d(Oe(6119780,{rough:.6,metal:.3}),L*(t[0][0]-.06),.72,0,.04,.5,o-6.2)}{let x=Oe(2960169,{rough:.6,metal:.5}),S=Oe(3814448,{rough:.4,metal:.7}),D=Oe(10131606,{rough:.25,metal:.9}),P=Oe(4867908,{rough:.5,metal:.5}),L=l?.7175:.5335;for(let F of[-a+2.6,a-2.6]){for(let N of[-1,1]){d(x,N*(L+.3),.62,F,.14,.22,2.5);for(let E of[-1.05,1.05])d(x,N*(L+.3),.46,F+E,.2,.24,.36),g(P,N*(L+.3),.66,F+E,.09,.22,"y",8),g(S,N*(L+.02),.43,F+E,.43,.1,"x",18),g(D,N*L,.43,F+E,.43,.04,"x",18);l&&(d(x,N*1.25,.45,F,.5,.08,.35),d(Oe(5920336,{rough:.5,metal:.6}),N*1.45,.22,F,.3,.05,.4))}for(let N of[-1.05,1.05])g(x,0,.43,F+N,.08,2*L,"x",8);d(x,0,.78,F,2,.16,.5)}}for(let[x,S]of h){let D=ci(S.map(P=>{let L=P.clone();for(let F of Object.keys(L.attributes))F!=="position"&&F!=="normal"&&F!=="uv"&&L.deleteAttribute(F);return L}),!1);D&&p.add(new ft(D,x))}return p.traverse(x=>{x instanceof ft&&(x.castShadow=!0,x.receiveShadow=!0)}),{name:i+(e?"_cab":""),kind:i,cab:e,len:s,group:p}}function Gy(i,e,t,n,r,s,o,a=22){let l=n*n/(2*r),c=n/r;return u=>{let p=u-s;if(p<-c){let y=e-l+(p+c)*n;return y<i?null:y}if(p<0){let y=p+c;return e-l+n*y-.5*r*y*y}if(p<o)return e;let h=p-o,f=a/r,d=h<f?e+.5*r*h*h:e+.5*r*f*f+a*(h-f);return d>t?null:d}}function Nd(i){let t=l=>c=>i.railY(l.at(c).x,l.at(c).z),n=l=>l.reversed(),r=(l,c,u,p,h=0)=>(p>0?u:l.len-u)+c*20.5/2+h,s=[],o=i.tracks,a=(l,c,u,p,h,f,d=0)=>{let y=o[c],g=i.mids[c],m=u>0?y:n(y),v=r(y,p,g,u,d),_=l==="rapid"?25:16,b=l==="rapid"?25:22;s.push({kind:l,path:m,y:t(m),cars:p,len:20,gap:.5,head:Gy(80,v,m.len-40,_,.9,h,f,b)})};a("rapid",2,-1,15,36,36),a("local",1,1,10,30,30),a("rapid",3,1,15,62,24),a("local",0,-1,10,55,30);for(let l of[...s]){let c=l.head,u=l.kind==="rapid"?11:l.cars,p=l.kind==="rapid"?(l.path===o[3]?1:-1)*4*20.5/2:0;s.push({...l,cars:u,head:h=>{let f=c(h-120);return f===null?null:f+p}})}for(let l of Vy){let c=o[3],u=ky,p=12,h=2*Ud,f=p*20.5+h,d=i.mids[3];s.push({kind:"nex",path:c,y:t(c),cars:p,len:20,gap:.5,split:6,splitGap:h,head:y=>{let g=d+u*(y-l);return g<80||g-f>c.len+50?null:g}})}return{runs:s,period:240}}var ky=33.3,Vy=[18,132],Ud=3.4;function Fd(i,e){let t=[];for(let n of i.runs){let r=(e%i.period+i.period)%i.period;for(let s of[r-i.period,r,r+i.period]){let o=n.head(s);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-(n.split&&a>=n.split?n.splitGap:0)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),p=n.path.at(c),h=n.y(l),f=n.y(c),d=new W((u.x+p.x)/2,(h+f)/2,(u.z+p.z)/2),y=new W(u.x-p.x,h-f,u.z-p.z).normalize(),g=new W().crossVectors(y,new W(0,1,0)).normalize(),m=new W().crossVectors(g,y),v=new ht().makeBasis(g.multiplyScalar(-1),m,y).setPosition(d),_=a===0||a===n.cars-1||!!n.split&&(a===n.split-1||a===n.split);(a===n.cars-1||!!n.split&&a===n.split-1)&&v.multiply(new ht().makeRotationY(Math.PI)),t.push({kind:n.kind,cab:_,front:a===0,m:v})}}}return t}function Hy(i){return(e,t,n=0)=>{let r=Sn(e,t);if(r.u<xo[0]-20||r.u>xo[1]+20)return!1;let s=i.vAt(0,r.u);return s!==s?!1:r.v>s-3.6-n&&r.v<s+50+n}}function Wy(i,e,t){let n=i.roads.filter(a=>Ol[a.k]&&!a.bridge).map(a=>({w:Ol[a.k],g:a.g})),r=(a,l,c)=>{let u=1e9;for(let p=1;p<c.length;p++){let h=c[p-1][0],f=c[p-1][1],d=c[p][0]-h,y=c[p][1]-f,g=d*d+y*y||1,m=Math.max(0,Math.min(1,((a-h)*d+(l-f)*y)/g));u=Math.min(u,Math.hypot(a-h-d*m,l-f-y*m))}return u},s=(a,l,c)=>{let u=!1;for(let p=0,h=c.length-1;p<c.length;h=p++){let[f,d]=c[p],[y,g]=c[h];d>l!=g>l&&a<(y-f)*(l-d)/(g-d)+f&&(u=!u)}return u},o=t.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,c)=>{if(e(a,l,c+1))return!1;for(let u of n)if(r(a,l,u.g)<u.w/2+c)return!1;for(let u of o)if(Math.abs(u.g[0][0]-a)<150&&Math.abs(u.g[0][1]-l)<150&&s(a,l,u.g))return!1;return!0}}async function Od(i,e=()=>{},t={}){Hf("summer");let[n,r,s,o,a,l]=await Promise.all([i.bin("dem_near.bin"),i.bin("dem_far.bin"),i.json("osm.json"),i.json("plateau.json"),i.image("photo_near.jpg"),i.image("photo_far.jpg")]);await Wf(i.texture,t.normals),po.length=0,Il.length=0,fu(!0),await e("data");let c=new Ul(mu(n),mu(r)),u=od(s),p=Hy(u);c.flatten(()=>!1),c.override=(m,v,_)=>p(m,v,6)?fr:_;let h=new Dt;h.add($f(c,gu(a,640,c),gu(l,3e3,c),t.detail??1)),await e("ground"),h.add(ud(u)),h.add(md(u)),await e("rail");let f=(m,v)=>p(m,v,0),d=o.buildings.map((m,v)=>({id:-1-v,key:m.id,g:m.g,h:m.h,lv:null,mh:null,ml:null,part:!1,k:"yes"}));fu(!1),h.add(Sd(d,c,f,{radius:1400,keep:()=>!0})),h.add(Td(s,c,Wy(s,p,d))),h.add(wd(s,u,c,(m,v)=>p(m,v,0))),await e("town");let y=Nd(u),g=[];for(let m of["local","rapid","nex"])for(let v of[!1,!0])g.push(Dd(m,v));return{world:h,ground:c,lines:u,models:g,timetable:y,walkways:[...po],obstacles:[...Il]}}var mr={path:""};async function Bd(i){let e=await fetch(mr.path+"textures/"+i+".jpg");if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+i+".jpg");let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0);let r=new Kt(n);return r.name=i,r.colorSpace=i.endsWith("_nor")?Bn:Lt,r.anisotropy=8,r.wrapS=r.wrapT=Wt,r.needsUpdate=!0,r}var zd={bin:async i=>{let e=await fetch(mr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.arrayBuffer()},json:async i=>{let e=await fetch(mr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.json()},image:async i=>{let e=await fetch(mr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");return n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0),n},texture:Bd};function Xy(i){let e=new Float32Array(i.length);for(let t=0;t<i.length;t++)e[t]=rr.fromHalfFloat(i[t]);return e}function Gd(i){let e=new DataView(i),t=n=>e.getFloat32(16+n*4,!0);return{nu:e.getUint32(4,!0),nv:e.getUint32(8,!0),ny:e.getUint32(12,!0),u0:t(0),v0:t(1),y0:t(2),pu:t(3),pv:t(4),py:t(5),data:new Uint8Array(i,3,1)[0]===50?Xy(new Uint16Array(i,40)):new Float32Array(i,40)}}function qy(i){let e=i.nu*i.nv*i.ny,t=[];for(let n=0;n<6;n++){let r=new Uint16Array(e*4);for(let o=0;o<e;o++){for(let a=0;a<3;a++)r[o*4+a]=rr.toHalfFloat(Math.max(0,i.data[o*18+n*3+a]));r[o*4+3]=rr.toHalfFloat(1)}let s=new Or(r,i.nu,i.nv,i.ny);s.format=ln,s.type=Bt,s.minFilter=s.magFilter=Ot,s.wrapS=s.wrapT=s.wrapR=Gn,s.needsUpdate=!0,t.push(s)}return t}function kd(i,e,t){let n=qy(e),r={giTex0:{value:n[0]},giTex1:{value:n[1]},giTex2:{value:n[2]},giTex3:{value:n[3]},giTex4:{value:n[4]},giTex5:{value:n[5]},giOrigin:{value:new W(e.u0,e.v0,e.y0)},giPitch:{value:new W(e.pu,e.pv,e.py)},giCount:{value:new W(e.nu,e.nv,e.ny)},giAxes:{value:new Et(Jt.x,Jt.z,Pn.x,Pn.z)},giScale:{value:t}},s=new Set;return i.traverse(o=>{if(!(o instanceof ft))return;let a=o.material;if(!(a instanceof $t)||s.has(a))return;s.add(a);let l=a.onBeforeCompile,c=a.customProgramCacheKey(),u=a.userData,p=typeof u.weather=="number"?u.weather:1,h=!(u.organic||u.canopy||u.indoor||u.lamp||u.clean)&&!a.transparent&&a.emissive.r+a.emissive.g+a.emissive.b<=0&&p>0;a.onBeforeCompile=(f,d)=>{l?.call(a,f,d),Object.assign(f.uniforms,r,{weatherAmt:{value:p}}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGiWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          { vec4 gp=vec4(transformed,1.0);
            #ifdef USE_INSTANCING
              gp=instanceMatrix*gp;
            #endif
            vGiWorld=(modelMatrix*gp).xyz; }`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vGiWorld;
        uniform highp sampler3D giTex0,giTex1,giTex2,giTex3,giTex4,giTex5;
        uniform vec3 giOrigin,giPitch,giCount;uniform vec4 giAxes;uniform float giScale;uniform float weatherAmt;
        ${h?`
        float wvh(ivec2 p){uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;h^=h>>16;h*=2246822519u;h^=h>>13;return float(h&65535u)/65535.;}
        float wvn(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
          float a=wvh(k),b=wvh(k+ivec2(1,0)),c=wvh(k+ivec2(0,1)),d=wvh(k+ivec2(1,1));return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;}`:""}`).replace("#include <map_fragment>",h?`#include <map_fragment>
        { // age: grime blotches and rain streaks (src/render.cpp weatherK)
          vec3 n=normalize(cross(dFdx(vGiWorld),dFdy(vGiWorld)));
          float vert=1.-abs(n.y),a=abs(n.x)>abs(n.z)?vGiWorld.z:vGiWorld.x;
          vec2 p=vert>.5?vec2(a,vGiWorld.y):vGiWorld.xz;
          float g=wvn(p*.7)*.6+wvn(p*2.3+vec2(17,3))*.4;
          // (gentle, as the WASM renderer: strong blotches read as CG noise)
          float k=.95-.2*smoothstep(.45,.85,g);
          if(vert>.5){float st=wvn(vec2(a*3.5,vGiWorld.y*.35+5.));k*=1.-.22*smoothstep(.5,.9,st)*vert;}
          k=1.-(1.-k)*weatherAmt;
          float t=min(1.,(1.-k)*2.2);
          diffuseColor.rgb*=k*vec3(1.,1.-.07*t,1.-.18*t);
        }`:"#include <map_fragment>").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        {
          vec3 nw=normalize(inverseTransformDirection(geometryNormal,viewMatrix));
          vec3 p=vGiWorld+nw*.7;   // clear of the probes inside solids (cells are 1-1.25 m)
          vec3 t=vec3(dot(p.xz,giAxes.zw),p.y,dot(p.xz,giAxes.xy));      // (v, y, u)
          vec3 g=(vec3(t.z,t.x,t.y)-giOrigin)/giPitch;                     // (u, v, y) in cells
          vec3 uvw=(g+.5)/giCount;
          vec3 edge=min(g,giCount-1.-g);
          float inside=smoothstep(0.,2.,min(edge.x,min(edge.y,edge.z)));
          if(inside>0.){
            vec3 nl=vec3(dot(nw.xz,giAxes.zw),nw.y,dot(nw.xz,giAxes.xy));   // (v, y, u)
            vec3 w=nl*nl;
            vec3 e=(nl.x>=0.?texture(giTex0,uvw).rgb:texture(giTex1,uvw).rgb)*w.x
                  +(nl.y>=0.?texture(giTex2,uvw).rgb:texture(giTex3,uvw).rgb)*w.y
                  +(nl.z>=0.?texture(giTex4,uvw).rgb:texture(giTex5,uvw).rgb)*w.z;
            vec3 giIrr=e*PI*giScale;
            // Reflections dim with the ambient light (canopies, rooms).
            float ratio=clamp(dot(giIrr,vec3(.2126,.7152,.0722))/max(1e-3,dot(iblIrradiance,vec3(.2126,.7152,.0722))),0.,1.5);
            #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
              radiance*=mix(1.,ratio,inside);
            #endif
            iblIrradiance=mix(iblIrradiance,giIrr,inside);
          }
        }`)},a.customProgramCacheKey=()=>"gi"+(h?"w":"")+c,a.needsUpdate=!0}),s.size}var Ln=new URLSearchParams(location.search),Yy=document.getElementById("status"),Pu=i=>{Yy.textContent=i},Iu=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i);return e.arrayBuffer()};function Zy(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getUint32(8,!0),r=new Uint8Array(i,12),s=new Float32Array(t*n*4);for(let a=0;a<n;a++)for(let l=0;l<t;l++){let c=a*t+l,u=((n-1-a)*t+l)*4,p=r[c*4+3],h=p?Math.pow(2,p-136):0;s[u]=(r[c*4]+.5)*h,s[u+1]=(r[c*4+1]+.5)*h,s[u+2]=(r[c*4+2]+.5)*h,s[u+3]=1}let o=new Jn(s,t,n,ln,Cn);return o.mapping=Yr,o.colorSpace=ir,o.magFilter=o.minFilter=Ot,o.generateMipmaps=!1,o.wrapS=Wt,o.needsUpdate=!0,o}async function Ky(i,e,t,n,r){let s=await(await fetch(`../data/clouds_${t}.json`)).json(),o=await new Ns().loadAsync(`../data/clouds_${t}.webp`);o.colorSpace=Bn,o.premultiplyAlpha=!1,o.generateMipmaps=!1,o.minFilter=o.magFilter=Ot,o.wrapS=Wt;let a=await Iu(`../data/clouds_${t}_clear.bin`),l=new DataView(a),c=l.getUint32(4,!0),u=l.getUint32(8,!0),p=new Float32Array(a,12,c*u*3),h=new Float32Array(c*u*4);for(let g=0;g<c*u;g++)h[g*4]=p[g*3],h[g*4+1]=p[g*3+1],h[g*4+2]=p[g*3+2],h[g*4+3]=1;let f=new Jn(h,c,u,ln,Cn);f.magFilter=f.minFilter=Ot,f.wrapS=Wt,f.needsUpdate=!0;let d=new Ct({side:dn,depthWrite:!1,fog:!1,uniforms:{pano:{value:i},layer:{value:o},clear:{value:f},sun:{value:e},e0:{value:s.e0},e1:{value:s.e1},S:{value:s.scale},view:{value:n},sat:{value:r}},vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float e0,e1,S,view,sat;
      void main(){
        vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.,1.));
        float u=fract(.5+(atan(d.z,d.x)-atan(sun.z,sun.x))/6.2831853);
        vec3 v=texture2D(pano,vec2(u,.5+el/3.14159265)).rgb;
        float wt=smoothstep(e1-.06,e1,el);
        if(d.y>0.&&wt<1.)v=mix(texture2D(clear,vec2(u,1.-el/1.5707963)).rgb,v,wt);
        if(el>=e0&&el<=e1){
          float f=(el-e0)/(e1-e0);
          vec3 c=texture2D(layer,vec2(u,.5+.5*f)).rgb;float a=texture2D(layer,vec2(u,.5*f)).r;
          float k=1.-wt;
          v=v*(1.-a*k)+pow(c,vec3(2.2))*S*k;
        }
        float l=dot(v,vec3(.2126,.7152,.0722));
        v=(vec3(l)+(v-vec3(l))*sat)*view;
        gl_FragColor=vec4(v,1.);
      }`}),y=new ft(new Is(8e3,64,32),d);return y.frustumCulled=!1,y.renderOrder=-1,y}async function Jy(){let i=new yl({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(innerWidth,innerHeight),i.toneMapping=lr,i.toneMappingExposure=Number(Ln.get("exposure")??1.6),i.shadowMap.enabled=!0,i.shadowMap.type=Pa,document.body.prepend(i.domElement),Pu("\u5730\u5F62\u3068\u5EFA\u7269\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D"),mr.path="../";let e=Ln.get("sky")==="overcast"?"overcast":"clear",t=await Iu(`../data/sky_${e}.bin`),{world:n,models:r,timetable:s}=await Od(zd,F=>Pu("\u7D44\u307F\u7ACB\u3066\u4E2D: "+F),{normals:!0}),o=new xs,a=Zy(t);o.environment=a,o.environmentIntensity=1;let l=e==="clear"?new W(-.811,.485,.328).normalize():new W(-.45,.75,.48).normalize();o.environmentRotation.set(0,Math.atan2(l.z,l.x),0);let c=await Ky(a,l,e,e==="clear"?1.35:.62,e==="clear"?1.4:1.3);o.add(c);let u=new Fs(16773856,e==="clear"?16:.6);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let p=220;if(Object.assign(u.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:1,far:1200}),u.shadow.bias=-4e-4,u.shadow.normalBias=.06,u.shadow.radius=6,o.add(u,u.target),o.fog=new gs(12106948,6e-4),o.add(n),Ln.get("gi")!=="0")try{let F=Gd(await Iu(`../data/gi_${e}.bin`));console.log("gi materials",kd(n,F,Number(Ln.get("gis")??.5)))}catch(F){console.warn("no gi",F)}n.traverse(F=>{if(F instanceof ft&&F.material.userData?.water){let N=F.geometry.clone();N.translate(0,-bu,0),N.rotateX(Math.PI/2);let E=new fo(N,{textureWidth:innerWidth,textureHeight:innerHeight,color:10134432,clipBias:.003}),A=E.material;A.fragmentShader=A.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","vec3 body=vec3(.028,.036,.03);gl_FragColor=vec4(mix(body,base.rgb*color,.82),1.);"),E.rotation.x=-Math.PI/2,E.position.y=bu,F.visible=!1,F.parent.add(E)}});{let F=[];if(n.traverse(N=>{N instanceof ft&&N.material.name==="facade_glass"&&F.push(N.material)}),F.length){let N=new hr(512,{type:Bt,generateMipmaps:!0,minFilter:Qn}),E=new Wi(4,4e3,N);E.position.set(40,55,25),o.add(E),n.traverse(A=>{A instanceof ft&&A.material.name==="facade_glass"&&(A.visible=!1)}),E.update(i,o),n.traverse(A=>{A instanceof ft&&A.material.name==="facade_glass"&&(A.visible=!0)});for(let A of F){A.envMap=N.texture,A.envMapIntensity=.4;let R=A.onBeforeCompile,U=A.customProgramCacheKey();A.onBeforeCompile=(k,B)=>{R?.call(A,k,B),k.fragmentShader=k.fragmentShader.replace("#include <color_fragment>",`
            float glassPane=1.-clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*6.,0.,.85);
            #include <color_fragment>
            { vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;
              float tb=clamp(.38+dot(tn,vec3(.2126,.7152,.0722))*1.2,.38,1.15);
              diffuseColor.rgb=mix(diffuseColor.rgb,(.5+.5*tn/mx)*tb*.38,glassPane); }`).replace("#include <metalness_fragment>",`#include <metalness_fragment>
metalnessFactor=mix(.1,1.,glassPane);`).replace("#include <opaque_fragment>",`{ vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;float tl=dot(tn,vec3(.2126,.7152,.0722));
              outgoingLight*=mix(vec3(1.),(.25+.75*tn/mx)*mix(.6,1.,clamp(tl*2.5,0.,1.)),glassPane); }
            #include <opaque_fragment>`)},A.customProgramCacheKey=()=>U+"|glass",A.needsUpdate=!0}}}let h=new Map;for(let F of r)h.set(F.name,F.group);let f=new Dt;o.add(f);let d=Number(Ln.get("t")??0),y=()=>{f.clear();for(let F of Fd(s,d)){let N=h.get(F.kind+(F.cab?"_cab":"")).clone();N.matrixAutoUpdate=!1,N.matrix.copy(F.m),f.add(N)}};y();let g=()=>Ln.get("fov")?Number(Ln.get("fov")):id(innerWidth/innerHeight),m=new wn(g(),innerWidth/innerHeight,.1,9e3),v={yaw:di.yaw,pitch:di.pitch};m.position.set(di.x,di.y,di.z);let b={photo:di,aerial:{x:-178,y:120,z:302.7,yaw:-1.154,pitch:-.35},local:{x:-38,y:5.05,z:16.8,yaw:-.69,pitch:-.02}}[Ln.get("view")??"photo"]??di;m.position.set(b.x,b.y,b.z),v.yaw=b.yaw,v.pitch=b.pitch,Ln.get("yaw")&&(v.yaw=Number(Ln.get("yaw"))),Ln.get("pitch")&&(v.pitch=Number(Ln.get("pitch")));let T=new Sl(i);T.addPass(new Tl(o,m));let M=new lo(o,m,innerWidth,innerHeight);M.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1,samples:16}),M.blendIntensity=.9,Ln.get("ao")!=="0"&&T.addPass(M),T.addPass(new El),T.addPass(new $r({uniforms:{tDiffuse:{value:null},warm:{value:e==="clear"?new W(1.035,1,.95):new W(1,1,1)},curve:{value:e==="clear"?.35:.15}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 warm;uniform float curve;varying vec2 vUv;
      void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 v=clamp(c.rgb*warm,0.,1.);v+=(v*v*(3.-2.*v)-v)*curve;
        vec2 d=vUv-.5;v*=1.-.35*dot(d,d);gl_FragColor=vec4(v,c.a);}`})),T.addPass(new Cl),addEventListener("resize",()=>{m.aspect=innerWidth/innerHeight,m.fov=g(),m.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight),T.setSize(innerWidth,innerHeight)});let x=new Set;addEventListener("keydown",F=>{if(x.add(F.code),F.code==="KeyT"&&(d=0,y()),F.code==="KeyY"){let N=new URLSearchParams(location.search);e==="clear"?N.set("sky","overcast"):N.delete("sky"),location.search=N.toString()}}),addEventListener("keyup",F=>x.delete(F.code)),i.domElement.addEventListener("click",()=>i.domElement.requestPointerLock?.()),addEventListener("mousemove",F=>{document.pointerLockElement===i.domElement&&(v.yaw+=F.movementX*.0022,v.pitch=Math.max(-1.4,Math.min(1.4,v.pitch-F.movementY*.0022)))});let S=Ln.get("still")===null,D=performance.now(),P=0;function L(F){let N=Math.min(.05,(F-D)/1e3);D=F;let E=(x.has("ShiftLeft")?14:4)*N,A=yu(v.yaw,0),R=new W(-A.z,0,A.x);x.has("KeyW")&&m.position.addScaledVector(A,E),x.has("KeyS")&&m.position.addScaledVector(A,-E),x.has("KeyD")&&m.position.addScaledVector(R,E),x.has("KeyA")&&m.position.addScaledVector(R,-E),x.has("KeyE")&&(m.position.y+=E),x.has("KeyQ")&&(m.position.y-=E),m.lookAt(m.position.clone().add(yu(v.yaw,v.pitch))),S&&P>4&&(d+=N,y());let U=m.position.clone().addScaledVector(A,p*.6);u.target.position.copy(U),u.position.copy(U).addScaledVector(l,500),c.position.copy(m.position),T.render(N),++P===4&&(document.body.classList.add("ready"),window.__ready=!0),requestAnimationFrame(L)}requestAnimationFrame(L)}Jy().catch(i=>{console.error(i),Pu("\u30A8\u30E9\u30FC: "+(i?.message??i))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
