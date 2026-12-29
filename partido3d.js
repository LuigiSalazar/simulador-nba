var Partido3D=(()=>{var yl=Object.defineProperty;var Sd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var wd=Object.prototype.hasOwnProperty;var Td=(i,t)=>{for(var e in t)yl(i,e,{get:t[e],enumerable:!0})},Ad=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of bd(t))!wd.call(i,s)&&s!==e&&yl(i,s,{get:()=>t[s],enumerable:!(n=Sd(t,s))||n.enumerable});return i};var Ed=i=>Ad(yl({},"__esModule",{value:!0}),i);var Hx={};Td(Hx,{montar:()=>Gx});var Bh=0,Ql=1,zh=2;var _s=1,kh=2,Qs=3,es=0,bn=1,Fn=2,vs=0,tr=1,tc=2,ec=3,nc=4,Vh=5;var ys=100,Gh=101,Hh=102,Wh=103,Xh=104,qh=200,Yh=201,$h=202,Zh=203,ic=204,sc=205,Jh=206,Kh=207,jh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,Va=0,Ga=1,Ha=2,qs=3,Wa=4,Xa=5,qa=6,Ya=7,vo=0,ru=1,au=2,bi=0,rc=1,ac=2,oc=3,Yr=4,lc=5,cc=6,hc=7;var uc=300,ki=301,ns=302,$r=303,Zr=304,ms=1e3,pi=1001,$a=1002,en=1003,yo=1004;var dc=1005;var Pn=1006,ou=1007;var Ms=1008;var kn=1009,fc=1010,pc=1011,er=1012,Mo=1013,li=1014,Yn=1015,ci=1016,So=1017,bo=1018,Ss=1020,mc=35902,gc=35899,xc=1021,_c=1022,hi=1023,gi=1026,wi=1027,wo=1028,To=1029,is=1030,Ao=1031;var Eo=1033,Jr=33776,Kr=33777,jr=33778,Qr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Lo=36196,Do=37492,No=37496,Uo=37488,Fo=37489,ta=37490,Oo=37491,Bo=37808,zo=37809,ko=37810,Vo=37811,Go=37812,Ho=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,$o=37818,Zo=37819,Jo=37820,Ko=37821,jo=36492,Qo=36494,tl=36495,el=36283,nl=36284,ea=36285,il=36286;var Sr=2300,Za=2301,za=2302,Xl=2303,ql=2400,Yl=2401,$l=2402;var lu=3200;var na=0,cu=1,Vi="",tn="srgb",br="srgb-linear",wr="linear",He="srgb";var ka=7680;var hu=519,uu=512,du=513,fu=514,vc=515,pu=516,mu=517,yc=518,Mc=519,gu=35044,nr=35048;var Sc="300 es",jn=2e3,Ys=2001;function Rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cd.Float16Array=Float16Array);function Id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=Tr("canvas");return i.style.display="block",i}var hh={},$s=null;function bc(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function _u(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=_u(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=_u(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in hh||(hh[t]=!0,de(...i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yu={[Va]:Va,[Ha]:qa,[Wa]:Wa,[qs]:Xa,[Ga]:Ga,[qa]:Ha,[Ya]:Ya,[Xa]:qs},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,Ja=180/Math.PI;function ia(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function Sl(i,t,e){return(1-e)*i+e*t}function sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cc=class Cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var ue=Cc,Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],p=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(p!==v||c!==u||l!==m||d!==x){let g=c*u+l*m+d*x+p*v;g<0&&(u=-u,m=-m,x=-x,v=-v,g=-g);let f=1-o;if(g<.9995){let _=Math.acos(g),R=Math.sin(_);f=Math.sin(f*_)/R,o=Math.sin(o*_)/R,c=c*f+u*o,l=l*f+m*o,d=d*f+x*o,p=p*f+v*o}else{c=c*f+u*o,l=l*f+m*o,d=d*f+x*o,p=p*f+v*o;let _=1/Math.sqrt(c*c+l*l+d*d+p*p);c*=_,l*=_,d*=_,p*=_}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],p=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+d*p+c*m-l*u,t[e+1]=c*x+d*u+l*p-o*m,t[e+2]=l*x+d*m+o*u-c*p,t[e+3]=d*x-o*p-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),p=o(r/2),u=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*d*p+l*m*x,this._y=l*m*p-u*d*x,this._z=l*d*x+u*m*p,this._w=l*d*p-u*m*x;break;case"YXZ":this._x=u*d*p+l*m*x,this._y=l*m*p-u*d*x,this._z=l*d*x-u*m*p,this._w=l*d*p+u*m*x;break;case"ZXY":this._x=u*d*p-l*m*x,this._y=l*m*p+u*d*x,this._z=l*d*x+u*m*p,this._w=l*d*p-u*m*x;break;case"ZYX":this._x=u*d*p-l*m*x,this._y=l*m*p+u*d*x,this._z=l*d*x-u*m*p,this._w=l*d*p+u*m*x;break;case"YZX":this._x=u*d*p+l*m*x,this._y=l*m*p+u*d*x,this._z=l*d*x-u*m*p,this._w=l*d*p-u*m*x;break;case"XZY":this._x=u*d*p-l*m*x,this._y=l*m*p-u*d*x,this._z=l*d*x+u*m*p,this._w=l*d*p+u*m*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],p=e[10],u=n+o+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*l+a*p-o*d,this.y=n+c*d+o*l-r*p,this.z=s+c*p+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var G=Ic,bl=new G,uh=new Wn,Pc=class Pc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],p=n[7],u=n[2],m=n[5],x=n[8],v=s[0],g=s[3],f=s[6],_=s[1],R=s[4],b=s[7],A=s[2],w=s[5],h=s[8];return r[0]=a*v+o*_+c*A,r[3]=a*g+o*R+c*w,r[6]=a*f+o*b+c*h,r[1]=l*v+d*_+p*A,r[4]=l*g+d*R+p*w,r[7]=l*f+d*b+p*h,r[2]=u*v+m*_+x*A,r[5]=u*g+m*R+x*w,r[8]=u*f+m*b+x*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],p=d*a-o*l,u=o*c-d*r,m=l*r-a*c,x=e*p+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=p*v,t[1]=(s*l-d*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(d*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var pe=Pc,wl=new pe,dh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Le=Nd();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Tr("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Fd=0,Al=new G,Ln=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=Pn,a=Ms,o=hi,c=kn,l=i.DEFAULT_ANISOTROPY,d=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ia(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=uc;Ln.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],p=c[8],u=c[1],m=c[5],x=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,b=(m+1)/2,A=(f+1)/2,w=(d+u)/4,h=(p+v)/4,y=(x+g)/4;return R>b&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=h/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=h/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-x)*(g-x)+(p-v)*(p-v)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(p-v)/_,this.z=(u-d)/_,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var Ze=Lc,ja=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _o=class _o{constructor(t,e,n,s,r,a,o,c,l,d,p,u,m,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,d,p,u,m,x,v,g)}set(t,e,n,s,r,a,o,c,l,d,p,u,m,x,v,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=p,f[14]=u,f[3]=m,f[7]=x,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*d,m=a*p,x=o*d,v=o*p;e[0]=c*d,e[4]=-c*p,e[8]=l,e[1]=m+x*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*d,m=c*p,x=l*d,v=l*p;e[0]=u+v*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=m*o-x,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*d,m=c*p,x=l*d,v=l*p;e[0]=u-v*o,e[4]=-a*p,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*d,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*d,m=a*p,x=o*d,v=o*p;e[0]=c*d,e[4]=x*l-m,e[8]=u*l+v,e[1]=c*p,e[5]=v*l+u,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,x=o*c,v=o*l;e[0]=c*d,e[4]=v-u*p,e[8]=x*p+m,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=m*p+x,e[10]=u-v*p}else if(t.order==="XZY"){let u=a*c,m=a*l,x=o*c,v=o*l;e[0]=c*d,e[4]=-p,e[8]=l*d,e[1]=u*p+v,e[5]=a*d,e[9]=m*p-x,e[2]=x*p-m,e[6]=o*d,e[10]=v*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),qi.crossVectors(n,Gn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),qi.crossVectors(n,Gn)),qi.normalize(),fa.crossVectors(Gn,qi),s[0]=qi.x,s[4]=fa.x,s[8]=Gn.x,s[1]=qi.y,s[5]=fa.y,s[9]=Gn.y,s[2]=qi.z,s[6]=fa.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],p=n[5],u=n[9],m=n[13],x=n[2],v=n[6],g=n[10],f=n[14],_=n[3],R=n[7],b=n[11],A=n[15],w=s[0],h=s[4],y=s[8],I=s[12],T=s[1],z=s[5],k=s[9],F=s[13],W=s[2],it=s[6],P=s[10],Q=s[14],ot=s[3],at=s[7],ct=s[11],ft=s[15];return r[0]=a*w+o*T+c*W+l*ot,r[4]=a*h+o*z+c*it+l*at,r[8]=a*y+o*k+c*P+l*ct,r[12]=a*I+o*F+c*Q+l*ft,r[1]=d*w+p*T+u*W+m*ot,r[5]=d*h+p*z+u*it+m*at,r[9]=d*y+p*k+u*P+m*ct,r[13]=d*I+p*F+u*Q+m*ft,r[2]=x*w+v*T+g*W+f*ot,r[6]=x*h+v*z+g*it+f*at,r[10]=x*y+v*k+g*P+f*ct,r[14]=x*I+v*F+g*Q+f*ft,r[3]=_*w+R*T+b*W+A*ot,r[7]=_*h+R*z+b*it+A*at,r[11]=_*y+R*k+b*P+A*ct,r[15]=_*I+R*F+b*Q+A*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],p=t[6],u=t[10],m=t[14],x=t[3],v=t[7],g=t[11],f=t[15],_=c*m-l*u,R=o*m-l*p,b=o*u-c*p,A=a*m-l*d,w=a*u-c*d,h=a*p-o*d;return e*(v*_-g*R+f*b)-n*(x*_-g*A+f*w)+s*(x*R-v*A+f*h)-r*(x*b-v*w+g*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],p=t[9],u=t[10],m=t[11],x=t[12],v=t[13],g=t[14],f=t[15],_=e*o-n*a,R=e*c-s*a,b=e*l-r*a,A=n*c-s*o,w=n*l-r*o,h=s*l-r*c,y=d*v-p*x,I=d*g-u*x,T=d*f-m*x,z=p*g-u*v,k=p*f-m*v,F=u*f-m*g,W=_*F-R*k+b*z+A*T-w*I+h*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/W;return t[0]=(o*F-c*k+l*z)*it,t[1]=(s*k-n*F-r*z)*it,t[2]=(v*h-g*w+f*A)*it,t[3]=(u*w-p*h-m*A)*it,t[4]=(c*T-a*F-l*I)*it,t[5]=(e*F-s*T+r*I)*it,t[6]=(g*b-x*h-f*R)*it,t[7]=(d*h-u*b+m*R)*it,t[8]=(a*k-o*T+l*y)*it,t[9]=(n*T-e*k-r*y)*it,t[10]=(x*w-v*b+f*_)*it,t[11]=(p*b-d*w-m*_)*it,t[12]=(o*I-a*z-c*y)*it,t[13]=(e*z-n*I+s*y)*it,t[14]=(v*R-x*A-g*_)*it,t[15]=(d*A-p*R+u*_)*it,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,p=o+o,u=r*l,m=r*d,x=r*p,v=a*d,g=a*p,f=o*p,_=c*l,R=c*d,b=c*p,A=n.x,w=n.y,h=n.z;return s[0]=(1-(v+f))*A,s[1]=(m+b)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(u+f))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(x+R)*h,s[9]=(g-_)*h,s[10]=(1-(u+v))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let l=1/a,d=1/o,p=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=d,ii.elements[5]*=d,ii.elements[6]*=d,ii.elements[8]*=p,ii.elements[9]*=p,ii.elements[10]*=p,e.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,d=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===jn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ys)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,d=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===jn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ys)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_o.prototype.isMatrix4=!0;var De=_o,Ls=new G,ii=new De,Od=new G(0,0,0),Bd=new G(1,1,1),qi=new G,fa=new G,Gn=new G,ph=new De,mh=new Wn,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],p=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zd=0,gh=new G,Ds=new Wn,Pi=new De,pa=new G,gr=new G,kd=new G,Vd=new Wn,xh=new G(1,0,0),_h=new G(0,1,0),vh=new G(0,0,1),yh={type:"added"},Gd={type:"removed"},Ns={type:"childadded",child:null},El={type:"childremoved",child:null},Rl=!0,Cl=!0,on=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new _i,n=new Wn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new pe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(gr,pa,this.up):Pi.lookAt(pa,gr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),p=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=t}};on.DEFAULT_UP=new G(0,1,0);var Bn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=d.position.distanceTo(p.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Pd(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Le.workingToColorSpace(Tn.copy(this),t),Math.round(Ce(Tn.r*255,0,255))*65536+Math.round(Ce(Tn.g*255,0,255))*256+Math.round(Ce(Tn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=d<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=tn){Le.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(hs),si.s===0&&(si.h=hs.h),hs.s===0&&(hs.h=si.h);let n=Sl(si.h,hs.h,e),s=Sl(si.s,hs.s,e),r=Sl(si.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new se;se.NAMES=Mu;var Rr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new G,Li=new G,Pl=new G,Di=new G,Us=new G,Fs=new G,Mh=new G,Ll=new G,Dl=new G,Nl=new G,Ul=new Ze,Fl=new Ze,Ol=new Ze,Cr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Li.subVectors(n,e),Pl.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Li),c=ri.dot(Pl),l=Li.dot(Li),d=Li.dot(Pl),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,m=(l*c-o*d)*u,x=(a*d-o*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Li.subVectors(t,e),ri.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Ll.subVectors(t,n);let c=Us.dot(Ll),l=Fs.dot(Ll);if(c<=0&&l<=0)return e.copy(n);Dl.subVectors(t,s);let d=Us.dot(Dl),p=Fs.dot(Dl);if(d>=0&&p<=d)return e.copy(s);let u=c*p-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(Us,a);Nl.subVectors(t,r);let m=Us.dot(Nl),x=Fs.dot(Nl);if(x>=0&&m<=x)return e.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Fs,o);let g=d*x-m*p;if(g<=0&&p-d>=0&&m-x>=0)return Mh.subVectors(r,s),o=(p-d)/(p-d+(m-x)),e.copy(s).addScaledVector(Mh,o);let f=1/(g+v+u);return a=v*f,o=u*f,e.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xr),ga.subVectors(this.max,xr),Os.subVectors(t.a,xr),Bs.subVectors(t.b,xr),zs.subVectors(t.c,xr),!Bl(Wd,Os,Bs,zs,ga)))return!1;Yi.subVectors(Bs,Os),$i.subVectors(zs,Bs),us.subVectors(Os,zs);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-us.z,us.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,us.z,0,-us.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-us.y,us.x,0];return Bl(e,Os,Bs,zs,ga)?(xa.crossVectors(Yi,$i),e=[xa.x,xa.y,xa.z],Bl(e,Os,Bs,zs,ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,ma=new vi,Os=new G,Bs=new G,zs=new G,Yi=new G,$i=new G,us=new G,xr=new G,ga=new G,xa=new G,ds=new G,Wd=[1,0,0,0,1,0,0,0,1];function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),d=n.dot(ds);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var hn=new G,_a=new ue,Xd=0,Mn=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var Ir=class extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qd=new vi,_r=new G,zl=new G,Ji=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(zl)),this.expandByPoint(_r.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yd=0,Kn=new De,kl=new on,ks=new G,Hn=new vi,vr=new vi,di=new G,va=new G,ya=new G,Sn=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,Hn.min),ya.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(Hn.min,vr.min),ya.addVectors(Hn.max,vr.max),Hn.expandByPoint(va),Hn.expandByPoint(ya)):(Hn.expandByPoint(vr.min),Hn.expandByPoint(vr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)di.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(t,l),di.add(ks)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,c[I]=new G;let d=new G,p=new G,u=new G,m=new ue,x=new ue,v=new ue,g=new G,f=new G;function _(I,T,z){l[I]=l[T]=l[z]=1,d.fromBufferAttribute(n,I),p.fromBufferAttribute(n,T),u.fromBufferAttribute(n,z),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,T),v.fromBufferAttribute(r,z),p.sub(d),u.sub(d),x.sub(m),v.sub(m);let k=1/(x.x*v.y-v.x*x.y);isFinite(k)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(k),f.copy(u).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(k),o[I].add(g),o[T].add(g),o[z].add(g),c[I].add(f),c[T].add(f),c[z].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,T=R.length;I<T;++I){let z=R[I],k=z.start,F=z.count;for(let W=k,it=Math.min(t.count,k+F);W<it;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let b=new G,A=new G,w=new G,h=new G;function y(I){w.fromBufferAttribute(s,I),h.copy(w);let T=o[I];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(h.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(h,b).normalize()),A.crossVectors(h,T);let k=A.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,k)}for(let I=0,T=n.count;I<T;++I)l[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,d=new G,p=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,p=o.normalized,u=new l.constructor(c.length*d),m=0,x=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*d;for(let f=0;f<d;f++)u[x++]=l[m++]}return new Mn(u,d,p)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,p=l.length;d<p;d++){let u=l[d],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let p=0,u=l.length;p<u;p++){let m=l[p];d.push(m.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],p=r[l];for(let u=0,m=p.length;u<m;u++)d.push(p[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new G,$d=new G,Zd=new pe,oi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vl.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,Oi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=tr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new G,Gl=new G,Ma=new G,Sa=new G,to=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gl.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Sa.dot(this.direction),c=-Sa.dot(Ma),l=Sa.lengthSq(),d=Math.abs(1-a*a),p,u,m,x;if(d>0)if(p=a*c-o,u=a*o-c,x=r*d,p>=0)if(u>=-x)if(u<=x){let v=1/d;p*=v,u*=v,m=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Gl).addScaledVector(Ma,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,p=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,v=e.y-a.y,g=e.z-a.z,f=n.x-a.x,_=n.y-a.y,R=n.z-a.z,b=Math.abs(c),A=Math.abs(l),w=Math.abs(d),h,y,I,T,z,k,F,W,it,P,Q,ot;if(b>=A&&b>=w?(I=c,k=p,it=x,ot=f,c>=0?(h=l,y=d,T=u,z=m,F=v,W=g,P=_,Q=R):(h=d,y=l,T=m,z=u,F=g,W=v,P=R,Q=_)):A>=w?(I=l,k=u,it=v,ot=_,l>=0?(h=d,y=c,T=m,z=p,F=g,W=x,P=R,Q=f):(h=c,y=d,T=p,z=m,F=x,W=g,P=f,Q=R)):(I=d,k=m,it=g,ot=R,d>=0?(h=c,y=l,T=p,z=u,F=x,W=v,P=f,Q=_):(h=l,y=c,T=u,z=p,F=v,W=x,P=_,Q=f)),I===0)return null;let at=h/I,ct=y/I,ft=1/I,St=T-at*k,re=z-ct*k,ht=F-at*it,Rt=W-ct*it,Ct=P-at*ot,Yt=Q-ct*ot,Et=Ct*Rt-Yt*ht,Dt=St*Yt-re*Ct,ke=ht*re-Rt*St;if(s){if(Et<0||Dt<0||ke<0)return null}else if((Et<0||Dt<0||ke<0)&&(Et>0||Dt>0||ke>0))return null;let Zt=Et+Dt+ke;if(Zt===0)return null;let Bt=ft*(Et*k+Dt*it+ke*ot);return(Zt>0?Bt<0:Bt>0)?null:this.at(Bt/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sh=new De,fs=new to,ba=new Ji,bh=new G,wa=new G,Ta=new G,Aa=new G,wh=new G,Th=new G,Ah=new G,Ea=new ue,Ra=new ue,Ca=new ue,Hl=new Ze,Ia=new Ze,Eh=new G,Pa=new G,Me=class extends on{constructor(t=new Sn,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ia.setScalar(0);for(let l=0,d=a.length;l<d;l++){let p=c[l];p!==0&&(Hl.fromBufferAttribute(a[l],e),o?Ia.addScaledVector(Hl,p):Ia.addScaledVector(Hl.sub(n),p))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(ba.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ba,bh)===null||fs.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],f=a[g.materialIndex],_=Math.max(g.start,m.start),R=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=_,A=R;b<A;b+=3){let w=o.getX(b),h=o.getX(b+1),y=o.getX(b+2);s=La(this,f,t,n,l,d,p,w,h,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=x,f=v;g<f;g+=3){let _=o.getX(g),R=o.getX(g+1),b=o.getX(g+2);s=La(this,a,t,n,l,d,p,_,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],f=a[g.materialIndex],_=Math.max(g.start,m.start),R=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=_,A=R;b<A;b+=3){let w=b,h=b+1,y=b+2;s=La(this,f,t,n,l,d,p,w,h,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,f=v;g<f;g+=3){let _=g,R=g+1,b=g+2;s=La(this,a,t,n,l,d,p,_,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kd(i,t,e,n,s,r,a,o){let c;if(t.side===bn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===es,o),c===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,wa),i.getVertexAttribute("position",c,Ta),i.getVertexAttribute("position",l,Aa);let d=Kd(i,t,e,n,wa,Ta,Aa,Eh);if(d){let p=new G;Cr.getBarycoord(Eh,wa,Ta,Aa,p),s&&(i.getVertexAttribute("uv",o,Ea),i.getVertexAttribute("uv",c,Ra),i.getVertexAttribute("uv",l,Ca),d.uv=new ue().addScaledVector(Ea,p.x).addScaledVector(Ra,p.y).addScaledVector(Ca,p.z)),r&&(i.getVertexAttribute("uv1",o,Ea),i.getVertexAttribute("uv1",c,Ra),i.getVertexAttribute("uv1",l,Ca),d.uv1=new ue().addScaledVector(Ea,p.x).addScaledVector(Ra,p.y).addScaledVector(Ca,p.z)),a&&(i.getVertexAttribute("normal",o,wh),i.getVertexAttribute("normal",c,Th),i.getVertexAttribute("normal",l,Ah),d.normal=new G().addScaledVector(wh,p.x).addScaledVector(Th,p.y).addScaledVector(Ah,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};Cr.getNormal(wa,Ta,Aa,u.normal),d.face=u,d.barycoord=p}return d}var Lr=class extends Ln{constructor(t=null,e=1,n=1,s,r,a,o,c,l=en,d=en,p,u){super(null,a,o,c,l,d,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends Mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new De,Rh=new De,Da=[],Ch=new vi,jd=new De,yr=new Me,Mr=new Ji,Dn=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Ch.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Mr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Rh.multiplyMatrices(n,Vs),yr.matrixWorld=Rh,yr.raycast(t,Da);for(let a=0,o=Da.length;a<o;a++){let c=Da[a];c.instanceId=r,c.object=this,e.push(c)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,wo,Yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Ji,Qd=new ue(.5,.5),Na=new G,Ki=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],p=r[5],u=r[6],m=r[7],x=r[8],v=r[9],g=r[10],f=r[11],_=r[12],R=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,m-d,f-x,A-_).normalize(),s[1].setComponents(l+a,m+d,f+x,A+_).normalize(),s[2].setComponents(l+o,m+p,f+v,A+R).normalize(),s[3].setComponents(l-o,m-p,f-v,A-R).normalize(),n)s[4].setComponents(c,u,g,b).normalize(),s[5].setComponents(l-c,m-u,f-g,A-b).normalize();else if(s[4].setComponents(l-c,m-u,f-g,A-b).normalize(),e===jn)s[5].setComponents(l+c,m+u,f+g,A+b).normalize();else if(e===Ys)s[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Qd.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new De,eo=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends Ln{constructor(t=[],e=ki,n,s,r,a,o,c,l,d){super(t,e,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nn=class extends Ln{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Ln{constructor(t,e,n=li,s,r,a,o=en,c=en,l,d=gi,p=1){if(d!==gi&&d!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends Bi{constructor(t,e=li,n=ki,s,r,a=en,o=en,c,l=gi){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],p=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function x(v,g,f,_,R,b,A,w,h,y,I){let T=b/h,z=A/y,k=b/2,F=A/2,W=w/2,it=h+1,P=y+1,Q=0,ot=0,at=new G;for(let ct=0;ct<P;ct++){let ft=ct*z-F;for(let St=0;St<it;St++){let re=St*T-k;at[v]=re*_,at[g]=ft*R,at[f]=W,l.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[f]=w>0?1:-1,d.push(at.x,at.y,at.z),p.push(St/h),p.push(1-ct/y),Q+=1}}for(let ct=0;ct<y;ct++)for(let ft=0;ft<h;ft++){let St=u+ft+it*ct,re=u+ft+it*(ct+1),ht=u+(ft+1)+it*(ct+1),Rt=u+(ft+1)+it*ct;c.push(St,re,Rt),c.push(re,ht,Rt),ot+=6}o.addGroup(m,ot,I),m+=ot,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fr=class i extends Sn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],d=e/2,p=Math.PI/2*t,u=e,m=2*p+u,x=n*2+r,v=s+1,g=new G,f=new G;for(let _=0;_<=x;_++){let R=0,b=0,A=0,w=0;if(_<=n){let I=_/n,T=I*Math.PI/2;b=-d-t*Math.cos(T),A=t*Math.sin(T),w=-t*Math.cos(T),R=I*p}else if(_<=n+r){let I=(_-n)/r;b=-d+I*e,A=t,w=0,R=p+I*u}else{let I=(_-n-r)/n,T=I*Math.PI/2;b=d+t*Math.sin(T),A=t*Math.cos(T),w=t*Math.sin(T),R=p+u+I*p}let h=Math.max(0,Math.min(1,R/m)),y=0;_===0?y=-.5/s:_===x&&(y=.5/s);for(let I=0;I<=s;I++){let T=I/s,z=T*Math.PI*2,k=Math.sin(z),F=Math.cos(z);f.x=-A*F,f.y=b,f.z=A*k,o.push(f.x,f.y,f.z),g.set(-A*F,w,A*k),g.normalize(),c.push(g.x,g.y,g.z),l.push(T+y,h)}if(_>0){let I=(_-1)*v;for(let T=0;T<s;T++){let z=I+T,k=I+T+1,F=_*v+T,W=_*v+T+1;a.push(z,k,F),a.push(k,W,F)}}}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Mi=class i extends Sn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],u=[],m=[],x=0,v=[],g=n/2,f=0;_(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(m,2));function _(){let b=new G,A=new G,w=0,h=(e-t)/n;for(let y=0;y<=r;y++){let I=[],T=y/r,z=T*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,W=F*c+o,it=Math.sin(W),P=Math.cos(W);A.x=z*it,A.y=-T*n+g,A.z=z*P,p.push(A.x,A.y,A.z),b.set(it,h,P).normalize(),u.push(b.x,b.y,b.z),m.push(F,1-T),I.push(x++)}v.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let T=v[I][y],z=v[I+1][y],k=v[I+1][y+1],F=v[I][y+1];(t>0||I!==0)&&(d.push(T,z,F),w+=3),(e>0||I!==r-1)&&(d.push(z,k,F),w+=3)}l.addGroup(f,w,0),f+=w}function R(b){let A=x,w=new ue,h=new G,y=0,I=b===!0?t:e,T=b===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,g*T,0),u.push(0,T,0),m.push(.5,.5),x++;let z=x;for(let k=0;k<=s;k++){let W=k/s*c+o,it=Math.cos(W),P=Math.sin(W);h.x=I*P,h.y=g*T,h.z=I*it,p.push(h.x,h.y,h.z),u.push(0,T,0),w.x=it*.5+.5,w.y=P*.5*T+.5,m.push(w.x,w.y),x++}for(let k=0;k<s;k++){let F=A+k,W=z+k;b===!0?d.push(W,W+1,F):d.push(W+1,W,F),y+=3}l.addGroup(f,y,b===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var no=class i extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),d(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let R=new G,b=new G,A=new G;for(let w=0;w<e.length;w+=3)m(e[w+0],R),m(e[w+1],b),m(e[w+2],A),c(R,b,A,_)}function c(_,R,b,A){let w=A+1,h=[];for(let y=0;y<=w;y++){h[y]=[];let I=_.clone().lerp(b,y/w),T=R.clone().lerp(b,y/w),z=w-y;for(let k=0;k<=z;k++)k===0&&y===w?h[y][k]=I:h[y][k]=I.clone().lerp(T,k/z)}for(let y=0;y<w;y++)for(let I=0;I<2*(w-y)-1;I++){let T=Math.floor(I/2);I%2===0?(u(h[y][T+1]),u(h[y+1][T]),u(h[y][T])):(u(h[y][T+1]),u(h[y+1][T+1]),u(h[y+1][T]))}}function l(_){let R=new G;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(_),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function d(){let _=new G;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let b=g(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;a.push(b,1-A)}x(),p()}function p(){for(let _=0;_<a.length;_+=6){let R=a[_+0],b=a[_+2],A=a[_+4],w=Math.max(R,b,A),h=Math.min(R,b,A);w>.9&&h<.1&&(R<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,R){let b=_*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function x(){let _=new G,R=new G,b=new G,A=new G,w=new ue,h=new ue,y=new ue;for(let I=0,T=0;I<r.length;I+=9,T+=6){_.set(r[I+0],r[I+1],r[I+2]),R.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),w.set(a[T+0],a[T+1]),h.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),A.copy(_).add(R).add(b).divideScalar(3);let z=g(A);v(w,T+0,_,z),v(h,T+2,R,z),v(y,T+4,b,z)}}function v(_,R,b,A){A<0&&_.x===1&&(a[R]=_.x-1),b.x===0&&b.z===0&&(a[R]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Or=class i extends no{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Br=class i extends Sn{constructor(t=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],d=1/e,p=new G,u=new ue,m=new G,x=new G,v=new G,g=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-g,m.z=f*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-g,m.z=f*0,x.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(x)}for(let _=0;_<=e;_++){let R=n+_*d*s,b=Math.sin(R),A=Math.cos(R);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*b,p.y=t[w].y,p.z=t[w].x*A,a.push(p.x,p.y,p.z),u.x=_/e,u.y=w/(t.length-1),o.push(u.x,u.y);let h=c[3*w+0]*b,y=c[3*w+1],I=c[3*w+0]*A;l.push(h,y,I)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let b=R+_*t.length,A=b,w=b+t.length,h=b+t.length+1,y=b+1;r.push(A,w,y),r.push(h,y,w)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Un=class i extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,p=t/o,u=e/c,m=[],x=[],v=[],g=[];for(let f=0;f<d;f++){let _=f*u-a;for(let R=0;R<l;R++){let b=R*p-r;x.push(b,-_,0),v.push(0,0,1),g.push(R/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let R=_+l*f,b=_+l*(f+1),A=_+1+l*(f+1),w=_+1+l*f;m.push(R,b,w),m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new We(x,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class i extends Sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],p=new G,u=new G,m=[],x=[],v=[],g=[];for(let f=0;f<=n;f++){let _=[],R=f/n,b=a+R*o,A=t*Math.cos(b),w=Math.sqrt(t*t-A*A),h=0;f===0&&a===0?h=.5/e:f===n&&c===Math.PI&&(h=-.5/e);for(let y=0;y<=e;y++){let I=y/e,T=s+I*r;p.x=-w*Math.cos(T),p.y=A,p.z=w*Math.sin(T),x.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),g.push(I+h,1-R),_.push(l++)}d.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let R=d[f][_+1],b=d[f][_],A=d[f+1][_],w=d[f+1][_+1];(f!==0||a>0)&&m.push(R,b,w),(f!==n-1||c<Math.PI)&&m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new We(x,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class i extends Sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],d=[],p=[],u=new G,m=new G,x=new G;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let f=0;f<=s;f++){let _=f/s*r;m.x=(t+e*Math.cos(g))*Math.cos(_),m.y=(t+e*Math.cos(g))*Math.sin(_),m.z=e*Math.sin(g),l.push(m.x,m.y,m.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),x.subVectors(m,u).normalize(),d.push(x.x,x.y,x.z),p.push(f/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let f=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,R=(s+1)*(v-1)+g,b=(s+1)*v+g;c.push(f,_,b),c.push(_,R,b)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ph(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ph(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Su={clone:bs,merge:En},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xs=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},so=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,o=2*e-n;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,c=2*n-e;break;case $l:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,g=v*x,f=-u*g+2*u*v-u*x,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*x+1,R=(-1-m)*g+(1.5+m)*v+.5*x,b=m*g-m*v;for(let A=0;A!==o;++A)r[A]=f*a[d+A]+_*a[l+A]+R*a[c+A]+b*a[p+A];return r}},oo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(n-e)/(s-e),p=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*d;return r}},lo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(n-e)/(s-e),v=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let v=a[l+x],g=a[c+x],f=m*u+x*2,_=p[f],R=p[f+1],b=t*u+x*2,A=d[b],w=d[b+1],h=rf(n,e,_,A,s);r[x]=bu(h,v,R,w,g)}return r}};function bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=sf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case Xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){he("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){he("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Id(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){he("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(s)c=!0;else{let p=o*n,u=p-n,m=p+n;for(let x=0;x!==n;++x){let v=e[p+x];if(v!==e[u+x]||v!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Za;var Qi=class extends qn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Sr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="color";var uo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="number";var fo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let d=l+o;l!==d;l+=4)Wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},kr=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends qn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Sr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return l.push(d,p),this},this.removeHandler=function(d){let p=l.indexOf(d);return p!==-1&&l.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=l.length;p<u;p+=2){let m=l[p],x=l[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new mo,go=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wl=new De,Nh=new G,Uh=new G,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new G,Oa=new Wn,fi=new G,Hr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fa,Oa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new G,Fh=new ue,Oh=new ue,An=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zl=class extends Gr{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xr=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends Gr{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Ws=1,js=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new An(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new An(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new An(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let c=new An(Hs,Ws,t,e);c.layers=this.layers,this.add(c);let l=new An(Hs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},xo=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ac="\\[\\]\\.:\\/",af=new RegExp("["+Ac+"]","g"),Ec="[^"+Ac+"]",of="[^"+Ac.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Ec),cf=/(WCOD+)?/.source.replace("WCOD",of),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),df=new RegExp("^"+lf+cf+hf+uf+"$"),ff=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Kl=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(af,"")}static parseTrackName(t){let e=df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(e.objectIndex)||Ba.includes(s)||Ba.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;he("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Kl;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var Dc=class Dc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Dc.prototype.isMatrix2=!0;var jl=Dc;function Rc(i,t,e,n){let s=pf(n);switch(e){case xc:return i*t;case wo:return i*t/s.components*s.byteLength;case To:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case _c:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case Eo:return i*t*4/s.components*s.byteLength;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Do:case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case ta:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case Qo:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pf(i){switch(i){case kn:case fc:return{byteLength:1,components:1};case er:case pc:case ci:return{byteLength:2,components:1};case So:case bo:return{byteLength:2,components:4};case li:case Mo:case Yn:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gf(i){let t=new WeakMap;function e(c,l){let d=c.array,p=c.usage,u=d.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,d,p),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,d){let p=l.array,u=l.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,p);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let v=u[m],g=u[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++m,u[m]=g)}u.length=m+1;for(let x=0,v=u.length;x<v;x++){let g=u[x];i.bufferSubData(d,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ANISOTROPY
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`uniform sampler2D dfgLUT;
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:xf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:wf,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:Ef,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:If,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:zf,common:kf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Hf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:$f,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Jf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:xp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:wp,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Ip,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Hp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:$p,dithering_pars_fragment:Zp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:am,specularmap_pars_fragment:om,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:ym,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distance_vert:wm,distance_frag:Tm,equirect_vert:Am,equirect_frag:Em,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Im,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:km,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Hm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:$m,sprite_frag:Zm},aa=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:vs});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=Pn),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new Me(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,t,e){return new aa(i,{minFilter:Ms,generateMipmaps:t,type:ci,colorSpace:br,depthBuffer:e})}function rr(i,t,e){return new Si({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:bn,blending:vs,depthTest:!1,depthWrite:!1})}function Tu(i){return rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(i){return rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jm=256,Eu=256,Km=512,Fc=class{constructor(t){this._cubeMapGenerator=new ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sl(6/r),16),Jm),o=Math.min(2*a,Eu),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=Pn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jm());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sl(s),Eu),Km);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jm(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ai={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Ai.physical={uniforms:En([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var rl={r:0,b:0,g:0},Qm=new De,Yu=new pe;Yu.set(-1,0,0,0,1,0,0,0,1);function t0(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,c,l,d=null,p=0,u=null,m=new WeakMap,x=null;function v(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let h=w.mapping;(h===ki||h===ns||h===$r||h===Zr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=t.get(w)}return w}function g(A){let w=A.background,h=m.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},m.set(A,h));let y=A.backgroundBlurriness;if(h.texture!==w||h.version!==w.pmremVersion||h.blurriness!==y){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Fc(i)),h.renderTarget=x.fromTexture(w,y,h.renderTarget),h.texture!==w&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),w.addEventListener("dispose",h.onTextureDispose),h.texture=w),h.version=w.pmremVersion,h.blurriness=y}return h.renderTarget.texture}function f(A){let w=!1,h=v(A);h===null?R(a,o):h&&h.isColor&&(R(h,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,w){let h=v(w);h&&h.isCubeTexture?(l===void 0&&(l=new Me(new Ye(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:bs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(w.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yu),l.material.toneMapped=Le.getTransfer(h.colorSpace)!==He,(d!==h||p!==h.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,p=h.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new Me(new Un(2,2),new Si({name:"BackgroundMaterial",uniforms:bs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Le.getTransfer(h.colorSpace)!==He,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||p!==h.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,p=h.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function R(A,w){A.getRGB(rl,Tc(i)),e.buffers.color.setClear(rl.r,rl.g,rl.b,w,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:f,addToRenderList:_,dispose:b}}function e0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(z,k,F,W,it){let P=!1,Q=p(z,W,F,k);r!==Q&&(r=Q,l(r.object)),P=m(z,W,F,it),P&&x(z,W,F,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,b(z,k,F,W),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function d(z){return i.deleteVertexArray(z)}function p(z,k,F,W){let it=W.wireframe===!0,P=n[k.id];P===void 0&&(P={},n[k.id]=P);let Q=z.isInstancedMesh===!0?z.id:0,ot=P[Q];ot===void 0&&(ot={},P[Q]=ot);let at=ot[F.id];at===void 0&&(at={},ot[F.id]=at);let ct=at[it];return ct===void 0&&(ct=u(c()),at[it]=ct),ct}function u(z){let k=[],F=[],W=[];for(let it=0;it<e;it++)k[it]=0,F[it]=0,W[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:W,object:z,attributes:{},index:null}}function m(z,k,F,W){let it=r.attributes,P=k.attributes,Q=0,ot=F.getAttributes();for(let at in ot)if(ot[at].location>=0){let ft=it[at],St=P[at];if(St===void 0&&(at==="instanceMatrix"&&z.instanceMatrix&&(St=z.instanceMatrix),at==="instanceColor"&&z.instanceColor&&(St=z.instanceColor)),ft===void 0||ft.attribute!==St||St&&ft.data!==St.data)return!0;Q++}return r.attributesNum!==Q||r.index!==W}function x(z,k,F,W){let it={},P=k.attributes,Q=0,ot=F.getAttributes();for(let at in ot)if(ot[at].location>=0){let ft=P[at];ft===void 0&&(at==="instanceMatrix"&&z.instanceMatrix&&(ft=z.instanceMatrix),at==="instanceColor"&&z.instanceColor&&(ft=z.instanceColor));let St={};St.attribute=ft,ft&&ft.data&&(St.data=ft.data),it[at]=St,Q++}r.attributes=it,r.attributesNum=Q,r.index=W}function v(){let z=r.newAttributes;for(let k=0,F=z.length;k<F;k++)z[k]=0}function g(z){f(z,0)}function f(z,k){let F=r.newAttributes,W=r.enabledAttributes,it=r.attributeDivisors;F[z]=1,W[z]===0&&(i.enableVertexAttribArray(z),W[z]=1),it[z]!==k&&(i.vertexAttribDivisor(z,k),it[z]=k)}function _(){let z=r.newAttributes,k=r.enabledAttributes;for(let F=0,W=k.length;F<W;F++)k[F]!==z[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function R(z,k,F,W,it,P,Q){Q===!0?i.vertexAttribIPointer(z,k,F,it,P):i.vertexAttribPointer(z,k,F,W,it,P)}function b(z,k,F,W){v();let it=W.attributes,P=F.getAttributes(),Q=k.defaultAttributeValues;for(let ot in P){let at=P[ot];if(at.location>=0){let ct=it[ot];if(ct===void 0&&(ot==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),ot==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor)),ct!==void 0){let ft=ct.normalized,St=ct.itemSize,re=t.get(ct);if(re===void 0)continue;let ht=re.buffer,Rt=re.type,Ct=re.bytesPerElement,Yt=Rt===i.INT||Rt===i.UNSIGNED_INT||ct.gpuType===Mo;if(ct.isInterleavedBufferAttribute){let Et=ct.data,Dt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,ke=ct.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Zt=0;Zt<at.locationSize;Zt++)f(at.location+Zt,Et.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Zt=0;Zt<at.locationSize;Zt++)g(at.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Zt=0;Zt<at.locationSize;Zt++)R(at.location+Zt,St/at.locationSize,Rt,ft,Dt*Ct,(ke+St/at.locationSize*Zt)*Ct,Yt)}else{if(ct.isInstancedBufferAttribute){for(let Et=0;Et<at.locationSize;Et++)f(at.location+Et,ct.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Et=0;Et<at.locationSize;Et++)g(at.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Et=0;Et<at.locationSize;Et++)R(at.location+Et,St/at.locationSize,Rt,ft,St*Ct,St/at.locationSize*Et*Ct,Yt)}}else if(Q!==void 0){let ft=Q[ot];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(at.location,ft);break;case 3:i.vertexAttrib3fv(at.location,ft);break;case 4:i.vertexAttrib4fv(at.location,ft);break;default:i.vertexAttrib1fv(at.location,ft)}}}}_()}function A(){I();for(let z in n){let k=n[z];for(let F in k){let W=k[F];for(let it in W){let P=W[it];for(let Q in P)d(P[Q].object),delete P[Q];delete W[it]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let k=n[z.id];for(let F in k){let W=k[F];for(let it in W){let P=W[it];for(let Q in P)d(P[Q].object),delete P[Q];delete W[it]}}delete n[z.id]}function h(z){for(let k in n){let F=n[k];for(let W in F){let it=F[W];if(it[z.id]===void 0)continue;let P=it[z.id];for(let Q in P)d(P[Q].object),delete P[Q];delete it[z.id]}}}function y(z){for(let k in n){let F=n[k],W=z.isInstancedMesh===!0?z.id:0,it=F[W];if(it!==void 0){for(let P in it){let Q=it[P];for(let ot in Q)d(Q[ot].object),delete Q[ot];delete it[P]}delete F[W],Object.keys(F).length===0&&delete n[k]}}}function I(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:h,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function n0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let m=0;m<d;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==hi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let y=h===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==kn&&h!==Yn&&!y&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(de("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:b,maxSamples:A,samples:w}}function s0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||n!==0||s;return s=u,n=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=d(p,u,0)},this.setState=function(p,u,m){let x=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!g)r?d(null):l();else{let _=r?0:n,R=_*4,b=f.clippingState||null;c.value=b,b=d(x,u,R,m);for(let A=0;A!==R;++A)b[A]=e[A];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,u,m,x){let v=p!==null?p.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let f=m+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let R=0,b=m;R!==v;++R,b+=4)a.copy(p[R]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ru=256,r0=3,a0=20,$u=256,Zu=16,o0=3,l0=new G,c0=new se,sr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=l0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(c0));let g=new js(n,s,d);return g.position.copy(o),g.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=x,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ru,sl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===ns?this._setSize(t.image.length===0?Ru:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ll(t,!1,!1),n=Math.log2(t)-r0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h0(),this._integrationMaterial=u0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-o0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function h0(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function u0(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function d0(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a0}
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
	`)}function f0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===$r||m===Zr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new aa(x.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===$r||m===Zr,v=m===ki||m===ns;if(x||v){let g=e.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new sr(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return x&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new sr(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,m){return m===$r?u.mapping=ki:m===Zr&&(u.mapping=ns),u}function c(u){let m=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&m++;return m===x}function l(u){let m=u.target;m.removeEventListener("dispose",l);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(u){let m=u.target;m.removeEventListener("dispose",d);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function p0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function m0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(x){let v=x.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function p(x){let v=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,R=g.count>=65535?Pr:Ir,b=new R(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let h=v.array;f=v.version;for(let y=0,I=0;y<_;y+=3){let T=h[y+0],z=h[y+1],k=h[y+2];A[I++]=T,A[I++]=z,A[I++]=z,A[I++]=k,A[I++]=k,A[I++]=T}}else{f=g.version;for(let h=0,y=0;h<_;h+=3){let I=h+0,T=h+1,z=h+2;A[y++]=I,A[y++]=T,A[y++]=T,A[y++]=z,A[y++]=z,A[y++]=I}}b.version=f;let w=r.get(x);w&&t.remove(w),r.set(x,b)}function u(x){let v=r.get(x);if(v){let g=x.index;g!==null&&v.version<g.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let v=s[x].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:m}}function g0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function l(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*a,m),e.update(u,n,m))}function d(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let v=0;for(let g=0;g<m;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function x0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,t,e){let n=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==p){let I=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],R=0;m===!0&&(R=1),x===!0&&(R=2),v===!0&&(R=3);let b=o.attributes.position.count*R,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*p),h=new Ar(w,b,A,p);h.type=Yn,h.needsUpdate=!0;let y=R*4;for(let T=0;T<p;T++){let z=g[T],k=f[T],F=_[T],W=b*A*4*T;for(let it=0;it<z.count;it++){let P=it*y;m===!0&&(s.fromBufferAttribute(z,it),w[W+P+0]=s.x,w[W+P+1]=s.y,w[W+P+2]=s.z,w[W+P+3]=0),x===!0&&(s.fromBufferAttribute(k,it),w[W+P+4]=s.x,w[W+P+5]=s.y,w[W+P+6]=s.z,w[W+P+7]=0),v===!0&&(s.fromBufferAttribute(F,it),w[W+P+8]=s.x,w[W+P+9]=s.y,w[W+P+10]=s.z,w[W+P+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:h,size:new ue(b,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v0(i,t,e,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var y0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function M0(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Sn;d.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new We([0,2,0,0,2,0],2));let p=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(d,p),m=new Xr(-1,1,1,-1,0,1),x=null,v=null,g=!1,f,_=null,R=[],b=!1,A=performance.now();this.setSize=function(w,h){a.setSize(w,h),o!==null&&o.setSize(w,h),c!==null&&c.setSize(w,h);for(let y=0;y<R.length;y++){let I=R[y];I.setSize&&I.setSize(w,h)}},this.setEffects=function(w){R=w,b=R.length>0&&R[0].isRenderPass===!0;let h=a.width,y=a.height;R.length>0&&o===null&&(o=new Xn(h,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new Xn(h,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&R.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Bi(h,y),r===!0&&(l.format=wi,l.type=Ss)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<R.length;T++){let z=R[T];z.setSize&&z.setSize(h,y),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(w,h){if(g||w.toneMapping===bi&&R.length===0)return!1;if(_=h,h!==null){let y=h.width,I=h.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return b===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=bi,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=f,g=!0;let h=performance.now(),y=(h-A)/1e3;A=h;let I=a,T=o;for(let z=0;z<R.length;z++){let k=R[z];k.enabled!==!1&&(k.render(w,T,I,y),k.needsSwap!==!1&&(I=T,T=T===o?c:o))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,p.defines={},Le.getTransfer(x)===He&&(p.defines.SRGB_TRANSFER="");let z=y0[v];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(_),w.render(u,m),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var Ju=new Ln,Ku=new Bi(1,1),ju=new Nr(1),Qu=new Ar,td=new Qa,ed=new Dr,Cu=[],Iu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),pn(e,n)}}function E0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),pn(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),pn(e,n)}}function C0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function D0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function ul(i){return i.version===0&&(i.compareFunction=Mc,i.needsUpdate=!0),i}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Ku):r=Ju,e.setTexture2D(t||r,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(ju):r=ed,e.setTextureCube(t||r,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qu,s)}function V0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return T0;case 35674:return A0;case 35675:return E0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}function G0(i,t){i.uniform1fv(this.addr,t)}function H0(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function W0(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function X0(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function q0(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y0(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $0(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z0(i,t){i.uniform1iv(this.addr,t)}function J0(i,t){i.uniform2iv(this.addr,t)}function K0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function Q0(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(Ku):a=Ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sg(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||td,r[a])}function rg(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(ju):a=ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function og(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nu(e,l===void 0?new Oc(o,i,t):new Bc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new zc(o),Nu(e,p)),e=p}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);lg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cg=37297,hg=0;function ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fu=new pe;function dg(i){Le._getMatrix(Fu,Le.workingColorSpace,i);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(t),o)}else return r}function fg(i,t){let e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pg={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Yr]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function mg(i,t){let e=pg[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new G;function gg(){Le.getLuminanceCoefficients(al);let i=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(yg,Mg)}function Mg(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kc(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Sg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wg={[_s]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ag={[ns]:"ENVMAP_MODE_REFRACTION"};function Eg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rg={[vo]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function Cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ig(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Tg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Eg(e),p=Cg(e),u=xg(e),m=_g(r),x=s.createProgram(),v,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(v=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?be.tonemapping_pars_fragment:"",e.toneMapping!==bi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=kc(a),a=Bu(a,e),a=zu(a,e),o=kc(o),o=Bu(o,e),o=zu(o,e),a=ku(a),o=ku(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+v+a,R=f+g+o,b=Uu(s,s.VERTEX_SHADER,_),A=Uu(s,s.FRAGMENT_SHADER,R);s.attachShader(x,b),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(T){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(A)||"",W=z.trim(),it=k.trim(),P=F.trim(),Q=!0,ot=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,A);else{let at=Ou(s,b,"vertex"),ct=Ou(s,A,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+at+`
`+ct)}else W!==""?de("WebGLProgram: Program Info Log:",W):(it===""||P==="")&&(ot=!1);ot&&(T.diagnostics={runnable:Q,programLog:W,vertexShader:{log:it,prefix:v},fragmentShader:{log:P,prefix:g}})}s.deleteShader(b),s.deleteShader(A),h=new ir(s,x),y=vg(s,x)}let h;this.getUniforms=function(){return h===void 0&&w(this),h};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,cg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}var Pg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gc(t),e.set(t,n)),n}},Gc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Lg(i){return i===is||i===ta||i===ea}function Dg(i,t,e,n,s,r){let a=new Er,o=new Vc,c=new Set,l=[],d=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(h){return c.add(h),h===0?"uv":`uv${h}`}function x(h,y,I,T,z,k){let F=T.fog,W=z.geometry,it=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?T.environment:null,P=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Q=t.get(h.envMap||it,P),ot=u[h.type],at=n.precision;h.precision!==null&&(at=n.getMaxPrecision(h.precision),at!==h.precision&&de("WebGLProgram.getParameters:",h.precision,"not supported, using",at,"instead."));let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ft=ct!==void 0?ct.length:0,St=0;W.morphAttributes.position!==void 0&&(St=1),W.morphAttributes.normal!==void 0&&(St=2),W.morphAttributes.color!==void 0&&(St=3);let re,ht,Rt,Ct;if(ot){let Tt=Ai[ot];re=Tt.vertexShader,ht=Tt.fragmentShader}else{re=h.vertexShader,ht=h.fragmentShader;let Tt=o.getVertexShaderStage(h),Z=o.getFragmentShaderStage(h);o.update(h,Tt,Z),Rt=Tt.id,Ct=Z.id}let Yt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Dt=z.isInstancedMesh===!0,ke=z.isBatchedMesh===!0,Zt=!!h.map,Bt=!!h.matcap,Ue=!!Q,Kt=Ue&&Q.isPMREMTexture===!0,qt=!!h.aoMap,Gt=!!h.lightMap,me=!!h.bumpMap&&h.wireframe===!1,xe=!!h.normalMap,Ve=!!h.displacementMap,Ae=!!h.emissiveMap,nn=!!h.metalnessMap,Ke=!!h.roughnessMap,je=h.anisotropy>0,O=h.clearcoat>0,Ie=h.diffuseRoughness>0,le=h.dispersion>0,we=h.retroreflectivity>0,bt=h.iridescence>0,Ge=h.sheen>0,Qt=h.transmission>0,te=je&&!!h.anisotropyMap,C=O&&!!h.clearcoatMap,S=O&&!!h.clearcoatNormalMap,Y=O&&!!h.clearcoatRoughnessMap,_t=Ie&&!!h.diffuseRoughnessMap,N=bt&&!!h.iridescenceMap,K=bt&&!!h.iridescenceThicknessMap,dt=Ge&&!!h.sheenColorMap,V=Ge&&!!h.sheenRoughnessMap,X=!!h.specularMap,st=!!h.specularColorMap,yt=!!h.specularIntensityMap,D=Qt&&!!h.transmissionMap,q=Qt&&!!h.thicknessMap,rt=!!h.gradientMap,gt=!!h.alphaMap,xt=h.alphaTest>0,mt=!!h.alphaHash,kt=!!h.extensions,pt=bi;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let ne=Kt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ot={shaderID:ot,shaderType:h.type,shaderName:h.name,vertexShader:re,fragmentShader:ht,defines:h.defines,customVertexShaderID:Rt,customFragmentShaderID:Ct,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:at,batching:ke,batchingColor:ke&&z._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&z.instanceColor!==null,instancingMorph:Dt&&z.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Zt,matcap:Bt,envMap:Ue,envMapMode:Ue&&Q.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?ne.length-1:null,envMapSize:Kt?ne[0].width:null,aoMap:qt,lightMap:Gt,bumpMap:me,normalMap:xe,displacementMap:Ve,emissiveMap:Ae,normalMapObjectSpace:xe&&h.normalMapType===cu,normalMapTangentSpace:xe&&h.normalMapType===na,packedNormalMap:xe&&h.normalMapType===na&&Lg(h.normalMap.format),metalnessMap:nn,roughnessMap:Ke,anisotropy:je,anisotropyMap:te,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Ie,diffuseRoughnessMap:_t,dispersion:le,retroreflection:we,iridescence:bt,iridescenceMap:N,iridescenceThicknessMap:K,sheen:Ge,sheenColorMap:dt,sheenRoughnessMap:V,specularMap:X,specularColorMap:st,specularIntensityMap:yt,transmission:Qt,transmissionMap:D,thicknessMap:q,gradientMap:rt,opaque:h.transparent===!1&&h.blending===tr&&h.alphaToCoverage===!1,alphaMap:gt,alphaTest:xt,alphaHash:mt,combine:h.combine,mapUv:Zt&&m(h.map.channel),aoMapUv:qt&&m(h.aoMap.channel),lightMapUv:Gt&&m(h.lightMap.channel),bumpMapUv:me&&m(h.bumpMap.channel),normalMapUv:xe&&m(h.normalMap.channel),displacementMapUv:Ve&&m(h.displacementMap.channel),emissiveMapUv:Ae&&m(h.emissiveMap.channel),metalnessMapUv:nn&&m(h.metalnessMap.channel),roughnessMapUv:Ke&&m(h.roughnessMap.channel),anisotropyMapUv:te&&m(h.anisotropyMap.channel),clearcoatMapUv:C&&m(h.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&m(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&m(h.diffuseRoughnessMap.channel),iridescenceMapUv:N&&m(h.iridescenceMap.channel),iridescenceThicknessMapUv:K&&m(h.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(h.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(h.sheenRoughnessMap.channel),specularMapUv:X&&m(h.specularMap.channel),specularColorMapUv:st&&m(h.specularColorMap.channel),specularIntensityMapUv:yt&&m(h.specularIntensityMap.channel),transmissionMapUv:D&&m(h.transmissionMap.channel),thicknessMapUv:q&&m(h.thicknessMap.channel),alphaMapUv:gt&&m(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(xe||je),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Zt||gt),fog:!!F,useFog:h.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&xe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:St,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Zt&&h.map.isVideoTexture===!0&&Le.getTransfer(h.map.colorSpace)===He,decodeVideoTextureEmissive:Ae&&h.emissiveMap.isVideoTexture===!0&&Le.getTransfer(h.emissiveMap.colorSpace)===He,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Fn,flipSided:h.side===bn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:kt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&h.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function v(h){let y=[];if(h.shaderID?y.push(h.shaderID):(y.push(h.customVertexShaderID),y.push(h.customFragmentShaderID)),h.defines!==void 0)for(let I in h.defines)y.push(I),y.push(h.defines[I]);return h.isRawShaderMaterial===!1&&(g(y,h),f(y,h)),y.push(h.customProgramCacheKey),y.join()}function g(h,y){h.push(y.precision),h.push(y.outputColorSpace),h.push(y.envMapMode),h.push(y.envMapPMREM),h.push(y.envMapMaxLod),h.push(y.envMapSize),h.push(y.mapUv),h.push(y.alphaMapUv),h.push(y.lightMapUv),h.push(y.aoMapUv),h.push(y.bumpMapUv),h.push(y.normalMapUv),h.push(y.displacementMapUv),h.push(y.emissiveMapUv),h.push(y.metalnessMapUv),h.push(y.roughnessMapUv),h.push(y.anisotropyMapUv),h.push(y.clearcoatMapUv),h.push(y.clearcoatNormalMapUv),h.push(y.clearcoatRoughnessMapUv),h.push(y.diffuseRoughnessMapUv),h.push(y.iridescenceMapUv),h.push(y.iridescenceThicknessMapUv),h.push(y.sheenColorMapUv),h.push(y.sheenRoughnessMapUv),h.push(y.specularMapUv),h.push(y.specularColorMapUv),h.push(y.specularIntensityMapUv),h.push(y.transmissionMapUv),h.push(y.thicknessMapUv),h.push(y.combine),h.push(y.fogExp2),h.push(y.sizeAttenuation),h.push(y.morphTargetsCount),h.push(y.numSunLights),h.push(y.numDirLights),h.push(y.numPointLights),h.push(y.numSpotLights),h.push(y.numSpotLightMaps),h.push(y.numHemiLights),h.push(y.numRectAreaLights),h.push(y.numSunLightShadows),h.push(y.numDirLightShadows),h.push(y.numPointLightShadows),h.push(y.numSpotLightShadows),h.push(y.numSpotLightShadowsWithMaps),h.push(y.numLightProbeGrids),h.push(y.shadowMapType),h.push(y.toneMapping),h.push(y.numClippingPlanes),h.push(y.numClipIntersection),h.push(y.depthPacking)}function f(h,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function _(h){let y=u[h.type],I;if(y){let T=Ai[y];I=Su.clone(T.uniforms)}else I=h.uniforms;return I}function R(h,y){let I=d.get(y);return I!==void 0?++I.usedTimes:(I=new Ig(i,y,h,s),l.push(I),d.set(y,I)),I}function b(h){if(--h.usedTimes===0){let y=l.indexOf(h);l[y]=l[l.length-1],l.pop(),d.delete(h.cacheKey),h.destroy()}}function A(h){o.remove(h)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:w}}function Ng(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,v,g,f){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:f},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=x,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=f),t++,_}function c(u,m,x,v,g,f,_){_.reversedDepth===!0&&(g=-g);let R=o(u,m,x,v,g,f);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function l(u,m,x,v,g,f){let _=o(u,m,x,v,g,f);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function d(u,m){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(m||Gu),s.length>1&&s.sort(m||Gu)}function p(){for(let u=t,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:d}}function Fg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new se};break;case"SpotLight":e={position:new G,direction:new G,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zg=0;function kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){let t=new Og,e=Bg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new De,a=new De;function o(l){let d=0,p=0,u=0,m=0,x=0,v=0,g=0,f=0,_=0,R=0,b=0,A=0,w=0,h=0,y=0,I=0;l.sort(kg);for(let z=0,k=l.length;z<k;z++){let F=l[z],W=F.color,it=F.intensity,P=F.distance,Q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===is?Q=F.shadow.map.texture:Q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=W.r*it,p+=W.g*it,u+=W.b*it;else if(F.isSunLight){let ot=t.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let at=F.shadow,ct=e.get(F);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[x]=ct,n.sunShadowMap[x]=Q;let ft=at.getViewportCount();for(let St=0;St<ft;St++)n.sunShadowMatrix[v+St]=at.getMatrix(St),n.sunShadowCascade[v+St]=at._cascadeData[St];v+=ft,x++}n.sun[m]=ot,m++}else if(F.isDirectionalLight){let ot=t.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let at=F.shadow,ct=e.get(F);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,n.directionalShadow[g]=ct,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=ot,g++}else if(F.isSpotLight){let ot=t.get(F);ot.position.setFromMatrixPosition(F.matrixWorld),ot.color.copy(W).multiplyScalar(it),ot.distance=P,ot.coneCos=Math.cos(F.angle),ot.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ot.decay=F.decay,n.spot[_]=ot;let at=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,at.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[_]=at.matrix,F.castShadow){let ct=e.get(F);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,n.spotShadow[_]=ct,n.spotShadowMap[_]=Q,h++}_++}else if(F.isRectAreaLight){let ot=t.get(F);ot.color.copy(W).multiplyScalar(it),ot.halfWidth.set(F.width*.5,0,0),ot.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=ot,R++}else if(F.isPointLight){let ot=t.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),ot.distance=F.distance,ot.decay=F.decay,F.castShadow){let at=F.shadow,ct=e.get(F);ct.shadowIntensity=at.intensity,ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,ct.shadowCameraNear=at.camera.near,ct.shadowCameraFar=at.camera.far,n.pointShadow[f]=ct,n.pointShadowMap[f]=Q,n.pointShadowMatrix[f]=F.shadow.matrix,w++}n.point[f]=ot,f++}else if(F.isHemisphereLight){let ot=t.get(F);ot.skyColor.copy(F.color).multiplyScalar(it),ot.groundColor.copy(F.groundColor).multiplyScalar(it),n.hemi[b]=ot,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==g||T.pointLength!==f||T.spotLength!==_||T.rectAreaLength!==R||T.hemiLength!==b||T.numSunShadows!==x||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==h||T.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=g,n.spot.length=_,n.rectArea.length=R,n.point.length=f,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,T.sunLength=m,T.directionalLength=g,T.pointLength=f,T.spotLength=_,T.rectAreaLength=R,T.hemiLength=b,T.numSunShadows=x,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=h,T.numSpotMaps=y,n.version=zg++)}function c(l,d){let p=0,u=0,m=0,x=0,v=0,g=0,f=d.matrixWorldInverse;for(let _=0,R=l.length;_<R;_++){let b=l[_];if(b.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),p++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(b.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),x++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Wu(i){let t=new Vg(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Gg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(i),t.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`,Xg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],qg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Xu=new De,sa=new G,Uc=new G;function Yg(i,t,e){let n=new Ki,s=new ue,r=new ue,a=new Ze,o=new so,c=new ro,l={},d=e.maxTextureSize,p={[es]:bn,[bn]:es,[Fn]:Fn},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Hg,fragmentShader:Wg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Sn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let f=this.type;this.render=function(w,h,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===kh&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),k=i.state;k.setBlending(vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=f!==this.type;F&&h.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(it=>it.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,it=w.length;W<it;W++){let P=w[W],Q=P.shadow;if(Q===void 0){de("WebGLShadowMap:",P,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ot=Q.getFrameExtents();s.multiply(ot),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ot.x),s.x=r.x*ot.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ot.y),s.y=r.y*ot.y,Q.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=at,Q.map===null||F===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Qs){if(P.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Xn(s.x,s.y,{format:is,type:ci,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),Q.map.texture.name=P.name+".shadowMap",Q.map.depthTexture=new Bi(s.x,s.y,Yn),Q.map.depthTexture.name=P.name+".shadowMapDepth",Q.map.depthTexture.format=gi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en}else P.isPointLight?(Q.map=new aa(s.x),Q.map.depthTexture=new Nr(s.x,li)):(Q.map=new Xn(s.x,s.y),Q.map.depthTexture=new Bi(s.x,s.y,li)),Q.map.depthTexture.name=P.name+".shadowMap",Q.map.depthTexture.format=gi,this.type===_s?(Q.map.depthTexture.compareFunction=at?yc:vc,Q.map.depthTexture.minFilter=Pn,Q.map.depthTexture.magFilter=Pn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let ct=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();P.isPointLight!==!0&&Q.updateMatrices(P,y);let ft=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:y.layers;for(let St=0;St<ct;St++){let re=Q.getCamera(St);if(P.isPointLight){let ht=Q.camera,Rt=Q.matrix,Ct=P.distance||ht.far;Ct!==ht.far&&(ht.far=Ct,ht.updateProjectionMatrix()),sa.setFromMatrixPosition(P.matrixWorld),ht.position.copy(sa),Uc.copy(ht.position),Uc.add(Xg[St]),ht.up.copy(qg[St]),ht.lookAt(Uc),ht.updateMatrixWorld(),Rt.makeTranslation(-sa.x,-sa.y,-sa.z),Xu.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Xu,ht.coordinateSystem,ht.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,St),i.clear();else{St===0&&(i.setRenderTarget(Q.map),i.clear());let ht=Q.getViewport(St);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),k.viewport(a)}n=Q.getFrustum(St),b(h,y,re,P,ft,this.type)}Q.isPointLightShadow!==!0&&this.type===Qs&&_(Q,y),Q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(I,T,z)};function _(w,h){let y=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xn(s.x,s.y,{format:is,type:ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(h,null,y,u,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(h,null,y,m,v,null)}function R(w,h,y,I){let T=null,z=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)T=z;else if(T=y.isPointLight===!0?c:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let k=T.uuid,F=h.uuid,W=l[k];W===void 0&&(W={},l[k]=W);let it=W[F];it===void 0&&(it=T.clone(),W[F]=it,h.addEventListener("dispose",A)),T=it}if(T.visible=h.visible,T.wireframe=h.wireframe,I===Qs?T.side=h.shadowSide!==null?h.shadowSide:h.side:T.side=h.shadowSide!==null?h.shadowSide:p[h.side],T.alphaMap=h.alphaMap,T.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,T.map=h.map,T.clipShadows=h.clipShadows,T.clippingPlanes=h.clippingPlanes,T.clipIntersection=h.clipIntersection,T.displacementMap=h.displacementMap,T.displacementScale=h.displacementScale,T.displacementBias=h.displacementBias,T.wireframeLinewidth=h.wireframeLinewidth,T.linewidth=h.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=i.properties.get(T);k.light=y}return T}function b(w,h,y,I,T,z){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Qs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let W=t.update(w),it=w.material;if(Array.isArray(it)){let P=W.groups;for(let Q=0,ot=P.length;Q<ot;Q++){let at=P[Q],ct=it[at.materialIndex];if(ct&&ct.visible){let ft=R(w,ct,I,z);w.onBeforeShadow(i,w,h,y,W,ft,at),i.renderBufferDirect(y,null,W,ft,w,at),w.onAfterShadow(i,w,h,y,W,ft,at)}}}else if(it.visible){let P=R(w,it,I,z);w.onBeforeShadow(i,w,h,y,W,P,null),i.renderBufferDirect(y,null,W,P,w,null),w.onAfterShadow(i,w,h,y,W,P,null)}}let F=w.children;for(let W=0,it=F.length;W<it;W++)b(F[W],h,y,I,T,z)}function A(w){w.target.removeEventListener("dispose",A);for(let y in l){let I=l[y],T=w.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function $g(i,t){function e(){let D=!1,q=new Ze,rt=null,gt=new Ze(0,0,0,0);return{setMask:function(xt){rt!==xt&&!D&&(i.colorMask(xt,xt,xt,xt),rt=xt)},setLocked:function(xt){D=xt},setClear:function(xt,mt,kt,pt,ne){ne===!0&&(xt*=pt,mt*=pt,kt*=pt),q.set(xt,mt,kt,pt),gt.equals(q)===!1&&(i.clearColor(xt,mt,kt,pt),gt.copy(q))},reset:function(){D=!1,rt=null,gt.set(-1,0,0,0)}}}function n(){let D=!1,q=!1,rt=null,gt=null,xt=null;return{setReversed:function(mt){if(q!==mt){let kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=mt;let pt=xt;xt=null,this.setClear(pt)}},getReversed:function(){return q},setTest:function(mt){mt?Et(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(mt){rt!==mt&&!D&&(i.depthMask(mt),rt=mt)},setFunc:function(mt){if(q&&(mt=yu[mt]),gt!==mt){switch(mt){case Va:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){xt!==mt&&(xt=mt,q&&(mt=1-mt),i.clearDepth(mt))},reset:function(){D=!1,rt=null,gt=null,xt=null,q=!1}}}function s(){let D=!1,q=null,rt=null,gt=null,xt=null,mt=null,kt=null,pt=null,ne=null;return{setTest:function(Ot){D||(Ot?Et(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Ot){q!==Ot&&!D&&(i.stencilMask(Ot),q=Ot)},setFunc:function(Ot,Tt,Z){(rt!==Ot||gt!==Tt||xt!==Z)&&(i.stencilFunc(Ot,Tt,Z),rt=Ot,gt=Tt,xt=Z)},setOp:function(Ot,Tt,Z){(mt!==Ot||kt!==Tt||pt!==Z)&&(i.stencilOp(Ot,Tt,Z),mt=Ot,kt=Tt,pt=Z)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ne!==Ot&&(i.clearStencil(Ot),ne=Ot)},reset:function(){D=!1,q=null,rt=null,gt=null,xt=null,mt=null,kt=null,pt=null,ne=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,d={},p={},u={},m=new WeakMap,x=[],v=null,g=!1,f=null,_=null,R=null,b=null,A=null,w=null,h=null,y=new se(0,0,0),I=0,T=!1,z=null,k=null,F=null,W=null,it=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(at)[1]),Q=ot>=1):at.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),Q=ot>=2);let ct=null,ft={},St=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ht=new Ze().fromArray(St),Rt=new Ze().fromArray(re);function Ct(D,q,rt,gt){let xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(D,mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<rt;kt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}let Yt={};Yt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(qs),xe(!1),Ve(Ql),Et(i.CULL_FACE),Gt(vs);function Et(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Dt(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function ke(D,q){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[D]===q?!1:(i.bindFramebuffer(D,q),u[D]=q,!0)}function Zt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Bt(D,q){let rt=x,gt=!1;if(D){rt=m.get(q),rt===void 0&&(rt=[],m.set(q,rt));let xt=D.textures;if(rt.length!==xt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,kt=xt.length;mt<kt;mt++)rt[mt]=i.COLOR_ATTACHMENT0+mt;rt.length=xt.length,gt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(rt)}function Ue(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Kt={[ys]:i.FUNC_ADD,[Gh]:i.FUNC_SUBTRACT,[Hh]:i.FUNC_REVERSE_SUBTRACT};Kt[Wh]=i.MIN,Kt[Xh]=i.MAX;let qt={[qh]:i.ZERO,[Yh]:i.ONE,[$h]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(D,q,rt,gt,xt,mt,kt,pt,ne,Ot){if(D===vs){g===!0&&(Dt(i.BLEND),g=!1);return}if(g===!1&&(Et(i.BLEND),g=!0),D!==Vh){if(D!==f||Ot!==T){if((_!==ys||A!==ys)&&(i.blendEquation(i.FUNC_ADD),_=ys,A=ys),Ot)switch(D){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",D);break}else switch(D){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",D);break}R=null,b=null,w=null,h=null,y.set(0,0,0),I=0,f=D,T=Ot}return}xt=xt||q,mt=mt||rt,kt=kt||gt,(q!==_||xt!==A)&&(i.blendEquationSeparate(Kt[q],Kt[xt]),_=q,A=xt),(rt!==R||gt!==b||mt!==w||kt!==h)&&(i.blendFuncSeparate(qt[rt],qt[gt],qt[mt],qt[kt]),R=rt,b=gt,w=mt,h=kt),(pt.equals(y)===!1||ne!==I)&&(i.blendColor(pt.r,pt.g,pt.b,ne),y.copy(pt),I=ne),f=D,T=!1}function me(D,q){D.side===Fn?Dt(i.CULL_FACE):Et(i.CULL_FACE);let rt=D.side===bn;q&&(rt=!rt),xe(rt),D.blending===tr&&D.transparent===!1?Gt(vs):Gt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let gt=D.stencilWrite;o.setTest(gt),gt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),nn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function Ve(D){D!==Bh?(Et(i.CULL_FACE),D!==k&&(D===Ql?i.cullFace(i.BACK):D===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),k=D}function Ae(D){D!==F&&(Q&&i.lineWidth(D),F=D)}function nn(D,q,rt){D?(Et(i.POLYGON_OFFSET_FILL),(W!==q||it!==rt)&&(W=q,it=rt,a.getReversed()&&(q=-q,rt=-rt),i.polygonOffset(q,rt))):Dt(i.POLYGON_OFFSET_FILL)}function Ke(D){D?Et(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function je(D){D===void 0&&(D=i.TEXTURE0+P-1),ct!==D&&(i.activeTexture(D),ct=D)}function O(D,q,rt){rt===void 0&&(ct===null?rt=i.TEXTURE0+P-1:rt=ct);let gt=ft[rt];gt===void 0&&(gt={type:void 0,texture:void 0},ft[rt]=gt),(gt.type!==D||gt.texture!==q)&&(ct!==rt&&(i.activeTexture(rt),ct=rt),i.bindTexture(D,q||Yt[D]),gt.type=D,gt.texture=q)}function Ie(){let D=ft[ct];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(D){he("WebGLState:",D)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(D){he("WebGLState:",D)}}function bt(){try{i.texSubImage2D(...arguments)}catch(D){he("WebGLState:",D)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(D){he("WebGLState:",D)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){he("WebGLState:",D)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(D){he("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){he("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){he("WebGLState:",D)}}function Y(){try{i.texImage2D(...arguments)}catch(D){he("WebGLState:",D)}}function _t(){try{i.texImage3D(...arguments)}catch(D){he("WebGLState:",D)}}function N(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function K(D,q){p[D]!==q&&(i.pixelStorei(D,q),p[D]=q)}function dt(D){ht.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ht.copy(D))}function V(D){Rt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Rt.copy(D))}function X(D,q){let rt=l.get(q);rt===void 0&&(rt=new WeakMap,l.set(q,rt));let gt=rt.get(D);gt===void 0&&(gt=i.getUniformBlockIndex(q,D.name),i.uniformBlockBinding(q,gt,gt),rt.set(D,gt))}function st(D,q,rt){let xt=l.get(q).get(D);c[xt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,rt),c[xt]=rt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},ct=null,ft={},u={},c={},m=new WeakMap,x=[],v=null,g=!1,f=null,_=null,R=null,b=null,A=null,w=null,h=null,y=new se(0,0,0),I=0,T=!1,z=null,k=null,F=null,W=null,it=null,ht.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Dt,bindFramebuffer:ke,getBoundFramebuffer:Zt,drawBuffers:Bt,useProgram:Ue,setBlending:Gt,setMaterial:me,setFlipSided:xe,setCullFace:Ve,setLineWidth:Ae,setPolygonOffset:nn,setScissorTest:Ke,activeTexture:je,bindTexture:O,unbindTexture:Ie,compressedTexImage2D:le,compressedTexImage3D:we,texImage2D:Y,texImage3D:_t,pixelStorei:K,getParameter:N,updateUBOMapping:X,uniformBlockBinding:st,texStorage2D:C,texStorage3D:S,texSubImage2D:bt,texSubImage3D:Ge,compressedTexSubImage2D:Qt,compressedTexSubImage3D:te,scissor:dt,viewport:V,reset:yt}}function Zg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,d=new WeakMap,p=new Set,u,m=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,S){return g?new OffscreenCanvas(C,S):Tr("canvas")}function _(C,S,Y){let _t=1,N=te(C);if((N.width>Y||N.height>Y)&&(_t=Y/Math.max(N.width,N.height)),_t<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(_t*N.width),dt=Math.floor(_t*N.height);u===void 0&&(u=f(K,dt));let V=S?f(K,dt):u;return V.width=K,V.height=dt,V.getContext("2d").drawImage(C,0,0,K,dt),de("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+K+"x"+dt+")."),V}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),C;return C}function R(C){return C.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,Y,_t,N,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;_t&&(dt=t.get("EXT_texture_norm16"),dt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===i.RED&&(Y===i.FLOAT&&(V=i.R32F),Y===i.HALF_FLOAT&&(V=i.R16F),Y===i.UNSIGNED_BYTE&&(V=i.R8),Y===i.UNSIGNED_SHORT&&dt&&(V=dt.R16_EXT),Y===i.SHORT&&dt&&(V=dt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(V=i.R8UI),Y===i.UNSIGNED_SHORT&&(V=i.R16UI),Y===i.UNSIGNED_INT&&(V=i.R32UI),Y===i.BYTE&&(V=i.R8I),Y===i.SHORT&&(V=i.R16I),Y===i.INT&&(V=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(V=i.RG32F),Y===i.HALF_FLOAT&&(V=i.RG16F),Y===i.UNSIGNED_BYTE&&(V=i.RG8),Y===i.UNSIGNED_SHORT&&dt&&(V=dt.RG16_EXT),Y===i.SHORT&&dt&&(V=dt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(V=i.RG8UI),Y===i.UNSIGNED_SHORT&&(V=i.RG16UI),Y===i.UNSIGNED_INT&&(V=i.RG32UI),Y===i.BYTE&&(V=i.RG8I),Y===i.SHORT&&(V=i.RG16I),Y===i.INT&&(V=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(V=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(V=i.RGB16UI),Y===i.UNSIGNED_INT&&(V=i.RGB32UI),Y===i.BYTE&&(V=i.RGB8I),Y===i.SHORT&&(V=i.RGB16I),Y===i.INT&&(V=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),Y===i.UNSIGNED_INT&&(V=i.RGBA32UI),Y===i.BYTE&&(V=i.RGBA8I),Y===i.SHORT&&(V=i.RGBA16I),Y===i.INT&&(V=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&dt&&(V=dt.RGB16_EXT),Y===i.SHORT&&dt&&(V=dt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),S===i.RGBA){let X=K?wr:Le.getTransfer(N);Y===i.FLOAT&&(V=i.RGBA32F),Y===i.HALF_FLOAT&&(V=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(V=X===He?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&dt&&(V=dt.RGBA16_EXT),Y===i.SHORT&&dt&&(V=dt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function h(C,S){let Y;return C?S===null||S===li||S===Ss?Y=i.DEPTH24_STENCIL8:S===Yn?Y=i.DEPTH32F_STENCIL8:S===er&&(Y=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===li||S===Ss?Y=i.DEPTH_COMPONENT24:S===Yn?Y=i.DEPTH_COMPONENT32F:S===er&&(Y=i.DEPTH_COMPONENT16),Y}function y(C,S){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),v.register(C,S,S)}function T(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function z(C){F(C.target)}function k(C){W(C.target)}function F(C){C.removeEventListener("dispose",z),T(C),P(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&p.delete(C)}function W(C){C.removeEventListener("dispose",k),T(C),ot(C)}function it(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):F(S))}x.clear(),p.clear()}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Y=C.source,_t=m.get(Y);if(_t){let N=_t[S.__cacheKey];N.usedTimes--,N.usedTimes===0&&Q(C),Object.keys(_t).length===0&&m.delete(Y)}n.remove(C)}function Q(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Y=C.source,_t=m.get(Y);delete _t[S.__cacheKey],a.memory.textures--}function ot(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&F(Y),C.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(S.__webglFramebuffer[N]))for(let K=0;K<S.__webglFramebuffer[N].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[N][K]);else i.deleteFramebuffer(S.__webglFramebuffer[N]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[N])}else{if(Array.isArray(S.__webglFramebuffer))for(let N=0;N<S.__webglFramebuffer.length;N++)i.deleteFramebuffer(S.__webglFramebuffer[N]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let N=0;N<S.__webglColorRenderbuffer.length;N++)S.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[N]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _t=C.textures;for(let N=0,K=_t.length;N<K;N++){let dt=n.get(_t[N]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(_t[N])}n.remove(C)}let at=0;function ct(){at=0}function ft(){return at}function St(C){at=C}function re(){let C=at;return C>=s.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,C}function ht(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Rt(C,S){let Y=n.get(C);if(C.isVideoTexture&&Ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let _t=C.image;if(_t===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(Y,C,S);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function Ct(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Gt(Y,C,S);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function Yt(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Gt(Y,C,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function Et(C,S){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){me(Y,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let Dt={[ms]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},ke={[en]:i.NEAREST,[yo]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[ou]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},Zt={[uu]:i.NEVER,[Mc]:i.ALWAYS,[du]:i.LESS,[vc]:i.LEQUAL,[fu]:i.EQUAL,[yc]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function Bt(C,S){let Y=S.magFilter,_t=S.minFilter;if(S.type===Yn&&S.format!==gi&&S.format!==wi&&t.has("OES_texture_float_linear")===!1&&((Y!==en||_t!==en&&_t!==yo)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=en,_t=_t!==en&&_t!==Pn&&S.mipmaps.length>0?yo:en),i.texParameteri(C,i.TEXTURE_WRAP_S,Dt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Dt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Dt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ke[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ke[_t]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==dc&&S.minFilter!==Ms||S.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(C,S){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",z),I(S));let _t=S.source,N=m.get(_t);N===void 0&&(N={},m.set(_t,N));let K=ht(S);if(K!==C.__cacheKey){N[K]===void 0&&(N[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),N[K].usedTimes++;let dt=N[C.__cacheKey];dt!==void 0&&(N[C.__cacheKey].usedTimes--,dt.usedTimes===0&&Q(S)),C.__cacheKey=K,C.__webglTexture=N[K].texture}return Y}function Kt(C,S,Y){return Math.floor(Math.floor(C/Y)/S)}function qt(C,S,Y,_t){let K=C.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,_t,S.data);else{K.sort((yt,D)=>yt.start-D.start);let dt=0;for(let yt=1;yt<K.length;yt++){let D=K[dt],q=K[yt],rt=D.start+D.count,gt=Kt(q.start,S.width,4),xt=Kt(D.start,S.width,4);q.start<=rt+1&&gt===xt&&Kt(q.start+q.count-1,S.width,4)===gt?D.count=Math.max(D.count,q.start+q.count-D.start):(++dt,K[dt]=q)}K.length=dt+1;let V=e.getParameter(i.UNPACK_ROW_LENGTH),X=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let yt=0,D=K.length;yt<D;yt++){let q=K[yt],rt=Math.floor(q.start/4),gt=Math.ceil(q.count/4),xt=rt%S.width,mt=Math.floor(rt/S.width),kt=gt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,xt,mt,kt,pt,Y,_t,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Gt(C,S,Y){let _t=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_t=i.TEXTURE_3D);let N=Ue(C,S),K=S.source;e.bindTexture(_t,C.__webglTexture,i.TEXTURE0+Y);let dt=n.get(K);if(K.version!==dt.__version||N===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=Le.getPrimaries(Le.workingColorSpace),ne=S.colorSpace===Vi?null:Le.getPrimaries(S.colorSpace),Ot=S.colorSpace===Vi||pt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let X=_(S.image,!1,s.maxTextureSize);X=Qt(S,X);let st=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),D=w(S.internalFormat,st,yt,S.normalized,S.colorSpace,S.isVideoTexture);Bt(_t,S);let q,rt=S.mipmaps,gt=S.isVideoTexture!==!0,xt=dt.__version===void 0||N===!0,mt=K.dataReady,kt=y(S,X);if(S.isDepthTexture)D=h(S.format===wi,S.type),xt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,D,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,st,yt,null));else if(S.isDataTexture)if(rt.length>0){gt&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,D,rt[0].width,rt[0].height);for(let pt=0,ne=rt.length;pt<ne;pt++)q=rt[pt],gt?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,st,yt,q.data):e.texImage2D(i.TEXTURE_2D,pt,D,q.width,q.height,0,st,yt,q.data);S.generateMipmaps=!1}else gt?(xt&&e.texStorage2D(i.TEXTURE_2D,kt,D,X.width,X.height),mt&&qt(S,X,st,yt)):e.texImage2D(i.TEXTURE_2D,0,D,X.width,X.height,0,st,yt,X.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){gt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,D,rt[0].width,rt[0].height,X.depth);for(let pt=0,ne=rt.length;pt<ne;pt++)if(q=rt[pt],S.format!==hi)if(st!==null)if(gt){if(mt)if(S.layerUpdates.size>0){let Ot=Rc(q.width,q.height,S.format,S.type);for(let Tt of S.layerUpdates){let Z=q.data.subarray(Tt*Ot/q.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Tt,q.width,q.height,1,st,Z)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,q.width,q.height,X.depth,st,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,D,q.width,q.height,X.depth,0,q.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,q.width,q.height,X.depth,st,yt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,D,q.width,q.height,X.depth,0,st,yt,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{gt&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,D,rt[0].width,rt[0].height);for(let pt=0,ne=rt.length;pt<ne;pt++)q=rt[pt],S.format!==hi?st!==null?gt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,st,q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,D,q.width,q.height,0,q.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,st,yt,q.data):e.texImage2D(i.TEXTURE_2D,pt,D,q.width,q.height,0,st,yt,q.data)}else if(S.isDataArrayTexture)if(gt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,D,X.width,X.height,X.depth),mt)if(S.layerUpdates.size>0){let pt=Rc(X.width,X.height,S.format,S.type);for(let ne of S.layerUpdates){let Ot=X.data.subarray(ne*pt/X.data.BYTES_PER_ELEMENT,(ne+1)*pt/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,X.width,X.height,1,st,yt,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,st,yt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,X.width,X.height,X.depth,0,st,yt,X.data);else if(S.isData3DTexture)gt?(xt&&e.texStorage3D(i.TEXTURE_3D,kt,D,X.width,X.height,X.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,st,yt,X.data)):e.texImage3D(i.TEXTURE_3D,0,D,X.width,X.height,X.depth,0,st,yt,X.data);else if(S.isFramebufferTexture){if(xt)if(gt)e.texStorage2D(i.TEXTURE_2D,kt,D,X.width,X.height);else{let pt=X.width,ne=X.height;for(let Ot=0;Ot<kt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,D,pt,ne,0,st,yt,null),pt>>=1,ne>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==pt){pt.appendChild(X),p.add(S),pt.onpaint=Z=>{let E=Z.changedElements;for(let L of p)E.includes(L.image)&&(L.needsUpdate=!0)},pt.requestPaint();return}let ne;try{ne=pt.getElementImageDefaultSize(X)}catch(Z){if(Z.name!=="InvalidStateError")throw Z;pt.requestPaint();return}let Ot=Math.ceil(ne.width),Tt=Math.ceil(ne.height);if(Ot===0||Tt===0)return;(xt||C.__width!==Ot||C.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Ot,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(gt&&xt){let pt=te(rt[0]);e.texStorage2D(i.TEXTURE_2D,kt,D,pt.width,pt.height)}for(let pt=0,ne=rt.length;pt<ne;pt++)q=rt[pt],gt?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st,yt,q):e.texImage2D(i.TEXTURE_2D,pt,D,st,yt,q);S.generateMipmaps=!1}else if(gt){if(xt){let pt=te(X);e.texStorage2D(i.TEXTURE_2D,kt,D,pt.width,pt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,yt,X)}else e.texImage2D(i.TEXTURE_2D,0,D,st,yt,X);R(S)&&S.mipmapsAutoUpdate===!0&&b(_t),dt.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function me(C,S,Y){if(S.image.length!==6)return;let _t=Ue(C,S),N=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let K=n.get(N);if(N.version!==K.__version||_t===!0){e.activeTexture(i.TEXTURE0+Y);let dt=Le.getPrimaries(Le.workingColorSpace),V=S.colorSpace===Vi?null:Le.getPrimaries(S.colorSpace),X=S.colorSpace===Vi||dt===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let st=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Tt=0;Tt<6;Tt++)!st&&!yt?D[Tt]=_(S.image[Tt],!0,s.maxCubemapSize):D[Tt]=yt?S.image[Tt].image:S.image[Tt],D[Tt]=Qt(S,D[Tt]);let q=D[0],rt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),xt=w(S.internalFormat,rt,gt,S.normalized,S.colorSpace),mt=S.isVideoTexture!==!0,kt=K.__version===void 0||_t===!0,pt=N.dataReady,ne=y(S,q);Bt(i.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(xt=h(S.format===wi,S.type),kt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,q.width,q.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,q.width,q.height,0,rt,gt,null)}else if(st){mt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,xt,q.width,q.height);for(let Tt=0;Tt<6;Tt++){Ot=D[Tt].mipmaps;for(let Z=0;Z<Ot.length;Z++){let E=Ot[Z];S.format!==hi?rt!==null?mt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z,0,0,E.width,E.height,rt,E.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z,xt,E.width,E.height,0,E.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z,0,0,E.width,E.height,rt,gt,E.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z,xt,E.width,E.height,0,rt,gt,E.data)}}}else{if(Ot=S.mipmaps,mt&&kt){Ot.length>0&&ne++;let Tt=te(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,xt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(yt){mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,D[Tt].width,D[Tt].height,rt,gt,D[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,D[Tt].width,D[Tt].height,0,rt,gt,D[Tt].data);for(let Z=0;Z<Ot.length;Z++){let L=Ot[Z].image[Tt].image;mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z+1,0,0,L.width,L.height,rt,gt,L.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z+1,xt,L.width,L.height,0,rt,gt,L.data)}}else{mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt,gt,D[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,rt,gt,D[Tt]);for(let Z=0;Z<Ot.length;Z++){let E=Ot[Z];mt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z+1,0,0,rt,gt,E.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Z+1,xt,rt,gt,E.image[Tt])}}}R(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),K.__version=N.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xe(C,S,Y,_t,N,K){let dt=r.convert(Y.format,Y.colorSpace),V=r.convert(Y.type),X=w(Y.internalFormat,dt,V,Y.normalized,Y.colorSpace),st=n.get(S),yt=n.get(Y);if(yt.__renderTarget=S,!st.__hasExternalTextures){let D=Math.max(1,S.width>>K),q=Math.max(1,S.height>>K);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,K,X,D,q,S.depth,0,dt,V,null):e.texImage2D(N,K,X,D,q,0,dt,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,N,yt.__webglTexture,0,we(S)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,N,yt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let _t=S.depthTexture,N=_t&&_t.isDepthTexture?_t.type:null,K=h(S.stencilBuffer,N),dt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),K,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,C)}else{let _t=S.textures;for(let N=0;N<_t.length;N++){let K=_t[N],dt=r.convert(K.format,K.colorSpace),V=r.convert(K.type),X=w(K.internalFormat,dt,V,K.normalized,K.colorSpace);bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),X,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),X,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,X,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(C,S,Y){let _t=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(S.depthTexture);N.__renderTarget=S;let K=_t?S.depthTexture.image[0]:S.depthTexture.image;(!N.__webglTexture||K.width!==S.width||K.height!==S.height)&&(K.width=S.width,K.height=S.height,S.depthTexture.needsUpdate=!0),_t?Et(S.depthTexture,0):Rt(S.depthTexture,0);let dt=N.__webglTexture,V=we(S),X=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,st=S.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===gi)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,X,dt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,X,dt,0);else if(S.depthTexture.format===wi)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,X,dt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,X,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(C){let S=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let _t=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_t){let N=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_t.removeEventListener("dispose",N)};_t.addEventListener("dispose",N),S.__depthDisposeCallback=N}S.__boundDepthTexture=_t}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)Ae(S.__webglFramebuffer[_t],C,_t);else C.texture.mipmaps.length>0?Ae(S.__webglFramebuffer[0],C,0):Ae(S.__webglFramebuffer,C,0);else if(Y){S.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_t]),S.__webglDepthbuffer[_t]===void 0)S.__webglDepthbuffer[_t]=i.createRenderbuffer(),Ve(S.__webglDepthbuffer[_t],C,!1);else{let N=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,K)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ve(S.__webglDepthbuffer,C,!1);else{let N=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,S,Y){let _t=n.get(C);S!==void 0&&xe(_t.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&nn(C)}function je(C){let S=C.texture,Y=n.get(C),_t=n.get(S);C.addEventListener("dispose",k),I(C);let N=C.textures,K=C.isWebGLCubeRenderTarget===!0,dt=N.length>1;if(dt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=S.version,a.memory.textures++),K){Y.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){Y.__webglFramebuffer[V]=[];for(let X=0;X<S.mipmaps.length;X++)Y.__webglFramebuffer[V][X]=i.createFramebuffer()}else Y.__webglFramebuffer[V]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)Y.__webglFramebuffer[V]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(dt)for(let V=0,X=N.length;V<X;V++){let st=n.get(N[V]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&bt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let V=0;V<N.length;V++){let X=N[V];Y.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[V]);let st=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),D=w(X.internalFormat,st,yt,X.normalized,X.colorSpace,C.isXRRenderTarget===!0),q=we(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,Y.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)xe(Y.__webglFramebuffer[V][X],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X);else xe(Y.__webglFramebuffer[V],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);R(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let V=0,X=N.length;V<X;V++){let st=N[V],yt=n.get(st),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,yt.__webglTexture),Bt(D,st),xe(Y.__webglFramebuffer,C,st,i.COLOR_ATTACHMENT0+V,D,0),R(st)&&b(D)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(V=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,_t.__webglTexture),Bt(V,S),S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)xe(Y.__webglFramebuffer[X],C,S,i.COLOR_ATTACHMENT0,V,X);else xe(Y.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,V,0);R(S)?b(V):S.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&nn(C)}function O(C){let S=C.textures;for(let Y=0,_t=S.length;Y<_t;Y++){let N=S[Y];if(R(N)&&N.mipmapsAutoUpdate===!0){let K=A(C),dt=n.get(N).__webglTexture;e.bindTexture(K,dt),b(K),e.unbindTexture()}}}let Ie=[];function le(C){if(C.samples>0){if(bt(C)===!1){let S=C.textures,Y=C.width,_t=C.height,N=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(C),V=S.length>1;if(V)for(let st=0;st<S.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let st=0;st<S.length;st++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[st]);let yt=n.get(S[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,N,i.NEAREST),c===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+st),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ie.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let st=0;st<S.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,dt.__webglColorRenderbuffer[st]);let yt=n.get(S[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function bt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(C){let S=a.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function Qt(C,S){let Y=C.colorSpace,_t=C.format,N=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==br&&Y!==Vi&&(Le.getTransfer(Y)===He?(_t!==hi||N!==kn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",Y)),S}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=ct,this.getTextureUnits=ft,this.setTextureUnits=St,this.setTexture2D=Rt,this.setTexture2DArray=Ct,this.setTexture3D=Yt,this.setTextureCube=Et,this.rebindTextures=Ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=bt,this.dispose=it}function Jg(i,t){function e(n,s=Vi){let r,a=Le.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===pc)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===_c)return i.RGB;if(n===hi)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===To)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===Jr||n===Kr||n===jr||n===Qr)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===No||n===Uo||n===Fo||n===ta||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Qo||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===nl||n===ea||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,p=null,u=null,m=null,x=null,v=typeof XRWebGLBinding<"u",g=new Hc,f={},_=e.getContextAttributes(),R=null,b=null,A=[],w=[],h=new ue,y=null,I=null,T=new An;T.viewport=new Ze;let z=new An;z.viewport=new Ze;let k=[T,z],F=new xo,W=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let Rt=A[ht];return Rt===void 0&&(Rt=new Js,A[ht]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ht){let Rt=A[ht];return Rt===void 0&&(Rt=new Js,A[ht]=Rt),Rt.getGripSpace()},this.getHand=function(ht){let Rt=A[ht];return Rt===void 0&&(Rt=new Js,A[ht]=Rt),Rt.getHandSpace()};function P(ht){let Rt=w.indexOf(ht.inputSource);if(Rt===-1)return;let Ct=A[Rt];Ct!==void 0&&(Ct.update(ht.inputSource,ht.frame,l||a),Ct.dispatchEvent({type:ht.type,data:ht.inputSource}))}function Q(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let ht=0;ht<A.length;ht++){let Rt=w[ht];Rt!==null&&(w[ht]=null,A[ht].disconnect(Rt))}W=null,it=null,g.reset();for(let ht in f)delete f[ht];if(t.setRenderTarget(R),m=null,u=null,p=null,s=null,b=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(h.width,h.height,!1),I!==null){let ht=I.camera;ht.fov=I.fov,ht.zoom=I.zoom,ht.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(h),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Yt=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?wi:gi,Yt=_.stencil?Ss:li);let Dt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Xn(u.textureWidth,u.textureHeight,{format:hi,type:kn,depthTexture:new Bi(u.textureWidth,u.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Xn(m.framebufferWidth,m.framebufferHeight,{format:hi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(ht){for(let Rt=0;Rt<ht.removed.length;Rt++){let Ct=ht.removed[Rt],Yt=w.indexOf(Ct);Yt>=0&&(w[Yt]=null,A[Yt].disconnect(Ct))}for(let Rt=0;Rt<ht.added.length;Rt++){let Ct=ht.added[Rt],Yt=w.indexOf(Ct);if(Yt===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=w.length){w.push(Ct),Yt=Dt;break}else if(w[Dt]===null){w[Dt]=Ct,Yt=Dt;break}if(Yt===-1)break}let Et=A[Yt];Et&&Et.connect(Ct)}}function at(ht,Rt){Rt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(Rt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let Rt=ht.near,Ct=ht.far;g.texture!==null&&(g.depthNear>0&&(Rt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),F.near=z.near=T.near=Rt,F.far=z.far=T.far=Ct,(W!==F.near||it!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,it=F.far),F.layers.mask=ht.layers.mask|6,T.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let Yt=ht.parent,Et=F.cameras;at(F,Yt);for(let Dt=0;Dt<Et.length;Dt++)at(Et[Dt],Yt);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&ht.isPerspectiveCamera&&(I={camera:ht,fov:ht.fov,zoom:ht.zoom}),ct(ht,F,Yt)};function ct(ht,Rt,Ct){Ct===null?ht.matrix.copy(Rt.matrixWorld):(ht.matrix.copy(Ct.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(Rt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(Rt.projectionMatrix),ht.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Ja*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(ht){c=ht,u!==null&&(u.fixedFoveation=ht),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ht)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ht){return f[ht]};let ft=null;function St(ht,Rt){if(d=Rt.getViewerPose(l||a),x=Rt,d!==null){let Ct=d.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Yt=!1;Ct.length!==F.cameras.length&&(F.cameras.length=0,Yt=!0);for(let Zt=0;Zt<Ct.length;Zt++){let Bt=Ct[Zt],Ue=null;if(m!==null)Ue=m.getViewport(Bt);else{let qt=p.getViewSubImage(u,Bt);Ue=qt.viewport,Zt===0&&(t.setRenderTargetTextures(b,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(b))}let Kt=k[Zt];Kt===void 0&&(Kt=new An,Kt.layers.enable(Zt),Kt.viewport=new Ze,k[Zt]=Kt),Kt.matrix.fromArray(Bt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Bt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Zt===0&&(F.matrix.copy(Kt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Yt===!0&&F.cameras.push(Kt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Zt=p.getDepthInformation(Ct[0]);Zt&&Zt.isValid&&Zt.texture&&g.init(Zt,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Zt=0;Zt<Ct.length;Zt++){let Bt=Ct[Zt].camera;if(Bt){let Ue=f[Bt];Ue||(Ue=new Ur,f[Bt]=Ue);let Kt=p.getCameraImage(Bt);Ue.sourceTexture=Kt}}}}for(let Ct=0;Ct<A.length;Ct++){let Yt=w[Ct],Et=A[Ct];Yt!==null&&Et!==void 0&&Et.update(Yt,Rt,l||a)}ft&&ft(ht,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),x=null}let re=new qu;re.setAnimationLoop(St),this.setAnimationLoop=function(ht){ft=ht},this.dispose=function(){}}},Qg=new De,nd=new pe;nd.set(-1,0,0,0,1,0,0,0,1);function tx(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Tc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,R,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),p(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&m(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,_,R):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===bn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===bn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f),R=_.envMap,b=_.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nd),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,_,R){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=R*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,t,e,n){let s={},r={};function a(_,R){let b=R.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,R){let b=s[_.id];b===void 0&&(x(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(_,A);let w=t.render.frame;r[_.id]!==w&&(l(_),r[_.id]=w)}function c(_){let R=i.createBuffer(),b=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(_){let R=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,h=b.length;w<h;w++){let y=b[w];if(Array.isArray(y))for(let I=0,T=y.length;I<T;I++)d(y[I],w,I,A);else d(y,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,R,b,A){if(u(_,R,b,A)===!0){let w=_.__offset,h=_.value;if(Array.isArray(h)){let y=0;for(let I=0;I<h.length;I++){let T=h[I],z=v(T,!0);p(T,_.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(h,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function p(_,R,b){typeof _=="number"||typeof _=="boolean"?R[b]=_:_.isMatrix3?(R[b]=_.elements[0],R[b+1]=_.elements[1],R[b+2]=_.elements[2],R[b+3]=0,R[b+4]=_.elements[3],R[b+5]=_.elements[4],R[b+6]=_.elements[5],R[b+7]=0,R[b+8]=_.elements[6],R[b+9]=_.elements[7],R[b+10]=_.elements[8],R[b+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-b),b):_.toArray(R,b)}function u(_,R,b,A){let w=_.value,h=R+"_"+b;if(Array.isArray(w)){A[h]===void 0&&(A[h]=[]);let y=A[h],I=!1;for(let T=0;T<w.length;T++)m(w[T],y,T)===!0&&(I=!0);return I}return m(w,A,h)}function m(_,R,b){if(R[b]===void 0)return typeof _=="number"||typeof _=="boolean"?R[b]=_:ArrayBuffer.isView(_)?R[b]=_.slice():R[b]=_.clone(),!0;{let A=R[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return R[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function x(_){let R=_.uniforms,b=0,A=16;for(let h=0,y=R.length;h<y;h++){let I=Array.isArray(R[h])?R[h]:[R[h]];for(let T=0,z=I.length;T<z;T++){let k=I[T],F=Array.isArray(k.value)?k.value:[k.value],W=Array.isArray(R[h])||Array.isArray(k.value),it=b;for(let Q=0,ot=F.length;Q<ot;Q++){let at=F[Q],ct=v(at,W),ft=b%A,St=ft%ct.boundary,re=ft+St;b+=St,re!==0&&A-re<ct.storage&&(b+=A-re),Q===0&&(it=b),b+=ct.storage}let P=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new P((b-it)/Float32Array.BYTES_PER_ELEMENT),k.__offset=it}}let w=b%A;return w>0&&(b+=A-w),_.__size=b,_.__cache={},this}function v(_,R){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):de("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let R=_.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function ix(){return Ti===null&&(Ti=new Lr(nx,16,16,is,ci),Ti.name="DFG_LUT",Ti.minFilter=Pn,Ti.magFilter=Pn,Ti.wrapS=pi,Ti.wrapT=pi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var cl=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=kn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=m,g=new Set([Eo,Ao,To]),f=new Set([kn,li,er,Ss,So,bo]),_=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,h=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,z=!1,k=null,F=null,W=null,it=null;this._outputColorSpace=tn;let P=0,Q=0,ot=null,at=-1,ct=null,ft=new Ze,St=new Ze,re=null,ht=new se(0),Rt=0,Ct=e.width,Yt=e.height,Et=1,Dt=null,ke=null,Zt=new Ze(0,0,Ct,Yt),Bt=new Ze(0,0,Ct,Yt),Ue=!1,Kt=new Ki,qt=new eo,Gt=!1,me=!1,xe=new De,Ve=new G,Ae=new Ze,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function je(){return ot===null?Et:1}let O=n;function Ie(M,U){return e.getContext(M,U)}let le,we,bt,Ge,Qt,te,C,S,Y,_t,N,K,dt,V,X,st,yt,D,q,rt,gt,xt,mt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){let U="webgl2";if(O=Ie(U,M),O===null)throw Ie(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(M){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),he("WebGLRenderer: "+M.message),M}function kt(){le=new p0(O),le.init(),gt=new Jg(O,le),we=new i0(O,le,t,gt),bt=new $g(O,le),we.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),F=O.createFramebuffer(),W=O.createFramebuffer(),it=O.createFramebuffer(),Ge=new x0(O),Qt=new Ng,te=new Zg(O,le,bt,Qt,we,gt,Ge),C=new f0(T),S=new gf(O),xt=new e0(O,S),Y=new m0(O,S,Ge,xt),_t=new v0(O,Y,S,xt,Ge),D=new _0(O,we,te),X=new s0(Qt),N=new Dg(T,C,le,we,xt,X),K=new tx(T,Qt),dt=new Fg,V=new Gg(le),yt=new t0(T,C,bt,_t,x,c),st=new Yg(T,_t,we),mt=new ex(O,Ge,we,bt),q=new n0(O,le,Ge),rt=new g0(O,le,Ge),Ge.programs=N.programs,T.capabilities=we,T.extensions=le,T.properties=Qt,T.renderLists=dt,T.shadowMap=st,T.state=bt,T.info=Ge}v!==kn&&(I=new M0(v,e.width,e.height,o,s,r));let pt=new Wc(T,O);this.xr=pt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(M){M===void 0||M===Et||(Et=M,this.setSize(Ct,Yt,!1))},this.getSize=function(M){return M.set(Ct,Yt)},this.setSize=function(M,U,nt=!0){if(pt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=M,Yt=U,e.width=Math.floor(M*Et),e.height=Math.floor(U*Et),nt===!0&&(e.style.width=M+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Ct*Et,Yt*Et).floor()},this.setDrawingBufferSize=function(M,U,nt){Ct=M,Yt=U,Et=nt,e.width=Math.floor(M*nt),e.height=Math.floor(U*nt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===kn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ft)},this.getViewport=function(M){return M.copy(Zt)},this.setViewport=function(M,U,nt,$){M.isVector4?Zt.set(M.x,M.y,M.z,M.w):Zt.set(M,U,nt,$),bt.viewport(ft.copy(Zt).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(Bt)},this.setScissor=function(M,U,nt,$){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,U,nt,$),bt.scissor(St.copy(Bt).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(M){bt.setScissorTest(Ue=M)},this.setOpaqueSort=function(M){Dt=M},this.setTransparentSort=function(M){ke=M},this.getClearColor=function(M){return M.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,nt=!0){let $=0;if(M){let tt=!1;if(ot!==null){let At=ot.texture.format;tt=g.has(At)}if(tt){let At=ot.texture.type,ut=f.has(At),Mt=yt.getClearColor(),Pt=yt.getClearAlpha(),jt=Mt.r,ce=Mt.g,zt=Mt.b;ut?(_[0]=jt,_[1]=ce,_[2]=zt,_[3]=Pt,O.clearBufferuiv(O.COLOR,0,_)):(R[0]=jt,R[1]=ce,R[2]=zt,R[3]=Pt,O.clearBufferiv(O.COLOR,0,R))}else $|=O.COLOR_BUFFER_BIT}U&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),yt.dispose(),dt.dispose(),V.dispose(),te.dispose(),Qt.dispose(),C.dispose(),_t.dispose(),Y.dispose(),xt.dispose(),mt.dispose(),N.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ie),pt.removeEventListener("sessionend",J),Ht.stop()};function ne(M){M.preventDefault(),bc("WebGLRenderer: Context Lost."),z=!0}function Ot(){bc("WebGLRenderer: Context Restored."),z=!1;let M=Ge.autoReset,U=st.enabled,nt=st.autoUpdate,$=st.needsUpdate,tt=st.type;kt(),Ge.autoReset=M,st.enabled=U,st.autoUpdate=nt,st.needsUpdate=$,st.type=tt}function Tt(M){he("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Z(M){let U=M.target;U.removeEventListener("dispose",Z),E(U)}function E(M){L(M),Qt.remove(M)}function L(M){let U=Qt.get(M).programs;U!==void 0&&(U.forEach(function(nt){N.releaseProgram(nt)}),(M.isShaderMaterial||M.isNodeMaterial)&&N.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,nt,$,tt,At){U===null&&(U=nn);let ut=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Mt=ve(M,U,nt,$,tt);bt.setMaterial($,ut);let Pt=nt.index,jt=1;if($.wireframe===!0){if(Pt=Y.getWireframeAttribute(nt),Pt===void 0)return;jt=2}let ce=nt.drawRange,zt=nt.attributes.position,$t=ce.start*jt,ye=(ce.start+ce.count)*jt;At!==null&&($t=Math.max($t,At.start*jt),ye=Math.min(ye,(At.start+At.count)*jt)),Pt!==null?($t=Math.max($t,0),ye=Math.min(ye,Pt.count)):zt!=null&&($t=Math.max($t,0),ye=Math.min(ye,zt.count));let Be=ye-$t;if(Be<0||Be===1/0)return;xt.setup(tt,$,Mt,nt,Pt);let Re,ze=q;if(Pt!==null&&(Re=S.get(Pt),ze=rt,ze.setIndex(Re)),tt.isMesh)$.wireframe===!0?(bt.setLineWidth($.wireframeLinewidth*je()),ze.setMode(O.LINES)):ze.setMode(O.TRIANGLES);else if(tt.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),bt.setLineWidth(ln*je()),tt.isLineSegments?ze.setMode(O.LINES):tt.isLineLoop?ze.setMode(O.LINE_LOOP):ze.setMode(O.LINE_STRIP)}else tt.isPoints?ze.setMode(O.POINTS):tt.isSprite&&ze.setMode(O.TRIANGLES);if(tt.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ze.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let ln=tt._multiDrawStarts,Xt=tt._multiDrawCounts,cn=tt._multiDrawCount,Oe=Pt?S.get(Pt).bytesPerElement:1,Xe=Qt.get($).currentProgram.getUniforms();for(let Fe=0;Fe<cn;Fe++)Xe.setValue(O,"_gl_DrawID",Fe),ze.render(ln[Fe]/Oe,Xt[Fe])}else if(tt.isInstancedMesh)ze.renderInstances($t,Be,tt.count);else if(nt.isInstancedBufferGeometry){let ln=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Xt=Math.min(nt.instanceCount,ln);ze.renderInstances($t,Be,Xt)}else ze.render($t,Be)};function et(M,U,nt,$){k!==null&&M.isNodeMaterial&&k.setObject($,M),Gt===!0&&X.setState(M,nt,!1),M.transparent===!0&&M.side===Fn&&M.forceSinglePass===!1?(M.side=bn,M.needsUpdate=!0,yn(M,U,$),M.side=es,M.needsUpdate=!0,yn(M,U,$),M.side=Fn):yn(M,U,$)}this.compile=function(M,U,nt=null){nt===null&&(nt=M),k!==null&&k.renderStart(M,U,nt),w=V.get(nt),w.init(U),y.push(w),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(U.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),M!==nt&&M.traverseVisible(function(tt){tt.isLight&&tt.layers.test(U.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),me=this.localClippingEnabled,Gt=X.init(this.clippingPlanes,me),Gt===!0&&X.setGlobalState(this.clippingPlanes,U),k!==null&&st.render(w.state.shadowsArray,nt,U);let $=new Set;return M.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let At=tt.material;if(At)if(Array.isArray(At))for(let ut=0;ut<At.length;ut++){let Mt=At[ut];et(Mt,nt,U,tt),$.add(Mt)}else et(At,nt,U,tt),$.add(At)}),w=y.pop(),k!==null&&k.renderEnd(),$},this.compileAsync=function(M,U,nt=null){let $=this.compile(M,U,nt);return new Promise(tt=>{function At(){if($.forEach(function(ut){let Pt=Qt.get(ut).currentProgram;(Pt===void 0||Pt.isReady())&&$.delete(ut)}),$.size===0){tt(M);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let lt=null;function It(M){lt&&lt(M)}function ie(){Ht.stop()}function J(){Ht.start()}let Ht=new qu;Ht.setAnimationLoop(It),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(M){lt=M,pt.setAnimationLoop(M),M===null?Ht.stop():Ht.start()},pt.addEventListener("sessionstart",ie),pt.addEventListener("sessionend",J),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;k!==null&&k.renderStart(M,U);let nt=pt.enabled===!0&&pt.isPresenting===!0,$=I!==null&&(ot===null||nt)&&I.begin(T,ot);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(U),U=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,U,ot),w=V.get(M,y.length),w.init(U),w.state.textureUnits=te.getTextureUnits(),y.push(w),xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?qt.setFromArrayCamera(U):Kt.setFromProjectionMatrix(xe,jn,U.reversedDepth),me=this.localClippingEnabled,Gt=X.init(this.clippingPlanes,me),A=dt.get(M,h.length),A.init(),h.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let ut=T.xr.getDepthSensingMesh();ut!==null&&ae(ut,U,-1/0,T.sortObjects)}ae(M,U,0,T.sortObjects),A.finish(),k!==null&&k.updateLights(w.state.lightsArray),T.sortObjects===!0&&A.sort(Dt,ke),Ke=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ke&&yt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&X.beginShadows();let tt=w.state.shadowsArray;if(st.render(tt,M,U),Gt===!0&&X.endShadows(),($&&I.hasRenderPass())===!1){let ut=A.opaque,Mt=A.transmissive;if(w.setupLights(),U.isArrayCamera){let Pt=U.cameras;if(Mt.length>0)for(let jt=0,ce=Pt.length;jt<ce;jt++){let zt=Pt[jt];Te(ut,Mt,M,zt)}Ke&&yt.render(M);for(let jt=0,ce=Pt.length;jt<ce;jt++){let zt=Pt[jt];fe(A,M,zt,zt.viewport)}}else Mt.length>0&&Te(ut,Mt,M,U),Ke&&yt.render(M),fe(A,M,U)}ot!==null&&Q===0&&(te.updateMultisampleRenderTarget(ot),te.updateRenderTargetMipmap(ot)),$&&I.end(T),M.isScene===!0&&M.onAfterRender(T,M,U),xt.resetDefaultState(),at=-1,ct=null,y.pop(),y.length>0?(w=y[y.length-1],te.setTextureUnits(w.state.textureUnits),Gt===!0&&X.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,k!==null&&k.renderEnd()};function ae(M,U,nt,$){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)nt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let ut=U.isArrayCamera?qt:Kt;if(!M.frustumCulled||M.intersectsFrustum(ut)){$&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xe);let Mt=_t.update(M),Pt=M.material;Pt.visible&&A.push(M,Mt,Pt,nt,Ae.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let ut=U.isArrayCamera?qt:Kt;if(!M.frustumCulled||M.intersectsFrustum(ut)){let Mt=_t.update(M),Pt=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ae.copy(Mt.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(xe)),Array.isArray(Pt)){let jt=Mt.groups;for(let ce=0,zt=jt.length;ce<zt;ce++){let $t=jt[ce],ye=Pt[$t.materialIndex];ye&&ye.visible&&A.push(M,Mt,ye,nt,Ae.z,$t,U)}}else Pt.visible&&A.push(M,Mt,Pt,nt,Ae.z,null,U)}}}let At=M.children;for(let ut=0,Mt=At.length;ut<Mt;ut++)ae(At[ut],U,nt,$)}function fe(M,U,nt,$){let{opaque:tt,transmissive:At,transparent:ut}=M;w.setupLightsView(nt),Gt===!0&&X.setGlobalState(T.clippingPlanes,nt),$&&bt.viewport(ft.copy($)),tt.length>0&&Se(tt,U,nt),At.length>0&&Se(At,U,nt),ut.length>0&&Se(ut,U,nt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Te(M,U,nt,$){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let $t=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Xn(1,1,{generateMipmaps:!0,type:$t?ci:kn,minFilter:Ms,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let At=w.state.transmissionRenderTarget[$.id],ut=$.viewport||ft;At.setSize(ut.z*T.transmissionResolutionScale,ut.w*T.transmissionResolutionScale);let Mt=T.getRenderTarget(),Pt=T.getActiveCubeFace(),jt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(ht),Rt=T.getClearAlpha(),Rt<1&&T.setClearColor(16777215,.5),T.clear(),Ke&&yt.render(nt);let ce=T.toneMapping;T.toneMapping=bi;let zt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Gt===!0&&X.setGlobalState(T.clippingPlanes,$),Se(M,nt,$),te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ye=0,Be=U.length;ye<Be;ye++){let Re=U[ye],{object:ze,geometry:ln,material:Xt,group:cn}=Re;if(Xt.side===Fn&&ze.layers.test($.layers)){let Oe=Xt.side;Xt.side=bn,Xt.needsUpdate=!0,$e(ze,nt,$,ln,Xt,cn),Xt.side=Oe,Xt.needsUpdate=!0,$t=!0}}$t===!0&&(te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At))}T.setRenderTarget(Mt,Pt,jt),T.setClearColor(ht,Rt),zt!==void 0&&($.viewport=zt),T.toneMapping=ce}function Se(M,U,nt){let $=U.isScene===!0?U.overrideMaterial:null;for(let tt=0,At=M.length;tt<At;tt++){let ut=M[tt],{object:Mt,geometry:Pt,group:jt}=ut,ce=ut.material;ce.allowOverride===!0&&$!==null&&(ce=$),Mt.layers.test(nt.layers)&&$e(Mt,U,nt,Pt,ce,jt)}}function $e(M,U,nt,$,tt,At){k!==null&&tt.isNodeMaterial&&k.setObject(M,tt),M.onBeforeRender(T,U,nt,$,tt,At),M.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),tt.onBeforeRender(T,U,nt,$,M,At),tt.transparent===!0&&tt.side===Fn&&tt.forceSinglePass===!1?(tt.side=bn,tt.needsUpdate=!0,T.renderBufferDirect(nt,U,$,tt,M,At),tt.side=es,tt.needsUpdate=!0,T.renderBufferDirect(nt,U,$,tt,M,At),tt.side=Fn):T.renderBufferDirect(nt,U,$,tt,M,At),M.onAfterRender(T,U,nt,$,tt,At)}function _e(M){let U=0;for(let nt of M)nt.texture!==null&&U++;return U}function yn(M,U,nt){U.isScene!==!0&&(U=nn);let $=Qt.get(M),tt=w.state.lights,At=w.state.shadowsArray,ut=tt.state.version,Mt=N.getParameters(M,tt.state,At,U,nt,w.state.lightProbeGridArray),Pt=N.getProgramCacheKey(Mt),jt=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,$.fog=U.fog;let ce=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=C.get(M.envMap||$.environment,ce),$.envMapRotation=$.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,jt===void 0&&(M.addEventListener("dispose",Z),jt=new Map,$.programs=jt,$.programVariants=new Map);let zt=jt.get(Pt);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===ut)return Ee(M,Mt),zt}else Mt.uniforms=N.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,nt,Mt),M.onBeforeCompile(Mt,T),zt=N.acquireProgram(Mt,Pt),jt.set(Pt,zt),$.uniforms=Mt.uniforms;let $t=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&($t.clippingPlanes=X.uniform),Ee(M,Mt),$.needsLights=ti(M),$.lightsStateVersion=ut,$.needsLights&&($t.ambientLightColor.value=tt.state.ambient,$t.sunLights.value=tt.state.sun,$t.sunLightShadows.value=tt.state.sunShadow,$t.directionalLights.value=tt.state.directional,$t.directionalLightShadows.value=tt.state.directionalShadow,$t.spotLights.value=tt.state.spot,$t.spotLightShadows.value=tt.state.spotShadow,$t.rectAreaLights.value=tt.state.rectArea,$t.ltc_1.value=tt.state.rectAreaLTC1,$t.ltc_2.value=tt.state.rectAreaLTC2,$t.pointLights.value=tt.state.point,$t.pointLightShadows.value=tt.state.pointShadow,$t.hemisphereLights.value=tt.state.hemi,$t.sunShadowMatrix.value=tt.state.sunShadowMatrix,$t.sunShadowCascade.value=tt.state.sunShadowCascade,$t.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,$t.spotLightMatrix.value=tt.state.spotLightMatrix,$t.spotLightMap.value=tt.state.spotLightMap,$t.pointShadowMatrix.value=tt.state.pointShadowMatrix),$.numLightProbeGrids=_e(w.state.lightProbeGridArray),$.currentProgram=zt,$.uniformsList=null,zt}function Zn(M,U,nt,$,tt){let At=Qt.get(M),ut=At.currentProgram.id+","+$+","+tt,Mt=At.programVariants.get(ut);return Mt===void 0?(Mt=yn(M,U,nt),At.programVariants.set(ut,Mt)):(At.currentProgram=Mt,At.uniformsList=null,At.outputColorSpace=$,At.toneMapping=tt),Mt}function sn(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=ir.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ee(M,U){let nt=Qt.get(M);nt.outputColorSpace=U.outputColorSpace,nt.batching=U.batching,nt.batchingColor=U.batchingColor,nt.instancing=U.instancing,nt.instancingColor=U.instancingColor,nt.instancingMorph=U.instancingMorph,nt.skinning=U.skinning,nt.morphTargets=U.morphTargets,nt.morphNormals=U.morphNormals,nt.morphColors=U.morphColors,nt.morphTargetsCount=U.morphTargetsCount,nt.numClippingPlanes=U.numClippingPlanes,nt.numIntersection=U.numClipIntersection,nt.vertexAlphas=U.vertexAlphas,nt.vertexTangents=U.vertexTangents,nt.toneMapping=U.toneMapping}function ve(M,U,nt,$,tt){U.isScene!==!0&&(U=nn),te.resetTextureUnits();let At=U.fog,ut=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?U.environment:null,Mt=ot===null?T.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Le.workingColorSpace,Pt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,jt=C.get($.envMap||ut,Pt),ce=$.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,zt=!!nt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$t=!!nt.morphAttributes.position,ye=!!nt.morphAttributes.normal,Be=!!nt.morphAttributes.color,Re=bi;$.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Re=T.toneMapping);let ze=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ln=ze!==void 0?ze.length:0,Xt=Qt.get($),cn=w.state.lights;if(Gt===!0&&(me===!0||M!==ct)){let B=M===ct&&$.id===at;X.setState($,M,B)}let Oe=!1,Xe=!1;$.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==cn.state.version||tt.isBatchedMesh&&Xt.batching===!1||!tt.isBatchedMesh&&Xt.batching===!0||tt.isBatchedMesh&&Xt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Xt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Xt.instancing===!1||!tt.isInstancedMesh&&Xt.instancing===!0||tt.isSkinnedMesh&&Xt.skinning===!1||!tt.isSkinnedMesh&&Xt.skinning===!0||tt.isInstancedMesh&&Xt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Xt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Xt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Xt.instancingMorph===!1&&tt.morphTexture!==null||Xt.envMap!==jt||$.fog===!0&&Xt.fog!==At||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==X.numPlanes||Xt.numIntersection!==X.numIntersection)||Xt.vertexAlphas!==ce||Xt.vertexTangents!==zt||Xt.morphTargets!==$t||Xt.morphNormals!==ye||Xt.morphColors!==Be||Xt.morphTargetsCount!==ln||Xt.numLightProbeGrids!==_e(w.state.lightProbeGridArray)?Oe=!0:(Xt.outputColorSpace!==Mt||Xt.toneMapping!==Re)&&(Xe=!0):(Oe=!0,Xt.__version=$.version);let Fe=Xt.currentProgram;(Oe===!0||Xe===!0)&&(Fe=Xe===!0?Zn($,U,tt,Mt,Re):yn($,U,tt),k&&$.isNodeMaterial&&k.onUpdateProgram($,Fe,Xt));let Wi=!1,Vn=!1,ei=!1,Pe=Fe.getUniforms(),rn=Xt.uniforms;if(bt.useProgram(Fe.program)&&(Wi=!0,Vn=!0,ei=!0),$.id!==at&&(at=$.id,Vn=!0),Wi||ct!==M){bt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Pe.setValue(O,"projectionMatrix",M.projectionMatrix),Pe.setValue(O,"viewMatrix",M.matrixWorldInverse);let j=Pe.map.cameraPosition;j!==void 0&&j.setValue(O,Ve.setFromMatrixPosition(M.matrixWorld)),we.logarithmicDepthBuffer&&Pe.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pe.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),ct!==M&&(ct=M,Vn=!0,ei=!0)}if(Xt.needsLights&&(cn.state.sunShadowMap.length>0&&Pe.setValue(O,"sunShadowMap",cn.state.sunShadowMap,te),cn.state.directionalShadowMap.length>0&&Pe.setValue(O,"directionalShadowMap",cn.state.directionalShadowMap,te),cn.state.spotShadowMap.length>0&&Pe.setValue(O,"spotShadowMap",cn.state.spotShadowMap,te),cn.state.pointShadowMap.length>0&&Pe.setValue(O,"pointShadowMap",cn.state.pointShadowMap,te)),tt.isSkinnedMesh){Pe.setOptional(O,tt,"bindMatrix"),Pe.setOptional(O,tt,"bindMatrixInverse");let B=tt.skeleton;B&&(B.boneTexture===null&&B.computeBoneTexture(),Pe.setValue(O,"boneTexture",B.boneTexture,te))}tt.isBatchedMesh&&(Pe.setOptional(O,tt,"batchingTexture"),Pe.setValue(O,"batchingTexture",tt._matricesTexture,te),Pe.setOptional(O,tt,"batchingIdTexture"),Pe.setValue(O,"batchingIdTexture",tt._indirectTexture,te),Pe.setOptional(O,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Pe.setValue(O,"batchingColorTexture",tt._colorsTexture,te));let gn=nt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&D.update(tt,nt,Fe),(Vn||Xt.receiveShadow!==tt.receiveShadow)&&(Xt.receiveShadow=tt.receiveShadow,Pe.setValue(O,"receiveShadow",tt.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ix()),Vn){if(Pe.setValue(O,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&Qe(rn,ei),At&&$.fog===!0&&K.refreshFogUniforms(rn,At),K.refreshMaterialUniforms(rn,$,Et,Yt,w.state.transmissionRenderTarget[M.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let B=b,j=0;for(let H of w.state.lightProbeGridArray)H.texture!==null&&(B.textures[j]=H.texture,B.min[j]=H.boundingBox.min,B.max[j]=H.boundingBox.max,B.resolution[j]=H.resolution,B.intensity[j]=H.intensity,j++);for(let H in B)B[H].length=j;rn.probesSH.value=B.textures,rn.probesMin.value=B.min,rn.probesMax.value=B.max,rn.probesResolution.value=B.resolution,rn.probesIntensity.value=B.intensity}ir.upload(O,sn(Xt),rn,te)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ir.upload(O,sn(Xt),rn,te),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pe.setValue(O,"center",tt.center),Pe.setValue(O,"modelViewMatrix",tt.modelViewMatrix),Pe.setValue(O,"normalMatrix",tt.normalMatrix),Pe.setValue(O,"modelMatrix",tt.matrixWorld),$.uniformsGroups!==void 0){let B=$.uniformsGroups;for(let j=0,H=B.length;j<H;j++){let wt=B[j];mt.update(wt,Fe),mt.bind(wt,Fe)}}return Fe}function Qe(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function ti(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(M,U,nt){let $=Qt.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Qt.get(M.texture).__webglTexture=U,Qt.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:nt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let nt=Qt.get(M);nt.__webglFramebuffer=U,nt.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,nt=0){ot=M,P=U,Q=nt;let $=null,tt=!1,At=!1;if(M){let Mt=Qt.get(M);if(Mt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),ft.copy(M.viewport),St.copy(M.scissor),re=M.scissorTest,bt.viewport(ft),bt.scissor(St),bt.setScissorTest(re),at=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(M);else if(Mt.__hasExternalTextures)te.rebindTextures(M,Qt.get(M.texture).__webglTexture,Qt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ce=M.depthTexture;if(Mt.__boundDepthTexture!==ce){if(ce!==null&&Qt.has(ce)&&(M.width!==ce.image.width||M.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(M)}}let Pt=M.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let jt=Qt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(jt[U])?$=jt[U][nt]:$=jt[U],tt=!0):M.samples>0&&te.useMultisampledRTT(M)===!1?$=Qt.get(M).__webglMultisampledFramebuffer:Array.isArray(jt)?$=jt[nt]:$=jt,ft.copy(M.viewport),St.copy(M.scissor),re=M.scissorTest}else ft.copy(Zt).multiplyScalar(Et).round(),St.copy(Bt).multiplyScalar(Et).round(),re=Ue;if(nt!==0&&($=F),bt.bindFramebuffer(O.FRAMEBUFFER,$)&&bt.drawBuffers(M,$),bt.viewport(ft),bt.scissor(St),bt.setScissorTest(re),tt){let Mt=Qt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,nt)}else if(At){let Mt=U;for(let Pt=0;Pt<M.textures.length;Pt++){let jt=Qt.get(M.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,jt.__webglTexture,nt,Mt)}}else if(M!==null&&nt!==0){let Mt=Qt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,nt)}at=-1};function mn(M){let U=Qt.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=we.textureFormatReadable(M.format),U.__typeReadable=we.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,nt,$,tt,At,ut,Mt=0){if(!(M&&M.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ut!==void 0&&(Pt=Pt[ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let jt=bt.getBoundFramebuffer(O.READ_FRAMEBUFFER);bt.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{let ce=M.textures[Mt],zt=ce.format,$t=ce.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let ye=mn(ce);if(ye.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-$&&nt>=0&&nt<=M.height-tt&&O.readPixels(U,nt,$,tt,gt.convert(zt),gt.convert($t),At)}finally{bt.bindFramebuffer(O.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(M,U,nt,$,tt,At,ut,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ut!==void 0&&(Pt=Pt[ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(U>=0&&U<=M.width-$&&nt>=0&&nt<=M.height-tt){let jt=bt.getBoundFramebuffer(O.READ_FRAMEBUFFER);bt.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ce=M.textures[Mt],zt=ce.format,$t=ce.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let ye=mn(ce);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(U,nt,$,tt,gt.convert(zt),gt.convert($t),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(O.READ_FRAMEBUFFER,jt);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await vu(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Be),O.deleteSync(Re),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,nt=0){let $=Math.pow(2,-nt),tt=Math.floor(M.image.width*$),At=Math.floor(M.image.height*$),ut=U!==null?U.x:0,Mt=U!==null?U.y:0;te.setTexture2D(M,0),bt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,ut,Mt,tt,At),bt.unbindTexture()},this.copyTextureToTexture=function(M,U,nt=null,$=null,tt=0,At=0){let ut,Mt,Pt,jt,ce,zt,$t,ye,Be,Re=M.isCompressedTexture?M.mipmaps[At]:M.image;if(nt!==null)ut=nt.max.x-nt.min.x,Mt=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,jt=nt.min.x,ce=nt.min.y,zt=nt.isBox3?nt.min.z:0;else{let Pe=Math.pow(2,-tt);ut=Math.floor(M.width*Pe),Mt=Math.floor(M.height*Pe),M.isDataArrayTexture?Pt=Re.depth:M.isData3DTexture?Pt=Math.floor(Re.depth*Pe):Pt=1,jt=0,ce=0,zt=0}$!==null?($t=$.x,ye=$.y,Be=$.z):($t=0,ye=0,Be=0);let ze=gt.convert(U.format),ln=gt.convert(U.type),Xt;U.isData3DTexture?(te.setTexture3D(U,0),Xt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(te.setTexture2DArray(U,0),Xt=O.TEXTURE_2D_ARRAY):(te.setTexture2D(U,0),Xt=O.TEXTURE_2D),bt.activeTexture(O.TEXTURE0),bt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),bt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),bt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=bt.getParameter(O.UNPACK_ROW_LENGTH),Oe=bt.getParameter(O.UNPACK_IMAGE_HEIGHT),Xe=bt.getParameter(O.UNPACK_SKIP_PIXELS),Fe=bt.getParameter(O.UNPACK_SKIP_ROWS),Wi=bt.getParameter(O.UNPACK_SKIP_IMAGES);bt.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),bt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),bt.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),bt.pixelStorei(O.UNPACK_SKIP_ROWS,ce),bt.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);let Vn=M.isDataArrayTexture||M.isData3DTexture,ei=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Pe=Qt.get(M),rn=Qt.get(U),gn=Qt.get(Pe.__renderTarget),B=Qt.get(rn.__renderTarget);bt.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let j=0;j<Pt;j++)Vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(M).__webglTexture,tt,zt+j),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(U).__webglTexture,At,Be+j)),O.blitFramebuffer(jt,ce,jt+ut,ce+Mt,$t,ye,$t+ut,ye+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);bt.bindFramebuffer(O.READ_FRAMEBUFFER,null),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(tt!==0||M.isRenderTargetTexture||Qt.has(M)){let Pe=Qt.get(M),rn=Qt.get(U);bt.bindFramebuffer(O.READ_FRAMEBUFFER,W),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,it);for(let gn=0;gn<Pt;gn++)Vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.__webglTexture,tt,zt+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pe.__webglTexture,tt),ei?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,At,Be+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,At),tt!==0?O.blitFramebuffer(jt,ce,jt+ut,ce+Mt,$t,ye,$t+ut,ye+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):ei?O.copyTexSubImage3D(Xt,At,$t,ye,Be+gn,jt,ce,ut,Mt):O.copyTexSubImage2D(Xt,At,$t,ye,jt,ce,ut,Mt);bt.bindFramebuffer(O.READ_FRAMEBUFFER,null),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ei?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Xt,At,$t,ye,Be,ut,Mt,Pt,ze,ln,Re.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Xt,At,$t,ye,Be,Re.width,Re.height,Pt,ze,Re.data):O.texSubImage3D(Xt,At,$t,ye,Be,ut,Mt,Pt,ze,ln,Re):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,$t,ye,ut,Mt,ze,ln,Re.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,$t,ye,Re.width,Re.height,ze,Re.data):O.texSubImage2D(O.TEXTURE_2D,At,$t,ye,ut,Mt,ze,ln,Re);bt.pixelStorei(O.UNPACK_ROW_LENGTH,cn),bt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Oe),bt.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),bt.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),bt.pixelStorei(O.UNPACK_SKIP_IMAGES,Wi),At===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Xt),bt.unbindTexture()},this.initRenderTarget=function(M){Qt.get(M).__webglFramebuffer===void 0&&te.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?te.setTextureCube(M,0):M.isData3DTexture?te.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?te.setTexture2DArray(M,0):te.setTexture2D(M,0),bt.unbindTexture()},this.resetState=function(){P=0,Q=0,ot=null,bt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};function ss(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function id(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}var Ft=(i,t,e)=>i<t?t:i>e?e:i,oe=(i,t,e)=>i+(t-i)*e,rs=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function as(i,t){let e=(t-i)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<=-Math.PI&&(e+=2*Math.PI),e}function Xc(i){return String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[.'’-]/g," ").replace(/\b(jr|sr|ii|iii|iv)\b/g,"").replace(/\s+/g," ").trim()}var ee=14.325,ge=7.62,Ne=12.725,$n=3.05,os=13.105,Ts=7.24,Cn=6.71,fl=4.19,ui=2880,Rn=.1,ws=9.8,oa=1e6,la=i=>i<ui?Math.floor(i/720):4+Math.floor((i-ui)/300);function sd(i,t){let e=i==="L"?1:-1;return la(t)>=2?-e:e}var ld=i=>i==="L"?"V":"L",or={L:0,V:5},_n=(i,t,e)=>[i*(Ne-t*Math.cos(e)),t*Math.sin(e)],Ei=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),qc={tres:1.12,salto:.98,flotadora:.85,gancho:.8,bandeja:.5,clavada:.2,libre:.9},rd={tres:.3,salto:.38,flotadora:.4,gancho:.32,bandeja:.62,clavada:.82,libre:.03},ad={bandeja:.8,clavada:.9};function sx(i,t){let e=i.salto||0;if(e<=0)return 0;let n=2*Math.sqrt(2*e/ws),s=(i.tr??i.tc)-n/2+(i.adelanto||0),r=(t-s)/n;return r<=0||r>=1?0:4*e*r*(1-r)}function od(i,t){let e=i.salto||.5,n=2*Math.sqrt(2*e/ws),s=(i.tr??i.tc)-n/2;return rs((t-(s-.15))/(n+.15))}function ca(i,t){let e=0;for(let n of i)t>=n.t0-.5&&t<=n.t1+.5&&(e=Math.max(e,sx(n,t)));return e}function rx(i){let t=i.eq,e=ld(t),n={L:new Set,V:new Set},s=(r,a)=>{a!=null&&a>=0&&n[r].add(a)};for(let r of i.ev)switch(r[0]){case"anota":s(t,r[1]),s(t,r[3]);break;case"falla":s(t,r[1]),s(e,r[3]);break;case"reb_of":s(t,r[1]);break;case"reb_def":s(e,r[1]);break;case"libres":s(t,r[1]),s(e,r[4]);break;case"perdida":s(t,r[1]),s(e,r[2]);break;case"falta":s(e,r[1]);break;default:break}return n}function ax(i,t){let e=i.ev[i.ev.length-1];return e?e[0]==="reb_def"&&e[1]>=0?{lado:t,k:e[1]}:e[0]==="perdida"&&e[2]>=0?{lado:t,k:e[2]}:null:null}var Yc=class{constructor(t,e){this.ps=e,this.js={L:t.jugadores.local,V:t.jugadores.visita};let n=s=>s.map((r,a)=>a).sort((r,a)=>s[a].min-s[r].min).slice(0,5);this.ini={L:n(this.js.L),V:n(this.js.V)},this.q=[]}quinteto(t){for(;this.q.length<=t;)this.siguiente();return this.q[t]}siguiente(){let t=this.q.length,e=this.ps[t],n=t===0||la(e.s)===2&&la(this.ps[t-1].s)!==2,s=this.q[t-1],r=rx(e),a=t>0?ax(this.ps[t-1],e.eq):null,o={};for(let c of["L","V"]){let l=n||!s?this.ini[c].slice():s[c].k.slice(),d=n||!s?[0,0,0,0,0]:s[c].en.map(p=>p+1);for(let p of r[c]){if(l.includes(p))continue;let u=-1,m=1/0;l.forEach((x,v)=>{if(r[c].has(x)||a&&a.lado===c&&a.k===x)return;let g=(this.js[c][x]?.min||0)-.09*d[v];g<m&&(m=g,u=v)}),u>=0&&(l[u]=p,d[u]=0)}o[c]={k:l,en:d}}this.q.push(o)}};function ox(i){let t=[];for(let e of i.ev)switch(e[0]){case"anota":t.push({t:"tiro",s:e[1],pts:e[2],ok:!0,as:e[3]>=0?e[3]:-1,tap:-1});break;case"falla":t.push({t:"tiro",s:e[1],pts:e[2],ok:!1,as:-1,tap:e[3]>=0?e[3]:-1});break;case"reb_of":case"reb_def":case"reb_equipo":{let n=e[0]==="reb_equipo"?{lado:null,k:-1}:{lado:e[0]==="reb_of"?"of":"de",k:e[1]},s=t[t.length-1];s&&s.t==="tiro"&&!s.ok&&!s.reb&&(s.reb=n);break}case"libres":t.push({t:"libres",s:e[1],n:e[2],ok:e[3],f:e[4]>=0?e[4]:-1});break;case"perdida":t.push({t:"perdida",s:e[1],robo:e[2]>=0?e[2]:-1});break;case"falta":t.push({t:"falta",f:e[1]});break;default:break}return t}var dl=class{constructor(t,e,n){this.g=t,this.sim=e,this.ps=e.posesiones||[],this.fichas=n||{L:[],V:[]},this.semilla=id(`${t.evento}|${e.indice}|${e.tipo}`),this.rot=new Yc(t,this.ps),this.js={L:t.jugadores.local,V:t.jugadores.visita},this.cache=new Map,this.finales=[];let s=this.ps.length;this.dur=s?this.fin(s-1):ui}fin(t){return t+1<this.ps.length?this.ps[t+1].s:this.ps[t].s+14.8}indice(t){let e=this.ps;if(!e.length||t<=e[0].s)return 0;let n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].s<=t?n=r:s=r-1}return n}ficha(t,e){let n=(this.fichas[t]||[])[e]||{},s=this.js[t][e]||{};return{alto:n.alto||2,num:n.num??"",corto:s.corto||s.nombre||"",nombre:s.nombre||""}}rol(t,e){let n=this.js[t][e]||{},s=Math.max(n.min||0,1);return{ast:(n.ast||0)/s,reb:(n.reb||0)/s,t3:(n.fg3a||0)/s,blk:(n.blk||0)/s}}posesion(t){if(this.cache.has(t))return this.cache.get(t);let e=0;for(let s=t-1;s>=0;s--)if(this.finales[s]){e=s+1;break}let n=null;for(;e<=t;e++)n=lx(this,e),this.finales[e]=n.fin,this.cache.set(e,n),this.cache.size>40&&this.cache.delete(this.cache.keys().next().value);return n}};function lx(i,t){let e=i.ps,n=e[t],s=n.s,r=i.fin(t),a=Math.max(4,r-s),o=n.eq,c=ld(o),l=sd(o,s),d=t>0?i.finales[t-1]:null,p=la(s),u=t===0||p!==la(e[t-1].s),m=i.rot.quinteto(t),x=t>0?i.rot.quinteto(t-1):null,v=[];for(let E of["L","V"])m[E].k.forEach(L=>v.push({lado:E,k:L,...i.ficha(E,L)}));let g=(E,L)=>{if(L==null||L<0)return-1;let et=m[E].k.indexOf(L);return et<0?-1:or[E]+et},f=[0,1,2,3,4].map(E=>or[o]+E),_=[0,1,2,3,4].map(E=>or[c]+E),R=E=>E>=or[o]&&E<or[o]+5,b=ox(n),A=(i.semilla^Math.imul(t+1,2654435761))>>>0,w=E=>v[E].alto,h=E=>E>=0&&v[E]?v[E].corto:"",y=E=>i.rol(v[E].lado,v[E].k),I=[l*Ne,0],T;if(d&&!u){let E=d.sig;T=E&&E.lado===o?E.tipo:"fuera",(T==="rebote"||T==="robo")&&!R(E.slot)&&(T="fuera")}else T=t===0||p>=4?"salto":"periodo";let z=[];if(x&&!u)for(let E of["L","V"])m[E].k.forEach((L,et)=>{let lt=x[E].k[et];lt!==L&&z.push({lado:E,slot:or[E]+et,entra:i.ficha(E,L).corto,sale:i.ficha(E,lt).corto})});let k=E=>{let L=E.map(J=>({s:J,...y(J)})),et=L.slice().sort((J,Ht)=>Ht.ast-J.ast)[0].s,lt=L.filter(J=>J.s!==et),It=lt.slice().sort((J,Ht)=>Ht.reb-2*Ht.t3-(J.reb-2*J.t3))[0].s,ie=lt.filter(J=>J.s!==It).sort((J,Ht)=>Ht.t3-J.t3).map(J=>J.s);return[et,...ie,It]},F=k(f),W=k(_),it={};W.forEach((E,L)=>{it[E]=F[L]});let P=F[0],Q=F[4],ot=ss(A^2654435769),at=b.map((E,L)=>E.t==="tiro"&&E.pts===2&&E.s>=0&&L>0&&b[L-1].t==="tiro"&&b[L-1].reb&&b[L-1].reb.lado==="of"&&b[L-1].reb.k===E.s),ct=b.map((E,L)=>{if(E.t!=="tiro")return null;if(E.pts===3)return"tres";let et=g(o,E.s),lt=et>=0?w(et):2,It=et>=0?y(et):{reb:.15,t3:.1},ie=It.reb>.24&&It.t3<.08,J=ot(),Ht=E.ok&&ot()<(lt>=2.03?.6:lt>=1.96?.3:.1);return at[L]?Ht?"clavada":"bandeja":E.tap>=0?J<.5?"bandeja":ie?"gancho":"salto":J<(ie?.58:.34)?Ht?"clavada":"bandeja":J<(ie?.84:.6)?ie?"gancho":"flotadora":"salto"}),ft=b.map((E,L)=>{if(E.t!=="tiro")return null;let et=ct[L];if(et==="tres"){if(ot()<.27){let lt=ot()<.5?-1:1;return[l*(Ne-.3-ot()*1.6),lt*(6.95+ot()*.25)]}return _n(l,7.6+ot()*.6,(ot()*2-1)*1)}return et==="bandeja"||et==="clavada"?_n(l,2+ot()*.7,(ot()*2-1)*.9):et==="salto"?_n(l,4.4+ot()*2.2,(ot()*2-1)*1.15):_n(l,1.9+ot()*1.9,(ot()*2-1)*1.1)}),St=ot()<.5?1:-1,re=y(Q).t3>.08,ht=[_n(l,7.75,(ot()-.5)*.4),_n(l,7.45,St*.86),_n(l,7,-St*1.42),_n(l,7,St*1.42),re?_n(l,7.4,-St*.86):_n(l,ot()<.5?1.8:4.3,-St*(ot()<.5?1.05:.45))],Rt=E=>E?E.t==="tiro"?E.as>=0&&g(o,E.as)>=0?g(o,E.as):g(o,E.s):E.t==="libres"||E.t==="perdida"?g(o,E.s):-1:-1,Ct=(E,L)=>{switch(E.t){case"tiro":return(at[L]?.45:E.as>=0?1:1.6)+qc[ct[L]]+(!E.ok&&E.reb?.7:0);case"libres":return 1.5+1.1+1.5+E.n*2.3;case"perdida":return .9;case"falta":return 2.3;default:return .6}},Yt=E=>{let L=ss(A),et=[],lt=[],It=[],ie=[];for(let B=0;B<10;B++)et.push([]),lt.push([]),It.push([]),ie.push([]);let J=[],Ht=[],ae=[{t:0,m:"transicion"}],fe=new Float32Array(20),Te=new Float32Array(20),Se=new Float32Array(10),$e=new Float32Array(10);d&&!u&&(fe.set(d.pos),Te.set(d.vel),Se.set(d.yaw),$e.set(d.fase));let _e=[];for(let B=0;B<10;B++)_e.push([fe[2*B],fe[2*B+1]]);let yn=[];for(let B=0;B<10;B++)yn.push({x:fe[2*B],z:fe[2*B+1],t:0,tx:fe[2*B],tz:fe[2*B+1],v:0,libre:!R(B)});let Zn=(B,j)=>{let H=B.tx-B.x,wt=B.tz-B.z,vt=Math.hypot(H,wt),Nt=Math.min(vt,B.v*.85*Math.max(0,j-B.t));return vt>1e-6?[B.x+H/vt*Nt,B.z+wt/vt*Nt]:[B.x,B.z]},sn=(B,j)=>{let H=yn[B];if(H.libre&&it[B]!==void 0){let wt=Zn(yn[it[B]],j);return[oe(wt[0],l*Ne,.3),wt[1]*.75]}return Zn(H,j)},Ee={};F.forEach((B,j)=>{Ee[B]=ht[j].slice()});let ve=(B,j,H,wt,vt=5.5,Nt=1/0)=>{if(B<0)return;let Lt={t:Math.max(0,j),x:Ft(H,-ee-1.3,ee+1.3),z:Ft(wt,-ge-1.1,ge+1.1),v:vt,hasta:Nt};et[B].push(Lt),_e[B]=[Lt.x,Lt.z];let Wt=yn[B],Vt=Wt.libre?sn(B,Lt.t):Lt.t>=Wt.t?Zn(Wt,Lt.t):[Wt.x,Wt.z];yn[B]={x:Vt[0],z:Vt[1],t:Math.max(Lt.t,Wt.t),tx:Lt.x,tz:Lt.z,v:vt,libre:!1}},Qe=(B,j,H)=>{B>=0&&H>j&&lt[B].push([Math.max(0,j),H])},ti=(B,j)=>{for(let H=0;H<10;H++)Qe(H,B,j)},mn=(B,j,H,wt)=>{B>=0&&H>j&&It[B].push({a:j,b:H,obj:wt})},M=(B,j)=>{B>=0&&ie[B].push(j)},U=(B,j,H,wt,vt)=>{B>=0&&H>j+.001&&J.push({k:"mano",t0:Math.max(0,j),t1:H,s:B,modo:wt,...vt})},nt=B=>Ht.push(B),$=(B,j,H=ut)=>B.slice().sort((wt,vt)=>Ei(sn(wt,H),j)-Ei(sn(vt,H),j))[0],tt=(B,j,H,wt)=>j+Ei(sn(B,j),H)/(wt*.8)+.15,At=(B,j,H,wt="pecho")=>{let vt=Ft(Ei(sn(B,H),sn(j,H+.45))/13,.3,1.25);return U(B,H-.2,H,"sostiene"),Qe(B,H-.2,H+.12),mn(B,H-.55,H+.15,{s:j}),mn(j,H-.4,H+vt+.15,{s:B}),M(B,{tipo:"pase",t0:H-.22,t1:H+.2,tr:H}),M(j,{tipo:"recibe",t0:H+vt-.25,t1:H+vt+.2,tc:H+vt}),J.push({k:"pase",t0:H,t1:H+vt,de:B,para:j,estilo:wt}),H+vt},ut=0,Mt=P,Pt=d&&!u?d.balon:{x:0,y:1.2,z:0};if(T==="salto"||T==="periodo"){Te.fill(0);let B=T==="salto"?null:[[-l*2.8,ge-2.6],[-l*1,ge+.45],[l*2.5,3.4],[l*3.6,-3.4],[l*1.2,-1.2]];for(let j of["L","V"]){let H=sd(j,s),wt=j==="L"?1:-1;(j===o?F:W).forEach((Nt,Lt)=>{let Wt,Vt;if(T==="salto")[Wt,Vt]=[[-H*2.2,2.5*wt],[-H*2.2,-2.5*wt],[-H*5,.6*wt],[H*2.4,3.6*wt],[-H*.42,0]][Lt];else if(j===o)[Wt,Vt]=B[Lt];else{let Jt=B[F.indexOf(it[Nt])];Wt=Jt[0]+l*1.4,Vt=Ft(Jt[1],-ge+.4,ge-1.2)*.85}fe[2*Nt]=Wt,fe[2*Nt+1]=Vt,_e[Nt]=[Wt,Vt],Se[Nt]=Math.atan2(-Wt,-Vt||.01)})}}if(T==="salto"){let B=Q,j=W[4];Qe(B,0,1),Qe(j,0,1),mn(B,0,1,{x:0,z:0}),mn(j,0,1,{x:0,z:0}),M(B,{tipo:"rebote",t0:.3,t1:1,tc:.62,salto:.6}),M(j,{tipo:"rebote",t0:.3,t1:1,tc:.64,salto:.55}),J.push({k:"punto",t0:0,t1:.62,a:[0,1.7,0],b:[0,3.55,0],arco:.25}),ve(P,.15,-l*1.6,2.4*St,4.5),J.push({k:"a_jugador",t0:.62,t1:1.25,para:P,arco:.6}),M(P,{tipo:"recibe",t0:1,t1:1.45,tc:1.25}),mn(P,.2,1.3,{x:0,z:0}),nt({t:.62,tipo:"salto",lado:o,slot:B,texto:"Salto inicial"}),ut=1.25}else if(T==="periodo"){let B=F[1];Qe(B,0,1.1),U(B,0,.95,"sostiene"),mn(B,0,1.1,{s:P}),mn(P,0,1,{s:B}),ut=At(B,P,.95),ve(B,1.1,Ee[B][0],Ee[B][1],5.5)}else if(T==="canasta"){let B=$([Q,F[3],F[2]],[Pt.x,Pt.z],0),j=Ft(Pt.x,-ee-.8,ee+.8),H=Ft(Pt.z,-3,3);ve(B,0,j,H,5);let wt=Math.max(.4,tt(B,0,[j,H],5));J.push({k:"suelo",t0:0,t1:wt,b:[j+l*.15,H]});let vt=-l*(ee+.5),Nt=Ft(H,-2,2)||St;ve(B,wt,vt,Nt,3.2);let Lt=[-l*(ee-4.2),Nt>0?-2.8:2.8];ve(P,0,Lt[0],Lt[1],5.5);let Wt=Math.max(wt+.8*Math.max(E,.75),tt(P,0,Lt,5.5)-.5);U(B,wt,Wt,"sostiene"),Qe(B,Wt-.25,Wt+.15),ut=At(B,P,Wt),ve(B,Wt+.25,Ee[B][0],Ee[B][1],6.2)}else if(T==="rebote"){let B=d.sig.slot,j=[-l*(Ne-6),(Math.sign(_e[B][1])||St)*5],H=tt(P,0,j,6.5);if(B===P||y(B).ast>.12||H>2.6||E<.9)U(B,0,.3,"sostiene"),ut=.3,Mt=B;else{ve(P,0,j[0],j[1],6.5);let wt=Math.max(.55,H-.9);U(B,0,wt,"sostiene"),Qe(B,0,wt+.2),ut=At(B,P,wt,"globo"),ve(B,wt+.25,Ee[B][0],Ee[B][1],6.2)}}else if(T==="robo")Mt=d.sig.slot;else{let B=Math.abs(Pt.x)>ee-.4?[Math.sign(Pt.x)*(ee+.45),Ft(Pt.z,-5.5,5.5)]:[Ft(Pt.x,-ee+1.2,ee-1.2),(Math.sign(Pt.z)||1)*(ge+.45)],j=$(f.filter(Wt=>Wt!==P),B,0);ve(j,0,B[0],B[1],5.5);let H=Math.max(.6,tt(j,0,B,5.5));E<.9&&(Mt=$(f.filter(Wt=>Wt!==j),B,H)),J.push({k:"suelo",t0:0,t1:H*.85,b:[B[0]*.985,B[1]*.985]});let wt=Math.abs(B[0])>ee,vt=wt?B[0]-Math.sign(B[0])*3.5:B[0]+l*1.6,Nt=wt?Ft(B[1]*.4+2*St,-5,5):B[1]-Math.sign(B[1])*2.8;ve(Mt,0,vt,Nt,5.5);let Lt=Math.max(H+.45,tt(Mt,0,[vt,Nt],5.5)-.5);U(j,H,Lt,"sostiene"),Qe(j,H,Lt+.15),ut=At(j,Mt,Lt),ve(j,Lt+.15,Ee[j][0],Ee[j][1],6)}if(Mt!==P&&R(Mt)){let B=Ee[Mt];Ee[Mt]=Ee[P],Ee[P]=B}let jt=Ee[Mt],ce=Ft(Ei(sn(Mt,ut),jt)/6.4,.6,4.4)*Math.max(E,.6);ve(Mt,ut,jt[0],jt[1],T==="robo"?7.6:6.8);for(let B of f)B!==Mt&&ve(B,ut+.05,Ee[B][0],Ee[B][1],6.6);U(Mt,ut,ut+ce,"dribla"),ut+=ce,ae.push({t:Math.max(0,ut-.6),m:"marcar"});let zt=Mt,$t=b.reduce((B,j,H)=>B+Ct(j,H),0)*E,ye=Math.max(0,.86*a-ut-$t),Be=Rt(b[0]),Re=Math.min(5,Math.floor(ye/1.9));Be>=0&&Be!==zt&&Re===0&&(Re=1),Be>=0&&Be===zt&&Re===1&&(Re=ye>2.8?2:0);let ze=ut,ln=ut+Math.max(ye,Re*.95),Xt=Re>0?(ln-ze)/Re:0;if(ye>2.8&&L()<.5&&zt!==Q){let B=ze+.15,j=Ee[zt],H=j[0]+l*.9,wt=j[1]+(j[1]>0?-.8:.8);ve(Q,B,H,wt,5.8),Qe(Q,B+1,B+1.7),ve(Q,B+1.7,l*(Ne-2.3),(L()-.5)*2.6,6.2),ve(zt,B+1,j[0]+l*1.9,wt+(j[1]>0?-1.8:1.8),5.2)}let cn=ze;for(let B=0;B<Re;B++){let j=ze+Xt*(B+.62),H;if(B===Re-1&&Be>=0)H=Be;else{let vt=B===Re-2&&Be>=0?Be:-9,Nt=f.filter(Lt=>Lt!==zt&&Lt!==vt);H=Nt[Math.floor(L()*Nt.length)]}if(H===void 0||H===zt)continue;U(zt,cn,j,B%2?"sostiene":"dribla");let wt=At(zt,H,j,L()<.18?"pique":"pecho");if(L()<.45){let vt=f.filter(Nt=>Nt!==zt&&Nt!==H&&Nt!==Be);if(vt.length>=2){let Nt=vt[Math.floor(L()*vt.length)],Lt=vt[Math.floor(L()*vt.length)];if(Nt!==Lt){let Wt=Ee[Nt];Ee[Nt]=Ee[Lt],Ee[Lt]=Wt,ve(Nt,j,Ee[Nt][0],Ee[Nt][1],5.6),ve(Lt,j+.15,Ee[Lt][0],Ee[Lt][1],5.6)}}}zt=H,cn=wt}U(zt,cn,ln,"dribla"),ut=Math.max(cn,ln);let Oe=ut,Xe={tipo:"fuera",lado:c,slot:-1},Fe=ut,Wi=B=>{let j=g(o,B);return j>=0?j:zt>=0?zt:P},Vn=B=>{if(zt!==B){if(zt>=0){let j=ut+.3*E;U(zt,ut,j,"dribla"),ut=At(zt,B,j)}zt=B}},ei=(B,j,H,wt,vt)=>{let Nt=B.lado==="of"?o:B.lado==="de"?c:null;if(!Nt){let Jt=[l*(ee+1),Ft((L()-.5)*7,-ge,ge)];return J.push({k:"punto",t0:j,t1:j+.7,a:H?[l*(Ne-.1),$n+.12,0]:null,b:[Jt[0],.9,Jt[1]],arco:.9}),J.push({k:"suelo",t0:j+.7,t1:j+2.4,b:[Jt[0]+l*1.4,Jt[1]*1.1]}),nt({t:j+.45,tipo:"reb_equipo",lado:o,slot:-1,texto:"El bal\xF3n sale"}),{k:-1,tC:j+.7,fuera:Jt}}let Lt=wt||_n(l,1.6+L()*2.2,(L()-.5)*2.4),Wt=g(Nt,B.k);Wt<0&&(Wt=$(Nt===o?f:_,Lt,j));let Vt=j+.6*Math.max(E,.8);ve(Wt,Math.max(0,j-1),Lt[0],Lt[1],6.8,Nt===o?Vt+.3:1/0),M(Wt,{tipo:"rebote",t0:Vt-.45,t1:Vt+.35,tc:Vt,salto:.45}),mn(Wt,Math.max(0,j-.9),Vt+.2,{x:I[0],z:0}),J.push({k:"a_jugador",t0:j,t1:Vt,a:H?[l*(Ne-.12),$n+.15,(L()-.5)*.3]:null,para:Wt,arco:.8,alto:!0});for(let Jt of[...f,..._])Jt!==Wt&&Ei(_e[Jt],I)<5.5&&ve(Jt,Math.max(0,j-.6),oe(_e[Jt][0],I[0],.25),_e[Jt][1]*.85,4.5,Vt+.5);return vt||nt({t:Vt,tipo:B.lado==="of"?"reb_of":"reb_def",lado:Nt,slot:Wt,texto:B.lado==="of"?`Rebote ofensivo de ${h(Wt)}`:`Rebote de ${h(Wt)}`}),{k:Wt,tC:Vt}},Pe=B=>{let j=(B[0]-I[0])*-l,H=B[1],wt=Math.atan2(H,j);return Math.abs(wt)>1.2||j<1.2?[l*(Ne-Ft(j,.3,1.9)),(Math.sign(H)||1)*6.98]:_n(l,Ft(Math.hypot(j,H),7.6,8.6),wt)},rn=(B,j,H,wt={})=>{let vt={tipo:H==="clavada"?"clavada":H==="bandeja"?"bandeja":H==="libre"?"libre":"tiro",t0:j-.45,t1:j+.6,tr:j,salto:rd[H],estilo:H,adelanto:H==="tres"||H==="salto"?.05:0,...wt};ad[H]&&vt.avance==null&&(vt.avance=ad[H]),vt.avance&&(vt.hacia=I.slice()),M(B,vt),U(B,j-.25,j,"tiro",{tr:j,estilo:H}),mn(B,j-.8,j+.4,{x:I[0],z:0})};for(let B=0;B<b.length;B++){let j=b[B];if(j.t==="tiro"){let H=Wi(j.s),wt=ct[B],vt=j.as>=0?g(o,j.as):-1,Nt=ft[B],Lt;if(at[B]&&zt===H)Nt=_e[H].slice(),Lt=ut+.42*Math.max(E,.8),Qe(H,ut,Lt+.2),U(H,ut,Lt-.25,"sostiene");else if(vt>=0&&vt!==H){Vn(vt),wt==="tres"&&(Nt=Pe(sn(H,ut))),ve(H,ut,Nt[0],Nt[1],6.6);let Jt=Ft(Ei(sn(vt,ut),Nt)/13,.3,1.25),un=Math.max(ut+.35*E,tt(H,ut,Nt,6.6)-Jt);U(vt,ut,un,"dribla");let qe=At(vt,H,un);Lt=qe+(wt==="bandeja"||wt==="clavada"?.3:.42)*Math.max(E,.85),Qe(H,qe,Lt+.2),U(H,qe,Lt-.25,"sostiene")}else{Vn(H),wt==="tres"&&(Nt=Pe(sn(H,ut))),ve(H,ut,Nt[0],Nt[1],6.6);let Jt=Math.max(.5,(tt(H,ut,Nt,6.6)-ut)*(wt==="tres"?1:Math.max(E,.75)));U(H,ut,ut+Jt,"dribla"),Lt=ut+Jt+.42*Math.max(E,.85),Qe(H,ut+Jt,Lt+.2),U(H,ut+Jt,Lt-.25,"sostiene")}rn(H,Lt,wt),Qe(H,Lt-.25,Lt+.6);let Wt=qc[wt]*(wt==="tres"||wt==="salto"?Math.max(E,.85):1),Vt=Lt+Wt;if(zt=-1,j.ok){J.push({k:"tiro",t0:Lt,t1:Vt,de:H,estilo:wt,ok:!0}),J.push({k:"red",t0:Vt,t1:Vt+.28}),J.push({k:"suelo",t0:Vt+.28,t1:Vt+2.6,b:[l*(Ne+.5+L()*.6),(L()-.5)*1.8]});let Jt=vt>=0&&vt!==H?` (asistencia de ${h(vt)})`:"";nt({t:Vt,tipo:"canasta",lado:o,slot:H,pts:j.pts,estilo:wt,asist:vt,texto:`${h(H)} anota de ${j.pts===3?"tres":"dos"}${Jt}`}),(j.pts===3||wt==="clavada")&&M(H,{tipo:"festeja",t0:Vt+.25,t1:Vt+1.9}),Xe={tipo:"canasta",lado:c,slot:-1},ut=Vt,Fe=Vt}else if(j.tap>=0){let Jt=g(c,j.tap)>=0?g(c,j.tap):$(_,Nt),un=[oe(Nt[0],I[0],.22),Nt[1]*.85];ve(Jt,Math.max(0,Lt-1),un[0],un[1],7,Lt+.5),M(Jt,{tipo:"tapon",t0:Lt-.35,t1:Lt+.5,tc:Lt+.1,salto:.6}),mn(Jt,Lt-.9,Lt+.4,{s:H});let qe=Lt+.12;J.push({k:"tiro_corto",t0:Lt,t1:qe,de:H,hacia:Jt});let Jn=[Ft(Nt[0]-l*(1+L()*2.5),-ee+.5,ee-.5),Ft(Nt[1]+(L()-.5)*5,-ge+.6,ge-.6)];if(nt({t:qe,tipo:"tapon",lado:c,slot:Jt,texto:`Tap\xF3n de ${h(Jt)} a ${h(H)}`}),j.reb&&j.reb.lado){let xn=ei(j.reb,qe+.15,!1,Jn);zt=xn.k,ut=xn.tC,Fe=xn.tC,Xe={tipo:"rebote",lado:j.reb.lado==="de"?c:o,slot:xn.k}}else{let xn=[Jn[0],(Math.sign(Jn[1])||1)*(ge+1)];J.push({k:"punto",t0:qe,t1:qe+.8,b:[xn[0],.5,xn[1]],arco:1}),J.push({k:"suelo",t0:qe+.8,t1:qe+2.2,b:[xn[0],xn[1]*1.15]}),j.reb&&nt({t:qe+.6,tipo:"reb_equipo",lado:o,slot:-1,texto:"El bal\xF3n sale"}),Xe={tipo:"fuera",lado:c,slot:-1,x:xn[0],z:xn[1]},ut=qe+.8,Fe=qe+.6}}else if(J.push({k:"tiro",t0:Lt,t1:Vt,de:H,estilo:wt,ok:!1}),nt({t:Vt,tipo:"falla",lado:o,slot:H,pts:0,texto:`${h(H)} falla de ${j.pts===3?"tres":"dos"}`}),j.reb){let Jt=ei(j.reb,Vt,!0,null);Jt.k>=0?(zt=Jt.k,ut=Jt.tC,Fe=Jt.tC,Xe={tipo:"rebote",lado:j.reb.lado==="de"?c:o,slot:Jt.k}):(Xe={tipo:"fuera",lado:c,slot:-1,x:Jt.fuera[0],z:Jt.fuera[1]},ut=Jt.tC,Fe=Vt+.45)}else{let Jt=_n(l,2.4,(L()-.5)*2);J.push({k:"punto",t0:Vt,t1:Vt+.65,a:[l*(Ne-.15),$n+.1,0],b:[Jt[0],.2,Jt[1]],arco:.9}),J.push({k:"suelo",t0:Vt+.65,t1:Vt+2.2,b:[Jt[0]-l*1.5,Jt[1]*1.3]}),Xe={tipo:"fuera",lado:c,slot:-1},ut=Vt+.65,Fe=Vt}}else if(j.t==="libres"){let H=Wi(j.s),wt=j.f>=0?g(c,j.f):-1;Vn(H);let vt=j.n===3,Nt=vt?_n(l,7.7,(L()*2-1)*.9):_n(l,1.9+L()*.6,(L()*2-1)*.9);ve(H,ut,Nt[0],Nt[1],6.6);let Lt=Math.max(.45,(tt(H,ut,Nt,6.6)-ut)*Math.max(E,.75));U(H,ut,ut+Lt,"dribla");let Wt=ut+Lt+.4*Math.max(E,.85);Qe(H,ut+Lt,Wt+.6),U(H,ut+Lt,Wt-.25,"sostiene");let Vt=vt?"tres":"bandeja";rn(H,Wt,Vt,{salto:rd[Vt]*.85,avance:vt?0:.5});let Jt=wt>=0?wt:$(_,Nt);ve(Jt,Math.max(0,Wt-1.1),oe(Nt[0],I[0],.15),Nt[1]*.9,7,Wt+.6),M(Jt,{tipo:"tapon",t0:Wt-.3,t1:Wt+.45,tc:Wt+.05,salto:vt?.35:.5}),J.push({k:"tiro",t0:Wt,t1:Wt+.75,de:H,estilo:Vt,ok:!1,corto:!0}),J.push({k:"suelo",t0:Wt+.75,t1:Wt+1.6,b:[l*(Ne-1.8),(L()-.5)*2]});let un=Wt+.06;nt({t:un,tipo:"falta",lado:c,slot:wt,silbato:!0,texto:`Falta${wt>=0?` de ${h(wt)}`:""} sobre ${h(H)}${vt?" al tirar de tres":""}`});let qe=Math.max(E,.45);ti(un+.5*qe,un+1.1*qe),zt=-1;let Jn=un+1.1*qe,xn=[["de",1.25,2.75],["de",1.25,-2.75],["of",2.2,2.75],["of",2.2,-2.75],["de",3.15,2.75],["de",7.9,.4],["of",8.4,4.6],["of",8.4,-4.6],["de",7.7,-2.6]],_l=f.filter(On=>On!==H).sort((On,Xi)=>y(Xi).reb-y(On).reb),pr=_.slice().sort((On,Xi)=>y(Xi).reb-y(On).reb),ha=0,ua=0;for(let[On,Xi,Is]of xn){let Ii=On==="of"?_l[ha++]:pr[ua++];Ii!==void 0&&ve(Ii,Jn,_n(l,Xi,0)[0],Is,3.2)}ve(H,Jn,_n(l,fl+.3,0)[0],0,3);let mr=Jn+1.5*qe;J.push({k:"punto",t0:Math.min(Wt+1.6,mr-.8),t1:mr-.5,b:[l*(ee+.3),1,-1.4],arco:.6}),J.push({k:"a_jugador",t0:mr-.5,t1:mr,para:H,pique:!0});let ni=mr;for(let On=0;On<j.n;On++){let Xi=On===j.n-1,Is=On<j.ok,Ii=.55*Math.max(E,.6);Qe(H,ni,ni+Ii+.95),mn(H,ni-.2,ni+Ii+.95,{x:I[0],z:0}),U(H,ni,ni+Ii*.65,"dribla"),U(H,ni+Ii*.65,ni+Ii-.2,"sostiene");let vl=ni+Ii;rn(H,vl,"libre");let dn=vl+qc.libre;if(J.push({k:"tiro",t0:vl,t1:dn,de:H,estilo:"libre",ok:Is}),nt({t:dn,tipo:"libre",lado:o,slot:H,pts:Is?1:0,n:On+1,de:j.n,texto:`${h(H)} ${Is?"mete":"falla"} el libre ${On+1} de ${j.n}`}),Is)J.push({k:"red",t0:dn,t1:dn+.26}),Xi?(J.push({k:"suelo",t0:dn+.26,t1:dn+2.4,b:[l*(Ne+.7),(L()-.5)*1.4]}),Xe={tipo:"canasta",lado:c,slot:-1},ut=dn,Fe=dn):(J.push({k:"suelo",t0:dn+.26,t1:dn+.62,b:[l*(Ne+.5),.4]}),J.push({k:"a_jugador",t0:dn+.45+.15*qe,t1:dn+.75+.2*qe,para:H,arco:.9}),ni=dn+.75+.2*qe);else if(!Xi)J.push({k:"punto",t0:dn,t1:dn+.55,a:[l*(Ne-.12),$n+.12,0],b:[l*(Ne+.4),.4,.6],arco:.5}),J.push({k:"a_jugador",t0:dn+.55,t1:dn+.75+.2*qe,para:H,pique:!0}),ni=dn+.75+.2*qe;else{let Md=pr[0],da=ei({lado:"de",k:v[Md].k},dn,!0,_n(l,1.6+L(),(L()-.5)*1.6),!0);zt=da.k,ut=da.tC,Fe=da.tC,Xe={tipo:"rebote",lado:c,slot:da.k}}}}else if(j.t==="perdida"){let H=Wi(j.s);Vn(H);let wt=j.robo>=0?g(c,j.robo):-1,vt=ut+.4*E;if(U(H,ut,vt-.2,"dribla"),wt>=0){let Nt=sn(H,vt),Lt=sn(wt,vt),Wt,Vt;if(Ei(Nt,Lt)<3.5)Wt=[Nt[0]+l*.45,Nt[1]],Vt=vt+.3,ve(wt,Math.max(0,vt-.6),Wt[0],Wt[1],6,Vt+.3),U(H,vt-.2,vt,"dribla"),J.push({k:"a_jugador",t0:vt,t1:Vt,para:wt,arco:.1,pique:!0});else{let Jt=null;for(let un of f){if(un===H)continue;let qe=sn(un,vt),Jn=qe[0]-Nt[0],xn=qe[1]-Nt[1],_l=Jn*Jn+xn*xn||1,pr=Ft(((Lt[0]-Nt[0])*Jn+(Lt[1]-Nt[1])*xn)/_l,.25,.8),ha=[Nt[0]+Jn*pr,Nt[1]+xn*pr],ua=Ei(ha,Lt);(!Jt||ua<Jt.dd)&&(Jt={rec:un,pp:ha,dd:ua})}Wt=Jt.pp,Vt=vt+Ft(Ei(Nt,Wt)/13,.25,1),ve(wt,Math.max(0,Vt-Jt.dd/6-.3),Wt[0],Wt[1],7.5),U(H,vt-.2,vt,"sostiene"),Qe(H,vt-.2,vt+.15),M(H,{tipo:"pase",t0:vt-.22,t1:vt+.18,tr:vt}),mn(H,vt-.5,vt+.1,{s:Jt.rec}),J.push({k:"a_jugador",t0:vt,t1:Vt,para:wt,arco:.12})}M(wt,{tipo:"recibe",t0:Vt-.2,t1:Vt+.25,tc:Vt}),nt({t:Vt,tipo:"robo",lado:c,slot:wt,texto:`P\xE9rdida de ${h(H)}; robo de ${h(wt)}`}),ve(wt,Vt+.25,-l*4,Ft(Wt[1]*.6,-5,5),7.2),U(wt,Vt,oa,"dribla"),Xe={tipo:"robo",lado:c,slot:wt},zt=-1,ut=Vt,Fe=Vt}else if(L()<.6){let Nt=Math.sign(_e[H][1])||1,Lt=[Ft(_e[H][0]-l*(1+L()*3),-ee+.5,ee-.5),Nt*(ge+1.3)];U(H,vt-.2,vt,"sostiene"),M(H,{tipo:"pase",t0:vt-.22,t1:vt+.18,tr:vt}),J.push({k:"punto",t0:vt,t1:vt+.6,b:[Lt[0],.8,Lt[1]],arco:.4}),J.push({k:"suelo",t0:vt+.6,t1:vt+2.2,b:[Lt[0]-l*1.5,Nt*(ge+2.4)]}),nt({t:vt+.45,tipo:"perdida",lado:o,slot:H,texto:`P\xE9rdida de ${h(H)}: el pase se va afuera`}),Xe={tipo:"fuera",lado:c,slot:-1,x:Lt[0],z:Lt[1]},zt=-1,ut=vt+.6,Fe=vt+.45}else U(H,vt-.2,oa,"sostiene"),nt({t:vt,tipo:"perdida",lado:o,slot:H,silbato:!0,texto:`P\xE9rdida de ${h(H)}`}),ti(vt+.15,vt+.9),Xe={tipo:"fuera",lado:c,slot:-1,x:_e[H][0],z:_e[H][1]},zt=-1,ut=vt+.2,Fe=vt}else if(j.t==="falta"){let H=g(c,j.f)>=0?g(c,j.f):-1,wt=zt>=0?zt:P,vt=ut+.45*E;H>=0&&(ve(H,ut,_e[wt][0]+l*.7,_e[wt][1],6.5,vt+.4),M(H,{tipo:"tapon",t0:vt-.2,t1:vt+.3,tc:vt,bajo:!0})),U(wt,ut,vt+.2,"dribla"),nt({t:vt,tipo:"falta",lado:c,slot:H,silbato:!0,texto:`Falta${H>=0?` de ${h(H)}`:""}`}),ti(vt+.1,vt+.65);let Nt=Math.sign(_e[wt][1])||1,Lt=Ft(_e[wt][0],-ee+1.5,ee-1.5),Wt=Nt*(ge+.5),Vt=$(f.filter(qe=>qe!==wt),[Lt,Wt]),Jt=vt+.7*Math.max(E,.5);ve(Vt,Jt,Lt,Wt,4.5),J.push({k:"a_jugador",t0:vt+.25,t1:Jt+.5,para:Vt,arco:.3,pique:!0});let un=Jt+.5+.35*Math.max(E,.5);U(Vt,Jt+.5,un,"sostiene"),Qe(Vt,Jt+.5,un+.1),zt=Vt,ut=At(Vt,wt,un),ve(Vt,un+.2,Ee[Vt][0],Ee[Vt][1],5.5),zt=wt,Fe=vt}}let gn=Math.min(a-.2,Math.max(Fe+.5,ut+.1));if(ae.push({t:gn,m:"fin"}),Xe.tipo==="canasta"){for(let j of f)ve(j,gn+L()*.4,-l*(3+L()*6),(L()-.5)*9,4.2);let B=$(_,I);for(let j of _)j!==B&&ve(j,gn+.3+L()*.4,l*(Ne-6-L()*6),(L()-.5)*10,3.8);ve(B,gn,l*(Ne+.4),(L()-.5)*1.2,4)}else if(Xe.tipo==="rebote"&&Xe.lado===c||Xe.tipo==="robo"){for(let B of[...f,..._])B!==Xe.slot&&ve(B,gn+L()*.3,-l*(2+L()*7),(L()-.5)*10,f.includes(B)?6.2:5.6);Xe.tipo==="rebote"&&Xe.slot>=0&&(Qe(Xe.slot,Fe,Math.min(a,Fe+.45)),U(Xe.slot,Fe,oa,"sostiene"))}else{for(let B of[...f,..._])ve(B,gn+L()*.5,_e[B][0]*.7,_e[B][1]*.8,2.2);zt>=0&&U(zt,ut,oa,"sostiene")}return{wp:et,fijo:lt,mira:It,acc:ie,bal:J,hud:Ht,modo:ae,pos0:fe,vel0:Te,yaw0:Se,fase0:$e,fin:Xe,tKey:Fe,tActos0:Oe}},Et=1,Dt=Yt(1);for(let E=0;E<3&&Dt.tKey>.92*a&&Et>.36;E++)Et=Math.max(.35,Et*Ft((.9*a-Dt.tActos0)/Math.max(.3,Dt.tKey-Dt.tActos0),.3,.97)),Dt=Yt(Et);let ke=Math.max(Dt.tKey,...Dt.hud.map(E=>E.t));if(ke>.95*a){let E=.93*a/ke,L=et=>et>=oa?et:et*E;for(let et=0;et<10;et++){for(let lt of Dt.wp[et])lt.t=L(lt.t),lt.hasta=L(lt.hasta);for(let lt of Dt.fijo[et])lt[0]=L(lt[0]),lt[1]=L(lt[1]);for(let lt of Dt.mira[et])lt.a=L(lt.a),lt.b=L(lt.b);for(let lt of Dt.acc[et])lt.t0=L(lt.t0),lt.t1=L(lt.t1),lt.tr!=null&&(lt.tr=L(lt.tr)),lt.tc!=null&&(lt.tc=L(lt.tc))}for(let et of Dt.bal)et.t0=L(et.t0),et.t1=L(et.t1),et.tr!=null&&(et.tr=L(et.tr));for(let et of Dt.hud)et.t=L(et.t);for(let et of Dt.modo)et.t=L(et.t);Dt.tKey=L(Dt.tKey),Et=-E}let{wp:Zt,fijo:Bt,mira:Ue,acc:Kt,bal:qt,hud:Gt,modo:me,pos0:xe,vel0:Ve,yaw0:Ae,fase0:nn,fin:Ke}=Dt,je=Math.ceil(a/Rn)+1,O=new Float32Array(je*10*4),Ie=new Float32Array(10),le=new Float32Array(10),we=new Float32Array(10),bt=new Float32Array(10),Ge=new Float32Array(10),Qt=new Float32Array(10);for(let E=0;E<10;E++)Ie[E]=xe[2*E],le[E]=xe[2*E+1],we[E]=Ve[2*E],bt[E]=Ve[2*E+1],Ge[E]=Ae[E],Qt[E]=nn[E];for(let E=0;E<10;E++)Zt[E].sort((L,et)=>L.t-et.t),Kt[E].sort((L,et)=>L.t0-et.t0);me.sort((E,L)=>E.t-L.t);let te=qt.map((E,L)=>({...E,idx:L})).sort((E,L)=>E.t0-L.t0||E.idx-L.idx),C=E=>{let L=null;for(let et of te){if(et.t0>E)break;et.k==="mano"?L={s:et.s}:et.k==="pase"||et.k==="a_jugador"?L={s:et.para}:L={x:l*(Ne-1.5),z:0}}return L||{x:l*(Ne-3),z:0}},S=(E,L)=>{let et=null;for(let lt of Zt[E]){if(lt.t>L)break;et=lt}return et&&L<et.hasta?et:null},Y=(E,L)=>Bt[E].some(([et,lt])=>L>=et&&L<lt),_t=E=>{let L="transicion";for(let et of me)et.t<=E&&(L=et.m);return L},N=[];for(let E=0;E<10;E++)for(let L of Kt[E])L.avance&&N.push({s:E,a:L,ux:0,uz:0,ini:!1});let K=[l*Ne,0];for(let E=0;E<je;E++){let L=E*Rn,et=C(L),lt=et.s!==void 0?Ie[et.s]:et.x,It=et.s!==void 0?le[et.s]:et.z,ie=_t(L);if(E>0){for(let J=0;J<10;J++){if(Y(J,L)){we[J]=0,bt[J]=0;continue}let Ht=S(J,L),ae,fe,Te;if(Ht)ae=Ht.x,fe=Ht.z,Te=Ht.v;else if(!R(J)&&ie!=="fin"){let ti=it[J],mn=et.s===ti,M=ie==="transicion"?.42:mn?.18:.32;ae=Ie[ti]+(K[0]-Ie[ti])*M,fe=le[ti]+(K[1]-le[ti])*M,mn||(ae+=(lt-ae)*.14,fe+=(It-fe)*.14),Te=ie==="transicion"?6.6:5.6}else ae=Ie[J],fe=le[J],Te=2;let Se=ae-Ie[J],$e=fe-le[J],_e=Math.hypot(Se,$e),yn=_e>.04?Math.min(Te,_e*2.4):0,Zn=(_e>1e-4?Se/_e:0)*yn-we[J],sn=(_e>1e-4?$e/_e:0)*yn-bt[J],Ee=Math.hypot(Zn,sn),ve=10*Rn,Qe=Ee>ve?ve/Ee:1;we[J]+=Zn*Qe,bt[J]+=sn*Qe}for(let J=0;J<10;J++)for(let Ht=J+1;Ht<10;Ht++){let ae=Ie[Ht]-Ie[J],fe=le[Ht]-le[J],Te=Math.hypot(ae,fe);if(Te<.62&&Te>1e-4){let Se=(.62-Te)*.5/Rn*.35,$e=ae/Te,_e=fe/Te;Y(J,L)||(we[J]-=$e*Se,bt[J]-=_e*Se),Y(Ht,L)||(we[Ht]+=$e*Se,bt[Ht]+=_e*Se)}}for(let J=0;J<10;J++)Ie[J]=Ft(Ie[J]+we[J]*Rn,-ee-1.4,ee+1.4),le[J]=Ft(le[J]+bt[J]*Rn,-ge-1.2,ge+1.2);for(let J of N){let Ht=od(J.a,L),ae=od(J.a,L-Rn);if(!(Ht<=0||Ht===ae)){if(!J.ini){let fe=J.a.hacia[0]-Ie[J.s],Te=J.a.hacia[1]-le[J.s],Se=Math.hypot(fe,Te)||1,$e=Math.min(1,Math.max(0,Se-.45)/J.a.avance);J.ux=fe/Se*$e,J.uz=Te/Se*$e,J.ini=!0}Ie[J.s]+=J.ux*J.a.avance*(Ht-ae),le[J.s]+=J.uz*J.a.avance*(Ht-ae)}}}for(let J=0;J<10;J++){let Ht=Math.hypot(we[J],bt[J]);E>0&&(Qt[J]+=2*Math.PI*Ht*Rn/(1.6+.35*Ht));let ae=null;for(let Se of Ue[J])L>=Se.a&&L<Se.b&&(ae=Se.obj);let fe;if(ae){let Se=ae.s!==void 0?Ie[ae.s]:ae.x,$e=ae.s!==void 0?le[ae.s]:ae.z;fe=Math.atan2(Se-Ie[J],$e-le[J])}else Ht>2.6&&!(!R(J)&&ie==="marcar")?fe=Math.atan2(we[J],bt[J]):R(J)?fe=et.s===J?Math.atan2(K[0]-Ie[J],K[1]-le[J]):Math.atan2(lt-Ie[J],It-le[J]):fe=Math.atan2(lt-Ie[J],It-le[J]);E>0&&(Ge[J]+=Ft(as(Ge[J],fe),-9*Rn,9*Rn));let Te=(E*10+J)*4;O[Te]=Ie[J],O[Te+1]=le[J],O[Te+2]=Ge[J],O[Te+3]=Qt[J]}}let dt=(E,L)=>{let et=Ft(Math.round(L/Rn),0,je-1),lt=(et*10+E)*4;return{x:O[lt],z:O[lt+1],yaw:O[lt+2]}},V={muestra:dt,alto:w,salto:(E,L)=>ca(Kt[E],L),dir:l},X=(E,L)=>$c(V,E,L,"sostiene"),st=(E,L,et)=>{let lt=dt(E,L),It=w(E),ie=ca(Kt[E],L);if(et==="clavada"){let Ht=I[0]-lt.x,ae=-lt.z,fe=Math.hypot(Ht,ae)||1,Te=It/2,Se=Math.min(.32*Te,fe);return[lt.x+Ht/fe*Se,Math.min($n+.24,2.33*Te+ie),lt.z+ae/fe*Se]}let J=et==="bandeja"?.36:et==="libre"?.18:.24;return[lt.x+Math.sin(lt.yaw)*.2,It*1.04+J+ie,lt.z+Math.cos(lt.yaw)*.2]},yt=ss(A^5369127),D=(E,L)=>{let et={t0:E.t0,t1:E.t1,T0:E.t0,T1:E.t1};switch(E.k){case"mano":return{...et,tipo:"mano",s:E.s,modo:E.modo,desde:L,rel:E.modo==="tiro"?st(E.s,E.tr,E.estilo):null};case"pase":{let lt=X(E.para,E.t1),It=Math.hypot(lt[0]-L[0],lt[2]-L[2]);return{...et,tipo:"vuelo",a:L,b:lt,arco:E.estilo==="globo"?1.4:E.estilo==="pique"?.12:.05*It,pique:E.estilo==="pique"}}case"a_jugador":return{...et,tipo:"vuelo",a:L,b:X(E.para,E.t1),arco:E.arco??.5,pique:!!E.pique};case"tiro":{let lt;E.corto?lt=[l*(Ne-.55),$n-.15,(yt()-.5)*.4]:E.ok?lt=[I[0],$n+.02,0]:lt=[l*(Ne-.17*(yt()<.6?1:-1)),$n+.07,(yt()-.5)*.34];let It=Math.hypot(lt[0]-L[0],lt[2]-L[2]),ie=E.estilo==="clavada"?.04:E.estilo==="bandeja"?.5:.22*It+.5;return{...et,tipo:"vuelo",a:L,b:lt,arco:ie,tiro:!0,ok:!!E.ok}}case"tiro_corto":{let lt=dt(E.hacia,E.t1);return{...et,tipo:"vuelo",a:L,b:[oe(L[0],lt.x,.6),L[1]+.2,oe(L[2],lt.z,.6)],arco:.05,tiro:!0}}case"punto":return{...et,tipo:"vuelo",a:L,b:E.b,arco:E.arco??.4};case"red":return{...et,tipo:"red",x:I[0],z:0};case"suelo":return{...et,tipo:"suelo",a:L,b:E.b};default:return null}},q=[],rt=d&&!u?[d.balon.x,d.balon.y,d.balon.z]:[0,1.2,0],gt=E=>{let L=q[q.length-1];return L?lr(L,Math.min(E,L.t1),V):rt.slice()};for(let E of te){if(E.t1>a+1&&(E.t1=a+1),!(E.t1>E.t0))continue;for(;q.length&&q[q.length-1].t0>=E.t0-1e-6;)q.pop();let L=q[q.length-1];L&&L.t1>E.t0&&(L.t1=E.t0);let et=gt(E.t0),lt=L?L.t1:0;E.t0>lt+1e-6&&q.push({tipo:"quieto",t0:lt,t1:E.t0,T0:lt,T1:E.t0,p:et});let It=D(E,E.a&&E.a.length===3?E.a:et);if(It){if(It.tipo==="mano"&&!q.length&&u&&(It.desde=null),It.tipo==="mano"&&It.desde){let ie=lr({...It,desde:null},It.t0,V),J=Math.hypot(ie[0]-It.desde[0],ie[1]-It.desde[1],ie[2]-It.desde[2]);if(J>1.2){let Ht=Math.min(It.t1,It.t0+Ft(J/14,.25,.9)),ae=lr({...It,desde:null},Ht,V);if(q.push({tipo:"vuelo",t0:It.t0,t1:Ht,T0:It.t0,T1:Ht,a:It.desde,b:ae,arco:.15+.04*J,pique:J>5}),Ht>=It.t1-1e-6)continue;It={...It,t0:Ht,desde:null}}}q.push(It)}}let xt=q.length?q[q.length-1].t1:0;xt<a+1&&q.push({tipo:"quieto",t0:xt,t1:a+1,T0:xt,T1:a+1,p:gt(xt)});let mt=je-1,kt=new Float32Array(20),pt=new Float32Array(20),ne=new Float32Array(10),Ot=new Float32Array(10);for(let E=0;E<10;E++){let L=(mt*10+E)*4,et=(Math.max(0,mt-1)*10+E)*4;kt[2*E]=O[L],kt[2*E+1]=O[L+1],pt[2*E]=(O[L]-O[et])/Rn,pt[2*E+1]=(O[L+1]-O[et+1])/Rn,ne[E]=O[L+2],Ot[E]=O[L+3]}let Tt=q[0];for(let E of q)E.t0<=a&&(Tt=E);let Z=lr(Tt,Math.min(a,Tt.t1),V);return Ke.x!=null&&(Z[0]=Ke.x,Z[2]=Ke.z),{i:t,t0:s,t1:r,D:a,of:o,de:c,dir:l,slots:v,n:je,M:O,balon:q,acc:Kt,hud:Gt.sort((E,L)=>E.t-L.t),ins:te,marcador0:t>0?e[t-1].m.slice():[0,0],m:n.m.slice(),tKey:Dt.tKey,cambios:z,inicio:T,comp:Et,modo:me,fin:{pos:kt,vel:pt,yaw:ne,fase:Ot,balon:{x:Z[0],y:Z[1],z:Z[2]},sig:Ke}}}function cx(i,t){let e=Math.max(.01,t-.12),n=i,s=Math.sqrt(2*e/ws);if(n<s)return .12+e-.5*ws*n*n;n-=s;let r=Math.sqrt(2*ws*e)*.62;for(let a=0;a<10;a++){let o=2*r/ws;if(n<o)return .12+r*n-.5*ws*n*n;n-=o,r*=.62}return .12}function $c(i,t,e,n,s=0){let r=i.muestra(t,e),a=i.alto(t)/2,o=i.salto(t,e),c=Math.sin(r.yaw),l=Math.cos(r.yaw);if(n==="dribla"){let d=(e-s)/.46,p=-l,u=c,m=.12+(.95*a-.12)*Math.abs(Math.cos(Math.PI*d));return[r.x+c*.3*a+p*.27*a,m,r.z+l*.3*a+u*.27*a]}return[r.x+c*.34*a,1.22*a+o,r.z+l*.34*a]}function lr(i,t,e){switch(i.tipo){case"quieto":return i.p.slice();case"mano":{let n;if(i.modo==="tiro"&&i.rel){let s=$c(e,i.s,t,"sostiene"),r=rs((t-i.T0)/Math.max(.05,i.T1-i.T0));n=[oe(s[0],i.rel[0],r),oe(s[1],i.rel[1],r),oe(s[2],i.rel[2],r)]}else n=$c(e,i.s,t,i.modo,i.T0);if(i.desde){let s=(t-i.T0)/.18;if(s<1){let r=rs(s);n=[oe(i.desde[0],n[0],r),oe(i.desde[1],n[1],r),oe(i.desde[2],n[2],r)]}}return n}case"vuelo":{let n=Ft((t-i.T0)/Math.max(.02,i.T1-i.T0),0,1),s=i.a,r=i.b;if(i.pique){let a=oe(s[0],r[0],.55),o=oe(s[2],r[2],.55);if(n<.5){let l=n/.5;return[oe(s[0],a,l),oe(s[1],.12,l*l),oe(s[2],o,l)]}let c=(n-.5)/.5;return[oe(a,r[0],c),oe(.12,r[1],c)+4*.35*c*(1-c),oe(o,r[2],c)]}return[oe(s[0],r[0],n),oe(s[1],r[1],n)+4*i.arco*n*(1-n),oe(s[2],r[2],n)]}case"red":{let n=Ft((t-i.T0)/Math.max(.02,i.T1-i.T0),0,1);return[i.x,$n-.02-.55*n*n,i.z]}case"suelo":{let n=Math.max(0,t-i.T0),s=Ft(n/Math.max(.05,i.T1-i.T0),0,1),r=1-(1-s)*(1-s);return[oe(i.a[0],i.b[0],r),cx(n,i.a[1]),oe(i.a[2],i.b[1],r)]}default:return[0,.12,0]}}function Zc(i,t,e){let n=Ft(e/Rn,0,i.n-1.0001),s=Math.floor(n),r=n-s,a=(u,m)=>i.M[(Ft(u,0,i.n-1)*10+t)*4+m],o=u=>{let m=a(s-1,u),x=a(s,u),v=a(s+1,u),g=a(s+2,u);return .5*(2*x+(-m+v)*r+(2*m-5*x+4*v-g)*r*r+(-m+3*x-3*v+g)*r*r*r)},c=a(s,2),l=a(s+1,2),d=(a(s+1,0)-a(s,0))/Rn,p=(a(s+1,1)-a(s,1))/Rn;return{x:o(0),z:o(1),yaw:c+as(c,l)*r,fase:oe(a(s,3),a(s+1,3),r),vx:d,vz:p,v:Math.hypot(d,p)}}function cd(i,t){let e=i.balon,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return e[n]}function Jc(i,t){let e=i.marcador0.slice();for(let n of i.hud){if(n.t>t)break;n.pts&&(n.lado==="L"?e[0]+=n.pts:e[1]+=n.pts)}return e}var pl=class extends gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ye;t.deleteAttribute("uv");let e=new an({side:bn}),n=new an,s=new Wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Me(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Dn(t,n,6),o=new on;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Me(t,cr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Me(t,cr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let d=new Me(t,cr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new Me(t,cr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let u=new Me(t,cr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let m=new Me(t,cr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function cr(i){return new xs({color:0,emissive:16777215,emissiveIntensity:i})}var Kc=17.8,jc=10.3,Gi='system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';function vn(i,t="#888888"){let e=String(i||"").replace("#","");return/^[0-9a-f]{6}$/i.test(e)?`#${e}`:t}function Qc(i){let t=vn(i).slice(1);return[0,2,4].map(e=>parseInt(t.slice(e,e+2),16))}function Ri(i){let[t,e,n]=Qc(i).map(s=>s/255);return .2126*t+.7152*e+.0722*n}function hr(i,t,e){let n=Qc(i),s=Qc(t);return`#${n.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")}`}function ls(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function hx(i,t){let n=2048/(2*Kc),s=Math.round(2*jc*n),r=ls(2048,s),a=r.getContext("2d"),o=h=>(h+Kc)*n,c=h=>(h+jc)*n,l=h=>h*n,d=ss(7),p=vn(i.color,"#1d428a"),u=vn(i.color2,"#ffffff"),m=Ri(p)>.75?hr(p,"#000000",.35):p,x=hr(m,"#05070c",.55);a.fillStyle=x,a.fillRect(0,0,2048,s);let v=o(-ee),g=o(ee),f=c(-ge),_=c(ge);a.save(),a.beginPath(),a.rect(v,f,g-v,_-f),a.clip();let R=a.createLinearGradient(0,f,0,_);R.addColorStop(0,"#c98e55"),R.addColorStop(.5,"#d7a167"),R.addColorStop(1,"#c48850"),a.fillStyle=R,a.fillRect(v,f,g-v,_-f);let b=l(.058);for(let h=f;h<_;h+=b){let y=v-d()*l(2.5);for(;y<g;){let I=l(.9+d()*2.2),T=(d()-.5)*.16;a.fillStyle=T>0?`rgba(255,236,200,${T})`:`rgba(90,50,20,${-T})`,a.fillRect(y,h,I,b),a.fillStyle="rgba(70,40,15,0.22)",a.fillRect(y,h,1,b),y+=I}a.fillStyle="rgba(80,45,18,0.10)",a.fillRect(v,h,g-v,.8)}for(let h=0;h<2600;h++){let y=f+d()*(_-f),I=v+d()*(g-v);a.fillStyle=`rgba(110,62,25,${.03+d()*.05})`,a.fillRect(I,y,l(.3+d()*1.2),.9)}a.fillStyle="rgba(95,52,20,0.10)";for(let h of[-1,1]){let y=h*Ne,I=Math.sqrt(Ts*Ts-Cn*Cn);a.beginPath(),a.moveTo(o(h*ee),c(-Cn)),a.lineTo(o(y-h*I),c(-Cn));let T=Math.atan2(-Cn,-h*I),z=Math.atan2(Cn,-h*I);a.arc(o(y),c(0),l(Ts),T,z,h>0),a.lineTo(o(h*ee),c(Cn)),a.closePath(),a.fill()}a.restore(),a.globalAlpha=.93,a.fillStyle=m;for(let h of[-1,1]){let y=o(h*ee),I=o(h*(Ne-fl));a.fillRect(Math.min(y,I),c(-2.44),Math.abs(I-y),l(4.88))}a.beginPath(),a.arc(o(0),c(0),l(1.83),0,Math.PI*2),a.fill(),a.globalAlpha=1,a.strokeStyle="#f7f5ee",a.lineWidth=l(.05),a.lineCap="butt";let A=(h,y,I,T)=>{a.beginPath(),a.moveTo(o(h),c(y)),a.lineTo(o(I),c(T)),a.stroke()};a.strokeRect(o(-ee)+a.lineWidth/2,c(-ge)+a.lineWidth/2,l(2*ee)-a.lineWidth,l(2*ge)-a.lineWidth),A(0,-ge,0,ge),a.beginPath(),a.arc(o(0),c(0),l(1.83),0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(o(0),c(0),l(.61),0,Math.PI*2),a.stroke();for(let h of[-1,1]){let y=h*Ne,I=Math.sqrt(Ts*Ts-Cn*Cn),T=h*(Ne-fl);A(h*ee,-Cn,y-h*I,-Cn),A(h*ee,Cn,y-h*I,Cn),a.beginPath(),a.arc(o(y),c(0),l(Ts),Math.atan2(-Cn,-h*I),Math.atan2(Cn,-h*I),h>0),a.stroke(),a.strokeRect(Math.min(o(h*ee),o(T)),c(-2.44),Math.abs(o(T)-o(h*ee)),l(4.88)),a.beginPath(),a.arc(o(T),c(0),l(1.83),h>0?Math.PI/2:-Math.PI/2,h>0?Math.PI*1.5:Math.PI/2),a.stroke(),a.setLineDash([l(.38),l(.3)]),a.beginPath(),a.arc(o(T),c(0),l(1.83),h>0?-Math.PI/2:Math.PI/2,h>0?Math.PI/2:Math.PI*1.5),a.stroke(),a.setLineDash([]),a.beginPath(),a.arc(o(y),c(0),l(1.22),h>0?Math.PI/2:-Math.PI/2,h>0?Math.PI*1.5:Math.PI/2),a.stroke();for(let z of[2.13,3.05,3.96,4.88])for(let k of[-1,1])A(h*(ee-z),k*2.44,h*(ee-z),k*2.64);A(h*(ee-8.53),-ge,h*(ee-8.53),-ge+.9),A(h*(ee-8.53),ge,h*(ee-8.53),ge-.9)}if(t){let h=l(3);try{a.drawImage(t,o(0)-h/2,c(0)-h/2,h,h)}catch{}}else a.fillStyle=u,a.font=`900 ${l(1.1)}px ${Gi}`,a.textAlign="center",a.textBaseline="middle",a.fillText(String(i.abrev||""),o(0),c(0)+l(.05));a.fillStyle="rgba(255,255,255,0.88)",a.textAlign="center",a.textBaseline="middle",a.font=`900 ${l(1.15)}px ${Gi}`;let w=String(i.nombre||i.abrev||"").toUpperCase();for(let h of[-1,1])a.save(),a.translate(o(h*(ee+1.45)),c(0)),a.rotate(h*Math.PI/2),a.fillText(w,0,0),a.restore();return a.font=`900 ${l(.95)}px ${Gi}`,a.fillText(String(i.ciudad||"").toUpperCase(),o(0),c(ge+1.25)),a.save(),a.translate(o(0),c(-ge-1.25)),a.fillText("SIMUHOOP",0,0),a.restore(),{cv:r,W:2048,H:s}}function ux(){let i=ls(128,64),t=i.getContext("2d");t.strokeStyle="#ffffff",t.lineWidth=2.2;for(let n=-8;n<24;n++)t.beginPath(),t.moveTo(n*8,0),t.lineTo(n*8+64,64),t.stroke(),t.beginPath(),t.moveTo(n*8+64,0),t.lineTo(n*8,64),t.stroke();t.fillStyle="#fff",t.fillRect(0,0,128,3);let e=new Nn(i);return e.wrapS=ms,e.repeat.set(2,1),e.anisotropy=4,e}function dx(){let i=ls(366,214),t=i.getContext("2d"),e=366/1.829;t.strokeStyle="#ffffff",t.lineWidth=.05*e,t.strokeRect(t.lineWidth/2,t.lineWidth/2,366-t.lineWidth,214-t.lineWidth);let n=.59*e,s=.45*e,r=214-.15*e;t.strokeRect(183-n/2,r-s,n,s);let a=new Nn(i);return a.colorSpace=tn,a.anisotropy=4,a}function fx(){let i=ls(512,256),t=i.getContext("2d"),e=ss(11);t.fillStyle="#d9692a",t.fillRect(0,0,512,256);for(let s=0;s<9e3;s++)t.fillStyle=e()<.5?"rgba(255,170,110,0.18)":"rgba(120,40,10,0.16)",t.fillRect(e()*512,e()*256,1.6,1.6);t.strokeStyle="#1a0f08",t.lineWidth=5,t.beginPath(),t.moveTo(0,128),t.lineTo(512,128),t.stroke();for(let s of[128,384])t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke();for(let s of[0,256,512]){t.beginPath();for(let r=0;r<=256;r+=4){let a=r/256*Math.PI,o=s+Math.sin(a)*70*(s===256||s===0?1:-1);r?t.lineTo(o,r):t.moveTo(o,r)}t.stroke()}let n=new Nn(i);return n.colorSpace=tn,n.anisotropy=4,n}function px(){let i=ls(64,64),t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.75)"),e.addColorStop(.6,"rgba(0,0,0,0.35)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Nn(i)}function mx(i,t){let e=ls(2048,64),n=e.getContext("2d"),s=vn(i.color,"#1d428a"),r=vn(t.color,"#c8102e"),a=n.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0b1020"),a.addColorStop(1,"#05070d"),n.fillStyle=a,n.fillRect(0,0,2048,64);let o=[["SIMUHOOP","#ffffff"],[`${t.abrev||""}`,r],["VS","#9aa4b8"],[`${i.abrev||""}`,s],["10,000 SIMULACIONES","#ffcf4a"]];n.font=`900 40px ${Gi}`,n.textBaseline="middle";let c=20;for(;c<2048;)for(let[d,p]of o)n.fillStyle=Ri(p)<.12?"#dfe6f5":p,n.fillText(d,c,34),c+=n.measureText(d).width+26,n.fillStyle="#3a4258",n.fillText("\u2022",c,34),c+=40;let l=new Nn(e);return l.colorSpace=tn,l.wrapS=ms,l}function gx(i){let t=0,e=i.map(([c,l])=>{let d=c.index?c.toNonIndexed():c;return t+=d.attributes.position.count,[d,l]}),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t),a=0;for(let[c,l]of e){let d=c.attributes.position.count;n.set(c.attributes.position.array,a*3),s.set(c.attributes.normal.array,a*3),r.fill(l,a,a+d),a+=d}let o=new Sn;return o.setAttribute("position",new Mn(n,3)),o.setAttribute("normal",new Mn(s,3)),o.setAttribute("aParte",new Mn(r,1)),o}function hd(i,t){let e=t.calidad==="alta",n=new gs;n.background=new se("#06080e"),n.fog=new Rr("#05070d",30,82);let s=[],r=Z=>(s.push(Z),Z),a=new sr(i),o=a.fromScene(new pl,.04).texture;a.dispose(),n.environment=o,n.environmentIntensity=.55,r(o),n.add(new Vr("#e6eeff","#3a2a18",.75));let c=new qr("#fff6ea",2.1);c.position.set(5,28,9),e&&(c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-19,right:19,top:13,bottom:-13,near:5,far:60}),c.shadow.bias=-4e-4,c.shadow.normalBias=.03),n.add(c),n.add(c.target);let{cv:l}=hx(t.L,t.logo),d=r(new Nn(l));d.colorSpace=tn,d.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy());let p=r(new an({map:d,roughness:.3,metalness:0,envMapIntensity:.9}));e&&(p.transparent=!0,p.opacity=.82,p.color.setScalar(1.12));let u=r(new Un(2*Kc,2*jc)),m=new Me(u,p);m.rotation.x=-Math.PI/2,m.receiveShadow=e,m.renderOrder=1,n.add(m);let x=new Me(r(new Un(260,260)),r(new zn({color:"#05070b"})));x.rotation.x=-Math.PI/2,x.position.y=-6,n.add(x);let v=ss(1234),g=r(new an({color:"#151a26",roughness:.92})),f=14,_=e?11:0,R=[],b=[],A=(Z,E,L,et,lt,It)=>{let ie=et+E*.42+.3,J=L+E*.85,Ht=new Ye(Z<2?lt:.85,ie,Z<2?.85:lt),ae=Z===2?J:Z===3?-J:0,fe=Z===0?J:Z===1?-J:0;Ht.translate(ae,ie/2,fe),R.push(Ht);let Te=Z===0?Math.PI:Z===1?0:Z===2?-Math.PI/2:Math.PI/2,Se=Math.floor(lt/.58);for(let $e=0;$e<Se;$e++){let _e=-lt/2+($e+.5)*(lt/Se);b.push([Z<2?_e:ae,ie,Z<2?fe:_e,Te,E,Z,It])}};for(let Z=0;Z<f;Z++)A(0,Z,ge+2.6,0,34+Z*.9,0),A(1,Z,ge+3,0,34+Z*.9,0),A(2,Z,ee+3.4,0,21+Z*.9,0),A(3,Z,ee+3.4,0,21+Z*.9,0);for(let Z=0;Z<_;Z++)A(0,Z,ge+2.6+14.95,8.6,50+Z*.9,1),A(1,Z,ge+3+14.95,8.6,50+Z*.9,1),A(2,Z,ee+3.4+14.95,8.6,37+Z*.9,1),A(3,Z,ee+3.4+14.95,8.6,37+Z*.9,1);{let Z=0,E=R.map(ie=>{let J=ie.toNonIndexed();return Z+=J.attributes.position.count,J}),L=new Float32Array(Z*3),et=new Float32Array(Z*3),lt=0;for(let ie of E)L.set(ie.attributes.position.array,lt*3),et.set(ie.attributes.normal.array,lt*3),lt+=ie.attributes.position.count,ie.dispose();for(let ie of R)ie.dispose();let It=r(new Sn);It.setAttribute("position",new Mn(L,3)),It.setAttribute("normal",new Mn(et,3)),n.add(new Me(It,g))}let w=new Ye(.44,.55,.3);w.translate(0,.48,0);let h=new Or(.11,0);h.translate(0,.9,.02);let y=new Ye(.1,.46,.1);y.translate(.27,.5,.03);let I=new Ye(.1,.46,.1);I.translate(-.27,.5,.03);let T=r(gx([[w,0],[h,1],[y,2],[I,2]]));[w,h,y,I].forEach(Z=>Z.dispose());let z=e?.9:.72,k=b.filter(Z=>v()<z*(Z[6]?.85:1)),F=[];for(let[Z,E]of[["V",-11.8],["L",5.6]])for(let L=0;L<7;L++)F.push([E+L*.95,.42,-(ge+1.35),0,0,8,0,Z]);let W={uTiempo:{value:0},uEmo:{value:0}},it=r(new xs({color:"#ffffff"}));it.onBeforeCompile=Z=>{Z.uniforms.uTiempo=W.uTiempo,Z.uniforms.uEmo=W.uEmo,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute float aParte;
attribute float aFase;
attribute vec3 aPiel;
uniform float uTiempo;
uniform float uEmo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float fz = fract(aFase * 13.7);
        float salta = max(0.0, sin(uTiempo * (2.4 + 3.2 * fz) + aFase * 6.2831));
        transformed.y += salta * (0.012 + 0.11 * uEmo * step(0.4, fz));
        if (aParte > 1.5) transformed.y += uEmo * step(0.5, fz) * (0.42 + 0.08 * salta);`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
vColor.xyz = mix(vColor.xyz, aPiel, step(0.5, aParte));
#endif`)};let P=["#f1c9a5","#e0ac84","#c68b62","#a8714e","#8d5a3b","#6b4429","#4f3220"].map(Z=>new se(Z)),Q=new se(vn(t.L.color)),ot=new se(vn(t.L.color2,"#ffffff")),at=new se(vn(t.V.color)),ct=["#f2f2f2","#2b2f38","#596273","#1b2a4a","#7a1f2b","#d9d4c7","#3f5d3a","#111317"].map(Z=>new se(Z)),ft=new on,St=new se,re=new se,ht=new Map;for(let Z of k.concat(F)){let E=Z[5]===8?8:Z[5]*2+Z[6];ht.has(E)||ht.set(E,[]),ht.get(E).push(Z)}let Rt=[];for(let[Z,E]of ht){let L=r(T.clone()),et=E.length,lt=Z===8,It=new Dn(L,it,et),ie=new Float32Array(et),J=new Float32Array(et*3);E.forEach((Ht,ae)=>{ft.position.set(Ht[0],Ht[1],Ht[2]),ft.rotation.set(0,Ht[3],0);let fe=.92+v()*.16;if(ft.scale.set(fe,fe,fe),ft.updateMatrix(),It.setMatrixAt(ae,ft.matrix),lt)St.copy(Ht[7]==="L"?re.set("#d8d8d8"):at).multiplyScalar(.8);else{let $e=v();St.copy($e<.34?Q:$e<.46?ot:$e<.53?at:ct[Math.floor(v()*ct.length)]);let _e=(St.r+St.g+St.b)/3;St.lerp(re.setRGB(_e,_e,_e),.35),St.multiplyScalar((Ht[6]?.26:.4)*(.75+v()*.35))}It.setColorAt(ae,St);let Te=P[Math.floor(v()*P.length)],Se=lt?.8:Ht[6]?.3:.45;J[ae*3]=Te.r*Se,J[ae*3+1]=Te.g*Se,J[ae*3+2]=Te.b*Se,ie[ae]=v()}),L.setAttribute("aFase",new yi(ie,1)),L.setAttribute("aPiel",new yi(J,3)),It.computeBoundingSphere(),It.boundingSphere.radius+=1.2,n.add(It),Rt.push(It)}let Ct=r(new an({color:"#1c2130",roughness:.7})),Yt=r(new Ye(.5,.42,.5));Yt.translate(0,.21,0);let Et=new Dn(Yt,Ct,F.length);F.forEach((Z,E)=>{ft.position.set(Z[0],0,Z[2]-.05),ft.rotation.set(0,0,0),ft.scale.set(1,1,1),ft.updateMatrix(),Et.setMatrixAt(E,ft.matrix)}),n.add(Et);let Dt=r(mx(t.L,t.V)),ke=r(new zn({map:Dt,toneMapped:!1})),Zt=new Me(r(new Ye(9.2,.82,.7)),[Ct,Ct,Ct,Ct,ke,Ct]);Zt.position.set(0,.41,-(ge+1.45)),n.add(Zt);let Bt=r(Dt.clone());Bt.repeat.set(3,1);let Ue=r(new zn({map:Bt,toneMapped:!1}));if(_){let L=[[0,0,ge+2.6+11.9+.5,50,Math.PI],[1,0,-(ge+3+11.9+.5),50,0],[2,ee+3.4+11.9+.5,0,37,-Math.PI/2],[3,-(ee+3.4+11.9+.5),0,37,Math.PI/2]];for(let[,et,lt,It,ie]of L){let J=new Me(r(new Un(It,.9)),Ue);J.position.set(et,7.58,lt),J.rotation.y=ie,n.add(J)}}let Kt=vn(t.L.color,"#1d428a"),qt=r(new an({color:Ri(Kt)>.75?hr(Kt,"#000000",.3):Kt,roughness:.55})),Gt=r(new an({color:"#2a2f3a",roughness:.4,metalness:.6})),me=r(new an({color:"#ff5414",roughness:.32,metalness:.55})),xe=r(new an({color:"#d6ecff",transparent:!0,opacity:.16,roughness:.04,metalness:.2,depthWrite:!1})),Ve=r(dx()),Ae=r(new zn({map:Ve,transparent:!0,side:Fn,depthWrite:!1})),nn=r(ux()),Ke=r(new an({color:"#ffffff",map:nn,alphaMap:nn,alphaTest:.45,side:Fn,roughness:.8})),je=r(new Mi(.225,.13,.42,16,4,!0));je.translate(0,-.21,0);let O=[],Ie=ls(256,128),le=r(new Nn(Ie));le.colorSpace=tn;let we=r(new zn({map:le,toneMapped:!1}));for(let Z of[-1,1]){let E=new Bn;n.add(E);let L=new Me(r(new Ye(1,1.15,1.5)),qt);L.position.set(Z*(ee+2.2),.575,0),L.castShadow=e,E.add(L);let et=new Me(r(new Ye(.32,2.9,.32)),Gt);et.position.set(Z*(ee+2.3),2.55,0),E.add(et);let lt=Z*(ee+2.2),It=3.95,ie=Z*(os+.08),J=3.6,Ht=Math.hypot(ie-lt,J-It),ae=new Me(r(new Ye(Ht,.22,.22)),Gt);ae.position.set((lt+ie)/2,(It+J)/2,0),ae.rotation.z=Math.atan2(J-It,ie-lt),E.add(ae);let fe=new Me(r(new Ye(.9,1.2,1.55)),qt);fe.position.set(Z*(ee+1.6),.6,0),E.add(fe);let Te=new Me(r(new Ye(.03,1.067,1.829)),xe);Te.position.set(Z*(os+.015),3.43,0),Te.renderOrder=3,E.add(Te);let Se=new Me(r(new Un(1.829,1.067)),Ae);Se.position.set(Z*(os-.002),3.43,0),Se.rotation.y=-Z*Math.PI/2,Se.renderOrder=4,E.add(Se);let $e=new Me(r(new Ye(.07,.07,1.9)),qt);$e.position.set(Z*(os+.015),2.88,0),E.add($e);let _e=new Me(r(new zr(.2286,.0095,8,32)),me);_e.rotation.x=Math.PI/2,_e.position.set(Z*Ne,$n,0),_e.castShadow=e,E.add(_e);let yn=new Me(r(new Ye(.16,.035,.13)),me);yn.position.set(Z*(os-.08),$n-.01,0),E.add(yn);let Zn=new Me(je,Ke);Zn.position.set(Z*Ne,$n,0),E.add(Zn),O.push({red:Zn,x:Z*Ne,t:9,fuerza:0,giro:0});let sn=new Me(r(new Ye(.16,.34,.64)),[Gt,Gt,Gt,Gt,Gt,Gt]);sn.position.set(Z*(os+.05),4.16,0),E.add(sn);let Ee=new Me(r(new Un(.6,.3)),we);Ee.position.set(Z*(os-.035),4.16,0),Ee.rotation.y=-Z*Math.PI/2,E.add(Ee)}let bt=ls(512,256),Ge=r(new Nn(bt));Ge.colorSpace=tn;let Qt=r(new zn({map:Ge,toneMapped:!1})),te=new Bn;te.position.set(0,13.2,0),n.add(te),te.add(new Me(r(new Ye(6.6,3.4,6.6)),Gt));for(let Z=0;Z<4;Z++){let E=new Me(r(new Un(6.2,3)),Qt),L=Z*Math.PI/2;E.position.set(Math.sin(L)*3.31,0,Math.cos(L)*3.31),E.rotation.y=L,te.add(E)}let C=new Me(r(new Ye(6.8,.25,6.8)),r(new zn({color:Kt,toneMapped:!1})));C.position.y=-1.85,te.add(C);let S=r(new Ye(1.6,.12,.7)),Y=r(new zn({color:"#fffbe8",toneMapped:!1})),_t=new Dn(S,Y,24);for(let Z=0;Z<24;Z++)ft.position.set(-15+Z%6*6,23,-9+Math.floor(Z/6)*6),ft.rotation.set(0,0,0),ft.scale.set(1,1,1),ft.updateMatrix(),_t.setMatrixAt(Z,ft.matrix);n.add(_t);let N=r(fx()),K=r(new zi(.12,24,16)),dt=r(new an({map:N,roughness:.62,metalness:0})),V=new Me(K,dt);V.castShadow=e,V.scale.setScalar(1.3),n.add(V);let X=r(px()),st=r(new Un(1,1));st.rotateX(-Math.PI/2);let yt=r(new zn({map:X,transparent:!0,depthWrite:!1,opacity:e?.35:.75})),D=new Dn(st,yt,14);D.instanceMatrix.setUsage(nr),D.renderOrder=2,D.frustumCulled=!1,n.add(D);let q=null,rt=new Bn;rt.scale.y=-1,n.add(rt);let gt=Ie.getContext("2d"),xt=bt.getContext("2d"),mt="",kt="",pt=new De,ne=new G,Ot=0,Tt={eje:new G(1,0,0),prev:new G,ok:!1};return{escena:n,espejo:rt,balon:V,sol:c,publico:Rt,duela:m,emocion(Z){Ot=Math.max(Ot,Ft(Z,0,1))},red(Z,E=1){let L=O[Z>0?1:0];L.t=0,L.fuerza=E,L.giro=(Math.random()-.5)*.4},sombras(Z){for(let E=0;E<14;E++){let L=Z[E];if(!L){D.setMatrixAt(E,pt.makeScale(0,0,0));continue}pt.makeScale(L[2],1,L[2]),pt.setPosition(L[0],.012+E*4e-4,L[1]),D.setMatrixAt(E,pt)}D.instanceMatrix.needsUpdate=!0},ponerBalon(Z,E){if(ne.set(Z[0],Z[1],Z[2]),Tt.ok&&E>0){let L=ne.x-Tt.prev.x,et=ne.z-Tt.prev.z,lt=Math.hypot(L,et);lt>1e-4?(Tt.eje.set(et/lt,0,-L/lt),V.rotateOnWorldAxis(Tt.eje,lt/.12)):V.rotateY(E*2)}Tt.prev.copy(ne),Tt.ok=!0,V.position.copy(ne),q&&(q.position.copy(ne),q.quaternion.copy(V.quaternion))},relojes(Z,E,L){let et=`${Z}|${E}`;et!==mt&&(mt=et,gt.fillStyle="#06070a",gt.fillRect(0,0,256,128),gt.fillStyle=L?"#ff3b30":"#ff5a36",gt.font=`800 86px ${Gi}`,gt.textAlign="center",gt.textBaseline="middle",gt.fillText(Z,128,52),gt.fillStyle="#ffd34d",gt.font=`700 34px ${Gi}`,gt.fillText(E,128,108),le.needsUpdate=!0)},pantalla(Z){let E=JSON.stringify(Z);if(E===kt)return;kt=E;let L=xt.createLinearGradient(0,0,0,256);L.addColorStop(0,"#0c1426"),L.addColorStop(1,"#060a14"),xt.fillStyle=L,xt.fillRect(0,0,512,256),xt.textAlign="center",xt.textBaseline="middle";let et=(lt,It,ie,J)=>{xt.fillStyle=J,xt.fillRect(lt,34,220,12),xt.fillStyle="#ffffff",xt.font=`900 46px ${Gi}`,xt.fillText(It,lt+110,84),xt.font=`900 96px ${Gi}`,xt.fillText(String(ie),lt+110,166)};et(24,Z.v,Z.pv,vn(t.V.color)),et(268,Z.l,Z.pl,vn(t.L.color)),xt.fillStyle="#ffd34d",xt.font=`800 34px ${Gi}`,xt.fillText(Z.reloj,256,228),Ge.needsUpdate=!0},actualizar(Z,E){W.uTiempo.value=E,Ot=Math.max(0,Ot-Z*.22),W.uEmo.value=Ot,Dt.offset.x=(Dt.offset.x+Z*.035)%1,Bt.offset.x=(Bt.offset.x-Z*.02)%1;for(let L of O){L.t+=Z;let et=L.t/.7;if(et<1){let lt=Math.sin(Math.PI*et)*(1-et)*L.fuerza;L.red.scale.set(1-.28*lt,1+.42*lt,1-.28*lt),L.red.rotation.y=L.giro*lt}else L.red.scale.y!==1&&(L.red.scale.set(1,1,1),L.red.rotation.y=0)}},liberar(){for(let Z of s)try{Z.dispose()}catch{}T.dispose()}}}var ah=1.04,xx=.08,_x=.47,vx=.215,yx=.52,Mx=.12,Sx=.1,yd=-.04,oh=.47,lh=.45,bx=.08,cs=.38,fr=.33;function Ci(i,t,e,n){let s=new on;return s.position.set(t,e,n),s.rotation.order="YXZ",i.add(s),s}function wx(){let i=new on,t=Ci(i,0,ah,0),e=Ci(t,0,xx,0),n=Ci(e,0,yx,0),s=Ci(n,0,Mx,0),r={};for(let[a,o]of[["I",1],["D",-1]]){let c=Ci(e,o*vx,_x,0);c.rotation.order="XYZ";let l=Ci(c,0,-cs,0),d=Ci(l,0,-fr,0),p=Ci(t,o*Sx,yd,0);p.rotation.order="ZXY";let u=Ci(p,0,-oh,0),m=Ci(u,0,-lh,0);r[a]={hombro:c,codo:l,mano:d,pierna:p,rodilla:u,tobillo:m,sx:o}}return{raiz:i,cadera:t,tronco:e,cuello:n,cabeza:s,I:r.I,D:r.D}}function ml(i,t,e=1,n=1){let s=new Fr(i,t,3,10);return s.translate(0,-t/2,0),s.scale(e,1,n),s}function Tx(){let i=new Br([[.142,0],[.155,.08],[.172,.2],[.192,.32],[.206,.42],[.2,.47],[.16,.51],[.09,.535],[.05,.54]].map(([d,p])=>new ue(d,p)),16);i.scale(1,1,.6);let t=new zi(.112,16,12);t.scale(.9,1.1,1),t.translate(0,.11,.01);let e=new zi(.118,16,8,0,Math.PI*2,0,Math.PI*.42);e.scale(.92,1.08,1.03),e.rotateX(-.32),e.translate(0,.122,-.004);let n=new Mi(.052,.058,.16,10);n.translate(0,.06,0);let s=new Mi(.168,.19,.2,14);s.scale(1,1,.72),s.translate(0,.04,0);let r=new Mi(.1,.094,.4,12);r.translate(0,-.17,0);let a=new zi(.052,10,8);a.scale(.72,1.45,.45),a.translate(0,-.07,0);let o=new Mi(.06,.056,.2,10);o.translate(0,-.33,0);let c=new Ye(.112,.095,.29);c.translate(0,-.035,.065);let l=new Un(.17,.17);return{torso:i,cabeza:t,pelo:e,cuello:n,cadera:s,pernera:r,brazo:ml(.056,cs,1,.92),antebrazo:ml(.046,fr),mano:a,muslo:ml(.08,oh,1,.95),espinilla:ml(.058,lh,1,1.05),calceta:o,tenis:c,numero:l}}function Ax(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<=100;n++){let s=n===100?"00":String(n),r=n%16*64+32,a=Math.floor(n/16)*64+34;t.font=`900 ${s.length>1?46:52}px "Arial Black", Impact, system-ui, sans-serif`,t.save(),t.translate(r,a),t.scale(s.length>1?.78:.95,1.12),t.fillText(s,0,0),t.restore()}let e=new Nn(i);return e.colorSpace=tn,e.anisotropy=4,e}var Ex=i=>{if(i==="00")return 100;let t=parseInt(i,10);return Number.isFinite(t)&&t>=0&&t<=99?t:-1};function Rx(){let i=document.createElement("canvas");i.width=64,i.height=8;let t=i.getContext("2d");t.fillStyle="#c9ccd1",t.fillRect(0,0,64,8),t.fillStyle="#15171a";for(let n=0;n<64;n+=8)t.fillRect(n,0,3,8);let e=new Nn(i);return e.colorSpace=tn,e.wrapS=1e3,e.repeat.set(2,1),e}var Cs=new De,th=new De,Cx=new G,ud=new G,CM=new G,dd=new Wn,fd=new Wn,gl=new G,eh=new G,As=new G,Es=new G,In=new G,Ix=new G,pd=new G,ur=new G,Hi=new G,dr=new G,nh=new G,Rs=new G,ih=new G,sh=new G,md=new G;function gd(i,t,e){let n=Ix.copy(i.hombro.position);Hi.subVectors(t,n);let s=Hi.length();if(s<1e-5)return;Hi.multiplyScalar(1/s),s=Ft(s,Math.abs(cs-fr)+.02,cs+fr-.003);let r=Math.acos(Ft((cs*cs+s*s-fr*fr)/(2*cs*s),-1,1));ur.copy(e).addScaledVector(Hi,-e.dot(Hi)),ur.lengthSq()<1e-6&&ur.set(0,-1,0).addScaledVector(Hi,Hi.y),ur.normalize(),dr.copy(Hi).multiplyScalar(Math.cos(r)).addScaledVector(ur,Math.sin(r)).normalize(),pd.copy(n).addScaledVector(Hi,s),nh.copy(pd).sub(Cx.copy(n).addScaledVector(dr,cs)).normalize(),Rs.crossVectors(dr,nh),Rs.lengthSq()<1e-8&&Rs.crossVectors(dr,ur),Rs.normalize();let a=Math.acos(Ft(dr.dot(nh),-1,1));ud.set(1,0,0).applyQuaternion(i.hombro.quaternion),Rs.dot(ud)<0&&(Rs.negate(),a=-a),ih.copy(Rs),sh.copy(dr).negate(),md.crossVectors(ih,sh),Cs.makeBasis(ih,sh,md),i.hombro.quaternion.setFromRotationMatrix(Cs),i.codo.rotation.set(a,0,0)}function rh(i,t,e,n,s=0){i.hombro.rotation.set(t,s,i.sx*e),i.codo.rotation.set(-n,0,0)}function xd(i,t,e,n=0){i.pierna.rotation.set(t,0,i.sx*n),i.rodilla.rotation.set(e,0,0),i.tobillo.rotation.set(-t-e*.85,0,0)}var _d=(i,t)=>oh*Math.cos(i)+lh*Math.cos(t+i)+bx-yd;function Px(i,t){let e=null,n=0;for(let s of i){let r=s.tipo==="tiro"||s.tipo==="libre"?.3:.18;if(t<s.t0-r||t>s.t1+.25)continue;let a=Math.min(rs((t-(s.t0-r))/r),1-rs((t-s.t1)/.25));a>n&&(n=a,e=s)}return e?{a:e,w:n}:null}var vd=[["torso","tronco",!1],["cabeza","cabeza",!1],["pelo","cabeza",!1],["cuello","cuello",!1],["cadera","cadera",!1],["pernera","pierna",!0],["brazo","hombro",!0],["antebrazo","codo",!0],["mano","mano",!0],["muslo","pierna",!0],["espinilla","rodilla",!0],["calceta","rodilla",!0],["tenis","tobillo",!0]],xl=class{constructor(t,e=13,n="alta"){this.n=e,this.nJug=10,this.esq=[];for(let u=0;u<e;u++)this.esq.push(wx());this.grupo=new Bn,t.add(this.grupo);let s=Tx();this.geo=s;let r=n==="alta";this.mallas={};let a=new an({roughness:.55,metalness:0}),o=new an({roughness:.62,metalness:0}),c=new an({roughness:.4,metalness:.05});this.mats=[a,o,c];let l={torso:o,cadera:o,pernera:o,calceta:o,tenis:c};for(let[u,,m]of vd){let x=e*(m?2:1),v=new Dn(s[u],l[u]||a,x);v.instanceMatrix.setUsage(nr),v.setColorAt(0,new se(1,1,1)),v.instanceColor.setUsage(nr),v.frustumCulled=!1,v.castShadow=r,v.receiveShadow=!1,this.mallas[u]=v,this.grupo.add(v)}let d=e-this.nJug;this.matRayas=new an({roughness:.65,map:Rx()}),this.torsoArb=new Dn(s.torso,this.matRayas,Math.max(1,d)),this.torsoArb.frustumCulled=!1,this.torsoArb.castShadow=r,this.grupo.add(this.torsoArb),this.texNum=Ax(),this.matNum=new an({map:this.texNum,transparent:!0,alphaTest:.35,roughness:.6,side:Fn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let p=new yi(new Float32Array(this.nJug*2*2),2);s.numero.setAttribute("aCelda",p),this.celdas=p,this.matNum.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCelda;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
vMapUv = vMapUv * vec2(0.0625, 0.125) + aCelda;
#endif`)},this.numeros=new Dn(s.numero,this.matNum,this.nJug*2),this.numeros.frustumCulled=!1,this.numeros.setColorAt(0,new se(1,1,1)),this.grupo.add(this.numeros),this.numLocal=[new De().makeTranslation(0,.33,.128),new De().makeRotationY(Math.PI).premultiply(new De().makeTranslation(0,.31,-.124)).multiply(new De().makeScale(1.3,1.3,1))],this.estado=[];for(let u=0;u<e;u++)this.estado.push({cabeza:0,defensa:0,giro:0,yawPrev:null});this.colores=[],this.celdaPorMuneco=new Array(this.nJug).fill(-2)}vestir(t,e){let n=m=>new se(m),s=this.mallas,r=(m,x,v)=>s[m].setColorAt(t*2+x,v),a=n(e.piel),o=n(e.pelo||"#17110d"),c=n(e.camisa),l=n(e.short||e.camisa),d=n(e.calceta||"#f2f2f2"),p=n(e.tenis||"#1b1b1b"),u=t>=this.nJug;s.torso.setColorAt(t,u?new se(0,0,0):c),s.cabeza.setColorAt(t,a),s.pelo.setColorAt(t,o),s.cuello.setColorAt(t,a),s.cadera.setColorAt(t,l);for(let m of[0,1])r("pernera",m,l),r("brazo",m,u?n("#c9ccd1"):a),r("antebrazo",m,a),r("mano",m,a),r("muslo",m,u?l:a),r("espinilla",m,u?l:a),r("calceta",m,d),r("tenis",m,p);if(!u){let m=n(e.numero||"#ffffff");this.numeros.setColorAt(t*2,m),this.numeros.setColorAt(t*2+1,m);let x=Ex(String(e.num??""));this.celdaPorMuneco[t]=x;for(let v of[0,1]){let g=(t*2+v)*2;x<0?(this.celdas.array[g]=.9375,this.celdas.array[g+1]=0):(this.celdas.array[g]=x%16/16,this.celdas.array[g+1]=1-(Math.floor(x/16)+1)/8)}this.celdas.needsUpdate=!0}for(let m of Object.values(s))m.instanceColor.needsUpdate=!0;this.numeros.instanceColor.needsUpdate=!0,this.colores[t]=e}posar(t,e){let n=this.esq[t],s=this.estado[t],r=(e.alto||2)/2,{raiz:a,cadera:o,tronco:c,cuello:l,cabeza:d,I:p,D:u}=n;a.position.set(e.x,e.salto||0,e.z),a.rotation.set(0,e.yaw,0),a.scale.setScalar(r);let m=e.v||0,x=Ft(m/7.2,0,1),v=e.fase||0,g=0;m>.3&&(g=as(e.yaw,Math.atan2(e.vx,e.vz)));let f=Math.cos(g),_=Math.sin(g),R=!e.ataque&&!e.arbitro&&e.modo==="marcar"&&m<4.2?1:0;s.defensa+=(R-s.defensa)*Ft((e.dt||.016)*4,0,1);let b=s.defensa,A=Math.sin(v),w=Math.cos(v),h=x*.62+.08*Ft(m,0,1),y=-h*A*f,I=h*A*f,T=x*(.22+1.05*Math.max(0,w))+.12,z=x*(.22+1.05*Math.max(0,-w))+.12,k=.04+Math.max(0,A)*.35*x*Math.abs(_),F=.04+Math.max(0,-A)*.35*x*Math.abs(_);y=oe(y,-.5+.12*A*Math.min(1,m),b),I=oe(I,-.5-.12*A*Math.min(1,m),b),T=oe(T,.95,b),z=oe(z,.95,b),k=oe(k,.2+.08*Math.max(0,A),b),F=oe(F,.2+.08*Math.max(0,-A),b);let W=.06+.16*x+.3*b,it=0,P={flex:h*1.1*A*f,abd:.12+.05*x,codo:.35+1*x},Q={flex:-h*1.1*A*f,abd:.12+.05*x,codo:.35+1*x};if(b>.01){let qt={flex:-.35,abd:.95,codo:.55},Gt={flex:-.55,abd:.75,codo:.4};for(let me of["flex","abd","codo"])P[me]=oe(P[me],qt[me],b),Q[me]=oe(Q[me],Gt[me],b)}e.arbitro&&e.silbato>0&&(Q={flex:oe(Q.flex,-2.9,e.silbato),abd:oe(Q.abd,.15,e.silbato),codo:oe(Q.codo,.1,e.silbato)});let ot=Math.sin((e.tReal||0)*1.7+t)*.015*(1-x),at=e.acc?Px(e.acc,e.tl):null,ct=null,ft=null,St=0,re=0,ht=0,Rt=(e.salto||0)>.03;if(at){let qt=at.a,Gt=at.w,me=e.tl,xe=qt.tr??qt.tc??qt.t0;switch(qt.tipo){case"tiro":case"libre":case"clavada":case"bandeja":{let Ve=Ft(1-Math.abs(me-(xe-.32))/.22,0,1);if(St+=Ve*(qt.tipo==="libre"?.35:.7)*Gt,qt.tipo==="bandeja"&&Rt&&(re=Gt),qt.tipo==="clavada"&&Rt&&(re=.6*Gt,ht=Gt),me>xe){let Ae=Gt*(1-rs((me-xe-.45)/.3));Ae>.02&&(qt.tipo==="clavada"?(ct=[.16,2.42,.42,Ae],ft=[-.16,2.42,.42,Ae]):qt.tipo==="bandeja"?(ft=[-.08,2.46,.3,Ae],ct=[.18,1.7,.25,Ae*.6]):(ft=[-.07,2.36,.34,Ae],ct=[.12,2.18,.22,Ae*.8]))}break}case"pase":{let Ve=Gt*Ft(1-Math.abs(me-xe)/.28,0,1);!e.conBalon&&Ve>.02&&(ct=[.12,1.24,.64,Ve],ft=[-.12,1.24,.64,Ve]);break}case"recibe":{e.conBalon||(ct=[.15,1.3,.46,Gt],ft=[-.15,1.3,.46,Gt]);break}case"rebote":{let Ve=Gt*Ft(1-Math.abs(me-xe)/.45,0,1);e.conBalon||(ct=[.17,2.5,.16,Ve],ft=[-.17,2.5,.16,Ve]),St+=Ft(1-Math.abs(me-(xe-.3))/.2,0,1)*.5;break}case"tapon":{qt.bajo?(ft=[-.1,1.15,.62,Gt],W+=.25*Gt):(ft=[-.08,2.6,.26,Gt],ct=[.22,1.9,.12,Gt*.5],St+=Ft(1-Math.abs(me-(xe-.32))/.2,0,1)*.6);break}case"festeja":{let Ve=(me-qt.t0)/Math.max(.1,qt.t1-qt.t0),Ae=Math.abs(Math.sin(Ve*Math.PI*3));t%2?ft=[-.26,1.85+.35*Ae,.08,Gt]:(ct=[.3,2.2,.1,Gt],ft=[-.3,2.2,.1,Gt]);break}default:break}}let Ct=null;if(e.conBalon&&e.balon&&(Ct=e.balon),re>0&&(I=oe(I,-1.45,re),z=oe(z,1.55,re),y=oe(y,.15,re),T=oe(T,.25,re)),Rt&&!re){let qt=Ft((e.salto||0)/.25,0,1);y=oe(y,.05,qt),I=oe(I,-.08,qt),T=oe(T,.35,qt),z=oe(z,.3,qt)}T+=St,z+=St,y-=St*.55,I-=St*.55,W+=St*.35,xd(p,y,T,k),xd(u,I,z,F);let Yt=_d(y,T),Et=_d(I,z),Dt=Rt?ah-.02:Math.max(Yt,Et);o.position.y=Math.min(ah,Dt)+.025*x*Math.abs(w)+ot,o.rotation.set(0,.12*x*A*f,0);let ke=0,Zt=0;if(e.mira){let qt=e.mira[0]-e.x,Gt=e.mira[1]-e.z;ke=as(e.yaw,Math.atan2(qt,Gt)),e.mira.length>2&&(Zt=Ft(Math.atan2(e.mira[2]-1.8*r-(e.salto||0),Math.hypot(qt,Gt)+.01),-.5,.9))}s.cabeza+=(Ft(ke,-1.25,1.25)-s.cabeza)*Ft((e.dt||.016)*7,0,1),it+=Ft(s.cabeza*.35,-.4,.4),c.rotation.set(W-ht*.25+ot*.5,it,.05*x*A),l.rotation.set(-W*.5,s.cabeza*.25,0),d.rotation.set(-Zt*.6-W*.25,s.cabeza*.45,0),rh(p,P.flex,P.abd,P.codo),rh(u,Q.flex,Q.abd,Q.codo),a.updateMatrixWorld(!0),th.copy(c.matrixWorld).invert();let Bt=(qt,Gt,me)=>gl.set(qt,Gt,me).applyMatrix4(th),Ue=(qt,Gt,me)=>gl.set(qt,Gt,me).applyMatrix4(a.matrixWorld).applyMatrix4(th),Kt=(qt,Gt,me,xe,Ve)=>{if(Gt<=.001)return;if(eh.set(me,xe,Ve),Gt>=.999){gd(qt,gl,eh);return}dd.copy(qt.hombro.quaternion);let Ae=qt.codo.rotation.x;gd(qt,gl,eh),fd.copy(qt.hombro.quaternion),qt.hombro.quaternion.slerpQuaternions(dd,fd,Gt),qt.codo.rotation.x=oe(Ae,qt.codo.rotation.x,Gt)};Ct?(As.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),Es.set(Math.sin(e.yaw),0,Math.cos(e.yaw)),In.set(Ct[0],Ct[1],Ct[2]),e.conBalon==="dribla"?(Bt(In.x,Math.max(In.y+.12,.9*r)+.05,In.z),Kt(u,1,-.7,-.3,-.7),rh(p,-.55,.45,.9)):e.conBalon==="tiro"?(Bt(In.x-Es.x*.12,In.y-.13,In.z-Es.z*.12),Kt(u,1,-.35,-.4,.85),Bt(In.x+As.x*.15,In.y,In.z+As.z*.15),Kt(p,1,.8,-.2,.3)):(Bt(In.x+As.x*.15-Es.x*.04,In.y,In.z+As.z*.15-Es.z*.04),Kt(p,1,.8,-.6,-.3),Bt(In.x-As.x*.15-Es.x*.04,In.y,In.z-As.z*.15-Es.z*.04),Kt(u,1,-.8,-.6,-.3))):(ct&&(Ue(ct[0],ct[1],ct[2]),Kt(p,ct[3],.6,-.5,-.8)),ft&&(Ue(ft[0],ft[1],ft[2]),Kt(u,ft[3],-.6,-.5,-.8))),p.hombro.updateMatrixWorld(!0),u.hombro.updateMatrixWorld(!0)}volcar(t=this.n){let e=this.mallas;for(let n=0;n<this.n;n++){let s=this.esq[n],r=n>=this.nJug,a=n<t;for(let[o,c,l]of vd){let d=e[o];if(l)for(let[p,u]of[[0,s.I],[1,s.D]])d.setMatrixAt(n*2+p,a?u[c].matrixWorld:Cs.makeScale(0,0,0));else{let p=s[c];if(!a||o==="torso"&&r){d.setMatrixAt(n,Cs.makeScale(0,0,0));continue}d.setMatrixAt(n,p.matrixWorld)}}if(r)this.torsoArb.setMatrixAt(n-this.nJug,a?s.tronco.matrixWorld:Cs.makeScale(0,0,0));else for(let o of[0,1]){let c=a&&this.celdaPorMuneco[n]>=0;this.numeros.setMatrixAt(n*2+o,c?Cs.multiplyMatrices(s.tronco.matrixWorld,this.numLocal[o]):Cs.makeScale(0,0,0))}}for(let n of Object.values(e))n.instanceMatrix.needsUpdate=!0;this.torsoArb.instanceMatrix.needsUpdate=!0,this.numeros.instanceMatrix.needsUpdate=!0}reflejo(){let t=new Bn;t.scale.y=-1;let e=n=>{let s=new Dn(n.geometry,n.material,n.count);s.instanceMatrix=n.instanceMatrix,s.instanceColor=n.instanceColor,s.frustumCulled=!1,t.add(s)};for(let n of Object.values(this.mallas))e(n);return e(this.torsoArb),t}posMano(t,e=!0,n=new G){let s=e?this.esq[t].D:this.esq[t].I;return n.setFromMatrixPosition(s.mano.matrixWorld)}liberar(){for(let t of Object.values(this.geo))t.dispose();for(let t of this.mats)t.dispose();this.matRayas.map.dispose(),this.matRayas.dispose(),this.texNum.dispose(),this.matNum.dispose()}};var Lx=[.5,1,2,4,8],Dx=[["tv","TV"],["cancha","Cancha"],["aro","Aro"],["libre","Libre"]],Nx=`
.p3d{position:relative;margin-top:4px}
.p3d-esc{position:relative;width:100%;aspect-ratio:16/9;border-radius:var(--radio-m,16px);overflow:hidden;background:#06080e;border:1px solid var(--borde,rgba(255,255,255,.08));touch-action:pan-y;user-select:none;-webkit-user-select:none}
@media (max-width:700px){.p3d-esc{aspect-ratio:4/3}}
.p3d-esc canvas{display:block;width:100%;height:100%}
.p3d-hud{position:absolute;inset:0;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#fff}
.p3d-bug{position:absolute;left:10px;top:10px;display:flex;align-items:stretch;border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.45);background:rgba(8,10,18,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-size:13px}
.p3d-eq{display:flex;align-items:center;gap:6px;padding:5px 9px 5px 7px;border-left:3px solid var(--c);position:relative}
.p3d-eq img{width:20px;height:20px;object-fit:contain}
.p3d-eq .ab{font-weight:800;letter-spacing:.04em}
.p3d-eq .pt{font-weight:900;font-size:17px;min-width:26px;text-align:right;font-variant-numeric:tabular-nums}
.p3d-eq.con::after{content:"";position:absolute;right:2px;top:50%;margin-top:-4px;border:4px solid transparent;border-right-color:#ffd34d}
.p3d-rel{display:flex;flex-direction:column;justify-content:center;padding:4px 10px;background:rgba(255,255,255,.06);font-variant-numeric:tabular-nums;min-width:62px;text-align:center}
.p3d-rel b{font-size:13px;font-weight:800}.p3d-rel span{font-size:10px;color:#ffb199;font-weight:700}
.p3d-picks{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-end;max-width:46%}
.p3d-pk{background:rgba(8,10,18,.82);border:1px solid rgba(233,201,139,.45);border-radius:9px;padding:4px 8px;font-size:11.5px;line-height:1.3;text-align:right}
.p3d-pk b{display:block;font-size:12px;color:#e9c98b}.p3d-pk.ok{border-color:rgba(143,211,166,.7)}.p3d-pk.mal{border-color:rgba(233,150,122,.7)}
.p3d-pk.ok i{color:#8fd3a6;font-style:normal}.p3d-pk.mal i{color:#e9967a;font-style:normal}.p3d-pk i{font-style:normal;color:#c9c6d6}
.p3d-txt{position:absolute;left:10px;bottom:10px;max-width:calc(100% - 20px);background:rgba(8,10,18,.84);border-radius:10px;padding:6px 11px;font-size:13px;line-height:1.35;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s}
.p3d-txt.ver{opacity:1;transform:none}
.p3d-camb{position:absolute;left:10px;bottom:52px;background:rgba(8,10,18,.8);border-radius:9px;padding:4px 9px;font-size:11.5px;opacity:0;transition:opacity .3s}
.p3d-camb.ver{opacity:1}
.p3d-pop{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%);font-weight:900;font-size:44px;text-shadow:0 4px 18px rgba(0,0,0,.6);opacity:0;white-space:nowrap}
.p3d-pop.ver{animation:p3dpop 1.3s ease-out both}
@keyframes p3dpop{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-75%) scale(1)}}
.p3d-ban{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;opacity:0;pointer-events:none}
.p3d-ban span{display:inline-block;padding:8px 22px;border-radius:12px;background:linear-gradient(135deg,rgba(184,166,240,.95),rgba(233,201,139,.95));color:#14121a;font-weight:900;font-size:22px;letter-spacing:.08em;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.p3d-ban.ver{animation:p3dban 2.2s ease both}
@keyframes p3dban{0%{opacity:0;transform:translateY(-50%) scale(.85)}12%{opacity:1;transform:translateY(-50%) scale(1)}85%{opacity:1}100%{opacity:0}}
.p3d-rep{position:absolute;right:10px;bottom:10px;padding:3px 9px;border-radius:7px;background:#e23b3b;font-weight:900;font-size:11px;letter-spacing:.12em;display:none}
.p3d-rep.ver{display:block;animation:p3dparp 1s infinite}
@keyframes p3dparp{50%{opacity:.55}}
.p3d-fin{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(6,8,14,.62);pointer-events:auto}
.p3d-fin.ver{display:flex}
.p3d-fin .cj{background:rgba(14,13,18,.94);border:1px solid rgba(233,201,139,.5);border-radius:16px;padding:16px 20px;text-align:center;min-width:220px;max-width:90%}
.p3d-fin h3{margin:0 0 4px;font-size:12px;letter-spacing:.2em;color:#e9c98b}
.p3d-fin .mc{font-size:28px;font-weight:900;margin:2px 0 8px;font-variant-numeric:tabular-nums}
.p3d-fin .pks{font-size:12.5px;color:#d9d6e3;margin-bottom:10px;line-height:1.5}
.p3d-fin button{margin:3px;padding:7px 12px;border-radius:999px;border:1px solid rgba(233,201,139,.55);background:transparent;color:#f4f1ea;font:inherit;font-size:12.5px;cursor:pointer}
@media (max-width:700px){.p3d-fin .cj{padding:12px 14px;min-width:0}.p3d-fin .mc{font-size:21px;white-space:nowrap}.p3d-fin .pks{font-size:11.5px;margin-bottom:6px}}
.p3d-carga{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#c9c6d6;background:#06080e}
.p3d-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-top:10px}
.p3d-ctl button,.p3d-ctl select{font:inherit;font-size:12.5px;color:var(--tinta,#f1eee8);background:var(--capa-2,#1a1920);border:1px solid var(--borde-2,rgba(255,255,255,.13));border-radius:999px;padding:6px 11px;cursor:pointer;min-height:32px}
.p3d-ctl button.on{border-color:var(--oro-borde,rgba(233,201,139,.5));color:var(--oro,#e9c98b)}
.p3d-ctl .grupo{display:inline-flex;gap:4px;flex-wrap:wrap}
.p3d-ctl .grupo button{padding:6px 9px}
.p3d-ctl input[type=range]{flex:1 1 160px;min-width:120px;accent-color:#e9c98b}
.p3d-ctl .rl{font-family:var(--mono,monospace);font-size:12px;color:var(--lavanda,#b8a6f0);min-width:64px;text-align:right}
.p3d.full{position:fixed;inset:0;z-index:9999;background:#000;margin:0;display:flex;flex-direction:column;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.p3d.full .p3d-esc{flex:1;aspect-ratio:auto;border-radius:0;border:0;touch-action:none}
html.p3d-bloqueo,html.p3d-bloqueo body{overflow:hidden!important}
.p3d.full .p3d-ctl{padding:6px 10px 10px;margin:0;background:#0e0d12}
@media (max-width:520px){.p3d-bug{font-size:11.5px;left:6px;top:6px}.p3d-eq{padding:4px 7px 4px 5px}.p3d-eq img{width:16px;height:16px}.p3d-eq .pt{font-size:15px;min-width:22px}.p3d-picks{right:6px;top:auto;bottom:44px;max-width:58%}.p3d-pk{font-size:10.5px}.p3d-pop{font-size:34px}.p3d-ban span{font-size:17px}}
`;function Ux(){if(document.getElementById("p3d-estilos"))return;let i=document.createElement("style");i.id="p3d-estilos",i.textContent=Nx,document.head.appendChild(i)}var Qn=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Fx(i){let t=vn(i.local.color,"#1d428a"),e=vn(i.local.color2,"#ffffff"),n=vn(i.visita.color,"#c8102e"),s=vn(i.visita.color2,"#ffffff"),a={camisa:"#f2f2ef",short:"#f2f2ef",numero:Ri(t)>.78?Ri(e)>.78?"#1d1d1f":e:t,calceta:"#f2f2ef",tenis:hr(t,"#000000",.35)},o=n;Ri(n)>.78&&(o=Ri(s)<.78?s:hr(n,"#000000",.45));let c=Ri(o)>.6?"#121212":Ri(s)>.55&&s.toLowerCase()!==o.toLowerCase()?s:"#ffffff";return{L:a,V:{camisa:o,short:o,numero:c,calceta:o,tenis:"#151515"}}}async function Ox(i,t){let e={L:[],V:[]},n=async(s,r)=>{let a=String(r.espn||r.abrev||"").toLowerCase();if(!a)return;let o=await fetch(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${encodeURIComponent(a)}/roster`,{signal:t});if(!o.ok)return;let d=((await o.json()).athletes||[]).filter(u=>u&&u.displayName).map(u=>[Xc(u.displayName),u]);((s==="L"?i.jugadores.local:i.jugadores.visita)||[]).forEach((u,m)=>{let x=Xc(u.nombre),v=(d.find(([g])=>g===x)||[])[1];if(!v){let g=x.split(" "),f=g[g.length-1],_=(g[0]||"")[0];v=(d.find(([R])=>{let b=R.split(" ");return b[b.length-1]===f&&(b[0]||"")[0]===_})||[])[1]}v&&(e[s][m]={num:v.jersey!=null?String(v.jersey):"",alto:v.height?Ft(v.height*.0254,1.75,2.3):2,id:v.id})})};return await Promise.allSettled([n("L",i.local),n("V",i.visita)]),e}function Bx(i){return new Promise(t=>{if(!i){t(null);return}let e=new Image;e.crossOrigin="anonymous";let n=setTimeout(()=>t(null),5e3);e.onload=()=>{clearTimeout(n);try{let s=document.createElement("canvas");s.width=96,s.height=70;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0,96,70);let a=(m,x,v,g)=>{let f=r.getImageData(m,x,v,g).data,_=[];for(let R=0;R<f.length;R+=4)f[R+3]>220&&_.push([f[R],f[R+1],f[R+2]]);return _.length<12?null:(_.sort((R,b)=>R[0]+R[1]+R[2]-(b[0]+b[1]+b[2])),_[Math.floor(_.length/2)])},o=a(41,25,14,14),c=a(42,6,12,6);if(!o||o[0]<40||o[0]<o[2]){t(null);return}let l=m=>`#${m.map(x=>Math.round(x).toString(16).padStart(2,"0")).join("")}`,d=o[0]+o[1]+o[2],p=c?c[0]+c[1]+c[2]:0,u=!c||Math.abs(p-d)<60;t({piel:l(o.map(m=>m*.92)),pelo:l(u?o.map(m=>m*.8):c.map(m=>Math.min(m,90)))})}catch{t(null)}},e.onerror=()=>{clearTimeout(n),t(null)},e.src=`https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/${encodeURIComponent(i)}.png&w=96&h=70`})}function zx(i){return new Promise(t=>{let e=new Image;e.crossOrigin="anonymous";let n=setTimeout(()=>t(null),5e3);e.onload=()=>{clearTimeout(n),t(e)},e.onerror=()=>{clearTimeout(n),t(null)},e.src=i})}var ch=class{constructor(){this.ctx=null,this.on=!1,this.publico=null}activar(t){if(this.on=t,!t){this.publico&&this.publico.gain.setTargetAtTime(0,this.ctx.currentTime,.2);return}try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;let n=this.ctx.sampleRate*2,s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<n;l++)a=.97*a+.03*(Math.random()*2-1),r[l]=a*3;this.ruido=s;let o=this.ctx.createBufferSource();o.buffer=s,o.loop=!0;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.6,this.publico=this.ctx.createGain(),this.publico.gain.value=0,o.connect(c).connect(this.publico).connect(this.ctx.destination),o.start()}this.ctx.resume(),this.publico.gain.setTargetAtTime(.05,this.ctx.currentTime,.4)}catch{this.on=!1}}ganas(t){if(this.on&&this.publico){let e=this.ctx.currentTime;this.publico.gain.setTargetAtTime(.05+.2*t,e,.08),this.publico.gain.setTargetAtTime(.05,e+.9,1.2)}}tono(t,e,n,s,r){if(!this.on||!this.ctx)return;let a=this.ctx.currentTime,o=this.ctx.createOscillator(),c=this.ctx.createGain();return o.type=t,o.frequency.setValueAtTime(e,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+n),c.gain.setValueAtTime(s,a),c.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(c).connect(this.ctx.destination),o.start(a),o.stop(a+n+.02),o}red(){if(!this.on||!this.ctx)return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.buffer=this.ruido,n.type="highpass",n.frequency.value=2500,s.gain.setValueAtTime(.5,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n).connect(s).connect(this.ctx.destination),e.start(t,Math.random()),e.stop(t+.3)}aro(){this.tono("triangle",690,.28,.12),this.tono("sine",1170,.22,.06)}silbato(){let t=this.tono("sine",2850,.38,.09);if(t){let e=this.ctx.createOscillator(),n=this.ctx.createGain();e.frequency.value=32,n.gain.value=110,e.connect(n).connect(t.frequency),e.start(),e.stop(this.ctx.currentTime+.4)}}chicharra(){this.tono("sawtooth",196,1,.08),this.tono("square",294,1,.04)}cerrar(){try{this.ctx&&this.ctx.close()}catch{}}};function kx(i){if(i<ui){let n=Math.min(4,Math.floor(i/720)+1),s=Math.max(0,720-(i-(n-1)*720));return[`${n}C`,s<60?`${s.toFixed(1)}`:`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`]}let t=Math.floor((i-ui)/300)+1,e=Math.max(0,300-(i-ui)%300);return[`TE${t>1?t:""}`,e<60?`${e.toFixed(1)}`:`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`]}var Vx=["1.er","2.\xBA","3.er","4.\xBA"];function Gx(i,t){Ux();let e=t.g,n=(e.simulaciones||[]).filter(N=>N&&N.posesiones&&N.posesiones.length),s=document.createElement("div");if(s.className="p3d",!n.length)return s.innerHTML='<p class="nota">Este partido todav\xEDa no tiene simulaciones para ver en 3D.</p>',i.replaceChildren(s),{destruir(){s.remove()}};let r=t.colores&&t.colores.cl?t.colores.cl:vn(e.local.color),a=t.colores&&t.colores.cv?t.colores.cv:vn(e.visita.color),o=N=>t.logo?t.logo(N,!0):"",c=N=>N.tipo==="comun"?"Partido m\xE1s com\xFAn":`Simulaci\xF3n #${(Number(N.indice)+1).toLocaleString("es-MX")}`;s.innerHTML=`
    <div class="p3d-esc">
      <canvas aria-label="Partido en 3D"></canvas>
      <div class="p3d-hud">
        <div class="p3d-bug">
          <div class="p3d-eq" data-l="V" style="--c:${Qn(a)}"><img alt="" src="${Qn(o(e.visita))}" onerror="this.remove()"><span class="ab">${Qn(e.visita.abrev)}</span><span class="pt">0</span></div>
          <div class="p3d-eq" data-l="L" style="--c:${Qn(r)}"><img alt="" src="${Qn(o(e.local))}" onerror="this.remove()"><span class="ab">${Qn(e.local.abrev)}</span><span class="pt">0</span></div>
          <div class="p3d-rel"><b>1C 12:00</b><span>24</span></div>
        </div>
        <div class="p3d-picks"></div>
        <div class="p3d-pop"></div>
        <div class="p3d-ban"><span></span></div>
        <div class="p3d-camb"></div>
        <div class="p3d-txt"></div>
        <div class="p3d-rep">REPETICI\xD3N</div>
        <div class="p3d-fin"><div class="cj"><h3>FINAL</h3><div class="mc"></div><div class="pks"></div>
          <button type="button" data-a="repetir">\u21BB Repetir</button><button type="button" data-a="otra">Ver otra simulaci\xF3n</button></div></div>
        <div class="p3d-carga">Armando la arena\u2026</div>
      </div>
    </div>
    <div class="p3d-ctl">
      <button type="button" data-a="ant" aria-label="Posesi\xF3n anterior">\u23EE</button>
      <button type="button" data-a="play" class="on" aria-label="Pausa">\u23F8</button>
      <button type="button" data-a="sig" aria-label="Siguiente posesi\xF3n">\u23ED</button>
      <input type="range" min="0" max="${Math.ceil(n[0].posesiones[n[0].posesiones.length-1].s+15)}" step="1" value="0" aria-label="Momento del partido">
      <span class="rl">1C 12:00</span>
      <span class="grupo" data-g="vel">${Lx.map(N=>`<button type="button" data-v="${N}"${N===1?' class="on"':""}>${N===.5?"\xBD":N}\xD7</button>`).join("")}</span>
      <span class="grupo" data-g="cam">${Dx.map(([N,K])=>`<button type="button" data-c="${N}"${N==="tv"?' class="on"':""}>${K}</button>`).join("")}</span>
      <select aria-label="Elegir simulaci\xF3n">${n.map((N,K)=>`<option value="${K}">${Qn(c(N))}</option>`).join("")}</select>
      <button type="button" data-a="rep" class="on" title="Repeticiones en c\xE1mara lenta">Repeticiones</button>
      <button type="button" data-a="son" aria-label="Sonido">\u{1F507}</button>
      <button type="button" data-a="full" aria-label="Pantalla completa">\u26F6</button>
    </div>`,i.replaceChildren(s);let l=N=>s.querySelector(N),d=l("canvas"),p=l(".p3d-esc"),u=l(".p3d-carga"),x=!(matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<700)&&(navigator.hardwareConcurrency||4)>=4?"alta":"baja",v;try{v=new cl({canvas:d,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{return u.textContent="Tu dispositivo no pudo abrir el 3D (WebGL apagado).",{destruir(){s.remove()}}}v.toneMapping=Yr,v.toneMappingExposure=1.05,v.shadowMap.enabled=x==="alta",v.shadowMap.type=_s;let g="";try{let N=v.getContext(),K=N.getExtension("WEBGL_debug_renderer_info");g=K?String(N.getParameter(K.UNMASKED_RENDERER_WEBGL)):""}catch{}let f=/intel|uhd|iris|mali|adreno|powervr|apple|swiftshader|llvmpipe/i.test(g),_=Math.min(window.devicePixelRatio||1,x==="alta"?2:1.6),R=f?Math.min(_,1):_;v.setPixelRatio(R);let b=new An(30,16/9,.1,220),A=!0,w=0,h=null,y=null,I=null,T=0,z=Fx(e),k=new ch,F=new AbortController,W={L:[],V:[]},it={L:[],V:[]},P={T:0,vel:1,jugando:!0,cam:"tv",reps:!0,ultimoT:0,perAnt:-1,finMostrado:!1,rep:null,ultimaRep:-999,pendRep:null,silbato:0,visible:!0,tReal:0,camPos:new G(0,9,22),camMira:new G(0,1,0),orb:{az:.35,el:.62,r:28,arrastre:null},arbitros:[],marcadorFijo:null,marcaTxt:0};(async()=>{let N=F.signal,K=setTimeout(()=>F.abort(),6e3),[dt,V]=await Promise.all([zx(`https://a.espncdn.com/i/teamlogos/nba/500/${encodeURIComponent(String(e.local.espn||e.local.abrev||"").toLowerCase())}.png`),Ox(e,N).catch(()=>({L:[],V:[]}))]);if(clearTimeout(K),!!A){W=V;try{h=hd(v,{L:e.local,V:e.visita,logo:dt,calidad:x}),y=new xl(h.escena,13,x),x==="alta"&&h.espejo.add(y.reflejo());for(let X=10;X<13;X++)y.vestir(X,{piel:["#c68b62","#8d5a3b","#e0ac84"][X-10],pelo:"#1b1612",camisa:"#c9ccd1",short:"#141414",calceta:"#141414",tenis:"#0e0e0e"});for(let X=0;X<3;X++)P.arbitros.push({x:[-3,6,0][X],z:[ge+.6,-ge-.6,ge+.6][X],yaw:0,fase:0,v:0,vx:0,vz:0})}catch{u.textContent="Tu dispositivo no pudo abrir el 3D.";return}ot(0,!0),u.remove(),/[?&]p3ddebug\b/.test(location.search)&&(window.__p3d={renderer:v,E:h,J:y,camara:b,st:P,buscar:ct,jugar:at,get guion(){return I}}),Dt(),P.ultimo=performance.now(),w=requestAnimationFrame(Y);for(let X of["L","V"])(W[X]||[]).forEach((st,yt)=>{!st||!st.id||Bx(st.id).then(D=>{D&&A&&(it[X][yt]=D,Q.fill(""))})})}})();let Q=new Array(10).fill("");function ot(N,K){T=N,I=new dl(e,n[N],W),P.T=0,P.ultimoT=0,P.perAnt=-1,P.finMostrado=!1,P.rep=null,P.pendRep=null,P.marcadorFijo=null,l(".p3d-fin").classList.remove("ver"),l("select").value=String(N);let dt=l("input[type=range]");dt.max=String(Math.ceil(I.dur)),dt.value="0",K||at(!0),O(0,0,0)}function at(N){P.jugando=N;let K=l('[data-a="play"]');K.textContent=N?"\u23F8":"\u25B6",K.classList.toggle("on",N),K.setAttribute("aria-label",N?"Pausa":"Reproducir")}function ct(N){P.T=Ft(N,0,I.dur),P.ultimoT=P.T,P.rep=null,P.pendRep=null,P.marcadorFijo=null,l(".p3d-rep").classList.remove("ver"),P.T<I.dur-.5&&(P.finMostrado=!1,l(".p3d-fin").classList.remove("ver"))}s.querySelector(".p3d-ctl").addEventListener("click",N=>{let K=N.target.closest("button");if(!K||!I)return;if(K.dataset.v){P.vel=Number(K.dataset.v),s.querySelectorAll("[data-v]").forEach(V=>V.classList.toggle("on",V===K));return}if(K.dataset.c){P.cam=K.dataset.c,s.querySelectorAll("[data-c]").forEach(V=>V.classList.toggle("on",V===K));return}let dt=K.dataset.a;if(dt==="play")P.T>=I.dur-.1&&ct(0),at(!P.jugando);else if(dt==="ant"||dt==="sig"){let V=I.indice(P.T),X=I.ps,st=dt==="sig"?Math.min(X.length-1,V+1):P.T-X[V].s>2?V:Math.max(0,V-1);ct(X[st].s+.01)}else dt==="rep"?(P.reps=!P.reps,K.classList.toggle("on",P.reps)):dt==="son"?(k.activar(!k.on),K.textContent=k.on?"\u{1F50A}":"\u{1F507}",K.classList.toggle("on",k.on)):dt==="full"&&re()}),l("input[type=range]").addEventListener("input",N=>{I&&ct(Number(N.target.value))}),l("select").addEventListener("change",N=>ot(Number(N.target.value))),l(".p3d-fin").addEventListener("click",N=>{let K=N.target.closest("button");K&&(K.dataset.a==="repetir"&&(ct(0),at(!0)),K.dataset.a==="otra"&&ot((T+1)%n.length))});let ft=null;function St(N){N&&!ft&&(ft=document.createComment("p3d"),s.before(ft),document.body.appendChild(s)),!N&&ft&&(ft.isConnected?ft.replaceWith(s):s.remove(),ft=null),s.classList.toggle("full",N),document.documentElement.classList.toggle("p3d-bloqueo",N),setTimeout(Dt,60)}function re(){if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return}if(ft){St(!1);return}s.requestFullscreen?s.requestFullscreen().then(()=>{s.classList.add("full"),setTimeout(Dt,80)}).catch(()=>St(!0)):St(!0)}let ht=()=>{!document.fullscreenElement&&!ft&&(s.classList.remove("full"),setTimeout(Dt,60))};document.addEventListener("fullscreenchange",ht);let Rt=N=>{N.key==="Escape"&&ft&&St(!1)};document.addEventListener("keydown",Rt),s.addEventListener("touchstart",N=>{s.classList.contains("full")&&N.stopPropagation()},{passive:!0});let Ct=new Map;p.addEventListener("pointerdown",N=>{P.cam==="libre"&&(Ct.set(N.pointerId,[N.clientX,N.clientY]),p.setPointerCapture(N.pointerId))}),p.addEventListener("pointermove",N=>{if(P.cam!=="libre"||!Ct.has(N.pointerId))return;let[K,dt]=Ct.get(N.pointerId);if(Ct.size===1)P.orb.az-=(N.clientX-K)*.008,P.orb.el=Ft(P.orb.el+(N.clientY-dt)*.005,.08,1.35);else if(Ct.size===2){let V=[...Ct.entries()].filter(([yt])=>yt!==N.pointerId)[0][1],X=Math.hypot(K-V[0],dt-V[1]),st=Math.hypot(N.clientX-V[0],N.clientY-V[1]);P.orb.r=Ft(P.orb.r*(X/Math.max(1,st)),8,55)}Ct.set(N.pointerId,[N.clientX,N.clientY])});let Yt=N=>Ct.delete(N.pointerId);p.addEventListener("pointerup",Yt),p.addEventListener("pointercancel",Yt),p.addEventListener("wheel",N=>{P.cam==="libre"&&(N.preventDefault(),P.orb.r=Ft(P.orb.r*(1+Math.sign(N.deltaY)*.08),8,55))},{passive:!1});let Et=()=>{p.style.touchAction=P.cam==="libre"?"none":"pan-y"};function Dt(){let N=p.clientWidth,K=p.clientHeight;!N||!K||(v.setSize(N,K,!1),b.aspect=N/K,b.updateProjectionMatrix())}let ke=new ResizeObserver(Dt);ke.observe(p);let Zt=new IntersectionObserver(N=>{P.visible=N[0].isIntersecting},{threshold:.05});Zt.observe(p);let Bt={ptsV:l('[data-l="V"] .pt'),ptsL:l('[data-l="L"] .pt'),eqV:l('[data-l="V"]'),eqL:l('[data-l="L"]'),rel:l(".p3d-rel b"),tiro:l(".p3d-rel span"),txt:l(".p3d-txt"),camb:l(".p3d-camb"),pop:l(".p3d-pop"),ban:l(".p3d-ban"),picks:l(".p3d-picks"),rango:l("input[type=range]"),rl:l(".rl")},Ue=0,Kt=0,qt="",Gt="",me="",xe=-1;function Ve(N){Bt.txt.textContent=N,Bt.txt.classList.add("ver"),Ue=P.tReal+2.8}function Ae(N,K){Bt.pop.textContent=N,Bt.pop.style.color=K||"#fff",Bt.pop.classList.remove("ver"),Bt.pop.offsetWidth,Bt.pop.classList.add("ver")}function nn(N){Bt.ban.firstElementChild.textContent=N,Bt.ban.classList.remove("ver"),Bt.ban.offsetWidth,Bt.ban.classList.add("ver")}let Ke=(t.picks||[]).filter(N=>N&&(N.mercado==="Spread"||N.mercado==="Total"));function je(N,K,dt,V,X){if(N.mercado==="Spread"){let rt=(N.lado==="L"?1:-1)*(K-dt+Number(N.linea));return{cls:rt>0?"ok":rt<0?"mal":"",txt:X?rt>0?"\u2705 Gana":rt<0?"\u274C Pierde":"\u2796 Empate":rt>0?"cubre":rt<0?"no cubre":"en la raya"}}let st=K+dt,yt=N.lado==="Over"?1:-1;if(X){let rt=yt*(st-Number(N.linea));return{cls:rt>0?"ok":rt<0?"mal":"",txt:rt>0?"\u2705 Gana":rt<0?"\u274C Pierde":"\u2796 Empate"}}if(V<180)return{cls:"",txt:`van ${st}`};let D=V<ui?st/V*ui:st;return{cls:yt*(D-Number(N.linea))>0?"ok":"mal",txt:`van ${st} \xB7 ritmo ${Math.round(D)}`}}function O(N,K,dt,V=!1){if(!Ke.length){Bt.picks.innerHTML="";return}let X=Ke.map(st=>{let yt=je(st,N,K,dt,V);return`<div class="p3d-pk ${yt.cls}"><b>${Qn(st.texto)}</b><i>${Qn(yt.txt)}</i></div>`}).join("");X!==me&&(Bt.picks.innerHTML=X,me=X)}function Ie(N,K){let dt=N.lado==="L"?r:a;switch(N.texto&&Ve(N.texto),N.tipo){case"canasta":{h.red(K.dir,1),k.red();let V=N.lado==="L";h.emocion(V?.95:.4),k.ganas(V?1:.35),N.estilo==="clavada"?(nn("\xA1CLAVADA!"),Ae(`+${N.pts}`,dt),le(K,N,"clavada")):N.pts===3?(Ae("+3",dt),le(K,N,"tres")):Ae("+2",dt);break}case"libre":N.pts?(h.red(K.dir,.55),k.red(),h.emocion(N.lado==="L"?.35:.12)):k.aro();break;case"falla":k.aro(),h.red(K.dir,.12);break;case"tapon":nn("\xA1TAP\xD3N!"),h.emocion(N.lado==="L"?.9:.35),k.ganas(.8),le(K,N,"tapon");break;case"robo":h.emocion(N.lado==="L"?.5:.15);break;case"salto":k.silbato();break;default:break}N.silbato&&(k.silbato(),P.silbato=1.2)}function le(N,K,dt){if(!P.reps||P.vel>2||P.rep)return;let V=N.t0+K.t;if(V-P.ultimaRep<70)return;let X=P.T,st=Jc(N,K.t+.01);if(dt==="tres"){let yt=Math.abs(st[0]-st[1]);if(!(720-X%720<60||yt<=3))return}P.pendRep={Te:V,real:P.tReal+1.1,tipo:dt}}function we(N){return N<ui?Math.floor(N/720):4+Math.floor((N-ui)/300)}function bt(N,K,dt){let V=N.dir,X=[[V*(ee+.45),Ft(-K[2]*.4-2.2*Math.sign(K[2]||1),-6.5,6.5)],[Ft(K[0]-V*6.5,-ee+1,ee-1),ge+.55],[Ft(K[0]-V*2,-ee+1,ee-1),-ge-.55]];P.arbitros.forEach((st,yt)=>{let D=X[yt][0]-st.x,q=X[yt][1]-st.z,rt=Math.hypot(D,q),gt=rt>3?6.5:rt>.6?3.2:0,xt=rt>.05?D/rt*Math.min(gt,rt*2.5):0,mt=rt>.05?q/rt*Math.min(gt,rt*2.5):0;st.vx=oe(st.vx,xt,Ft(dt*3,0,1)),st.vz=oe(st.vz,mt,Ft(dt*3,0,1)),st.x+=st.vx*dt,st.z+=st.vz*dt,st.v=Math.hypot(st.vx,st.vz),st.fase+=2*Math.PI*st.v*dt/(1.5+.35*st.v);let kt=Math.atan2(K[0]-st.x,K[2]-st.z);st.yaw+=as(st.yaw,kt)*Ft(dt*4,0,1)})}let Ge=new G,Qt=new G;function te(N,K,dt,V){let X=b.aspect,st=N.dir,yt=30,D=Ge,q=Qt,rt=2.2,gt=V?"repe":P.cam;if(gt==="tv"){let mt=X<1?9.8:8.8,kt=Ft(K[0]*(X<1?.95:.8),-mt,mt);yt=X<1?33+(1-X)*25:X<1.5?33:29,D.set(kt*.9,12.3,21.8),q.set(kt,.2,1+Ft(K[2],-4,4)*.15)}else if(gt==="cancha")yt=X<1.5?50:42,D.set(0,22,25.5),q.set(Ft(K[0]*.15,-2,2),0,-.8),rt=1.5;else if(gt==="aro")yt=X<1.5?56:48,D.set(st*(ee+3.6),5,4.6),q.set(st*4.5,1.2,Ft(K[2]*.3,-3,3)-.8),rt=1.8;else if(gt==="repe"){let mt=P.rep,kt=Math.sign(mt.x||st)||1;yt=X<1.5?40:33,D.set(kt*(Ne-6.8),3.4,7.9*mt.lado),q.set(kt*(Ne-1),2.1,0),rt=3}else{yt=45;let mt=P.orb.r,kt=P.orb.az,pt=P.orb.el;q.set(Ft(K[0],-10,10)*.6,1,0),D.set(q.x+mt*Math.sin(kt)*Math.cos(pt),1+mt*Math.sin(pt),mt*Math.cos(kt)*Math.cos(pt)),rt=6}let xt=Ft(1-Math.exp(-rt*dt),0,1);P.saltoCam?(P.camPos.copy(D),P.camMira.copy(q),P.saltoCam=!1):(P.camPos.lerp(D,xt),P.camMira.lerp(q,xt)),b.position.copy(P.camPos),b.lookAt(P.camMira),Math.abs(b.fov-yt)>.05&&(b.fov=oe(b.fov,yt,xt),b.updateProjectionMatrix())}let C=[],S="tv";function Y(N){if(!A)return;if(!(ft||s).isConnected){_t();return}w=requestAnimationFrame(Y);let K=Math.min(.1,Math.max(0,(N-(P.ultimo||N))/1e3));if(P.ultimo=N,!P.visible||document.hidden)return;P.tReal+=K,S!==P.cam&&(S=P.cam,Et());let dt=!!P.rep;if(P.pendRep&&P.tReal>=P.pendRep.real&&!dt){let L=P.pendRep;P.pendRep=null,P.rep={vuelta:P.T,desde:L.Te-2.6,hasta:L.Te+.9,x:0,lado:Math.random()<.5?1:-1},P.marcadorFijo=[Bt.ptsL.textContent,Bt.ptsV.textContent],P.ultimaRep=L.Te,P.T=P.rep.desde,P.saltoCam=!0,l(".p3d-rep").classList.add("ver")}P.jugando&&(P.T+=K*(P.rep?.38:P.vel)),P.rep&&P.T>=P.rep.hasta&&(P.T=P.rep.vuelta,P.ultimoT=P.T,P.rep=null,P.marcadorFijo=null,P.saltoCam=!0,l(".p3d-rep").classList.remove("ver")),P.T>=I.dur&&(P.T=I.dur,P.jugando&&at(!1));let V=P.T,X=I.indice(V),st=I.posesion(X),yt=Ft(V-st.t0,0,st.D+.99);if(P.rep&&(P.rep.x=st.dir*Ne),!P.rep&&V>P.ultimoT){if(V-P.ultimoT<6){let L=I.indice(P.ultimoT);for(;L<=X;L++){let et=I.posesion(L);for(let lt of et.hud){let It=et.t0+lt.t;It>P.ultimoT&&It<=V&&Ie(lt,et)}if((et.inicio==="periodo"||et.inicio==="salto"&&L>0)&&et.t0>P.ultimoT&&et.t0<=V){let lt=we(et.t0);nn(lt>=4?`TIEMPO EXTRA${lt>4?` ${lt-3}`:""}`:lt===2?"MEDIO TIEMPO \xB7 3.er CUARTO":`${Vx[lt]} CUARTO`),k.chicharra()}if(et.cambios&&et.cambios.length&&et.t0>P.ultimoT&&et.t0<=V){let lt=et.cambios.slice(0,2).map(It=>`\u{1F501} Entra ${It.entra} por ${It.sale}`).join(" \xB7 ");Bt.camb.textContent=lt,Bt.camb.classList.add("ver"),Kt=P.tReal+3}}}P.ultimoT=V}P.tReal>Ue&&Bt.txt.classList.remove("ver"),P.tReal>Kt&&Bt.camb.classList.remove("ver");let D={muestra:(L,et)=>Zc(st,L,et),alto:L=>st.slots[L].alto,salto:(L,et)=>ca(st.acc[L],et),dir:st.dir},q=cd(st,yt),rt=lr(q,yt,D);h.ponerBalon(rt,K);let gt="transicion";for(let L of st.modo||[])L.t<=yt&&(gt=L.m);let xt=[];for(let L=0;L<10;L++){let et=st.slots[L],lt=`${et.lado}${et.k}`;if(Q[L]!==lt){let Ht=z[et.lado],ae=it[et.lado][et.k]||{};y.vestir(L,{...Ht,piel:ae.piel||"#b07a55",pelo:ae.pelo||"#17110d",num:et.num}),Q[L]=lt}let It=Zc(st,L,yt),ie=ca(st.acc[L],yt),J=q.tipo==="mano"&&q.s===L?q.modo:null;y.posar(L,{x:It.x,z:It.z,yaw:It.yaw,v:It.v,vx:It.vx,vz:It.vz,fase:It.fase,salto:ie,alto:et.alto,acc:st.acc[L],tl:yt,balon:J?rt:null,conBalon:J,ataque:et.lado===st.of,modo:gt,mira:[rt[0],rt[2],rt[1]],dt:K,tReal:P.tReal}),xt.push([It.x,It.z,.95*(et.alto/2)*(1-Math.min(.4,ie*.6)),1])}bt(st,rt,K),P.silbato=Math.max(0,P.silbato-K),P.arbitros.forEach((L,et)=>{y.posar(10+et,{x:L.x,z:L.z,yaw:L.yaw,v:L.v,vx:L.vx,vz:L.vz,fase:L.fase,salto:0,alto:1.86,acc:null,tl:yt,arbitro:!0,silbato:et===0?Ft(P.silbato,0,1):0,mira:[rt[0],rt[2],rt[1]],dt:K,tReal:P.tReal}),xt.push([L.x,L.z,.85,1])}),y.volcar(),xt.push([rt[0],rt[2],Ft(.34-rt[1]*.04,.12,.34),1]),h.sombras(x==="alta"?xt.map(L=>[L[0],L[1],L[2]*.75,L[3]]):xt);let mt=Jc(st,yt),[kt,pt]=kx(V>=I.dur-.01?Math.max(V,I.ps[I.ps.length-1].s+14):V),ne=V>=I.dur-.01?"FINAL":`${kt} ${pt}`,Ot=Math.max(0,Math.ceil(24-yt)),Tt=`${mt[0]}|${mt[1]}|${st.of}`;Tt!==qt&&(qt=Tt,P.marcadorFijo||(Bt.ptsL.textContent=mt[0],Bt.ptsV.textContent=mt[1]),Bt.eqL.classList.toggle("con",st.of==="L"),Bt.eqV.classList.toggle("con",st.of==="V")),P.marcadorFijo&&(Bt.ptsL.textContent=P.marcadorFijo[0],Bt.ptsV.textContent=P.marcadorFijo[1]);let Z=`${ne}|${Ot}`;if(Z!==Gt&&(Gt=Z,Bt.rel.textContent=ne,Bt.tiro.textContent=V>=I.dur-.01?"":String(Ot),Bt.rl.textContent=ne,h.relojes(String(Ot),pt,Ot<=5),h.pantalla({v:e.visita.abrev,l:e.local.abrev,pv:mt[1],pl:mt[0],reloj:ne})),Math.floor(V)!==xe&&!P.rep&&(xe=Math.floor(V),Bt.rango.value=String(xe),O(mt[0],mt[1],V)),V>=I.dur-.01&&!P.finMostrado&&!P.rep){P.finMostrado=!0;let L=n[T].final?Number(n[T].final.home??mt[0]):mt[0],et=n[T].final?Number(n[T].final.away??mt[1]):mt[1],lt=l(".p3d-fin");lt.querySelector(".mc").textContent=`${e.visita.abrev} ${mt[1]} \u2013 ${mt[0]} ${e.local.abrev}`,lt.querySelector(".pks").innerHTML=Ke.length?`<div style="opacity:.8;margin-bottom:2px">Tus picks en esta simulaci\xF3n</div>${Ke.map(It=>`${Qn(It.texto)}: ${Qn(je(It,mt[0],mt[1],V,!0).txt)}`).join("<br>")}`:Qn(c(n[T])),lt.classList.add("ver"),O(mt[0],mt[1],V,!0),k.chicharra(),h.emocion(mt[0]>mt[1]?1:.3)}te(st,rt,K,!!P.rep),h.actualizar(K,P.tReal);let E=performance.now();if(v.render(h.escena,b),C.push(K),C.length>=90){let L=C.reduce((et,lt)=>et+lt,0)/C.length;C.length=0,L>.028&&R>1?(R=Math.max(1,R-.25),v.setPixelRatio(R),Dt()):L<.0175&&R<_&&(R=Math.min(_,R+.25),v.setPixelRatio(R),Dt())}}function _t(){if(A){A=!1,cancelAnimationFrame(w),F.abort(),ke.disconnect(),Zt.disconnect(),document.removeEventListener("fullscreenchange",ht),document.removeEventListener("keydown",Rt),ft&&(ft.remove(),ft=null,document.documentElement.classList.remove("p3d-bloqueo")),k.cerrar();try{y&&y.liberar(),h&&h.liberar(),v.dispose(),v.forceContextLoss()}catch{}s.remove()}}return{destruir:_t}}return Ed(Hx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
